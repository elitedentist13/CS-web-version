/**
 * Current Queue remarks unpaid capsule sync with the bill payment panel.
 * Syntax / smoke / HTML / HTTP spot / API (read-only) / CDP Runtime.evaluate / live page.
 * Does not log in and does not write bills or payments.
 *
 * Run: node scripts/queue-unpaid-badge-smoke.js
 */
var fs = require('fs');
var http = require('http');
var path = require('path');
var vm = require('vm');
var child_process = require('child_process');
var os = require('os');

var root = path.resolve(__dirname, '..');
if (!fs.existsSync(path.join(root, 'app-appt.js'))) root = process.cwd();

var EXPECTED_BUILD = '20261224unpaid';
var LIVE_PORT = 5500;
var PAGE_PORT = 8824;
var CDP_PORT = 9388;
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

function extractFn(src, name) {
    var marker = 'function ' + name + '(';
    var start = src.indexOf(marker);
    if (start < 0) throw new Error('missing ' + name);
    var i = src.indexOf('{', start);
    var depth = 0;
    for (var j = i; j < src.length; j++) {
        if (src[j] === '{') depth++;
        else if (src[j] === '}') {
            depth--;
            if (depth === 0) return src.slice(start, j + 1);
        }
    }
    throw new Error('unclosed ' + name);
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
  while (Date.now() < deadline && typeof refreshApptUnpaidBadges !== 'function') await wait(100);
  if (typeof refreshApptUnpaidBadges !== 'function' ||
      typeof paintApptUnpaidBadgesFromCache !== 'function' ||
      typeof apptUnpaidSyncFromOpenBillPanel !== 'function' ||
      typeof apptUnpaidTotalFromBills !== 'function') {
    return { ready: false, build: window.__JSM_BUILD || '' };
  }

  const host = document.createElement('div');
  host.id = 'unpaidSmokeHost';
  host.innerHTML =
    '<div class="queue-remarks-preview-wrap">' +
      '<span class="appt-unpaid-badge appt-unpaid-badge--remarks" data-open-bill="1"' +
      ' data-patient-id="smoke-pid" data-patient-no="SMK001">HK$900.00</span>' +
    '</div>';
  document.body.appendChild(host);

  const prevId = Object.assign({}, apptUnpaidByPatientId);
  const prevNo = Object.assign({}, apptUnpaidByPatientNo);
  apptUnpaidByPatientId['smoke-pid'] = 250.5;
  apptUnpaidByPatientNo['SMK001'] = 250.5;
  paintApptUnpaidBadgesFromCache();
  const afterPartial = (host.querySelector('.appt-unpaid-badge') || {}).textContent || '';

  apptUnpaidByPatientId['smoke-pid'] = 0;
  apptUnpaidByPatientNo['SMK001'] = 0;
  paintApptUnpaidBadgesFromCache();
  const goneAfterPaid = !host.querySelector('.appt-unpaid-badge');

  host.innerHTML =
    '<div class="queue-remarks-preview-wrap">' +
      '<span class="appt-unpaid-badge appt-unpaid-badge--remarks" data-open-bill="1"' +
      ' data-patient-id="smoke-pid" data-patient-no="SMK001">HK$1.00</span>' +
    '</div>';

  const panel = document.getElementById('billPanel');
  const wasOpen = panel && panel.classList.contains('open');
  if (panel) panel.classList.add('open');
  const prevPatId = (typeof billPatId !== 'undefined') ? billPatId : null;
  const prevPatNo = (typeof billPatNo !== 'undefined') ? billPatNo : null;
  const prevHist = (typeof billHistoryCache !== 'undefined') ? billHistoryCache : null;
  billPatId = 'smoke-pid';
  billPatNo = 'SMK001';
  billHistoryCache = [
    { id: 'b1', balance: 120, voided_at: null },
    { id: 'b2', balance: 30.25, voided_at: null },
    { id: 'b3', balance: 80, voided_at: '2026-01-01T00:00:00Z' },
    { id: 'b4', balance: 0, voided_at: null }
  ];
  apptUnpaidSyncFromOpenBillPanel();
  const syncedText = (host.querySelector('.appt-unpaid-badge') || {}).textContent || '';
  const syncedTotal = apptUnpaidTotalFromBills(billHistoryCache);

  billHistoryCache = [{ id: 'b1', balance: 0, voided_at: null }];
  apptUnpaidSyncFromOpenBillPanel();
  const goneAfterPanelPaid = !host.querySelector('.appt-unpaid-badge');

  if (panel && !wasOpen) panel.classList.remove('open');
  billPatId = prevPatId;
  billPatNo = prevPatNo;
  billHistoryCache = prevHist;
  apptUnpaidByPatientId = prevId;
  apptUnpaidByPatientNo = prevNo;
  host.remove();

  return {
    ready: true,
    build: window.__JSM_BUILD || '',
    afterPartial: afterPartial,
    goneAfterPaid: goneAfterPaid,
    syncedText: syncedText,
    syncedTotal: syncedTotal,
    goneAfterPanelPaid: goneAfterPanelPaid,
    remarksCol: !!document.querySelector('#tab-queue .queue-remarks-col'),
    billPanel: !!document.getElementById('billPanel'),
    outstanding: !!document.getElementById('bdOutstandingAmt')
  };
})()`;

(async function main() {
    var apptSrc = read('app-appt.js');
    var idxSrc = read('index.html');
    var cssSrc = read('style.css');
    var appSrc = read('app.js');
    var rtSrc = read('app-realtime-sync.js');

    console.log('=== syntax: node --check ===');
    var syntaxFiles = [
        'app-appt.js',
        'app.js',
        'app-consultation.js',
        'app-realtime-sync.js',
        'scripts/queue-unpaid-badge-smoke.js'
    ];
    for (var si = 0; si < syntaxFiles.length; si++) {
        var sc = await nodeCheck(syntaxFiles[si]);
        pass('syntax ' + syntaxFiles[si], sc.ok, sc.detail || '');
    }

    console.log('\n=== smoke: source wiring ===');
    pass('queue remarks still render unpaid capsule',
        /apptUnpaidBadgeHtml\(q, 'appt-unpaid-badge--remarks'\)/.test(apptSrc));
    pass('hydrate reads unpaid bill balances',
        /function hydrateApptUnpaidBalances/.test(apptSrc) &&
        /\.gt\('balance', 0\.005\)/.test(apptSrc));
    pass('refreshApptUnpaidBadges rehydrates and repaints',
        /function refreshApptUnpaidBadges/.test(apptSrc) &&
        /hydrateApptUnpaidBalances\(list/.test(apptSrc) &&
        /paintApptUnpaidBadgesFromCache\(\)/.test(apptSrc));
    pass('open bill panel totals drive the capsule',
        /function apptUnpaidSyncFromOpenBillPanel/.test(apptSrc) &&
        /apptUnpaidTotalFromBills\(billHistoryCache\)/.test(apptSrc));
    pass('consultation-ar-refresh schedules capsule refresh',
        /addEventListener\('consultation-ar-refresh'[\s\S]{0,80}scheduleApptUnpaidBadgeRefresh/.test(apptSrc));
    pass('payment save syncs capsule from bill history cache',
        /b\.balance = newBalance;[\s\S]{0,280}apptUnpaidSyncFromOpenBillPanel/.test(apptSrc));
    pass('bill history load syncs capsule',
        /applyBillHistoryFilter\(\);[\s\S]{0,160}apptUnpaidSyncFromOpenBillPanel/.test(apptSrc));
    pass('closing bill panel refreshes unpaid capsules',
        /function closeBillPanel[\s\S]{0,700}scheduleApptUnpaidBadgeRefresh/.test(apptSrc));
    pass('payment finish still fires consultation-ar-refresh',
        /consultation-ar-refresh/.test(apptSrc));
    pass('realtime bill refresh still hydrates unpaid badges',
        /refreshApptUnpaidFromRealtime/.test(rtSrc) &&
        /hydrateApptUnpaidBalances/.test(rtSrc));

    console.log('\n=== unit: unpaid total from bill rows ===');
    var ctx = {
        console: console
    };
    vm.createContext(ctx);
    vm.runInContext(extractFn(apptSrc, 'apptUnpaidTotalFromBills'), ctx);
    pass('sums open balances and skips void / paid',
        ctx.apptUnpaidTotalFromBills([
            { balance: 120, voided_at: null },
            { balance: 30.25, voided_at: null },
            { balance: 80, voided_at: 'x' },
            { balance: 0, voided_at: null }
        ]) === 150.25);
    pass('empty list is zero', ctx.apptUnpaidTotalFromBills([]) === 0);

    console.log('\n=== HTML ===');
    pass('Current Queue remarks column exists',
        idxSrc.indexOf('id="tab-queue"') >= 0 &&
        idxSrc.indexOf('queue-remarks-col') >= 0 &&
        idxSrc.indexOf('id="queueBody"') >= 0);
    pass('bill panel and outstanding amount exist',
        idxSrc.indexOf('id="billPanel"') >= 0 &&
        idxSrc.indexOf('id="bdOutstandingAmt"') >= 0 &&
        idxSrc.indexOf('id="bdBalance"') >= 0);
    pass('consultation can return to Current Queue',
        idxSrc.indexOf('id="conBackQueueBtn"') >= 0);
    pass('index BUILD bumped',
        idxSrc.indexOf("BUILD = '" + EXPECTED_BUILD + "'") >= 0);
    pass('index cache-busts app-appt.js',
        idxSrc.indexOf("app-appt.js?v=" + EXPECTED_BUILD) >= 0);
    pass('remarks unpaid capsule CSS is present',
        cssSrc.indexOf('.appt-unpaid-badge--remarks') >= 0 &&
        cssSrc.indexOf('.appt-unpaid-badge {') >= 0);

    console.log('\n=== HTTP spot: live :' + LIVE_PORT + ' ===');
    var liveIdx = null;
    var liveJs = null;
    var liveCss = null;
    try {
        liveIdx = await httpGet(LIVE_PORT, '/index.html?unpaidcheck=1');
        liveJs = await httpGet(LIVE_PORT, '/app-appt.js?v=' + EXPECTED_BUILD);
        liveCss = await httpGet(LIVE_PORT, '/style.css?unpaidcheck=1');
    } catch (e) {
        pass('live server reachable', false, e && e.message);
    }
    if (liveIdx) {
        pass('GET /index.html', liveIdx.status === 200 && liveIdx.body.indexOf(EXPECTED_BUILD) >= 0,
            'HTTP ' + liveIdx.status);
        pass('served page still has Current Queue remarks',
            liveIdx.body.indexOf('queue-remarks-col') >= 0 &&
            liveIdx.body.indexOf('id="queueBody"') >= 0);
        pass('served page cache-busts app-appt.js',
            liveIdx.body.indexOf('app-appt.js?v=' + EXPECTED_BUILD) >= 0);
    }
    if (liveJs) {
        pass('GET /app-appt.js has unpaid refresh helpers',
            liveJs.status === 200 &&
            liveJs.body.indexOf('function refreshApptUnpaidBadges') >= 0 &&
            liveJs.body.indexOf('function apptUnpaidSyncFromOpenBillPanel') >= 0,
            'HTTP ' + liveJs.status);
    }
    if (liveCss) {
        pass('GET /style.css has remarks unpaid capsule',
            liveCss.status === 200 && liveCss.body.indexOf('.appt-unpaid-badge--remarks') >= 0,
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
        pass('static app-appt.js refresh helpers',
            stJs.status === 200 && stJs.body.indexOf('scheduleApptUnpaidBadgeRefresh') >= 0,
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
                    'select=id,patient_id,patient_no,balance,voided_at&patient_id=eq.' +
                    encodeURIComponent(pid) + '&balance=gt.0.005');
                pass('hydrate-shaped patient_id unpaid query',
                    byPat.status === 200 && Array.isArray(byPat.json),
                    'HTTP ' + byPat.status + (Array.isArray(byPat.json) ? ' n=' + byPat.json.length : ''));
            } else {
                pass('hydrate-shaped patient_id unpaid query', true, 'sample had no patient_id');
            }
        } else {
            pass('unpaid bill row has balance fields', true, 'no unpaid rows in probe window');
            pass('hydrate-shaped patient_id unpaid query', true, 'skipped');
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
        var profile = path.join(os.tmpdir(), 'cs-queue-unpaid-badge-cdp');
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
            pass('live: Current Queue remarks column in DOM', live.remarksCol === true);
            pass('live: bill panel outstanding nodes exist',
                live.billPanel === true && live.outstanding === true);
            pass('Runtime.evaluate partial payment repaints capsule',
                /250\.50/.test(String(live.afterPartial || '')),
                live.afterPartial);
            pass('Runtime.evaluate full payment removes capsule',
                live.goneAfterPaid === true);
            pass('Runtime.evaluate panel history total is 150.25',
                live.syncedTotal === 150.25, String(live.syncedTotal));
            pass('Runtime.evaluate capsule matches bill panel unpaid total',
                /150\.25/.test(String(live.syncedText || '')),
                live.syncedText);
            pass('Runtime.evaluate paid panel clears remarks capsule',
                live.goneAfterPanelPaid === true);
        }

        console.log('\n=== live :' + LIVE_PORT + ' page ===');
        var liveUrl = 'http://127.0.0.1:' + LIVE_PORT + '/index.html?_lr=' + EXPECTED_BUILD;
        await cdp.call('Page.navigate', { url: liveUrl });
        await sleep(1800);
        var liveBuild = await cdp.js('window.__JSM_BUILD || ""');
        pass('live :5500 BUILD', liveBuild === EXPECTED_BUILD, liveBuild);
        var liveFns = await cdp.js(
            '({refresh: typeof refreshApptUnpaidBadges, paint: typeof paintApptUnpaidBadgesFromCache, sync: typeof apptUnpaidSyncFromOpenBillPanel, remarks: !!document.querySelector("#tab-queue .queue-remarks-col")})'
        );
        pass('live :5500 Runtime.evaluate helpers',
            liveFns && liveFns.refresh === 'function' && liveFns.paint === 'function' &&
            liveFns.sync === 'function' && liveFns.remarks === true,
            JSON.stringify(liveFns));
        var livePaint = await cdp.js(PAGE_SCRIPT, true, 60000);
        pass('live :5500 capsule follows payment / panel totals',
            livePaint && livePaint.ready &&
            /250\.50/.test(String(livePaint.afterPartial || '')) &&
            livePaint.goneAfterPaid === true &&
            /150\.25/.test(String(livePaint.syncedText || '')) &&
            livePaint.goneAfterPanelPaid === true,
            livePaint ? JSON.stringify({
                afterPartial: livePaint.afterPartial,
                goneAfterPaid: livePaint.goneAfterPaid,
                syncedText: livePaint.syncedText,
                goneAfterPanelPaid: livePaint.goneAfterPanelPaid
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
