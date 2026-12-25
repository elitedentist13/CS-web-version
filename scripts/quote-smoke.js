/**
 * Price quotation module.
 * Syntax / smoke (pure helpers) / wiring spot / API (read-only) /
 * CDP Runtime.evaluate full flow, including the real bill panel.
 * The CDP flow replaces EVERY table with an in-memory fake before touching the
 * screen, so nothing is written to Supabase. Does not log in.
 *
 * Run: node scripts/quote-smoke.js
 */
var fs = require('fs');
var http = require('http');
var path = require('path');
var vm = require('vm');
var child_process = require('child_process');
var os = require('os');

var root = path.resolve(__dirname, '..');
var PAGE_PORT = 8831;
var CDP_PORT = 9396;
var CHROME = process.env.CHROME_PATH ||
    (fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
        ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
        : 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe');
var SHOT_DIR = path.join(os.tmpdir(), 'cs-quote-shots');

var fails = [];
var notes = [];

function pass(name, ok, detail) {
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  —  ' + detail : ''));
    if (!ok) fails.push(name + (detail ? ': ' + detail : ''));
}
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

function startStaticServer(port) {
    var types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json' };
    var server = http.createServer(function (req, res) {
        var urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
        if (urlPath === '/') urlPath = '/index.html';
        var file = path.normalize(path.join(root, urlPath));
        if (!file.startsWith(root)) { res.writeHead(403); res.end('forbidden'); return; }
        fs.readFile(file, function (err, data) {
            if (err) { res.writeHead(404); res.end('not found'); return; }
            res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
            res.end(data);
        });
    });
    return new Promise(function (resolve, reject) {
        server.once('error', reject);
        server.listen(port, '127.0.0.1', function () { resolve(server); });
    });
}

async function waitJson(url, timeoutMs) {
    var deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        try { return await (await fetch(url)).json(); }
        catch (e) { await sleep(250); }
    }
    throw new Error('timeout ' + url);
}

function Cdp(ws) {
    this.ws = ws;
    this.n = 0;
    this.pending = {};
    this.errors = [];
    var self = this;
    ws.addEventListener('message', function (ev) {
        var data = JSON.parse(ev.data);
        if (data.method === 'Runtime.exceptionThrown') {
            var d = data.params.exceptionDetails;
            self.errors.push((d.exception && d.exception.description) || d.text);
        }
        if (data.id != null && self.pending[data.id]) {
            var p = self.pending[data.id];
            delete self.pending[data.id];
            if (data.error) p.reject(new Error(JSON.stringify(data.error)));
            else p.resolve(data.result || {});
        }
    });
}
Cdp.prototype.call = function (method, params) {
    var self = this;
    return new Promise(function (resolve, reject) {
        var id = ++self.n;
        var t = setTimeout(function () { delete self.pending[id]; reject(new Error('CDP timeout ' + method)); }, 90000);
        self.pending[id] = {
            resolve: function (v) { clearTimeout(t); resolve(v); },
            reject: function (e) { clearTimeout(t); reject(e); }
        };
        self.ws.send(JSON.stringify({ id: id, method: method, params: params || {} }));
    });
};
Cdp.prototype.js = async function (expression) {
    var r = await this.call('Runtime.evaluate', { expression: expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) {
        var ex = r.exceptionDetails.exception || {};
        throw new Error(ex.description || JSON.stringify(r.exceptionDetails));
    }
    return (r.result || {}).value;
};
Cdp.prototype.run = function (body) { return this.js('(async () => { const T = __q;\n' + body + '\n})()'); };

// Runs in the page: fake tables + DOM helpers.
var PAGE_SETUP = `(() => {
  const db = {
    quotations: [], pending_bill_items: [], bills: [], appointments: [], dental_package_plans: [
      { id: 'pp1', plan_code: 'A', name: 'Joyful Yearly Scaling Plan', package_price: 980, is_active: true,
        lines: [{ desc: 'SCALING AND POLISHING', qty: 2, unit_price: 600 }, { desc: 'OPG', qty: 1, unit_price: 400 }] }],
    treatment_items: [
      { id: 't1', item_name: 'CROWN - PFM', unit_price: 6500, category: 'Prosthodontics', item_code: 'CR1', is_active: true },
      { id: 't2', item_name: 'CONSULTATION - 診症費', unit_price: 200, category: 'General', item_code: 'CON', is_active: true },
      { id: 't3', item_name: 'IMPLANT - 植牙', unit_price: 18000, category: 'Implant', item_code: 'IM', is_active: true },
      { id: 't4', item_name: 'ROOT CANAL TREATMENT - 根管治療', unit_price: 4800, category: 'Endodontics', item_code: 'RCT', is_active: true },
      { id: 't5', item_name: 'SCALING AND POLISHING - 洗牙', unit_price: 600, category: 'General', item_code: 'SC', is_active: true },
      { id: 't6', item_name: 'BRIDGE (3 UNITS)', unit_price: 16500, category: 'Prosthodontics', item_code: 'BR', is_active: true },
      { id: 't7', item_name: 'WHITENING', unit_price: 0, category: 'Cosmetic', item_code: 'WH', is_active: true }],
    doctors: [{ id: 'd1', doctor_code: 'DR1', display_name: 'Dr. Wong Ka Ming', english_name: 'Wong Ka Ming', chinese_name: '王家明醫生', qualification: 'BDS (HKU)', qualification_chinese: '香港大學牙醫學士', is_active: true }],
    patients: [{ id: 'pt1', patient_no: 'P001', full_name: 'CHAN TAI MAN', chinese_name: '陳大文', mobile_phone: '91234567', dob: '1980-05-04', hkid: 'A123456(7)', sex: 'M' },
               { id: 'pt2', patient_no: 'P002', full_name: 'LEE SIU LING', chinese_name: '李小玲', mobile_phone: '98765432' }]
  };
  const T = window.__q = { db, alerts: [], printed: null, seq: 0, writes: [], missing: false };
  const copy = (v) => JSON.parse(JSON.stringify(v));
  // The real pending list table has no bill column, so asking for one must fail here too.
  const REAL_COLUMNS = { pending_bill_items: ['id', 'patient_id', 'patient_name', 'patient_no', 'label', 'items', 'subtotal', 'expires_on', 'created_by', 'created_at', 'doctor_id'] };
  SB.from = (table) => {
    const q = { op: 'select', filters: [], payload: null, single: false, limit: 0, order: [], cols: '' };
    const api = new Proxy({}, { get(_, name) {
      if (name === 'then') return (ok, bad) => Promise.resolve().then(run).then(ok, bad);
      if (name === 'catch') return (bad) => Promise.resolve().then(run).catch(bad);
      return (...a) => {
        if (name === 'insert' || name === 'upsert') { q.op = 'insert'; q.payload = [].concat(a[0]); }
        else if (name === 'update') { q.op = 'update'; q.payload = a[0]; }
        else if (name === 'select') q.cols = a[0] || '';
        else if (name === 'delete') q.op = 'delete';
        else if (name === 'eq') q.filters.push((r) => String(r[a[0]]) === String(a[1]));
        else if (name === 'in') q.filters.push((r) => a[1].map(String).includes(String(r[a[0]])));
        else if (name === 'like' || name === 'ilike') { const re = new RegExp('^' + a[1].replace(/[.*+?^$()|[\\]\\\\]/g, '\\\\$&').replace(/%/g, '.*') + '$', 'i'); q.filters.push((r) => re.test(String(r[a[0]] || ''))); }
        else if (name === 'or') { const parts = a[0].split(',').map((p) => p.split('.')).filter((p) => p[1] === 'ilike'); if (parts.length) q.filters.push((r) => parts.some((p) => { const pat = p.slice(2).join('.').toLowerCase(), v = String(r[p[0]] || '').toLowerCase(); return pat.includes('%') || pat.includes('*') ? v.includes(pat.replace(/[%*]/g, '')) : v === pat; })); }
        else if (name === 'single' || name === 'maybeSingle') q.single = true;
        else if (name === 'limit') q.limit = a[0];
        return api;
      };
    } });
    function run() {
      if (T.missing && table === 'quotations') return { data: null, error: { code: 'PGRST205', message: "Could not find the table 'public.quotations' in the schema cache" } };
      const real = REAL_COLUMNS[table];
      if (real) {
        const asked = q.cols && q.cols !== '*' ? q.cols.split(',').map((c) => c.trim()) : [];
        const unknown = asked.concat(...[].concat(q.payload || []).map((p) => Object.keys(p))).find((c) => !real.includes(c));
        if (unknown) return { data: null, error: { code: '42703', message: 'column ' + table + '.' + unknown + ' does not exist' } };
      }
      const rows = db[table] || (db[table] = []);
      const match = (r) => q.filters.every((f) => f(r));
      let data;
      if (q.op === 'insert') {
        const add = q.payload.map((p) => Object.assign({ id: table + '-' + (++T.seq), created_at: new Date(Date.now() + T.seq).toISOString() }, copy(p)));
        if (table === 'quotations' && add.some((a) => rows.some((r) => r.quote_no === a.quote_no))) return { data: null, error: { code: '23505', message: 'duplicate' } };
        rows.push(...add); data = add; T.writes.push('insert ' + table);
      } else if (q.op === 'update') {
        data = rows.filter(match); data.forEach((r) => Object.assign(r, copy(q.payload))); T.writes.push('update ' + table);
      } else if (q.op === 'delete') {
        data = rows.filter(match); db[table] = rows.filter((r) => !match(r)); T.writes.push('delete ' + table);
      } else data = rows.filter(match);
      if (q.limit) data = data.slice(0, q.limit);
      data = copy(data);
      return q.single ? { data: data[0] || null, error: null } : { data, error: null };
    }
    return api;
  };
  SB.rpc = () => Promise.resolve({ data: null, error: null });
  window.alert = (m) => T.alerts.push(String(m));
  window.confirm = () => true;
  CFG.openContentPrintPopup = (o) => { T.printed = o; return true; };
  window.confirmPrintReminder = () => true;
  const render = PKGPLAN.kit.renderPdf;
  PKGPLAN.kit.renderPdf = (html, paper) => render(html, paper).then((pdf) => {
    T.pdf = { pages: pdf.internal.getNumberOfPages(), data: pdf.output('datauristring') };
    pdf.save = (name) => { T.pdf.name = name; };
    return pdf;
  });
  T.wait = (ms) => new Promise((r) => setTimeout(r, ms || 160));
  T.$ = (s) => document.querySelector(s);
  T.$$ = (s) => Array.from(document.querySelectorAll(s));
  T.text = (s) => { const el = T.$(s); return el ? el.textContent.replace(/\\s+/g, ' ').trim() : null; };
  // The app ignores a repeat click on the same button within 650 ms.
  T.click = async (s) => {
    const el = T.$(s);
    if (!el) throw new Error('missing ' + s);
    const gap = 700 - (Date.now() - Number(el.getAttribute('data-last-click-ms') || 0));
    if (gap > 0 && !el.hasAttribute('data-no-click-guard')) await T.wait(gap);
    el.click(); await T.wait();
  };
  T.act = (a) => T.click('#quoteApp [data-act="' + a + '"]');
  T.showAll = () => T.click('#quoteApp [data-filter="all"]');
  T.type = (el, v) => {
    if (typeof el === 'string') { const s = el; el = T.$(s); if (!el) throw new Error('missing ' + s); }
    el.focus();
    if (el.isContentEditable) el.innerHTML = v; else el.value = v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    if (el.tagName === 'SELECT' || el.type === 'date' || el.type === 'checkbox') el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  T.key = (el, key) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  T.lines = () => T.$$('#quoteView .q-line:not(.q-line--text)');
  T.f = (i, f) => T.lines()[i].querySelector('[data-f="' + f + '"]');
  T.row = () => T.db.quotations[0];
  return true;
})()`;

async function shot(cdp, name, width, height, opts) {
    opts = opts || {};
    await cdp.call('Emulation.setDeviceMetricsOverride', { width: width, height: height, deviceScaleFactor: 1, mobile: !!opts.mobile });
    await cdp.js('(async () => { window.dispatchEvent(new Event("resize")); if (' + (opts.keepScroll ? 'false' : 'true') + ') window.scrollTo(0, 0); await __q.wait(600); })()');
    var png = await cdp.call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!opts.full });
    fs.writeFileSync(path.join(SHOT_DIR, name), Buffer.from(png.data, 'base64'));
}

async function overflow(cdp) {
    return cdp.js(`(() => {
      const view = __q.$('#quoteView'), box = view.getBoundingClientRect();
      const wide = __q.$$('#quoteView input, #quoteView button, #quoteView .q-line, #quoteView .q-side, #quoteView .q-card')
        .filter((el) => !el.closest('.q-tabs, .q-chips, .doc-rt-toolbar, .q-picker'))
        .filter((el) => { const r = el.getBoundingClientRect(); return r.width && (r.right > box.right + 1 || r.left < box.left - 1); });
      return { page: document.documentElement.scrollWidth - window.innerWidth, wide: wide.slice(0, 4).map((e) => e.className || e.tagName) };
    })()`);
}

async function cdpFlow(cdp) {
    // Let the app's own start-up reads finish, so they cannot overwrite the fakes later.
    await sleep(4000);
    await cdp.js(PAGE_SETUP);
    fs.mkdirSync(SHOT_DIR, { recursive: true });
    await cdp.call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    var r = await cdp.run(`
      setAppLang('en');
      currentUserId = 'smoke-admin'; currentRole = 'admin'; currentName = 'Smoke Admin';
      APP_DOCTORS = T.db.doctors.slice();
      APP_CLINICS = [{ id: 'c1', clinic_code: 'CWB', english_name: 'Joyful Smile Dental Clinic', chinese_name: '悅笑牙科診所', address: '1 Sample Road, Causeway Bay', tel: '2123 4567' }];
      currentClinicId = 'c1';
      document.body.classList.add('app-session-active');
      showDashboard(); await T.wait(300);
      const card = T.text('#card-quotation');
      await T.click('#card-quotation'); await T.wait(400);
      return { card, shown: T.$('#quotationSection').style.display, h1: T.text('#quoteView h1'),
        empty: T.text('#quoteRows'), kpis: T.$$('.q-kpi').length };`);
    pass('dashboard card opens the quotation list', r.shown === 'block' && /Price Quotation/.test(r.card) && r.h1 === 'Price Quotations', r.card);
    pass('empty list invites a new quote, with KPI cards', /No quotations yet/.test(r.empty) && r.kpis === 4);

    r = await cdp.run(`
      await T.act('new');
      await T.act('save');
      const noPatient = T.alerts.pop();
      T.type('[data-f="patient-search"]', 'chan'); await T.wait(600);
      const found = T.text('#quoteFound');
      await T.act('pick-patient'); await T.wait(300);
      const patient = T.text('.q-patient-id');
      T.type('[data-f="doctor_id"]', 'd1'); await T.wait();
      T.type(T.f(0, 'desc'), 'crown');
      const listed = T.$$('#quoteView .q-picker:not([hidden]) .q-opt').length;
      T.key(T.f(0, 'desc'), 'Enter'); await T.wait();
      const picked = { desc: T.f(0, 'desc').value, price: T.f(0, 'price').value, amount: T.f(0, 'amount').value };
      await T.click('#quoteView [data-line] [data-act="tooth"]');
      await T.click('#quoteLayer [data-n="36"]');
      await T.click('#quoteLayer [data-n="37"]');
      await T.act('set-teeth');
      const teeth = { tooth: T.text('#quoteView .q-tooth'), qty: T.f(0, 'qty').value, total: T.text('.q-total strong') };
      return { noPatient, found, patient, listed, picked, teeth };`);
    pass('save without a patient is refused', /patient/i.test(r.noPatient || ''), r.noPatient);
    pass('patient search finds and links the record', /CHAN TAI MAN/.test(r.found) && /陳大文/.test(r.patient) && /P001/.test(r.patient), r.patient);
    pass('typing searches the price list; Enter picks and fills the fee', r.listed >= 1 && r.picked.desc === 'CROWN - PFM' && r.picked.price === '6500' && r.picked.amount === '6500.00', JSON.stringify(r.picked));
    pass('two teeth chosen sets quantity 2', r.teeth.tooth === '36, 37' && r.teeth.qty === '2' && r.teeth.total === 'HK$ 13,000.00', JSON.stringify(r.teeth));

    r = await cdp.run(`
      await T.click('#quoteView [data-act="layout"][data-value="visit"]');
      await T.act('add-item');
      T.type(T.f(1, 'desc'), 'My own <b>post</b> build-up');
      T.type(T.f(1, 'qty'), '2');
      T.type(T.f(1, 'price'), '1000');
      T.type(T.f(1, 'disc'), '10');
      const amount = T.f(1, 'amount').value;
      T.type(T.f(1, 'amount'), '1500');
      const disc = T.f(1, 'disc').value;
      T.type(T.f(1, 'amount'), '1666.66'); 
      const odd = T.text('.q-total strong');
      T.type(T.f(1, 'amount'), '1800');
      const own = T.f(1, 'desc').value;
      await T.act('add-visit');
      const before = T.lines().length;
      const visits = T.$$('.q-visit').length;
      await T.click('.q-visit:nth-of-type(1) ~ .q-visit [data-act="browse"]');
      T.type('#quoteLayer [data-f="browse-search"]', 'root');
      const one = T.$$('#quotePicks .q-pick').length;
      await T.act('pick-item');
      T.type('#quoteLayer [data-f="browse-search"]', 'scal');
      await T.act('pick-item');
      await T.act('qty-more');
      const foot = T.text('#quoteBrowseFoot');
      await T.act('add-picked');
      return { amount, disc, odd, own, visits, one, foot, lines: T.lines().length, total: T.text('.q-total strong') };`);
    pass('discount and amount stay in step both ways', r.amount === '1800.00' && r.disc === '25', r.amount + ' / ' + r.disc);
    pass('an awkward typed amount is kept to the cent', r.odd === 'HK$ 14,666.66', r.odd);
    pass('second visit filled from the price list, several at once', r.visits === 2 && r.one === 1 && /2 selected/.test(r.foot) && /6,000/.test(r.foot) && r.lines === 4, r.foot);
    pass('option total adds both visits', r.total === 'HK$ 20,800.00', r.total);

    r = await cdp.run(`
      // Text row, reorder, delete + undo, package plan, blank line.
      await T.click('.q-visit ~ .q-visit [data-act="add-text"]');
      const editor = T.$('#quoteView .q-line--text .pkg-rich-input');
      T.type(editor, '<b>After the root canal</b><img src=x onerror="window.__xss=1">');
      await T.wait(300);
      window.__xss = 0;
      const first = T.f(0, 'desc').value;
      await T.click('#quoteView [data-line] [data-act="down"]');
      const moved = T.f(1, 'desc').value === first;
      await T.click('#quoteView .q-line:nth-of-type(2) [data-act="up"]');
      await T.click('#quoteView [data-line] [data-act="remove"]');
      const removed = T.lines().length;
      await T.act('undo');
      const restored = T.lines().length === removed + 1 && T.f(0, 'desc').value === first;
      await T.click('.q-visit ~ .q-visit [data-act="plan"]'); await T.wait(300);
      await T.act('use-plan');
      const planRow = { desc: T.f(4, 'desc').value, price: T.f(4, 'price').value, note: T.f(4, 'note').value };
      await T.click('#quoteView .q-visit ~ .q-visit .q-line:last-of-type [data-act="remove"]');
      // Drag the last line of visit 2 into visit 1 and back.
      const dt = new DataTransfer();
      const handle = T.$$('.q-visit ~ .q-visit [data-drag]')[0];
      const target = T.$$('.q-visit')[0].querySelector('.q-line');
      const fire = (el, type) => el.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt, clientY: el.getBoundingClientRect().top + 2 }));
      fire(handle, 'dragstart'); fire(target, 'dragover'); fire(target, 'drop'); await T.wait();
      const dragged = T.$$('.q-visit')[0].querySelectorAll('.q-line').length;
      const dragName = T.f(0, 'desc').value;
      await T.click('.q-visit [data-line] [data-act="down"]');
      await T.click('.q-visit .q-line:nth-of-type(2) [data-act="down"]');
      await T.click('.q-visit .q-line:nth-of-type(3) [data-act="down"]');
      const back = T.$$('.q-visit')[1].querySelector('[data-f="desc"]').value === dragName;
      T.type(T.$$('[data-f="visit-title"]')[0], 'Crowns on 36, 37');
      T.type(T.$('#quoteView [data-q-rich="notes"]'), 'Payable by <b>two</b> instalments');
      T.type('[data-f="internal_note"]', 'ask insurer first');
      return { moved, restored, planRow, dragged, back, total: T.text('.q-total strong'), xss: !!window.__xss };`);
    pass('lines reorder, and delete can be undone', r.moved && r.restored);
    pass('a package plan can be added as one line', r.planRow.desc === 'Joyful Yearly Scaling Plan' && r.planRow.price === '980' && /SCALING/.test(r.planRow.note), JSON.stringify(r.planRow));
    pass('lines can be dragged between visits', r.dragged === 3 && r.back, String(r.dragged));
    pass('totals unchanged after moving things around', r.total === 'HK$ 20,800.00' && !r.xss, r.total);

    r = await cdp.run(`
      await T.act('copy-option');
      T.type('[data-f="option-name"]', 'Bridge');
      await T.click('#quoteView [data-line] [data-act="remove"]');
      T.type(T.f(0, 'desc'), 'BRIDGE (3 UNITS)');
      const auto = T.f(0, 'price').value;
      T.type('#quoteDiscAll', '5');
      await T.act('disc-all');
      const bTotal = T.text('.q-total strong');
      await T.click('#quoteView .q-tab');
      T.type('[data-f="option-name"]', 'Crowns');
      await T.act('recommend');
      await T.act('save'); await T.wait(400);
      const row = T.row();
      return { auto, bTotal, compare: T.$$('.q-compare button').length, row, title: T.text('.q-top h1'), unsaved: !T.$('.q-unsaved').hidden };`);
    pass('a copied option can be changed on its own', r.auto === '16500' && r.compare === 2 && r.bTotal === 'HK$ 37,050.00', r.bTotal);
    var row = r.row || {};
    pass('save writes one numbered quote', /^Q-\d{6}-01$/.test(row.quote_no || '') && r.title === row.quote_no && !r.unsaved, row.quote_no);
    pass('saved row holds patient, dentist, options, visits and total',
        row.patient_id === 'pt1' && row.doctor_id === 'd1' && row.options.length === 2 && row.options[0].visits.length === 2 &&
        row.options[0].recommended === true && row.total === 20800 && row.status === 'draft' && row.created_by === 'Smoke Admin', String(row.total));
    pass('formatted text is cleaned before saving', row.notes && !/onerror|<img/.test(JSON.stringify(row.options)) && /<b>two<\/b>/.test(row.notes));
    pass('no HKID or birth date is stored on the quote', !/A123456|1980-05-04/.test(JSON.stringify(row)));

    r = await cdp.run(`
      await T.act('preview');
      const patientCopy = T.$('#quotePaper').textContent;
      await T.click('#quoteLayer [data-value="insurance"]');
      const insurance = T.$('#quotePaper').textContent;
      await T.click('#quoteLayer [data-value="en"]');
      const english = T.$('#quotePaper').textContent;
      await T.click('#quoteLayer [data-value="both"]');
      await T.click('#quoteLayer [data-value="patient"]');
      return { patientCopy, insurance, english };`);
    pass('patient copy: options, visits, totals, estimate note, no HKID or internal note',
        /QUOTATION/.test(r.patientCopy) && /方案/.test(r.patientCopy) && /20,800\.00/.test(r.patientCopy) && /不.*收費單|not a bill/.test(r.patientCopy) &&
        !/A123456/.test(r.patientCopy) && !/ask insurer/.test(r.patientCopy));
    const tones = await cdp.run(`
      var probe = document.createElement('div');
      document.getElementById('quoteApp').appendChild(probe);
      var tone = function (cls) {
        probe.innerHTML = '<button type="button" class="' + cls + '">x</button>';
        return getComputedStyle(probe.firstChild).color;
      };
      var out = [tone('q-btn q-btn--hero'), tone('q-btn q-btn--primary'), tone('q-btn q-btn--bill'), tone('q-btn q-btn--no')];
      probe.remove();
      return out;`);
    pass('button text colours are not overridden by the form reset',
        tones.join('|') === 'rgb(11, 53, 88)|rgb(255, 255, 255)|rgb(255, 255, 255)|rgb(185, 28, 28)', tones.join(' '));
    pass('the clinic name, address and phone head the document',
        /悅笑牙科診所/.test(r.patientCopy) && /1 Sample Road/.test(r.patientCopy) && /2123 4567/.test(r.patientCopy));
    pass('insurance copy adds birth date, HKID, qualification and chop box',
        /A123456\(7\)/.test(r.insurance) && /1980/.test(r.insurance) && /BDS \(HKU\)/.test(r.insurance) && /Clinic chop/.test(r.insurance));
    pass('English-only copy has no Chinese headings', !/報價單|有效期至/.test(r.english) && /Valid until/.test(r.english));
    await shot(cdp, 'preview.png', 1440, 900);
    await cdp.run(`await T.click('#quoteLayer [data-act="close"]');`);

    r = await cdp.run(`
      await T.act('print'); await T.wait(500);
      const printed = T.printed && T.printed.bodyHtml;
      await T.act('pdf');
      for (let i = 0; i < 150 && !(T.pdf && T.pdf.name); i++) await T.wait(200);
      return { printed: !!printed && /qd-items/.test(printed), status: T.row().status, pdf: T.pdf, alerts: T.alerts.splice(0) };`);
    pass('printing sends the document and marks it Presented', r.printed && r.status === 'presented', r.status);
    pass('PDF downloads with the quote number and name', !!(r.pdf && /^Q-\d{6}-01 - CHAN TAI MAN\.pdf$/.test(r.pdf.name || '')),
        r.pdf ? r.pdf.name + ', ' + r.pdf.pages + ' page(s)' : r.alerts.join());
    if (r.pdf) fs.writeFileSync(path.join(SHOT_DIR, 'quotation.pdf'), Buffer.from(r.pdf.data.split(',')[1], 'base64'));

    // Screenshots of the working editor, with the patient dock in its usual place.
    for (var size of [[1440, 900], [1280, 800], [1024, 768]]) {
        await shot(cdp, 'editor-' + size[0] + '.png', size[0], size[1], { full: true });
        var o = await overflow(cdp);
        pass('editor fits at ' + size[0] + 'px', o.page <= 0 && !o.wide.length, JSON.stringify(o));
    }
    await shot(cdp, 'phone-editor.png', 390, 800, { mobile: true, full: true });
    var phone = await overflow(cdp);
    pass('editor fits on a phone', phone.page <= 0 && !phone.wide.length, JSON.stringify(phone));
    await cdp.call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    await cdp.run(`await T.wait(300); await T.click('.q-visit [data-act="browse"]'); await T.act('pick-item');`);
    await shot(cdp, 'browse.png', 1440, 900);
    await cdp.run(`await T.act('close'); await T.click('#quoteView [data-line] [data-act="tooth"]');`);
    await shot(cdp, 'teeth.png', 1440, 900);
    await cdp.run(`await T.act('close');`);

    r = await cdp.run(`
      T.row().updated_at = '2000-01-01T00:00:00.000Z';
      T.type('[data-f="internal_note"]', 'mine');
      await T.act('save'); await T.wait(300);
      const conflict = T.alerts.pop();
      const kept = T.$('[data-f="internal_note"]').value;
      await T.act('save'); await T.wait(300);
      return { conflict, kept, stored: T.row().internal_note, rows: T.db.quotations.length };`);
    pass('a change from another PC is not overwritten silently', /another computer/.test(r.conflict || '') && r.kept === 'mine' && r.stored === 'mine' && r.rows === 1, r.conflict);

    r = await cdp.run(`
      await T.act('accept');
      const asks = T.text('#quoteLayer h2');
      await T.act('do-accept'); await T.wait(400);
      const locked = { price: T.f(0, 'price').readOnly, add: !!T.$('.q-add'), banner: T.text('.q-banner--ok') };
      await T.act('send'); await T.wait(300);
      const ticked = T.$$('#quoteLayer .q-send-row.is-on').length;
      const all = T.$$('#quoteLayer .q-send-row').length;
      const today = T.text('#quoteLayer .q-today');
      return { asks, status: T.row().status, accepted: T.row().accepted_option === T.row().options[0].id, locked, ticked, all, today };`);
    pass('accepting asks which option and locks the fees', /Which option/.test(r.asks || '') && r.status === 'accepted' && r.accepted && r.locked.price && !r.locked.add && /locked/.test(r.locked.banner || ''));
    pass('send dialog starts with the first visit ticked', r.ticked === 2 && r.all === 4 && r.today === 'HK$ 14,800.00', r.ticked + '/' + r.all + ' ' + r.today);
    await shot(cdp, 'send.png', 1440, 900);

    r = await cdp.run(`
      await T.act('do-send'); await T.wait(1200);
      const pend = T.db.pending_bill_items[0];
      const items = pend && JSON.parse(pend.items);
      const sends = T.row().options[0].visits[0].lines.map((l) => (l.sends || []).length);
      return { pend, items, sends,
        panel: T.$('#billPanel').classList.contains('open'),
        current: pendingLists[pendingIdx] && pendingLists[pendingIdx].id,
        pill: T.text('.q-top .q-pill'),
        billDescs: billItems.map((i) => i.desc), billTotal: billItems.reduce((s, i) => s + billItemAmt(i), 0),
        dentist: g('pendingListDoctor').value,
        quoteBtn: T.text('#billQuoteBtn'), alerts: T.alerts.splice(0) };`);
    pass('one pending list is created for today with teeth, qty, discount and dentist',
        r.pend && r.pend.patient_id === 'pt1' && r.pend.doctor_id === 'd1' && r.pend.subtotal === 14800 && /^Quote Q-\d{6}-01 · Visit 1$/.test(r.pend.label) &&
        r.items.length === 2 && r.items[0].tooth_no === '36, 37' && r.items[0].qty === 2 && r.items[0].treatment_item_id === 't1' && r.items[1].disc === 10,
        r.pend ? r.pend.label + ' ' + r.pend.items : r.alerts.join());
    pass('the bill panel opens on that list with the same total', r.panel && r.current === r.pend.id && r.billDescs.length === 2 && Math.abs(r.billTotal - 14800) < 0.001, String(r.billTotal));
    pass('the dentist carries over to the bill panel', r.dentist === 'd1', JSON.stringify(r.dentist));
    pass('the quote records what was sent', r.sends.join() === '1,1' && r.quoteBtn === '🧾 Quote', r.sends.join());
    pass('sent but not yet billed still reads Accepted', r.pill === 'Accepted', r.pill);
    await shot(cdp, 'bill-panel.png', 1440, 900);

    r = await cdp.run(`
      createBillFromCurrentList(); await T.wait(1500);
      const bill = T.db.bills[0];
      const line = T.row().options[0].visits[0].lines[0];
      closeBillPanel(); await T.wait(600);
      return { bill: bill && bill.id, linked: line.sends[0].bill_id, alerts: T.alerts.splice(0),
        badge: T.text('#quoteView .q-sent'), pill: T.text('.q-top .q-pill') };`);
    pass('creating the bill stamps the quote', !!r.bill && r.linked === r.bill, r.bill ? 'bill ' + r.bill : r.alerts.join());
    pass('the quote shows Billed lines and Partly billed', /Billed 2\/2/.test(r.badge || '') && r.pill === 'Partly billed', r.badge + ' | ' + r.pill);

    r = await cdp.run(`
      await T.act('send'); await T.wait(300);
      const offered = T.$$('#quoteLayer .q-send-row.is-on').length;
      const blocked = T.$$('#quoteLayer .q-send-row.is-off').length;
      await T.act('do-send'); await T.wait(1200);
      const id = pendingLists[pendingIdx].id;
      removeCurrentPendingList(); await T.wait(1200);
      const line = T.row().options[0].visits[1].lines[0];
      closeBillPanel(); await T.wait(500);
      return { offered, blocked, gone: !T.db.pending_bill_items.some((p) => p.id === id), sends: line.sends.length, pill: T.text('.q-top .q-pill') };`);
    pass('billed work cannot be sent twice', r.blocked === 2 && r.offered === 2, r.offered + ' offered, ' + r.blocked + ' blocked');
    pass('removing the pending list makes the work sendable again', r.gone && r.sends === 0 && r.pill === 'Partly billed');

    r = await cdp.run(`
      // A list that expired unpaid, then a voided bill.
      await T.act('send'); await T.wait(300);
      await T.act('do-send'); await T.wait(1200);
      closeBillPanel();
      T.db.pending_bill_items.forEach((p) => { p.expires_on = '2000-01-01'; });
      showDashboard(); await T.click('#card-quotation'); await T.wait(600);
      await T.showAll(); await T.act('open'); await T.wait(600);
      const lapsed = T.text('.q-sent--warn');
      await T.act('send'); await T.wait(300);
      const unticked = T.$$('#quoteLayer .q-send-row:not(.is-off)').length === 2 && !T.$('#quoteLayer .q-send-row.is-on');
      await T.act('close');
      T.db.bills[0].voided_at = new Date().toISOString();
      showDashboard(); await T.click('#card-quotation'); await T.wait(600);
      await T.showAll();
      const listPill = T.text('.q-row .q-pill');
      return { lapsed, unticked, listPill };`);
    pass('an expired list is flagged and left unticked', /no bill found/.test(r.lapsed || '') && r.unticked, r.lapsed);
    pass('a voided bill no longer counts in the list', r.listPill === 'Accepted', r.listPill);

    r = await cdp.run(`
      // A walk-in enquiry that is declined, then filters and search.
      await T.act('new');
      T.type('[data-f="patient_name"]', 'Ms Ho (phone)');
      T.type(T.f(0, 'desc'), 'Veneers x4');
      await T.act('save'); await T.wait(400);
      const second = T.db.quotations[1];
      await T.act('send');
      const needsRecord = T.alerts.pop();
      await T.act('decline');
      await T.click('#quoteLayer [data-act="reason"]');
      await T.act('do-decline'); await T.wait(400);
      const declined = { status: T.db.quotations[1].status, reason: T.db.quotations[1].decline_reason };
      await T.act('back');
      const rows = T.$$('.q-row').length;
      await T.click('#quoteApp [data-filter="declined"]');
      const filtered = T.$$('.q-row').length;
      await T.click('#quoteApp [data-filter="all"]');
      T.type('[data-f="search"]', '陳大文');
      const searched = T.$$('.q-row').length;
      T.type('[data-f="search"]', '');
      return { no: second.quote_no, tbc: second.total, needsRecord, declined, rows, filtered, searched };`);
    pass('phone enquiry saves by name with the fee to be confirmed', /-02$/.test(r.no) && r.tbc === 0, r.no);
    pass('billing it asks for a patient record first', /patient record/.test(r.needsRecord || ''));
    pass('declining keeps the reason', r.declined.status === 'declined' && r.declined.reason === 'Fee too high', r.declined.reason);
    pass('status filter and search work', r.rows === 2 && r.filtered === 1 && r.searched === 1, [r.rows, r.filtered, r.searched].join());
    await shot(cdp, 'list-1440.png', 1440, 900, { full: true });
    await shot(cdp, 'phone-list.png', 390, 800, { mobile: true, full: true });
    var pl = await overflow(cdp);
    pass('list fits on a phone', pl.page <= 0 && !pl.wide.length, JSON.stringify(pl));
    await cdp.call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    r = await cdp.run(`
      // Entry points elsewhere in the app.
      setActivePatientFromPayload({ id: 'pt2', patient_no: 'P002', full_name: 'LEE SIU LING', chinese_name: '李小玲' });
      await T.wait(600);
      showOnly('patientSection'); await T.wait(300);
      const slotBtn = T.$('.active-patient-quote-btn[data-slot="0"]');
      const visible = slotBtn && slotBtn.getBoundingClientRect().width > 0;
      await T.click('.active-patient-quote-btn[data-slot="0"]'); await T.wait(700);
      const fromSlot = { section: T.$('#quotationSection').style.display, patient: T.text('.q-patient-id') };
      await T.act('back'); await T.act('back');
      const returned = T.$('#patientSection').style.display;
      const actions = patViewActionsHtml({ id: 'pt1' });
      await QUOTE.openForPatient(T.db.patients[0]); await T.wait(300);
      const mine = { rows: T.$$('.q-row').length, sub: T.text('.q-hero p') };
      return { visible, fromSlot, returned, actions: /data-act="quote"/.test(actions), mine };`);
    pass('active patient card has a quote button that opens a new quote for them', r.visible && r.fromSlot.section === 'block' && /LEE SIU LING/.test(r.fromSlot.patient || ''), r.fromSlot.patient);
    pass('Back returns to the screen you came from', r.returned === 'block');
    pass('patient directory button lists that patient’s quotes', r.actions && r.mine.rows === 1 && /CHAN TAI MAN/.test(r.mine.sub), r.mine.sub);

    r = await cdp.run(`
      // A new quote is one overall list; stages and visits are a switch away.
      showDashboard(); await T.click('#card-quotation'); await T.wait(600);
      await T.act('new');
      const start = { on: T.text('.q-layoutbar .is-on'), headers: T.$$('.q-visit > header').length, addGroup: !!T.$('.q-addvisit') };
      T.type('[data-f="patient-search"]', 'chan'); await T.wait(600);
      await T.act('pick-patient'); await T.wait(300);
      T.type('[data-f="doctor_id"]', 'd1'); await T.wait();
      T.type(T.f(0, 'desc'), 'SCALING'); T.key(T.f(0, 'desc'), 'Enter'); await T.wait();
      await T.act('browse');
      const addLabel = T.text('#quoteLayer [data-act="add-picked"]');
      T.type('#quoteLayer [data-f="browse-search"]', 'root'); await T.act('pick-item');
      T.type('#quoteLayer [data-f="browse-search"]', 'crown'); await T.act('pick-item');
      await T.act('add-picked');
      const names = () => T.lines().map((l) => l.querySelector('[data-f="desc"]').value.split(' ')[0]).join();
      const flat = names();
      const to = (k) => T.click('#quoteView [data-act="layout"][data-value="' + k + '"]');
      await to('stage');
      await T.act('add-visit');
      await T.click('#quoteView .q-visit .q-line:nth-of-type(3) [data-act="down"]');
      T.type(T.$$('[data-f="visit-title"]')[0], 'Gum care');
      T.type(T.$$('[data-f="visit-title"]')[1], 'Tooth 36, about 1 month later');
      const stages = { heads: T.$$('.q-visit > header strong').map((e) => e.textContent).join(), sizes: T.$$('.q-visit').map((v) => v.querySelectorAll('.q-line').length).join(), total: T.text('.q-total strong') };
      await T.act('preview');
      const stagePaper = T.$('#quotePaper').textContent;
      await T.act('close');
      return { start, addLabel, flat, stages, stagePaper };`);
    pass('a new quotation starts as one overall list', r.start.on === 'Overall list' && r.start.headers === 0 && !r.start.addGroup, JSON.stringify(r.start));
    pass('the price list adds to the list', r.addLabel === 'Add to quote' && r.flat === 'SCALING,CROWN,ROOT', r.addLabel + ' | ' + r.flat);
    pass('stages get numbered headings, titles and their own lines', r.stages.heads === 'Stage 1,Stage 2' && r.stages.sizes === '2,2' && r.stages.total === 'HK$ 11,900.00', JSON.stringify(r.stages));
    pass('the stage quote prints stages with stage totals', /Stage 1 · Gum care/.test(r.stagePaper) && /Stage 2 · Tooth 36/.test(r.stagePaper) &&
        /Stage total/.test(r.stagePaper) && /本階段小計/.test(r.stagePaper) && !/Visit|就診/.test(r.stagePaper));
    await shot(cdp, 'layout-stage.png', 1440, 900, { full: true });
    await cdp.run(`await T.act('preview'); return 1;`);
    await shot(cdp, 'layout-stage-doc.png', 1440, 900);
    await cdp.run(`await T.act('close'); return 1;`);

    r = await cdp.run(`
      const names = () => T.lines().map((l) => l.querySelector('[data-f="desc"]').value.split(' ')[0]).join();
      const to = (k) => T.click('#quoteView [data-act="layout"][data-value="' + k + '"]');
      await to('list');
      const merged = { names: names(), headers: T.$$('.q-visit > header').length };
      await T.act('preview');
      const paper = T.$('#quotePaper').textContent;
      const rowsOnPaper = T.$$('#quotePaper .qd-items tbody tr').length;
      await T.act('close');
      // Up across the hidden stage boundary.
      await T.click('#quoteView .q-line:nth-of-type(3) [data-act="up"]');
      const moved = names();
      await to('stage');
      const restored = T.$$('.q-visit').map((v) => Array.from(v.querySelectorAll('[data-f="desc"]')).map((i) => i.value.split(' ')[0]).join()).join('|');
      await to('list');
      const dt = new DataTransfer();
      const handle = T.$$('#quoteView [data-drag]')[2];
      const target = T.$('#quoteView .q-line');
      const fire = (el, type) => el.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt, clientY: el.getBoundingClientRect().top + 2 }));
      fire(handle, 'dragstart'); fire(target, 'dragover'); fire(target, 'drop'); await T.wait();
      const dragged = names();
      await T.act('add-item');
      T.type(T.f(3, 'desc'), 'Night-guard'); T.type(T.f(3, 'price'), '1200');
      const appended = names();
      await T.act('save'); await T.wait(400);
      const row = T.db.quotations.find((x) => x.quote_no === T.text('.q-top h1'));
      await T.act('send'); await T.wait(400);
      const send = { ticked: T.$$('#quoteLayer .q-send-row.is-on').length, heads: T.$$('#quoteLayer .q-send-list h3').length,
        label: T.$('#quoteLayer [data-f="send-label"]').value, disabled: T.$('#quoteLayer [data-act="do-send"]').disabled };
      await T.act('send-all');
      send.all = T.$$('#quoteLayer .q-send-row.is-on').length;
      send.today = T.text('#quoteLayer .q-today');
      await T.act('send-all');
      send.none = T.$$('#quoteLayer .q-send-row.is-on').length;
      await T.act('close');
      await T.act('back'); await T.showAll(); await T.act('open'); await T.wait(500);
      const reopened = { on: T.text('.q-layoutbar .is-on'), names: names() };
      const legacy = QUOTE._test.normalizeOptions([{ id: 'x', visits: [{ id: 'v', lines: [] }] }])[0].layout;
      return { merged, paper, rowsOnPaper, moved, restored, dragged, appended, layout: row && row.options[0].layout, groups: row && row.options[0].visits.length, send, reopened, legacy, quoteNo: row && row.quote_no };`);
    pass('the overall list merges the stages into one', r.merged.names === 'SCALING,CROWN,ROOT' && r.merged.headers === 0, JSON.stringify(r.merged));
    pass('the overall list prints without headings or subtotals', !/Stage|Visit|階段|就診|Gum care/.test(r.paper) && r.rowsOnPaper === 3, String(r.rowsOnPaper));
    pass('moving a line in the list keeps the stage sizes', r.moved === 'SCALING,ROOT,CROWN' && r.restored === 'SCALING,ROOT|CROWN', r.moved + ' -> ' + r.restored);
    pass('dragging works across hidden stages, and new lines go last', r.dragged === 'CROWN,SCALING,ROOT' && r.appended === 'CROWN,SCALING,ROOT,Night-guard', r.dragged + ' | ' + r.appended);
    pass('the layout is saved and the grouping kept', r.layout === 'list' && r.groups === 2, r.layout + ', ' + r.groups);
    pass('billing from a list ticks nothing until asked', r.send.ticked === 0 && r.send.disabled && r.send.heads === 0 && r.send.label === 'Quote ' + r.quoteNo, JSON.stringify(r.send));
    pass('Tick all and Clear all work', r.send.all === 4 && r.send.today === 'HK$ 13,100.00' && r.send.none === 0, r.send.all + ' ' + r.send.today);
    pass('the saved quote reopens as a list', r.reopened.on === 'Overall list' && r.reopened.names === 'CROWN,SCALING,ROOT,Night-guard', JSON.stringify(r.reopened));
    pass('quotes saved before this keep the visit layout', r.legacy === 'visit', r.legacy);
    await shot(cdp, 'layout-list.png', 1440, 900, { full: true });
    await shot(cdp, 'layout-list-phone.png', 390, 800, { mobile: true, full: true });
    await cdp.run(`await T.act('preview'); return 1;`);
    await shot(cdp, 'layout-list-doc.png', 1440, 900);
    await cdp.run(`await T.act('close'); return 1;`);
    var lp = await overflow(cdp);
    pass('the list layout fits on a phone', lp.page <= 0 && !lp.wide.length, JSON.stringify(lp));
    await cdp.call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    r = await cdp.run(`
      // Many records share a name (or contain it); the exact ones must still be offered first.
      const kept = T.db.patients.slice();
      for (let i = 0; i < 40; i++) T.db.patients.push({ id: 'w' + i, patient_no: 'W' + i, full_name: 'WONG PUI CHING', chinese_name: '' });
      T.db.patients.push({ id: 'ng', patient_no: '001003', full_name: 'ng pui ching', chinese_name: '吳培精', dob: '1984-05-15' });
      T.db.patients.push({ id: 'ng2', patient_no: 'XX001003', full_name: 'SOMEONE ELSE', chinese_name: '' });
      showDashboard(); await T.click('#card-quotation'); await T.wait(600);
      await T.act('new');
      const ask = async (text) => { T.type('[data-f="patient-search"]', text); await T.wait(700); return T.$$('.q-found-row'); };
      let rows = await ask('ng pui ching');
      const byName = { first: rows[0] && rows[0].textContent, n: rows.length, ids: new Set(rows.map((e) => e.dataset.id)).size };
      rows = await ask('001003');
      const byNo = rows.map((e) => e.dataset.id).join();
      T.db.patients.splice(0, T.db.patients.length, ...kept);
      await T.act('back');
      return { byName, byNo };`);
    pass('an exact name is listed first even among many look-alikes', /ng pui ching/.test(r.byName.first || '') && /001003 · 15 May 1984/.test(r.byName.first) && r.byName.n === r.byName.ids, JSON.stringify(r.byName));
    pass('an exact patient number comes before longer ones', r.byNo === 'ng,ng2', r.byNo);

    r = await cdp.run(`
      // Once something has gone to the bill, only that stays fixed.
      T.keptQuotes = T.db.quotations.splice(0);
      T.keptPending = T.db.pending_bill_items.splice(0);
      showDashboard(); await T.click('#card-quotation'); await T.wait(600);
      await T.act('new');
      T.type('[data-f="patient-search"]', 'chan'); await T.wait(600);
      await T.act('pick-patient'); await T.wait(300);
      T.type('[data-f="doctor_id"]', 'd1'); await T.wait();
      T.type(T.f(0, 'desc'), 'SCALING AND POLISHING - 洗牙'); await T.wait();
      await T.act('add-item');
      T.type(T.f(1, 'desc'), 'CROWN - PFM'); await T.wait();
      await T.act('save'); await T.wait(400);
      await T.act('accept'); await T.wait(500);
      const state = () => ({ first: T.f(0, 'price').readOnly, second: T.f(1, 'price').readOnly, add: !!T.$('.q-add'),
        banner: T.text('.q-banner--ok'), reopen: T.text('.q-side [data-act="reopen"]'), accept: !!T.$('[data-act="accept"]'),
        del: !!T.$('.q-side [data-act="delete"]'), crosses: T.$$('#quoteView .q-line [data-act="remove"]').length });
      const before = state();
      await T.act('send'); await T.wait(400);
      await T.click('#quoteLayer [data-act="send-toggle"]');
      await T.act('do-send'); await T.wait(1200);
      closeBillPanel(); await T.wait(600);
      const sent = state();
      T.type(T.f(1, 'price'), '7000');
      await T.act('add-item');
      T.type(T.f(2, 'desc'), 'Night-guard'); T.type(T.f(2, 'price'), '1200');
      await T.act('save'); await T.wait(500);
      const row = T.db.quotations[0];
      const stored = { status: row.status, total: row.total, prices: row.options[0].visits[0].lines.map((l) => l.price).join(), started: row.options[0].started, alerts: T.alerts.splice(0).join() };
      // The bill panel removes the list: the line frees up and the quote stays editable.
      const pend = T.db.pending_bill_items.splice(0)[0];
      await QUOTE.onPendingRemoved(pend.id, 'pt1'); await T.wait(700);
      const removed = state();
      return { before, sent, stored, removed };`);
    pass('accepted with nothing billed yet is still locked', r.before.first && r.before.second && !r.before.add && r.before.reopen === '↺ Reopen to edit', JSON.stringify(r.before));
    pass('after Send to Bill only the sent line is locked', r.sent.first && !r.sent.second && r.sent.add && r.sent.crosses === 1 && !r.sent.accept && !r.sent.del &&
        /still change the others/.test(r.sent.banner || '') && r.sent.reopen === '↺ Undo accepted', JSON.stringify(r.sent));
    pass('the other lines can be changed and added without reopening', r.stored.status === 'accepted' && r.stored.prices === '600,7000,1200' && r.stored.total === 8800 && r.stored.started === true && !r.stored.alerts, JSON.stringify(r.stored));
    pass('removing the pending list unlocks that line and keeps the quote editable', !r.removed.first && !r.removed.second && r.removed.add && r.removed.crosses === 3 && r.removed.del, JSON.stringify(r.removed));

    r = await cdp.run(`
      // The shared list names nobody until asked.
      const second = JSON.parse(JSON.stringify(T.db.quotations[0]));
      Object.assign(second, { id: 'sent-one', quote_no: 'Q-000000-02', patient_id: 'pt2', patient_name: 'LEE SIU LING', patient_chinese_name: '李小玲', patient_no: 'P002', status: 'draft', accepted_option: null });
      second.options[0].visits[0].lines[0].sends = [{ pending_id: 'gone', bill_id: 'b', date: '2026-12-25', qty: 1 }];
      T.db.quotations.push(second);
      const open = async () => { showDashboard(); await T.click('#card-quotation'); await T.wait(600); };
      await open();
      const rows = () => T.$$('#quoteRows .q-row').length;
      const hidden = { rows: rows(), panel: !!T.$('.q-hidden-names'), named: /CHAN|LEE|陳|李/.test(T.$('#quoteView').textContent), tiles: T.$$('button.q-kpi').length };
      T.type('[data-f="search"]', 'c'); const one = rows();
      T.type('[data-f="search"]', 'chan'); const typed = rows();
      T.type('[data-f="search"]', '');
      await T.click('#quoteView button.q-kpi[data-filter="todo"]'); const tile = rows();
      await T.click('#quoteView button.q-kpi[data-filter="todo"]'); const again = rows();
      await T.showAll();
      const bins = T.$$('[data-act="delete-row"]').map((b) => b.getAttribute('data-id'));
      const spacers = T.$$('.q-row-del--off').length;
      // Changed on another PC since the list was loaded: nothing is removed.
      const mine = T.db.quotations.find((q) => q.id !== 'sent-one');
      mine.updated_at = '2001-01-01T00:00:00.000Z';
      await T.click('[data-act="delete-row"]'); await T.wait(800);
      const stale = { alert: T.alerts.pop(), left: T.db.quotations.length };
      currentRole = 'nurse'; await open(); await T.showAll();
      const nurse = { rows: rows(), bins: T.$$('[data-act="delete-row"]').length };
      currentRole = 'receptionist'; await open(); await T.showAll();
      const reception = { rows: rows(), bins: T.$$('[data-act="delete-row"]').length };
      currentRole = 'doctor'; await open(); await T.showAll();
      const doctor = T.$$('[data-act="delete-row"]').map((b) => b.getAttribute('data-id'));
      currentRole = 'admin'; await open(); await T.showAll();
      return { hidden, one, typed, tile, again, bins, spacers, mineId: mine.id, stale, nurse, reception, doctor };`);
    pass('the list opens with no patient names', r.hidden.rows === 0 && r.hidden.panel && !r.hidden.named && r.hidden.tiles === 3, JSON.stringify(r.hidden));
    pass('a search of two letters or more, or a tapped count, shows them', r.one === 0 && r.typed === 1 && r.tile === 1 && r.again === 0, [r.one, r.typed, r.tile, r.again].join());
    pass('admin gets a bin only on a quote with nothing sent', r.bins.join() === r.mineId && r.spacers === 1, r.bins.join() + ' / ' + r.spacers);
    pass('a row changed on another PC is not deleted', /another computer/.test(r.stale.alert || '') && r.stale.left === 2, r.stale.alert);
    pass('a doctor login gets the same bin as admin', r.doctor.join() === r.mineId, r.doctor.join());
    pass('nurse and reception get no bin', r.nurse.rows === 2 && r.nurse.bins === 0 && r.reception.rows === 2 && r.reception.bins === 0, JSON.stringify([r.nurse, r.reception]));
    await shot(cdp, 'list-bins.png', 1440, 900, { full: true });
    r = await cdp.run(`
      await T.click('[data-act="delete-row"]'); await T.wait(800);
      return { left: T.db.quotations.map((q) => q.id).join(), rows: T.$$('#quoteRows .q-row').length, alerts: T.alerts.splice(0).join() };`);
    pass('the bin deletes that quote', r.left === 'sent-one' && r.rows === 1 && !r.alerts, JSON.stringify(r));

    r = await cdp.run(`
      // The Consultation tab shows the patient on screen and nobody else.
      initConsultation(); await T.wait(600);
      conPatientId = null; conPatientData = null;
      switchConTab('quotes'); await T.wait(300);
      const none = { text: T.text('#conQuoteTab'), oldButton: !!T.$('#conQuoteBtn'), tab: T.text('.con-tab[data-tab="quotes"]') };
      selectConPatient(T.db.patients[1]); await T.wait(900);
      const lee = { rows: T.$$('#conQuoteTab .q-row').length, text: T.text('#conQuoteTab') };
      await T.click('#conQuoteTab [data-act="open"]'); await T.wait(700);
      const opened = { section: T.$('#quotationSection').style.display, title: T.text('.q-top h1') };
      await T.act('back'); await T.wait(500);
      const back = { section: T.$('#consultationSection').style.display, on: T.$('.con-tab.active').getAttribute('data-tab'), rows: T.$$('#conQuoteTab .q-row').length };
      selectConPatient(T.db.patients[0]); await T.wait(900);
      const chan = { rows: T.$$('#conQuoteTab .q-row').length, empty: T.text('#conQuoteTab .q-empty') };
      return { none, lee, opened, back, chan };`);
    pass('consultation has a Quotations tab in place of the button', r.none.tab === '\u{1F9FE} Quotations' && !r.none.oldButton && /Select a patient/.test(r.none.text || ''), JSON.stringify(r.none));
    pass('the tab lists only that patient', r.lee.rows === 1 && /LEE SIU LING/.test(r.lee.text) && !/CHAN/.test(r.lee.text), r.lee.text);
    pass('opening from the tab uses the full editor, and Back returns to the tab', r.opened.section === 'block' && r.opened.title === 'Q-000000-02' && r.back.section !== 'none' && r.back.on === 'quotes' && r.back.rows === 1, JSON.stringify([r.opened, r.back]));
    pass('changing patient changes the tab', r.chan.rows === 0 && /No quotations for this patient/.test(r.chan.empty || ''), JSON.stringify(r.chan));
    await shot(cdp, 'con-tab-empty.png', 1440, 900);
    r = await cdp.run(`
      await T.click('#conQuoteTab [data-act="tab-new"]'); await T.wait(700);
      const fresh = { patient: T.text('.q-patient-id'), title: T.text('.q-top h1') };
      T.type('[data-f="doctor_id"]', 'd1'); await T.wait();
      T.type(T.f(0, 'desc'), 'CROWN - PFM'); await T.wait();
      await T.act('save'); await T.wait(400);
      await T.act('back'); await T.wait(700);
      return { fresh, on: T.$('.con-tab.active').getAttribute('data-tab'), section: T.$('#consultationSection').style.display, rows: T.$$('#conQuoteTab .q-row').length };`);
    pass('New quotation from the tab is for that patient and lists on return', /CHAN TAI MAN/.test(r.fresh.patient || '') && r.fresh.title === 'New quotation' && r.on === 'quotes' && r.section !== 'none' && r.rows === 1, JSON.stringify(r));
    await shot(cdp, 'con-tab.png', 1440, 900);
    await shot(cdp, 'con-tab-phone.png', 390, 800, { mobile: true });
    await cdp.call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    r = await cdp.run(`
      await T.click('#conQuoteTab [data-act="delete-row"]'); await T.wait(800);
      return { rows: T.$$('#conQuoteTab .q-row').length, stored: T.db.quotations.filter((q) => q.patient_id === 'pt1').length, empty: T.text('#conQuoteTab .q-empty') };`);
    pass('the bin on the tab removes the row at once', r.rows === 0 && r.stored === 0 && /No quotations for this patient/.test(r.empty || ''), JSON.stringify(r));
    await cdp.run(`
      T.db.quotations.splice(0, T.db.quotations.length, ...T.keptQuotes);
      T.db.pending_bill_items.splice(0, T.db.pending_bill_items.length, ...T.keptPending);
      T.alerts.splice(0); showDashboard(); return 1;`);

    r = await cdp.run(`
      currentUserId = 'other'; currentRole = 'nurse';
      showDashboard(); await T.click('#card-quotation'); await T.wait(600);
      await T.showAll(); await T.click('.q-row'); await T.wait(500);
      const canDelete = !!T.$('[data-act="delete"]');
      await T.act('back');
      T.missing = true;
      await QUOTE.open(); await T.wait(500);
      const banner = T.text('.q-banner--setup');
      await T.act('new');
      T.type('[data-f="patient_name"]', 'Test');
      T.type(T.f(0, 'desc'), 'CROWN - PFM');
      await T.act('save');
      const refused = T.alerts.pop();
      await T.act('preview');
      const paper = !!T.$('#quotePaper .qd-items');
      await T.act('close');
      for (const lang of ['zh-Hant', 'zh-CN']) { setAppLang(lang); await T.wait(300); }
      const zh = T.text('.q-side');
      setAppLang('en');
      return { canDelete, banner, refused, paper, zh };`);
    pass('a nurse cannot delete from inside a quote', r.canDelete === false);
    pass('before the SQL is run: clear banner, saving refused, preview still works', /quotations\.sql/.test(r.banner || '') && /quotations\.sql/.test(r.refused || '') && r.paper);
    pass('screen follows the app language', /[\u4e00-\u9fff]/.test(r.zh || '') && !/quote\./.test(r.zh));

    var money = await cdp.js(`(() => {
      let bad = 0;
      for (let i = 1; i < 4000; i++) {
        const l = { qty: 1 + (i % 4), price: (i * 37 % 100000) / 100 + 0.05, disc: (i * 13 % 101) };
        if (Math.abs(QUOTE._test.netCents(l) / 100 - billItemAmt(l)) > 0.0001) bad++;
      }
      return bad;
    })()`);
    pass('quote arithmetic matches the bill panel on 4000 cases', money === 0, String(money));
}

(async function () {
    console.log('=== syntax ===');
    ['app-quote.js', 'app-package-plan.js', 'app.js', 'app-appt.js', 'app-consultation.js', 'app-patient-views.js', 'app-audit.js', 'app-config.js', 'app-i18n-extra.js'].forEach(function (f) {
        var r = child_process.spawnSync(process.execPath, ['--check', path.join(root, f)], { encoding: 'utf8' });
        pass(f, r.status === 0, (r.stderr || '').trim().slice(0, 200));
    });
    var css = read('style-quote.css');
    pass('style-quote.css braces balance', (css.match(/{/g) || []).length === (css.match(/}/g) || []).length);

    console.log('\n=== smoke: helpers ===');
    var box = { appTr: function (k) { return k; }, document: { addEventListener: function () {} } };
    vm.createContext(box);
    vm.runInContext(read('app-quote.js'), box);
    var H = box.QUOTE._test;
    pass('quote numbers count up per day', H.nextQuoteNo([], '2026-12-25') === 'Q-261225-01' &&
        H.nextQuoteNo(['Q-261225-01', 'Q-261225-09', 'Q-261224-30'], '2026-12-25') === 'Q-261225-10');
    pass('validity date crosses the month and year', H.addDays('2026-12-25', 30) === '2027-01-24');
    pass('blank fee means to be confirmed', H.parsePrice('') === null && H.parsePrice('0') === 0 && H.parsePrice('1,200.5') === 1200.5 && H.parseDisc('150') === 100);
    var opts = H.normalizeOptions([{ visits: [{ lines: [{ desc: 'a', qty: 3, price: 0.1 }, { desc: 'b' }, { type: 'text', text: 'x' }] }] }]);
    var t = H.optionTotals(opts[0]);
    pass('totals skip unpriced and text rows', t.total === 0.3 && t.tbc === 1 && t.count === 2, JSON.stringify(t));
    var sent = H.normalizeOptions([{ visits: [{ lines: [{ desc: 'a', qty: 3, price: 10, sends: [{ pending_id: 'x', qty: 1 }] }] }] }])[0].visits[0].lines[0];
    pass('remaining quantity ignores lapsed and voided sends', H.remainingQty(sent, {}) === 2 &&
        H.remainingQty(sent, { x: { state: 'lapsed' } }) === 3 && H.remainingQty(sent, { x: { state: 'void' } }) === 3);
    pass('status: expired is worked out, accepted follows billing',
        H.displayStatus({ status: 'presented', valid_until: '2026-01-01' }, {}, '2026-02-01') === 'expired' &&
        H.displayStatus({ status: 'draft', valid_until: '2026-03-01' }, {}, '2026-02-01') === 'draft' &&
        H.displayStatus({ status: 'accepted', options: opts, accepted_option: opts[0].id }, {}, '2026-02-01') === 'accepted');
    pass('PDF name is safe for Windows', H.pdfFileName({ quote_no: 'Q-1', patient_name: 'A/B: C*' }) === 'Q-1 - A B C.pdf');

    console.log('\n=== spot: wiring ===');
    var html = read('index.html');
    var appJs = read('app.js');
    var appt = read('app-appt.js');
    var i18n = read('app-i18n-extra.js');
    var build = (html.match(/var BUILD = '([^']+)'/) || [])[1];
    pass('card, section, stylesheet and script are in index.html', html.indexOf('id="card-quotation"') >= 0 && html.indexOf('id="quotationSection"') >= 0 &&
        html.indexOf("'style-quote.css'") >= 0 && html.indexOf("'app-quote.js?v=") > html.indexOf("'app-package-plan.js?v="), 'BUILD ' + build);
    pass('screen is registered and restorable', /'quotationSection',\s*'sectionConfig'/.test(appJs) && /case 'quotationSection':/.test(appJs));
    pass('bill panel reports billed, paid-in-full and removed lists',
        (appt.match(/QUOTE\.onPendingBilled/g) || []).length === 2 && /QUOTE\.onPendingRemoved/.test(appt));
    var used = (read('app-quote.js') + html).match(/'quote\.[A-Za-z.]+'|"quote\.[A-Za-z.]+"/g) || [];
    var missing = used.map(function (k) { return k.slice(1, -1); }).filter(function (k) { return !/\.$/.test(k) && i18n.indexOf("'" + k + "'") < 0; });
    pass('every quote.* label is translated', missing.length === 0, missing.join());
    var sql = read('quotations.sql');
    var sent_cols = (read('app-quote.js').match(/function payloadFrom[\s\S]*?\n    }/)[0].match(/^\s{12}([a-z_]+):/gm) || []).map(function (s) { return s.trim().slice(0, -1); });
    var noCol = sent_cols.filter(function (c) { return !new RegExp('^\\s+' + c + '\\s', 'm').test(sql); });
    pass('quotations.sql has every column the screen writes', sent_cols.length > 20 && !noCol.length, sent_cols.length + ' columns ' + noCol.join());

    var server = null, proc = null, ws = null;
    try {
        console.log('\n=== API (read-only) ===');
        var block = appJs.match(/supabase\.createClient\(([\s\S]*?)\);/)[1];
        var parts = (block.match(/'([^']*)'/g) || []).map(function (s) { return s.slice(1, -1); });
        var head = { apikey: parts.slice(1).join(''), Authorization: 'Bearer ' + parts.slice(1).join('') };
        var res = await fetch(parts[0] + '/rest/v1/quotations?select=id&limit=1', { headers: head });
        var body = await res.text();
        if (res.status === 200) pass('quotations table is readable', true, 'HTTP 200');
        else if (/PGRST205|42P01/.test(body)) notes.push('PENDING: run quotations.sql in the Supabase SQL Editor');
        else pass('quotations probe', false, 'HTTP ' + res.status + ' ' + body.slice(0, 160));

        console.log('\n=== CDP Runtime.evaluate ===');
        server = await startStaticServer(PAGE_PORT);
        var profile = path.join(os.tmpdir(), 'cs-quote-cdp');
        try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) { /* ignore */ }
        proc = child_process.spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + CDP_PORT, '--user-data-dir=' + profile,
            '--no-first-run', '--no-default-browser-check', '--disable-sync', '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
        var tabs = await waitJson('http://127.0.0.1:' + CDP_PORT + '/json/list', 20000);
        var page = tabs.find(function (x) { return x.type === 'page'; });
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise(function (resolve, reject) { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
        var cdp = new Cdp(ws);
        await cdp.call('Runtime.enable');
        await cdp.call('Page.enable');
        await cdp.call('Page.navigate', { url: 'http://127.0.0.1:' + PAGE_PORT + '/index.html' });
        var ready = false;
        for (var i = 0; i < 100 && !ready; i++) {
            await sleep(250);
            ready = await cdp.js('document.readyState === "complete" && typeof QUOTE !== "undefined" && typeof CFG !== "undefined"');
        }
        pass('page loads with the module', ready);
        await sleep(800);
        try {
            await cdpFlow(cdp);
        } finally {
            pass('no uncaught errors in the page', !cdp.errors.length, cdp.errors.slice(0, 3).join(' || '));
        }
        console.log('screenshots: ' + SHOT_DIR);
    } catch (e) {
        pass('run completed', false, e && e.message ? e.message : String(e));
    } finally {
        try { if (ws) ws.close(); } catch (e) { /* ignore */ }
        try { if (proc) proc.kill(); } catch (e) { /* ignore */ }
        try { if (server) server.close(); } catch (e) { /* ignore */ }
    }

    console.log('\n=== result ===');
    notes.forEach(function (n) { console.log(n); });
    if (fails.length) {
        console.log('FAILED ' + fails.length + '  ' + fails.join(' | '));
        process.exit(1);
    }
    console.log('ALL PASS');
})();
