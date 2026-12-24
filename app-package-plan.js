// ════════════════════════════════════════════════════════════════
// DENTAL PACKAGE PLANS  (Dashboard → Package Plans)
// Compose Plan A, B, C … from the treatment price list or free text,
// save to Supabase, edit later and print a patient handout.
// Admins edit; other staff view and print. See dental_package_plans.sql.
// ════════════════════════════════════════════════════════════════

var PKGPLAN = (function () {
    'use strict';

    var TABLE = 'dental_package_plans';
    var PRICE_PREF_KEY = 'pkgplan_print_item_prices';
    var MAX_MONEY = 9999999999;

    var state = emptyState('');
    var loadSeq = 0;
    var bound = false;
    var richSeq = 0;
    var selectionBound = false;

    // Formatted heading / notes / text rows are stored with this prefix; anything else is plain text.
    var RICH_MARK = '<!--rt-->';
    var RICH_TAGS = { B: 1, STRONG: 1, I: 1, EM: 1, U: 1, BR: 1, DIV: 1, P: 1, UL: 1, OL: 1, LI: 1, SPAN: 1, FONT: 1 };
    var DROP_TAGS = { SCRIPT: 1, STYLE: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, TEMPLATE: 1, SVG: 1, MATH: 1, NOSCRIPT: 1 };
    var STYLE_PROPS = ['color', 'font-family', 'font-size', 'font-weight', 'font-style',
        'text-decoration', 'text-decoration-line', 'text-align'];

    function emptyState(owner) {
        return {
            owner: owner,
            plans: [],
            catalog: [],
            loading: false,
            loaded: false,
            saving: false,
            error: '',
            draft: null,
            dirty: false,
            showArchived: false,
            preview: false,
            hasHeading: false,   // false until the heading column exists
            undo: null,          // last removed line: { draft, line, idx }
            browse: null,        // open price list panel: { draft, query, picked: [catalog index] }
            pdfBusy: false
        };
    }

    function tr(key, pairs) {
        var out = appTr(key);
        if (pairs) {
            Object.keys(pairs).forEach(function (k) {
                out = out.split('{' + k + '}').join(String(pairs[k]));
            });
        }
        return out;
    }

    // Unlike esc(), keeps a numeric 0.
    function h(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function money(n) {
        return (typeof fmtHK === 'function') ? fmtHK(n) : Number(n || 0).toFixed(2);
    }

    function isAdmin() {
        return String((typeof currentRole !== 'undefined' && currentRole) || '').toLowerCase() === 'admin';
    }

    function userId() {
        return String((typeof currentUserId !== 'undefined' && currentUserId) || '');
    }

    // ── pure helpers ──────────────────────────────────────────

    function parseMoney(v) {
        if (v === null || v === undefined || String(v).trim() === '') return null;
        var n = Number(v);
        if (!isFinite(n) || n < 0 || n > MAX_MONEY) return null;
        return Math.round(n * 100) / 100;
    }

    function parseQty(v) {
        var n = Number(v);
        if (!isFinite(n) || n <= 0) return 1;
        return Math.round(n * 100) / 100 || 1;
    }

    function codeFromIndex(i) {
        var s = '';
        i += 1;
        while (i > 0) {
            var r = (i - 1) % 26;
            s = String.fromCharCode(65 + r) + s;
            i = Math.floor((i - 1) / 26);
        }
        return s;
    }

    /** First letter (A … Z, AA …) not in usedCodes. */
    function nextPlanCode(usedCodes) {
        var used = {};
        (usedCodes || []).forEach(function (c) { used[String(c || '').trim().toUpperCase()] = true; });
        var i = 0;
        while (used[codeFromIndex(i)]) i++;
        return codeFromIndex(i);
    }

    function compareCodes(a, b) {
        var x = String(a.plan_code || '').toUpperCase();
        var y = String(b.plan_code || '').toUpperCase();
        if (x.length !== y.length) return x.length - y.length;
        return x < y ? -1 : (x > y ? 1 : 0);
    }

    // ── formatted text ────────────────────────────────────────
    // The plan table is writable with the public key, so saved HTML is never trusted:
    // only basic formatting tags and styles are rebuilt, everything else is dropped.

    function parseBody(html) {
        return new DOMParser().parseFromString('<body>' + String(html || '') + '</body>', 'text/html').body;
    }

    function safeCss(v) {
        return !!v && v.length <= 120 && /^[\w\s#"',.%()\-]+$/.test(v) && !/url|expression|var\s*\(/i.test(v);
    }

    function safeAttrs(node) {
        var out = '';
        if (node.tagName === 'FONT') {
            var face = node.getAttribute('face');
            var size = node.getAttribute('size');
            var color = node.getAttribute('color');
            if (face && safeCss(face)) out += ' face="' + h(face) + '"';
            if (size && /^[1-7]$/.test(size)) out += ' size="' + size + '"';
            if (color && /^(#[0-9a-f]{3,8}|[a-z]+)$/i.test(color)) out += ' color="' + color + '"';
        }
        var align = node.getAttribute('align');
        if (align && /^(left|center|right)$/i.test(align)) out += ' align="' + align.toLowerCase() + '"';
        var css = STYLE_PROPS.map(function (p) {
            var v = node.style ? node.style.getPropertyValue(p) : '';
            return safeCss(v) ? p + ':' + v : '';
        }).filter(Boolean).join(';');
        if (css) out += ' style="' + h(css) + '"';
        return out;
    }

    function sanitizeHtml(html) {
        if (typeof DOMParser === 'undefined') return h(html);
        function walk(node) {
            var out = '';
            Array.prototype.forEach.call(node.childNodes, function (child) {
                if (child.nodeType === 3) { out += h(child.nodeValue); return; }
                if (child.nodeType !== 1) return;
                var tag = String(child.tagName).toUpperCase();
                if (DROP_TAGS[tag]) return;
                if (!RICH_TAGS[tag]) { out += walk(child); return; }
                var name = tag.toLowerCase();
                out += name === 'br' ? '<br>' : '<' + name + safeAttrs(child) + '>' + walk(child) + '</' + name + '>';
            });
            return out;
        }
        return walk(parseBody(html));
    }

    function htmlToText(html) {
        if (typeof DOMParser === 'undefined') return String(html || '').replace(/<[^>]*>/g, '');
        var body = parseBody(html);
        var out = '';
        var started = false;
        var afterBlock = false;
        function breakAfterBlock() {
            if (afterBlock) { out += '\n'; afterBlock = false; }
        }
        (function walk(node) {
            Array.prototype.forEach.call(node.childNodes, function (c) {
                if (c.nodeType === 3) {
                    if (!c.nodeValue) return;
                    breakAfterBlock();
                    out += c.nodeValue.replace(/\u00a0/g, ' ');
                    started = true;
                } else if (c.tagName === 'BR') {
                    breakAfterBlock();
                    // A trailing <br> inside a block only holds the empty line open.
                    if (c.parentNode === body || c !== c.parentNode.lastChild) out += '\n';
                    started = true;
                } else if (c.tagName === 'DIV' || c.tagName === 'P' || c.tagName === 'LI') {
                    if (started) out += '\n';
                    started = true;
                    afterBlock = false;
                    walk(c);
                    afterBlock = true;
                } else if (c.nodeType === 1) walk(c);
            });
        })(body);
        return out.replace(/\n+$/, '');
    }

    function isRich(v) {
        return String(v || '').indexOf(RICH_MARK) === 0;
    }

    function richBody(v) {
        return String(v).slice(RICH_MARK.length);
    }

    function richToHtml(v) {
        if (isRich(v)) return sanitizeHtml(richBody(v));
        return h(v).replace(/\r\n?/g, '\n').replace(/  /g, ' \u00a0').replace(/\n/g, '<br>');
    }

    function plainText(v) {
        return isRich(v) ? htmlToText(sanitizeHtml(richBody(v))) : String(v || '');
    }

    function cleanStored(v) {
        if (!plainText(v).trim()) return '';
        return isRich(v) ? RICH_MARK + sanitizeHtml(richBody(v)) : String(v).trim();
    }

    // Unformatted typing is stored as plain text; formatting keeps the HTML.
    function fromEditor(html) {
        var clean = sanitizeHtml(html);
        var plain = htmlToText(clean);
        if (!plain.trim() && !/<(ul|ol)\b/.test(clean)) return '';
        return /<(?!\/?(br|div|p)>)/.test(clean) ? RICH_MARK + clean : plain;
    }

    // ── lines ─────────────────────────────────────────────────

    function textLine(text) {
        return { type: 'text', text: text || '', item_id: null, desc: '', note: '', qty: 1, unit_price: null };
    }

    function blankLine() {
        return { item_id: null, desc: '', note: '', qty: 1, unit_price: null };
    }

    function normalizeLines(raw) {
        var list = raw;
        if (typeof list === 'string') {
            try { list = JSON.parse(list); } catch (e) { list = []; }
        }
        if (!Array.isArray(list)) return [];
        return list.map(function (l) {
            l = l || {};
            if (l.type === 'text') return textLine(String(l.text || ''));
            return {
                item_id: l.item_id || null,
                desc: String(l.desc || ''),
                note: String(l.note || ''),
                qty: parseQty(l.qty),
                unit_price: parseMoney(l.unit_price)
            };
        });
    }

    function isBlankLine(l) {
        if (l.type === 'text') return !plainText(l.text).trim();
        return !String(l.desc || '').trim() && !String(l.note || '').trim() && parseMoney(l.unit_price) === null;
    }

    function cleanLines(lines) {
        return normalizeLines(lines).filter(function (l) { return !isBlankLine(l); }).map(function (l) {
            if (l.type === 'text') l.text = cleanStored(l.text);
            l.desc = l.desc.trim();
            l.note = l.note.trim();
            return l;
        });
    }

    function computeTotals(lines) {
        var cents = 0, priced = 0, unpriced = 0;
        cleanLines(lines).forEach(function (l) {
            if (l.type === 'text') return;
            if (l.unit_price === null) { unpriced++; return; }
            priced++;
            cents += Math.round(l.unit_price * l.qty * 100);
        });
        return { total: cents / 100, priced: priced, unpriced: unpriced };
    }

    function draftFromRow(row) {
        return {
            id: row.id,
            plan_code: String(row.plan_code || ''),
            name: String(row.name || ''),
            heading: String(row.heading || ''),
            lines: normalizeLines(row.lines),
            package_price: parseMoney(row.package_price),
            notes: String(row.notes || ''),
            is_active: row.is_active !== false,
            updated_at: row.updated_at || null
        };
    }

    function activeCodes(exceptId) {
        return state.plans
            .filter(function (p) { return p.is_active !== false && p.id !== exceptId; })
            .map(function (p) { return p.plan_code; });
    }

    function codeTaken(code, exceptId) {
        var want = String(code || '').trim().toUpperCase();
        return activeCodes(exceptId).some(function (c) { return String(c || '').toUpperCase() === want; });
    }

    function errorText(err) {
        if (!err) return '';
        var code = String(err.code || '');
        var msg = String(err.message || err);
        if (code === 'PGRST204' && /heading/i.test(msg)) return tr('pkg.headingMissing');
        if (code === '23505') return tr('pkg.errCodeTaken');
        if (code === '42P01' || code === 'PGRST205' ||
            /does not exist|schema cache|Could not find the table/i.test(msg)) {
            return tr('pkg.errTableMissing');
        }
        return msg;
    }

    // ── printout / read-only view ─────────────────────────────

    function clinicInfo() {
        var rec = (typeof clinicRecordFromId === 'function' && typeof currentClinicId !== 'undefined')
            ? clinicRecordFromId(currentClinicId) : null;
        if (!rec) {
            return { names: [String((typeof currentClinicLabel !== 'undefined' && currentClinicLabel) || '')], addresses: [], tel: '' };
        }
        var zh = (typeof printUiLangIsChinese === 'function') && printUiLangIsChinese();
        var chi = String(rec.chinese_name || '').trim();
        var eng = String(rec.english_name || '').trim();
        var addr = String(rec.address || '').trim();
        var addrChi = String(rec.address_chinese || rec.chinese_address || '').trim();
        return {
            names: (zh ? [chi, eng] : [eng, chi]).filter(Boolean),
            addresses: (zh ? [addrChi, addr] : [addr, addrChi]).filter(Boolean),
            tel: String(rec.tel || '').trim()
        };
    }

    function docStyles() {
        return '<style>' +
            '.pp-doc{font-size:13px;line-height:1.45;color:#111;}' +
            '.pp-doc-clinic{text-align:center;border-bottom:2px solid #111;padding-bottom:8px;margin-bottom:12px;}' +
            '.pp-doc-clinic strong{display:block;font-size:17px;}' +
            '.pp-doc-clinic span{display:block;font-size:11px;color:#444;}' +
            '.pp-doc h2{font-size:17px;margin:0 0 2px;}' +
            '.pp-doc-date{font-size:11px;color:#555;margin-bottom:10px;}' +
            '.pp-doc-heading{font-size:14px;font-weight:600;margin:0 0 10px;}' +
            '.pp-doc ul{list-style:disc;padding-left:22px;margin:4px 0;}' +
            '.pp-doc ol{list-style:decimal;padding-left:22px;margin:4px 0;}' +
            '.pp-doc .pp-doc-textrow td{padding-top:9px;}' +
            '.pp-doc table{width:100%;border-collapse:collapse;}' +
            '.pp-doc th,.pp-doc td{border-bottom:1px solid #bbb;padding:6px 5px;text-align:left;vertical-align:top;}' +
            '.pp-doc th{border-bottom:2px solid #111;font-size:12px;}' +
            '.pp-doc .pp-num{text-align:right;white-space:nowrap;}' +
            '.pp-doc-note{font-size:11px;color:#444;white-space:pre-wrap;}' +
            '.pp-doc-totals{margin-top:10px;text-align:right;}' +
            '.pp-doc-totals div{margin-top:2px;}' +
            '.pp-doc-totals .pp-doc-main{font-size:16px;font-weight:700;}' +
            '.pp-doc-notes{margin-top:14px;}' +
            '</style>';
    }

    /** opts: { showPrices, clinic:{names,addresses,tel}, date } */
    function buildDocHtml(plan, opts) {
        opts = opts || {};
        var clinic = opts.clinic || { names: [], addresses: [], tel: '' };
        var lines = cleanLines(plan.lines);
        var totals = computeTotals(lines);
        var pack = parseMoney(plan.package_price);
        var allPriced = totals.priced > 0 && totals.unpriced === 0;
        // No empty price columns on a plan that has no item prices.
        var showPrices = !!opts.showPrices && totals.priced > 0;

        var out = docStyles() + '<div class="pp-doc">';
        var head = '';
        clinic.names.forEach(function (n) { if (n) head += '<strong>' + h(n) + '</strong>'; });
        clinic.addresses.forEach(function (a) { head += '<span>' + h(a) + '</span>'; });
        if (clinic.tel) head += '<span>' + h(tr('pkg.printTel')) + ' ' + h(clinic.tel) + '</span>';
        if (head) out += '<div class="pp-doc-clinic">' + head + '</div>';

        out += '<h2>' + h(tr('pkg.planTitle', { CODE: plan.plan_code })) +
            (String(plan.name || '').trim() ? ' — ' + h(plan.name) : '') + '</h2>';
        if (opts.date) out += '<div class="pp-doc-date">' + h(tr('pkg.printDate')) + ' ' + h(opts.date) + '</div>';
        if (plainText(plan.heading).trim()) {
            out += '<div class="pp-doc-heading">' + richToHtml(cleanStored(plan.heading)) + '</div>';
        }

        out += '<table>';
        // A plan made only of text rows needs no column headings.
        if (lines.some(function (l) { return l.type !== 'text'; })) {
            out += '<thead><tr><th>#</th><th>' + h(tr('pkg.colItem')) + '</th>' +
                '<th class="pp-num">' + h(tr('pkg.colQty')) + '</th>';
            if (showPrices) {
                out += '<th class="pp-num">' + h(tr('pkg.colPrice')) + '</th>' +
                    '<th class="pp-num">' + h(tr('pkg.colAmount')) + '</th>';
            }
            out += '</tr></thead>';
        }
        out += '<tbody>';
        var no = 0;
        lines.forEach(function (l) {
            if (l.type === 'text') {
                out += '<tr class="pp-doc-textrow"><td colspan="' + (showPrices ? 5 : 3) + '">' + richToHtml(l.text) + '</td></tr>';
                return;
            }
            out += '<tr><td>' + (++no) + '</td><td>' + h(l.desc) +
                (l.note ? '<div class="pp-doc-note">' + h(l.note) + '</div>' : '') + '</td>' +
                '<td class="pp-num">' + h(l.qty) + '</td>';
            if (showPrices) {
                out += '<td class="pp-num">' + (l.unit_price === null ? '—' : h(money(l.unit_price))) + '</td>' +
                    '<td class="pp-num">' + (l.unit_price === null ? '—' : h(money(l.unit_price * l.qty))) + '</td>';
            }
            out += '</tr>';
        });
        out += '</tbody></table>';

        // A total is only printed when it covers every line, so it can't understate the plan.
        var totalRows = '';
        if (pack !== null) {
            if (showPrices && allPriced) {
                totalRows += '<div>' + h(tr('pkg.listTotal')) + ': ' + h(money(totals.total)) + '</div>';
            }
            totalRows += '<div class="pp-doc-main">' + h(tr('pkg.packagePrice')) + ': ' + h(money(pack)) + '</div>';
        } else if (allPriced) {
            totalRows += '<div class="pp-doc-main">' + h(tr('pkg.total')) + ': ' + h(money(totals.total)) + '</div>';
        }
        if (totalRows) out += '<div class="pp-doc-totals">' + totalRows + '</div>';
        if (plainText(plan.notes).trim()) {
            out += '<div class="pp-doc-notes">' + richToHtml(cleanStored(plan.notes)) + '</div>';
        }
        return out + '</div>';
    }

    function showItemPrices() {
        try { return localStorage.getItem(PRICE_PREF_KEY) !== '0'; } catch (e) { return true; }
    }

    function setShowItemPrices(on) {
        try { localStorage.setItem(PRICE_PREF_KEY, on ? '1' : '0'); } catch (e) { /* ignore */ }
    }

    /** The handout exactly as it prints. */
    function handoutHtml(d) {
        return buildDocHtml(d, {
            showPrices: showItemPrices(),
            clinic: clinicInfo(),
            date: (typeof todayISO === 'function') ? todayISO() : ''
        });
    }

    function print() {
        var d = state.draft;
        if (!d) return;
        if (!cleanLines(d.lines).length) { alert(tr('pkg.errNoLines')); return; }
        if (typeof CFG === 'undefined' || typeof CFG.openContentPrintPopup !== 'function') return;
        if (typeof confirmPrintReminder === 'function' && !confirmPrintReminder()) return;
        var opened = CFG.openContentPrintPopup({
            title: tr('pkg.planTitle', { CODE: d.plan_code }),
            bodyHtml: handoutHtml(d),
            docType: 'letters',
            skipConfirm: true
        });
        if (!opened) alert(tr('pkg.errPopup'));
    }

    // ── PDF file ──────────────────────────────────────────────

    var PDF_LIBS = {
        html2canvas: 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
        jspdf: 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'
    };
    var PX_PER_MM = 96 / 25.4;

    function loadLib(url, ready) {
        if (ready()) return Promise.resolve();
        return new Promise(function (resolve, reject) {
            var s = document.createElement('script');
            function fail() { s.remove(); reject(new Error(url)); }
            s.src = url;
            s.onload = function () { if (ready()) resolve(); else fail(); };
            s.onerror = fail;
            document.head.appendChild(s);
        });
    }

    function loadPdfLibs() {
        return Promise.all([
            loadLib(PDF_LIBS.html2canvas, function () { return !!window.html2canvas; }),
            loadLib(PDF_LIBS.jspdf, function () { return !!(window.jspdf && window.jspdf.jsPDF); })
        ]);
    }

    // Same paper size and margins as Print.
    function pdfPaper() {
        var dim = { w: 210, h: 297 };
        var m = { t: 12, r: 12, b: 12, l: 12 };
        if (typeof CFG !== 'undefined' && CFG.getPrintSettingsForDoc) {
            var row = CFG.getPrintSettingsForDoc('letters');
            dim = CFG.printSheetDimensionsMm(row);
            m = CFG.printMarginsMmFromRow(row);
        }
        return { w: dim.w, h: dim.h, m: m };
    }

    function pdfFileName(d) {
        var name = [tr('pkg.planTitle', { CODE: d.plan_code }), String(d.name || '').trim()].filter(Boolean).join(' - ');
        return name.replace(/[\\/:*?"<>|\x00-\x1f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) + '.pdf';
    }

    // Where each page ends, moved up so that no line of text or table row is cut in half.
    function pageBreaks(total, pageH, boxes) {
        var ends = [];
        var start = 0;
        while (total - start > pageH + 1) {
            var end = start + pageH;
            var moved = true;
            while (moved) {
                moved = false;
                for (var i = 0; i < boxes.length; i++) {
                    var top = boxes[i][0];
                    if (top > start && top < end && boxes[i][1] > end) { end = top; moved = true; }
                }
            }
            ends.push(end);
            start = end;
        }
        ends.push(total);
        return ends;
    }

    /** Top and bottom of everything that should stay on one page. */
    function keepTogether(sheet) {
        var doc = sheet.ownerDocument;
        var origin = sheet.getBoundingClientRect().top;
        var boxes = [];
        function add(r) {
            if (r.height) boxes.push([Math.floor(r.top - origin), Math.ceil(r.bottom - origin)]);
        }
        Array.prototype.forEach.call(sheet.querySelectorAll('tr, li, .keep, .pp-doc-clinic, .pp-doc-totals'), function (el) {
            add(el.getBoundingClientRect());
        });
        var range = doc.createRange();
        var walker = doc.createTreeWalker(sheet, NodeFilter.SHOW_TEXT);
        var node;
        while ((node = walker.nextNode())) {
            range.selectNodeContents(node);
            Array.prototype.forEach.call(range.getClientRects(), add);
        }
        return boxes;
    }

    function renderPdf(html, paper) {
        var contentW = paper.w - paper.m.l - paper.m.r;
        var widthPx = Math.round(contentW * PX_PER_MM);
        var pagePx = Math.floor((paper.h - paper.m.t - paper.m.b) * PX_PER_MM);
        var frame = document.createElement('iframe');
        frame.setAttribute('aria-hidden', 'true');
        frame.style.cssText = 'position:fixed;left:-12000px;top:0;border:0;width:' + widthPx + 'px;height:' + pagePx + 'px;';
        document.body.appendChild(frame);
        var doc = frame.contentDocument;
        doc.open();
        doc.write('<!DOCTYPE html><html><head><meta charset="UTF-8">' +
            (typeof appCjkFontLinkHtml === 'function' ? appCjkFontLinkHtml() : '') +
            '<style>html,body{margin:0;padding:0;background:#fff;color:#111;font-family:"Segoe UI",Arial,sans-serif;}</style>' +
            '</head><body><div id="ppPdf" style="display:flow-root;width:' + widthPx + 'px;">' + html + '</div></body></html>');
        doc.close();

        function pause(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }
        function cleanup() { frame.remove(); }

        return pause(120).then(function () {
            return doc.fonts && doc.fonts.ready;
        }).then(function () {
            return pause(150);
        }).then(function () {
            var sheet = doc.getElementById('ppPdf');
            var height = Math.ceil(sheet.getBoundingClientRect().height);
            var ends = pageBreaks(height, pagePx, keepTogether(sheet));
            frame.style.height = height + 'px';
            return window.html2canvas(sheet, {
                scale: 2, backgroundColor: '#ffffff', logging: false, windowWidth: widthPx, windowHeight: height
            }).then(function (canvas) {
                var pdf = new window.jspdf.jsPDF({
                    unit: 'mm', format: [paper.w, paper.h],
                    orientation: paper.w > paper.h ? 'landscape' : 'portrait', compress: true
                });
                var scale = canvas.width / widthPx;
                var slice = document.createElement('canvas');
                var start = 0;
                ends.forEach(function (end, i) {
                    slice.width = canvas.width;
                    slice.height = Math.max(1, Math.round((end - start) * scale));
                    var ctx = slice.getContext('2d');
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, slice.width, slice.height);
                    ctx.drawImage(canvas, 0, -Math.round(start * scale));
                    if (i) pdf.addPage();
                    pdf.addImage(slice.toDataURL('image/jpeg', 0.92), 'JPEG', paper.m.l, paper.m.t,
                        contentW, (end - start) * contentW / widthPx);
                    start = end;
                });
                return pdf;
            });
        }).then(function (pdf) { cleanup(); return pdf; }, function (e) { cleanup(); throw e; });
    }

    function showPdfBusy() {
        var btn = document.querySelector('#pkgEditor [data-act="pdf"]');
        if (!btn) return;
        btn.disabled = state.pdfBusy;
        btn.textContent = tr(state.pdfBusy ? 'pkg.pdfWorking' : 'pkg.pdf');
    }

    function savePdf() {
        var d = state.draft;
        if (!d || state.pdfBusy) return;
        if (!cleanLines(d.lines).length) { alert(tr('pkg.errNoLines')); return; }
        // Taken now, so switching plans while the file is being made changes nothing.
        var html = handoutHtml(d);
        var filename = pdfFileName(d);
        state.pdfBusy = true;
        showPdfBusy();
        loadPdfLibs().then(function () {
            return renderPdf(html, pdfPaper());
        }).then(function (pdf) {
            pdf.save(filename);
        }).catch(function (e) {
            alert(tr('pkg.errPdf') + ' ' + ((e && e.message) || e));
        }).then(function () {
            state.pdfBusy = false;
            showPdfBusy();
        });
    }

    // ── data ──────────────────────────────────────────────────

    function fallbackCatalog() {
        return (typeof TREATMENT_ITEMS_CATALOG !== 'undefined' ? TREATMENT_ITEMS_CATALOG : []).map(function (c) {
            return { id: null, item_name: c.item_name, unit_price: c.unit_price };
        });
    }

    function loadCatalog() {
        return SB.from('treatment_items').select('id,item_name,unit_price')
            .eq('is_active', true).order('item_name')
            .then(function (r) {
                state.catalog = (!r.error && r.data && r.data.length) ? r.data : fallbackCatalog();
            }, function () {
                state.catalog = fallbackCatalog();
            });
    }

    function fetchPlans() {
        return SB.from(TABLE).select('*').order('plan_code').then(function (r) {
            if (r.error) throw r.error;
            var rows = (r.data || []).slice().sort(compareCodes);
            if (rows.length) {
                state.hasHeading = rows.some(function (row) { return 'heading' in row; });
                return rows;
            }
            return SB.from(TABLE).select('heading').then(function (probe) {
                state.hasHeading = !probe.error;
                return rows;
            });
        });
    }

    function planById(id) {
        return state.plans.find(function (p) { return p.id === id; }) || null;
    }

    function visiblePlans() {
        return state.plans.filter(function (p) {
            return p.is_active !== false || (state.showArchived && isAdmin());
        });
    }

    // Unsaved edits survive a reload; a clean view follows the database.
    function syncSelection() {
        if (state.draft && state.dirty) return;
        var row = state.draft && state.draft.id ? planById(state.draft.id) : null;
        if (row && visiblePlans().indexOf(row) < 0) row = null;
        if (!row) row = visiblePlans()[0] || null;
        state.draft = row ? draftFromRow(row) : null;
        state.dirty = false;
    }

    function load() {
        var seq = ++loadSeq;
        var owner = state.owner;
        state.loading = true;
        state.error = '';
        render();
        return Promise.all([fetchPlans(), loadCatalog()]).then(function (res) {
            if (seq !== loadSeq || owner !== state.owner) return;
            state.plans = res[0];
            state.loading = false;
            state.loaded = true;
            state.browse = null;   // its picks point into the old price list
            syncSelection();
            render();
        }).catch(function (err) {
            if (seq !== loadSeq || owner !== state.owner) return;
            state.loading = false;
            state.error = errorText(err);
            render();
        });
    }

    function reloadKeeping(id) {
        return fetchPlans().then(function (rows) {
            state.plans = rows;
            var row = id ? planById(id) : null;
            state.draft = row && visiblePlans().indexOf(row) >= 0 ? draftFromRow(row) : null;
            state.dirty = false;
            syncSelection();
            render();
        });
    }

    function payloadFromDraft(d) {
        var payload = {
            plan_code: String(d.plan_code || '').trim().toUpperCase(),
            name: String(d.name || '').trim(),
            lines: cleanLines(d.lines),
            package_price: parseMoney(d.package_price),
            notes: cleanStored(d.notes) || null,
            updated_by: userId(),
            updated_at: new Date().toISOString()
        };
        // Saving must keep working before the heading column has been added.
        if (state.hasHeading) payload.heading = cleanStored(d.heading) || null;
        return payload;
    }

    function validate(d) {
        var code = String(d.plan_code || '').trim().toUpperCase();
        if (!code) return tr('pkg.errNoCode');
        if (d.is_active && codeTaken(code, d.id)) return tr('pkg.errCodeTaken');
        var lines = cleanLines(d.lines);
        if (!lines.length) return tr('pkg.errNoLines');
        if (lines.some(function (l) { return l.type !== 'text' && !l.desc; })) return tr('pkg.errNoDesc');
        return '';
    }

    // While a write is in flight nothing can be edited, so no keystroke gets lost.
    function setSaving(on) {
        state.saving = on;
        var root = document.getElementById('pkgPlanApp');
        if (!root) return;
        root.inert = on;
        root.classList.toggle('pkg-busy', on);
    }

    function toast(msg, isError) {
        if (typeof showAppGlobalToast === 'function') showAppGlobalToast(msg, isError ? { kind: 'error' } : undefined);
        else alert(msg);
    }

    function fail(err) {
        setSaving(false);
        alert(tr('pkg.errSave') + '\n' + errorText(err));
    }

    // Someone else saved or removed this plan since it was opened.
    function handleConflict(d) {
        return fetchPlans().then(function (rows) {
            state.plans = rows;
            var latest = planById(d.id);
            if (latest) {
                d.updated_at = latest.updated_at;
                d.is_active = latest.is_active !== false;
            } else {
                d.id = null;
                d.updated_at = null;
                d.is_active = true;
            }
            state.dirty = true;
            setSaving(false);
            render();
            alert(tr('pkg.errConflict', { CODE: d.plan_code }));
        });
    }

    function save() {
        var d = state.draft;
        if (!d || state.saving || !isAdmin()) return;
        var problem = validate(d);
        if (problem) { alert(problem); return; }

        var payload = payloadFromDraft(d);
        var query;
        if (d.id) {
            query = SB.from(TABLE).update(payload).eq('id', d.id).eq('updated_at', d.updated_at).select();
        } else {
            payload.created_by = userId();
            query = SB.from(TABLE).insert([payload]).select();
        }
        setSaving(true);
        query.then(function (r) {
            if (r.error) return fail(r.error);
            if (!r.data || !r.data.length) return handleConflict(d).catch(fail);
            state.dirty = false;
            return reloadKeeping(r.data[0].id).then(function () {
                setSaving(false);
                toast(tr('pkg.saved', { CODE: payload.plan_code }));
            }).catch(fail);
        }, fail);
    }

    function setActive(active) {
        var d = state.draft;
        if (!d || !d.id || state.saving || !isAdmin()) return;
        if (!confirmDiscard()) return;
        var code = String((planById(d.id) || d).plan_code || '').toUpperCase();
        if (!active && !confirm(tr('pkg.confirmArchive', { CODE: code }))) return;

        var patch = { is_active: active, updated_by: userId(), updated_at: new Date().toISOString() };
        if (active && codeTaken(code, d.id)) code = nextPlanCode(activeCodes(d.id));
        patch.plan_code = code;

        setSaving(true);
        SB.from(TABLE).update(patch).eq('id', d.id).select().then(function (r) {
            if (r.error) return fail(r.error);
            if (!r.data || !r.data.length) return fail({ message: tr('pkg.errGone') });
            state.dirty = false;
            var keep = (active || state.showArchived) ? d.id : null;
            return reloadKeeping(keep).then(function () {
                setSaving(false);
                toast(tr(active ? 'pkg.restored' : 'pkg.archived', { CODE: code }));
            }).catch(fail);
        }, fail);
    }

    // ── editing actions ───────────────────────────────────────

    function confirmDiscard() {
        return !state.dirty || confirm(tr('pkg.confirmDiscard'));
    }

    function select(id) {
        if (state.draft && state.draft.id === id) return;
        var row = planById(id);
        if (!row || !confirmDiscard()) return;
        state.draft = draftFromRow(row);
        state.dirty = false;
        render();
    }

    function startDraft(source) {
        state.draft = {
            id: null,
            plan_code: nextPlanCode(activeCodes(null)),
            name: source ? source.name : '',
            heading: source ? source.heading : '',
            lines: source ? normalizeLines(source.lines) : [blankLine()],
            package_price: source ? source.package_price : null,
            notes: source ? source.notes : '',
            is_active: true,
            updated_at: null
        };
        state.dirty = !!source;
        state.preview = false;
        render();
    }

    function newPlan() {
        if (!isAdmin() || !confirmDiscard()) return;
        startDraft(null);
    }

    // Copies what is on screen, including unsaved edits.
    function duplicate() {
        if (!isAdmin() || !state.draft) return;
        startDraft(state.draft);
    }

    function cancelNew() {
        if (!confirmDiscard()) return;
        state.draft = null;
        state.dirty = false;
        syncSelection();
        render();
    }

    function markDirty() {
        state.dirty = true;
        var flag = document.getElementById('pkgDirtyFlag');
        if (flag) flag.hidden = false;
    }

    function focusLine(idx) {
        var inputs = document.querySelectorAll('#pkgEditor [data-line-field="desc"]');
        if (!inputs[idx]) return;
        inputs[idx].focus();
        // Mid-screen, so neither the Save bar nor the bottom edge hides the line or its list.
        inputs[idx].scrollIntoView({ block: 'center' });
    }

    function focusLastRow(selector) {
        var rows = document.querySelectorAll('#pkgEditor .pkg-line');
        var target = rows.length && rows[rows.length - 1].querySelector(selector);
        if (!target) return;
        target.focus();
        target.scrollIntoView({ block: 'center' });
    }

    function toggleList(button) {
        var input = button.parentNode.querySelector('[data-line-field="desc"]');
        var panel = pickerOf(input);
        if (!panel.hidden) { panel.hidden = true; return; }
        input.focus();
        openPicker(input, '');
    }

    // ── price list panel: tick several treatments, add them together ──

    function toggleBrowse() {
        var open = state.browse && state.browse.draft === state.draft;
        state.browse = open ? null : { draft: state.draft, query: '', picked: [] };
        renderEditor();
        var search = document.querySelector('#pkgEditor [data-browse-search]');
        if (search) {
            search.focus();
            document.querySelector('#pkgEditor .pkg-browse').scrollIntoView({ block: 'center' });
        }
    }

    function browseListHtml() {
        var b = state.browse;
        var matches = filterCatalog(state.catalog, b.query);
        if (!matches.length) return '<p class="pkg-nomatch">' + h(tr('pkg.noResults')) + '</p>';
        return matches.map(function (c) {
            var i = state.catalog.indexOf(c);
            var price = parseMoney(c.unit_price);
            return '<label class="pkg-browse-row"><input type="checkbox" data-browse="' + i + '"' +
                (b.picked.indexOf(i) >= 0 ? ' checked' : '') + '><span>' + h(c.item_name) + '</span>' +
                '<small>' + (price ? h(money(price)) : '') + '</small></label>';
        }).join('');
    }

    function browseHtml(d) {
        var b = state.browse;
        if (!b || b.draft !== d) return '';
        return '<div class="pkg-browse">' +
            '<input type="text" autocomplete="off" data-browse-search value="' + h(b.query) + '" placeholder="' + h(tr('pkg.searchList')) + '">' +
            '<div class="pkg-browse-list">' + browseListHtml() + '</div>' +
            '<div class="pkg-browse-foot">' +
            '<button type="button" class="pkg-btn pkg-btn-primary" data-act="browse-add"' + (b.picked.length ? '' : ' disabled') + '>' +
            h(tr('pkg.addSelected', { N: b.picked.length })) + '</button>' +
            '<button type="button" class="pkg-btn" data-act="browse-close">' + h(tr('pkg.close')) + '</button>' +
            '</div></div>';
    }

    function pickInBrowse(box) {
        var b = state.browse;
        if (!b) return;
        var i = parseInt(box.getAttribute('data-browse'), 10);
        var at = b.picked.indexOf(i);
        if (box.checked && at < 0) b.picked.push(i);
        if (!box.checked && at >= 0) b.picked.splice(at, 1);
        var add = document.querySelector('#pkgEditor [data-act="browse-add"]');
        add.disabled = !b.picked.length;
        add.textContent = tr('pkg.addSelected', { N: b.picked.length });
    }

    function addFromBrowse() {
        var b = state.browse;
        if (!b || b.draft !== state.draft || !isAdmin()) return;
        // Empty starter lines make way for the picked treatments.
        state.draft.lines = state.draft.lines.filter(function (l) { return !isBlankLine(l); });
        b.picked.forEach(function (i) {
            var item = state.catalog[i];
            if (!item) return;
            var line = blankLine();
            line.desc = item.item_name;
            applyCatalogPick(line, item);
            state.draft.lines.push(line);
        });
        state.browse = null;
        markDirty();
        renderEditor();
        var rows = document.querySelectorAll('#pkgEditor .pkg-line');
        if (rows.length) rows[rows.length - 1].scrollIntoView({ block: 'center' });
    }

    // ── formatted text fields ─────────────────────────────────

    function richHtml(attrs, placeholder) {
        var prefix = 'pkgRt' + (++richSeq);
        return '<div class="pkg-rich">' +
            DocEditor.toolbarHtml(prefix, {
                extraButtonsHtml: '<button type="button" class="doc-rt-btn" data-de-cmd="insertOrderedList" title="Numbered list">1. List</button>'
            }) +
            '<div id="' + prefix + '_ed" class="pkg-rich-input" contenteditable="true" role="textbox" aria-multiline="true" ' +
            'data-rich="1" data-prefix="' + prefix + '" ' + attrs + ' data-ph="' + h(placeholder) + '"></div></div>';
    }

    // Chrome moves the cursor to the start of the line when it builds a list or aligns text,
    // so its position is noted as a count of characters and put back afterwards.
    function caretOffsets(editor) {
        var sel = window.getSelection();
        if (!sel.rangeCount) return null;
        var range = sel.getRangeAt(0);
        if (!editor.contains(range.startContainer)) return null;
        function charsBefore(node, offset) {
            var before = document.createRange();
            before.selectNodeContents(editor);
            before.setEnd(node, offset);
            return before.toString().length;
        }
        return {
            start: charsBefore(range.startContainer, range.startOffset),
            end: charsBefore(range.endContainer, range.endOffset),
            atLineStart: range.startOffset === 0
        };
    }

    function restoreCaret(editor, pos) {
        if (!pos || !editor.textContent) return;
        // Where one line ends and the next begins the count is the same; preferNext picks the next.
        function find(offset, preferNext) {
            var walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
            var node, last = null, seen = 0;
            while ((node = walker.nextNode())) {
                var end = seen + node.length;
                if (offset < end || (offset === end && !preferNext)) return [node, offset - seen];
                seen = end;
                last = node;
            }
            return last ? [last, last.length] : null;
        }
        var collapsed = pos.start === pos.end;
        var from = find(pos.start, collapsed ? pos.atLineStart : true);
        var to = collapsed ? from : find(pos.end, false);
        if (!from || !to) return;
        var range = document.createRange();
        range.setStart(from[0], from[1]);
        range.setEnd(to[0], to[1]);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        DocEditor.saveSelection(editor.id);
    }

    function setupRich(editor) {
        var row = editor.hasAttribute('data-rich-line') && lineOf(editor);
        mountRich(editor, row ? row.line.text : state.draft[editor.getAttribute('data-field')]);
    }

    /** Fill a richHtml() box with a stored value and wire its toolbar. */
    function mountRich(editor, value) {
        var prefix = editor.getAttribute('data-prefix');
        editor.innerHTML = richToHtml(value);
        DocEditor.refreshFontSizeLabels(prefix, appTr);
        var selects = ['_fontName', '_fontSize'].map(function (suffix) {
            var select = document.getElementById(prefix + suffix);
            select.insertAdjacentHTML('afterbegin', '<option value="">' + h(tr(suffix === '_fontName' ? 'pkg.font' : 'pkg.size')) + '</option>');
            select.value = '';
            return select;
        });
        DocEditor.init(editor.id, { toolbarPrefix: prefix });
        // Back to the label after applying, so the same choice can be made again.
        selects.forEach(function (select) {
            select.addEventListener('change', function () { select.value = ''; });
        });
        // Bold on, bold off in quick succession must both register.
        Array.prototype.forEach.call(document.querySelectorAll('#' + prefix + '_toolbar button'), function (b) {
            b.setAttribute('data-no-click-guard', '1');
            if (!/^(insert|justify)/.test(b.getAttribute('data-de-cmd'))) return;
            var pos = null;
            b.addEventListener('mousedown', function () { pos = caretOffsets(editor); });
            // Runs after the editor's own click handler has applied the command.
            b.addEventListener('click', function () {
                restoreCaret(editor, pos);
                pos = null;
            });
        });
    }

    function onRichInput(editor) {
        if (editor.innerHTML === '<br>') editor.innerHTML = '';
        var value = fromEditor(editor.innerHTML);
        if (editor.hasAttribute('data-rich-line')) {
            var row = lineOf(editor);
            if (row) row.line.text = value;
        } else {
            state.draft[editor.getAttribute('data-field')] = value;
        }
        markDirty();
    }

    function addLineAfter(idx) {
        state.draft.lines.splice(idx + 1, 0, blankLine());
        markDirty();
        renderEditor();
        focusLine(idx + 1);
    }

    function lineAction(act, idx) {
        var lines = state.draft && state.draft.lines;
        if (!lines || !isAdmin()) return;
        if (act === 'add-line') {
            addLineAfter(lines.length - 1);
            return;
        }
        if (act === 'add-text') {
            lines.push(textLine(''));
            markDirty();
            renderEditor();
            focusLastRow('.pkg-rich-input');
            return;
        }
        if (act === 'undo') {
            var u = state.undo;
            if (!u || u.draft !== state.draft) return;
            lines.splice(Math.min(u.idx, lines.length), 0, u.line);
            state.undo = null;
        } else if (act === 'remove-line') {
            var removed = lines.splice(idx, 1)[0];
            if (removed && !isBlankLine(removed)) state.undo = { draft: state.draft, line: removed, idx: idx };
        } else {
            var to = idx + (act === 'line-up' ? -1 : 1);
            if (to < 0 || to >= lines.length) return;
            var moved = lines.splice(idx, 1)[0];
            lines.splice(to, 0, moved);
        }
        markDirty();
        renderEditor();
    }

    function lineOf(el) {
        var row = el && el.closest('.pkg-line');
        var line = row && state.draft && state.draft.lines[parseInt(row.getAttribute('data-idx'), 10)];
        return line ? { row: row, line: line, idx: parseInt(row.getAttribute('data-idx'), 10) } : null;
    }

    // Every typed word must appear somewhere in the item name.
    function filterCatalog(catalog, query) {
        var words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
        return (catalog || []).filter(function (c) {
            var name = String(c.item_name || '').toLowerCase();
            return words.every(function (w) { return name.indexOf(w) >= 0; });
        });
    }

    function pickerOf(input) {
        return input.parentNode.querySelector('.pkg-picker');
    }

    function closePickers() {
        var open = document.querySelectorAll('#pkgEditor .pkg-picker:not([hidden])');
        Array.prototype.forEach.call(open, function (p) { p.hidden = true; });
    }

    function openPicker(input, query) {
        closePickers();
        var panel = pickerOf(input);
        if (!panel) return;
        var current = String(input.value || '').trim().toLowerCase();
        var matches = filterCatalog(state.catalog, query);
        panel._matches = matches;
        panel.innerHTML = matches.length ? matches.map(function (c, i) {
            var price = parseMoney(c.unit_price);
            var on = String(c.item_name || '').trim().toLowerCase() === current;
            return '<div class="pkg-option' + (on ? ' current' : '') + '" role="option" data-pick="' + i + '">' +
                '<span>' + h(c.item_name) + '</span><small>' + (price ? h(money(price)) : '') + '</small></div>';
        }).join('') : '<p class="pkg-nomatch">' + h(tr('pkg.noMatch')) + '</p>';
        panel.hidden = false;
        var selected = panel.querySelector('.current');
        panel.scrollTop = selected ? Math.max(0, selected.offsetTop - 40) : 0;
    }

    // Focusing an empty or price-list line shows the whole list, so it can be changed without clearing.
    function offerPicker(input) {
        var value = String(input.value || '').trim();
        if (value && !catalogMatch(value)) return;
        openPicker(input, '');
        if (value) input.select();
    }

    function showLinePrice(row, line) {
        var price = row.querySelector('[data-line-field="unit_price"]');
        if (price) price.value = line.unit_price === null ? '' : line.unit_price;
        refreshAmounts(row, line);
    }

    function choosePick(option) {
        var panel = option.closest('.pkg-picker');
        var item = panel && panel._matches && panel._matches[parseInt(option.getAttribute('data-pick'), 10)];
        var hit = item && lineOf(option);
        if (!hit) return;
        var input = hit.row.querySelector('[data-line-field="desc"]');
        input.value = item.item_name;
        hit.line.desc = item.item_name;
        applyCatalogPick(hit.line, item);
        markDirty();
        showLinePrice(hit.row, hit.line);
        panel.hidden = true;
    }

    function moveHighlight(panel, step) {
        var options = panel.querySelectorAll('.pkg-option');
        if (!options.length) return;
        var at = -1;
        Array.prototype.forEach.call(options, function (o, i) { if (o.classList.contains('active')) at = i; });
        if (at >= 0) options[at].classList.remove('active');
        at = at < 0 ? (step > 0 ? 0 : options.length - 1) : (at + step + options.length) % options.length;
        options[at].classList.add('active');
        options[at].scrollIntoView({ block: 'nearest' });
    }

    function catalogMatch(text) {
        var want = String(text || '').trim().toLowerCase();
        if (!want) return null;
        return state.catalog.find(function (c) {
            return String(c.item_name || '').trim().toLowerCase() === want;
        }) || null;
    }

    function applyCatalogPick(line, hit) {
        var id = hit ? (hit.id || null) : null;
        var hadItem = !!line.item_id;
        if (!hit) { line.item_id = null; return false; }
        if (id && id === line.item_id) return false;
        line.item_id = id;
        var price = parseMoney(hit.unit_price);
        if (price !== null && price > 0) line.unit_price = price;
        else if (hadItem) line.unit_price = null;
        return true;
    }

    // ── rendering ─────────────────────────────────────────────

    function listHtml() {
        var admin = isAdmin();
        var out = '';
        var rows = visiblePlans();
        rows.forEach(function (p) {
            var on = state.draft && state.draft.id === p.id;
            var totals = computeTotals(p.lines);
            var pack = parseMoney(p.package_price);
            var sub = pack !== null ? money(pack)
                : (totals.priced && !totals.unpriced ? money(totals.total) : '');
            out += '<button type="button" class="pkg-item' + (on ? ' active' : '') +
                (p.is_active === false ? ' archived' : '') + '" data-act="select" data-id="' + h(p.id) + '">' +
                '<strong>' + h(tr('pkg.planTitle', { CODE: p.plan_code })) + '</strong>' +
                '<span>' + h(p.name || '') + '</span>' +
                '<small>' + h(sub) +
                (p.is_active === false ? ' · ' + h(tr('pkg.archivedTag')) : '') + '</small></button>';
        });
        if (state.draft && !state.draft.id) {
            out += '<button type="button" class="pkg-item active">' +
                '<strong>' + h(tr('pkg.planTitle', { CODE: state.draft.plan_code })) + '</strong>' +
                '<small>' + h(tr('pkg.unsavedNew')) + '</small></button>';
        }
        if (!out) out = '<p class="pkg-empty">' + h(tr('pkg.noPlans')) + '</p>';
        if (admin) {
            out += '<button type="button" class="pkg-btn pkg-btn-primary pkg-new" data-act="new">' +
                h(tr('pkg.newPlan')) + '</button>' +
                '<label class="pkg-check"><input type="checkbox" data-field="showArchived"' +
                (state.showArchived ? ' checked' : '') + '> ' + h(tr('pkg.showArchived')) + '</label>';
        }
        return out;
    }

    function lineHtml(l, i, count) {
        var move = '<div class="pkg-line-move">' +
            '<button type="button" data-act="line-up" title="' + h(tr('pkg.moveUp')) + '"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
            '<button type="button" data-act="line-down" title="' + h(tr('pkg.moveDown')) + '"' + (i === count - 1 ? ' disabled' : '') + '>▼</button>' +
            '</div>';
        var remove = '<button type="button" class="pkg-line-remove" data-act="remove-line" title="' + h(tr('pkg.removeLine')) + '">✕</button>';
        if (l.type === 'text') {
            return '<div class="pkg-line pkg-line-text" data-idx="' + i + '">' + move +
                '<div class="pkg-line-textbody">' + richHtml('data-rich-line="1"', tr('pkg.phText')) + '</div>' +
                remove + '</div>';
        }
        var amount = l.unit_price === null ? '—' : money(l.unit_price * l.qty);
        return '<div class="pkg-line" data-idx="' + i + '">' + move +
            '<div class="pkg-line-desc">' +
            '<div class="pkg-combo">' +
            '<input type="text" autocomplete="off" data-line-field="desc" value="' + h(l.desc) + '" placeholder="' + h(tr('pkg.phItem')) + '">' +
            '<button type="button" class="pkg-drop" tabindex="-1" data-act="drop" data-no-click-guard="1" title="' + h(tr('pkg.showList')) + '">▾</button>' +
            '<div class="pkg-picker" role="listbox" hidden></div>' +
            '</div>' +
            '<input type="text" data-line-field="note" class="pkg-line-note" value="' + h(l.note) + '" placeholder="' + h(tr('pkg.phRemark')) + '">' +
            '</div>' +
            '<label class="pkg-line-qty"><span>' + h(tr('pkg.colQty')) + '</span>' +
            '<input type="number" min="0" step="any" inputmode="decimal" data-line-field="qty" value="' + h(l.qty) + '"></label>' +
            '<label class="pkg-line-price"><span>' + h(tr('pkg.colPrice')) + '</span>' +
            '<input type="number" min="0" step="any" inputmode="decimal" data-line-field="unit_price" value="' + h(l.unit_price) + '"></label>' +
            '<div class="pkg-line-amount">' + h(amount) + '</div>' +
            remove + '</div>';
    }

    function totalsText(d) {
        var totals = computeTotals(d.lines);
        var out = tr('pkg.listTotal') + ': ' + money(totals.total);
        if (totals.unpriced) out += ' (' + tr('pkg.unpriced', { N: totals.unpriced }) + ')';
        return out;
    }

    function hasPrices(plan) {
        return computeTotals(plan.lines).priced > 0;
    }

    // Stays at the bottom of the screen while a long plan is scrolled.
    function actionBarHtml(d) {
        var out = '<div class="pkg-actions">';
        if (isAdmin()) {
            if (d.is_active) {
                out += '<button type="button" class="pkg-btn pkg-btn-primary" data-act="save">' + h(tr('pkg.save')) + '</button>';
            }
            out += '<button type="button" class="pkg-btn" data-act="preview">' +
                h(tr(state.preview ? 'pkg.backToEdit' : 'pkg.preview')) + '</button>';
        }
        out += '<button type="button" class="pkg-btn" data-act="print">' + h(tr('pkg.print')) + '</button>' +
            '<button type="button" class="pkg-btn" data-act="pdf"' + (state.pdfBusy ? ' disabled' : '') + '>' +
            h(tr(state.pdfBusy ? 'pkg.pdfWorking' : 'pkg.pdf')) + '</button>' +
            '<label class="pkg-check" id="pkgPriceToggle"' + (hasPrices(d) ? '' : ' hidden') + '>' +
            '<input type="checkbox" data-field="showPrices"' + (showItemPrices() ? ' checked' : '') + '> ' +
            h(tr('pkg.showItemPrices')) + '</label>';
        if (isAdmin()) {
            out += '<span id="pkgDirtyFlag" class="pkg-dirty"' + (state.dirty ? '' : ' hidden') + '>' + h(tr('pkg.unsaved')) + '</span>';
        }
        return out + '</div>';
    }

    function planToolsHtml(d) {
        var out = '<div class="pkg-tools">';
        if (d.id) {
            out += '<button type="button" class="pkg-btn" data-act="duplicate">' + h(tr('pkg.duplicate')) + '</button>';
            out += d.is_active
                ? '<button type="button" class="pkg-btn pkg-btn-danger" data-act="archive">' + h(tr('pkg.archive')) + '</button>'
                : '<button type="button" class="pkg-btn pkg-btn-primary" data-act="restore">' + h(tr('pkg.restore')) + '</button>';
        } else {
            out += '<button type="button" class="pkg-btn" data-act="cancel-new">' + h(tr('pkg.cancel')) + '</button>';
        }
        return out + '</div>';
    }

    function undoHtml(d) {
        var u = state.undo;
        if (!u || u.draft !== d) return '';
        return '<div class="pkg-undo" role="status"><span>' +
            h(tr('pkg.lineRemoved', { NAME: (u.line.type === 'text' ? plainText(u.line.text).split('\n')[0].slice(0, 40) : u.line.desc || u.line.note) || '—' })) + '</span>' +
            '<button type="button" class="pkg-btn" data-act="undo">' + h(tr('pkg.undo')) + '</button></div>';
    }

    function editorHtml() {
        var d = state.draft;
        if (!d) {
            return '<p class="pkg-empty">' + h(tr(isAdmin() ? 'pkg.emptyAdmin' : 'pkg.emptyStaff')) + '</p>';
        }
        if (!isAdmin() || state.preview) {
            return '<div class="pkg-preview">' + handoutHtml(d) + '</div>' + actionBarHtml(d);
        }
        var totals = computeTotals(d.lines);
        return '<div class="pkg-head">' +
            '<label class="pkg-code"><span>' + h(tr('pkg.code')) + '</span>' +
            '<input type="text" maxlength="4" data-field="plan_code" value="' + h(d.plan_code) + '"></label>' +
            '<label class="pkg-name"><span>' + h(tr('pkg.name')) + '</span>' +
            '<input type="text" maxlength="120" data-field="name" value="' + h(d.name) + '" placeholder="' + h(tr('pkg.phName')) + '"></label>' +
            '</div>' +
            (state.hasHeading
                ? '<div class="pkg-text pkg-text-heading"><span>' + h(tr('pkg.heading')) + '</span>' +
                  richHtml('data-field="heading"', tr('pkg.phHeading')) + '</div>'
                : '<p class="pkg-hint">' + h(tr('pkg.headingMissing')) + '</p>') +
            '<div class="pkg-lines">' +
            d.lines.map(function (l, i) { return lineHtml(l, i, d.lines.length); }).join('') +
            '</div>' +
            undoHtml(d) +
            '<div class="pkg-addrow">' +
            '<button type="button" class="pkg-btn" data-act="browse">' + h(tr('pkg.fromList')) + '</button>' +
            '<button type="button" class="pkg-btn" data-act="add-line">' + h(tr('pkg.addLine')) + '</button>' +
            '<button type="button" class="pkg-btn" data-act="add-text">' + h(tr('pkg.addText')) + '</button>' +
            '<small class="pkg-keys">' + h(tr('pkg.keys')) + '</small></div>' +
            browseHtml(d) +
            '<div class="pkg-totals">' +
            '<div id="pkgListTotal"' + (totals.priced ? '' : ' hidden') + '>' + h(totalsText(d)) + '</div>' +
            '<label><span>' + h(tr('pkg.packagePrice')) + '</span>' +
            '<input type="number" min="0" step="any" inputmode="decimal" data-field="package_price" value="' + h(d.package_price) + '" placeholder="' + h(tr('pkg.phPackagePrice')) + '"></label>' +
            '</div>' +
            '<div class="pkg-text pkg-text-notes"><span>' + h(tr('pkg.notes')) + '</span>' +
            richHtml('data-field="notes"', tr('pkg.phNotes')) + '</div>' +
            planToolsHtml(d) +
            actionBarHtml(d);
    }

    function renderEditor() {
        var el = document.getElementById('pkgEditor');
        if (!el) return;
        el.innerHTML = editorHtml();
        Array.prototype.forEach.call(el.querySelectorAll('.pkg-rich-input'), setupRich);
    }

    function render() {
        var root = document.getElementById('pkgPlanApp');
        if (!root) return;
        if (state.loading && !state.loaded) {
            root.innerHTML = '<p class="pkg-empty">' + h(tr('common.loadingEllipsis')) + '</p>';
            return;
        }
        var banner = state.error
            ? '<div class="pkg-error">' + h(state.error) +
              ' <button type="button" class="pkg-btn" data-act="reload">' + h(tr('pkg.retry')) + '</button></div>'
            : '';
        if (state.error && !state.loaded) {
            root.innerHTML = banner;
            return;
        }
        root.innerHTML = banner +
            (isAdmin() ? '' : '<p class="pkg-readonly">' + h(tr('pkg.readOnly')) + '</p>') +
            '<div class="pkg-layout">' +
            '<aside class="pkg-list">' + listHtml() + '</aside>' +
            '<div class="pkg-editor" id="pkgEditor"></div>' +
            '</div>';
        renderEditor();
    }

    // ── events ────────────────────────────────────────────────

    function onClick(e) {
        var option = e.target.closest('[data-pick]');
        if (option) { choosePick(option); return; }
        if (e.target.matches('[data-line-field="desc"]') && pickerOf(e.target).hidden) offerPicker(e.target);
        var btn = e.target.closest('[data-act]');
        if (!btn) return;
        var act = btn.getAttribute('data-act');
        if (act === 'select') select(btn.getAttribute('data-id'));
        else if (act === 'new') newPlan();
        else if (act === 'save') save();
        else if (act === 'duplicate') duplicate();
        else if (act === 'archive') setActive(false);
        else if (act === 'restore') setActive(true);
        else if (act === 'cancel-new') cancelNew();
        else if (act === 'print') print();
        else if (act === 'pdf') savePdf();
        else if (act === 'preview') { state.preview = !state.preview; renderEditor(); }
        else if (act === 'reload') load();
        else if (act === 'drop') toggleList(btn);
        else if (act === 'browse' || act === 'browse-close') toggleBrowse();
        else if (act === 'browse-add') addFromBrowse();
        else {
            var row = btn.closest('.pkg-line');
            lineAction(act, row ? parseInt(row.getAttribute('data-idx'), 10) : -1);
        }
    }

    function refreshAmounts(row, line) {
        if (row && line) {
            var cell = row.querySelector('.pkg-line-amount');
            if (cell) cell.textContent = line.unit_price === null ? '—' : money(line.unit_price * line.qty);
        }
        var priced = hasPrices(state.draft);
        var total = document.getElementById('pkgListTotal');
        if (total) {
            total.textContent = totalsText(state.draft);
            total.hidden = !priced;
        }
        var toggle = document.getElementById('pkgPriceToggle');
        if (toggle) toggle.hidden = !priced;
    }

    function onInput(e) {
        var el = e.target;
        if (!state.draft || !isAdmin() || el.type === 'checkbox') return;
        var rich = el.closest('[data-rich]');
        if (rich) { onRichInput(rich); return; }
        if (el.hasAttribute('data-browse-search')) {
            state.browse.query = el.value;
            document.querySelector('#pkgEditor .pkg-browse-list').innerHTML = browseListHtml();
            return;
        }
        var lineField = el.getAttribute('data-line-field');
        if (lineField) {
            var row = el.closest('.pkg-line');
            var line = row && state.draft.lines[parseInt(row.getAttribute('data-idx'), 10)];
            if (!line) return;
            if (lineField === 'qty') line.qty = parseQty(el.value);
            else if (lineField === 'unit_price') line.unit_price = parseMoney(el.value);
            else line[lineField] = el.value;
            markDirty();
            refreshAmounts(row, line);
            if (lineField === 'desc') openPicker(el, el.value);
            return;
        }
        var field = el.getAttribute('data-field');
        if (!field) return;
        if (field === 'package_price') state.draft.package_price = parseMoney(el.value);
        else if (field === 'plan_code') {
            el.value = el.value.toUpperCase();
            state.draft.plan_code = el.value.trim();
        } else state.draft[field] = el.value;
        markDirty();
    }

    function onChange(e) {
        var el = e.target;
        var field = el.getAttribute('data-field');
        if (el.hasAttribute('data-browse')) { pickInBrowse(el); return; }
        if (field === 'showPrices') {
            setShowItemPrices(el.checked);
            if (state.preview || !isAdmin()) renderEditor();
            return;
        }
        if (field === 'showArchived') {
            state.showArchived = el.checked;
            syncSelection();
            render();
            return;
        }
        if (el.getAttribute('data-line-field') !== 'desc' || !state.draft || !isAdmin()) return;
        applyTypedItem(el);
    }

    // A name typed in full counts the same as picking it from the list.
    function applyTypedItem(input) {
        var hit = lineOf(input);
        if (hit && applyCatalogPick(hit.line, catalogMatch(input.value))) showLinePrice(hit.row, hit.line);
    }

    function onKeyDown(e) {
        var el = e.target;
        var lineField = el.getAttribute('data-line-field');
        if (el.hasAttribute('data-browse-search')) {
            if (e.isComposing || e.keyCode === 229) return;
            if (e.key === 'Enter') e.preventDefault();
            else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); toggleBrowse(); }
            return;
        }
        // Enter and arrows belong to the Chinese input method while it is composing.
        if (!lineField || !state.draft || !isAdmin() || e.isComposing || e.keyCode === 229) return;
        var panel = lineField === 'desc' ? pickerOf(el) : null;
        var open = panel && !panel.hidden;
        if (panel && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
            e.preventDefault();
            if (!open) openPicker(el, '');
            moveHighlight(panel, e.key === 'ArrowDown' ? 1 : -1);
        } else if (open && e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            panel.hidden = true;
        } else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            var picked = open && panel.querySelector('.pkg-option.active');
            if (picked) { choosePick(picked); return; }
            var hit = lineOf(el);
            if (!hit || isBlankLine(hit.line)) return;
            if (panel) applyTypedItem(el);
            addLineAfter(hit.idx);
        }
    }

    function onSaveKey(e) {
        if (!(e.ctrlKey || e.metaKey) || e.altKey || String(e.key).toLowerCase() !== 's') return;
        var section = document.getElementById('packagePlanSection');
        var d = state.draft;
        if (!section || section.style.display === 'none' || !d || !isAdmin() || state.owner !== userId()) return;
        e.preventDefault();
        if (e.repeat || !d.is_active || (d.id && !state.dirty)) return;
        var focused = document.activeElement;
        if (focused && focused.getAttribute && focused.getAttribute('data-line-field') === 'desc') applyTypedItem(focused);
        save();
    }

    function bind() {
        if (bound) return;
        var root = document.getElementById('pkgPlanApp');
        if (!root) return;
        bound = true;
        root.addEventListener('click', onClick);
        root.addEventListener('input', onInput);
        root.addEventListener('change', onChange);
        root.addEventListener('keydown', onKeyDown);
        root.addEventListener('focusin', function (e) {
            if (isAdmin() && e.target.matches('[data-line-field="desc"]')) offerPicker(e.target);
        });
        root.addEventListener('focusout', function (e) {
            if (e.target.matches('[data-line-field="desc"]')) pickerOf(e.target).hidden = true;
        });
        // Keeps focus in the text box while the list is clicked or its scrollbar dragged.
        root.addEventListener('mousedown', function (e) {
            if (e.target.closest('.pkg-picker, .pkg-drop')) e.preventDefault();
        });
        wireRich(root);
        document.addEventListener('keydown', onSaveKey);
        document.addEventListener('app-lang-change', function () {
            if (state.loaded && state.owner === userId()) render();
        });
        window.addEventListener('beforeunload', function (e) {
            if (!state.dirty || state.owner !== userId()) return;
            e.preventDefault();
            e.returnValue = '';
        });
    }

    function wireRich(root) {
        root.addEventListener('mousedown', function (e) {
            if (e.target.closest('.doc-rt-btn')) e.preventDefault();
        });
        // Also record it at the instant a toolbar control is pressed, before focus can move.
        root.addEventListener('mousedown', function (e) {
            var bar = e.target.closest('.doc-rt-toolbar');
            var editor = bar && bar.parentNode.querySelector('.pkg-rich-input');
            if (editor) DocEditor.saveSelection(editor.id);
        }, true);
        // Pasted or dropped web content comes in as plain text only.
        root.addEventListener('paste', function (e) {
            if (!e.target.closest || !e.target.closest('[data-rich]') || !e.clipboardData) return;
            e.preventDefault();
            document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
        });
        root.addEventListener('drop', function (e) {
            if (e.target.closest && e.target.closest('[data-rich]')) e.preventDefault();
        });
        if (selectionBound) return;
        selectionBound = true;
        // The toolbar re-applies the last recorded selection, so record every change
        // (drags that end outside the box would otherwise be lost).
        document.addEventListener('selectionchange', function () {
            var active = document.activeElement;
            if (active && active.classList && active.classList.contains('pkg-rich-input')) DocEditor.saveSelection(active.id);
        });
    }

    function open() {
        bind();
        // Never carry one user's cached view or draft into another login.
        if (state.owner !== userId()) {
            state = emptyState(userId());
            setSaving(false);
        }
        return load();
    }

    return {
        open: open,
        refresh: load,
        // Shared with the quotation module (app-quote.js).
        kit: {
            sanitizeHtml: sanitizeHtml,
            richToHtml: richToHtml,
            plainText: plainText,
            cleanStored: cleanStored,
            fromEditor: fromEditor,
            filterCatalog: filterCatalog,
            richHtml: richHtml,
            mountRich: mountRich,
            wireRich: wireRich,
            loadPdfLibs: loadPdfLibs,
            renderPdf: renderPdf,
            pdfPaper: pdfPaper,
            pageBreaks: pageBreaks
        },
        _test: {
            parseMoney: parseMoney,
            parseQty: parseQty,
            nextPlanCode: nextPlanCode,
            compareCodes: compareCodes,
            normalizeLines: normalizeLines,
            cleanLines: cleanLines,
            computeTotals: computeTotals,
            filterCatalog: filterCatalog,
            sanitizeHtml: sanitizeHtml,
            fromEditor: fromEditor,
            plainText: plainText,
            pageBreaks: pageBreaks,
            pdfFileName: pdfFileName,
            buildDocHtml: buildDocHtml,
            errorText: errorText
        }
    };
})();
