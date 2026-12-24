/**
 * Tablet / small-window check (768-1024px), where the layout is meant to change.
 * Lists screens where the working copy cuts something off, or scrolls sideways,
 * and says whether the last commit did the same.
 *
 * Run: node scripts/tablet-compare.js [--sizes=1024x768,820x1180,768x1024]
 */
var path = require('path');
var child_process = require('child_process');

var args = {};
process.argv.slice(2).forEach(function (a) {
    var m = a.match(/^--([a-z]+)=(.*)$/);
    if (m) args[m[1]] = m[2];
});
var sizes = (args.sizes || '1024x768,820x1180,768x1024').split(',');
var audit = path.join(__dirname, 'mobile-mock-audit.js');

function run(width, height, tag, baseline, port) {
    var a = [audit, '--width=' + width, '--height=' + height, '--tag=' + tag, '--port=' + port, '--freeze=1'];
    if (baseline) a.push('--baseline=HEAD');
    return new Promise(function (resolve, reject) {
        child_process.execFile(process.execPath, a, { maxBuffer: 32 * 1024 * 1024 }, function (err, stdout, stderr) {
            if (err) return reject(new Error(stderr || err.message));
            resolve(stdout.split('\n').filter(function (l) { return l.charAt(0) === '{'; }).map(function (l) { return JSON.parse(l); }));
        });
    });
}

(async function () {
    var worse = 0;
    for (var s = 0; s < sizes.length; s++) {
        var wh = sizes[s].split('x').map(Number);
        var pair = await Promise.all([
            run(wh[0], wh[1], 'tab-before', true, 8860),
            run(wh[0], wh[1], 'tab-after', false, 8862)
        ]);
        console.log(sizes[s] + ' (' + pair[1].length + ' screens)');
        pair[1].forEach(function (step, i) {
            var old = pair[0][i];
            if (step.stepError || step.errors) { worse++; console.log('  ERROR ' + step.name + ' ' + (step.stepError || step.errors.join(' | '))); return; }
            var was = old.metrics || { cut: [], scrollW: wh[0] }, now = step.metrics;
            var newCut = now.cut.filter(function (c) { return was.cut.indexOf(c) < 0; });
            var newScroll = now.scrollW > wh[0] && now.scrollW > was.scrollW;
            if (newCut.length || newScroll) {
                worse++;
                console.log('  WORSE ' + step.name + ' ' + JSON.stringify({ cut: newCut, scrollW: now.scrollW, scrollWBefore: was.scrollW }));
            } else if (now.cut.length || was.cut.length) {
                console.log('  info  ' + step.name + ' cut before=' + was.cut.length + ' after=' + now.cut.length);
            }
        });
    }
    console.log(worse ? 'WORSE on ' + worse + ' screen(s)' : 'NO screen is worse than the last commit');
    process.exit(worse ? 1 : 0);
})().catch(function (e) { console.error(e); process.exit(1); });
