/**
 * Desktop layout check: renders the last commit and the working copy side by side
 * against the fake backend and compares every screen, pixel by pixel and element
 * by element.
 *
 * Run: node scripts/desktop-compare.js [--ref=HEAD] [--sizes=1920x1080,1280x800] [--control=1]
 *   --control=1 compares the ref with itself, to show how much differs by chance.
 */
var fs = require('fs');
var path = require('path');
var os = require('os');
var zlib = require('zlib');
var child_process = require('child_process');

var args = {};
process.argv.slice(2).forEach(function (a) {
    var m = a.match(/^--([a-z]+)=(.*)$/);
    if (m) args[m[1]] = m[2];
});
var ref = args.ref || 'HEAD';
var sizes = (args.sizes || '1920x1080,1366x768,1280x800,1025x768').split(',');
var audit = path.join(__dirname, 'mobile-mock-audit.js');

function run(width, height, tag, baseline, port) {
    var a = [audit, '--width=' + width, '--height=' + height, '--tag=' + tag, '--port=' + port, '--freeze=1', '--dump=1'];
    if (baseline) a.push('--baseline=' + ref);
    if (args.script) a.push('--script=' + args.script);
    if (args.paper) a.push('--paper=' + args.paper);
    return new Promise(function (resolve, reject) {
        child_process.execFile(process.execPath, a, { maxBuffer: 32 * 1024 * 1024 }, function (err, stdout, stderr) {
            if (err) return reject(new Error(stderr || err.message));
            var dir = (stdout.match(/^outDir (.+)$/m) || [])[1];
            var steps = stdout.split('\n').filter(function (l) { return l.charAt(0) === '{'; }).map(function (l) { return JSON.parse(l); });
            resolve({ dir: dir.trim(), steps: steps });
        });
    });
}

/* Minimal decoder for the 8-bit RGB/RGBA PNGs Chrome writes. */
function decodePng(file) {
    var buf = fs.readFileSync(file);
    var w = buf.readUInt32BE(16), h = buf.readUInt32BE(20), bpp = buf[25] === 6 ? 4 : 3;
    var idat = [];
    for (var at = 8; at < buf.length;) {
        var len = buf.readUInt32BE(at);
        if (buf.toString('ascii', at + 4, at + 8) === 'IDAT') idat.push(buf.subarray(at + 8, at + 8 + len));
        at += 12 + len;
    }
    var raw = zlib.inflateSync(Buffer.concat(idat)), stride = w * bpp, px = Buffer.alloc(stride * h);
    for (var y = 0; y < h; y++) {
        var filter = raw[y * (stride + 1)];
        for (var x = 0; x < stride; x++) {
            var v = raw[y * (stride + 1) + 1 + x];
            var l = x >= bpp ? px[y * stride + x - bpp] : 0;
            var u = y ? px[(y - 1) * stride + x] : 0;
            var c = (x >= bpp && y) ? px[(y - 1) * stride + x - bpp] : 0;
            if (filter === 1) v += l;
            else if (filter === 2) v += u;
            else if (filter === 3) v += (l + u) >> 1;
            else if (filter === 4) {
                var p = l + u - c, pa = Math.abs(p - l), pb = Math.abs(p - u), pc = Math.abs(p - c);
                v += (pa <= pb && pa <= pc) ? l : (pb <= pc ? u : c);
            }
            px[y * stride + x] = v & 255;
        }
    }
    return { w: w, h: h, bpp: bpp, px: px };
}

function pixelDiff(a, b) {
    var x = decodePng(a), y = decodePng(b);
    if (x.w !== y.w || x.h !== y.h) return { size: x.w + 'x' + x.h + ' vs ' + y.w + 'x' + y.h, count: -1 };
    var count = 0, box = null;
    for (var i = 0; i < x.w * x.h; i++) {
        var p = i * x.bpp;
        if (x.px[p] !== y.px[p] || x.px[p + 1] !== y.px[p + 1] || x.px[p + 2] !== y.px[p + 2]) {
            count++;
            var cx = i % x.w, cy = (i / x.w) | 0;
            if (!box) box = [cx, cy, cx, cy];
            box = [Math.min(box[0], cx), Math.min(box[1], cy), Math.max(box[2], cx), Math.max(box[3], cy)];
        }
    }
    return { count: count, box: box };
}

function lineDiff(a, b) {
    var x = JSON.parse(fs.readFileSync(a, 'utf8')), y = JSON.parse(fs.readFileSync(b, 'utf8'));
    var seen = {};
    x.forEach(function (l) { seen[l] = (seen[l] || 0) + 1; });
    var extra = y.filter(function (l) { if (seen[l]) { seen[l]--; return false; } return true; });
    var missing = [];
    Object.keys(seen).forEach(function (l) { for (var i = 0; i < seen[l]; i++) missing.push(l); });
    return { elements: x.length, extra: extra, missing: missing };
}

(async function () {
    var failed = 0, total = 0;
    for (var s = 0; s < sizes.length; s++) {
        var wh = sizes[s].split('x').map(Number);
        var pair = await Promise.all([
            run(wh[0], wh[1], 'before', true, 8840),
            run(wh[0], wh[1], args.control ? 'again' : 'after', !!args.control, 8842)
        ]);
        var same = 0, notes = [], elements = 0;
        pair[0].steps.forEach(function (step, i) {
            var other = pair[1].steps[i];
            total++;
            var problem = null;
            if (step.stepError || other.stepError) problem = { error: step.stepError || other.stepError };
            else if ((other.errors || []).join() !== (step.errors || []).join()) problem = { errorsBefore: step.errors, errorsAfter: other.errors };
            else {
                var g = lineDiff(path.join(pair[0].dir, step.name + '.json'), path.join(pair[1].dir, step.name + '.json'));
                var px = pixelDiff(path.join(pair[0].dir, step.name + '.png'), path.join(pair[1].dir, step.name + '.png'));
                elements += g.elements;
                if (g.extra.length || g.missing.length || px.count) {
                    problem = { pixels: px, elementsChanged: g.extra.length, before: g.missing.slice(0, 3), after: g.extra.slice(0, 3) };
                }
            }
            if (problem) { failed++; notes.push('  DIFF ' + step.name + ' ' + JSON.stringify(problem)); }
            else same++;
        });
        console.log(sizes[s] + ': ' + same + '/' + pair[0].steps.length + ' screens identical (' + elements + ' elements compared)');
        notes.forEach(function (n) { console.log(n); });
    }
    console.log(failed ? 'DIFFERENCES on ' + failed + ' of ' + total : 'ALL ' + total + ' screen renders identical');
    console.log('images in ' + path.join(os.tmpdir(), 'cs-mobile-mock'));
    process.exit(failed ? 1 : 0);
})().catch(function (e) { console.error(e); process.exit(1); });
