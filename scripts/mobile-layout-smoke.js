/**
 * Phone layout edit: syntax, smoke, HTML, spot, API, CDP Runtime.evaluate and live page.
 * The CDP behaviour checks use a fake backend. The API layer only reads one id per
 * table from the real one, and the live page is opened but never logged in to.
 *
 * Run: node scripts/mobile-layout-smoke.js
 * Desktop before/after comparison is separate: node scripts/desktop-compare.js
 */
var fs = require('fs');
var http = require('http');
var https = require('https');
var path = require('path');
var os = require('os');
var vm = require('vm');
var child_process = require('child_process');

var root = path.resolve(__dirname, '..');
var BUILD = '20261224mobile8';
var LIVE_PORT = 5500;
var CDP = 9430;
var CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
var fails = [];
var total = 0;

function read(f) { return fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n'); }
function atHead(f) { return child_process.execFileSync('git', ['show', 'HEAD:' + f], { cwd: root, maxBuffer: 64 * 1024 * 1024 }).toString().replace(/\r\n/g, '\n'); }
function pass(name, ok, detail) {
    total++;
    console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail !== undefined ? '  —  ' + detail : ''));
    if (!ok) fails.push(name);
}
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function get(url, headers) {
    return new Promise(function (resolve) {
        var lib = url.indexOf('https') === 0 ? https : http;
        var req = lib.get(url, { headers: headers || {} }, function (r) {
            var chunks = [];
            r.on('data', function (c) { chunks.push(c); });
            r.on('end', function () { resolve({ status: r.statusCode, type: r.headers['content-type'] || '', body: Buffer.concat(chunks).toString() }); });
        });
        req.on('error', function (e) { resolve({ status: 0, type: '', body: e.message }); });
        req.setTimeout(20000, function () { req.destroy(new Error('timeout')); });
    });
}
function runAudit(extra) {
    var a = [path.join(__dirname, 'mobile-mock-audit.js')].concat(extra);
    var out = child_process.spawnSync(process.execPath, a, { cwd: root, encoding: 'utf8', timeout: 240000, maxBuffer: 32 * 1024 * 1024 }).stdout || '';
    return out.split('\n').filter(function (l) { return l.charAt(0) === '{'; }).map(function (l) { return JSON.parse(l); });
}
/* Rules that sit outside every @media block, comments removed. */
function topLevelRules(css) {
    var s = css.replace(/\/\*[\s\S]*?\*\//g, ''), depth = 0, start = 0, out = [], head = '';
    for (var i = 0; i < s.length; i++) {
        if (s[i] === '{') { if (depth === 0) head = s.slice(start, i).trim(); depth++; }
        else if (s[i] === '}') { depth--; if (depth === 0) { if (head.charAt(0) !== '@') out.push(head.replace(/\s+/g, ' ')); start = i + 1; } }
    }
    return out;
}

function syntax() {
    console.log('=== syntax ===');
    ['app-mobile.js', 'app.js', 'scripts/mobile-mock-audit.js', 'scripts/desktop-compare.js', 'scripts/mobile-layout-smoke.js'].forEach(function (f) {
        var r = child_process.spawnSync(process.execPath, ['--check', f], { cwd: root, encoding: 'utf8' });
        pass('node --check ' + f, r.status === 0, r.status === 0 ? undefined : r.stderr.split('\n')[0]);
    });
    ['scripts/mobile-behaviour-steps.js', 'scripts/desktop-behaviour-steps.js'].forEach(function (f) {
        var ok = true;
        try { new vm.Script('(async function(){' + read(f) + '})'); } catch (e) { ok = e.message; }
        pass('parses ' + f, ok === true);
    });
    var json = null;
    try { json = JSON.parse(read('manifest.webmanifest')); } catch (e) {}
    pass('manifest.webmanifest is valid JSON', !!json);
    var css = read('style-mobile.css').replace(/\/\*[\s\S]*?\*\//g, '');
    var open = (css.match(/{/g) || []).length, close = (css.match(/}/g) || []).length;
    pass('style-mobile.css braces balance', open === close, open + '/' + close);
}

function smoke() {
    console.log('\n=== smoke ===');
    var app = read('app.js');
    var fn = app.match(/function isActivePatientDockCollapsed\(\) \{[\s\S]*?\n\}/)[0];
    function collapsed(width, stored) {
        var box = { window: { innerWidth: width }, localStorage: { getItem: function () { return stored; } }, ACTIVE_PATIENT_COLLAPSE_LS: 'k' };
        return vm.runInNewContext(fn + '; isActivePatientDockCollapsed()', box);
    }
    pass('patient dock: desktop starts expanded, as before', collapsed(1280, null) === false && collapsed(768, null) === false);
    pass('patient dock: phone starts collapsed', collapsed(390, null) === true);
    pass('patient dock: saved choice wins', collapsed(390, '0') === false && collapsed(1280, '1') === true);

    var mobile = read('app-mobile.js');
    function boot(isPhone) {
        var touched = [];
        var listeners = {};
        var doc = {
            readyState: 'complete',
            body: { classList: { toggle: function () {}, contains: function () { return false; } }, appendChild: function () { touched.push('appendChild'); } },
            getElementById: function () { return null; },
            querySelector: function () { return null; },
            querySelectorAll: function () { return []; },
            createElement: function () {
                touched.push('createElement');
                return { setAttribute: function () {}, appendChild: function () {}, addEventListener: function () {} };
            },
            addEventListener: function (t) { touched.push('listen:' + t); }
        };
        var box = {
            document: doc,
            MutationObserver: function () { touched.push('observer'); return { observe: function () {} }; },
            setTimeout: function () {}, Set: Set, Array: Array, history: { state: null, pushState: function () {} },
            window: {
                matchMedia: function () { return { matches: isPhone, addEventListener: function (t, f) { listeners[t] = f; } }; },
                addEventListener: function () {}
            }
        };
        vm.runInNewContext(mobile, box);
        return { touched: touched, watchesResize: !!listeners.change };
    }
    var desk = boot(false), phone = boot(true);
    pass('app-mobile.js does nothing on desktop', desk.touched.length === 0, desk.touched.join(',') || 'no DOM work');
    pass('app-mobile.js starts if the window narrows later', desk.watchesResize);
    pass('app-mobile.js builds the tab bar on a phone', phone.touched.indexOf('createElement') >= 0);
    pass('app-mobile.js makes no data calls', !/\bSB\.|fetch\(|XMLHttpRequest/.test(mobile));
}

function htmlTests() {
    console.log('\n=== HTML ===');
    var html = read('index.html'), old = atHead('index.html');
    pass('BUILD is ' + BUILD, html.indexOf("var BUILD = '" + BUILD + "'") >= 0);
    var last = (html.match(/'([^'\n]+)'\n\s*\];\n\s*\/\* entertainment section/) || [])[1];
    pass('app-mobile.js is loaded last', last === 'app-mobile.js?v=' + BUILD, last);
    pass('viewport meta unchanged', (html.match(/<meta name="viewport"[^>]*>/) || [])[0] === (old.match(/<meta name="viewport"[^>]*>/) || [])[0]);
    var sheets = /\['style\.css'[^\]]*\]/;
    pass('stylesheet list and order unchanged', html.match(sheets)[0] === old.match(sheets)[0]);
    pass('patient table has one scroll wrapper', /<div class="patient-dir-scroll">\s*<table class="patient-dir-table">/.test(html));
    var count = function (s, re) { return (s.match(re) || []).length; };
    pass('only one <div> and one </div> added',
        count(html, /<div[\s>]/g) - count(old, /<div[\s>]/g) === 1 && count(html, /<\/div>/g) - count(old, /<\/div>/g) === 1);
    pass('no element id added or removed', JSON.stringify(html.match(/\sid="[^"]*"/g)) === JSON.stringify(old.match(/\sid="[^"]*"/g)));
    pass('manifest, theme colour and touch icon linked',
        html.indexOf('rel="manifest"') >= 0 && html.indexOf('name="theme-color"') >= 0 && html.indexOf('icons/app-icon-180.png') >= 0);
    [180, 192, 512].forEach(function (n) {
        var b = fs.readFileSync(path.join(root, 'icons', 'app-icon-' + n + '.png'));
        pass('icon ' + n + ' is ' + n + 'x' + n, b.readUInt32BE(16) === n && b.readUInt32BE(20) === n);
    });
    var css = read('style-mobile.css'), was = atHead('style-mobile.css');
    var added = topLevelRules(css).filter(function (r) { return topLevelRules(was).indexOf(r) < 0; });
    pass('only new rule outside a width limit is the hidden tab bar', added.join() === '#mobNav' && /#mobNav \{ display: none; \}/.test(css), added.join());
    var queries = css.match(/^@media[^{]*/gm);
    pass('every block is limited to 1024px or narrower', queries.every(function (q) {
        var m = q.match(/max-width:\s*(\d+)px/);
        return m && Number(m[1]) <= 1024 && q.indexOf('min-width') < 0;
    }), queries.map(function (q) { return q.replace('@media ', '').trim(); }).join(' / '));
}

async function spot() {
    console.log('\n=== HTTP spot: live :' + LIVE_PORT + ' ===');
    var base = 'http://127.0.0.1:' + LIVE_PORT + '/';
    var idx = await get(base + 'index.html?spot=1');
    pass('GET index.html serves the new build', idx.status === 200 && idx.body.indexOf(BUILD) >= 0, 'HTTP ' + idx.status);
    var js = await get(base + 'app-mobile.js?spot=1');
    pass('GET app-mobile.js', js.status === 200 && js.body.indexOf('!PHONE.matches) return') >= 0, 'HTTP ' + js.status);
    var css = await get(base + 'style-mobile.css?spot=1');
    pass('GET style-mobile.css', css.status === 200 && css.body.indexOf('PHONE APP LAYOUT') >= 0, 'HTTP ' + css.status);
    var man = await get(base + 'manifest.webmanifest');
    pass('GET manifest.webmanifest', man.status === 200, 'HTTP ' + man.status);
    var icon = await get(base + 'icons/app-icon-192.png');
    pass('GET app icon', icon.status === 200, 'HTTP ' + icon.status);
}

async function api() {
    console.log('\n=== API (read-only, one id per table) ===');
    var block = read('app.js').match(/supabase\.createClient\(([\s\S]*?)\);/)[1];
    var parts = [], re = /'([^']*)'/g, m;
    while ((m = re.exec(block))) parts.push(m[1]);
    var url = parts[0], key = parts.slice(1).join('');
    var tables = ['appointments', 'patients', 'bills', 'clinics', 'doctors'];
    for (var i = 0; i < tables.length; i++) {
        var r = await get(url + '/rest/v1/' + tables[i] + '?select=id&limit=1', { apikey: key, Authorization: 'Bearer ' + key });
        var rows = null;
        try { rows = JSON.parse(r.body); } catch (e) {}
        pass('GET ' + tables[i], r.status === 200 && Array.isArray(rows), 'HTTP ' + r.status);
    }
}

function cdpMock() {
    console.log('\n=== CDP Runtime.evaluate: phone 390px (fake backend) ===');
    var want = {
        navAppt: 'appointmentSection/appt', navPatient: 'patientSection/patient', navConsult: 'consultationSection/consult',
        navHome: 'dashboardSection/home', backFromPatients: 'dashboardSection', editOpen: true,
        backClosesModal: 'true on patientSection', backThenHome: 'dashboardSection', quickOpens: true, quickItemTappable: true,
        quickToggleCloses: true, backClosesQuick: true, quickToQueue: 'appointmentSection queue', actionsTappable: true,
        actionSheetOpen: true, actionSheetItemTappable: true, backClosesSheet: 'true on appointmentSection', stickyTabsTop: 44,
        remarksPencilTappable: true, teamChatTappable: true, todayCheckInTappable: true, activeApptTabInView: true,
        billOpen: true, billAddItemTappable: true, backClosesBill: 'true on consultationSection',
        backLeavesConsult: 'dashboardSection', toolSub: 'medCalcSection', backFromToolSub: 'toolsSection',
        backFromTools: 'dashboardSection', patientButtonsTappable: true
    };
    var step = runAudit(['--port=8850', '--script=' + path.join(__dirname, 'mobile-behaviour-steps.js')])[0] || {};
    var got = step.result || {};
    Object.keys(want).forEach(function (k) { pass(k, got[k] === want[k], String(got[k])); });
    pass('no script errors during phone run', !!step.result && !step.errors, step.errors ? step.errors.join(' | ') : step.stepError || 'none');

    console.log('\n=== CDP Runtime.evaluate: desktop 1280px (fake backend) ===');
    var deskWant = {
        tabBarCreated: false, queueIsTable: 'table-row', queueHeaderShown: true, cellsLabelled: 0, backLinkShown: true,
        bananaMenuShown: true, clearModeShown: true, dockCollapsed: false, patientRow: 'table-row',
        wrapperOverflow: 'visible', editOpen: true, historyAdded: 0, historyState: null
    };
    var d = runAudit(['--port=8852', '--width=1280', '--height=800', '--script=' + path.join(__dirname, 'desktop-behaviour-steps.js')])[0] || {};
    var dr = d.result || {};
    Object.keys(deskWant).forEach(function (k) { pass(k, dr[k] === deskWant[k], String(dr[k])); });
    pass('no sideways scroll on desktop', dr.pageWidth === '1280/1280', dr.pageWidth);
    pass('no script errors during desktop run', !!d.result && !d.errors, d.errors ? d.errors.join(' | ') : d.stepError || 'none');

    console.log('\n=== CDP Runtime.evaluate: wide table without a scroll wrapper ===');
    [['390', '844'], ['820', '1180']].forEach(function (size) {
        var t = runAudit(['--port=8856', '--tag=reach', '--width=' + size[0], '--height=' + size[1], '--script=' + path.join(__dirname, 'table-reach-steps.js')])[0] || {};
        pass('advanced-search results: every column reachable at ' + size[0] + 'px', !!(t.result && t.result.reachable));
    });

    console.log('\n=== smoke: every screen opens ===');
    [['390', '844'], ['1280', '800']].forEach(function (size) {
        var steps = runAudit(['--port=8854', '--tag=smoke', '--width=' + size[0], '--height=' + size[1]]);
        var bad = steps.filter(function (s) { return s.stepError || s.errors; });
        pass(steps.length + ' screens at ' + size[0] + 'px open without errors', steps.length >= 39 && !bad.length,
            bad.length ? bad.map(function (s) { return s.name; }).join(',') : 'none failed');
        var wide = steps.filter(function (s) { return s.metrics && s.metrics.scrollW > Number(size[0]); });
        pass('no page wider than ' + size[0] + 'px', !wide.length, wide.map(function (s) { return s.name; }).join(',') || 'none');
    });
}

async function live() {
    console.log('\n=== live :' + LIVE_PORT + ' page (real backend, not logged in) ===');
    var profile = path.join(os.tmpdir(), 'cs-mobile-smoke-' + process.pid);
    var proc = child_process.spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + CDP, '--user-data-dir=' + profile,
        '--no-first-run', '--disable-sync', 'about:blank'], { stdio: 'ignore' });
    try {
        var tabs = null;
        for (var i = 0; i < 60 && !tabs; i++) {
            var r = await get('http://127.0.0.1:' + CDP + '/json/list');
            if (r.status === 200) tabs = JSON.parse(r.body);
            else await sleep(250);
        }
        var ws = new WebSocket(tabs.find(function (t) { return t.type === 'page'; }).webSocketDebuggerUrl);
        await new Promise(function (resolve, reject) { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
        var n = 0, pending = {}, errors = [];
        ws.addEventListener('message', function (ev) {
            var d = JSON.parse(ev.data);
            if (d.id != null && pending[d.id]) { pending[d.id](d); delete pending[d.id]; }
            else if (d.method === 'Runtime.exceptionThrown') {
                var x = d.params.exceptionDetails;
                errors.push(((x.exception && x.exception.description) || x.text || '').split('\n')[0]);
            }
        });
        var call = function (method, params) {
            return new Promise(function (resolve) { var id = ++n; pending[id] = resolve; ws.send(JSON.stringify({ id: id, method: method, params: params || {} })); });
        };
        var js = async function (e) {
            var r = await call('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true });
            return r.result && r.result.result ? r.result.result.value : undefined;
        };
        await call('Runtime.enable');
        await call('Page.enable');
        var sizes = [[1280, 800, false], [390, 844, true]], h500 = 800;
        for (var s = 0; s < sizes.length; s++) {
            var w = sizes[s][0], label = w + 'px';
            errors.length = 0;
            await call('Emulation.setDeviceMetricsOverride', { width: w, height: sizes[s][1], deviceScaleFactor: 1, mobile: sizes[s][2] });
            await call('Page.navigate', { url: 'http://127.0.0.1:' + LIVE_PORT + '/index.html?_lr=' + BUILD });
            await sleep(6000);
            var p = await js("({build: window.__JSM_BUILD, login: getComputedStyle(document.getElementById('loginOverlay')).display, " +
                "nav: !!document.getElementById('mobNav'), navShown: !!document.getElementById('mobNav') && getComputedStyle(document.getElementById('mobNav')).display !== 'none', " +
                "clinics: document.querySelectorAll('#loginClinic option, #loginOverlay select:first-of-type option').length, scrollW: document.documentElement.scrollWidth})") || {};
            pass(label + ' live build', p.build === BUILD, JSON.stringify(p.build) + ' expected ' + JSON.stringify(BUILD));
            pass(label + ' login screen shown', p.login === 'flex', p.login);
            pass(label + (sizes[s][2] ? ' tab bar hidden on login' : ' has no tab bar'), sizes[s][2] ? p.navShown === false : p.nav === false);
            pass(label + ' clinic list loaded from backend', p.clinics > 1, p.clinics + ' options');
            pass(label + ' no sideways scroll', p.scrollW === w, String(p.scrollW));
            pass(label + ' no script errors', !errors.length, errors.slice(0, 2).join(' | ') || 'none');
            if (!sizes[s][2]) {
                await call('Emulation.setDeviceMetricsOverride', { width: 500, height: h500, deviceScaleFactor: 1, mobile: false });
                await sleep(800);
                pass('desktop window narrowed to 500px starts the tab bar', (await js("!!document.getElementById('mobNav')")) === true);
            }
        }
        ws.close();
    } finally {
        try { proc.kill(); } catch (e) {}
    }
}

(async function () {
    syntax();
    smoke();
    htmlTests();
    await spot();
    await api();
    cdpMock();
    await live();
    console.log('\n=== result ===');
    console.log(fails.length ? 'FAILED ' + fails.length + ' of ' + total + ': ' + fails.join(' | ') : 'ALL ' + total + ' CHECKS PASS');
    process.exit(fails.length ? 1 : 0);
})().catch(function (e) { console.error(e); process.exit(1); });
