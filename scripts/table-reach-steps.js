/* Advanced-search results with long rows: can a finger reach every column?
   This table has no scroll wrapper and sits inside an overflow:hidden box. */
showOnly('patientSection');
await new Promise(r => setTimeout(r, 1200));
const box = document.getElementById('patientAdvResults');
box.hidden = false; box.style.display = 'block';
const t = box.querySelector('table.patient-adv-result-table');
const cells = ['P000123', 'CHRISTOPHERSON WONGSAKUL Alexandra', '+852 9123 4567', '24/12/1980', 'Scaling and polishing', '24/12/2026'];
t.querySelector('tbody').innerHTML = '<tr>' + cells.map(c => '<td style="white-space:nowrap">' + c + '</td>').join('') + '</tr>';
await new Promise(r => setTimeout(r, 300));
/* A script can scroll an overflow:hidden box, a finger cannot, so only auto/scroll counts. */
const fits = t.getBoundingClientRect().right <= box.getBoundingClientRect().right + 1 && t.scrollWidth <= t.clientWidth + 1;
let swipe = false;
for (let p = t; p && p !== document.body; p = p.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(p).overflowX) && p.scrollWidth > p.clientWidth + 1) { swipe = true; break; }
}
return { reachable: fits || swipe };
