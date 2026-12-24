/* One audit step: the receipt window filled with sample lines, ready for Ctrl+P.
   Used by: node scripts/desktop-compare.js --sizes=1280x800 --script=scripts/print-receipt-step.js --paper=718 */
const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
set('rClinicName', 'Sample Dental Clinic');
set('rClinicAddrLine', '1 Sample Road, Causeway Bay, Hong Kong');
set('rNo', 'R-000123');
set('rDoctor', 'Dr Sample');
set('rPatientNo', 'P0001');
set('rPatientEn', 'CHAN TAI MAN');
set('rDate', '24/12/2026');
set('rTotal', '1,850.00');
document.getElementById('rItemsBody').innerHTML = [
    ['Scaling and polishing', '1', '600.00', '0', '600.00'],
    ['Composite filling, two surfaces', '1', '1,250.00', '0', '1,250.00']
].map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('');
const m = document.getElementById('receiptModal');
m.classList.add('open');
m.style.display = 'flex';
return true;
