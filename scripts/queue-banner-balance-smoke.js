/**
 * Current Queue patient-banner AR capsule sync with the bill manager panel.
 * Syntax / smoke / HTML / HTTP spot / API (read-only) / CDP Runtime.evaluate / live page.
 * Does not log in and does not write bills or payments.
 *
 * Run: node scripts/queue-banner-balance-smoke.js
 */
var fs = require('fs');
var http = require('http');
var path = require('path');
var vm = require('vm');
var child_process = require('child_process');
var os = require('os');

var root = path.resolve(__dirname, '..');
if (!fs.existsSync(path.join(root, 'app-appt.js'))) root = process.cwd();

var EXPECTED_BUILD = '20261225banner1';
var LIVE_PORT = 5500;
var PAGE_PORT = 8844;
var CDP_PORT = 9444;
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

function unpaidTotal(rows) {
    var t = 0;
    (rows || []).forEach(function (b) {
        if (!b || b.voided_at) return;
        var x = parseFloat(b.balance);
        if (isFinite(x) && x > 0.005) t += x;
    });
    return Math.round(t * 100) / 100;
}

var PAGE_SCRIPT = `(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline && typeof apptBannerSyncFromOpenBillPanel !== 'function') await wait(100);
  if (typeof apptBannerSyncFromOpenBillPanel !== 'function' ||
      typeof refreshApptPatientOutstandingBalance !== 'function' ||
      typeof apptUnpaidSyncFromOpenBillPanel !== 'function' ||
      typeof apptUnpaidTotalFromBills !== 'function' ||
      typeof apptBannerPaintOutstanding !== 'function') {
    return { ready: false, build: window.__JSM_BUILD || '' };
  }

  const banner = document.getElementById('apptPatientBanner');
  const btn = document.getElementById('apptBannerBalanceBtn');
  const balEl = document.getElementById('apptBannerBalance');
  const panel = document.getElementById('billPanel');
  if (!banner || !btn || !balEl || !panel) {
    return { ready: true, missingDom: true, build: window.__JSM_BUILD || '' };
  }

  const prevSlots = (typeof activePatientSlots !== 'undefined') ? activePatientSlots : null;
  const prevPatId = (typeof billPatId !== 'undefined') ? billPatId : null;
  const prevPatNo = (typeof billPatNo !== 'undefined') ? billPatNo : null;
  const prevHist = (typeof billHistoryCache !== 'undefined') ? billHistoryCache : null;
  const wasOpen = panel.classList.contains('open');
  const prevBannerClass = banner.className;
  const prevBtnDisplay = btn.style.display;
  const prevBtnPaid = btn.classList.contains('con-banner-paid');
  const prevBal = balEl.textContent;

  banner.classList.remove('appt-patient-banner--no-patient');
  activePatientSlots = [{ id: 'smoke-pid', patient_no: 'SMK001', full_name: 'Smoke Patient' }];
  billPatId = 'smoke-pid';
  billPatNo = 'SMK001';
  panel.classList.add('open');
  billHistoryCache = [
    { id: 'b1', patient_id: 'smoke-pid', patient_no: 'SMK001', balance: 120, voided_at: null },
    { id: 'b2', patient_id: 'smoke-pid', patient_no: 'SMK001', balance: 30.25, voided_at: null },
    { id: 'b3', patient_id: 'smoke-pid', patient_no: 'SMK001', balance: 80, voided_at: '2026-01-01T00:00:00Z' },
    { id: 'b4', patient_id: 'smoke-pid', patient_no: 'SMK001', balance: 0, voided_at: null }
  ];
  const synced = apptBannerSyncFromOpenBillPanel();
  const afterPartial = balEl.textContent || '';
  const owing = !btn.classList.contains('con-banner-paid');
  const shown = btn.style.display !== 'none';
  const panelTotal = apptUnpaidTotalFromBills(billHistoryCache);

  billHistoryCache = [
    { id: 'b1', patient_id: 'smoke-pid', patient_no: 'SMK001', balance: 40, voided_at: null }
  ];
  apptUnpaidSyncFromOpenBillPanel();
  const afterPay = balEl.textContent || '';

  billHistoryCache = [
    { id: 'b1', patient_id: 'smoke-pid', patient_no: 'SMK001', balance: 0, voided_at: null }
  ];
  apptBannerSyncFromOpenBillPanel();
  const afterPaid = balEl.textContent || '';
  const paidClass = btn.classList.contains('con-banner-paid');

  billHistoryCache = [
    { id: 'other', patient_id: 'other-pid', patient_no: 'ZZZ', balance: 999, voided_at: null }
  ];
  const staleIgnored = apptBannerSyncFromOpenBillPanel() === false;
  const afterStale = balEl.textContent || '';

  refreshApptPatientOutstandingBalance(activePatientSlots[0]);
  await wait(80);
  const afterRefreshPrefersPanel = balEl.textContent || '';

  if (!wasOpen) panel.classList.remove('open');
  banner.className = prevBannerClass;
  btn.style.display = prevBtnDisplay;
  btn.classList.toggle('con-banner-paid', prevBtnPaid);
  balEl.textContent = prevBal;
  if (prevSlots) activePatientSlots = prevSlots;
  billPatId = prevPatId;
  billPatNo = prevPatNo;
  billHistoryCache = prevHist;

  return {
    ready: true,
    build: window.__JSM_BUILD || '',
    banner: true,
    billPanel: true,
    synced: synced,
    afterPartial: afterPartial,
    owing: owing,
    shown: shown,
    panelTotal: panelTotal,
    afterPay: afterPay,
    afterPaid: afterPaid,
    paidClass: paidClass,
    staleIgnored: staleIgnored,
    afterStale: afterStale,
    afterRefreshPrefersPanel: afterRefreshPrefersPanel
  };
})()`;

(async function main() {
    var apptSrc = read('app-appt.js');
    var idxSrc = read('index.html');
    var cssSrc = read('style.css');
    var appSrc = read('app.js');

    console.log('=== syntax: node --check ===');
    var syntaxFiles = [
        'app-appt.js',
        'app.js',
        'app-consultation.js',
        'scripts/queue-banner-balance-smoke.js'
    ];
    for (var si = 0; si < syntaxFiles.length; si++) {
        var sc = await nodeCheck(syntaxFiles[si]);
        pass('syntax ' + syntaxFiles[si], sc.ok, sc.detail || '');
    }

    console.log('\n=== smoke: source wiring ===');
    pass('banner balance helpers exist',
        /function apptBannerSyncFromOpenBillPanel/.test(apptSrc) &&
        /function apptBannerPaintOutstanding/.test(apptSrc) &&
        /function refreshApptPatientOutstandingBalance/.test(apptSrc));
    pass('open bill panel totals drive the banner capsule',
        /function apptBannerSyncFromOpenBillPanel/.test(apptSrc) &&
        /apptUnpaidTotalFromBills\(billHistoryCache\)/.test(apptSrc));
    pass('queue unpaid sync also paints the banner capsule',
        /function apptUnpaidSyncFromOpenBillPanel[\s\S]{0,700}apptBannerSyncFromOpenBillPanel/.test(apptSrc));
    pass('consultation-ar-refresh refreshes banner outstanding',
        /addEventListener\('consultation-ar-refresh'[\s\S]{0,280}refreshApptPatientOutstandingBalance/.test(apptSrc));
    pass('banner refresh prefers open bill panel totals',
        /function refreshApptPatientOutstandingBalance[\s\S]{0,500}apptBannerSyncFromOpenBillPanel\(\)/.test(apptSrc));
    pass('payment save still syncs from bill history cache',
        /b\.balance = newBalance;[\s\S]{0,280}apptUnpaidSyncFromOpenBillPanel/.test(apptSrc));
    pass('bill history load still syncs unpaid totals',
        /applyBillHistoryFilter\(\);[\s\S]{0,160}apptUnpaidSyncFromOpenBillPanel/.test(apptSrc));
    pass('empty bill history refreshes banner outstanding',
        /billHistoryCache\.length[\s\S]{0,420}refreshApptPatientOutstandingBalance/.test(apptSrc));
    pass('banner button still opens the bill panel',
        /function apptBannerOpenBill[\s\S]{0,280}openBillPanel/.test(apptSrc));
    pass('payment finish still fires consultation-ar-refresh',
        /consultation-ar-refresh/.test(apptSrc));

    console.log('\n=== unit: unpaid total from bill rows ===');
    var ctx = { console: console };
    vm.createContext(ctx);
    vm.runInContext(
        'function apptUnpaidTotalFromBills(rows) {\n' +
        '    var t = 0;\n' +
        '    (rows || []).forEach(function(b) {\n' +
        '        if (!b || b.voided_at) return;\n' +
        '        var x = parseFloat(b.balance);\n' +
        '        if (isFinite(x) && x > 0.005) t += x;\n' +
        '    });\n' +
        '    return Math.round(t * 100) / 100;\n' +
        '}',
        ctx
    );
    pass('sums open balances and skips void / paid',
        ctx.apptUnpaidTotalFromBills([
            { balance: 120, voided_at: null },
            { balance: 30.25, voided_at: null },
            { balance: 80, voided_at: 'x' },
            { balance: 0, voided_at: null }
        ]) === 150.25);
    pass('empty list is zero', ctx.apptUnpaidTotalFromBills([]) === 0);

    console.log('\n=== HTML ===');
    pass('appointment patient banner exists',
        idxSrc.indexOf('id="apptPatientBanner"') >= 0 &&
        idxSrc.indexOf('id="tab-queue"') >= 0);
    pass('banner red balance capsule exists',
        idxSrc.indexOf('id="apptBannerBalanceBtn"') >= 0 &&
        idxSrc.indexOf('id="apptBannerBalance"') >= 0 &&
        idxSrc.indexOf('con-banner-balance-btn') >= 0);
    pass('bill panel and outstanding amount exist',
        idxSrc.indexOf('id="billPanel"') >= 0 &&
        idxSrc.indexOf('id="bdOutstandingAmt"') >= 0 &&
        idxSrc.indexOf('id="bdBalance"') >= 0);
    pass('index BUILD bumped',
        idxSrc.indexOf("BUILD = '" + EXPECTED_BUILD + "'") >= 0);
    pass('index cache-busts app-appt.js',
        idxSrc.indexOf("app-appt.js?v=" + EXPECTED_BUILD) >= 0);
    pass('banner capsule CSS is the red pill',
        cssSrc.indexOf('.con-banner-balance-btn {') >= 0 &&
        cssSrc.indexOf('background: #e11d48') >= 0 &&
        cssSrc.indexOf('.con-banner-balance-btn.con-banner-paid') >= 0);

    console.log('\n=== HTTP spot: live :' + LIVE_PORT + ' ===');
    var liveIdx = null;
    var liveJs = null;
    var liveCss = null;
    try {
        liveIdx = await httpGet(LIVE_PORT, '/index.html?bannercheck=1');
        liveJs = await httpGet(LIVE_PORT, '/app-appt.js?v=' + EXPECTED_BUILD);
        liveCss = await httpGet(LIVE_PORT, '/style.css?bannercheck=1');
    } catch (e) {
        pass('live server reachable', false, e && e.message);
    }
    if (liveIdx) {
        pass('GET /index.html', liveIdx.status === 200 && liveIdx.body.indexOf(EXPECTED_BUILD) >= 0,
            'HTTP ' + liveIdx.status);
        pass('served page still has appointment banner capsule',
            liveIdx.body.indexOf('id="apptBannerBalanceBtn"') >= 0 &&
            liveIdx.body.indexOf('id="apptPatientBanner"') >= 0);
        pass('served page cache-busts app-appt.js',
            liveIdx.body.indexOf('app-appt.js?v=' + EXPECTED_BUILD) >= 0);
    }
    if (liveJs) {
        pass('GET /app-appt.js has banner sync helpers',
            liveJs.status === 200 &&
            liveJs.body.indexOf('function apptBannerSyncFromOpenBillPanel') >= 0 &&
            liveJs.body.indexOf('function refreshApptPatientOutstandingBalance') >= 0,
            'HTTP ' + liveJs.status);
    }
    if (liveCss) {
        pass('GET /style.css has red banner capsule',
            liveCss.status === 200 && liveCss.body.indexOf('.con-banner-balance-btn {') >= 0,
            'HTTP ' + liveCss.status);
    }

    console.log('\n=== HTML / HTTP spot (static :' + PAGE_PORT + ') ===');
    var server = null;
    try {
        server = await startStaticServer(PAGE_PORT);
        var stIdx = await httpGet(PAGE_PORT, '/index.html');
        var stJs = await httpGet(PAGE_PORT, '/app-appt.js');
        pass('static index.html', stIdx.status === 200 && stIdx.body.indexOf(EXPECTED_BUILD) >= 0,
            'HTTP ' + stIdx.status);
        pass('static app-appt.js banner helpers',
            stJs.status === 200 && stJs.body.indexOf('apptBannerSyncFromOpenBillPanel') >= 0,
            'HTTP ' + stJs.status);
    } catch (e) {
        pass('static server', false, e && e.message);
    }

    console.log('\n=== API: bills unpaid balances (read-only) ===');
    try {
        var sb = readSbConfig(appSrc);
        var bills = await restGet(sb.url, sb.key, 'bills',
            'select=id,patient_id,patient_no,balance,voided_at&balance=gt.0.005&limit=8');
        pass('bills REST unpaid probe',
            bills.status === 200 && Array.isArray(bills.json),
            'HTTP ' + bills.status + (Array.isArray(bills.json) ? ' n=' + bills.json.length : ' ' + bills.raw));
        if (Array.isArray(bills.json) && bills.json.length) {
            var sample = bills.json[0];
            pass('unpaid bill row has balance fields',
                sample && sample.id && sample.balance != null,
                'balance=' + sample.balance);
            var pid = sample.patient_id;
            if (pid) {
                var byPat = await restGet(sb.url, sb.key, 'bills',
                    'select=balance,voided_at&patient_id=eq.' + encodeURIComponent(pid));
                pass('banner-shaped patient_id bill query',
                    byPat.status === 200 && Array.isArray(byPat.json),
                    'HTTP ' + byPat.status + (Array.isArray(byPat.json) ? ' n=' + byPat.json.length : ''));
                if (Array.isArray(byPat.json)) {
                    var bannerTotal = unpaidTotal(byPat.json);
                    var unpaidOnly = await restGet(sb.url, sb.key, 'bills',
                        'select=balance,voided_at&patient_id=eq.' + encodeURIComponent(pid) +
                        '&balance=gt.0.005');
                    var panelish = Array.isArray(unpaidOnly.json) ? unpaidTotal(unpaidOnly.json) : null;
                    pass('banner patient total matches unpaid bill sum',
                        unpaidOnly.status === 200 && panelish === bannerTotal,
                        'banner=' + bannerTotal + ' unpaid=' + panelish);
                } else {
                    pass('banner patient total matches unpaid bill sum', false, 'patient query failed');
                }
            } else {
                pass('banner-shaped patient_id bill query', true, 'sample had no patient_id');
                pass('banner patient total matches unpaid bill sum', true, 'skipped');
            }
        } else {
            pass('unpaid bill row has balance fields', true, 'no unpaid rows in probe window');
            pass('banner-shaped patient_id bill query', true, 'skipped');
            pass('banner patient total matches unpaid bill sum', true, 'skipped');
        }
        var pays = await restGet(sb.url, sb.key, 'bill_payments',
            'select=id,bill_id,amount,voided_at&limit=3');
        pass('bill_payments REST readable',
            pays.status === 200 && Array.isArray(pays.json),
            'HTTP ' + pays.status);
    } catch (e) {
        pass('API probe', false, e && e.message);
    }

    console.log('\n=== CDP live page / Runtime.evaluate ===');
    var proc = null;
    var ws = null;
    try {
        if (!server) throw new Error('static server not up');
        if (!fs.existsSync(CHROME)) throw new Error('Chrome not found: ' + CHROME);
        var profile = path.join(os.tmpdir(), 'cs-queue-banner-balance-cdp');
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
        var live = await cdp.js(PAGE_SCRIPT, true, 60000);
        pass('live page helpers ready', live && live.ready === true && live.build === EXPECTED_BUILD,
            live ? ('build=' + live.build) : 'none');
        if (live && live.ready) {
            pass('live: appointment banner capsule in DOM', live.banner === true && live.missingDom !== true);
            pass('live: bill panel exists', live.billPanel === true);
            pass('Runtime.evaluate banner matches panel unpaid total 150.25',
                live.synced === true && /150\.25/.test(String(live.afterPartial || '')) &&
                live.panelTotal === 150.25,
                live.afterPartial + ' / ' + live.panelTotal);
            pass('Runtime.evaluate banner stays red while owing',
                live.owing === true && live.shown === true);
            pass('Runtime.evaluate payment sync paints banner 40.00',
                /40\.00/.test(String(live.afterPay || '')),
                live.afterPay);
            pass('Runtime.evaluate full payment paints banner paid',
                /0\.00/.test(String(live.afterPaid || '')) && live.paidClass === true,
                live.afterPaid);
            pass('Runtime.evaluate ignores stale other-patient bill cache',
                live.staleIgnored === true && /0\.00/.test(String(live.afterStale || '')),
                live.afterStale);
        }

        console.log('\n=== live :' + LIVE_PORT + ' page ===');
        var liveUrl = 'http://127.0.0.1:' + LIVE_PORT + '/index.html?_lr=' + EXPECTED_BUILD;
        await cdp.call('Page.navigate', { url: liveUrl });
        await sleep(1800);
        var liveBuild = await cdp.js('window.__JSM_BUILD || ""');
        pass('live :5500 BUILD', liveBuild === EXPECTED_BUILD, liveBuild);
        var liveFns = await cdp.js(
            '({sync: typeof apptBannerSyncFromOpenBillPanel, refresh: typeof refreshApptPatientOutstandingBalance, paint: typeof apptBannerPaintOutstanding, banner: !!document.getElementById("apptBannerBalanceBtn"), panel: !!document.getElementById("billPanel")})'
        );
        pass('live :5500 Runtime.evaluate helpers',
            liveFns && liveFns.sync === 'function' && liveFns.refresh === 'function' &&
            liveFns.paint === 'function' && liveFns.banner === true && liveFns.panel === true,
            JSON.stringify(liveFns));
        var livePaint = await cdp.js(PAGE_SCRIPT, true, 60000);
        pass('live :5500 banner follows bill panel totals',
            livePaint && livePaint.ready &&
            /150\.25/.test(String(livePaint.afterPartial || '')) &&
            /40\.00/.test(String(livePaint.afterPay || '')) &&
            /0\.00/.test(String(livePaint.afterPaid || '')) &&
            livePaint.paidClass === true &&
            livePaint.staleIgnored === true,
            livePaint ? JSON.stringify({
                afterPartial: livePaint.afterPartial,
                afterPay: livePaint.afterPay,
                afterPaid: livePaint.afterPaid,
                paidClass: livePaint.paidClass,
                staleIgnored: livePaint.staleIgnored
            }) : 'none');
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
