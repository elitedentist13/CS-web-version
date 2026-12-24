/**
 * Phone-width audit of the real app against a fake backend.
 * Every Supabase request is answered locally with made-up patients, and the
 * real host is mapped to nowhere, so no live data is read or written.
 *
 * Run: node scripts/mobile-mock-audit.js [--width=390] [--only=queue,today]
 */
var fs = require('fs');
var http = require('http');
var path = require('path');
var os = require('os');
var child_process = require('child_process');

var root = path.resolve(__dirname, '..');
var CHROME = process.env.CHROME_PATH ||
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
var args = {};
process.argv.slice(2).forEach(function (a) {
    var m = a.match(/^--([a-z]+)=(.*)$/);
    if (m) args[m[1]] = m[2];
});
var PORT = Number(args.port || 8834);
var CDP = PORT + 562;
var WIDTH = Number(args.width || 390);
// --freeze=1 holds the clock near 10:00 and seeds Math.random, so two runs can be compared.
var NOW = args.freeze ? Date.parse('2026-12-24T10:00:00+08:00') : Date.now();
// --baseline=<git ref> serves that ref's copy of every tracked file that has changed since.
var baseFiles = args.baseline ? child_process.execFileSync('git', ['diff', '--name-only', args.baseline], { cwd: root })
    .toString().split('\n').filter(Boolean) : [];
var HEIGHT = Number(args.height || 844);
var only = args.only ? args.only.split(',') : null;
var outDir = path.join(os.tmpdir(), 'cs-mobile-mock', WIDTH + (HEIGHT === 844 ? '' : 'x' + HEIGHT) + (args.tag ? '-' + args.tag : ''));
fs.mkdirSync(outDir, { recursive: true });

/* ── fake data ─────────────────────────────────────────────── */
function iso(offsetDays) {
    var d = new Date(NOW);
    d.setDate(d.getDate() + (offsetDays || 0));
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
var clinics = [
    { id: 'c1', clinic_code: 'CWB', english_name: 'Demo Dental Clinic (CWB)', chinese_name: '示範牙科', is_active: true, tel: '2000 0000', address: '1 Demo Street' },
    { id: 'c2', clinic_code: 'KT', english_name: 'Demo Dental Clinic (KT)', chinese_name: '示範牙科觀塘', is_active: true }
];
var doctors = [
    { id: 'd1', doctor_code: 'AU', english_name: 'AU YEUNG KWAN', display_name: 'Dr Au Yeung', chinese_name: '歐陽醫生', is_active: true, clinic_id: 'c1' },
    { id: 'd2', doctor_code: 'LEE', english_name: 'LEE MING', display_name: 'Dr Lee Ming', chinese_name: '李醫生', is_active: true, clinic_id: 'c1' }
];
var names = [
    ['CHAN TAI MAN', '陳大文', 'M', '1980-03-12', 'Penicillin allergy'],
    ['WONG MEI LING', '黃美玲', 'F', '1992-11-02', ''],
    ['LEUNG KA HO ALEXANDER', '梁家豪', 'M', '2015-06-30', 'Asthma; Warfarin'],
    ['HO SIU YING', '何小英', 'F', '1955-01-20', 'Diabetes'],
    ['CHEUNG WAI KIT', '張偉傑', 'M', '1971-09-09', '']
];
var patients = names.map(function (n, i) {
    return {
        id: 'p' + (i + 1), patient_no: '00' + (1001 + i), full_name: n[0], chinese_name: n[1], sex: n[2], dob: n[3],
        phone_number: '9123 45' + (60 + i), mobile_phone: '9123 45' + (60 + i), hkid: 'A12345' + i + '(7)',
        insurance_no: i === 1 ? 'BUPA 88812' : '', medical_alerts: n[4], clinic_tag: 'CWB', address: 'Flat A, Demo Road',
        created_at: iso(-200) + 'T09:00:00Z'
    };
});
var statuses = ['', 'Billed', '', 'Paid', ''];
var treatments = ['Scaling', 'Filling #16, Check-up', 'Extraction #48', 'Crown prep #26', 'Consultation'];
var appointments = patients.map(function (p, i) {
    var h = 9 + i;
    return {
        id: '00000000-0000-4000-8000-00000000000' + (i + 1), patient_id: p.id, patient_no: p.patient_no,
        patient_name: p.full_name, patient_chinese_name: p.chinese_name, date: iso(0),
        start_time: String(h).padStart(2, '0') + ':00:00', end_time: String(h).padStart(2, '0') + ':30:00',
        duration: 30, doctor_id: i % 2 ? 'd2' : 'd1', doctor_code: i % 2 ? 'LEE' : 'AU', doctor_name: i % 2 ? 'Dr Lee Ming' : 'Dr Au Yeung',
        treatment_items: treatments[i], remarks: i === 0 ? 'Prefers morning slot, bring x-ray from last visit' : (i === 2 ? 'Mother attending' : ''),
        in_queue: i + 1, arrival_time: new Date(NOW - (i + 1) * 7 * 60000).toISOString(),
        bill_status: statuses[i], clinic_tag: 'CWB', updated_at: new Date(NOW).toISOString()
    };
});
// Booked for today but not yet checked in (Today tab).
[[0, '15:00:00', 'Review'], [3, '16:30:00', 'Scaling']].forEach(function (x, i) {
    var a = Object.assign({}, appointments[x[0]]);
    a.id = '00000000-0000-4000-8000-0000000000a' + i;
    a.start_time = x[1];
    a.end_time = x[1].slice(0, 2) + ':59:00';
    a.treatment_items = x[2];
    a.in_queue = null;
    a.arrival_time = null;
    a.bill_status = null;
    appointments.push(a);
});
var bills = [{
    id: 'b1', bill_no: 'CWB000123', patient_id: 'p1', patient_no: '001001', patient_name: 'CHAN TAI MAN',
    bill_date: iso(0), created_at: new Date(NOW).toISOString(), total: 1200, total_amount: 1200, paid_amount: 500,
    status: 'Billed', clinic_tag: 'CWB', doctor_name: 'Dr Au Yeung',
    items: JSON.stringify([{ desc: 'Scaling', qty: 1, price: 600, amount: 600 }, { desc: 'Composite filling #16', qty: 1, price: 600, amount: 600 }])
}];
var DB = {
    clinics: clinics,
    doctors: doctors,
    patients: patients,
    appointments: appointments,
    app_users: [{ id: 'u1', user_id: 'demo', role: 'admin', display_name: 'Demo Admin', is_active: true, permissions: null }],
    bills: bills,
    treatment_items: ['Scaling', 'Composite filling', 'Extraction', 'Crown'].map(function (d, i) {
        return { id: 't' + i, desc: d, description: d, name: d, price: 600 + i * 400, is_active: true, category: 'General', clinic_tag: 'CWB' };
    }),
    drug_master: ['Amoxicillin 500mg', 'Ibuprofen 400mg', 'Paracetamol 500mg'].map(function (d, i) {
        return { id: 'dr' + i, drug_name: d, name: d, category: 'Analgesic', route: 'Oral', is_active: true };
    }),
    payment_methods: ['Cash', 'Visa', 'FPS'].map(function (m, i) { return { id: 'pm' + i, name: m, method_name: m, is_active: true, sort_order: i }; })
};

function applyFilters(rows, params) {
    var out = rows.slice();
    params.forEach(function (raw, col) {
        if (['select', 'order', 'limit', 'offset', 'or', 'and', 'columns', 'on_conflict'].indexOf(col) >= 0) return;
        var m = raw.match(/^(not\.)?([a-z]+)\.(.*)$/);
        if (!m) return;
        var neg = !!m[1], op = m[2], val = m[3];
        out = out.filter(function (row) {
            if (!(col in row)) return true;
            var v = row[col], hit = true;
            if (op === 'eq') hit = String(v) === val;
            else if (op === 'neq') hit = String(v) !== val;
            else if (op === 'is') hit = val === 'null' ? v == null : String(v) === val;
            else if (op === 'in') hit = val.replace(/^\(|\)$/g, '').split(',').map(function (s) { return s.replace(/^"|"$/g, ''); }).indexOf(String(v)) >= 0;
            else if (op === 'gte') hit = String(v) >= val;
            else if (op === 'lte') hit = String(v) <= val;
            else if (op === 'gt') hit = String(v) > val;
            else if (op === 'lt') hit = String(v) < val;
            return neg ? !hit : hit;
        });
    });
    return out;
}

function mockResponse(request) {
    var u = new URL(request.url);
    var body = [];
    var status = 200;
    var total = 0;
    var m = u.pathname.match(/^\/rest\/v1\/([^/]+)/);
    var headers = request.headers || {};
    var accept = headers.Accept || headers.accept || '';
    if (request.method === 'OPTIONS') {
        body = '';
    } else if (m && m[1] !== 'rpc') {
        if (request.method === 'GET' || request.method === 'HEAD') {
            body = applyFilters(DB[m[1]] || [], u.searchParams);
            total = body.length;
            var lim = Number(u.searchParams.get('limit') || 0);
            if (lim) body = body.slice(0, lim);
            if (/pgrst\.object/.test(accept)) {
                if (body.length) body = body[0];
                else { status = 406; body = { code: 'PGRST116', message: 'no rows' }; }
            }
        } else {
            status = request.method === 'POST' ? 201 : 200;
        }
    } else if (!m) {
        body = {};
    }
    var text = body === '' ? '' : JSON.stringify(body);
    return {
        responseCode: status,
        responseHeaders: [
            { name: 'Content-Type', value: 'application/json' },
            { name: 'Access-Control-Allow-Origin', value: '*' },
            { name: 'Access-Control-Allow-Headers', value: '*' },
            { name: 'Access-Control-Allow-Methods', value: 'GET,POST,PATCH,PUT,DELETE,HEAD,OPTIONS' },
            { name: 'Access-Control-Expose-Headers', value: 'Content-Range' },
            { name: 'Content-Range', value: '0-' + Math.max(total - 1, 0) + '/' + total }
        ],
        body: Buffer.from(text).toString('base64')
    };
}

/* ── steps ─────────────────────────────────────────────────── */
function click(sel) { return "(function(){var e=document.querySelector(" + JSON.stringify(sel) + "); if(e) e.click(); return !!e;})()"; }
function screen(id) { return "showOnly(" + JSON.stringify(id) + ")"; }
function apptTab(t) { return screen('dashboardSection') + ';' + click('#card-appointment') + ';' + click('.appt-tab[data-tab="' + t + '"]'); }
var pickPatient = "(async function(){ if(typeof setActivePatientSlot==='function'){} })()";

var STEPS = [
    ['dashboard', screen('dashboardSection')],
    ['queue', apptTab('queue')],
    ['today', apptTab('today')],
    ['plusappt', apptTab('plusappt')],
    ['calendar', apptTab('calendar')],
    ['records', apptTab('records')],
    ['recall', apptTab('recall')],
    ['rsvp', apptTab('rsvp')],
    ['broadcast', apptTab('broadcast')],
    ['webbook', apptTab('webbook')],
    ['appt-modal', apptTab('calendar') + ';' + click('#calAddBtn')],
    ['patients', screen('dashboardSection') + ';' + click('#card-patient')],
    ['patient-dash', click('.patient-view-btn[data-pview="dashboard"]')],
    ['patient-new', screen('dashboardSection') + ';' + click('#card-patient') + ';' + click('#mainAddBtn')],
    ['consult', screen('dashboardSection') + ';' + click('#card-consultation')],
    ['consult-medical', click('.con-tab[data-tab="medhistory"]')],
    ['consult-dental', click('.con-tab[data-tab="denhistory"]')],
    ['consult-xrays', click('.con-tab[data-tab="xrays"]')],
    ['consult-charting', click('.con-tab[data-tab="charting"]')],
    ['consult-photos', click('.con-tab[data-tab="photos"]')],
    ['consult-forms', click('.con-tab[data-tab="forms"]')],
    ['consult-patient', screen('dashboardSection') + ';openConForPatient("p1")'],
    ['bill', screen('dashboardSection') + ';openConForPatient("p1");await new Promise(r=>setTimeout(r,900));openBillFromConsultation()'],
    ['queue-actions', apptTab('queue') + ';await new Promise(r=>setTimeout(r,900));' + click('#queueBody .action-btn'), true],
    ['queue-scrolled', apptTab('queue') + ';await new Promise(r=>setTimeout(r,900));window.scrollTo(0,520)', true],
    ['today-scrolled', apptTab('today') + ';await new Promise(r=>setTimeout(r,900));window.scrollTo(0,380)', true],
    ['quick', screen('dashboardSection') + ';' + 'openQuickLaunch()', true],
    ['queue-remarks', apptTab('queue') + ';await new Promise(r=>setTimeout(r,900));' + click('#queueBody .queue-remarks-pencil')],
    ['patient-edit', screen('dashboardSection') + ';' + click('#card-patient') + ';await new Promise(r=>setTimeout(r,900));' + click('#patientTableBody .btn-editp')],
    ['report', screen('dashboardSection') + ';' + click('#card-report')],
    ['drug', screen('dashboardSection') + ';' + click('#card-drugbook')],
    ['ai', screen('dashboardSection') + ';' + click('#card-ai-helper')],
    ['memo', screen('dashboardSection') + ';' + click('#card-memo-ai')],
    ['rewards', screen('dashboardSection') + ';' + click('#card-rewards')],
    ['games', screen('dashboardSection') + ';' + click('#card-entertainment')],
    ['tools', screen('dashboardSection') + ';' + click('#card-tools')],
    ['config', screen('dashboardSection') + ';' + click('#card-configuration')],
    ['config-treatment', click('.cfg-nav-item[data-tab="treatment"]')],
    ['config-users', click('.cfg-nav-item[data-tab="users"]')]
];

// --script=file.js runs one extra step from a file; whatever it returns is printed.
if (args.script) {
    STEPS = [['script', fs.readFileSync(args.script, 'utf8'), true]];
    only = null;
}

var CLOSE_OVERLAYS = "(function(){" +
    "document.querySelectorAll('.modal, [role=dialog], .cfg-print-modal').forEach(function(m){" +
    " var cs=getComputedStyle(m); if(cs.display!=='none' && cs.position==='fixed'){ m.style.display='none'; }});" +
    "if(window.closeBillPanel) closeBillPanel();" +
    "document.body.style.overflow=''; window.scrollTo(0,0); return true;})()";

var METRICS = "(function(){" +
    "var vw=document.documentElement.clientWidth, wide=[], tiny=[];" +
    "function scrollsX(el){ for(var p=el.parentElement;p&&p!==document.body;p=p.parentElement){ var o=getComputedStyle(p).overflowX; if(o!=='visible') return true;} return false;}" +
    "document.querySelectorAll('body *').forEach(function(el){" +
    " if(!el.offsetParent && getComputedStyle(el).position!=='fixed') return;" +
    " var r=el.getBoundingClientRect(); if(!r.width||!r.height) return; var cs=getComputedStyle(el); if(cs.visibility==='hidden'||cs.opacity==='0') return;" +
    " var name=el.tagName.toLowerCase()+(el.id?'#'+el.id:'')+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\\s+/)[0]:'');" +
    " if((r.right>vw+2||r.left<-2) && r.left<vw && r.right>0 && !scrollsX(el)) wide.push(name+':'+Math.round(r.left)+'-'+Math.round(r.right));" +
    " if(/^(BUTTON|SELECT|INPUT)$/.test(el.tagName) && el.type!=='checkbox' && el.type!=='radio' && el.type!=='hidden' && r.top<2000 && (r.height<32||r.width<28)) tiny.push(name+':'+Math.round(r.width)+'x'+Math.round(r.height));" +
    "});" +
    // cut = a table or control that runs past the screen or a clipping box, with no way to scroll to it.
    "var cut=[];document.querySelectorAll('table,button,select,input,textarea').forEach(function(el){" +
    " var r=el.getBoundingClientRect(); if(!r.width||!r.height||r.left>=vw||r.right<=0||getComputedStyle(el).visibility==='hidden') return;" +
    " var edge=Math.max(vw,document.documentElement.scrollWidth); for(var p=el.parentElement;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement){ var o=getComputedStyle(p).overflowX;" +
    "  if(o==='auto'||o==='scroll') return; if(o!=='visible'){ edge=Math.min(edge,p.getBoundingClientRect().right); } }" +
    " if(r.right>edge+2) cut.push(el.tagName.toLowerCase()+(el.id?'#'+el.id:'')+(el.className&&typeof el.className==='string'?'.'+el.className.trim().split(/\\s+/)[0]:'')+':+'+Math.round(r.right-edge));" +
    "});" +
    "return {vw:vw, scrollW:document.documentElement.scrollWidth, pageH:document.documentElement.scrollHeight, wide:wide.slice(0,6), cut:cut.slice(0,8), tiny:tiny.slice(0,8), tinyCount:tiny.length};})()";

// new Date() is pinned so records stamped at load always sort the same way; Date.now() still runs for timers.
var FREEZE = "(function(){var R=Date, N=__NOW__, skew=N-R.now();" +
    "function D(){ if(!(this instanceof D)) return new R(R.now()+skew).toString();" +
    " var a=[].slice.call(arguments); if(!a.length) a=[N]; return new (Function.prototype.bind.apply(R,[null].concat(a)))(); }" +
    "D.prototype=R.prototype; D.now=function(){return R.now()+skew}; D.parse=R.parse; D.UTC=R.UTC; window.Date=D;" +
    "var seed=7; Math.random=function(){ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; };" +
    "document.addEventListener('DOMContentLoaded',function(){var s=document.createElement('style');" +
    "s.textContent='*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}.app-realtime-sync-wrap{visibility:hidden!important}';" +
    "document.head.appendChild(s);});})()";

/* Position and main styles of every element. The phone tab bar and the patient
   table's scroll wrapper are skipped so both versions line up element for element. */
var GEOMETRY = "(function(){var out=[];" +
    "function walk(el,path){var kids=[],counts={};(function collect(n){[].forEach.call(n.children,function(c){" +
    "if(/^(SCRIPT|STYLE|LINK|META|NOSCRIPT)$/.test(c.tagName)||c.id==='mobNav') return;" +
    "if(c.classList.contains('patient-dir-scroll')){collect(c);return;} kids.push(c);});})(el);" +
    "kids.forEach(function(c){var tag=c.tagName.toLowerCase();counts[tag]=(counts[tag]||0)+1;" +
    "var p=path+'>'+tag+(c.id?'#'+c.id:':'+counts[tag]);var s=getComputedStyle(c);" +
    "if(s.display==='none'){out.push(p+' none');return;}var r=c.getBoundingClientRect();" +
    "out.push(p+' '+[r.x+scrollX,r.y+scrollY,r.width,r.height].map(Math.round).join(',')+' '+" +
    "[s.display,s.position,s.visibility,s.fontSize,s.color,s.backgroundColor,s.padding,s.margin,s.borderTopWidth,s.overflowX,s.overflowY,s.zIndex].join('|'));" +
    "if(tag!=='svg') walk(c,p);});}" +
    "walk(document.body,'body');var b=getComputedStyle(document.body);out.push('body '+b.padding+' '+b.overflowX+' '+document.documentElement.scrollHeight);return out;})()";

/* ── plumbing ──────────────────────────────────────────────── */
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function startServer() {
    var types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
    var server = http.createServer(function (req, res) {
        var urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
        if (urlPath === '/') urlPath = '/index.html';
        var rel = urlPath.replace(/^\//, '');
        var read = baseFiles.indexOf(rel) >= 0
            ? function (p, cb) { child_process.execFile('git', ['show', args.baseline + ':' + rel], { cwd: root, encoding: 'buffer', maxBuffer: 64 * 1024 * 1024 }, cb); }
            : fs.readFile;
        read(path.normalize(path.join(root, urlPath)), function (err, data) {
            if (err) { res.writeHead(404); res.end('no'); return; }
            res.writeHead(200, { 'Content-Type': types[path.extname(urlPath)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
            res.end(data);
        });
    });
    return new Promise(function (resolve) { server.listen(PORT, '127.0.0.1', function () { resolve(server); }); });
}
function getJson(url) {
    return new Promise(function (resolve, reject) {
        http.get(url, function (r) {
            var d = '';
            r.on('data', function (c) { d += c; });
            r.on('end', function () { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
        }).on('error', reject);
    });
}

(async function () {
    var server = await startServer();
    var profile = path.join(os.tmpdir(), 'cs-mobile-mock-profile-' + process.pid);
    var proc = child_process.spawn(CHROME, [
        '--headless=new', '--remote-debugging-port=' + CDP, '--user-data-dir=' + profile,
        '--host-resolver-rules=MAP *.supabase.co ~NOTFOUND',
        '--no-first-run', '--disable-sync', '--hide-scrollbars', 'about:blank'
    ], { stdio: 'ignore' });
    try {
        var version;
        for (var i = 0; i < 60; i++) {
            try { version = await getJson('http://127.0.0.1:' + CDP + '/json/version'); break; }
            catch (e) { await sleep(250); }
        }
        if (!version) throw new Error('chrome did not start');
        var tabs = await getJson('http://127.0.0.1:' + CDP + '/json/list');
        var page = tabs.find(function (t) { return t.type === 'page'; });
        var ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise(function (resolve, reject) { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
        var n = 0, pending = {}, errors = [];
        function call(method, params) {
            return new Promise(function (resolve, reject) {
                var id = ++n;
                var t = setTimeout(function () { delete pending[id]; reject(new Error('timeout ' + method)); }, 90000);
                pending[id] = function (data) { clearTimeout(t); if (data.error) reject(new Error(method + ' ' + JSON.stringify(data.error))); else resolve(data.result || {}); };
                ws.send(JSON.stringify({ id: id, method: method, params: params || {} }));
            });
        }
        ws.addEventListener('message', function (ev) {
            var data = JSON.parse(ev.data);
            if (data.id != null && pending[data.id]) { var p = pending[data.id]; delete pending[data.id]; p(data); return; }
            if (data.method === 'Fetch.requestPaused') {
                var res = mockResponse(data.params.request);
                res.requestId = data.params.requestId;
                call('Fetch.fulfillRequest', res).catch(function () {});
            } else if (data.method === 'Runtime.consoleAPICalled') {
                var first = (data.params.args[0] || {}).value;
                if (String(first).indexOf('CHK ') === 0) console.log(first);
            } else if (data.method === 'Runtime.exceptionThrown') {
                var d = data.params.exceptionDetails;
                errors.push((d.exception && d.exception.description || d.text || '').split('\n')[0]);
            } else if (data.method === 'Page.javascriptDialogOpening') {
                call('Page.handleJavaScriptDialog', { accept: false }).catch(function () {});
            }
        });
        async function js(expr) {
            var r = await call('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
            if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || 'eval failed');
            return (r.result || {}).value;
        }
        await call('Runtime.enable');
        await call('Page.enable');
        await call('Fetch.enable', { patterns: [{ urlPattern: '*supabase.co*' }] });
        var mobile = WIDTH < 1000;
        await call('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: mobile ? 2 : 1, mobile: mobile });
        if (mobile) await call('Emulation.setTouchEmulationEnabled', { enabled: true });
        await call('Page.addScriptToEvaluateOnNewDocument', {
            source: "if(!localStorage.getItem('jsm_session')){localStorage.setItem('jsm_session', JSON.stringify({user_id:'demo',role:'admin',name:'Demo Admin',login_name:'Demo Admin',clinic_id:'c1',clinic_label:'CWB'}));}"
        });
        if (args.freeze) await call('Page.addScriptToEvaluateOnNewDocument', { source: FREEZE.replace('__NOW__', NOW) });
        await call('Page.navigate', { url: 'http://127.0.0.1:' + PORT + '/index.html' });
        var ready = false;
        for (var k = 0; k < 80 && !ready; k++) {
            await sleep(250);
            ready = await js("document.readyState==='complete' && typeof showOnly==='function' && !!window.__joyfulBootSessionDone").catch(function () { return false; });
        }
        if (!ready) throw new Error('app did not boot: ' + errors.join(' | '));
        await sleep(1500);

        var report = [];
        for (var s = 0; s < STEPS.length; s++) {
            var name = STEPS[s][0];
            if (only && only.indexOf(name) < 0) continue;
            errors.length = 0;
            var entry = { name: name };
            try {
                await js(CLOSE_OVERLAYS);
                var res = await js('(async function(){' + STEPS[s][1] + ';return true;})()');
                if (res !== true) entry.result = res;
                await sleep(1100);
                if (!STEPS[s][2]) await js('window.scrollTo(0,0);true');
                entry.metrics = await js(METRICS);
                // --paper=718 re-lays the screen out as an A4 page (print media) before capturing.
                if (args.paper) {
                    await call('Emulation.setEmulatedMedia', { media: 'print' });
                    await call('Emulation.setDeviceMetricsOverride', { width: Number(args.paper), height: 1000, deviceScaleFactor: 1, mobile: false });
                    await sleep(600);
                    entry.metrics.pageH = await js('document.documentElement.scrollHeight');
                }
                var clip = { format: 'png' };
                if (args.dump) {
                    var geo = await js(GEOMETRY);
                    fs.writeFileSync(path.join(outDir, name + '.json'), JSON.stringify(geo));
                    clip = { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: Number(args.paper || WIDTH), height: Math.min(entry.metrics.pageH, 6000), scale: 1 } };
                }
                var shot = await call('Page.captureScreenshot', clip);
                fs.writeFileSync(path.join(outDir, name + '.png'), Buffer.from(shot.data, 'base64'));
            } catch (e) { entry.stepError = String(e.message).split('\n')[0]; }
            if (errors.length) entry.errors = errors.slice(0, 3);
            report.push(entry);
        }

        /* contact sheets: 5 screens per image */
        var made = args.dump ? [] : report.filter(function (r) { return !r.stepError; }).map(function (r) { return r.name; });
        var sheets = [];
        for (var a = 0; a < made.length; a += 5) {
            var cells = made.slice(a, a + 5).map(function (nm) {
                var data = fs.readFileSync(path.join(outDir, nm + '.png')).toString('base64');
                return '<figure><figcaption>' + nm + '</figcaption><img src="data:image/png;base64,' + data + '"></figure>';
            }).join('');
            var cellW = mobile ? 300 : 640;
            var cellH = Math.round(cellW * HEIGHT / WIDTH) + 26;
            var sheetW = cellW * (mobile ? 5 : 2) + (mobile ? 6 : 3) * 10;
            var sheetH = cellH * (mobile ? 1 : 3) + 30;
            var html = '<style>body{margin:0;padding:10px;background:#334155;display:flex;flex-wrap:wrap;gap:10px;font:14px sans-serif;color:#fff}figure{margin:0;width:' + cellW + 'px}figcaption{height:22px}img{width:100%;display:block}</style>' + cells;
            fs.writeFileSync(path.join(outDir, '_sheet.html'), html);
            await call('Emulation.setDeviceMetricsOverride', { width: sheetW, height: sheetH, deviceScaleFactor: 1, mobile: false });
            await call('Page.navigate', { url: 'file:///' + path.join(outDir, '_sheet.html').replace(/\\/g, '/') });
            await sleep(900);
            var sh = await call('Page.captureScreenshot', { format: 'png' });
            var sheetName = 'sheet-' + (sheets.length + 1) + '.png';
            fs.writeFileSync(path.join(outDir, sheetName), Buffer.from(sh.data, 'base64'));
            sheets.push(sheetName);
        }
        console.log('outDir ' + outDir);
        report.forEach(function (r) { console.log(JSON.stringify(r)); });
        console.log('sheets ' + sheets.join(' '));
    } finally {
        try { proc.kill(); } catch (e) {}
        try { server.close(); } catch (e) {}
    }
    process.exit(0);
})().catch(function (e) { console.error(e); process.exit(1); });
