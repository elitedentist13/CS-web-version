/**
 * Joyful Yearly Plan badge + Advanced Search filter.
 * Syntax / smoke / HTML / HTTP spot / API (read-only) / CDP Runtime.evaluate / live page.
 * Does not log in and does not write bills.
 *
 * Run: node scripts/yearly-plan-badge-smoke.js
 */
var fs = require('fs');
var http = require('http');
var path = require('path');
var vm = require('vm');
var child_process = require('child_process');
var os = require('os');

var root = path.resolve(__dirname, '..');
if (!fs.existsSync(path.join(root, 'app-yearly-plan.js'))) root = process.cwd();

var EXPECTED_BUILD = '20261224plan';
var LIVE_PORT = 5500;
var PAGE_PORT = 8826;
var CDP_PORT = 9390;
var CHROME = process.env.CHROME_PATH ||
    (fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
        ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
        : 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe');

var fails = [];

function pass(name, ok, detail) {
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  —  ' + detail : ''));
    if (!ok) fails.push(name + (detail ? ': ' + detail : ''));
}
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

function nodeCheck(rel) {
    return new Promise(function (resolve) {
        var p = child_process.spawn(process.execPath, ['--check', path.join(root, rel)], {
            stdio: ['ignore', 'pipe', 'pipe']
        });
        var err = '';
        p.stderr.on('data', function (c) { err += c; });
        p.on('close', function (code) {
            resolve({ ok: code === 0, detail: (err || '').trim().slice(0, 200) });
        });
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

function httpGet(port, reqPath) {
    return new Promise(function (resolve, reject) {
        var req = http.get({ host: '127.0.0.1', port: port, path: reqPath, timeout: 8000 }, function (r) {
            var d = '';
            r.on('data', function (c) { d += c; });
            r.on('end', function () { resolve({ status: r.statusCode, body: d }); });
        });
        req.on('error', reject);
        req.on('timeout', function () { req.destroy(); reject(new Error('timeout')); });
    });
}

function restGet(base, key, table, qs) {
    return fetch(base.replace(/\/$/, '') + '/rest/v1/' + table + (qs ? '?' + qs : ''), {
        headers: {
            apikey: key,
            Authorization: 'Bearer ' + key,
            Accept: 'application/json'
        }
    }).then(function (r) {
        return r.text().then(function (t) {
            var json = null;
            try { json = JSON.parse(t); } catch (e) {}
            return { status: r.status, json: json, raw: t.slice(0, 280) };
        });
    });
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
        if (!file.startsWith(root)) {
            res.writeHead(403); res.end('forbidden'); return;
        }
        fs.readFile(file, function (err, data) {
            if (err) {
                res.writeHead(404); res.end('not found'); return;
            }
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

function httpGetJson(url) {
    return new Promise(function (resolve, reject) {
        http.get(url, function (r) {
            var d = '';
            r.on('data', function (c) { d += c; });
            r.on('end', function () {
                try { resolve(JSON.parse(d)); }
                catch (e) { reject(e); }
            });
        }).on('error', reject);
    });
}

async function waitJson(url, timeoutMs) {
    var deadline = Date.now() + timeoutMs;
    var last = null;
    while (Date.now() < deadline) {
        try { return await httpGetJson(url); }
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
Cdp.prototype.call = function (method, params, timeoutMs) {
    var self = this;
    timeoutMs = timeoutMs || 30000;
    return new Promise(function (resolve, reject) {
        var id = ++self.n;
        var t = setTimeout(function () {
            delete self.pending[id];
            reject(new Error('CDP timeout ' + method));
        }, timeoutMs);
        self.pending[id] = {
            resolve: function (v) { clearTimeout(t); resolve(v); },
            reject: function (e) { clearTimeout(t); reject(e); }
        };
        self.ws.send(JSON.stringify({ id: id, method: method, params: params || {} }));
    });
};
Cdp.prototype.js = async function (expression, awaitPromise, timeoutMs) {
    var r = await this.call('Runtime.evaluate', {
        expression: expression,
        returnByValue: true,
        awaitPromise: !!awaitPromise,
        timeout: (timeoutMs || 45000)
    }, (timeoutMs || 45000) + 5000);
    if (r.exceptionDetails) {
        var ex = r.exceptionDetails.exception || {};
        throw new Error(ex.description || JSON.stringify(r.exceptionDetails));
    }
    return (r.result || {}).value;
};

var PAGE_SCRIPT = `(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline && (typeof YEARLY_PLAN === 'undefined' || !YEARLY_PLAN.membershipFromBills)) await wait(100);
  if (typeof YEARLY_PLAN === 'undefined' || typeof YEARLY_PLAN.membershipFromBills !== 'function') {
    return { ready: false, build: window.__JSM_BUILD || '' };
  }
  const active = YEARLY_PLAN.membershipFromBills([
    { bill_date: '2026-06-01', items: [{ desc: 'Joyful Yearly Plan for Scaling' }] }
  ], '2026-12-24');
  const expired = YEARLY_PLAN.membershipFromBills([
    { bill_date: '2025-12-01', items: [{ desc: 'Joyful Yearly Plan for Scaling' }] }
  ], '2026-12-24');
  const voided = YEARLY_PLAN.membershipFromBills([
    { bill_date: '2026-06-01', voided_at: '2026-06-02', items: [{ desc: 'Joyful Yearly Plan for Scaling' }] }
  ], '2026-12-24');
  const host = document.createElement('div');
  host.id = 'yearlyPlanSmokeHost';
  host.innerHTML = YEARLY_PLAN.markHtml('smoke-plan-pid');
  document.body.appendChild(host);
  const mark = host.querySelector('.yearly-plan-mark');
  mark.innerHTML = YEARLY_PLAN.badgeHtml(active);
  if (mark.innerHTML) mark.removeAttribute('hidden');
  const shown = !mark.hasAttribute('hidden') && /Plan|年費|年费/.test(mark.textContent || '');
  mark.innerHTML = YEARLY_PLAN.badgeHtml(expired);
  if (!mark.innerHTML) mark.setAttribute('hidden', '');
  const hiddenAfterExpiry = mark.hasAttribute('hidden') && !mark.innerHTML;
  if (typeof PatientAdvancedSearch !== 'undefined' && PatientAdvancedSearch.open) {
    try { PatientAdvancedSearch.open(); } catch (e) {}
  }
  await wait(400);
  const filter = document.getElementById('patientAdvYearlyPlan');
  const memberId = window.__YEARLY_PLAN_SMOKE_MEMBER || '';
  const voidedId = window.__YEARLY_PLAN_SMOKE_VOIDED || '';
  let liveMember = null;
  if (memberId && typeof SB !== 'undefined') {
    YEARLY_PLAN.invalidate();
    const snaps = await YEARLY_PLAN.snapshotsForPatientIds([memberId, voidedId].filter(Boolean));
    const liveHost = document.createElement('div');
    liveHost.id = 'yearlyPlanLiveMemberHost';
    liveHost.innerHTML = YEARLY_PLAN.markHtml(memberId) + (voidedId ? YEARLY_PLAN.markHtml(voidedId) : '');
    document.body.appendChild(liveHost);
    await YEARLY_PLAN.paint(liveHost);
    const memberMark = liveHost.querySelector('.yearly-plan-mark[data-pid="' + memberId + '"]');
    const voidedMark = voidedId ? liveHost.querySelector('.yearly-plan-mark[data-pid="' + voidedId + '"]') : null;
    liveMember = {
      snap: snaps[memberId] || null,
      shown: !!(memberMark && !memberMark.hasAttribute('hidden') && /Plan|年費|年费/.test(memberMark.textContent || '')),
      voidedHidden: !voidedMark || (voidedMark.hasAttribute('hidden') && !(voidedMark.textContent || '').trim())
    };
    liveHost.remove();
  }
  return {
    ready: true,
    build: window.__JSM_BUILD || '',
    active: active,
    expired: expired,
    voided: voided,
    shown: shown,
    hiddenAfterExpiry: hiddenAfterExpiry,
    filter: !!filter,
    queueMarks: typeof apptYearlyPlanMarkHtml === 'function',
    dirPaint: /YEARLY_PLAN\\.paintSoon/.test(String(renderPatients)),
    conBanner: !!document.getElementById('conBannerName'),
    queueBody: !!document.getElementById('queueBody'),
    liveMember: liveMember
  };
})()`;

(async function main() {
    console.log('=== syntax ===');
    var files = [
        'app-yearly-plan.js',
        'app-patient-advanced-search.js',
        'app-patient.js',
        'app-appt.js',
        'app-consultation.js',
        'app.js',
        'app-i18n-extra.js'
    ];
    for (var i = 0; i < files.length; i++) {
        var chk = await nodeCheck(files[i]);
        pass('syntax ' + files[i], chk.ok, chk.detail);
    }

    console.log('\n=== smoke / membership rules ===');
    var src = read('app-yearly-plan.js');
    var sandbox = {
        console: console,
        document: { addEventListener: function () {} },
        todayISO: function () { return '2026-12-24'; }
    };
    vm.createContext(sandbox);
    vm.runInContext(src, sandbox);
    var Y = sandbox.YEARLY_PLAN;
    pass('helper exports membershipFromBills', !!(Y && typeof Y.membershipFromBills === 'function'));
    pass('matches catalog item name', Y.isPlanItemDesc('Joyful Yearly Plan for Scaling'));
    pass('matches tooth suffix', Y.isPlanItemDesc('Joyful Yearly Plan for Scaling (16)'));
    pass('does not match ordinary scaling', !Y.isPlanItemDesc('SCALING & POLISHING - 洗牙'));
    var live = Y.membershipFromBills([
        { bill_date: '2026-03-15', items: [{ desc: 'Joyful Yearly Plan for Scaling' }] }
    ], '2026-12-24');
    pass('join within 12 months is active', live.active === true && live.expiresOn === '2027-03-15',
        JSON.stringify(live));
    var old = Y.membershipFromBills([
        { bill_date: '2025-12-01', items: JSON.stringify([{ desc: 'Joyful Yearly Plan for Scaling' }]) }
    ], '2026-12-24');
    pass('join older than 12 months is inactive', old.active === false, JSON.stringify(old));
    var voided = Y.membershipFromBills([
        { bill_date: '2026-06-01', voided_at: '2026-06-02T00:00:00Z',
            items: [{ desc: 'Joyful Yearly Plan for Scaling' }] }
    ], '2026-12-24');
    pass('voided plan bill does not count', voided.active === false, JSON.stringify(voided));
    var renew = Y.membershipFromBills([
        { bill_date: '2025-01-10', items: [{ desc: 'Joyful Yearly Plan for Scaling' }] },
        { bill_date: '2026-11-02', items: [{ desc: 'Joyful Yearly Plan for Scaling' }] }
    ], '2026-12-24');
    pass('renewal uses latest join date', renew.active === true && renew.joinedOn === '2026-11-02',
        JSON.stringify(renew));

    console.log('\n=== HTML ===');
    var html = read('index.html');
    var css = read('style.css');
    var adv = read('app-patient-advanced-search.js');
    var appt = read('app-appt.js');
    var pat = read('app-patient.js');
    var con = read('app-consultation.js');
    var appJs = read('app.js');
    var i18n = read('app-i18n-extra.js');
    pass('index BUILD bumped', html.indexOf("var BUILD = '" + EXPECTED_BUILD + "'") >= 0);
    pass('index loads app-yearly-plan.js after app.js',
        html.indexOf("'app-yearly-plan.js'") > html.indexOf("'app.js?v=" + EXPECTED_BUILD + "'"));
    pass('patient directory pane exists', html.indexOf('id="patientViewDirectory"') >= 0);
    pass('Current Queue body exists',
        html.indexOf('id="tab-queue"') >= 0 && html.indexOf('id="queueBody"') >= 0);
    pass('consultation banner exists',
        html.indexOf('id="conPatientBanner"') >= 0 && html.indexOf('id="conBannerName"') >= 0);
    pass('CSS has plan badge',
        css.indexOf('.yearly-plan-badge') >= 0 && css.indexOf('.yearly-plan-mark') >= 0);

    console.log('\n=== spot: source wiring ===');
    pass('queue name line includes yearly plan mark', /apptYearlyPlanMarkHtml/.test(appt));
    pass('loyalty paint also paints yearly plan', /paintYearlyPlanSoon\(root\)/.test(appt));
    pass('weekly calendar cards include plan mark', /html \+= apptYearlyPlanMarkHtml\(a\)/.test(appt));
    pass('patient directory paints plan marks', /YEARLY_PLAN\.paintSoon\(tb\)/.test(pat));
    pass('consultation banner hooks plan mark', /YEARLY_PLAN\.ensureHostMark/.test(con));
    pass('active patient card hooks plan mark', /YEARLY_PLAN\.ensureHostMark/.test(appJs));
    pass('advanced search has yearly plan checkbox',
        /patientAdvYearlyPlan/.test(adv) && /f\.yearlyPlan/.test(adv) &&
        /YEARLY_PLAN\.loadActiveMemberSet/.test(adv));
    pass('i18n has plan badge strings',
        /yearlyPlan\.badge/.test(i18n) && /patient\.adv\.yearlyPlan/.test(i18n));
    pass('bill save refresh event still present', /consultation-ar-refresh/.test(appt));

    console.log('\n=== HTTP spot: live :' + LIVE_PORT + ' ===');
    try {
        var liveIdx = await httpGet(LIVE_PORT, '/index.html?plancheck=1');
        var livePlanJs = await httpGet(LIVE_PORT, '/app-yearly-plan.js?plancheck=1');
        var liveAdvJs = await httpGet(LIVE_PORT, '/app-patient-advanced-search.js?v=' + EXPECTED_BUILD);
        var liveCss = await httpGet(LIVE_PORT, '/style.css?plancheck=1');
        pass('GET /index.html', liveIdx.status === 200 && liveIdx.body.indexOf(EXPECTED_BUILD) >= 0,
            'HTTP ' + liveIdx.status);
        pass('served page loads yearly plan helper',
            liveIdx.body.indexOf('app-yearly-plan.js') >= 0);
        pass('GET /app-yearly-plan.js has membership helpers',
            livePlanJs.status === 200 &&
            livePlanJs.body.indexOf('function membershipFromBills') >= 0 &&
            livePlanJs.body.indexOf('loadActiveMemberSet') >= 0,
            'HTTP ' + livePlanJs.status);
        pass('GET advanced search has yearly plan filter',
            liveAdvJs.status === 200 && liveAdvJs.body.indexOf('patientAdvYearlyPlan') >= 0,
            'HTTP ' + liveAdvJs.status);
        pass('GET /style.css has plan badge',
            liveCss.status === 200 && liveCss.body.indexOf('.yearly-plan-badge') >= 0,
            'HTTP ' + liveCss.status);
    } catch (e) {
        pass('live server reachable', false, e && e.message);
    }

    var server = null;
    try {
        server = await startStaticServer(PAGE_PORT);
        var stIdx = await httpGet(PAGE_PORT, '/index.html');
        var stJs = await httpGet(PAGE_PORT, '/app-yearly-plan.js');
        pass('static index.html', stIdx.status === 200 && stIdx.body.indexOf(EXPECTED_BUILD) >= 0,
            'HTTP ' + stIdx.status);
        pass('static app-yearly-plan.js',
            stJs.status === 200 && stJs.body.indexOf('loadActiveMemberSet') >= 0,
            'HTTP ' + stJs.status);
    } catch (e) {
        pass('static server', false, e && e.message);
    }

    console.log('\n=== API: treatment item + plan bills (read-only) ===');
    var apiMemberId = '';
    var apiVoidedId = '';
    try {
        var sb = readSbConfig(read('app.js'));
        var items = await restGet(sb.url, sb.key, 'treatment_items',
            'select=item_name,is_active,unit_price&item_name=eq.' +
            encodeURIComponent('Joyful Yearly Plan for Scaling'));
        pass('catalog has Joyful Yearly Plan for Scaling',
            items.status === 200 && Array.isArray(items.json) && items.json.length >= 1,
            'HTTP ' + items.status + ' n=' + (Array.isArray(items.json) ? items.json.length : items.raw));
        if (Array.isArray(items.json) && items.json[0]) {
            pass('plan item is active', items.json[0].is_active === true,
                'price=' + items.json[0].unit_price);
        }
        var bills = await restGet(sb.url, sb.key, 'bills',
            'select=id,patient_id,patient_no,bill_date,voided_at,items&order=bill_date.desc&limit=1000');
        pass('bills REST readable for plan scan',
            bills.status === 200 && Array.isArray(bills.json),
            'HTTP ' + bills.status + (Array.isArray(bills.json) ? ' n=' + bills.json.length : ''));
        var planHits = [];
        (Array.isArray(bills.json) ? bills.json : []).forEach(function (b) {
            var raw = b && b.items;
            var parsed = raw;
            if (typeof raw === 'string') {
                try { parsed = JSON.parse(raw); } catch (e) { parsed = []; }
            }
            (Array.isArray(parsed) ? parsed : []).forEach(function (it) {
                var d = String((it && (it.desc || it.item_name)) || '');
                if (/joyful yearly plan/i.test(d)) {
                    planHits.push({
                        patient_id: b.patient_id,
                        patient_no: b.patient_no,
                        bill_date: b.bill_date,
                        voided_at: b.voided_at,
                        desc: d
                    });
                }
            });
        });
        pass('API scan finds billed yearly plan lines', planHits.length >= 1,
            'hits=' + planHits.length);
        planHits.forEach(function (h) {
            if (!h.voided_at && h.patient_id && !apiMemberId) apiMemberId = h.patient_id;
            if (h.voided_at && h.patient_id && !apiVoidedId) apiVoidedId = h.patient_id;
        });
        if (apiMemberId) {
            var byPat = await restGet(sb.url, sb.key, 'bills',
                'select=id,patient_id,bill_date,voided_at,items&patient_id=eq.' +
                encodeURIComponent(apiMemberId));
            pass('hydrate-shaped patient_id plan query',
                byPat.status === 200 && Array.isArray(byPat.json) && byPat.json.length >= 1,
                'HTTP ' + byPat.status + (Array.isArray(byPat.json) ? ' n=' + byPat.json.length : ''));
        } else {
            pass('hydrate-shaped patient_id plan query', false, 'no active plan bill in latest 1000');
        }
    } catch (e) {
        pass('API probe', false, e && e.message);
    }

    console.log('\n=== CDP live page / Runtime.evaluate ===');
    var proc = null;
    var ws = null;
    try {
        if (!server) throw new Error('static server not up');
        if (!fs.existsSync(CHROME)) throw new Error('Chrome not found: ' + CHROME);
        var profile = path.join(os.tmpdir(), 'cs-yearly-plan-badge-cdp');
        try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) { /* ignore */ }
        fs.mkdirSync(profile, { recursive: true });
        var hosted = 'http://127.0.0.1:' + PAGE_PORT + '/index.html?_lr=' + EXPECTED_BUILD;
        proc = child_process.spawn(CHROME, [
            '--headless=new',
            '--remote-debugging-port=' + CDP_PORT,
            '--user-data-dir=' + profile,
            '--no-first-run',
            '--no-default-browser-check',
            '--disable-sync',
            '--window-size=1400,900',
            hosted
        ], { stdio: 'ignore' });
        await waitJson('http://127.0.0.1:' + CDP_PORT + '/json/version', 20000);
        var tabs = await waitJson('http://127.0.0.1:' + CDP_PORT + '/json/list', 8000);
        var page = (tabs || []).find(function (t) {
            return t.type === 'page' && String(t.url || '').indexOf('devtools://') < 0;
        });
        pass('CDP page target', !!page && !!page.webSocketDebuggerUrl, page && page.url);
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise(function (resolve, reject) {
            ws.addEventListener('open', resolve);
            ws.addEventListener('error', reject);
        });
        var cdp = new Cdp(ws);
        await cdp.call('Runtime.enable');
        await cdp.call('Page.enable');
        await cdp.call('Page.navigate', { url: hosted });
        await sleep(1800);
        var build = await cdp.js('window.__JSM_BUILD || ""');
        pass('Runtime.evaluate page BUILD', build === EXPECTED_BUILD, build);
        if (apiMemberId) {
            await cdp.js('window.__YEARLY_PLAN_SMOKE_MEMBER=' + JSON.stringify(apiMemberId) +
                ';window.__YEARLY_PLAN_SMOKE_VOIDED=' + JSON.stringify(apiVoidedId || '') + ';true');
        }
        var livePage = await cdp.js(PAGE_SCRIPT, true, 60000);
        pass('live page helpers ready', livePage && livePage.ready === true && livePage.build === EXPECTED_BUILD,
            livePage ? ('build=' + livePage.build) : 'none');
        if (livePage && livePage.ready) {
            pass('Runtime.evaluate active membership', livePage.active && livePage.active.active === true);
            pass('Runtime.evaluate expired membership', livePage.expired && livePage.expired.active === false);
            pass('Runtime.evaluate voided bill ignored', livePage.voided && livePage.voided.active === false);
            pass('Runtime.evaluate badge shows for active member', livePage.shown === true);
            pass('Runtime.evaluate badge hides after expiry', livePage.hiddenAfterExpiry === true);
            pass('Runtime.evaluate advanced search filter exists', livePage.filter === true);
            pass('Runtime.evaluate queue mark helper exists', livePage.queueMarks === true);
            pass('Runtime.evaluate queue and consultation hosts exist',
                livePage.queueBody === true && livePage.conBanner === true);
            if (apiMemberId) {
                pass('Runtime.evaluate real member badge from bills',
                    livePage.liveMember && livePage.liveMember.shown === true &&
                    livePage.liveMember.snap && livePage.liveMember.snap.active === true,
                    livePage.liveMember ? JSON.stringify(livePage.liveMember) : 'none');
                if (apiVoidedId) {
                    pass('Runtime.evaluate voided plan bill stays unmarked',
                        livePage.liveMember && livePage.liveMember.voidedHidden === true);
                }
            }
        }

        console.log('\n=== live :' + LIVE_PORT + ' page ===');
        try {
            var liveUrl = 'http://127.0.0.1:' + LIVE_PORT + '/index.html?_lr=' + EXPECTED_BUILD;
            await cdp.call('Page.navigate', { url: liveUrl });
            await sleep(1800);
            var liveBuild = await cdp.js('window.__JSM_BUILD || ""');
            pass('live :5500 BUILD', liveBuild === EXPECTED_BUILD, liveBuild);
            var liveFns = await cdp.js(
                '({plan: typeof YEARLY_PLAN, paint: YEARLY_PLAN && typeof YEARLY_PLAN.paint, filterSrc: typeof PatientAdvancedSearch})'
            );
            pass('live :5500 Runtime.evaluate helpers',
                liveFns && liveFns.plan === 'object' && liveFns.paint === 'function',
                JSON.stringify(liveFns));
            if (apiMemberId) {
                await cdp.js('window.__YEARLY_PLAN_SMOKE_MEMBER=' + JSON.stringify(apiMemberId) +
                    ';window.__YEARLY_PLAN_SMOKE_VOIDED=' + JSON.stringify(apiVoidedId || '') + ';true');
            }
            var livePaint = await cdp.js(PAGE_SCRIPT, true, 60000);
            pass('live :5500 badge and filter helpers',
                livePaint && livePaint.ready && livePaint.shown === true && livePaint.filter === true,
                livePaint ? JSON.stringify({
                    shown: livePaint.shown,
                    filter: livePaint.filter,
                    active: livePaint.active
                }) : 'none');
            if (apiMemberId) {
                pass('live :5500 real member badge from bills',
                    livePaint && livePaint.liveMember && livePaint.liveMember.shown === true &&
                    livePaint.liveMember.snap && livePaint.liveMember.snap.active === true,
                    livePaint && livePaint.liveMember ? JSON.stringify(livePaint.liveMember) : 'none');
            }
        } catch (e) {
            pass('live :5500 page', false, e && e.message ? e.message : String(e));
        }
    } catch (e) {
        pass('CDP live page', false, e && e.message ? e.message : String(e));
    } finally {
        try { if (ws) ws.close(); } catch (e) { /* ignore */ }
        try { if (proc) proc.kill(); } catch (e) { /* ignore */ }
        try { if (server) server.close(); } catch (e) { /* ignore */ }
    }

    console.log('\n=== result ===');
    if (fails.length) {
        console.log('FAILED ' + fails.length + '  ' + fails.join(' | '));
        process.exit(1);
    }
    console.log('SYNTAX + SMOKE + HTML + SPOT + API + CDP + LIVE PAGE ALL PASS');
})().catch(function (e) {
    console.error(e);
    process.exit(1);
});
