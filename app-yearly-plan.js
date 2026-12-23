/**
 * Joyful Yearly Plan for Scaling — membership from billed plan items.
 * A patient is an active member when a non-voided bill line matches the plan
 * item and the latest join date is still within 12 months.
 */
var YEARLY_PLAN = (function () {
    'use strict';

    var ITEM_NAME = 'Joyful Yearly Plan for Scaling';
    var ITEM_RE = /^joyful\s+yearly\s+plan(?:\s+for\s+scaling)?$/i;
    var cache = Object.create(null);
    var inflight = Object.create(null);
    var paintTimer = null;

    function tr(key, fallback) {
        if (typeof appTr === 'function') {
            var v = appTr(key);
            if (v && v !== key) return v;
        }
        if (typeof t === 'function') {
            try {
                var s = t(key);
                if (s && s !== key) return s;
            } catch (e) { /* ignore */ }
        }
        return fallback;
    }
    function trRepl(key, vars, fallback) {
        if (typeof appTrRepl === 'function') {
            var v = appTrRepl(key, vars);
            if (v && v !== key) return v;
        }
        var s = tr(key, fallback || '');
        Object.keys(vars || {}).forEach(function (k) {
            s = s.split('{' + k + '}').join(String(vars[k]));
        });
        return s;
    }
    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function pad2(n) {
        return (n < 10 ? '0' : '') + String(n);
    }
    function isoFromDate(d) {
        return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    }
    function todayIso() {
        if (typeof todayISO === 'function') {
            try { return todayISO(); } catch (e) { /* fall through */ }
        }
        return isoFromDate(new Date());
    }
    function parseIsoDay(raw) {
        var s = String(raw || '').trim();
        if (!s) return '';
        if (/^\d{8}$/.test(s)) s = s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6, 8);
        s = s.slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return '';
        return s;
    }
    function addYearsIso(iso, years) {
        var day = parseIsoDay(iso);
        if (!day) return '';
        var y = parseInt(day.slice(0, 4), 10) + (years || 0);
        var m = parseInt(day.slice(5, 7), 10);
        var d = parseInt(day.slice(8, 10), 10);
        var dt = new Date(y, m - 1, d);
        if (dt.getMonth() !== m - 1) dt = new Date(y, m, 0);
        return isoFromDate(dt);
    }
    function parseItems(raw) {
        if (Array.isArray(raw)) return raw;
        if (raw == null || raw === '') return [];
        if (typeof raw === 'string') {
            try {
                var parsed = JSON.parse(raw);
                return Array.isArray(parsed) ? parsed : [];
            } catch (e) {
                return [];
            }
        }
        return [];
    }
    function itemDesc(it) {
        if (!it) return '';
        return String(it.desc || it.item_name || it.description || '').trim();
    }
    function descBase(desc) {
        var d = String(desc || '').trim();
        var m = d.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
        return m ? m[1].trim() : d;
    }
    function isPlanItemDesc(desc) {
        var base = descBase(desc).replace(/\s+/g, ' ').trim();
        if (!base) return false;
        if (base.toLowerCase() === ITEM_NAME.toLowerCase()) return true;
        return ITEM_RE.test(base);
    }
    function billHasPlan(bill) {
        if (!bill || bill.voided_at) return false;
        var items = parseItems(bill.items);
        for (var i = 0; i < items.length; i++) {
            if (isPlanItemDesc(itemDesc(items[i]))) return true;
        }
        return false;
    }
    function billJoinDay(bill) {
        return parseIsoDay(bill && (bill.bill_date || bill.created_at));
    }
    function membershipFromBills(bills, today) {
        today = parseIsoDay(today) || todayIso();
        var latest = '';
        (bills || []).forEach(function (b) {
            if (!billHasPlan(b)) return;
            var day = billJoinDay(b);
            if (!day) return;
            if (!latest || day > latest) latest = day;
        });
        if (!latest) {
            return { active: false, joinedOn: '', expiresOn: '' };
        }
        var expiresOn = addYearsIso(latest, 1);
        return {
            active: !!(expiresOn && today <= expiresOn),
            joinedOn: latest,
            expiresOn: expiresOn
        };
    }
    function emptySnap() {
        return { active: false, joinedOn: '', expiresOn: '' };
    }
    function snapOf(pid) {
        pid = String(pid || '');
        return (pid && cache[pid]) ? cache[pid] : emptySnap();
    }
    function badgeHtml(snap) {
        snap = snap || emptySnap();
        if (!snap.active) return '';
        var title = trRepl('yearlyPlan.badgeTitle', {
            JOINED: snap.joinedOn || '—',
            UNTIL: snap.expiresOn || '—'
        }, 'Joyful Yearly Plan · joined {JOINED} · until {UNTIL}');
        return '<span class="yearly-plan-badge" title="' + esc(title) + '">' +
            esc(tr('yearlyPlan.badge', 'Plan')) + '</span>';
    }
    function markHtml(patientId) {
        if (!patientId) return '';
        return '<span class="yearly-plan-mark" data-pid="' + esc(patientId) + '" hidden></span>';
    }
    function chunk(arr, size) {
        var out = [];
        for (var i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
        return out;
    }
    function fetchBillsForIds(ids) {
        if (!ids.length || typeof SB === 'undefined' || !SB || typeof SB.from !== 'function') {
            return Promise.resolve([]);
        }
        var groups = chunk(ids, 80);
        var all = [];
        function run(i, cols) {
            if (i >= groups.length) return Promise.resolve(all);
            return SB.from('bills')
                .select(cols)
                .in('patient_id', groups[i])
                .then(function (r) {
                    if (r.error && cols.indexOf('voided_at') >= 0 &&
                        /voided_at/i.test(String(r.error.message || ''))) {
                        return run(i, 'patient_id,items,bill_date,created_at');
                    }
                    if (r.error) return all;
                    all = all.concat(r.data || []);
                    return run(i + 1, cols);
                }, function () { return all; });
        }
        return run(0, 'patient_id,items,bill_date,created_at,voided_at');
    }
    function snapshotsForPatientIds(patientIds) {
        var ids = [];
        (patientIds || []).forEach(function (id) {
            id = String(id || '');
            if (id && ids.indexOf(id) < 0) ids.push(id);
        });
        var missing = ids.filter(function (id) { return !cache[id] && !inflight[id]; });
        var today = todayIso();
        var wait = Promise.resolve();
        if (missing.length) {
            missing.forEach(function (id) { inflight[id] = true; });
            wait = fetchBillsForIds(missing).then(function (rows) {
                var byPid = Object.create(null);
                missing.forEach(function (id) { byPid[id] = []; });
                (rows || []).forEach(function (b) {
                    var id = String((b && b.patient_id) || '');
                    if (byPid[id]) byPid[id].push(b);
                });
                missing.forEach(function (id) {
                    cache[id] = membershipFromBills(byPid[id], today);
                    delete inflight[id];
                });
            }, function () {
                missing.forEach(function (id) {
                    cache[id] = emptySnap();
                    delete inflight[id];
                });
            });
        }
        var pending = ids.filter(function (id) { return inflight[id]; });
        if (pending.length && !missing.length) {
            wait = new Promise(function (resolve) {
                var n = 0;
                var t = setInterval(function () {
                    n++;
                    var still = ids.some(function (id) { return inflight[id]; });
                    if (!still || n > 80) {
                        clearInterval(t);
                        resolve();
                    }
                }, 50);
            });
        }
        return wait.then(function () {
            var map = {};
            ids.forEach(function (id) { map[id] = snapOf(id); });
            return map;
        });
    }
    function paint(root) {
        var host = root || document;
        if (!host || !host.querySelectorAll) return Promise.resolve(0);
        var nodes = host.querySelectorAll('.yearly-plan-mark[data-pid]');
        if (!nodes.length) return Promise.resolve(0);
        var ids = [];
        for (var i = 0; i < nodes.length; i++) {
            var pid = nodes[i].getAttribute('data-pid');
            if (pid && ids.indexOf(pid) < 0) ids.push(pid);
        }
        return snapshotsForPatientIds(ids).then(function (map) {
            for (var j = 0; j < nodes.length; j++) {
                var n = nodes[j];
                var html = badgeHtml(map[n.getAttribute('data-pid')] || emptySnap());
                n.innerHTML = html;
                if (html) n.removeAttribute('hidden');
                else n.setAttribute('hidden', '');
            }
            return ids.length;
        });
    }
    function paintSoon(root) {
        clearTimeout(paintTimer);
        paintTimer = setTimeout(function () {
            paint(root || document);
        }, 30);
    }
    function invalidate(patientId) {
        if (patientId) {
            delete cache[String(patientId)];
            return;
        }
        cache = Object.create(null);
    }
    function refreshVisible() {
        invalidate();
        paint(document);
    }
    function fetchAllBills(onProgress) {
        var all = [];
        function page(from, cols) {
            if (typeof SB === 'undefined' || !SB || typeof SB.from !== 'function') {
                return Promise.resolve({ data: all, error: null });
            }
            return SB.from('bills').select(cols).range(from, from + 999).then(function (r) {
                if (r.error && cols.indexOf('voided_at') >= 0 &&
                    /voided_at/i.test(String(r.error.message || ''))) {
                    all = [];
                    return page(0, 'patient_id,items,bill_date,created_at');
                }
                if (r.error) return r;
                var rows = r.data || [];
                all = all.concat(rows);
                if (typeof onProgress === 'function') onProgress(all.length);
                if (rows.length < 1000) return { data: all, error: null };
                return page(from + 1000, cols);
            });
        }
        return page(0, 'patient_id,items,bill_date,created_at,voided_at');
    }
    function loadActiveMemberSet(onProgress) {
        return fetchAllBills(onProgress).then(function (r) {
            if (r.error) return r;
            var byPid = Object.create(null);
            (r.data || []).forEach(function (b) {
                if (!b || !b.patient_id) return;
                var id = String(b.patient_id);
                if (!byPid[id]) byPid[id] = [];
                byPid[id].push(b);
            });
            var today = todayIso();
            var set = Object.create(null);
            Object.keys(byPid).forEach(function (id) {
                var snap = membershipFromBills(byPid[id], today);
                cache[id] = snap;
                if (snap.active) set[id] = true;
            });
            return { data: set, error: null };
        });
    }
    function ensureHostMark(host, patientId, beforeNode) {
        if (!host) return null;
        var mark = host.querySelector('.yearly-plan-mark');
        if (!patientId) {
            if (mark) {
                mark.innerHTML = '';
                mark.setAttribute('hidden', '');
                mark.removeAttribute('data-pid');
            }
            return mark;
        }
        if (!mark) {
            mark = document.createElement('span');
            mark.className = 'yearly-plan-mark';
            mark.setAttribute('hidden', '');
            if (beforeNode && beforeNode.parentNode === host) host.insertBefore(mark, beforeNode);
            else host.appendChild(mark);
        }
        mark.setAttribute('data-pid', String(patientId));
        return mark;
    }

    document.addEventListener('consultation-ar-refresh', function () {
        refreshVisible();
    });
    document.addEventListener('app-working-date-change', function () {
        refreshVisible();
    });

    return {
        ITEM_NAME: ITEM_NAME,
        isPlanItemDesc: isPlanItemDesc,
        parseItems: parseItems,
        billHasPlan: billHasPlan,
        membershipFromBills: membershipFromBills,
        snapshotsForPatientIds: snapshotsForPatientIds,
        badgeHtml: badgeHtml,
        markHtml: markHtml,
        paint: paint,
        paintSoon: paintSoon,
        invalidate: invalidate,
        refreshVisible: refreshVisible,
        loadActiveMemberSet: loadActiveMemberSet,
        ensureHostMark: ensureHostMark,
        snapOf: snapOf
    };
})();
