// ════════════════════════════════════════════════════════════════
// PRICE QUOTATIONS  (Dashboard → Price Quotation)
// Quote treatments with options and visits, print / PDF for the patient or
// insurer, and send accepted work to the bill panel. A quote changes nothing
// in the accounts until it is sent to billing. See quotations.sql.
// Formatting, price search and PDF drawing come from app-package-plan.js.
// ════════════════════════════════════════════════════════════════

var QUOTE = (function () {
    'use strict';

    var TABLE = 'quotations';
    var VALID_DAYS = 30;
    var PATIENT_COLS = 'id,patient_no,full_name,chinese_name,phone_number,mobile_phone,dob,hkid,sex';
    var UPPER = ['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28'];
    var LOWER = ['48', '47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37', '38'];
    var UPPER_CHILD = ['55', '54', '53', '52', '51', '61', '62', '63', '64', '65'];
    var LOWER_CHILD = ['85', '84', '83', '82', '81', '71', '72', '73', '74', '75'];
    var ARCHES = ['Upper', 'Lower', 'Full mouth'];
    // How one option is arranged. 'list' only hides the grouping, so switching back restores it.
    var LAYOUTS = ['list', 'stage', 'visit'];
    var RETURN_SCREENS = ['dashboardSection', 'patientSection', 'appointmentSection', 'consultationSection'];

    var state = freshState('');
    var bound = false;
    var idSeq = 0;
    var loadSeq = 0;
    var searchTimer = null;

    function freshState(owner) {
        return {
            owner: owner,
            view: 'list',
            quotes: [],
            loading: false,
            loaded: false,
            missing: false,      // the quotations table has not been created
            error: '',
            filter: '',          // '' = nothing chosen, so no names are listed
            search: '',
            fromTab: false,      // the editor was opened from the Consultation tab
            tab: { patientId: '', quotes: [], loaded: false, error: '' },
            patientFilter: null, // { id, name } when opened for one patient
            returnTo: null,
            draft: null,
            optId: '',
            dirty: false,
            busy: false,
            pdfBusy: false,
            patient: null,       // live patients row for the open quote
            found: [],           // patient search results
            statuses: {},        // pending list id → { state, billId }
            catalog: [],
            plans: null,
            doctors: [],
            layer: null,         // open dialog: { type, ... }
            drag: null
        };
    }

    // ── small helpers ─────────────────────────────────────────

    function tr(key, pairs) {
        var out = (typeof appTr === 'function') ? appTr(key) : key;
        if (pairs) {
            Object.keys(pairs).forEach(function (k) {
                out = out.split('{' + k + '}').join(String(pairs[k]));
            });
        }
        return out;
    }

    function h(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function kit() { return PKGPLAN.kit; }

    function symbol() {
        return (typeof getCurrencySymbol === 'function') ? getCurrencySymbol() : 'HK$';
    }

    function money(n) {
        var v = Number(n) || 0;
        var parts = Math.abs(v).toFixed(2).split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return (v < 0 ? '-' : '') + symbol() + ' ' + parts.join('.');
    }

    function userName() {
        return String((typeof currentName !== 'undefined' && currentName) ||
            (typeof currentUserId !== 'undefined' && currentUserId) || '');
    }

    function userId() {
        return String((typeof currentUserId !== 'undefined' && currentUserId) || '');
    }

    // Deleting is for admin and doctor logins; reception and nurses keep create and edit.
    function mayDelete() {
        var role = String((typeof currentRole !== 'undefined' && currentRole) || '').toLowerCase();
        return role === 'admin' || role === 'doctor' || role === 'dentist';
    }

    function today() {
        return (typeof todayISO === 'function') ? todayISO() : new Date().toISOString().slice(0, 10);
    }

    function newId(prefix) {
        idSeq++;
        return prefix + Date.now().toString(36) + idSeq.toString(36) + Math.floor(Math.random() * 1296).toString(36);
    }

    function addDays(iso, days) {
        var p = String(iso || '').split('-');
        var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
        if (!isFinite(d.getTime())) return '';
        d.setUTCDate(d.getUTCDate() + days);
        return d.toISOString().slice(0, 10);
    }

    function isZh() {
        return typeof getAppLang === 'function' && /^zh/.test(getAppLang());
    }

    function fmtDate(iso, zh) {
        var p = String(iso || '').slice(0, 10).split('-');
        if (p.length !== 3) return '';
        if (zh) return p[0] + '年' + (+p[1]) + '月' + (+p[2]) + '日';
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return (+p[2]) + ' ' + months[+p[1] - 1] + ' ' + p[0];
    }

    // ── pure quote logic ──────────────────────────────────────

    /** null means "fee to be confirmed". */
    function parsePrice(v) {
        if (v === null || v === undefined || String(v).trim() === '') return null;
        var n = Number(String(v).replace(/,/g, ''));
        if (!isFinite(n) || n < 0 || n > 9999999999) return null;
        return Math.round(n * 100) / 100;
    }

    function parseQty(v) {
        var n = Number(v);
        if (!isFinite(n) || n <= 0) return 1;
        return Math.round(n * 100) / 100 || 1;
    }

    function parseDisc(v) {
        var n = Number(v);
        if (!isFinite(n)) return 0;
        return Math.round(Math.min(100, Math.max(0, n)) * 1e8) / 1e8;
    }

    function grossCents(line, qty) {
        if (line.price === null) return 0;
        return Math.round((qty === undefined ? line.qty : qty) * line.price * 100);
    }

    // Same cent arithmetic as the bill panel, so a sent quote totals identically there.
    function netCents(line, qty) {
        var g = grossCents(line, qty);
        if (g <= 0) return 0;
        if (line.disc <= 0) return g;
        if (line.disc >= 100) return 0;
        return Math.round(g * (100 - line.disc) / 100);
    }

    /** Discount % that produces a typed amount. */
    function discFromAmount(line, amount) {
        var g = grossCents(line);
        var want = parsePrice(amount);
        if (g <= 0 || want === null) return 0;
        var cents = Math.min(g, Math.round(want * 100));
        var pct = (g - cents) * 100 / g;
        var short = Math.round(pct * 10000) / 10000;
        return netCents({ price: line.price, qty: line.qty, disc: short }) === cents ? short : parseDisc(pct);
    }

    function blankLine() {
        return { id: newId('l'), type: 'item', item_id: null, item_code: '', desc: '', tooth: '', qty: 1, price: null, disc: 0, note: '', sends: [] };
    }

    function textLine() {
        var l = blankLine();
        l.type = 'text';
        l.text = '';
        return l;
    }

    function newVisit() {
        return { id: newId('v'), title: '', lines: [] };
    }

    function newOption() {
        var v = newVisit();
        v.lines.push(blankLine());
        return { id: newId('o'), name: '', recommended: false, layout: 'list', visits: [v] };
    }

    function normalizeLine(raw) {
        var r = raw || {};
        var l = blankLine();
        l.id = String(r.id || l.id);
        if (r.type === 'text') {
            l.type = 'text';
            l.text = String(r.text || '');
            return l;
        }
        l.item_id = r.item_id || null;
        l.item_code = String(r.item_code || '');
        l.desc = String(r.desc || '');
        l.tooth = String(r.tooth || '');
        l.qty = parseQty(r.qty);
        l.price = parsePrice(r.price);
        l.disc = parseDisc(r.disc);
        l.note = String(r.note || '');
        l.sends = (Array.isArray(r.sends) ? r.sends : []).map(function (s) {
            return { pending_id: String(s.pending_id || ''), bill_id: s.bill_id || null, date: String(s.date || ''), qty: parseQty(s.qty), by: String(s.by || '') };
        });
        return l;
    }

    function normalizeOptions(raw) {
        var list = raw;
        if (typeof list === 'string') {
            try { list = JSON.parse(list); } catch (e) { list = []; }
        }
        list = (Array.isArray(list) ? list : []).map(function (o) {
            var visits = (o && Array.isArray(o.visits) ? o.visits : []).map(function (v) {
                return { id: String(v.id || newId('v')), title: String(v.title || ''), lines: (v.lines || []).map(normalizeLine) };
            });
            if (!visits.length) visits = [newVisit()];
            // Quotes saved before there was a choice of layout were arranged by visit.
            var layout = o && LAYOUTS.indexOf(o.layout) >= 0 ? o.layout : 'visit';
            return { id: String((o && o.id) || newId('o')), name: String((o && o.name) || ''), recommended: !!(o && o.recommended), layout: layout, started: !!(o && o.started), visits: visits };
        });
        return list.length ? list : [newOption()];
    }

    function allLines(opt) {
        var out = [];
        (opt ? opt.visits : []).forEach(function (v) { out = out.concat(v.lines); });
        return out;
    }

    function isBlankLine(l) {
        if (l.type === 'text') return !String(l.text || '').replace(/<[^>]*>|&nbsp;/g, '').trim();
        return !l.desc.trim() && !l.note.trim() && l.price === null && !l.tooth;
    }

    function totalsOf(lines) {
        var gross = 0, net = 0, tbc = 0, count = 0;
        lines.forEach(function (l) {
            if (l.type === 'text' || isBlankLine(l)) return;
            count++;
            if (l.price === null) { tbc++; return; }
            gross += grossCents(l);
            net += netCents(l);
        });
        return { subtotal: gross / 100, discount: (gross - net) / 100, total: net / 100, tbc: tbc, count: count };
    }

    function optionTotals(opt) { return totalsOf(allLines(opt)); }

    // A send stops counting when its pending list lapsed or its bill was voided.
    function sendCounts(send, statuses) {
        var s = statuses && statuses[send.pending_id];
        return !s || (s.state !== 'lapsed' && s.state !== 'void');
    }

    function sentQty(line, statuses) {
        return (line.sends || []).reduce(function (sum, s) {
            return sendCounts(s, statuses) ? sum + s.qty : sum;
        }, 0);
    }

    function billedQty(line, statuses) {
        return (line.sends || []).reduce(function (sum, s) {
            var st = statuses && statuses[s.pending_id];
            var billed = st ? st.state === 'billed' : !!s.bill_id;
            return billed ? sum + s.qty : sum;
        }, 0);
    }

    function remainingQty(line, statuses) {
        return Math.max(0, Math.round((line.qty - sentQty(line, statuses)) * 100) / 100);
    }

    function canSend(line, statuses) {
        return line.type === 'item' && !!line.desc.trim() && line.price !== null && remainingQty(line, statuses) > 0;
    }

    function billProgress(opt, statuses, billedOnly) {
        var sent = 0, total = 0, anySent = false, open = false;
        allLines(opt).forEach(function (l) {
            if (l.type === 'text' || isBlankLine(l)) return;
            var q = Math.min(l.qty, (billedOnly ? billedQty : sentQty)(l, statuses));
            if (q > 0) anySent = true;
            if (q < l.qty) open = true;
            sent += netCents(l, q);
            total += netCents(l);
        });
        return { sent: sent / 100, total: total / 100, any: anySent, done: anySent && !open };
    }

    function optionById(q, id) {
        return q.options.find(function (o) { return o.id === id; }) || null;
    }

    /** The option a quote's headline figure refers to. */
    function mainOption(q) {
        return optionById(q, q.accepted_option) ||
            q.options.find(function (o) { return o.recommended; }) || q.options[0];
    }

    function displayStatus(q, statuses, day) {
        if (q.status === 'declined') return 'declined';
        if (q.status === 'accepted') {
            var p = billProgress(mainOption(q), statuses, true);
            return p.done ? 'billed' : (p.any ? 'partly' : 'accepted');
        }
        if (q.valid_until && q.valid_until < (day || today())) return 'expired';
        return q.status === 'presented' ? 'presented' : 'draft';
    }

    function nextQuoteNo(existing, iso) {
        var prefix = 'Q-' + String(iso || '').slice(2).replace(/-/g, '') + '-';
        var max = 0;
        (existing || []).forEach(function (no) {
            if (String(no).indexOf(prefix) !== 0) return;
            var n = parseInt(String(no).slice(prefix.length), 10);
            if (n > max) max = n;
        });
        return prefix + (max + 1 < 10 ? '0' : '') + (max + 1);
    }

    /** Picked lines in the shape the bill panel stores. */
    function billItemsFrom(picks) {
        return picks.map(function (p) {
            var l = p.line;
            var others = l.desc.replace(/\s+/g, '').toUpperCase() === 'OTHERS-其他';
            return {
                desc: l.desc.trim(),
                qty: p.qty,
                price: l.price,
                disc: l.disc,
                others_remark: others ? l.note.trim() : '',
                tooth_no: l.tooth.trim() || '-',
                treatment_item_id: l.item_id || '',
                item_code: l.item_code || '',
                item_name: l.desc.trim()
            };
        });
    }

    function picksTotal(picks) {
        return picks.reduce(function (sum, p) { return sum + netCents(p.line, p.qty); }, 0) / 100;
    }

    function tableMissing(err) {
        var code = String((err && err.code) || '');
        var msg = String((err && err.message) || err || '');
        return code === '42P01' || code === 'PGRST205' || /does not exist|schema cache|Could not find the table/i.test(msg);
    }

    // ── draft ─────────────────────────────────────────────────

    function blankQuote(patient) {
        var opt = newOption();
        var q = {
            id: null, quote_no: '', patient_id: null, patient_no: '', patient_name: '', patient_chinese_name: '',
            patient_phone: '', doctor_id: '', quote_date: today(), valid_until: addDays(today(), VALID_DAYS),
            status: 'draft', options: [opt], accepted_option: '', notes: '', internal_note: '', updated_at: null,
            clinic_id: '', clinic_tag: '', presented_at: null, accepted_at: null, declined_at: null, decline_reason: ''
        };
        if (patient) applyPatient(q, patient);
        return q;
    }

    function applyPatient(q, p) {
        q.patient_id = p.id || null;
        q.patient_no = p.patient_no || '';
        q.patient_name = p.full_name || p.patient_name || p.chinese_name || '';
        q.patient_chinese_name = p.chinese_name || p.patient_chinese_name || '';
        q.patient_phone = p.mobile_phone || p.phone_number || p.patient_phone || '';
    }

    function fromRow(row) {
        var q = blankQuote(null);
        Object.keys(q).forEach(function (k) {
            if (row[k] !== undefined && row[k] !== null) q[k] = row[k];
        });
        q.options = normalizeOptions(row.options);
        q.quote_date = String(q.quote_date || '').slice(0, 10);
        q.valid_until = String(q.valid_until || '').slice(0, 10);
        return q;
    }

    function cloneQuote(q) {
        return fromRow(JSON.parse(JSON.stringify(q)));
    }

    function option() {
        var q = state.draft;
        if (!q) return null;
        return optionById(q, state.optId) || q.options[0];
    }

    function findLine(id) {
        var q = state.draft;
        if (!q) return null;
        for (var o = 0; o < q.options.length; o++) {
            var visits = q.options[o].visits;
            for (var v = 0; v < visits.length; v++) {
                for (var i = 0; i < visits[v].lines.length; i++) {
                    if (visits[v].lines[i].id === id) {
                        return { opt: q.options[o], visit: visits[v], line: visits[v].lines[i], idx: i };
                    }
                }
            }
        }
        return null;
    }

    function visitById(id) {
        var q = state.draft;
        var hit = null;
        (q ? q.options : []).forEach(function (o) {
            o.visits.forEach(function (v) { if (v.id === id) hit = v; });
        });
        return hit;
    }

    function hasSends(lines) {
        return lines.some(function (l) { return (l.sends || []).length > 0; });
    }

    function quoteHasSends(q) {
        return q.options.some(function (o) { return hasSends(allLines(o)); });
    }

    /** Has anything on this quote ever gone to the bill? */
    function isStarted(q) {
        return q.options.some(function (o) { return o.started || hasSends(allLines(o)); });
    }

    /**
     * A declined quote, or an accepted one with nothing billed yet, is what the patient
     * saw: reopen before changing it. Once billing has started only the sent lines are fixed.
     */
    function isLocked() {
        var q = state.draft;
        return !!q && (q.status === 'declined' || (q.status === 'accepted' && !isStarted(q)));
    }

    function lineLocked(l) {
        return isLocked() || (l.sends || []).some(function (s) { return sendCounts(s, state.statuses); });
    }

    function markDirty() {
        state.dirty = true;
        var flag = document.querySelector('#quoteView .q-unsaved');
        if (flag) flag.hidden = false;
    }

    function confirmDiscard() {
        return !state.dirty || confirm(tr('quote.confirmDiscard'));
    }

    // ── data ──────────────────────────────────────────────────

    function doctorList() {
        return state.doctors.length ? state.doctors :
            ((typeof APP_DOCTORS !== 'undefined' && Array.isArray(APP_DOCTORS)) ? APP_DOCTORS : []);
    }

    function doctorById(id) {
        return doctorList().find(function (d) { return String(d.id) === String(id); }) || null;
    }

    function doctorName(d) {
        if (!d) return '';
        return String(d.display_name || d.english_name || d.chinese_name || d.doctor_code || '').trim();
    }

    // Same dentist list as the bill panel: one entry per person across branches.
    function doctorChoices() {
        var all = doctorList();
        return (typeof doctorsForBillDoctorDropdown === 'function') ? doctorsForBillDoctorDropdown(all) : all;
    }

    function choiceId(id) {
        if (!id) return '';
        var mapped = (typeof resolveBillDoctorDropdownId === 'function') ? resolveBillDoctorDropdownId(id, doctorList()) : '';
        return String(mapped || id);
    }

    function doctorOptions(selectedId) {
        var want = choiceId(selectedId);
        var list = doctorChoices().slice();
        // Keep a dentist saved on an old quote even if no longer offered.
        if (want && !list.some(function (d) { return String(d.id) === want; }) && doctorById(want)) list.push(doctorById(want));
        return '<option value="">' + h(tr('quote.pickDentist')) + '</option>' + list.map(function (d) {
            var label = (typeof billDoctorDropdownLabel === 'function' && billDoctorDropdownLabel(d)) || doctorName(d);
            return '<option value="' + h(d.id) + '"' + (String(d.id) === want ? ' selected' : '') + '>' + h(label) + '</option>';
        }).join('');
    }

    function loadRefs() {
        var catalog = SB.from('treatment_items').select('*').eq('is_active', true).order('item_name')
            .then(function (r) { state.catalog = (!r.error && r.data) ? r.data : []; }, function () { state.catalog = []; });
        var doctors = SB.from('doctors').select('*')
            .then(function (r) {
                state.doctors = (!r.error && r.data) ? r.data.filter(function (d) { return d.is_active !== false; }) : [];
            }, function () { state.doctors = []; });
        return Promise.all([catalog, doctors]);
    }

    function fetchQuotes() {
        return SB.from(TABLE).select('*').order('updated_at', { ascending: false }).limit(500).then(function (r) {
            if (r.error) throw r.error;
            return (r.data || []).map(fromRow);
        });
    }

    function load() {
        var seq = ++loadSeq;
        var owner = state.owner;
        state.loading = true;
        state.error = '';
        render();
        var quotes = fetchQuotes().then(function (rows) {
            if (owner !== state.owner) return;
            state.quotes = rows;
            state.missing = false;
        }, function (err) {
            if (owner !== state.owner) return;
            state.quotes = [];
            state.missing = tableMissing(err);
            if (!state.missing) state.error = String((err && err.message) || err);
        });
        return Promise.all([quotes, loadRefs()]).then(function () {
            if (seq !== loadSeq || owner !== state.owner) return;
            state.loading = false;
            state.loaded = true;
            // A clean quote on screen follows the database.
            if (state.draft && state.draft.id && !state.dirty) {
                var row = state.quotes.find(function (q) { return q.id === state.draft.id; });
                if (row) state.draft = cloneQuote(row);
            }
            render();
            refreshBillingState();
        });
    }

    function fetchPatient(id) {
        if (!id) return Promise.resolve(null);
        return SB.from('patients').select(PATIENT_COLS).eq('id', id).limit(1).then(function (r) {
            return (!r.error && r.data && r.data[0]) || null;
        }, function () { return null; });
    }

    function searchPatients(text) {
        var term = String(text || '').replace(/[,()*%\\"']/g, ' ').trim();
        var seq = (state.searchSeq = (state.searchSeq || 0) + 1);
        if (!term) { state.found = []; renderFound(); return; }
        var match = function (pattern, max) {
            return SB.from('patients').select(PATIENT_COLS)
                .or(['full_name', 'chinese_name', 'patient_no', 'phone_number', 'mobile_phone']
                    .map(function (c) { return c + '.ilike.' + pattern; }).join(','))
                .limit(max);
        };
        // Exact matches are asked for separately, so a common name can never push them off the list.
        Promise.all([match(term, 20), match('%' + term + '%', 30)]).then(function (results) {
            if (seq !== state.searchSeq) return;
            var seen = {};
            state.found = [];
            results.forEach(function (r) {
                ((!r.error && r.data) || []).forEach(function (p) {
                    if (!seen[p.id]) { seen[p.id] = true; state.found.push(p); }
                });
            });
            renderFound(true);
        });
    }

    function inChunks(table, cols, ids) {
        var jobs = [];
        for (var i = 0; i < ids.length; i += 100) {
            jobs.push(SB.from(table).select(cols).in('id', ids.slice(i, i + 100)).then(function (r) {
                if (r.error) throw r.error;
                return r.data || [];
            }));
        }
        return Promise.all(jobs).then(function (parts) {
            var byId = {};
            parts.forEach(function (rows) { rows.forEach(function (row) { byId[row.id] = row; }); });
            return byId;
        });
    }

    /** Has each sent item really been billed? Resolves { pending list id → { state, billId } }. */
    function fetchStatuses(quotes) {
        var sends = [];
        quotes.forEach(function (q) {
            q.options.forEach(function (o) {
                allLines(o).forEach(function (l) { sends = sends.concat(l.sends || []); });
            });
        });
        if (!sends.length) return Promise.resolve({});
        var ids = function (list) { return list.filter(function (v, i) { return v && list.indexOf(v) === i; }); };
        var pendingIds = ids(sends.map(function (s) { return s.bill_id ? '' : s.pending_id; }));
        // Pending lists hold no bill link of their own: the bill panel hands the
        // bill id to onPendingBilled, which keeps it on the quote.
        return inChunks('pending_bill_items', 'id,expires_on', pendingIds).then(function (pending) {
            var billIds = ids(sends.map(function (s) { return s.bill_id; }));
            return inChunks('bills', 'id,voided_at', billIds).then(function (bills) {
                var out = {};
                sends.forEach(function (s) {
                    var row = pending[s.pending_id];
                    var billId = s.bill_id || null;
                    if (billId) {
                        var bill = bills[billId];
                        out[s.pending_id] = { state: (!bill || bill.voided_at) ? 'void' : 'billed', billId: billId };
                    } else {
                        var live = row && String(row.expires_on || '').slice(0, 10) >= today();
                        out[s.pending_id] = { state: live ? 'waiting' : 'lapsed', billId: null };
                    }
                });
                return out;
            });
        }).catch(function () { return {}; });
    }

    function refreshBillingState() {
        var owner = state.owner;
        var list = state.draft ? [state.draft].concat(state.quotes) : state.quotes;
        return fetchStatuses(list).then(function (statuses) {
            if (owner !== state.owner) return;
            var before = JSON.stringify(state.statuses);
            Object.assign(state.statuses, statuses);
            if (JSON.stringify(state.statuses) !== before) render();
        });
    }

    // ── save ──────────────────────────────────────────────────

    function cleanForSave(q) {
        var options = q.options.map(function (o) {
            return {
                id: o.id, name: o.name.trim(), recommended: !!o.recommended, layout: o.layout,
                started: (o.started || hasSends(allLines(o))) || undefined,
                visits: o.visits.map(function (v) {
                    return {
                        id: v.id, title: v.title.trim(),
                        lines: v.lines.filter(function (l) { return !isBlankLine(l) || (l.sends || []).length; }).map(function (l) {
                            if (l.type === 'text') return { id: l.id, type: 'text', text: kit().cleanStored(l.text) };
                            return {
                                id: l.id, type: 'item', item_id: l.item_id, item_code: l.item_code, desc: l.desc.trim(),
                                tooth: l.tooth.trim(), qty: l.qty, price: l.price, disc: l.disc, note: l.note.trim(), sends: l.sends
                            };
                        })
                    };
                })
            };
        });
        return options;
    }

    function payloadFrom(q) {
        return {
            patient_id: q.patient_id,
            patient_no: q.patient_no || null,
            patient_name: q.patient_name.trim(),
            patient_chinese_name: q.patient_chinese_name || null,
            patient_phone: String(q.patient_phone || '').trim() || null,
            clinic_id: q.clinic_id || String((typeof currentClinicId !== 'undefined' && currentClinicId) || '') || null,
            clinic_tag: q.clinic_tag || ((typeof currentClinicCodeForTagging === 'function') ? currentClinicCodeForTagging() : '') || null,
            doctor_id: q.doctor_id || null,
            quote_date: q.quote_date || today(),
            valid_until: q.valid_until || null,
            status: q.status,
            options: cleanForSave(q),
            accepted_option: q.accepted_option || null,
            notes: kit().cleanStored(q.notes) || null,
            internal_note: q.internal_note.trim() || null,
            total: optionTotals(mainOption(q)).total,
            presented_at: q.presented_at,
            accepted_at: q.accepted_at,
            declined_at: q.declined_at,
            decline_reason: q.decline_reason || null,
            updated_by: userName(),
            updated_at: new Date().toISOString()
        };
    }

    function validate(q) {
        if (!q.patient_name.trim()) return tr('quote.errNoPatient');
        var lines = [];
        q.options.forEach(function (o) { lines = lines.concat(allLines(o)); });
        lines = lines.filter(function (l) { return !isBlankLine(l); });
        if (!lines.length) return tr('quote.errNoLines');
        if (lines.some(function (l) { return l.type === 'item' && !l.desc.trim(); })) return tr('quote.errNoDesc');
        return '';
    }

    function setBusy(on) {
        state.busy = on;
        ['quoteView', 'quoteLayer'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.inert = on;
        });
    }

    function storeRow(row) {
        var q = fromRow(row);
        state.quotes = [q].concat(state.quotes.filter(function (x) { return x.id !== q.id; }));
        return q;
    }

    function insertQuote(payload, attempt) {
        var prefix = nextQuoteNo([], payload.quote_date).slice(0, -2);
        return SB.from(TABLE).select('quote_no').like('quote_no', prefix + '%').then(function (r) {
            if (r.error) throw r.error;
            var taken = (r.data || []).map(function (x) { return x.quote_no; });
            payload.quote_no = nextQuoteNo(taken, payload.quote_date);
            return SB.from(TABLE).insert([payload]).select();
        }).then(function (r) {
            // Another PC took the same number a moment ago.
            if (r.error && r.error.code === '23505' && attempt < 4) return insertQuote(payload, attempt + 1);
            return r;
        });
    }

    /** Resolves true once the quote on screen is in the database. */
    function save(opts) {
        opts = opts || {};
        var q = state.draft;
        if (!q || state.busy) return Promise.resolve(false);
        var problem = state.missing ? tr('quote.errNotSetUp') : validate(q);
        if (problem) {
            if (!opts.quiet) alert(problem);
            return Promise.resolve(false);
        }
        var payload = payloadFrom(q);
        setBusy(true);
        var query;
        if (q.id) {
            query = SB.from(TABLE).update(payload).eq('id', q.id).eq('updated_at', q.updated_at).select();
        } else {
            payload.created_by = userName();
            query = insertQuote(payload, 0);
        }
        return query.then(function (r) {
            setBusy(false);
            if (r.error) throw r.error;
            if (!r.data || !r.data.length) return handleConflict(q);
            var saved = storeRow(r.data[0]);
            // Keep the on-screen object (dialogs hold on to its lines); take the server's stamps.
            q.id = saved.id;
            q.quote_no = saved.quote_no;
            q.updated_at = saved.updated_at;
            q.clinic_id = saved.clinic_id;
            q.clinic_tag = saved.clinic_tag;
            state.dirty = false;
            if (!opts.quiet) toast(tr('quote.saved', { NO: q.quote_no }));
            render();
            return true;
        }).catch(function (err) {
            setBusy(false);
            if (tableMissing(err)) { state.missing = true; render(); }
            alert(tableMissing(err) ? tr('quote.errNotSetUp') : tr('quote.errSave') + ' ' + ((err && err.message) || err));
            return false;
        });
    }

    function handleConflict(q) {
        return SB.from(TABLE).select('*').eq('id', q.id).then(function (r) {
            var latest = r.data && r.data[0];
            if (latest) q.updated_at = latest.updated_at;
            else { q.id = null; q.updated_at = null; q.quote_no = ''; }
            state.dirty = true;
            render();
            alert(tr('quote.errConflict'));
            return false;
        });
    }

    function canDelete(q) {
        return !!q && !!q.id && mayDelete() && !quoteHasSends(q);
    }

    function removeQuote(q) {
        if (state.busy || !canDelete(q)) return;
        if (!confirm(tr('quote.confirmDelete', { NO: q.quote_no, NAME: q.patient_name }))) return;
        var drop = function (list) { return list.filter(function (x) { return x.id !== q.id; }); };
        setBusy(true);
        // updated_at stops a row that another PC has since billed from being removed.
        SB.from(TABLE).delete().eq('id', q.id).eq('updated_at', q.updated_at).select().then(function (r) {
            setBusy(false);
            if (r.error) { alert(tr('quote.errSave') + ' ' + r.error.message); return; }
            if (!r.data || !r.data.length) {
                alert(tr('quote.errStale'));
                if (tabVisible()) showTab();
                return load();
            }
            state.quotes = drop(state.quotes);
            state.tab.quotes = drop(state.tab.quotes);
            if (state.draft && state.draft.id === q.id) {
                state.draft = null;
                state.dirty = false;
                if (state.fromTab) return returnToTab();
                state.view = 'list';
            }
            render();
            if (tabVisible()) renderTab();
            toast(tr('quote.deleted'));
        });
    }

    // ── navigation ────────────────────────────────────────────

    function openDraft(q) {
        state.draft = q;
        state.dirty = false;
        state.patient = null;
        state.found = [];
        state.layer = null;
        state.optId = mainOption(q).id;
        state.view = 'editor';
        render();
        window.scrollTo(0, 0);
        fetchPatient(q.patient_id).then(function (p) {
            if (state.draft !== q || !p) return;
            state.patient = p;
            render();
        });
        refreshBillingState();
    }

    function newQuote(patient, doctorId) {
        var q = blankQuote(patient);
        var seed = patient || null;
        if (!seed && state.patientFilter) {
            q.patient_id = state.patientFilter.id;
            q.patient_no = state.patientFilter.no;
            q.patient_name = state.patientFilter.name;
            q.patient_chinese_name = state.patientFilter.chinese;
        }
        q.doctor_id = doctorId ? String(doctorId) : '';
        openDraft(q);
    }

    function duplicateQuote() {
        var q = state.draft;
        if (!q) return;
        var copy = cloneQuote(q);
        copy.id = null;
        copy.quote_no = '';
        copy.updated_at = null;
        copy.status = 'draft';
        copy.accepted_option = '';
        copy.presented_at = copy.accepted_at = copy.declined_at = null;
        copy.decline_reason = '';
        copy.quote_date = today();
        copy.valid_until = addDays(today(), VALID_DAYS);
        copy.options.forEach(function (o) {
            o.started = false;
            allLines(o).forEach(function (l) { l.sends = []; });
        });
        openDraft(copy);
        state.dirty = true;
        render();
        toast(tr('quote.duplicated'));
    }

    function visibleScreen() {
        return RETURN_SCREENS.find(function (id) {
            var el = document.getElementById(id);
            return el && el.style.display !== 'none' && el.style.display !== '';
        }) || null;
    }

    function enter(from) {
        state.returnTo = from || visibleScreen() || state.returnTo;
        if (typeof showOnly === 'function') showOnly('quotationSection');
    }

    function goBack() {
        if (state.view === 'editor') {
            if (!confirmDiscard()) return;
            if (state.fromTab) return returnToTab();
            state.view = 'list';
            state.draft = null;
            state.dirty = false;
            state.layer = null;
            render();
            return;
        }
        var back = state.returnTo;
        state.patientFilter = null;
        state.returnTo = null;
        if (back && back !== 'dashboardSection' && typeof showOnly === 'function') showOnly(back);
        else if (typeof showDashboard === 'function') showDashboard();
    }

    function ensureOwner() {
        bind();
        // Never carry one user's view or draft into another login.
        if (state.owner !== userId()) {
            state = freshState(userId());
            setBusy(false);
        }
    }

    /** Dashboard card and screen restore. */
    function open() {
        ensureOwner();
        if (!state.dirty) {
            state.view = 'list';
            state.draft = null;
        }
        state.patientFilter = null;
        state.fromTab = false;
        state.filter = '';
        state.search = '';
        state.layer = null;
        return load();
    }

    function openForPatient(patient, opts) {
        opts = opts || {};
        if (!patient || !patient.id) { alert(tr('quote.errPickPatient')); return Promise.resolve(); }
        var from = visibleScreen();
        ensureOwner();
        if (state.dirty && !confirmDiscard()) { enter(from); render(); return Promise.resolve(); }
        state.dirty = false;
        state.draft = null;
        state.view = 'list';
        state.fromTab = false;
        state.filter = 'all';
        state.search = '';
        state.layer = null;
        state.patientFilter = {
            id: patient.id,
            no: patient.patient_no || '',
            name: patient.full_name || patient.patient_name || patient.chinese_name || '',
            chinese: patient.chinese_name || ''
        };
        enter(from);
        return load().then(function () {
            var mine = state.quotes.filter(function (q) { return String(q.patient_id) === String(patient.id); });
            // Nothing to look back at: go straight to a fresh quote.
            if (!mine.length && state.view === 'list') newQuote(patient, opts.doctorId);
        });
    }

    // ── consultation tab ──────────────────────────────────────

    function conPatient() {
        if (typeof conPatientId === 'undefined' || !conPatientId || typeof conPatientData === 'undefined' || !conPatientData) return null;
        return Object.assign({}, conPatientData, { id: conPatientId });
    }

    function tabVisible() {
        var pane = document.getElementById('con-quotes');
        var section = document.getElementById('consultationSection');
        return !!pane && !!section && pane.classList.contains('active') && section.style.display !== 'none';
    }

    function renderTab() {
        var box = document.getElementById('conQuoteTab');
        if (!box) return;
        var p = conPatient();
        if (!p) {
            box.innerHTML = '<div class="q-empty"><div class="q-empty-icon">🧾</div><p>' + h(tr('quote.tabNoPatient')) + '</p></div>';
            return;
        }
        var tab = state.tab;
        var mine = String(tab.patientId) === String(p.id);
        var body;
        if (mine && tab.error) {
            body = '<div class="q-empty"><p>' + h(tab.error) + '</p><button type="button" class="q-btn" data-act="tab-reload">' + h(tr('quote.checkAgain')) + '</button></div>';
        } else if (!mine || !tab.loaded) {
            body = '<div class="q-skeleton"></div><div class="q-skeleton"></div>';
        } else if (!tab.quotes.length) {
            body = '<div class="q-empty"><div class="q-empty-icon">🧾</div><p>' + h(tr('quote.tabEmpty')) + '</p></div>';
        } else {
            body = tab.quotes.map(rowHtml).join('');
        }
        box.innerHTML = '<div class="q-tabhead"><h2>' + h(tr('quote.forPatient', { NAME: p.full_name || p.chinese_name || '' })) + '</h2>' +
            '<button type="button" class="q-btn q-btn--primary" data-act="tab-new">+ ' + h(tr('quote.new')) + '</button></div>' +
            '<div class="q-list">' + body + '</div>';
    }

    /** The Quotations tab: only the patient who is on the consultation screen. */
    function showTab() {
        ensureOwner();
        var p = conPatient();
        if (!p) { renderTab(); return Promise.resolve(); }
        var id = String(p.id);
        if (String(state.tab.patientId) !== id) state.tab = { patientId: id, quotes: [], loaded: false, error: '' };
        var tab = state.tab;
        tab.error = '';
        renderTab();
        var rows = SB.from(TABLE).select('*').eq('patient_id', p.id).order('updated_at', { ascending: false }).then(function (r) {
            if (r.error) throw r.error;
            return (r.data || []).map(fromRow);
        });
        return Promise.all([rows, loadRefs()]).then(function (out) {
            if (state.tab !== tab) return;
            tab.quotes = out[0];
            tab.loaded = true;
            renderTab();
            return fetchStatuses(tab.quotes).then(function (statuses) {
                if (state.tab !== tab) return;
                Object.assign(state.statuses, statuses);
                renderTab();
            });
        }).catch(function (err) {
            if (state.tab !== tab) return;
            tab.error = tableMissing(err) ? tr('quote.errNotSetUp') : String((err && err.message) || err);
            renderTab();
        });
    }

    function onConPatientChange() {
        if (tabVisible()) showTab();
    }

    /** Open the full editor for this patient; Back returns to the tab. */
    function openFromTab(quoteId) {
        var p = conPatient();
        if (!p) { alert(tr('quote.errPickPatient')); return; }
        ensureOwner();
        if (state.dirty && !confirmDiscard()) { enter('consultationSection'); render(); return; }
        var quote = quoteId ? state.tab.quotes.find(function (x) { return x.id === quoteId; }) : null;
        if (quoteId && !quote) return;
        var sel = document.getElementById('conDoctorSelect');
        state.dirty = false;
        state.draft = null;
        state.fromTab = true;
        state.filter = 'all';
        state.search = '';
        state.patientFilter = { id: p.id, no: p.patient_no || '', name: p.full_name || p.chinese_name || '', chinese: p.chinese_name || '' };
        enter('consultationSection');
        if (quote) {
            state.quotes = [quote].concat(state.quotes.filter(function (x) { return x.id !== quote.id; }));
            openDraft(cloneQuote(quote));
        } else newQuote(p, sel && sel.value);
        load();
    }

    function returnToTab() {
        state.view = 'list';
        state.draft = null;
        state.dirty = false;
        state.layer = null;
        state.fromTab = false;
        state.patientFilter = null;
        state.returnTo = null;
        render();
        if (typeof showOnly === 'function') showOnly('consultationSection');
        if (typeof switchConTab === 'function') switchConTab('quotes');
    }

    function onTabClick(e) {
        var btn = e.target.closest('[data-act]');
        if (!btn) return;
        var id = btn.getAttribute('data-id');
        switch (btn.getAttribute('data-act')) {
        case 'open': openFromTab(id); break;
        case 'tab-new': openFromTab(''); break;
        case 'tab-reload': showTab(); break;
        case 'delete-row': removeQuote(state.tab.quotes.find(function (x) { return x.id === id; })); break;
        default: break;
        }
    }

    function openFromBillPanel() {
        if (typeof billPatId === 'undefined' || !billPatId) return;
        var patient = {
            id: billPatId,
            patient_no: billPatNo === '-' ? '' : billPatNo,
            full_name: billPatName === '-' ? '' : billPatName,
            chinese_name: billPatChineseName || ''
        };
        if (typeof syncPendingDraftFromInputs === 'function') syncPendingDraftFromInputs();
        var unsaved = (typeof pendingLists !== 'undefined' ? pendingLists : []).some(function (pl) {
            var filled = (pl.items || []).some(function (it) { return String(it.desc || '').trim() || Number(it.price); });
            return filled && !pl._hydratedFromBill && typeof isPendingListDirty === 'function' && isPendingListDirty(pl);
        });
        if (unsaved && !confirm(tr('quote.confirmLeaveBill'))) return;
        if (typeof closeBillPanel === 'function') closeBillPanel();
        openForPatient(patient);
    }

    // ── editing ───────────────────────────────────────────────

    function applyCatalog(line, item) {
        line.desc = item.item_name;
        line.item_id = item.id || null;
        line.item_code = item.item_code || '';
        var price = parsePrice(item.unit_price);
        line.price = price ? price : null;
    }

    function catalogMatch(text) {
        var want = String(text || '').trim().toLowerCase();
        if (!want) return null;
        return state.catalog.find(function (c) { return String(c.item_name || '').trim().toLowerCase() === want; }) || null;
    }

    function changed() {
        markDirty();
        render();
    }

    function focusLine(id, field) {
        var el = document.querySelector('#quoteView [data-line="' + id + '"] [data-f="' + (field || 'desc') + '"]') ||
            document.querySelector('#quoteView [data-line="' + id + '"] .pkg-rich-input');
        if (!el) return;
        el.focus();
        el.scrollIntoView({ block: 'center' });
    }

    function addLine(visit, line, afterIdx) {
        if (isLocked()) return;
        visit.lines.splice(afterIdx === undefined ? visit.lines.length : afterIdx + 1, 0, line);
        changed();
        focusLine(line.id);
    }

    function removeLine(id) {
        var hit = findLine(id);
        if (!hit || lineLocked(hit.line)) return;
        hit.visit.lines.splice(hit.idx, 1);
        state.undo = { visitId: hit.visit.id, line: hit.line, idx: hit.idx };
        changed();
        toast(tr('quote.lineRemoved', { NAME: (hit.line.type === 'text' ? tr('quote.textRow') : hit.line.desc) || '—' }), true);
    }

    function undoRemove() {
        var u = state.undo;
        var visit = u && visitById(u.visitId);
        if (!visit) return;
        state.undo = null;
        visit.lines.splice(u.idx, 0, u.line);
        hideToast();
        changed();
    }

    /** Up or down one place; past the edge of a visit it moves into the next one. */
    function moveLine(id, step) {
        var hit = findLine(id);
        if (!hit || isLocked()) return;
        if (hit.opt.layout === 'list') {
            // Swap places in the one visible list, leaving each hidden group its size.
            var flat = allLines(hit.opt);
            var next = flat[flat.indexOf(hit.line) + step];
            if (!next) return;
            var other = findLine(next.id);
            other.visit.lines[other.idx] = hit.line;
            hit.visit.lines[hit.idx] = next;
            changed();
            return;
        }
        var lines = hit.visit.lines;
        var to = hit.idx + step;
        if (to >= 0 && to < lines.length) {
            lines.splice(hit.idx, 1);
            lines.splice(to, 0, hit.line);
        } else {
            var v = hit.opt.visits.indexOf(hit.visit) + step;
            if (v < 0 || v >= hit.opt.visits.length) return;
            lines.splice(hit.idx, 1);
            var target = hit.opt.visits[v].lines;
            if (step < 0) target.push(hit.line); else target.unshift(hit.line);
        }
        changed();
    }

    function dropLine(dragId, visitId, beforeId, after) {
        var from = findLine(dragId);
        // The line dropped onto says which group to join.
        var target = beforeId && findLine(beforeId);
        var visit = target ? target.visit : visitById(visitId);
        if (!from || !visit || isLocked() || dragId === beforeId) return;
        from.visit.lines.splice(from.idx, 1);
        var at = visit.lines.length;
        if (beforeId) {
            var i = visit.lines.findIndex(function (l) { return l.id === beforeId; });
            if (i >= 0) at = after ? i + 1 : i;
        }
        visit.lines.splice(at, 0, from.line);
        changed();
    }

    function addOption(copyCurrent) {
        var q = state.draft;
        if (!q || isLocked() || q.options.length >= 6) return;
        var opt;
        if (copyCurrent) {
            opt = JSON.parse(JSON.stringify(option()));
            opt.id = newId('o');
            opt.recommended = false;
            opt.started = false;
            opt.name = opt.name ? opt.name + ' (2)' : '';
            opt.visits.forEach(function (v) {
                v.id = newId('v');
                v.lines.forEach(function (l) { l.id = newId('l'); l.sends = []; });
            });
        } else {
            opt = newOption();
            opt.layout = option().layout;
        }
        q.options.push(opt);
        state.optId = opt.id;
        changed();
    }

    /** The option the patient accepted, or one with billing on it, stays. */
    function removableOption(q, opt) {
        return !hasSends(allLines(opt)) && !(q.status === 'accepted' && q.accepted_option === opt.id);
    }

    function removeOption() {
        var q = state.draft;
        var opt = option();
        if (!q || isLocked() || q.options.length < 2 || !removableOption(q, opt)) return;
        if (allLines(opt).some(function (l) { return !isBlankLine(l); }) && !confirm(tr('quote.confirmRemoveOption'))) return;
        q.options = q.options.filter(function (o) { return o.id !== opt.id; });
        state.optId = q.options[0].id;
        changed();
    }

    /** Empty starter lines make way for what is being added. */
    function dropBlankLines(visit) {
        var opt = option();
        (opt.layout === 'list' ? opt.visits : [visit]).forEach(function (v) {
            v.lines = v.lines.filter(function (l) { return !isBlankLine(l); });
        });
    }

    function setLayout(layout) {
        var opt = option();
        if (!opt || isLocked() || LAYOUTS.indexOf(layout) < 0 || opt.layout === layout) return;
        opt.layout = layout;
        if (layout === 'list') {
            opt.visits.forEach(function (v) { v.lines = v.lines.filter(function (l) { return !isBlankLine(l); }); });
            if (!allLines(opt).length) opt.visits[opt.visits.length - 1].lines.push(blankLine());
        }
        changed();
    }

    function removeVisit(id) {
        var opt = option();
        var visit = visitById(id);
        if (!visit || isLocked() || opt.visits.length < 2 || hasSends(visit.lines)) return;
        if (visit.lines.some(function (l) { return !isBlankLine(l); }) && !confirm(tr(opt.layout === 'stage' ? 'quote.confirmRemoveStage' : 'quote.confirmRemoveVisit'))) return;
        opt.visits = opt.visits.filter(function (v) { return v.id !== id; });
        changed();
    }

    function discountAll(value) {
        if (isLocked()) return;
        var disc = parseDisc(value);
        allLines(option()).forEach(function (l) {
            if (l.type === 'item' && !lineLocked(l)) l.disc = disc;
        });
        changed();
        toast(tr('quote.discountApplied', { PCT: disc }));
    }

    function setStatus(status, extra) {
        var q = state.draft;
        if (!q) return Promise.resolve(false);
        var before = { status: q.status, accepted_option: q.accepted_option, accepted_at: q.accepted_at, declined_at: q.declined_at, decline_reason: q.decline_reason, presented_at: q.presented_at };
        q.status = status;
        Object.assign(q, extra || {});
        state.dirty = true;
        return save({ quiet: true }).then(function (ok) {
            if (!ok) Object.assign(q, before);
            else toast(tr('quote.status.' + status));
            render();
            return ok;
        });
    }

    function reopen() {
        var q = state.draft;
        if (!q) return;
        setStatus(q.presented_at ? 'presented' : 'draft', { accepted_at: null, declined_at: null, decline_reason: '' });
    }

    // ── send to bill ──────────────────────────────────────────

    function sendableRows(opt) {
        var rows = [];
        opt.visits.forEach(function (v, vi) {
            v.lines.forEach(function (l) {
                if (l.type !== 'item' || isBlankLine(l)) return;
                var lapsed = (l.sends || []).filter(function (s) { return !sendCounts(s, state.statuses); });
                rows.push({ line: l, visit: vi, remaining: remainingQty(l, state.statuses), lapsed: lapsed[lapsed.length - 1] || null });
            });
        });
        return rows;
    }

    function openSend() {
        var q = state.draft;
        if (!q || state.busy) return;
        if (state.missing) { alert(tr('quote.errNotSetUp')); return; }
        if (!q.patient_id) { alert(tr('quote.errLinkPatient')); return; }
        var problem = validate(q);
        if (problem) { alert(problem); return; }
        var opt = optionById(q, q.accepted_option) || option();
        fetchStatuses([q]).then(function (statuses) {
            if (state.draft !== q) return;
            Object.assign(state.statuses, statuses);
            statuses = state.statuses;
            var rows = sendableRows(opt);
            if (!rows.some(function (r) { return canSend(r.line, statuses); })) {
                alert(tr('quote.errNothingToSend'));
                render();
                return;
            }
            // By stage or visit, start with the first one that still has work: usually what
            // is done today. A plain list says nothing about timing, so nothing is ticked.
            var first = opt.layout === 'list' ? null : rows.find(function (r) { return canSend(r.line, statuses) && !r.lapsed; });
            var picks = {};
            rows.forEach(function (r) {
                if (first && r.visit === first.visit && !r.lapsed && canSend(r.line, statuses)) picks[r.line.id] = r.remaining;
            });
            var label = tr(opt.layout === 'list' ? 'quote.listLabelPlain' : (opt.layout === 'stage' ? 'quote.listLabelStage' : 'quote.listLabel'),
                { NO: q.quote_no || tr('quote.newNo'), N: (first ? first.visit : 0) + 1 });
            state.layer = { type: 'send', optId: opt.id, picks: picks, doctorId: choiceId(q.doctor_id), label: label };
            renderLayer();
        });
    }

    /** Rows that can be ticked without first checking an earlier bill. */
    function tickable(opt) {
        return sendableRows(opt).filter(function (r) { return !r.lapsed && canSend(r.line, state.statuses); });
    }

    function allPicked(opt, picks) {
        var rows = tickable(opt);
        return rows.length > 0 && rows.every(function (r) { return picks[r.line.id] === r.remaining; });
    }

    function sendPicks() {
        var layer = state.layer;
        var opt = optionById(state.draft, layer.optId);
        return sendableRows(opt).filter(function (r) {
            return layer.picks[r.line.id] > 0 && canSend(r.line, state.statuses);
        }).map(function (r) { return { line: r.line, qty: Math.min(layer.picks[r.line.id], r.remaining) }; });
    }

    function confirmSend() {
        var q = state.draft;
        var layer = state.layer;
        if (!q || !layer || layer.type !== 'send' || state.busy) return;
        var picks = sendPicks();
        if (!picks.length) return;
        if (!layer.doctorId) { alert(tr('quote.errNoDoctor')); return; }
        var opt = optionById(q, layer.optId);
        var doctorId = layer.doctorId;
        var label = String(layer.label || '').trim() || tr('quote.listLabel', { NO: q.quote_no, N: 1 });
        var before = { status: q.status, accepted_option: q.accepted_option, accepted_at: q.accepted_at, doctor_id: q.doctor_id };
        q.status = 'accepted';
        q.accepted_option = opt.id;
        q.accepted_at = q.accepted_at || new Date().toISOString();
        q.doctor_id = doctorId;
        state.dirty = true;

        // Saving first stops a quote changed on another PC from being billed twice.
        save({ quiet: true }).then(function (ok) {
            if (!ok) { Object.assign(q, before); render(); return; }
            var items = billItemsFrom(picks);
            var subtotal = picksTotal(picks);
            setBusy(true);
            return SB.from('pending_bill_items').insert([{
                patient_id: q.patient_id,
                patient_name: q.patient_name,
                patient_no: q.patient_no,
                label: label.replace(tr('quote.newNo'), q.quote_no),
                items: JSON.stringify(items),
                subtotal: subtotal,
                expires_on: today(),
                created_by: userName(),
                doctor_id: doctorId
            }]).select().then(function (r) {
                setBusy(false);
                if (r.error || !r.data || !r.data[0]) {
                    alert(tr('quote.errSend') + ' ' + ((r.error && r.error.message) || ''));
                    return;
                }
                var pendingId = r.data[0].id;
                var wasStarted = opt.started;
                opt.started = true;
                picks.forEach(function (p) {
                    p.line.sends = (p.line.sends || []).concat([{ pending_id: pendingId, bill_id: null, date: today(), qty: p.qty, by: userName() }]);
                });
                state.statuses[pendingId] = { state: 'waiting', billId: null };
                state.dirty = true;
                return save({ quiet: true }).then(function (stored) {
                    if (!stored) {
                        // Without the record on the quote the same work could be sent again.
                        opt.started = wasStarted;
                        picks.forEach(function (p) {
                            p.line.sends = p.line.sends.filter(function (s) { return s.pending_id !== pendingId; });
                        });
                        SB.from('pending_bill_items').delete().eq('id', pendingId).then(function () {});
                        render();
                        return;
                    }
                    state.layer = null;
                    render();
                    openBill(q, pendingId);
                    toast(tr('quote.sent', { AMT: money(subtotal) }));
                });
            });
        }).catch(function (e) {
            setBusy(false);
            alert(tr('quote.errSend') + ' ' + ((e && e.message) || e));
        });
    }

    function openBill(q, pendingId) {
        if (typeof openBillPanel !== 'function') return;
        window.billFocusPendingId = pendingId || null;
        openBillPanel({
            id: null,
            patient_id: q.patient_id,
            patient_name: q.patient_name,
            patient_chinese_name: q.patient_chinese_name,
            patient_no: q.patient_no
        });
    }

    // The bill panel tells us when a sent list becomes a bill, or is removed.
    function updateSends(pendingId, patientId, change) {
        if (!pendingId || !patientId || typeof SB === 'undefined') return Promise.resolve();
        delete state.statuses[pendingId];
        function apply(q) {
            var hit = false;
            q.options.forEach(function (o) {
                allLines(o).forEach(function (l) {
                    if (!(l.sends || []).some(function (s) { return s.pending_id === pendingId; })) return;
                    // Removing the list frees the line, but billing has still started.
                    o.started = true;
                    var next = change(l.sends);
                    if (JSON.stringify(next) !== JSON.stringify(l.sends)) hit = true;
                    l.sends = next;
                });
            });
            return hit;
        }
        return SB.from(TABLE).select('*').eq('patient_id', patientId).then(function (r) {
            if (r.error) return null;
            var jobs = (r.data || []).map(fromRow).filter(apply).map(function (q) {
                var stamp = new Date().toISOString();
                return SB.from(TABLE).update({ options: q.options, updated_at: stamp }).eq('id', q.id).select().then(function (u) {
                    if (u.error || !u.data || !u.data[0]) return;
                    storeRow(u.data[0]);
                    if (state.draft && state.draft.id === q.id) {
                        apply(state.draft);
                        state.draft.updated_at = u.data[0].updated_at;
                        render();
                    }
                    refreshBillingState();
                    if (tabVisible()) showTab();
                });
            });
            return Promise.all(jobs);
        }).catch(function () { /* billing must never fail because of a quote */ });
    }

    function onPendingBilled(pendingId, billId, patientId) {
        return updateSends(pendingId, patientId, function (sends) {
            return sends.map(function (s) {
                return s.pending_id === pendingId ? Object.assign({}, s, { bill_id: billId }) : s;
            });
        });
    }

    function onPendingRemoved(pendingId, patientId) {
        return updateSends(pendingId, patientId, function (sends) {
            return sends.filter(function (s) { return s.pending_id !== pendingId; });
        });
    }

    // ── printed document ──────────────────────────────────────
    // Labels follow the chosen document language, not the screen language.

    var WORDS = {
        title: ['Quotation', '報價單'],
        no: ['Quotation no.', '報價編號'],
        date: ['Date', '日期'],
        valid: ['Valid until', '有效期至'],
        patient: ['Patient', '病人'],
        patientNo: ['Patient no.', '病人編號'],
        phone: ['Phone', '電話'],
        dob: ['Date of birth', '出生日期'],
        hkid: ['HKID', '身份證號碼'],
        dentist: ['Dentist', '牙醫'],
        treatment: ['Treatment', '治療項目'],
        tooth: ['Tooth', '牙位'],
        qty: ['Qty', '數量'],
        fee: ['Unit fee', '單價'],
        disc: ['Disc.', '折扣'],
        amount: ['Amount', '金額'],
        option: ['Option', '方案'],
        recommended: ['Recommended', '建議方案'],
        chosen: ['Chosen by patient', '病人選定'],
        visit: ['Visit', '就診'],
        visitTotal: ['Visit total', '是次小計'],
        stage: ['Stage', '階段'],
        stageTotal: ['Stage total', '本階段小計'],
        subtotal: ['Subtotal', '小計'],
        discount: ['Discount', '折扣'],
        total: ['Total', '總額'],
        tbc: ['To be confirmed', '待定'],
        plusTbc: ['plus items to be confirmed', '另加待定項目'],
        glance: ['Options at a glance', '方案比較'],
        notes: ['Notes', '備註'],
        terms: ['This quotation is an estimate for your reference and is not a bill or receipt. Fees may change if the treatment plan changes after further examination.',
            '本報價單僅供參考，並非收費單或收據。如進一步檢查後治療計劃有變，費用或需調整。'],
        tel: ['Tel', '電話'],
        accept: ['Patient signature', '病人簽署'],
        sign: ['Dentist signature', '牙醫簽署'],
        chop: ['Clinic chop', '診所蓋章']
    };

    function word(key, lang) {
        var w = WORDS[key];
        if (lang === 'en') return h(w[0]);
        if (lang === 'zh') return h(w[1]);
        return h(w[1]) + ' <span class="qd-en">' + h(w[0]) + '</span>';
    }

    function clinicFor(q, lang) {
        var rec = (typeof clinicRecordFromId === 'function')
            ? (clinicRecordFromId(q.clinic_id) || clinicRecordFromId(typeof currentClinicId !== 'undefined' ? currentClinicId : '')) : null;
        if (!rec) return { names: [String((typeof currentClinicLabel !== 'undefined' && currentClinicLabel) || '')], lines: [], tel: '' };
        var pick = function (zh, en) {
            return (lang === 'en' ? [en || zh] : lang === 'zh' ? [zh || en] : [zh, en]).map(function (v) { return String(v || '').trim(); }).filter(Boolean);
        };
        return {
            names: pick(rec.chinese_name, rec.english_name),
            lines: pick(rec.address_chinese || rec.chinese_address, rec.address),
            tel: String(rec.tel || '').trim()
        };
    }

    function docStyles() {
        return '<style>' +
            '.qd{font-size:12.5px;line-height:1.5;color:#17212f;-webkit-print-color-adjust:exact;print-color-adjust:exact;}' +
            '.qd *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact;}' +
            '.qd-en{color:#64748b;font-weight:400;}' +
            '.qd-bar{height:6px;background:#0f4c81;border-radius:3px;margin-bottom:14px;}' +
            '.qd table{width:100%;border-collapse:collapse;}' +
            '.qd-head td{vertical-align:top;padding:0;}' +
            '.qd-clinic strong{display:block;font-size:18px;color:#0f4c81;line-height:1.3;}' +
            '.qd-clinic span{display:block;font-size:11px;color:#526075;}' +
            '.qd-title{text-align:right;font-size:26px;font-weight:700;color:#0f4c81;letter-spacing:1px;line-height:1.2;}' +
            '.qd-head table.qd-meta{width:auto;margin:6px 0 0 auto;}' +
            '.qd-meta td{padding:1px 0 1px 14px;font-size:11.5px;text-align:right;white-space:nowrap;}' +
            '.qd-meta td:first-child{color:#64748b;text-align:left;}' +
            '.qd-party{margin:14px 0;background:#f1f5f9;border-radius:8px;padding:10px 14px;}' +
            '.qd-party td{vertical-align:top;padding:0 8px 0 0;width:50%;}' +
            '.qd-label{font-size:10.5px;color:#64748b;text-transform:uppercase;letter-spacing:.5px;}' +
            '.qd-name{font-size:14.5px;font-weight:700;}' +
            '.qd-opt{margin:16px 0 0;}' +
            '.qd-opt-head{background:#0f4c81;color:#fff;padding:7px 12px;border-radius:6px 6px 0 0;font-size:13.5px;font-weight:700;}' +
            '.qd-opt-head .qd-en{color:#cfe0f2;}' +
            '.qd-tag{display:inline-block;margin-left:8px;padding:0 8px;border-radius:9px;background:#fbbf24;color:#3b2a00;font-size:10.5px;font-weight:700;}' +
            '.qd-tag .qd-en{color:#3b2a00;}' +
            '.qd-items th{font-size:10.5px;color:#475569;text-align:left;padding:6px 7px;border-bottom:2px solid #0f4c81;background:#f8fafc;vertical-align:bottom;}' +
            '.qd-items td{padding:6px 7px;border-bottom:1px solid #e2e8f0;vertical-align:top;}' +
            '.qd-items .qd-num{text-align:right;white-space:nowrap;}' +
            '.qd-items .qd-mid{text-align:center;}' +
            '.qd-visit td{background:#eaf2fb;font-weight:700;color:#0f4c81;border-bottom:1px solid #c7dbf0;}' +
            '.qd-visit-total td{font-size:11.5px;color:#475569;border-bottom:1px solid #c7dbf0;}' +
            '.qd-note{font-size:11px;color:#64748b;}' +
            '.qd ul{list-style:disc;padding-left:20px;margin:3px 0;}' +
            '.qd ol{list-style:decimal;padding-left:20px;margin:3px 0;}' +
            '.qd table.qd-totals{width:auto;margin:8px 0 0 auto;}' +
            '.qd-totals td{padding:2px 0 2px 26px;text-align:right;white-space:nowrap;}' +
            '.qd-totals td:first-child{color:#64748b;text-align:left;}' +
            '.qd-totals .qd-grand td{font-size:17px;font-weight:700;color:#0f4c81;border-top:2px solid #0f4c81;padding-top:5px;}' +
            '.qd-glance{margin-top:18px;}' +
            '.qd-glance h4,.qd-notes h4{margin:0 0 4px;font-size:12.5px;color:#0f4c81;}' +
            '.qd-glance td{padding:4px 8px;border-bottom:1px solid #e2e8f0;}' +
            '.qd-glance td:last-child{text-align:right;font-weight:700;white-space:nowrap;}' +
            '.qd-notes{margin-top:16px;}' +
            '.qd-terms{margin-top:16px;padding:8px 12px;border-left:3px solid #94a3b8;background:#f8fafc;font-size:10.5px;color:#475569;}' +
            '.qd-sign{margin-top:34px;}' +
            '.qd-sign td{vertical-align:bottom;padding:0 18px 0 0;width:33%;}' +
            '.qd-line{border-top:1px solid #334155;padding-top:4px;font-size:11px;color:#475569;margin-top:38px;}' +
            '.qd-chop{height:84px;border:1.5px dashed #94a3b8;border-radius:8px;text-align:center;padding-top:32px;font-size:11px;color:#94a3b8;}' +
            '</style>';
    }

    /**
     * opts: { lang: 'both'|'en'|'zh', copy: 'patient'|'insurance', fees: bool, only: optionId|'' }
     */
    function buildDocHtml(q, opts, ctx) {
        ctx = ctx || {};
        var lang = opts.lang || 'both';
        var insurance = opts.copy === 'insurance';
        // An insurer needs the breakdown, so fees are always shown on that copy.
        var fees = insurance || opts.fees !== false;
        var zh = lang !== 'en';
        var clinic = ctx.clinic || { names: [], lines: [], tel: '' };
        var doctor = ctx.doctor || null;
        var patient = ctx.patient || {};
        var letter = function (o) { return String.fromCharCode(65 + q.options.indexOf(o)); };
        var shown = q.options.filter(function (o) { return !opts.only || o.id === opts.only; })
            .filter(function (o) { return allLines(o).some(function (l) { return !isBlankLine(l); }); });
        var many = q.options.length > 1;

        var meta = [['no', h(q.quote_no || '—')], ['date', h(fmtDate(q.quote_date, lang === 'zh'))]];
        if (q.valid_until) meta.push(['valid', h(fmtDate(q.valid_until, lang === 'zh'))]);

        var out = docStyles() + '<div class="qd"><div class="qd-bar"></div>';
        out += '<table class="qd-head keep"><tr><td class="qd-clinic">' +
            clinic.names.map(function (n) { return '<strong>' + h(n) + '</strong>'; }).join('') +
            clinic.lines.map(function (n) { return '<span>' + h(n) + '</span>'; }).join('') +
            (clinic.tel ? '<span>' + word('tel', zh ? 'zh' : 'en') + ' ' + h(clinic.tel) + '</span>' : '') +
            '</td><td><div class="qd-title">' + (lang === 'zh' ? '報價單' : lang === 'en' ? 'QUOTATION' : '報價單 QUOTATION') + '</div>' +
            '<table class="qd-meta">' + meta.map(function (m) { return '<tr><td>' + word(m[0], lang) + '</td><td>' + m[1] + '</td></tr>'; }).join('') +
            '</table></td></tr></table>';

        var name = [q.patient_name, q.patient_chinese_name].filter(function (v, i, a) { return v && a.indexOf(v) === i; }).join('  ');
        var facts = [];
        if (q.patient_no) facts.push(word('patientNo', lang) + ': ' + h(q.patient_no));
        if (q.patient_phone) facts.push(word('phone', lang) + ': ' + h(q.patient_phone));
        if (insurance) {
            facts.push(word('dob', lang) + ': ' + h(patient.dob ? fmtDate(patient.dob, lang === 'zh') : '________'));
            facts.push(word('hkid', lang) + ': ' + h(patient.hkid || '________'));
        }
        out += '<div class="qd-party keep"><table><tr><td><div class="qd-label">' + word('patient', lang) + '</div>' +
            '<div class="qd-name">' + h(name || '—') + '</div>' + facts.map(function (f) { return '<div>' + f + '</div>'; }).join('') + '</td><td>';
        if (doctor) {
            var chineseName = String(doctor.chinese_name || '').trim();
            out += '<div class="qd-label">' + word('dentist', lang) + '</div><div class="qd-name">' +
                h([doctorName(doctor), chineseName !== doctorName(doctor) ? chineseName : ''].filter(Boolean).join('  ')) + '</div>' +
                [doctor.qualification, zh ? doctor.qualification_chinese : ''].filter(Boolean).map(function (v) {
                    return '<div class="qd-note">' + h(v) + '</div>';
                }).join('');
        }
        out += '</td></tr></table></div>';

        shown.forEach(function (o) {
            var t = optionTotals(o);
            var discounted = t.discount > 0;
            var tooth = insurance || allLines(o).some(function (l) { return l.type === 'item' && l.tooth; });
            var cols = 3 + (tooth ? 1 : 0) + (fees ? 2 + (discounted ? 1 : 0) : 0);
            out += '<div class="qd-opt' + (allLines(o).length <= 14 ? ' keep' : '') + '">';
            if (many || o.name) {
                out += '<div class="qd-opt-head keep">' + (many ? word('option', lang) + ' ' + letter(o) : '') +
                    (o.name ? (many ? ' · ' : '') + h(o.name) : '') +
                    (many && q.accepted_option === o.id ? '<span class="qd-tag">' + word('chosen', lang) + '</span>'
                        : many && o.recommended ? '<span class="qd-tag">' + word('recommended', lang) + '</span>' : '') + '</div>';
            }
            out += '<table class="qd-items"><thead><tr><th>#</th><th>' + word('treatment', lang) + '</th>' +
                (tooth ? '<th class="qd-mid">' + word('tooth', lang) + '</th>' : '') +
                '<th class="qd-mid">' + word('qty', lang) + '</th>' +
                (fees ? '<th class="qd-num">' + word('fee', lang) + '</th>' +
                    (discounted ? '<th class="qd-num">' + word('disc', lang) + '</th>' : '') +
                    '<th class="qd-num">' + word('amount', lang) + '</th>' : '') +
                '</tr></thead><tbody>';
            var visits = o.visits.filter(function (v) { return v.lines.some(function (l) { return !isBlankLine(l); }); });
            var stages = o.layout === 'stage';
            if (o.layout === 'list') visits = [{ title: '', lines: allLines(o) }];
            var no = 0;
            visits.forEach(function (v, vi) {
                var phased = o.layout !== 'list' && (stages || visits.length > 1 || v.title);
                if (phased) {
                    out += '<tr class="qd-visit"><td colspan="' + cols + '">' + word(stages ? 'stage' : 'visit', lang) + ' ' + (vi + 1) +
                        (v.title ? ' · ' + h(v.title) : '') + '</td></tr>';
                }
                v.lines.forEach(function (l) {
                    if (isBlankLine(l)) return;
                    if (l.type === 'text') {
                        out += '<tr><td colspan="' + cols + '">' + kit().richToHtml(kit().cleanStored(l.text)) + '</td></tr>';
                        return;
                    }
                    out += '<tr><td>' + (++no) + '</td><td>' + h(l.desc) +
                        (l.note ? '<div class="qd-note">' + h(l.note) + '</div>' : '') + '</td>' +
                        (tooth ? '<td class="qd-mid">' + h(l.tooth) + '</td>' : '') +
                        '<td class="qd-mid">' + h(l.qty) + '</td>';
                    if (fees) {
                        if (l.price === null) {
                            out += '<td class="qd-num" colspan="' + (discounted ? 3 : 2) + '">' + word('tbc', lang) + '</td>';
                        } else {
                            out += '<td class="qd-num">' + h(money(l.price)) + '</td>' +
                                (discounted ? '<td class="qd-num">' + (l.disc ? h(Math.round(l.disc * 100) / 100) + '%' : '') + '</td>' : '') +
                                '<td class="qd-num">' + h(money(netCents(l) / 100)) + '</td>';
                        }
                    }
                    out += '</tr>';
                });
                if (fees && phased && visits.length > 1) {
                    var vt = totalsOf(v.lines);
                    out += '<tr class="qd-visit-total"><td colspan="' + (cols - 1) + '" class="qd-num">' + word(stages ? 'stageTotal' : 'visitTotal', lang) +
                        '</td><td class="qd-num">' + h(money(vt.total)) + (vt.tbc ? ' +' : '') + '</td></tr>';
                }
            });
            out += '</tbody></table>';
            out += '<table class="qd-totals keep">' +
                (discounted && fees ? '<tr><td>' + word('subtotal', lang) + '</td><td>' + h(money(t.subtotal)) + '</td></tr>' +
                    '<tr><td>' + word('discount', lang) + '</td><td>− ' + h(money(t.discount)) + '</td></tr>' : '') +
                '<tr class="qd-grand"><td>' + word('total', lang) + '</td><td>' + h(money(t.total)) + '</td></tr>' +
                (t.tbc ? '<tr><td colspan="2">' + word('plusTbc', lang) + '</td></tr>' : '') +
                '</table></div>';
        });

        if (shown.length > 1) {
            out += '<div class="qd-glance keep"><h4>' + word('glance', lang) + '</h4><table>' +
                shown.map(function (o) {
                    var t = optionTotals(o);
                    return '<tr><td>' + word('option', lang) + ' ' + letter(o) + (o.name ? ' · ' + h(o.name) : '') + '</td><td>' +
                        h(money(t.total)) + (t.tbc ? ' +' : '') + '</td></tr>';
                }).join('') + '</table></div>';
        }
        if (kit().plainText(q.notes).trim()) {
            out += '<div class="qd-notes"><h4>' + word('notes', lang) + '</h4>' + kit().richToHtml(kit().cleanStored(q.notes)) + '</div>';
        }
        out += '<div class="qd-terms keep">' +
            (zh ? '<div>' + h(WORDS.terms[1]) + '</div>' : '') +
            (lang !== 'zh' ? '<div>' + h(WORDS.terms[0]) + '</div>' : '') + '</div>';

        out += '<table class="qd-sign keep"><tr>';
        if (insurance) {
            out += '<td><div class="qd-line">' + word('accept', lang) + ' / ' + word('date', lang) + '</div></td>' +
                '<td><div class="qd-line">' + word('sign', lang) + (doctor ? ' · ' + h(doctorName(doctor)) : '') + ' / ' + word('date', lang) + '</div></td>' +
                '<td><div class="qd-chop">' + word('chop', lang) + '</div></td>';
        } else {
            out += '<td><div class="qd-line">' + word('accept', lang) + '</div></td>' +
                '<td><div class="qd-line">' + word('date', lang) + '</div></td><td></td>';
        }
        out += '</tr></table></div>';
        return out;
    }

    var DOC_PREF = 'quote_doc_options';

    function docOptions() {
        var base = { lang: 'both', copy: 'patient', fees: true, only: '' };
        try { Object.assign(base, JSON.parse(localStorage.getItem(DOC_PREF) || '{}')); } catch (e) { /* ignore */ }
        base.only = state.docOnly || '';
        return base;
    }

    function setDocOption(key, value) {
        if (key === 'only') { state.docOnly = value; return; }
        var saved = docOptions();
        saved[key] = value;
        delete saved.only;
        try { localStorage.setItem(DOC_PREF, JSON.stringify(saved)); } catch (e) { /* ignore */ }
    }

    function documentHtml(q) {
        var opts = docOptions();
        if (opts.only && !optionById(q, opts.only)) opts.only = '';
        return buildDocHtml(q, opts, {
            clinic: clinicFor(q, opts.lang),
            doctor: doctorById(q.doctor_id),
            patient: state.patient || {}
        });
    }

    function printable(q) {
        var has = q.options.some(function (o) { return allLines(o).some(function (l) { return !isBlankLine(l); }); });
        if (!q.patient_name.trim()) { alert(tr('quote.errNoPatient')); return false; }
        if (!has) { alert(tr('quote.errNoLines')); return false; }
        return true;
    }

    // A copy handed out should be on record, and counts as presented.
    function recordPresented(q) {
        if (state.missing || validate(q)) return Promise.resolve();
        var fresh = q.status === 'draft';
        if (fresh) {
            q.status = 'presented';
            q.presented_at = new Date().toISOString();
        }
        if (!fresh && !state.dirty && q.id) return Promise.resolve();
        return save({ quiet: true }).then(function (ok) {
            if (!ok && fresh) { q.status = 'draft'; q.presented_at = null; render(); }
        });
    }

    function print() {
        var q = state.draft;
        if (!q || !printable(q) || typeof CFG === 'undefined' || !CFG.openContentPrintPopup) return;
        if (typeof confirmPrintReminder === 'function' && !confirmPrintReminder()) return;
        var opened = CFG.openContentPrintPopup({
            title: tr('quote.title') + ' ' + (q.quote_no || ''),
            bodyHtml: documentHtml(q),
            docType: 'letters',
            skipConfirm: true
        });
        if (!opened) { alert(tr('quote.errPopup')); return; }
        recordPresented(q).then(renderPreviewSheet);
    }

    function pdfFileName(q) {
        var name = [q.quote_no || 'Quotation', q.patient_name].filter(Boolean).join(' - ');
        return name.replace(/[\\/:*?"<>|\x00-\x1f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) + '.pdf';
    }

    function savePdf() {
        var q = state.draft;
        if (!q || state.pdfBusy || !printable(q)) return;
        state.pdfBusy = true;
        showPdfBusy();
        // Record first, so the file carries the quotation number.
        recordPresented(q).then(function () {
            var html = documentHtml(q);
            var filename = pdfFileName(q);
            return kit().loadPdfLibs().then(function () {
                return kit().renderPdf(html, kit().pdfPaper());
            }).then(function (pdf) {
                pdf.save(filename);
            });
        }).catch(function (e) {
            alert(tr('quote.errPdf') + ' ' + ((e && e.message) || e));
        }).then(function () {
            state.pdfBusy = false;
            showPdfBusy();
            renderPreviewSheet();
        });
    }

    function showPdfBusy() {
        Array.prototype.forEach.call(document.querySelectorAll('#quoteApp [data-act="pdf"]'), function (b) {
            b.disabled = state.pdfBusy;
            b.querySelector('span').textContent = tr(state.pdfBusy ? 'quote.pdfWorking' : 'quote.pdf');
        });
    }

    // ── screen: list ──────────────────────────────────────────

    var FILTERS = ['all', 'draft', 'presented', 'accepted', 'partly', 'billed', 'declined', 'expired'];

    function pill(status) {
        return '<span class="q-pill q-pill--' + status + '">' + h(tr('quote.status.' + status)) + '</span>';
    }

    function initials(q) {
        var zh = String(q.patient_chinese_name || '').trim();
        if (zh) return zh.charAt(0);
        var words = String(q.patient_name || '?').trim().split(/\s+/);
        return (words[0].charAt(0) + (words[1] ? words[1].charAt(0) : '')).toUpperCase();
    }

    function setupBanner() {
        if (!state.missing) return '';
        return '<div class="q-banner q-banner--setup"><div><strong>' + h(tr('quote.setupTitle')) + '</strong>' +
            '<p>' + h(tr('quote.setupBody')) + '</p></div>' +
            '<div class="q-banner-actions"><button type="button" class="q-btn q-btn--primary" data-act="copy-sql">' + h(tr('quote.copySql')) + '</button>' +
            '<button type="button" class="q-btn" data-act="reload">' + h(tr('quote.checkAgain')) + '</button></div></div>';
    }

    function kpiHtml(list) {
        var day = today();
        var soon = addDays(day, 7);
        var k = { waiting: [0, 0], todo: [0, 0], expiring: [0, 0], rate: [0, 0] };
        list.forEach(function (q) {
            var s = displayStatus(q, state.statuses, day);
            var total = optionTotals(mainOption(q)).total;
            if (s === 'presented') { k.waiting[0]++; k.waiting[1] += total; }
            if (s === 'accepted' || s === 'partly') {
                k.todo[0]++;
                var p = billProgress(mainOption(q), state.statuses, true);
                k.todo[1] += p.total - p.sent;
            }
            if ((s === 'presented' || s === 'draft') && q.valid_until && q.valid_until <= soon) { k.expiring[0]++; k.expiring[1] += total; }
            if (q.status === 'accepted') k.rate[0]++;
            if (q.status === 'accepted' || q.status === 'declined' || s === 'expired') k.rate[1]++;
        });
        function card(tone, label, value, sub, filter) {
            var inner = '<span>' + h(label) + '</span><strong>' + h(value) + '</strong><small>' + h(sub) + '</small>';
            if (!filter) return '<div class="q-kpi q-kpi--' + tone + '">' + inner + '</div>';
            return '<button type="button" class="q-kpi q-kpi--' + tone + (state.filter === filter ? ' is-on' : '') + '" data-act="filter" data-filter="' + filter + '" data-no-click-guard="1">' + inner + '</button>';
        }
        return '<div class="q-kpis">' +
            card('blue', tr('quote.kpiWaiting'), money(k.waiting[1]), tr('quote.kpiCount', { N: k.waiting[0] }), 'presented') +
            card('green', tr('quote.kpiTodo'), money(k.todo[1]), tr('quote.kpiCount', { N: k.todo[0] }), 'todo') +
            card('amber', tr('quote.kpiExpiring'), String(k.expiring[0]), money(k.expiring[1]), 'expiring') +
            card('violet', tr('quote.kpiRate'), k.rate[1] ? Math.round(k.rate[0] * 100 / k.rate[1]) + '%' : '—',
                tr('quote.kpiRateSub', { A: k.rate[0], B: k.rate[1] })) +
            '</div>';
    }

    function matchesFilter(q, day) {
        var f = state.filter;
        if (!f || f === 'all') return true;
        var s = displayStatus(q, state.statuses, day);
        if (f === 'todo') return s === 'accepted' || s === 'partly';
        if (f === 'expiring') return (s === 'presented' || s === 'draft') && !!q.valid_until && q.valid_until <= addDays(day, 7);
        return s === f;
    }

    /** Names show only for one patient, after a search, or after tapping a count. */
    function namesShown() {
        return !!state.patientFilter || !!state.filter || state.search.trim().length >= 2;
    }

    function filteredQuotes() {
        var day = today();
        var words = state.search.toLowerCase().split(/\s+/).filter(Boolean);
        return state.quotes.filter(function (q) {
            if (state.patientFilter && String(q.patient_id) !== String(state.patientFilter.id)) return false;
            if (!matchesFilter(q, day)) return false;
            var text = [q.quote_no, q.patient_name, q.patient_chinese_name, q.patient_no, q.patient_phone]
                .concat(q.options.map(function (o) { return o.name + ' ' + allLines(o).map(function (l) { return l.desc; }).join(' '); }))
                .join(' ').toLowerCase();
            return words.every(function (w) { return text.indexOf(w) >= 0; });
        });
    }

    function rowsHtml() {
        if (state.loading && !state.loaded) {
            return '<div class="q-skeleton"></div><div class="q-skeleton"></div><div class="q-skeleton"></div>';
        }
        if (state.error) {
            return '<div class="q-empty"><p>' + h(state.error) + '</p><button type="button" class="q-btn" data-act="reload">' + h(tr('quote.checkAgain')) + '</button></div>';
        }
        if (state.quotes.length && !namesShown()) {
            return '<div class="q-empty q-hidden-names"><div class="q-empty-icon">🔒</div><h3>' + h(tr('quote.hiddenTitle')) + '</h3>' +
                '<p>' + h(tr('quote.hiddenBody')) + '</p></div>';
        }
        var rows = filteredQuotes();
        if (!rows.length) {
            var none = !state.quotes.length || state.patientFilter;
            return '<div class="q-empty"><div class="q-empty-icon">🧾</div><h3>' + h(tr(none ? 'quote.emptyTitle' : 'quote.noMatch')) + '</h3>' +
                '<p>' + h(tr(none ? 'quote.emptyBody' : 'quote.noMatchBody')) + '</p>' +
                '<button type="button" class="q-btn q-btn--primary" data-act="new">+ ' + h(tr('quote.new')) + '</button></div>';
        }
        return rows.map(rowHtml).join('');
    }

    function rowHtml(q) {
        var s = displayStatus(q, state.statuses, today());
        var opt = mainOption(q);
        var t = optionTotals(opt);
        var names = allLines(opt).filter(function (l) { return l.type === 'item' && l.desc; }).map(function (l) { return l.desc; });
        var p = q.status === 'accepted' ? billProgress(opt, state.statuses, true) : null;
        var row = '<button type="button" class="q-row" data-act="open" data-id="' + h(q.id) + '">' +
            '<span class="q-avatar">' + h(initials(q)) + '</span>' +
            '<span class="q-row-who"><strong>' + h(q.patient_name) + (q.patient_chinese_name && q.patient_chinese_name !== q.patient_name ? ' ' + h(q.patient_chinese_name) : '') + '</strong>' +
            '<small>' + h([q.quote_no, fmtDate(q.quote_date, isZh()), q.patient_no, doctorName(doctorById(q.doctor_id))].filter(Boolean).join(' · ')) + '</small></span>' +
            '<span class="q-row-what"><span>' + h(names.slice(0, 3).join(', ') || '—') + (names.length > 3 ? ' …' : '') + '</span>' +
            (q.options.length > 1 ? '<small>' + h(tr('quote.optionCount', { N: q.options.length })) + '</small>' : '') + '</span>' +
            '<span class="q-row-money"><strong>' + h(money(t.total)) + '</strong>' +
            (p ? '<span class="q-meter"><i style="width:' + (p.total ? Math.round(p.sent * 100 / p.total) : (p.done ? 100 : 0)) + '%"></i></span>' : '') + '</span>' +
            '<span class="q-row-status">' + pill(s) + '</span></button>';
        if (!mayDelete()) return row;
        var label = tr('quote.delete') + ' ' + q.quote_no;
        return '<div class="q-row-wrap">' + row + (canDelete(q)
            ? '<button type="button" class="q-row-del" data-act="delete-row" data-id="' + h(q.id) + '" title="' + h(label) + '" aria-label="' + h(label) + '">🗑</button>'
            : '<span class="q-row-del q-row-del--off" title="' + h(tr('quote.sentNoDelete')) + '"></span>') + '</div>';
    }

    function listHtml() {
        var scope = state.patientFilter
            ? state.quotes.filter(function (q) { return String(q.patient_id) === String(state.patientFilter.id); })
            : state.quotes;
        var day = today();
        var counts = {};
        scope.forEach(function (q) { var s = displayStatus(q, state.statuses, day); counts[s] = (counts[s] || 0) + 1; });
        var out = '<header class="q-hero"><div>' +
            '<button type="button" class="q-back" data-act="back">← ' + h(tr('quote.back')) + '</button>' +
            '<h1>' + h(tr('quote.heading')) + '</h1><p>' + h(state.patientFilter
                ? tr('quote.forPatient', { NAME: state.patientFilter.name }) : tr('quote.tagline')) + '</p></div>' +
            '<button type="button" class="q-btn q-btn--hero" data-act="new">+ ' + h(tr('quote.new')) + '</button></header>';
        out += setupBanner();
        if (!state.missing) out += kpiHtml(scope);
        out += '<div class="q-toolbar"><input type="search" class="q-search" data-f="search" value="' + h(state.search) +
            '" placeholder="' + h(tr('quote.searchPh')) + '" aria-label="' + h(tr('quote.searchPh')) + '">' +
            '<div class="q-chips">' + FILTERS.map(function (f) {
                var n = f === 'all' ? scope.length : (counts[f] || 0);
                var on = state.filter === f || (f === 'all' && !state.filter && !!state.patientFilter);
                return '<button type="button" class="q-chip' + (on ? ' is-on' : '') + '" data-no-click-guard="1" data-act="filter" data-filter="' + f + '">' +
                    h(f === 'all' ? tr('quote.all') : tr('quote.status.' + f)) + ' <b>' + n + '</b></button>';
            }).join('') +
            (state.patientFilter ? '<button type="button" class="q-chip" data-act="all-patients">✕ ' + h(tr('quote.allPatients')) + '</button>' : '') +
            '</div></div>';
        return out + '<div class="q-list" id="quoteRows">' + rowsHtml() + '</div>';
    }

    // ── screen: editor ────────────────────────────────────────

    function stepperHtml(q, status) {
        var step = { draft: 0, presented: 1, expired: 1, declined: 1, accepted: 2, partly: 3, billed: 4 }[status];
        var names = ['draft', 'presented', status === 'declined' ? 'declined' : 'accepted', 'billed'];
        return '<ol class="q-steps">' + names.map(function (n, i) {
            var cls = i < step ? 'is-done' : (i === step ? 'is-now' : '');
            if (status === 'declined') cls = i < 2 ? 'is-done' : (i === 2 ? 'is-bad' : '');
            if (status === 'billed') cls = 'is-done';
            var label = i === 3 && status === 'partly' ? 'partly' : n;
            return '<li class="' + cls + '"><span>' + (i < step ? '✓' : i + 1) + '</span>' + h(tr('quote.status.' + label)) + '</li>';
        }).join('') + '</ol>';
    }

    function patientCardHtml(q) {
        if (q.patient_id) {
            var p = state.patient || {};
            var facts = [q.patient_no, q.patient_phone, p.dob ? tr('quote.dob') + ' ' + fmtDate(p.dob, isZh()) : ''].filter(Boolean);
            return '<section class="q-card q-patient"><span class="q-avatar q-avatar--lg">' + h(initials(q)) + '</span>' +
                '<div class="q-patient-id"><strong>' + h(q.patient_name) + (q.patient_chinese_name && q.patient_chinese_name !== q.patient_name ? ' <em>' + h(q.patient_chinese_name) + '</em>' : '') + '</strong>' +
                '<small>' + h(facts.join('  ·  ')) + '</small></div>' +
                (q.status !== 'accepted' && !isLocked() && !quoteHasSends(q) ? '<button type="button" class="q-btn q-btn--sm" data-act="unlink">' + h(tr('quote.changePatient')) + '</button>' : '') +
                '</section>';
        }
        var slots = (typeof activePatientSlots !== 'undefined' ? activePatientSlots : []).filter(function (s) { return s && s.id; });
        var ro = isLocked() ? ' readonly' : '';
        return '<section class="q-card q-find">' +
            '<div class="q-find-search"><label>' + h(tr('quote.findPatient')) + '</label>' +
            '<input type="search" data-f="patient-search" autocomplete="off" placeholder="' + h(tr('quote.findPatientPh')) + '"' + ro + '>' +
            '<div class="q-found" id="quoteFound" hidden></div>' +
            (slots.length ? '<div class="q-slots">' + slots.map(function (s) {
                return '<button type="button" class="q-chip" data-act="use-slot" data-id="' + h(s.id) + '">👤 ' + h(s.full_name || s.chinese_name) + (s.patient_no ? ' · ' + h(s.patient_no) : '') + '</button>';
            }).join('') + '</div>' : '') +
            '</div><div class="q-find-or"><span>' + h(tr('quote.or')) + '</span></div>' +
            '<div class="q-find-manual"><label>' + h(tr('quote.enquiryName')) + '</label>' +
            '<input type="text" data-f="patient_name" value="' + h(q.patient_name) + '" placeholder="' + h(tr('quote.namePh')) + '"' + ro + '>' +
            '<input type="tel" data-f="patient_phone" value="' + h(q.patient_phone) + '" placeholder="' + h(tr('quote.phonePh')) + '"' + ro + '></div></section>';
    }

    function renderFound(searched) {
        var box = document.getElementById('quoteFound');
        if (!box) return;
        if (!state.found.length) {
            box.hidden = !searched;
            box.innerHTML = searched ? '<div class="q-found-none">' + h(tr('quote.noPatient')) + '</div>' : '';
            return;
        }
        box.hidden = false;
        box.innerHTML = state.found.map(function (p) {
            return '<button type="button" class="q-found-row" data-act="pick-patient" data-id="' + h(p.id) + '">' +
                '<strong>' + h(p.full_name || '') + ' ' + h(p.chinese_name || '') + '</strong>' +
                '<small>' + h([p.patient_no, p.dob ? fmtDate(p.dob, isZh()) : '', p.mobile_phone || p.phone_number].filter(Boolean).join(' · ')) + '</small></button>';
        }).join('');
    }

    function metaHtml(q) {
        var dis = isLocked() ? ' disabled' : '';
        return '<section class="q-card q-meta">' +
            '<label><span>' + h(tr('quote.dentist')) + '</span><select data-f="doctor_id"' + dis + '>' + doctorOptions(q.doctor_id) + '</select></label>' +
            '<label><span>' + h(tr('quote.date')) + '</span><input type="date" data-f="quote_date" value="' + h(q.quote_date) + '"' + dis + '></label>' +
            '<label><span>' + h(tr('quote.validUntil')) + '</span><input type="date" data-f="valid_until" value="' + h(q.valid_until) + '"' + dis + '></label>' +
            '<div class="q-quick">' + [14, 30, 60].map(function (n) {
                var on = q.valid_until === addDays(q.quote_date, n);
                return '<button type="button" class="q-chip' + (on ? ' is-on' : '') + '" data-act="valid" data-days="' + n + '" data-no-click-guard="1"' + dis + '>' + h(tr('quote.days', { N: n })) + '</button>';
            }).join('') + '</div></section>';
    }

    function optionTabsHtml(q) {
        var tabs = q.options.map(function (o, i) {
            var t = optionTotals(o);
            return '<button type="button" role="tab" class="q-tab' + (o.id === option().id ? ' is-on' : '') + '" data-act="tab" data-id="' + h(o.id) + '" data-no-click-guard="1">' +
                '<span class="q-tab-letter">' + String.fromCharCode(65 + i) + '</span>' +
                '<span class="q-tab-body"><b data-tab-name="' + h(o.id) + '">' + h(o.name || tr('quote.option') + ' ' + String.fromCharCode(65 + i)) + '</b>' +
                '<small data-tab-total="' + h(o.id) + '">' + h(money(t.total)) + (t.tbc ? ' +' : '') + '</small></span>' +
                (q.accepted_option === o.id && q.status === 'accepted' ? '<span class="q-tab-mark q-tab-mark--ok">✓</span>' : (o.recommended ? '<span class="q-tab-mark">★</span>' : '')) +
                '</button>';
        }).join('');
        var add = !isLocked() && q.options.length < 6
            ? '<button type="button" class="q-tab q-tab--add" data-act="add-option">+ ' + h(tr('quote.addOption')) + '</button>' : '';
        return '<div class="q-tabs" role="tablist">' + tabs + add + '</div>';
    }

    function optionBarHtml(q) {
        var o = option();
        if (isLocked()) return '';
        return '<div class="q-optbar"><input type="text" data-f="option-name" value="' + h(o.name) + '" placeholder="' + h(tr('quote.optionNamePh')) + '" aria-label="' + h(tr('quote.optionNamePh')) + '">' +
            (q.options.length > 1 ? '<button type="button" class="q-btn q-btn--sm' + (o.recommended ? ' is-on' : '') + '" data-act="recommend">★ ' + h(tr('quote.recommend')) + '</button>' : '') +
            (q.options.length < 6 ? '<button type="button" class="q-btn q-btn--sm" data-act="copy-option">⧉ ' + h(tr('quote.copyOption')) + '</button>' : '') +
            (q.options.length > 1 && removableOption(q, o) ? '<button type="button" class="q-btn q-btn--sm q-btn--danger" data-act="remove-option">🗑 ' + h(tr('quote.removeOption')) + '</button>' : '') +
            '</div>';
    }

    function sentBadge(l) {
        if (!(l.sends || []).length) return '';
        var live = l.sends.filter(function (s) { return sendCounts(s, state.statuses); });
        if (!live.length) {
            var last = l.sends[l.sends.length - 1];
            return '<span class="q-sent q-sent--warn">⚠ ' + h(tr('quote.lapsed', { DATE: fmtDate(last.date, isZh()) })) + '</span>';
        }
        var qty = sentQty(l, state.statuses);
        var billed = live.every(function (s) { return s.bill_id || (state.statuses[s.pending_id] || {}).state === 'billed'; });
        var date = fmtDate(live[live.length - 1].date, isZh());
        return '<span class="q-sent' + (billed ? ' q-sent--ok' : '') + '">✓ ' + h(tr(billed ? 'quote.lineBilled' : 'quote.lineSent', { N: qty, OF: l.qty, DATE: date })) + '</span>';
    }

    function lineHtml(l) {
        var locked = lineLocked(l);
        var frozen = isLocked();
        var ro = locked ? ' readonly' : '';
        var handle = frozen ? '<span class="q-handle q-handle--off"></span>'
            : '<span class="q-handle" draggable="true" data-drag="' + h(l.id) + '" title="' + h(tr('quote.drag')) + '">⋮⋮</span>';
        var tools = '<div class="q-line-tools">' + (frozen ? '' :
            '<button type="button" data-act="up" data-no-click-guard="1" title="' + h(tr('quote.moveUp')) + '" aria-label="' + h(tr('quote.moveUp')) + '">▲</button>' +
            '<button type="button" data-act="down" data-no-click-guard="1" title="' + h(tr('quote.moveDown')) + '" aria-label="' + h(tr('quote.moveDown')) + '">▼</button>' +
            (locked ? '' : '<button type="button" class="q-x" data-act="remove" data-no-click-guard="1" title="' + h(tr('quote.remove')) + '" aria-label="' + h(tr('quote.remove')) + '">✕</button>')) + '</div>';
        if (l.type === 'text') {
            return '<div class="q-line q-line--text' + (frozen ? ' q-locked' : '') + '" data-line="' + h(l.id) + '">' + handle +
                '<div class="q-line-textbody">' + kit().richHtml('data-q-rich="line"', tr('quote.textPh')) + '</div>' + tools + '</div>';
        }
        var f = function (label, inner, cls) {
            return '<label class="q-f ' + cls + '"><span>' + h(label) + '</span>' + inner + '</label>';
        };
        return '<div class="q-line' + (locked ? ' is-fixed' : '') + '" data-line="' + h(l.id) + '">' + handle +
            '<div class="q-f q-f-desc"><div class="q-combo">' +
            '<input type="text" data-f="desc" autocomplete="off" value="' + h(l.desc) + '" title="' + h(l.desc) + '" placeholder="' + h(tr('quote.treatmentPh')) + '" aria-label="' + h(tr('quote.treatment')) + '"' + ro + '>' +
            (locked ? '' : '<button type="button" class="q-drop" tabindex="-1" data-act="drop" data-no-click-guard="1" aria-label="' + h(tr('quote.showList')) + '">▾</button>') +
            '<div class="q-picker" role="listbox" hidden></div></div>' +
            '<div class="q-under">' +
            (l.note || l.showNote ? '<input type="text" class="q-note" data-f="note" value="' + h(l.note) + '" placeholder="' + h(tr('quote.notePh')) + '" aria-label="' + h(tr('quote.notePh')) + '"' + ro + '>'
                : (locked ? '' : '<button type="button" class="q-link" data-act="note" data-no-click-guard="1">+ ' + h(tr('quote.addNote')) + '</button>')) +
            sentBadge(l) + '</div></div>' +
            '<div class="q-f q-f-tooth"><span>' + h(tr('quote.tooth')) + '</span>' +
            '<button type="button" class="q-tooth' + (l.tooth ? ' has' : '') + '" data-act="tooth" data-no-click-guard="1"' + (locked ? ' disabled' : '') + '>' + h(l.tooth || '—') + '</button></div>' +
            f(tr('quote.qty'), '<input type="number" min="1" step="1" data-f="qty" value="' + h(l.qty) + '"' + ro + '>', 'q-f-qty') +
            f(tr('quote.fee'), '<input type="number" min="0" step="0.01" data-f="price" value="' + h(l.price === null ? '' : l.price) + '" placeholder="' + h(tr('quote.tbc')) + '"' + ro + '>', 'q-f-price') +
            f(tr('quote.discPct'), '<input type="number" min="0" max="100" step="1" data-f="disc" value="' + h(l.disc ? Math.round(l.disc * 100) / 100 : '') + '" placeholder="0"' + ro + '>', 'q-f-disc') +
            f(tr('quote.amount'), '<input type="number" min="0" step="0.01" data-f="amount" value="' + h(l.price === null ? '' : (netCents(l) / 100).toFixed(2)) + '"' + (locked || l.price === null ? ' readonly' : '') + '>', 'q-f-amount') +
            tools + '</div>';
    }

    function addBarHtml() {
        if (isLocked()) return '';
        return '<footer><button type="button" class="q-add q-add--main" data-act="browse">＋ ' + h(tr('quote.fromList')) + '</button>' +
            '<button type="button" class="q-add" data-act="add-item">＋ ' + h(tr('quote.ownItem')) + '</button>' +
            '<button type="button" class="q-add" data-act="add-text">＋ ' + h(tr('quote.textRow')) + '</button>' +
            '<button type="button" class="q-add" data-act="plan">＋ ' + h(tr('quote.packagePlan')) + '</button></footer>';
    }

    function layoutBarHtml() {
        if (isLocked()) return '';
        var current = option().layout;
        return '<div class="q-layoutbar"><span>' + h(tr('quote.layout')) + '</span><div class="q-seg" role="group">' + LAYOUTS.map(function (k) {
            return '<button type="button" class="' + (current === k ? 'is-on' : '') + '" data-act="layout" data-value="' + k + '" data-no-click-guard="1" aria-pressed="' + (current === k) + '">' +
                h(tr('quote.layout.' + k)) + '</button>';
        }).join('') + '</div></div>';
    }

    /** Everything in one numbered list; new lines join the last (hidden) group. */
    function plainListHtml(opt) {
        var lines = allLines(opt);
        return '<section class="q-visit q-visit--list" data-visit="' + h(opt.visits[opt.visits.length - 1].id) + '">' +
            '<div class="q-lines">' + lines.map(lineHtml).join('') +
            (lines.length ? '' : '<p class="q-drophint">' + h(tr('quote.emptyVisit')) + '</p>') + '</div>' + addBarHtml() + '</section>';
    }

    function optionBodyHtml(opt) {
        if (opt.layout === 'list') return plainListHtml(opt);
        return opt.visits.map(function (v, i) { return visitHtml(v, i, opt); }).join('') +
            (isLocked() ? '' : '<button type="button" class="q-addvisit" data-act="add-visit">＋ ' + h(tr(opt.layout === 'stage' ? 'quote.addStage' : 'quote.addVisit')) + '</button>');
    }

    function visitHtml(v, i, opt) {
        var t = totalsOf(v.lines);
        var frozen = isLocked();
        var stage = opt.layout === 'stage';
        var titleHint = tr(stage ? 'quote.stageTitlePh' : 'quote.visitTitlePh');
        var removeText = tr(stage ? 'quote.removeStage' : 'quote.removeVisit');
        return '<section class="q-visit" data-visit="' + h(v.id) + '">' +
            '<header><span class="q-visit-no">' + (i + 1) + '</span><strong>' + h(tr(stage ? 'quote.stage' : 'quote.visit', { N: i + 1 })) + '</strong>' +
            '<input type="text" data-f="visit-title" value="' + h(v.title) + '" placeholder="' + h(titleHint) + '" aria-label="' + h(titleHint) + '"' + (frozen ? ' readonly' : '') + '>' +
            '<b data-visit-total="' + h(v.id) + '">' + h(money(t.total)) + (t.tbc ? ' +' : '') + '</b>' +
            (!frozen && opt.visits.length > 1 && !hasSends(v.lines) ? '<button type="button" class="q-x" data-act="remove-visit" title="' + h(removeText) + '" aria-label="' + h(removeText) + '">✕</button>' : '') +
            '</header><div class="q-lines">' + v.lines.map(lineHtml).join('') +
            (v.lines.length ? '' : '<p class="q-drophint">' + h(tr('quote.emptyVisit')) + '</p>') + '</div>' + addBarHtml() + '</section>';
    }

    function sideHtml() {
        var q = state.draft;
        var o = option();
        var t = optionTotals(o);
        var letter = function (x) { return String.fromCharCode(65 + q.options.indexOf(x)); };
        var status = displayStatus(q, state.statuses);
        var out = '<div class="q-total"><span>' + h(q.options.length > 1 ? tr('quote.totalFor', { L: letter(o) }) : tr('quote.total')) + '</span>' +
            '<strong>' + h(money(t.total)) + '</strong>' +
            '<div class="q-total-lines"><div><span>' + h(tr('quote.items', { N: t.count })) + '</span><span>' + h(money(t.subtotal)) + '</span></div>' +
            (t.discount ? '<div class="q-save-line"><span>' + h(tr('quote.discount')) + '</span><span>− ' + h(money(t.discount)) + '</span></div>' : '') +
            (t.tbc ? '<div class="q-tbc-line"><span>' + h(tr('quote.tbcCount', { N: t.tbc })) + '</span></div>' : '') + '</div></div>';

        if (q.options.length > 1) {
            var top = Math.max.apply(null, q.options.map(function (x) { return optionTotals(x).total; })) || 1;
            out += '<div class="q-compare">' + q.options.map(function (x) {
                var xt = optionTotals(x);
                return '<button type="button" data-act="tab" data-id="' + h(x.id) + '" data-no-click-guard="1" class="' + (x.id === o.id ? 'is-on' : '') + '">' +
                    '<span>' + letter(x) + (x.recommended ? ' ★' : '') + '</span><i><u style="width:' + Math.round(xt.total * 100 / top) + '%"></u></i><b>' + h(money(xt.total)) + '</b></button>';
            }).join('') + '</div>';
        }

        if (!isLocked()) {
            out += '<div class="q-discall"><label for="quoteDiscAll">' + h(tr('quote.discountAll')) + '</label>' +
                '<input type="number" id="quoteDiscAll" min="0" max="100" step="1" placeholder="%">' +
                '<button type="button" class="q-btn q-btn--sm" data-act="disc-all">' + h(tr('quote.apply')) + '</button></div>';
        }

        if (q.status === 'accepted') {
            var p = billProgress(mainOption(q), state.statuses);
            var pct = p.total ? Math.round(p.sent * 100 / p.total) : (p.done ? 100 : 0);
            out += '<div class="q-progress"><div><span>' + h(tr('quote.sentToBill')) + '</span><b>' + pct + '%</b></div>' +
                '<span class="q-meter"><i style="width:' + pct + '%"></i></span>' +
                '<small>' + h(tr('quote.progress', { A: money(p.sent), B: money(p.total - p.sent) })) + '</small></div>';
        }

        out += '<div class="q-actions">';
        if (status !== 'declined' && status !== 'billed') {
            out += '<button type="button" class="q-btn q-btn--bill" data-act="send"><span>💳 ' + h(tr('quote.sendToBill')) + '</span><small>' + h(tr('quote.sendHint')) + '</small></button>';
        }
        out += '<button type="button" class="q-btn q-btn--primary" data-act="save">💾 ' + h(tr('quote.save')) + ' <kbd>Ctrl+S</kbd></button>' +
            '<div class="q-pair"><button type="button" class="q-btn" data-act="preview">👁 ' + h(tr('quote.preview')) + '</button>' +
            '<button type="button" class="q-btn" data-act="print">🖨 ' + h(tr('quote.print')) + '</button></div>' +
            '<button type="button" class="q-btn" data-act="pdf"' + (state.pdfBusy ? ' disabled' : '') + '>⬇ <span>' + h(tr(state.pdfBusy ? 'quote.pdfWorking' : 'quote.pdf')) + '</span></button>';
        if (q.status === 'accepted' || q.status === 'declined') {
            out += '<button type="button" class="q-btn" data-act="reopen">↺ ' + h(tr(isLocked() ? 'quote.reopen' : 'quote.undoAccept')) + '</button>';
        } else {
            out += '<div class="q-pair"><button type="button" class="q-btn q-btn--yes" data-act="accept">✓ ' + h(tr('quote.accept')) + '</button>' +
                '<button type="button" class="q-btn q-btn--no" data-act="decline">✕ ' + h(tr('quote.decline')) + '</button></div>';
        }
        out += '<div class="q-pair q-pair--quiet">' +
            (q.id ? '<button type="button" class="q-link" data-act="duplicate">⧉ ' + h(tr('quote.duplicate')) + '</button>' : '') +
            (canDelete(q) ? '<button type="button" class="q-link q-link--danger" data-act="delete">🗑 ' + h(tr('quote.delete')) + '</button>' : '') +
            '</div></div>';
        return out;
    }

    function editorHtml() {
        var q = state.draft;
        if (!q) return '';
        var status = displayStatus(q, state.statuses);
        var o = option();
        var out = '<header class="q-top"><button type="button" class="q-back q-back--dark" data-act="back">← ' + h(tr('quote.allQuotes')) + '</button>' +
            '<div class="q-top-title"><h1>' + h(q.quote_no || tr('quote.newQuote')) + '</h1>' + pill(status) +
            '<span class="q-unsaved"' + (state.dirty ? '' : ' hidden') + '>● ' + h(tr('quote.unsaved')) + '</span></div>' +
            stepperHtml(q, status) + '</header>';
        out += setupBanner();
        if (q.status === 'accepted') out += '<div class="q-banner q-banner--ok">' + (isLocked() ? '🔒 ' + h(tr('quote.lockedAccepted')) : '✎ ' + h(tr('quote.acceptedEditable'))) + '</div>';
        else if (q.status === 'declined') out += '<div class="q-banner q-banner--bad">🔒 ' + h(tr('quote.lockedDeclined')) + (q.decline_reason ? ' — ' + h(q.decline_reason) : '') + '</div>';
        else if (status === 'expired') out += '<div class="q-banner q-banner--warn">⏰ ' + h(tr('quote.expiredNote', { DATE: fmtDate(q.valid_until, isZh()) })) + '</div>';

        out += '<div class="q-grid"><div class="q-main">' + patientCardHtml(q) + metaHtml(q) + optionTabsHtml(q) +
            '<div class="q-option">' + optionBarHtml(q) + layoutBarHtml() + optionBodyHtml(o) + '</div>' +
            '<section class="q-card q-notes' + (isLocked() ? ' q-locked' : '') + '"><h2>' + h(tr('quote.notesPatient')) + '</h2>' +
            kit().richHtml('data-q-rich="notes"', tr('quote.notesPh')) + '</section>' +
            '<section class="q-card q-internal"><h2>' + h(tr('quote.internal')) + ' <small>' + h(tr('quote.internalHint')) + '</small></h2>' +
            '<textarea rows="2" data-f="internal_note" placeholder="' + h(tr('quote.internalPh')) + '">' + h(q.internal_note) + '</textarea></section>' +
            '</div><aside class="q-side" id="quoteSide">' + sideHtml() + '</aside></div>';
        return out;
    }

    // ── rendering ─────────────────────────────────────────────

    function render() {
        var view = document.getElementById('quoteView');
        if (!view) return;
        var active = document.activeElement;
        var keep = null;
        if (active && view.contains(active)) {
            var row = active.closest('[data-line]');
            keep = { f: active.getAttribute('data-f'), line: row && row.getAttribute('data-line'), start: null };
            try { keep.start = active.selectionStart; } catch (e) { /* number inputs */ }
        }
        view.className = 'q-view q-view--' + state.view;
        view.innerHTML = state.view === 'editor' && state.draft ? editorHtml() : listHtml();
        mountEditors(view);
        view.inert = state.busy;
        if (keep && keep.f) {
            var sel = (keep.line ? '[data-line="' + keep.line + '"] ' : '') + '[data-f="' + keep.f + '"]';
            var el = view.querySelector(sel);
            if (el) {
                el.focus({ preventScroll: true });
                if (keep.start !== null) { try { el.setSelectionRange(keep.start, keep.start); } catch (e) { /* not text */ } }
            }
        }
        renderLayer();
    }

    function mountEditors(view) {
        Array.prototype.forEach.call(view.querySelectorAll('.pkg-rich-input'), function (editor) {
            var value;
            if (editor.getAttribute('data-q-rich') === 'notes') value = state.draft.notes;
            else {
                var hit = findLine(editor.closest('[data-line]').getAttribute('data-line'));
                value = hit ? hit.line.text : '';
            }
            kit().mountRich(editor, value);
            if (isLocked()) editor.setAttribute('contenteditable', 'false');
        });
    }

    /** Figures change as you type; redraw only them so the cursor stays put. */
    function refreshFigures() {
        var q = state.draft;
        if (!q) return;
        var view = document.getElementById('quoteView');
        q.options.forEach(function (o, i) {
            var t = optionTotals(o);
            var tab = view.querySelector('[data-tab-total="' + o.id + '"]');
            if (tab) tab.textContent = money(t.total) + (t.tbc ? ' +' : '');
            var name = view.querySelector('[data-tab-name="' + o.id + '"]');
            if (name) name.textContent = o.name || tr('quote.option') + ' ' + String.fromCharCode(65 + i);
            o.visits.forEach(function (v) {
                var el = view.querySelector('[data-visit-total="' + v.id + '"]');
                var vt = totalsOf(v.lines);
                if (el) el.textContent = money(vt.total) + (vt.tbc ? ' +' : '');
            });
        });
        var side = document.getElementById('quoteSide');
        if (side && !side.contains(document.activeElement)) side.innerHTML = sideHtml();
    }

    function syncLineInputs(row, line, except) {
        var put = function (f, v) {
            var el = row.querySelector('[data-f="' + f + '"]');
            if (el && el !== except) el.value = v;
        };
        put('price', line.price === null ? '' : line.price);
        put('disc', line.disc ? Math.round(line.disc * 100) / 100 : '');
        put('amount', line.price === null ? '' : (netCents(line) / 100).toFixed(2));
        var amount = row.querySelector('[data-f="amount"]');
        if (amount) amount.readOnly = line.price === null || lineLocked(line);
    }

    // ── dialogs ───────────────────────────────────────────────

    function closeLayer() {
        state.layer = null;
        renderLayer();
    }

    function dialog(title, body, foot, cls) {
        return '<div class="q-scrim" data-act="scrim"><div class="q-dialog ' + (cls || '') + '" role="dialog" aria-modal="true" aria-label="' + h(title) + '">' +
            '<header><h2>' + h(title) + '</h2><button type="button" class="q-x" data-act="close" aria-label="' + h(tr('quote.close')) + '">✕</button></header>' +
            '<div class="q-dialog-body">' + body + '</div>' + (foot ? '<footer>' + foot + '</footer>' : '') + '</div></div>';
    }

    function categories() {
        var seen = [];
        state.catalog.forEach(function (c) {
            var cat = String(c.category || '').trim();
            if (cat && seen.indexOf(cat) < 0) seen.push(cat);
        });
        return seen.sort();
    }

    function browseRows() {
        var layer = state.layer;
        var list = kit().filterCatalog(state.catalog, layer.query);
        if (layer.category) list = list.filter(function (c) { return String(c.category || '').trim() === layer.category; });
        if (!list.length) return '<p class="q-none">' + h(tr('quote.noTreatment')) + '</p>';
        return list.map(function (c) {
            var i = state.catalog.indexOf(c);
            var qty = layer.picked[i] || 0;
            var price = parsePrice(c.unit_price);
            return '<div class="q-pick' + (qty ? ' is-on' : '') + '">' +
                '<button type="button" class="q-pick-main" data-act="pick-item" data-i="' + i + '" data-no-click-guard="1" aria-pressed="' + !!qty + '">' +
                '<span class="q-check">' + (qty ? '✓' : '') + '</span><span class="q-pick-name">' + h(c.item_name) + (c.category ? '<small>' + h(c.category) + '</small>' : '') + '</span>' +
                (price ? '<b>' + h(money(price)) + '</b></button>' : '<b class="q-pick-tbc">' + h(tr('quote.tbc')) + '</b></button>') +
                (qty ? '<span class="q-stepper"><button type="button" data-act="qty-less" data-i="' + i + '" data-no-click-guard="1">−</button><i>' + qty + '</i>' +
                    '<button type="button" data-act="qty-more" data-i="' + i + '" data-no-click-guard="1">＋</button></span>' : '') + '</div>';
        }).join('');
    }

    function browseFoot() {
        var picked = state.layer.picked;
        var n = 0, total = 0, unpriced = 0;
        Object.keys(picked).forEach(function (i) {
            n++;
            var price = parsePrice((state.catalog[i] || {}).unit_price) || 0;
            if (!price) unpriced++;
            total += picked[i] * price;
        });
        var sum = unpriced === n ? tr('quote.tbc') : money(total) + (unpriced ? ' +' : '');
        return '<span>' + h(tr('quote.picked', { N: n })) + (n ? ' · <b>' + h(sum) + '</b>' : '') + '</span>' +
            '<button type="button" class="q-btn q-btn--primary" data-act="add-picked"' + (n ? '' : ' disabled') + '>' +
            h(tr({ list: 'quote.addToQuote', stage: 'quote.addToStage', visit: 'quote.addToVisit' }[option().layout])) + '</button>';
    }

    function layerHtml() {
        var layer = state.layer;
        var q = state.draft;
        if (!layer || !q) return '';

        if (layer.type === 'browse') {
            var cats = categories();
            var body = '<input type="search" class="q-search" data-f="browse-search" value="' + h(layer.query) + '" placeholder="' + h(tr('quote.searchList')) + '" autocomplete="off">' +
                (cats.length ? '<div class="q-chips">' + [''].concat(cats).map(function (c) {
                    return '<button type="button" class="q-chip' + (layer.category === c ? ' is-on' : '') + '" data-act="category" data-cat="' + h(c) + '" data-no-click-guard="1">' + h(c || tr('quote.all')) + '</button>';
                }).join('') + '</div>' : '') +
                '<div class="q-picks" id="quotePicks">' + browseRows() + '</div>';
            return dialog(tr('quote.priceList'), body, '<div id="quoteBrowseFoot" class="q-foot-row">' + browseFoot() + '</div>', 'q-dialog--drawer');
        }

        if (layer.type === 'tooth') {
            var has = function (n) { return layer.teeth.indexOf(n) >= 0; };
            var arch = function (list) {
                var half = list.length / 2;
                return '<div class="q-arch">' + list.map(function (n, i) {
                    return (i === half ? '<span class="q-mid"></span>' : '') + '<button type="button" class="q-t' + (has(n) ? ' is-on' : '') + '" data-act="fdi" data-n="' + n + '" data-no-click-guard="1" aria-pressed="' + has(n) + '">' + n + '</button>';
                }).join('') + '</div>';
            };
            var t = '<div class="q-mouth">' + arch(UPPER) + (layer.child ? arch(UPPER_CHILD) + arch(LOWER_CHILD) : '') + arch(LOWER) + '</div>' +
                '<div class="q-chips">' + ARCHES.map(function (a) {
                    return '<button type="button" class="q-chip' + (has(a) ? ' is-on' : '') + '" data-act="fdi" data-n="' + a + '" data-no-click-guard="1">' + h(tr('quote.arch.' + a.replace(' ', ''))) + '</button>';
                }).join('') + '<button type="button" class="q-chip' + (layer.child ? ' is-on' : '') + '" data-act="child" data-no-click-guard="1">' + h(tr('quote.childTeeth')) + '</button></div>';
            return dialog(tr('quote.pickTeeth'), t,
                '<div class="q-foot-row"><span>' + h(layer.teeth.join(', ') || tr('quote.noTeeth')) + '</span>' +
                '<span><button type="button" class="q-btn" data-act="clear-teeth" data-no-click-guard="1">' + h(tr('quote.clear')) + '</button> ' +
                '<button type="button" class="q-btn q-btn--primary" data-act="set-teeth">' + h(tr('quote.done')) + '</button></span></div>', 'q-dialog--teeth');
        }

        if (layer.type === 'plan') {
            var plans = state.plans === null ? '<div class="q-skeleton"></div>'
                : !state.plans.length ? '<p class="q-none">' + h(tr('quote.noPlans')) + '</p>'
                    : state.plans.map(function (p) {
                        var info = planLine(p);
                        return '<button type="button" class="q-planrow" data-act="use-plan" data-id="' + h(p.id) + '"><span><b>' + h(p.name || p.plan_code) + '</b>' +
                            '<small>' + h(info.note) + '</small></span><strong>' + h(info.price === null ? tr('quote.tbc') : money(info.price)) + '</strong></button>';
                    }).join('');
            return dialog(tr('quote.packagePlan'), plans, '', 'q-dialog--narrow');
        }

        if (layer.type === 'accept') {
            var radios = q.options.map(function (o, i) {
                var tt = optionTotals(o);
                return '<label class="q-radio"><input type="radio" name="quoteAccept" value="' + h(o.id) + '"' + (o.id === layer.optId ? ' checked' : '') + '>' +
                    '<span><b>' + h(tr('quote.option') + ' ' + String.fromCharCode(65 + i)) + (o.name ? ' · ' + h(o.name) : '') + '</b></span><strong>' + h(money(tt.total)) + '</strong></label>';
            }).join('');
            return dialog(tr('quote.whichOption'), radios,
                '<button type="button" class="q-btn" data-act="close">' + h(tr('quote.cancel')) + '</button>' +
                '<button type="button" class="q-btn q-btn--primary" data-act="do-accept">✓ ' + h(tr('quote.accept')) + '</button>', 'q-dialog--narrow');
        }

        if (layer.type === 'decline') {
            return dialog(tr('quote.decline'),
                '<label class="q-stack">' + h(tr('quote.declineReason')) + '<textarea rows="3" data-f="decline-reason" placeholder="' + h(tr('quote.declinePh')) + '"></textarea></label>' +
                '<div class="q-chips">' + ['fee', 'later', 'elsewhere', 'other'].map(function (k) {
                    return '<button type="button" class="q-chip" data-act="reason" data-no-click-guard="1">' + h(tr('quote.reason.' + k)) + '</button>';
                }).join('') + '</div>',
                '<button type="button" class="q-btn" data-act="close">' + h(tr('quote.cancel')) + '</button>' +
                '<button type="button" class="q-btn q-btn--no" data-act="do-decline">' + h(tr('quote.decline')) + '</button>', 'q-dialog--narrow');
        }

        if (layer.type === 'send') return sendHtml();

        if (layer.type === 'preview') {
            var opts = docOptions();
            var seg = function (key, choices) {
                return '<div class="q-seg">' + choices.map(function (c) {
                    return '<button type="button" class="' + (String(opts[key]) === String(c[0]) ? 'is-on' : '') + '" data-act="doc" data-key="' + key + '" data-value="' + h(c[0]) + '" data-no-click-guard="1">' + h(c[1]) + '</button>';
                }).join('') + '</div>';
            };
            var controls = '<div class="q-preview-bar">' +
                seg('copy', [['patient', tr('quote.patientCopy')], ['insurance', tr('quote.insuranceCopy')]]) +
                seg('lang', [['both', '中 + EN'], ['zh', '中文'], ['en', 'English']]) +
                (q.options.length > 1 ? seg('only', [['', tr('quote.allOptions')]].concat(q.options.map(function (o, i) { return [o.id, String.fromCharCode(65 + i)]; }))) : '') +
                (opts.copy === 'patient' ? '<label class="q-check-label"><input type="checkbox" data-f="doc-fees"' + (opts.fees !== false ? ' checked' : '') + '> ' + h(tr('quote.showFees')) + '</label>' : '') +
                '</div>';
            return dialog(tr('quote.preview'), controls + '<div class="q-paper-wrap"><div class="q-paper" id="quotePaper">' + documentHtml(q) + '</div></div>',
                '<button type="button" class="q-btn" data-act="print">🖨 ' + h(tr('quote.print')) + '</button>' +
                '<button type="button" class="q-btn q-btn--primary" data-act="pdf"' + (state.pdfBusy ? ' disabled' : '') + '>⬇ <span>' + h(tr(state.pdfBusy ? 'quote.pdfWorking' : 'quote.pdf')) + '</span></button>', 'q-dialog--preview');
        }
        return '';
    }

    function sendHtml() {
        var layer = state.layer;
        var q = state.draft;
        var opt = optionById(q, layer.optId);
        var lastVisit = -1;
        var rows = sendableRows(opt).map(function (r) {
            var l = r.line;
            var ok = canSend(l, state.statuses);
            var qty = layer.picks[l.id] || 0;
            var head = '';
            if (opt.layout !== 'list' && opt.visits.length > 1 && r.visit !== lastVisit) {
                lastVisit = r.visit;
                var title = opt.visits[r.visit].title;
                head = '<h3>' + h(tr(opt.layout === 'stage' ? 'quote.stage' : 'quote.visit', { N: r.visit + 1 })) + (title ? ' · ' + h(title) : '') + '</h3>';
            }
            var why = l.price === null ? tr('quote.needFee') : (!r.remaining ? tr('quote.alreadySent') : (r.lapsed ? tr('quote.checkBills', { DATE: fmtDate(r.lapsed.date, isZh()) }) : ''));
            return head + '<div class="q-send-row' + (qty ? ' is-on' : '') + (ok ? '' : ' is-off') + '">' +
                '<button type="button" class="q-pick-main" data-act="send-toggle" data-id="' + h(l.id) + '" data-no-click-guard="1" aria-pressed="' + !!qty + '"' + (ok ? '' : ' disabled') + '>' +
                '<span class="q-check">' + (qty ? '✓' : '') + '</span><span class="q-pick-name">' + h(l.desc) + (l.tooth ? ' <em>(' + h(l.tooth) + ')</em>' : '') +
                (why ? '<small class="' + (r.lapsed && ok ? 'is-warn' : '') + '">' + h(why) + '</small>' : '') + '</span>' +
                '<b>' + h(l.price === null ? tr('quote.tbc') : money(netCents(l, qty || r.remaining) / 100)) + '</b></button>' +
                (qty && r.remaining > 1 ? '<span class="q-stepper"><button type="button" data-act="send-less" data-id="' + h(l.id) + '" data-no-click-guard="1">−</button><i>' + qty + ' / ' + r.remaining + '</i>' +
                    '<button type="button" data-act="send-more" data-id="' + h(l.id) + '" data-no-click-guard="1">＋</button></span>' : '') + '</div>';
        }).join('');
        var picks = sendPicks();
        var body = '<p class="q-explain">' + h(tr('quote.sendExplain')) + '</p>' +
            '<div class="q-send-meta"><label><span>' + h(tr('quote.dentist')) + ' *</span><select data-f="send-doctor">' + doctorOptions(layer.doctorId) + '</select></label>' +
            '<label><span>' + h(tr('quote.listName')) + '</span><input type="text" data-f="send-label" value="' + h(layer.label) + '"></label></div>' +
            '<div class="q-send-tools"><button type="button" class="q-link" data-act="send-all" data-no-click-guard="1">' +
            h(tr(allPicked(opt, layer.picks) ? 'quote.tickNone' : 'quote.tickAll')) + '</button></div>' +
            '<div class="q-send-list">' + rows + '</div>';
        var foot = '<div class="q-foot-row"><span>' + h(tr('quote.todayTotal')) + ' <strong class="q-today">' + h(money(picksTotal(picks))) + '</strong></span>' +
            '<button type="button" class="q-btn q-btn--bill q-btn--inline" data-act="do-send"' + (picks.length ? '' : ' disabled') + '>💳 ' + h(tr('quote.sendN', { N: picks.length })) + '</button></div>';
        return dialog(tr('quote.sendToBill'), body, foot, 'q-dialog--send');
    }

    function renderLayer() {
        var layer = document.getElementById('quoteLayer');
        if (!layer) return;
        var keepTop = layer.querySelector('.q-dialog-body');
        var top = keepTop && state.layer && layer.getAttribute('data-type') === state.layer.type ? keepTop.scrollTop : 0;
        var picks = layer.querySelector('.q-picks');
        var picksTop = picks && state.layer && state.layer.type === 'browse' ? picks.scrollTop : 0;
        layer.innerHTML = state.view === 'editor' ? layerHtml() : '';
        layer.setAttribute('data-type', state.layer ? state.layer.type : '');
        layer.inert = state.busy;
        document.body.classList.toggle('q-noscroll', !!layer.innerHTML);
        var body = layer.querySelector('.q-dialog-body');
        if (body) body.scrollTop = top;
        var list = layer.querySelector('.q-picks');
        if (list) list.scrollTop = picksTop;
    }

    function renderPreviewSheet() {
        var paper = document.getElementById('quotePaper');
        if (paper && state.draft) paper.innerHTML = documentHtml(state.draft);
    }

    function openBrowse(visitId) {
        state.layer = { type: 'browse', visitId: visitId, query: '', category: '', picked: {} };
        renderLayer();
        var search = document.querySelector('#quoteLayer [data-f="browse-search"]');
        if (search) search.focus();
    }

    function refreshBrowse() {
        document.getElementById('quotePicks').innerHTML = browseRows();
        document.getElementById('quoteBrowseFoot').innerHTML = browseFoot();
    }

    function addPicked() {
        var layer = state.layer;
        var visit = visitById(layer.visitId);
        if (!visit || isLocked()) return;
        dropBlankLines(visit);
        var added = 0;
        Object.keys(layer.picked).forEach(function (i) {
            var item = state.catalog[i];
            if (!item) return;
            var line = blankLine();
            applyCatalog(line, item);
            line.qty = layer.picked[i];
            visit.lines.push(line);
            added++;
        });
        state.layer = null;
        changed();
        toast(tr('quote.added', { N: added }));
    }

    function planLine(p) {
        var lines = Array.isArray(p.lines) ? p.lines : [];
        var parts = [];
        var total = 0, priced = 0, items = 0;
        lines.forEach(function (l) {
            if (l.type === 'text' || !l.desc) return;
            items++;
            parts.push(l.desc + (l.qty > 1 ? ' ×' + l.qty : ''));
            if (parsePrice(l.unit_price) !== null) { priced++; total += parsePrice(l.unit_price) * (l.qty || 1); }
        });
        var pack = parsePrice(p.package_price);
        return { note: parts.join('、'), price: pack !== null ? pack : (items && priced === items ? Math.round(total * 100) / 100 : null) };
    }

    function openPlans(visitId) {
        state.layer = { type: 'plan', visitId: visitId };
        state.plans = null;
        renderLayer();
        SB.from('dental_package_plans').select('*').eq('is_active', true).order('plan_code').then(function (r) {
            state.plans = (!r.error && r.data) ? r.data : [];
            if (state.layer && state.layer.type === 'plan') renderLayer();
        });
    }

    function usePlan(id) {
        var p = (state.plans || []).find(function (x) { return x.id === id; });
        var visit = state.layer && visitById(state.layer.visitId);
        if (!p || !visit || isLocked()) return;
        var info = planLine(p);
        var line = blankLine();
        var item = catalogMatch(p.name);
        if (item) applyCatalog(line, item);
        line.desc = item ? item.item_name : (p.name || p.plan_code);
        line.price = info.price;
        line.note = info.note.slice(0, 300);
        dropBlankLines(visit);
        state.layer = null;
        addLine(visit, line);
        renderLayer();
    }

    function openTooth(lineId) {
        var hit = findLine(lineId);
        if (!hit || lineLocked(hit.line)) return;
        var teeth = hit.line.tooth.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        state.layer = {
            type: 'tooth', lineId: lineId, teeth: teeth,
            child: teeth.some(function (n) { return UPPER_CHILD.indexOf(n) >= 0 || LOWER_CHILD.indexOf(n) >= 0; })
        };
        renderLayer();
    }

    function toggleTooth(n) {
        var layer = state.layer;
        var at = layer.teeth.indexOf(n);
        if (at >= 0) layer.teeth.splice(at, 1);
        else if (ARCHES.indexOf(n) >= 0) layer.teeth = [n];
        else layer.teeth = layer.teeth.filter(function (x) { return ARCHES.indexOf(x) < 0; }).concat([n]);
        var order = UPPER.concat(LOWER, UPPER_CHILD, LOWER_CHILD);
        layer.teeth.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
        renderLayer();
    }

    function setTeeth() {
        var layer = state.layer;
        var hit = findLine(layer.lineId);
        state.layer = null;
        if (hit) {
            var value = layer.teeth.join(', ');
            // One fee per tooth is the usual rule; only raise a quantity still at its default.
            var count = layer.teeth.filter(function (n) { return ARCHES.indexOf(n) < 0; }).length;
            var oldCount = hit.line.tooth ? hit.line.tooth.split(',').length : 1;
            if (count > 0 && hit.line.qty === oldCount) hit.line.qty = count;
            else if (!count && hit.line.qty === oldCount && oldCount > 1) hit.line.qty = 1;
            hit.line.tooth = value;
            changed();
        } else renderLayer();
    }

    // ── inline price picker ───────────────────────────────────

    function pickerFor(input) {
        return input.parentNode.querySelector('.q-picker');
    }

    function closePickers() {
        Array.prototype.forEach.call(document.querySelectorAll('#quoteView .q-picker:not([hidden])'), function (p) { p.hidden = true; });
    }

    function openPicker(input, query) {
        closePickers();
        var panel = pickerFor(input);
        if (!panel || input.readOnly) return;
        var matches = kit().filterCatalog(state.catalog, query).slice(0, 80);
        panel._matches = matches;
        panel._active = query && matches.length ? 0 : -1;
        panel.innerHTML = matches.length ? matches.map(function (c, i) {
            var price = parsePrice(c.unit_price);
            return '<div class="q-opt' + (i === panel._active ? ' is-active' : '') + '" role="option" data-i="' + i + '"><span>' + h(c.item_name) + '</span><b>' + (price ? h(money(price)) : '') + '</b></div>';
        }).join('') : '<div class="q-opt q-opt--none">' + h(tr('quote.keepOwn')) + '</div>';
        panel.hidden = false;
    }

    function choose(input, i) {
        var panel = pickerFor(input);
        var item = panel._matches && panel._matches[i];
        var row = input.closest('[data-line]');
        var hit = findLine(row.getAttribute('data-line'));
        if (!item || !hit) return;
        applyCatalog(hit.line, item);
        input.value = input.title = hit.line.desc;
        panel.hidden = true;
        syncLineInputs(row, hit.line);
        markDirty();
        refreshFigures();
    }

    function movePicker(input, step) {
        var panel = pickerFor(input);
        if (panel.hidden) { openPicker(input, ''); return; }
        var n = panel._matches.length;
        if (!n) return;
        panel._active = (panel._active + step + n) % n;
        Array.prototype.forEach.call(panel.children, function (el, i) {
            el.classList.toggle('is-active', i === panel._active);
            if (i === panel._active) el.scrollIntoView({ block: 'nearest' });
        });
    }

    // ── toast ─────────────────────────────────────────────────

    var toastTimer = null;

    function toast(message, undo) {
        var el = document.getElementById('quoteToast');
        if (!el) return;
        el.innerHTML = '<span>' + h(message) + '</span>' + (undo ? '<button type="button" data-act="undo">' + h(tr('quote.undo')) + '</button>' : '');
        el.classList.add('is-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(hideToast, undo ? 8000 : 3200);
    }

    function hideToast() {
        var el = document.getElementById('quoteToast');
        if (el) el.classList.remove('is-on');
    }

    function copySql() {
        fetch('quotations.sql').then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.text();
        }).then(function (sql) {
            return navigator.clipboard.writeText(sql);
        }).then(function () {
            toast(tr('quote.sqlCopied'));
        }).catch(function () {
            alert(tr('quote.sqlManual'));
        });
    }

    // ── events ────────────────────────────────────────────────

    function onClick(e) {
        var option_ = e.target.closest('.q-opt[data-i]');
        if (option_) {
            var input = option_.closest('.q-combo').querySelector('input');
            choose(input, +option_.getAttribute('data-i'));
            return;
        }
        var btn = e.target.closest('[data-act]');
        if (!btn) return;
        var act = btn.getAttribute('data-act');
        var id = btn.getAttribute('data-id');
        var row = btn.closest('[data-line]');
        var lineId = row && row.getAttribute('data-line');
        var visitEl = btn.closest('[data-visit]');
        var visitId = visitEl && visitEl.getAttribute('data-visit');
        var layer = state.layer;
        var q = state.draft;

        if (act === 'scrim') { if (e.target === btn && layer && layer.type !== 'send') closeLayer(); return; }
        switch (act) {
        case 'back': goBack(); break;
        case 'new': newQuote(); break;
        case 'reload': load(); break;
        case 'copy-sql': copySql(); break;
        case 'filter': {
            var want = btn.getAttribute('data-filter');
            state.filter = state.filter === want ? '' : want; // tap again to hide the names
            render();
            break;
        }
        case 'all-patients': state.patientFilter = null; state.filter = ''; render(); break;
        case 'open': {
            var found = state.quotes.find(function (x) { return x.id === id; });
            if (found) openDraft(cloneQuote(found));
            break;
        }
        case 'undo': undoRemove(); break;
        case 'close': closeLayer(); break;
        case 'save': save(); break;
        case 'print': print(); break;
        case 'pdf': savePdf(); break;
        case 'preview': state.docOnly = ''; state.layer = { type: 'preview' }; renderLayer(); break;
        case 'doc': setDocOption(btn.getAttribute('data-key'), btn.getAttribute('data-value')); renderLayer(); break;
        case 'tab': state.optId = id; render(); break;
        case 'add-option': addOption(false); break;
        case 'copy-option': addOption(true); break;
        case 'remove-option': removeOption(); break;
        case 'recommend': {
            var cur = option();
            var on = !cur.recommended;
            q.options.forEach(function (o) { o.recommended = false; });
            cur.recommended = on;
            changed();
            break;
        }
        case 'add-visit': {
            if (isLocked()) break;
            var v = newVisit();
            var line = blankLine();
            v.lines.push(line);
            option().visits.push(v);
            changed();
            focusLine(line.id);
            break;
        }
        case 'remove-visit': removeVisit(visitId); break;
        case 'layout': setLayout(btn.getAttribute('data-value')); break;
        case 'browse': openBrowse(visitId); break;
        case 'add-item': addLine(visitById(visitId), blankLine()); break;
        case 'add-text': addLine(visitById(visitId), textLine()); break;
        case 'plan': openPlans(visitId); break;
        case 'use-plan': usePlan(id); break;
        case 'remove': removeLine(lineId); break;
        case 'up': moveLine(lineId, -1); break;
        case 'down': moveLine(lineId, 1); break;
        case 'note': {
            var hit = findLine(lineId);
            if (!hit) break;
            hit.line.showNote = true;
            render();
            focusLine(lineId, 'note');
            break;
        }
        case 'drop': {
            var desc = btn.parentNode.querySelector('input');
            var panel = pickerFor(desc);
            if (!panel.hidden) { panel.hidden = true; break; }
            desc.focus();
            openPicker(desc, '');
            break;
        }
        case 'tooth': openTooth(lineId); break;
        case 'fdi': toggleTooth(btn.getAttribute('data-n')); break;
        case 'child': layer.child = !layer.child; renderLayer(); break;
        case 'clear-teeth': layer.teeth = []; renderLayer(); break;
        case 'set-teeth': setTeeth(); break;
        case 'category': layer.category = btn.getAttribute('data-cat'); renderLayer(); break;
        case 'pick-item': {
            var i = btn.getAttribute('data-i');
            if (layer.picked[i]) delete layer.picked[i]; else layer.picked[i] = 1;
            refreshBrowse();
            break;
        }
        case 'qty-more': layer.picked[btn.getAttribute('data-i')]++; refreshBrowse(); break;
        case 'qty-less': {
            var k = btn.getAttribute('data-i');
            if (--layer.picked[k] < 1) delete layer.picked[k];
            refreshBrowse();
            break;
        }
        case 'add-picked': addPicked(); break;
        case 'disc-all': {
            var box = document.getElementById('quoteDiscAll');
            if (box.value !== '') discountAll(box.value);
            break;
        }
        case 'valid':
            q.valid_until = addDays(q.quote_date, +btn.getAttribute('data-days'));
            changed();
            break;
        case 'unlink':
            q.patient_id = null;
            q.patient_no = q.patient_name = q.patient_chinese_name = q.patient_phone = '';
            state.patient = null;
            state.found = [];
            changed();
            break;
        case 'use-slot':
        case 'pick-patient': {
            var list = act === 'use-slot' ? (typeof activePatientSlots !== 'undefined' ? activePatientSlots : []) : state.found;
            var p = list.find(function (x) { return x && String(x.id) === String(id); });
            if (!p || isLocked()) break;
            applyPatient(q, p);
            state.found = [];
            state.patient = null;
            changed();
            fetchPatient(q.patient_id).then(function (rec) {
                if (state.draft !== q || !rec) return;
                state.patient = rec;
                applyPatient(q, rec);
                render();
            });
            break;
        }
        case 'accept':
            if (q.options.length > 1) {
                state.layer = { type: 'accept', optId: mainOption(q).id };
                renderLayer();
            } else setStatus('accepted', { accepted_option: q.options[0].id, accepted_at: new Date().toISOString() });
            break;
        case 'do-accept': {
            var picked = document.querySelector('#quoteLayer input[name="quoteAccept"]:checked');
            if (!picked) break;
            var optId = picked.value;
            state.layer = null;
            state.optId = optId;
            setStatus('accepted', { accepted_option: optId, accepted_at: new Date().toISOString() });
            renderLayer();
            break;
        }
        case 'decline': state.layer = { type: 'decline' }; renderLayer(); break;
        case 'reason': document.querySelector('#quoteLayer [data-f="decline-reason"]').value = btn.textContent; break;
        case 'do-decline': {
            var reason = document.querySelector('#quoteLayer [data-f="decline-reason"]').value.trim();
            state.layer = null;
            setStatus('declined', { declined_at: new Date().toISOString(), decline_reason: reason });
            renderLayer();
            break;
        }
        case 'reopen': reopen(); break;
        case 'duplicate': duplicateQuote(); break;
        case 'delete': removeQuote(q); break;
        case 'delete-row': removeQuote(state.quotes.find(function (x) { return x.id === id; })); break;
        case 'send': openSend(); break;
        case 'send-toggle': {
            var sl = sendableRows(optionById(q, layer.optId)).find(function (r) { return r.line.id === id; });
            if (!sl) break;
            if (layer.picks[id]) delete layer.picks[id]; else layer.picks[id] = sl.remaining;
            renderLayer();
            break;
        }
        case 'send-all': {
            var sendOpt = optionById(q, layer.optId);
            if (allPicked(sendOpt, layer.picks)) layer.picks = {};
            else tickable(sendOpt).forEach(function (r) { layer.picks[r.line.id] = r.remaining; });
            renderLayer();
            break;
        }
        case 'send-less':
            if (--layer.picks[id] < 1) delete layer.picks[id];
            renderLayer();
            break;
        case 'send-more': {
            var sr = sendableRows(optionById(q, layer.optId)).find(function (r) { return r.line.id === id; });
            if (sr) layer.picks[id] = Math.min(sr.remaining, layer.picks[id] + 1);
            renderLayer();
            break;
        }
        case 'do-send': confirmSend(); break;
        default: break;
        }
    }

    function onInput(e) {
        var el = e.target;
        var f = el.getAttribute('data-f');
        var q = state.draft;

        if (f === 'search') {
            state.search = el.value;
            document.getElementById('quoteRows').innerHTML = rowsHtml();
            return;
        }
        if (!q) return;

        var rich = el.closest('[data-rich]');
        if (rich) {
            if (isLocked()) return;
            if (rich.innerHTML === '<br>') rich.innerHTML = '';
            var value = kit().fromEditor(rich.innerHTML);
            if (rich.getAttribute('data-q-rich') === 'notes') q.notes = value;
            else {
                var owner = findLine(rich.closest('[data-line]').getAttribute('data-line'));
                if (owner) owner.line.text = value;
            }
            markDirty();
            return;
        }
        if (f === 'browse-search') { state.layer.query = el.value; document.getElementById('quotePicks').innerHTML = browseRows(); return; }
        if (f === 'send-label') { state.layer.label = el.value; return; }
        if (f === 'patient-search') {
            clearTimeout(searchTimer);
            searchTimer = setTimeout(function () { searchPatients(el.value); }, 250);
            return;
        }
        if (f === 'patient_name' || f === 'patient_phone' || f === 'internal_note') {
            q[f] = el.value;
            markDirty();
            return;
        }
        if (el.readOnly || el.disabled) return;
        if (f === 'option-name') { option().name = el.value; markDirty(); refreshFigures(); return; }
        if (f === 'visit-title') {
            var v = visitById(el.closest('[data-visit]').getAttribute('data-visit'));
            if (v) { v.title = el.value; markDirty(); }
            return;
        }
        var row = el.closest('[data-line]');
        var hit = row && findLine(row.getAttribute('data-line'));
        if (!hit || lineLocked(hit.line)) return;
        var line = hit.line;
        if (f === 'desc') {
            line.desc = el.value;
            el.title = el.value;
            var match = catalogMatch(el.value);
            if (match) { if (match.id !== line.item_id) applyCatalog(line, match); }
            else { line.item_id = null; line.item_code = ''; }
            openPicker(el, el.value);
        } else if (f === 'note') line.note = el.value;
        else if (f === 'qty') line.qty = parseQty(el.value);
        else if (f === 'price') line.price = parsePrice(el.value);
        else if (f === 'disc') line.disc = parseDisc(el.value);
        else if (f === 'amount') line.disc = discFromAmount(line, el.value);
        else return;
        syncLineInputs(row, line, el);
        markDirty();
        refreshFigures();
    }

    function onChange(e) {
        var el = e.target;
        var f = el.getAttribute('data-f');
        var q = state.draft;
        if (!q || !f) return;
        if (f === 'doctor_id' || f === 'quote_date' || f === 'valid_until') {
            if (isLocked()) return;
            q[f] = el.value;
            changed();
        } else if (f === 'send-doctor') state.layer.doctorId = el.value;
        else if (f === 'doc-fees') { setDocOption('fees', el.checked); renderLayer(); }
        else if (f === 'amount') {
            var row = el.closest('[data-line]');
            var hit = findLine(row.getAttribute('data-line'));
            if (hit) syncLineInputs(row, hit.line);
        }
    }

    function onKeyDown(e) {
        var el = e.target;
        var f = el.getAttribute && el.getAttribute('data-f');
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Escape') {
            var open = el.closest('.q-combo');
            if (open && !open.querySelector('.q-picker').hidden) { open.querySelector('.q-picker').hidden = true; e.stopPropagation(); return; }
            if (state.layer) { closeLayer(); e.stopPropagation(); }
            return;
        }
        if (f === 'disc-all' || el.id === 'quoteDiscAll') {
            if (e.key === 'Enter' && el.value !== '') discountAll(el.value);
            return;
        }
        if (f === 'desc' && !el.readOnly) {
            var panel = pickerFor(el);
            if (e.key === 'ArrowDown') { e.preventDefault(); movePicker(el, 1); return; }
            if (e.key === 'ArrowUp') { e.preventDefault(); movePicker(el, -1); return; }
            if (e.key === 'Enter' && !panel.hidden && panel._active >= 0) { e.preventDefault(); choose(el, panel._active); return; }
        }
        if (e.key === 'Enter' && /^(desc|note|qty|price|disc|amount)$/.test(f || '') && !isLocked()) {
            e.preventDefault();
            var hit = findLine(el.closest('[data-line]').getAttribute('data-line'));
            if (hit && !isBlankLine(hit.line)) addLine(hit.visit, blankLine(), hit.idx);
        }
    }

    function onDocumentKey(e) {
        var section = document.getElementById('quotationSection');
        if (!section || section.style.display === 'none' || state.view !== 'editor') return;
        if ((e.ctrlKey || e.metaKey) && !e.altKey && String(e.key).toLowerCase() === 's') {
            e.preventDefault();
            if (!state.layer) save();
        } else if (e.key === 'Escape' && state.layer) closeLayer();
    }

    function onDragStart(e) {
        var handle = e.target.closest && e.target.closest('[data-drag]');
        if (!handle) return;
        state.drag = handle.getAttribute('data-drag');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', state.drag);
        var row = handle.closest('.q-line');
        if (e.dataTransfer.setDragImage) e.dataTransfer.setDragImage(row, 20, 20);
        row.classList.add('is-dragging');
    }

    function clearDropMarks() {
        Array.prototype.forEach.call(document.querySelectorAll('#quoteView .drop-above, #quoteView .drop-below, #quoteView .drop-into'), function (el) {
            el.classList.remove('drop-above', 'drop-below', 'drop-into');
        });
    }

    function dropSpot(e) {
        var visit = e.target.closest && e.target.closest('[data-visit]');
        if (!visit) return null;
        var row = e.target.closest('[data-line]');
        var after = false;
        if (row) {
            var r = row.getBoundingClientRect();
            after = e.clientY > r.top + r.height / 2;
        }
        return { visit: visit, row: row, after: after };
    }

    function onDragOver(e) {
        if (!state.drag) return;
        var spot = dropSpot(e);
        if (!spot) return;
        e.preventDefault();
        clearDropMarks();
        if (spot.row) spot.row.classList.add(spot.after ? 'drop-below' : 'drop-above');
        else spot.visit.classList.add('drop-into');
    }

    function onDrop(e) {
        if (!state.drag) return;
        var spot = dropSpot(e);
        var id = state.drag;
        state.drag = null;
        clearDropMarks();
        if (!spot) return;
        e.preventDefault();
        dropLine(id, spot.visit.getAttribute('data-visit'), spot.row && spot.row.getAttribute('data-line'), spot.after);
    }

    function onDragEnd() {
        state.drag = null;
        clearDropMarks();
        Array.prototype.forEach.call(document.querySelectorAll('#quoteView .is-dragging'), function (el) { el.classList.remove('is-dragging'); });
    }

    /** Quote button on the active patient cards. */
    function onSlotClick(e) {
        var btn = e.target.closest && e.target.closest('[data-act="quote-slot"]');
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        var slot = (typeof activePatientSlots !== 'undefined') && activePatientSlots[+btn.getAttribute('data-slot') || 0];
        if (slot && slot.id) openForPatient(slot);
        else alert(tr('quote.errPickPatient'));
    }

    function bind() {
        if (bound) return;
        var root = document.getElementById('quoteApp');
        if (!root) return;
        bound = true;
        root.addEventListener('click', onClick);
        root.addEventListener('input', onInput);
        root.addEventListener('change', onChange);
        root.addEventListener('keydown', onKeyDown);
        root.addEventListener('focusin', function (e) {
            var el = e.target;
            if (el.getAttribute('data-f') !== 'desc' || el.readOnly) return;
            // A typed line of your own keeps the list closed until you ask for it.
            if (el.value.trim() && !catalogMatch(el.value)) return;
            openPicker(el, '');
            if (el.value) el.select();
        });
        root.addEventListener('focusout', function (e) {
            if (e.target.getAttribute('data-f') === 'desc') pickerFor(e.target).hidden = true;
        });
        // Keeps the text box focused while its list is clicked or scrolled.
        root.addEventListener('mousedown', function (e) {
            if (e.target.closest('.q-picker, .q-drop')) e.preventDefault();
        });
        root.addEventListener('dragstart', onDragStart);
        root.addEventListener('dragover', onDragOver);
        root.addEventListener('drop', onDrop);
        root.addEventListener('dragend', onDragEnd);
        kit().wireRich(root);
        var tabBox = document.getElementById('conQuoteTab');
        if (tabBox) tabBox.addEventListener('click', onTabClick);
        document.addEventListener('keydown', onDocumentKey);
        document.addEventListener('app-lang-change', function () {
            if (state.loaded && state.owner === userId()) render();
            if (tabVisible()) renderTab();
        });
        window.addEventListener('beforeunload', function (e) {
            if (!state.dirty || state.owner !== userId()) return;
            e.preventDefault();
            e.returnValue = '';
        });
        // Leaving the screen by any route must not leave page scrolling switched off.
        var section = document.getElementById('quotationSection');
        new MutationObserver(function () {
            if (section.style.display === 'none') {
                state.layer = null;
                var layer = document.getElementById('quoteLayer');
                if (layer) layer.innerHTML = '';
                document.body.classList.remove('q-noscroll');
            }
        }).observe(section, { attributes: true, attributeFilter: ['style'] });
    }

    function refresh() {
        if (state.owner !== userId()) return open();
        return load();
    }

    // Capture phase: the card's own click-to-search must not also fire.
    document.addEventListener('click', onSlotClick, true);

    return {
        open: open,
        refresh: refresh,
        openForPatient: openForPatient,
        showTab: showTab,
        onConPatientChange: onConPatientChange,
        openFromBillPanel: openFromBillPanel,
        onPendingBilled: onPendingBilled,
        onPendingRemoved: onPendingRemoved,
        _test: {
            parsePrice: parsePrice,
            parseDisc: parseDisc,
            netCents: netCents,
            discFromAmount: discFromAmount,
            normalizeOptions: normalizeOptions,
            optionTotals: optionTotals,
            sentQty: sentQty,
            remainingQty: remainingQty,
            billProgress: billProgress,
            displayStatus: displayStatus,
            nextQuoteNo: nextQuoteNo,
            billItemsFrom: billItemsFrom,
            addDays: addDays,
            money: money,
            buildDocHtml: buildDocHtml,
            pdfFileName: pdfFileName
        }
    };
})();
