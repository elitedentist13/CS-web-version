/**
 * Dental package plans module.
 * Syntax / smoke (pure helpers) / HTML + wiring spot / HTTP spot / API (read-only) /
 * CDP Runtime.evaluate full flow (desktop + phone width).
 * The CDP flow replaces the plan tables with an in-memory fake, so nothing is
 * written to Supabase. Does not log in.
 *
 * Run: node scripts/package-plan-smoke.js
 */
var fs = require('fs');
var http = require('http');
var path = require('path');
var vm = require('vm');
var child_process = require('child_process');
var os = require('os');

var root = path.resolve(__dirname, '..');

var LIVE_PORT = 5500;
var PAGE_PORT = 8829;
var CDP_PORT = 9393;
var CHROME = process.env.CHROME_PATH ||
    (fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
        ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
        : 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe');
var SHOT_DIR = path.join(os.tmpdir(), 'cs-package-plan-shots');

var fails = [];
var notes = [];

function pass(name, ok, detail) {
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  —  ' + detail : ''));
    if (!ok) fails.push(name + (detail ? ': ' + detail : ''));
}
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

function nodeCheck(rel) {
    var r = child_process.spawnSync(process.execPath, ['--check', path.join(root, rel)], { encoding: 'utf8' });
    return { ok: r.status === 0, detail: (r.stderr || '').trim().slice(0, 200) };
}

function httpGet(port, reqPath) {
    return new Promise(function (resolve, reject) {
        var req = http.get({ host: '127.0.0.1', port: port, path: reqPath, timeout: 8000 }, function (r) {
            var d = '';
            r.setEncoding('utf8');
            r.on('data', function (c) { d += c; });
            r.on('end', function () { resolve({ status: r.statusCode, body: d }); });
        });
        req.on('error', reject);
        req.on('timeout', function () { req.destroy(); reject(new Error('timeout')); });
    });
}

function readSbConfig(appJs) {
    var block = appJs.match(/supabase\.createClient\(([\s\S]*?)\);/);
    if (!block) throw new Error('supabase.createClient not found');
    var parts = [];
    var re = /'([^']*)'/g;
    var m;
    while ((m = re.exec(block[1]))) parts.push(m[1]);
    return { url: parts[0], key: parts.slice(1).join('') };
}

function startStaticServer(port) {
    var types = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.json': 'application/json'
    };
    var server = http.createServer(function (req, res) {
        var urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
        if (urlPath === '/') urlPath = '/index.html';
        var file = path.normalize(path.join(root, urlPath));
        if (!file.startsWith(root)) { res.writeHead(403); res.end('forbidden'); return; }
        fs.readFile(file, function (err, data) {
            if (err) { res.writeHead(404); res.end('not found'); return; }
            res.writeHead(200, {
                'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
                'Cache-Control': 'no-store'
            });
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
    var last = null;
    while (Date.now() < deadline) {
        try { return await (await fetch(url)).json(); }
        catch (e) { last = e; await sleep(250); }
    }
    throw new Error('timeout ' + url + ' last=' + (last && last.message));
}

function Cdp(ws) {
    this.ws = ws;
    this.n = 0;
    this.pending = {};
    var self = this;
    ws.addEventListener('message', function (ev) {
        var data = JSON.parse(ev.data);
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
        var t = setTimeout(function () {
            delete self.pending[id];
            reject(new Error('CDP timeout ' + method));
        }, 45000);
        self.pending[id] = {
            resolve: function (v) { clearTimeout(t); resolve(v); },
            reject: function (e) { clearTimeout(t); reject(e); }
        };
        self.ws.send(JSON.stringify({ id: id, method: method, params: params || {} }));
    });
};
Cdp.prototype.js = async function (expression) {
    var r = await this.call('Runtime.evaluate', {
        expression: expression, returnByValue: true, awaitPromise: true
    });
    if (r.exceptionDetails) {
        var ex = r.exceptionDetails.exception || {};
        throw new Error(ex.description || JSON.stringify(r.exceptionDetails));
    }
    return (r.result || {}).value;
};

// Runs in the page: fake tables + DOM helpers.
var PAGE_SETUP = `(() => {
  const db = { dental_package_plans: [], treatment_items: [
    { id: 't1', item_name: 'BITE PLANE', unit_price: 3000, is_active: true },
    { id: 't2', item_name: 'CONSULTATION - 診症費', unit_price: 200, is_active: true },
    { id: 't3', item_name: 'BLEACHING', unit_price: 0, is_active: true }
  ] };
  const T = window.__pp = { db, alerts: [], printed: null, seq: 0, writes: 0 };
  const real = SB.from.bind(SB);
  SB.from = (table) => {
    if (!db[table]) return real(table);
    const q = { op: 'select', filters: [], payload: null };
    const api = {
      select(cols) { q.cols = cols; return api; }, order() { return api; },
      eq(k, v) { q.filters.push([k, v]); return api; },
      insert(rows) { q.op = 'insert'; q.payload = rows; return api; },
      update(p) { q.op = 'update'; q.payload = p; return api; },
      then(ok, bad) {
        const rows = db[table];
        const match = (r) => q.filters.every(([k, v]) => r[k] === v);
        const clash = (code, id) => rows.some((r) => r.id !== id && r.is_active !== false && r.plan_code === code);
        let res;
        if (q.op === 'insert') {
          T.writes++;
          const add = q.payload.map((p) => Object.assign({ id: 'p' + (++T.seq), is_active: true }, JSON.parse(JSON.stringify(p))));
          if (add.some((a) => clash(a.plan_code, a.id))) res = { error: { code: '23505', message: 'duplicate key' }, data: null };
          else { rows.push(...add); res = { error: null, data: add }; }
        } else if (q.op === 'update') {
          T.writes++;
          const hit = rows.filter(match);
          hit.forEach((r) => Object.assign(r, JSON.parse(JSON.stringify(q.payload))));
          res = { error: null, data: hit };
        } else if (T.noHeading && q.cols === 'heading') res = { error: { code: '42703', message: 'column does not exist' }, data: null };
        else res = { error: null, data: JSON.parse(JSON.stringify(rows.filter(match))) };
        return Promise.resolve(res).then(ok, bad);
      }
    };
    return api;
  };
  window.alert = (m) => T.alerts.push(String(m));
  window.confirm = () => true;
  CFG.openContentPrintPopup = (o) => { T.printed = o; return true; };
  window.confirmPrintReminder = () => true;
  T.wait = (ms) => new Promise((r) => setTimeout(r, ms || 150));
  T.$ = (s) => document.querySelector(s);
  T.$$ = (s) => Array.from(document.querySelectorAll(s));
  // The app ignores a repeat click on the same button within 650 ms.
  T.click = async (s) => {
    const el = T.$(s);
    if (!el) throw new Error('missing ' + s);
    const gap = 700 - (Date.now() - Number(el.getAttribute('data-last-click-ms') || 0));
    if (gap > 0) await T.wait(gap);
    el.click(); await T.wait();
  };
  T.type = (el, v) => { if (el.isContentEditable) el.innerText = v; else el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
  T.line = (i, f) => T.$$('#pkgEditor .pkg-line')[i].querySelector('[data-line-field="' + f + '"]');
  T.field = (f) => T.$('#pkgPlanApp [data-field="' + f + '"]');
  T.items = () => T.$$('.pkg-item').map((b) => b.textContent);
  return true;
})()`;

async function cdpFlow(cdp) {
    await cdp.js(PAGE_SETUP);

    var r = await cdp.js(`(async () => {
      const T = __pp;
      setAppLang('en');
      currentUserId = 'smoke-admin'; currentRole = 'admin';
      document.body.classList.add('app-session-active');
      showDashboard(); await T.wait(300);
      const card = T.$('#card-package-plans');
      const cardText = card && card.textContent.trim();
      card.click(); await T.wait(400);
      return { cardText, section: T.$('#packagePlanSection').style.display, title: T.$('#packagePlanSection h1').textContent,
        empty: T.$('#pkgEditor').textContent, hasNew: !!T.$('[data-act="new"]') };
    })()`);
    pass('dashboard card opens the module', r.section === 'block' && /Package Plans/.test(r.cardText), JSON.stringify(r.cardText));
    pass('empty state offers New plan', r.hasNew && /New plan/.test(r.empty) && r.title === 'Dental Package Plans');

    r = await cdp.js(`(async () => {
      const T = __pp;
      await T.click('[data-act="new"]');
      const code = T.field('plan_code').value;
      await T.click('[data-act="save"]');
      const noLines = T.alerts.pop();
      T.type(T.field('name'), 'Starter');
      T.type(T.line(0, 'desc'), 'BITE PLANE');
      const autoPrice = T.line(0, 'unit_price').value;
      T.type(T.line(0, 'qty'), '2');
      await T.click('[data-act="add-line"]');
      T.type(T.line(1, 'desc'), 'My own <b>follow-up</b> visit');
      T.type(T.line(1, 'note'), '3 months later');
      T.type(T.line(1, 'unit_price'), '500');
      const total = T.$('#pkgListTotal').textContent;
      T.type(T.field('package_price'), '5800');
      T.type(T.field('notes'), 'Valid 3 months\\n分期付款');
      const dirty = !T.$('#pkgDirtyFlag').hidden;
      await T.click('[data-act="save"]');
      const row = T.db.dental_package_plans[0];
      return { code, noLines, autoPrice, total, dirty, row, items: T.items(),
        clean: T.$('#pkgDirtyFlag').hidden, inert: T.$('#pkgPlanApp').inert };
    })()`);
    pass('first plan is A', r.code === 'A', r.code);
    pass('empty plan is refused', /at least one/.test(r.noLines || ''), r.noLines);
    pass('price list pick fills the price', r.autoPrice === '3000', r.autoPrice);
    pass('list total is qty x price', /6500\.00/.test(r.total), r.total);
    pass('typing marks unsaved', r.dirty === true);
    pass('save writes Plan A with lines, price, notes',
        r.row && r.row.plan_code === 'A' && r.row.name === 'Starter' && r.row.lines.length === 2 &&
        r.row.lines[0].item_id === 't1' && r.row.lines[0].qty === 2 && r.row.package_price === 5800 &&
        /分期/.test(r.row.notes) && r.row.created_by === 'smoke-admin');
    pass('after save: clean, unlocked, listed', r.clean && r.inert === false && /Plan A.*Starter/.test(r.items[0]), r.items.join(' | '));

    r = await cdp.js(`(async () => {
      const T = __pp;
      T.type(T.field('name'), 'Starter plus');
      await T.click('[data-act="save"]');
      const edited = T.db.dental_package_plans[0].name;
      await T.click('[data-act="duplicate"]');
      const dupCode = T.field('plan_code').value;
      await T.click('[data-act="save"]');
      await T.click('[data-act="new"]');
      const third = T.field('plan_code').value;
      T.type(T.field('plan_code'), 'a');
      T.type(T.line(0, 'desc'), 'BLEACHING');
      await T.click('[data-act="save"]');
      const clash = T.alerts.pop();
      T.type(T.field('plan_code'), 'c');
      await T.click('[data-act="save"]');
      return { edited, dupCode, third, clash, codes: T.db.dental_package_plans.map((p) => p.plan_code).join(),
        count: T.db.dental_package_plans.length };
    })()`);
    pass('edit updates the same row', r.edited === 'Starter plus');
    pass('duplicate becomes Plan B, new becomes Plan C', r.dupCode === 'B' && r.third === 'C' && r.codes === 'A,B,C', r.codes);
    pass('a letter cannot be used twice', /already uses/.test(r.clash || ''), r.clash);

    r = await cdp.js(`(async () => {
      const T = __pp;
      T.$$('.pkg-item')[0].click(); await T.wait();
      await T.click('[data-act="line-down"]');
      const reordered = T.line(0, 'desc').value;
      await T.click('[data-act="save"]');
      const stored = T.db.dental_package_plans[0].lines[0].desc;
      T.db.dental_package_plans[0].updated_at = '2000-01-01T00:00:00.000Z';
      T.db.dental_package_plans[0].name = 'Changed elsewhere';
      T.type(T.field('name'), 'Mine');
      await T.click('[data-act="save"]');
      const conflict = T.alerts.pop();
      const kept = T.field('name').value;
      const beforeSecond = T.db.dental_package_plans[0].name;
      await T.click('[data-act="save"]');
      return { reordered, stored, conflict, kept, beforeSecond, after: T.db.dental_package_plans[0].name };
    })()`);
    pass('lines can be reordered and saved', /follow-up/.test(r.reordered) && /follow-up/.test(r.stored));
    pass('conflicting save is stopped and edits kept',
        /another computer/.test(r.conflict || '') && r.kept === 'Mine' && r.beforeSecond === 'Changed elsewhere');
    pass('second Save keeps mine', r.after === 'Mine', r.after);

    r = await cdp.js(`(async () => {
      const T = __pp;
      T.type(T.field('notes'), 'unsaved note');
      await T.click('#packagePlanBack');
      const onDash = T.$('#dashboardSection').style.display;
      await T.click('#card-package-plans'); await T.wait(300);
      return { onDash, notes: T.field('notes').innerText, dirty: !T.$('#pkgDirtyFlag').hidden };
    })()`);
    pass('unsaved edits survive leaving and returning', r.onDash === 'block' && r.notes === 'unsaved note' && r.dirty);

    r = await cdp.js(`(async () => {
      const T = __pp;
      await T.click('[data-act="save"]');
      await T.click('[data-act="print"]');
      const withPrices = T.printed.bodyHtml;
      T.field('showPrices').click(); await T.wait();
      await T.click('[data-act="print"]');
      const noPrices = T.printed.bodyHtml;
      T.field('showPrices').click();
      return { title: T.printed.title, docType: T.printed.docType, withPrices, noPrices };
    })()`);
    pass('print sends the plan to the print popup', r.title === 'Plan A' && r.docType === 'letters' &&
        /Package price/.test(r.withPrices) && /Unit price/.test(r.withPrices) && /List total/.test(r.withPrices));
    pass('item prices can be hidden on the printout',
        !/Unit price/.test(r.noPrices) && !/List total/.test(r.noPrices) && /Package price/.test(r.noPrices));
    pass('typed text is escaped in the printout',
        /&lt;b&gt;follow-up/.test(r.withPrices) && !/<b>follow-up/.test(r.withPrices));

    r = await cdp.js(`(async () => {
      const T = __pp;
      await T.click('[data-act="archive"]');
      const afterArchive = { active: T.db.dental_package_plans[0].is_active, items: T.items() };
      await T.click('[data-act="new"]');
      const reuse = T.field('plan_code').value;
      T.type(T.line(0, 'desc'), 'BLEACHING');
      await T.click('[data-act="save"]');
      T.field('showArchived').click(); await T.wait();
      T.$('.pkg-item.archived').click(); await T.wait();
      const noSave = !T.$('[data-act="save"]');
      await T.click('[data-act="restore"]');
      return { afterArchive, reuse, noSave, rows: T.db.dental_package_plans.map((p) => p.plan_code + ':' + p.is_active) };
    })()`);
    pass('archive hides the plan', r.afterArchive.active === false && !/Plan A/.test(r.afterArchive.items.join()));
    pass('freed letter is reused', r.reuse === 'A', r.reuse);
    pass('restored plan takes the next free letter', r.noSave && r.rows.indexOf('D:true') >= 0, r.rows.join(' '));

    async function shot(name, width, height, mobile) {
        await cdp.call('Emulation.setDeviceMetricsOverride', { width: width, height: height, deviceScaleFactor: 1, mobile: mobile });
        await cdp.js(`(async () => { window.dispatchEvent(new Event('resize')); window.scrollTo(0, 0); await __pp.wait(700); })()`);
        var png = await cdp.call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
        fs.writeFileSync(path.join(SHOT_DIR, name), Buffer.from(png.data, 'base64'));
    }
    fs.mkdirSync(SHOT_DIR, { recursive: true });
    await cdp.js(`(async () => { __pp.$$('.pkg-item').find((b) => /Plan B/.test(b.textContent)).click(); await __pp.wait(); })()`);
    for (var w of [1280, 1024]) {
        await shot('desktop-' + w + '.png', w, 900, false);
        var gap = await cdp.js(`(() => {
          const dock = document.getElementById('activePatientDock').getBoundingClientRect();
          const list = document.querySelector('.pkg-list').getBoundingClientRect();
          return { dockRight: Math.round(dock.right), listLeft: Math.round(list.left),
            sw: document.documentElement.scrollWidth, w: window.innerWidth };
        })()`);
        pass('plan list clear of patient dock at ' + w + 'px', gap.listLeft >= gap.dockRight && gap.sw <= gap.w + 1,
            JSON.stringify(gap));
    }
    await shot('phone.png', 390, 844, true);
    r = await cdp.js(`({ sw: document.documentElement.scrollWidth, w: window.innerWidth })`);
    pass('no sideways scroll at phone width', r.sw <= r.w + 1, r.sw + '/' + r.w);
    await cdp.call('Emulation.clearDeviceMetricsOverride');

    r = await cdp.js(`(async () => {
      const T = __pp;
      const writes = T.writes;
      showDashboard(); currentUserId = 'smoke-staff'; currentRole = 'staff';
      await T.click('#card-package-plans'); await T.wait(300);
      const out = { writes: T.writes - writes,
        controls: T.$$('#pkgPlanApp [data-act="new"], #pkgPlanApp [data-act="save"], #pkgPlanApp [data-act="archive"], #pkgEditor input[type="text"]').length,
        preview: (T.$('.pkg-preview') || {}).textContent || '', print: !!T.$('[data-act="print"]') };
      setAppLang('zh-Hant'); await T.wait(300);
      out.zh = T.$('#packagePlanSection h1').textContent + ' / ' + (T.$('.pkg-item strong') || {}).textContent;
      setAppLang('en');
      return out;
    })()`);
    pass('staff can view and print, not edit', r.controls === 0 && r.print && r.preview.length > 20 && r.writes === 0);
    await shot('staff.png', 1280, 900, false);
    await cdp.call('Emulation.clearDeviceMetricsOverride');
    pass('Chinese labels apply live', /牙科套餐計劃 \/ 套餐/.test(r.zh), r.zh);

    await refinements(cdp, shot);
}

// Real mouse clicks and key presses, so focus and blur behave as for a user.
async function refinements(cdp, shot) {
    async function clickAt(expr) {
        var p = await cdp.js('(async () => { const el = ' + expr + '; el.scrollIntoView({ block: "center" }); await __pp.wait(750);' +
            ' const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()');
        await cdp.call('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', clickCount: 1 });
        await cdp.call('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', clickCount: 1 });
        await sleep(150);
    }
    async function press(key, code, vk, extra) {
        await cdp.call('Input.dispatchKeyEvent', Object.assign({ type: 'rawKeyDown', key: key, code: code, windowsVirtualKeyCode: vk }, extra || {}));
        await cdp.call('Input.dispatchKeyEvent', { type: 'keyUp', key: key, code: code, windowsVirtualKeyCode: vk });
        await sleep(150);
    }
    var enter = function () { return press('Enter', 'Enter', 13); };
    var type = async function (text) { await cdp.call('Input.insertText', { text: text }); await sleep(150); };
    var view = function () {
        return cdp.js(`(() => { const T = __pp; const open = T.$('#pkgEditor .pkg-picker:not([hidden])');
          return { lines: T.$$('#pkgEditor .pkg-line').map((l) => l.querySelector('[data-line-field="desc"]').value + '=' + l.querySelector('[data-line-field="unit_price"]').value),
            options: open ? Array.from(open.querySelectorAll('.pkg-option span')).map((s) => s.textContent) : null,
            noMatch: !!(open && open.querySelector('.pkg-nomatch')),
            focus: document.activeElement.getAttribute('data-line-field') }; })()`);
    };

    await cdp.call('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    await cdp.js(`(async () => { const T = __pp; T.alerts.length = 0; showDashboard(); currentUserId = 'smoke-admin-2'; currentRole = 'admin';
      await T.click('#card-package-plans'); await T.wait(300); await T.click('[data-act="new"]'); })()`);

    await clickAt('__pp.line(0, "desc")');
    var v = await view();
    pass('clicking a line opens the whole price list', v.options && v.options.length === 3, JSON.stringify(v.options));
    await clickAt('__pp.$$(".pkg-picker:not([hidden]) .pkg-option")[1]');
    v = await view();
    pass('clicking an item fills name and price, focus stays',
        v.lines[0] === 'CONSULTATION - 診症費=200' && v.options === null && v.focus === 'desc', JSON.stringify(v));
    await clickAt('__pp.line(0, "note")');
    await clickAt('__pp.line(0, "desc")');
    v = await view();
    pass('a filled line can be changed without clearing it', v.options && v.options.length === 3);
    await press('Escape', 'Escape', 27);
    pass('Escape closes the list', (await view()).options === null);

    await enter();
    v = await view();
    pass('Enter adds the next line and focuses it', v.lines.length === 2 && v.focus === 'desc', JSON.stringify(v.lines));
    await type('blea');
    v = await view();
    pass('typing filters the list', JSON.stringify(v.options) === '["BLEACHING"]', JSON.stringify(v.options));
    await press('ArrowDown', 'ArrowDown', 40);
    await enter();
    v = await view();
    pass('arrow keys and Enter pick an item', v.lines.length === 2 && v.lines[1] === 'BLEACHING=', JSON.stringify(v.lines));
    await enter();
    await type('Custom 服務');
    v = await view();
    pass('own text is kept when it is not in the list', v.noMatch === true && v.lines[2] === 'Custom 服務=');
    await enter();
    await enter();
    v = await view();
    pass('Enter on an empty line adds nothing more', v.lines.length === 4, String(v.lines.length));
    var composing = await cdp.js(`(() => { const el = __pp.line(2, 'desc');
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true }));
      return __pp.$$('#pkgEditor .pkg-line').length; })()`);
    pass('Enter while a Chinese input method is composing is ignored', composing === 4, String(composing));
    await shot('picker-setup.png', 1280, 900, false);

    await clickAt('__pp.$$("#pkgEditor .pkg-line-remove")[0]');
    var u = await cdp.js('(__pp.$(".pkg-undo") || {}).textContent || ""');
    await clickAt('__pp.$("[data-act=undo]")');
    v = await view();
    pass('a removed line can be undone in place',
        /CONSULTATION/.test(u) && v.lines.length === 4 && /^CONSULTATION/.test(v.lines[0]), u);

    await cdp.js('(() => { __pp.type(__pp.field("heading"), "鎖定全年牙科護理\\n年度保健計劃"); __pp.type(__pp.field("name"), "Refined"); })()');
    await clickAt('__pp.$("[data-act=preview]")');
    var prev = await cdp.js(`(() => { const d = __pp.$('.pkg-preview .pp-doc'); if (!d) return null;
      const h = d.querySelector('.pp-doc-heading'), tb = d.querySelector('table');
      return { heading: h && h.textContent, above: !!(h && (h.compareDocumentPosition(tb) & 4)), inputs: __pp.$$('#pkgEditor input[type="text"]').length }; })()`);
    pass('admin preview shows the handout with the heading above the treatments',
        prev && /鎖定/.test(prev.heading) && prev.above && prev.inputs === 0, JSON.stringify(prev));
    await clickAt('__pp.$("[data-act=preview]")');

    await clickAt('__pp.field("name")');
    await press('s', 'KeyS', 83, { modifiers: 2 });
    await sleep(300);
    var saved = await cdp.js('__pp.db.dental_package_plans.find((p) => p.name === "Refined") || null');
    pass('Ctrl+S saves, including the heading', saved && /鎖定/.test(saved.heading) && saved.lines.length === 3,
        saved ? saved.lines.length + ' lines' : 'not saved');

    var blank = await cdp.js(`(async () => { const T = __pp;
      T.$$('#pkgEditor [data-line-field="unit_price"]').forEach((i) => T.type(i, ''));
      const out = { total: T.$('#pkgListTotal').hidden, toggle: T.$('#pkgPriceToggle').hidden };
      await T.click('[data-act="preview"]');
      out.doc = T.$('.pkg-preview .pp-doc').textContent;
      await T.click('[data-act="preview"]');
      for (let i = 0; i < 9; i++) await T.click('[data-act="add-line"]');
      return out; })()`);
    pass('a plan without item prices hides list total, price columns and the price switch',
        blank.total && blank.toggle && !/Unit price|Amount/.test(blank.doc));

    async function barInView() {
        return cdp.js(`(async () => { document.activeElement.blur(); window.scrollTo(0, 0); await __pp.wait(400);
          const bar = __pp.$('#pkgEditor .pkg-actions').getBoundingClientRect(); const nav = __pp.$('#mobNav');
          const floor = nav && getComputedStyle(nav).display !== 'none' ? nav.getBoundingClientRect().top : window.innerHeight;
          return { top: Math.round(bar.top), bottom: Math.round(bar.bottom), floor: Math.round(floor), page: document.documentElement.scrollHeight }; })()`);
    }
    await clickAt('__pp.line(__pp.$$("#pkgEditor .pkg-line").length - 1, "desc")');
    await type('last line');
    await enter();
    var seen = await cdp.js(`(() => { const i = document.activeElement.getBoundingClientRect();
      const bar = __pp.$('#pkgEditor .pkg-actions').getBoundingClientRect();
      return { field: document.activeElement.getAttribute('data-line-field'), bottom: Math.round(i.bottom), barTop: Math.round(bar.top) }; })()`);
    pass('a line added with Enter is not hidden behind the Save bar', seen.field === 'desc' && seen.bottom < seen.barTop, JSON.stringify(seen));

    var bar = await barInView();
    pass('Save bar stays on screen on desktop', bar.page > 900 && bar.top > 0 && bar.bottom <= bar.floor + 1, JSON.stringify(bar));
    await cdp.call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await cdp.js('(async () => { window.dispatchEvent(new Event("resize")); await __pp.wait(700); })()');
    bar = await barInView();
    pass('Save bar stays above the tab bar on phones', bar.top > 0 && bar.bottom <= bar.floor + 1, JSON.stringify(bar));
    var png = await cdp.call('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SHOT_DIR, 'phone-bar.png'), Buffer.from(png.data, 'base64'));
    await cdp.call('Emulation.clearDeviceMetricsOverride');

    await composerExtras(cdp, { clickAt: clickAt, press: press, type: type, enter: enter, view: view, shot: shot });

    await pdfChecks(cdp);

    var old = await cdp.js(`(async () => { const T = __pp; T.alerts.length = 0; T.noHeading = true;
      T.db.dental_package_plans.forEach((p) => delete p.heading);
      showDashboard(); currentUserId = 'smoke-admin-3';
      await T.click('#card-package-plans'); await T.wait(300);
      const out = { hint: (T.$('.pkg-hint') || {}).textContent || '', field: !!T.field('heading') };
      T.type(T.field('name'), 'Before column'); await T.click('[data-act="save"]');
      const row = T.db.dental_package_plans.find((p) => p.name === 'Before column');
      out.saved = !!row; out.sentHeading = !!row && 'heading' in row; out.alerts = T.alerts.join();
      return out; })()`);
    pass('saving still works before the heading column is added',
        /dental_package_plans\.sql/.test(old.hint) && !old.field && old.saved && !old.sentHeading && !old.alerts, JSON.stringify(old));
}

// Price list panel, ▾ button, text rows, bullets and fonts.
async function composerExtras(cdp, h) {
    var q = function (s) { return '__pp.$(\'' + s + '\')'; };
    var row = function (i) { return '__pp.$$("#pkgEditor .pkg-line")[' + i + ']'; };
    await cdp.call('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    await cdp.js(`(async () => { const T = __pp; T.alerts.length = 0; showDashboard(); currentUserId = 'smoke-admin-x'; currentRole = 'admin';
      await T.click('#card-package-plans'); await T.wait(300); await T.click('[data-act="new"]'); T.type(T.field('name'), 'Extras'); })()`);

    await h.clickAt(q('[data-act="browse"]'));
    var n = await cdp.js('__pp.$$(".pkg-browse-row").length');
    pass('"From price list" opens the whole list', n === 3, String(n));
    await h.type('blea');
    await h.clickAt(q('.pkg-browse-row input'));
    await cdp.js('__pp.type(__pp.$("[data-browse-search]"), "")');
    await h.clickAt(q('.pkg-browse-row input'));
    var label = await cdp.js('__pp.$("[data-act=browse-add]").textContent');
    await h.clickAt(q('[data-act="browse-add"]'));
    var v = await h.view();
    pass('several treatments are added at once, replacing the empty line',
        label === 'Add 2 selected' && JSON.stringify(v.lines) === '["BLEACHING=","BITE PLANE=3000"]', label + ' ' + JSON.stringify(v.lines));

    await h.clickAt(q('[data-act="add-line"]'));
    await h.type('My own wording');
    await h.press('Escape', 'Escape', 27);
    await h.clickAt(row(2) + '.querySelector(".pkg-drop")');
    v = await h.view();
    pass('▾ opens the price list on a typed line', v.options && v.options.length === 3, JSON.stringify(v.options));
    await h.clickAt('__pp.$$(".pkg-picker:not([hidden]) .pkg-option")[1]');
    v = await h.view();
    pass('picking from ▾ replaces the typed line', v.lines[2] === 'CONSULTATION - 診症費=200', v.lines[2]);

    await h.clickAt(q('[data-act="add-text"]'));
    var info = await cdp.js('({ rich: document.activeElement.hasAttribute("data-rich-line"), qty: !!__pp.$$("#pkgEditor .pkg-line")[3].querySelector("[data-line-field]") })');
    pass('"Text row" adds a free text line without qty or price', info.rich === true && info.qty === false);
    await h.type('First visit');
    var textEditor = row(3) + '.querySelector(".pkg-rich-input")';
    await cdp.js('document.execCommand("selectAll")');
    await h.clickAt(row(3) + '.querySelector("[data-de-cmd=bold]")');
    var bold = await cdp.js(textEditor + '.innerHTML');
    pass('Bold button formats the selected text', /<(b|strong)>First visit/.test(bold), bold);
    await h.clickAt(row(3) + '.querySelector("[data-de-cmd=bold]")');
    var unbold = await cdp.js(textEditor + '.innerHTML');
    await h.clickAt(row(3) + '.querySelector("[data-de-cmd=bold]")');
    pass('Bold can be toggled off and on quickly', !/<(b|strong)>/.test(unbold), unbold);

    var notes = '__pp.$(".pkg-text-notes .pkg-rich-input")';
    await h.clickAt(notes);
    await h.type('first term');
    await h.clickAt(q('.pkg-text-notes [data-de-cmd="insertUnorderedList"]'));
    // A real Enter carries a carriage return, which is what starts a new bullet.
    await h.press('Enter', 'Enter', 13, { type: 'keyDown', text: '\r' });
    await h.type('second term');
    var bullets = await cdp.js('Array.from(' + notes + '.querySelectorAll("ul li")).map((li) => li.textContent)');
    pass('bullet list in notes, Enter starts the next bullet', JSON.stringify(bullets) === '["first term","second term"]', JSON.stringify(bullets));

    await h.clickAt('__pp.$(".pkg-text-heading .pkg-rich-input")');
    await h.type('Headline');
    var styled = await cdp.js(`(async () => { const ed = __pp.$('.pkg-text-heading .pkg-rich-input'); const bar = __pp.$('.pkg-text-heading .doc-rt-toolbar');
      ed.focus(); document.execCommand('selectAll'); await __pp.wait(100);
      const pick = (s, v, ev) => { const el = bar.querySelector(s); el.value = v; el.dispatchEvent(new Event(ev, { bubbles: true })); };
      pick('[data-de-font=size]', '5', 'change');
      pick('[data-de-font=name]', 'Microsoft JhengHei', 'change');
      pick('[data-de-font=color]', '#cc0000', 'input');
      return { html: ed.innerHTML, sizeReset: bar.querySelector('[data-de-font=size]').value === '' }; })()`);
    pass('font, size and colour apply to the selected text',
        /size="5"/.test(styled.html) && /JhengHei/.test(styled.html) && /#cc0000|rgb\(204, 0, 0\)/.test(styled.html) && styled.sizeReset, styled.html);
    await cdp.js('getSelection().collapseToEnd()');
    await h.clickAt(q('.pkg-text-heading [data-de-cmd="justifyCenter"]'));
    await h.type('!');
    var head = await cdp.js('__pp.$(".pkg-text-heading .pkg-rich-input").textContent');
    pass('typing continues at the cursor after aligning', head === 'Headline!', head);

    await h.clickAt(row(3) + '.querySelector("[data-act=line-up]")');
    var total = await cdp.js('__pp.$("#pkgListTotal").textContent');
    pass('text rows move like other lines and are left out of the totals', /3200\.00 \(1 line/.test(total), total);

    await h.clickAt('__pp.field("name")');
    await h.press('s', 'KeyS', 83, { modifiers: 2 });
    await sleep(300);
    var saved = await cdp.js('__pp.db.dental_package_plans.find((p) => p.name === "Extras") || null');
    var textRow = saved && saved.lines.find((l) => l.type === 'text');
    pass('formatting is saved with the plan', !!textRow && /^<!--rt-->.*<(b|strong)>/.test(textRow.text) &&
        /^<!--rt-->.*<ul>/.test(saved.notes) && /^<!--rt-->.*(size="5"|font-size:x-large)/.test(saved.heading) && /center/.test(saved.heading),
        saved ? saved.heading : 'not saved');

    await h.clickAt(q('[data-act="preview"]'));
    var doc = await cdp.js(`(() => { const d = __pp.$('.pkg-preview .pp-doc');
      return { bullets: d.querySelectorAll('.pp-doc-notes ul li').length, size: !!d.querySelector('.pp-doc-heading font[size="5"], .pp-doc-heading [style*="x-large"]'),
        textCell: (d.querySelector('.pp-doc-textrow td') || {}).colSpan, textBold: !!d.querySelector('.pp-doc-textrow b, .pp-doc-textrow strong'),
        numbers: Array.from(d.querySelectorAll('tbody tr:not(.pp-doc-textrow) td:first-child')).map((c) => c.textContent).join() }; })()`);
    pass('handout shows bullets, heading style and the text row, numbering only treatments',
        doc.bullets === 2 && doc.size && doc.textCell === 5 && doc.textBold && doc.numbers === '1,2,3', JSON.stringify(doc));
    await h.shot('extras-preview.png', 1280, 900, false);
    await h.clickAt(q('[data-act="preview"]'));
    var reopened = await cdp.js(`({ bold: !!__pp.$('#pkgEditor .pkg-line-text b, #pkgEditor .pkg-line-text strong'), li: __pp.$$('.pkg-text-notes li').length })`);
    pass('formatting is restored in the editor', reopened.bold && reopened.li === 2, JSON.stringify(reopened));
    await h.shot('extras-editor.png', 1280, 900, false);

    var paste = await cdp.js(`(() => { const ed = __pp.$('.pkg-text-notes .pkg-rich-input'); ed.innerHTML = ''; ed.focus();
      const data = new DataTransfer(); data.setData('text/html', '<img src=x onerror="window.__xss=1"><h1>big</h1>'); data.setData('text/plain', 'pasted text');
      ed.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
      return ed.innerHTML; })()`);
    pass('pasted web content comes in as plain text', paste === 'pasted text', paste);

    var attack = '<img src=x onerror="window.__xss=1"><script>window.__xss=1</scr' + 'ipt><svg onload="window.__xss=1"></svg>' +
        '<a href="javascript:window.__xss=1">link</a><b onclick="window.__xss=1">bold</b><iframe src="x"></iframe>' +
        '<div style="background:url(x);color:red" onmouseover="window.__xss=1">c</div><font face="a\\" onfocus=x" color="expression(1)">f</font>';
    var xss = await cdp.js(`(async () => { const T = __pp; window.__xss = 0;
      const row = T.db.dental_package_plans.find((p) => p.name === 'Extras');
      const bad = '<!--rt-->' + ${JSON.stringify(attack)};
      row.notes = bad; row.heading = bad; row.lines.push({ type: 'text', text: bad });
      await PKGPLAN.refresh(); showDashboard(); currentUserId = 'smoke-admin-y';
      await T.click('#card-package-plans'); await T.wait(300);
      Array.from(document.querySelectorAll('.pkg-item')).find((b) => b.textContent.includes('Extras')).click(); await T.wait(300);
      const editor = T.$('#pkgEditor').innerHTML;
      await T.click('[data-act="preview"]'); await T.wait(500);
      const out = editor + T.$('.pkg-preview').innerHTML;
      await T.click('[data-act="preview"]');
      return { ran: window.__xss, unsafe: (out.match(/onerror|onload|onclick|onmouseover|onfocus=(?!x&quot;)|expression\\(|<script|<img|<svg|<iframe|javascript:|url\\(/gi) || []).join(),
        kept: /<b>bold<\\/b>/.test(out) && /color: ?red/.test(out) }; })()`);
    pass('hostile HTML stored in a plan is stripped and never runs', xss.ran === 0 && xss.unsafe === '' && xss.kept, JSON.stringify(xss));

    var middle = await cdp.js(`(async () => { const ed = __pp.$('.pkg-text-notes .pkg-rich-input');
      ed.innerHTML = 'one<div>two words</div>'; ed.focus(); const node = ed.lastChild.firstChild;
      getSelection().collapse(node, 3); await __pp.wait(100); return true; })()`);
    await h.clickAt(q('.pkg-text-notes [data-de-cmd="insertOrderedList"]'));
    await h.type(',');
    var mid = await cdp.js('__pp.$(".pkg-text-notes .pkg-rich-input ol li").textContent');
    pass('numbered list keeps the cursor in the middle of a line', middle && mid === 'two, words', mid);

    var round = await cdp.js(`(() => { const P = PKGPLAN._test; const notes = '鎖定全年牙科護理｜年度保健計劃\\n第二行\\n\\n• 項目  (A & B) <x>';
      const box = document.createElement('div'); box.innerHTML = P.sanitizeHtml(notes.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\\n/g, '<br>'));
      return { same: P.fromEditor(box.innerHTML) === notes, chrome: P.fromEditor('a<div>b</div><div><br></div><div>c</div>') }; })()`);
    pass('unformatted notes stay plain text with their line breaks', round.same && round.chrome === 'a\nb\n\nc', JSON.stringify(round));
    await cdp.call('Emulation.clearDeviceMetricsOverride');
}

// Download PDF: a real file lands in a download folder.
async function pdfChecks(cdp) {
    var dir = path.join(require('os').tmpdir(), 'cs-package-plan-pdf');
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    await cdp.call('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir });

    var units = await cdp.js(`(() => { const P = PKGPLAN._test; return {
      one: P.pageBreaks(500, 1000, []), cut: P.pageBreaks(2500, 1000, [[980, 1020], [1900, 2000]]),
      tall: P.pageBreaks(2100, 1000, [[10, 2090]]),
      name: P.pdfFileName({ plan_code: 'A', name: ' 全年/護理: "x"? ' }) }; })()`);
    pass('page breaks move above a row instead of cutting it',
        JSON.stringify(units.one) === '[500]' && JSON.stringify(units.cut) === '[980,1900,2500]', JSON.stringify(units));
    pass('a block taller than the page still ends', JSON.stringify(units.tall) === '[10,1010,2010,2100]', JSON.stringify(units.tall));
    pass('file name drops characters Windows refuses', !/[\\/:*?"<>|]/.test(units.name) && /\.pdf$/.test(units.name) && /全年 護理/.test(units.name), units.name);

    async function download(setup, file) {
        await cdp.js(`(async () => { const T = __pp; T.alerts.length = 0; showDashboard(); currentUserId = 'smoke-pdf-' + Math.random(); currentRole = 'admin';
          await PKGPLAN.refresh(); await T.click('#card-package-plans'); await T.wait(300); await T.click('[data-act="new"]'); ${setup} await T.click('[data-act="pdf"]'); })()`);
        var found = null;
        for (var i = 0; i < 150 && !found; i++) {
            await sleep(200);
            found = fs.readdirSync(dir).find(function (n) { return /\.pdf$/.test(n) && n.indexOf(file) >= 0; });
        }
        await sleep(300);
        var buf = found ? fs.readFileSync(path.join(dir, found)) : Buffer.alloc(0);
        var text = buf.toString('latin1');
        var state = await cdp.js(`({ label: __pp.$('[data-act="pdf"]').textContent, off: __pp.$('[data-act="pdf"]').disabled,
          frames: document.querySelectorAll('iframe[aria-hidden="true"]').length, alerts: __pp.alerts.join(' | ') })`);
        return { name: found, buf: buf, state: state, head: text.slice(0, 5),
            pages: (text.match(/\/Type \/Page\b/g) || []).length, box: (text.match(/\/MediaBox \[[^\]]+\]/) || [''])[0] };
    }

    var one = await download(`T.type(T.field('name'), '年度洗牙計劃');
      T.type(__pp.$('[data-line-field="desc"]'), '洗牙及磨光'); T.type(__pp.$('[data-line-field="qty"]'), '2');
      T.type(__pp.$('.pkg-text-notes .pkg-rich-input'), '須受條款及細則約束\\n回覆 PLAN 或向接待處查詢。');`, '年度洗牙計劃');
    pass('Download PDF saves a one-page PDF named after the plan',
        one.head === '%PDF-' && one.pages === 1 && /^套餐|^Plan/.test(one.name || ''), one.name + ' ' + one.pages + ' page(s) ' + one.box + ' ' + one.state.alerts);
    pass('button comes back and nothing is left behind', !one.state.off && /PDF/.test(one.state.label) && one.state.frames === 0 && !one.state.alerts, JSON.stringify(one.state));
    // The page is stored as a JPEG; keep a copy to look at.
    var a = one.buf.indexOf(Buffer.from([0xff, 0xd8, 0xff]));
    var b = one.buf.lastIndexOf(Buffer.from([0xff, 0xd9]));
    if (a >= 0 && b > a) fs.writeFileSync(path.join(dir, 'page1.jpg'), one.buf.subarray(a, b + 2));

    var long = await download(`T.type(T.field('name'), 'Long plan');
      T.type(__pp.$('[data-line-field="desc"]'), 'First treatment');
      T.type(__pp.$('.pkg-text-notes .pkg-rich-input'), Array.from({ length: 120 }, (_, i) => 'Condition ' + (i + 1)).join('\\n'));`, 'Long plan');
    pass('a long plan runs onto more pages', long.pages >= 2 && long.pages <= 6, long.pages + ' pages ' + long.state.alerts);
}

(async function main() {
    console.log('=== syntax ===');
    ['app-package-plan.js', 'app.js', 'app-i18n-extra.js'].forEach(function (f) {
        var chk = nodeCheck(f);
        pass('syntax ' + f, chk.ok, chk.detail);
    });
    ['style.css', 'style-mobile.css'].forEach(function (f) {
        var css = read(f).replace(/\/\*[\s\S]*?\*\//g, '');
        var open = (css.match(/{/g) || []).length;
        var close = (css.match(/}/g) || []).length;
        pass(f + ' braces balance', open === close, open + '/' + close);
    });

    console.log('\n=== smoke: helpers ===');
    var box = { appTr: function (k) { return k; } };
    vm.createContext(box);
    vm.runInContext(read('app-package-plan.js'), box);
    var H = box.PKGPLAN._test;
    pass('letters run A, B … Z, AA',
        H.nextPlanCode([]) === 'A' && H.nextPlanCode(['a', 'C']) === 'B' &&
        H.nextPlanCode('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')) === 'AA');
    pass('money parsing', H.parseMoney('') === null && H.parseMoney('-1') === null &&
        H.parseMoney('0') === 0 && H.parseMoney('12.345') === 12.35);
    pass('quantity defaults to 1', H.parseQty('') === 1 && H.parseQty('0') === 1 && H.parseQty('2.5') === 2.5);
    var t = H.computeTotals([{ desc: 'a', qty: 3, unit_price: 0.1 }, { desc: 'b' }, {}]);
    pass('totals count unpriced lines and skip blank ones', t.total === 0.3 && t.priced === 1 && t.unpriced === 1, JSON.stringify(t));
    var partial = H.buildDocHtml({ plan_code: 'A', lines: [{ desc: 'a', unit_price: 5 }, { desc: 'b' }] }, { showPrices: true });
    pass('no misleading total when a line has no price', partial.indexOf('pp-doc-totals"') < 0);
    pass('missing table is explained',
        H.errorText({ code: 'PGRST205', message: 'x' }) === 'pkg.errTableMissing' &&
        H.errorText({ code: '23505', message: 'dental_package_plans_code_uidx' }) === 'pkg.errCodeTaken');

    console.log('\n=== spot: wiring ===');
    var html = read('index.html');
    var appJs = read('app.js');
    var i18n = read('app-i18n-extra.js');
    var build = (html.match(/var BUILD = '([^']+)'/) || [])[1];
    pass('card, section and script are in index.html',
        html.indexOf('id="card-package-plans"') >= 0 && html.indexOf('id="packagePlanSection"') >= 0 &&
        html.indexOf("'app-package-plan.js?v=") >= 0, 'BUILD ' + build);
    pass('screen is registered and restorable',
        /SCREENS\s*=\s*\[[^\]]*'packagePlanSection'/.test(appJs) && /case 'packagePlanSection':/.test(appJs));
    var used = (read('app-package-plan.js') + html).match(/pkg\.[A-Za-z]+/g) || [];
    var missing = used.filter(function (k) { return i18n.indexOf("'" + k + "'") < 0; });
    pass('every pkg.* label is translated', missing.length === 0, missing.join());

    var server = null;
    var proc = null;
    var ws = null;
    try {
        console.log('\n=== HTTP spot: live :' + LIVE_PORT + ' ===');
        try {
            var live = await httpGet(LIVE_PORT, '/app-package-plan.js');
            pass('live server serves the module', live.status === 200 && live.body.indexOf('var PKGPLAN') >= 0, 'HTTP ' + live.status);
        } catch (e) {
            notes.push('live :' + LIVE_PORT + ' not running');
        }

        console.log('\n=== API (read-only) ===');
        var sb = readSbConfig(appJs);
        var head = { apikey: sb.key, Authorization: 'Bearer ' + sb.key };
        var items = await fetch(sb.url + '/rest/v1/treatment_items?select=id,item_name,unit_price&is_active=eq.true&limit=3', { headers: head });
        pass('treatment price list is readable', items.status === 200, 'HTTP ' + items.status);
        var plans = await fetch(sb.url + '/rest/v1/dental_package_plans?select=id,plan_code,name,lines,package_price,notes,is_active,updated_at&limit=5', { headers: head });
        var body = await plans.text();
        if (plans.status === 200) pass('dental_package_plans is readable', true, 'HTTP 200');
        else if (/PGRST205|42P01/.test(body)) notes.push('PENDING: run dental_package_plans.sql in the Supabase SQL Editor');
        else pass('dental_package_plans probe', false, 'HTTP ' + plans.status + ' ' + body.slice(0, 160));

        console.log('\n=== CDP Runtime.evaluate ===');
        server = await startStaticServer(PAGE_PORT);
        var profile = path.join(os.tmpdir(), 'cs-package-plan-cdp');
        try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) { /* ignore */ }
        proc = child_process.spawn(CHROME, [
            '--headless=new', '--remote-debugging-port=' + CDP_PORT, '--user-data-dir=' + profile,
            '--no-first-run', '--no-default-browser-check', '--disable-sync', '--window-size=1400,900',
            'about:blank'
        ], { stdio: 'ignore' });
        var tabs = await waitJson('http://127.0.0.1:' + CDP_PORT + '/json/list', 20000);
        var page = tabs.find(function (x) { return x.type === 'page'; });
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise(function (resolve, reject) {
            ws.addEventListener('open', resolve);
            ws.addEventListener('error', reject);
        });
        var cdp = new Cdp(ws);
        await cdp.call('Runtime.enable');
        await cdp.call('Page.enable');
        await cdp.call('Page.navigate', { url: 'http://127.0.0.1:' + PAGE_PORT + '/index.html' });
        var ready = false;
        for (var i = 0; i < 80 && !ready; i++) {
            await sleep(250);
            ready = await cdp.js('document.readyState === "complete" && typeof PKGPLAN !== "undefined" && typeof CFG !== "undefined"');
        }
        pass('page loads with the module', ready);
        await sleep(800);
        await cdpFlow(cdp);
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
