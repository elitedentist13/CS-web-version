const wait = ms => new Promise(r => setTimeout(r, ms));
const out = {};
const $ = s => document.querySelector(s);
const tab = async id => { $('[data-mob-tab="' + id + '"]').click(); await wait(900); };
const screen = () => SCREENS.filter(id => { const e = document.getElementById(id); return e && e.style.display && e.style.display !== 'none'; }).join(',');
const activeTab = () => { const b = $('#mobNav .active'); return b ? b.getAttribute('data-mob-tab') : null; };
const back = async () => { history.back(); await wait(900); };
const vis = s => { const e = $(s); return !!(e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'); };
const tappable = async el => {
    if (!el) return 'missing';
    el.scrollIntoView({ block: 'center' }); await wait(300);
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return el === hit || el.contains(hit) ? true : 'covered by ' + (hit && (hit.id || hit.className));
};

await tab('appt'); out.navAppt = screen() + '/' + activeTab();
await tab('patient'); out.navPatient = screen() + '/' + activeTab();
await tab('consult'); out.navConsult = screen() + '/' + activeTab();
await tab('home'); out.navHome = screen() + '/' + activeTab();

await tab('patient'); await back(); out.backFromPatients = screen();

await tab('patient');
$('#patientTableBody .btn-editp').click(); await wait(1000);
out.editOpen = vis('#editPatientModal');
await back(); out.backClosesModal = !vis('#editPatientModal') + ' on ' + screen();
await back(); out.backThenHome = screen();

await tab('quick'); out.quickOpens = $('#appQuickLaunch').classList.contains('ql-open');
out.quickItemTappable = await tappable($('.ql-item[data-ql-id="current_queue"]'));
await tab('quick'); out.quickToggleCloses = !$('#appQuickLaunch').classList.contains('ql-open');
await tab('quick'); await back(); out.backClosesQuick = !$('#appQuickLaunch').classList.contains('ql-open');
await tab('quick'); $('.ql-item[data-ql-id="current_queue"]').click(); await wait(1200);
out.quickToQueue = screen() + ' ' + $('.appt-tab.active').dataset.tab;

out.actionsTappable = await tappable($('#tab-queue .action-btn'));
$('#tab-queue .action-btn').click(); await wait(500);
out.actionSheetOpen = !!$('.action-drop.open');
out.actionSheetItemTappable = await tappable($('.action-drop.open .action-item'));
await back(); out.backClosesSheet = !$('.action-drop.open') + ' on ' + screen();

window.scrollTo(0, 700); await wait(400);
out.stickyTabsTop = Math.round($('#appointmentSection .appt-tabs').getBoundingClientRect().top);
out.remarksPencilTappable = await tappable($('#tab-queue .queue-remarks-pencil'));
out.teamChatTappable = await tappable($('#bcTriggerBtn'));

await tab('appt'); $('.appt-tab[data-tab="today"]').click(); await wait(1200);
out.todayCheckInTappable = await tappable($('#tab-today .btn-today-checkin'));
$('.appt-tab[data-tab="rsvp"]').click(); await wait(900);
const bar = $('#appointmentSection .appt-tabs').getBoundingClientRect();
const on = $('.appt-tab.active').getBoundingClientRect();
out.activeApptTabInView = on.left >= bar.left - 1 && on.right <= bar.right + 1;

openConForPatient('p1'); await wait(1500);
openBillFromConsultation(); await wait(1500);
out.billOpen = $('#billPanel').classList.contains('open');
out.billAddItemTappable = await tappable($('#addBillItemBtn'));
await back(); out.backClosesBill = !$('#billPanel').classList.contains('open') + ' on ' + screen();
await back(); out.backLeavesConsult = screen();

$('#card-tools').click(); await wait(900);
showOnly('medCalcSection'); document.body.click(); await wait(900); out.toolSub = screen();
await back(); out.backFromToolSub = screen();
await back(); out.backFromTools = screen();

await tab('patient');
out.patientButtonsTappable = await tappable($('#patientTableBody .btn-checkin-p'));
return out;
