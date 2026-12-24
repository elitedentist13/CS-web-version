/**
 * Patient directory: click a filled active-patient card to fill #searchInput
 * and fetch that patient.
 * Syntax / smoke / HTML / HTTP spot / API (read-only) / CDP Runtime.evaluate / live page.
 * Does not log in and does not write patients.
 *
 * Run: node scripts/patient-dir-card-search-smoke.js
 */
var fs = require('fs');
var http = require('http');
var path = require('path');
var vm = require('vm');
var child_process = require('child_process');
var os = require('os');

var root = path.resolve(__dirname, '..');
if (!fs.existsSync(path.join(root, 'app-patient.js'))) root = process.cwd();

var EXPECTED_BUILD = '20261224patcard1';
var LIVE_PORT = 5500;
var PAGE_PORT = 8828;
var CDP_PORT = 9392;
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
  while (Date.now() < deadline && typeof searchPatientDirFromActiveCard !== 'function') await wait(100);
  const search = document.getElementById('searchInput');
  const card0 = document.getElementById('activePatientCard0');
  const card1 = document.getElementById('activePatientCard1');
  const stack = document.getElementById('activePatientStack');
  const qNo = typeof patientDirSearchTextFromPatient === 'function'
    ? patientDirSearchTextFromPatient({ patient_no: '001003', chinese_name: '吳佩貞', full_name: 'NG PUI CHING' })
    : '';
  const qName = typeof patientDirSearchTextFromPatient === 'function'
    ? patientDirSearchTextFromPatient({ chinese_name: '吳佩貞', full_name: 'NG PUI CHING' })
    : '';
  return {
    ready: typeof searchPatientDirFromActiveCard === 'function',
    build: window.__JSM_BUILD || '',
    search: !!search,
    card0: !!card0,
    card1: !!card1,
    stack: !!stack,
    apply: typeof applyPatientDirSearchQuery === 'function',
    textFrom: typeof patientDirSearchTextFromPatient === 'function',
    qNo: qNo,
    qName: qName,
    boundHint: !!(stack && stack.dataset),
    dirSearchFn: String(searchPatientDirFromActiveCard || ''),
    clickSrc: String(bindActivePatientCardOnce || '')
  };
})()`;

(async function main() {
    console.log('=== syntax ===');
    var files = [
        'app-patient.js',
        'app.js',
        'app-i18n-extra.js',
        'scripts/patient-dir-card-search-smoke.js'
    ];
    for (var i = 0; i < files.length; i++) {
        var chk = await nodeCheck(files[i]);
        pass('syntax ' + files[i], chk.ok, chk.detail);
    }
    try {
        new vm.Script(read('index.html').indexOf('<html') >= 0 ? '1' : '0');
        pass('index.html readable', true);
    } catch (e) {
        pass('index.html readable', false, e.message);
    }
    var css = read('style.css').replace(/\/\*[\s\S]*?\*\//g, '');
    var open = (css.match(/{/g) || []).length;
    var close = (css.match(/}/g) || []).length;
    pass('style.css braces balance', open === close, open + '/' + close);

    console.log('\n=== smoke / search text ===');
    var pat = read('app-patient.js');
    var sandbox = {};
    vm.createContext(sandbox);
    vm.runInContext(extractFn(pat, 'patientDirSearchTextFromPatient'), sandbox);
    pass('prefers patient_no',
        sandbox.patientDirSearchTextFromPatient({
            patient_no: '001003', chinese_name: '吳佩貞', full_name: 'NG PUI CHING'
        }) === '001003');
    pass('falls back to Chinese name',
        sandbox.patientDirSearchTextFromPatient({
            chinese_name: '吳佩貞', full_name: 'NG PUI CHING'
        }) === '吳佩貞');
    pass('falls back to English name',
        sandbox.patientDirSearchTextFromPatient({ full_name: 'NG PUI CHING' }) === 'NG PUI CHING');
    pass('falls back to phone',
        sandbox.patientDirSearchTextFromPatient({ phone_number: '91234567' }) === '91234567');
    pass('empty patient yields empty query',
        sandbox.patientDirSearchTextFromPatient(null) === '');

    console.log('\n=== HTML ===');
    var html = read('index.html');
    var appJs = read('app.js');
    var i18n = read('app-i18n-extra.js');
    var cssSrc = read('style.css');
    pass('index BUILD bumped', html.indexOf("var BUILD = '" + EXPECTED_BUILD + "'") >= 0);
    pass('index cache-busts app.js', html.indexOf("'app.js?v=" + EXPECTED_BUILD + "'") >= 0);
    pass('index cache-busts app-patient.js', html.indexOf("'app-patient.js?v=" + EXPECTED_BUILD + "'") >= 0);
    pass('directory search box exists', html.indexOf('id="searchInput"') >= 0);
    pass('active patient cards exist',
        html.indexOf('id="activePatientCard0"') >= 0 && html.indexOf('id="activePatientCard1"') >= 0);
    pass('patient section exists', html.indexOf('id="patientSection"') >= 0);

    console.log('\n=== spot: source wiring ===');
    pass('searchPatientDirFromActiveCard exists', /function searchPatientDirFromActiveCard\(/.test(pat));
    pass('card search fills searchInput and fetches',
        /applyPatientDirSearchQuery\(q, p\.id\)/.test(pat) &&
        /fetchPatients\(\{ resetPage: true, clearAdv: true \}\)/.test(pat));
    pass('card search stays on patient section',
        /sectionVisible\('patientSection'\)/.test(pat));
    pass('missed clinic filter retries as All',
        /patientDirEnsurePatientId/.test(pat) && /cf\.value = ''/.test(pat));
    pass('card click bound on activePatientStack',
        /stack\.dataset\.dirSearchBound/.test(appJs) &&
        /searchPatientDirFromActiveCard\(p\)/.test(appJs));
    pass('copy and clear clicks are ignored',
        /data-act="copy-phone"/.test(appJs) && /data-act="clear-slot"/.test(appJs));
    pass('patient section marks dock for card search',
        /active-patient-dock--dir-search/.test(appJs) &&
        /active-patient-dock--dir-search/.test(cssSrc));
    pass('i18n has card search title', /activePatient\.searchDirTitle/.test(i18n));

    console.log('\n=== HTTP spot: live :' + LIVE_PORT + ' ===');
    try {
        var liveIdx = await httpGet(LIVE_PORT, '/index.html?patcard=1');
        var livePat = await httpGet(LIVE_PORT, '/app-patient.js?v=' + EXPECTED_BUILD);
        var liveApp = await httpGet(LIVE_PORT, '/app.js?v=' + EXPECTED_BUILD);
        var liveCss = await httpGet(LIVE_PORT, '/style.css?patcard=1');
        pass('GET /index.html', liveIdx.status === 200 && liveIdx.body.indexOf(EXPECTED_BUILD) >= 0,
            'HTTP ' + liveIdx.status);
        pass('GET /app-patient.js has card search',
            livePat.status === 200 && livePat.body.indexOf('function searchPatientDirFromActiveCard') >= 0,
            'HTTP ' + livePat.status);
        pass('GET /app.js binds card click search',
            liveApp.status === 200 && liveApp.body.indexOf('dirSearchBound') >= 0,
            'HTTP ' + liveApp.status);
        pass('GET /style.css has dir-search cursor',
            liveCss.status === 200 && liveCss.body.indexOf('.active-patient-dock--dir-search') >= 0,
            'HTTP ' + liveCss.status);
    } catch (e) {
        pass('live server reachable', false, e && e.message);
    }

    var server = null;
    try {
        server = await startStaticServer(PAGE_PORT);
        var stIdx = await httpGet(PAGE_PORT, '/index.html');
        var stPat = await httpGet(PAGE_PORT, '/app-patient.js');
        pass('static index.html', stIdx.status === 200 && stIdx.body.indexOf(EXPECTED_BUILD) >= 0,
            'HTTP ' + stIdx.status);
        pass('static app-patient.js',
            stPat.status === 200 && stPat.body.indexOf('searchPatientDirFromActiveCard') >= 0,
            'HTTP ' + stPat.status);
    } catch (e) {
        pass('static server', false, e && e.message);
    }

    console.log('\n=== API: patient 001003 (read-only) ===');
    var apiPatient = null;
    try {
        var sb = readSbConfig(read('app.js'));
        var row = await restGet(sb.url, sb.key, 'patients',
            'select=id,patient_no,full_name,chinese_name,phone_number,clinic_tag&patient_no=eq.001003&limit=1');
        pass('patients REST readable',
            row.status === 200 && Array.isArray(row.json),
            'HTTP ' + row.status);
        apiPatient = Array.isArray(row.json) && row.json[0] ? row.json[0] : null;
        pass('API finds 001003',
            !!(apiPatient && apiPatient.id && String(apiPatient.patient_no) === '001003'),
            apiPatient ? (apiPatient.full_name || apiPatient.chinese_name || '') : (row.raw || 'none'));
        if (apiPatient) {
            var byId = await restGet(sb.url, sb.key, 'patients',
                'select=id,patient_no,full_name,chinese_name&id=eq.' + encodeURIComponent(apiPatient.id));
            pass('hydrate-shaped patient id query',
                byId.status === 200 && Array.isArray(byId.json) && byId.json[0] &&
                String(byId.json[0].patient_no) === '001003',
                'HTTP ' + byId.status);
            var searchShape = await restGet(sb.url, sb.key, 'patients',
                'select=id,patient_no,full_name,chinese_name&patient_no=ilike.*001003*&limit=8');
            pass('directory-shaped patient_no search',
                searchShape.status === 200 && Array.isArray(searchShape.json) &&
                searchShape.json.some(function (p) { return String(p.patient_no) === '001003'; }),
                'HTTP ' + searchShape.status + ' n=' +
                (Array.isArray(searchShape.json) ? searchShape.json.length : 0));
        }
    } catch (e) {
        pass('API probe', false, e && e.message);
    }

    console.log('\n=== CDP Runtime.evaluate ===');
    var proc = null;
    var ws = null;
    try {
        if (!server) throw new Error('static server not up');
        if (!fs.existsSync(CHROME)) throw new Error('Chrome not found: ' + CHROME);
        var profile = path.join(os.tmpdir(), 'cs-patient-dir-card-search-cdp');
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
        var livePage = await cdp.js(PAGE_SCRIPT, true, 60000);
        pass('Runtime.evaluate helpers ready',
            livePage && livePage.ready === true && livePage.build === EXPECTED_BUILD,
            livePage ? ('build=' + livePage.build) : 'none');
        if (livePage && livePage.ready) {
            pass('Runtime.evaluate search box and cards exist',
                livePage.search && livePage.card0 && livePage.card1 && livePage.stack);
            pass('Runtime.evaluate search text prefers 001003', livePage.qNo === '001003', livePage.qNo);
            pass('Runtime.evaluate search text falls back to Chinese name', livePage.qName === '吳佩貞', livePage.qName);
            pass('Runtime.evaluate card search function loaded',
                /patientSection/.test(livePage.dirSearchFn || '') &&
                /applyPatientDirSearchQuery/.test(livePage.dirSearchFn || ''));
            pass('Runtime.evaluate click binder loaded',
                /dirSearchBound/.test(livePage.clickSrc || '') &&
                /searchPatientDirFromActiveCard/.test(livePage.clickSrc || ''));
        }

        console.log('\n=== live :' + LIVE_PORT + ' page ===');
        try {
            var liveUrl = 'http://127.0.0.1:' + LIVE_PORT + '/index.html?_lr=' + EXPECTED_BUILD;
            await cdp.call('Page.navigate', { url: liveUrl });
            await sleep(1800);
            var liveBuild = await cdp.js('window.__JSM_BUILD || ""');
            pass('live :5500 BUILD', liveBuild === EXPECTED_BUILD, liveBuild);
            var liveFns = await cdp.js(
                '({search: typeof searchPatientDirFromActiveCard, apply: typeof applyPatientDirSearchQuery, text: typeof patientDirSearchTextFromPatient, bind: typeof bindActivePatientCardOnce})'
            );
            pass('live :5500 Runtime.evaluate helpers',
                liveFns && liveFns.search === 'function' && liveFns.apply === 'function' &&
                liveFns.text === 'function' && liveFns.bind === 'function',
                JSON.stringify(liveFns));
            var liveEval = await cdp.js(PAGE_SCRIPT, true, 60000);
            pass('live :5500 card search helpers',
                liveEval && liveEval.ready && liveEval.qNo === '001003' && liveEval.search === true,
                liveEval ? JSON.stringify({
                    ready: liveEval.ready,
                    qNo: liveEval.qNo,
                    search: liveEval.search,
                    card0: liveEval.card0
                }) : 'none');
        } catch (e) {
            pass('live :5500 page', false, e && e.message ? e.message : String(e));
        }
    } catch (e) {
        pass('CDP Runtime.evaluate', false, e && e.message ? e.message : String(e));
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
