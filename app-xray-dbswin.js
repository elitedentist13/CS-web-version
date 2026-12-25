// app-xray-dbswin.js — Duerr DBSWIN: open (or create) the current patient in DBSWIN
//
// Opens a csdbswin:// link. Windows then runs tools/installer-dbswin on this PC,
// so Chrome's local-network block does not apply. The link cannot answer back:
// DBSWIN problems are shown by the bridge in its own Windows message.
//
// Independent of csxray:// and the other X-ray bridges; it does not wrap or
// change any function in app-xray.js. Removing this file from index.html
// removes the feature.
(function () {
    'use strict';

    var TEXT = {
        openHint: ['Open this patient in DBSWIN, or create the record if it is new. The clinic prefix is removed from the chart number.',
            '在 DBSWIN 開啟此病人；如未有紀錄則新增。病歷號會移除診所前綴。',
            '在 DBSWIN 打开此患者；如没有记录则新建。病历号会去掉诊所前缀。'],
        needPatient: ['Select a patient first.', '請先選擇病人。', '请先选择患者。'],
        needData: ['DBSWIN needs a chart number, an English surname and given name, and a date of birth. Please complete the patient record first.',
            'DBSWIN 需要病歷號、英文姓氏及名字，以及出生日期。請先補全病人資料。',
            'DBSWIN 需要病历号、英文姓氏及名字，以及出生日期。请先补全患者资料。'],
        opening: ['Opening {NO} in DBSWIN. If Chrome asks, choose Open and tick Always allow. If nothing happens, run "Install DBSWIN Bridge" on this PC once.',
            '正在 DBSWIN 開啟 {NO}。如 Chrome 詢問，請選擇開啟並勾選一律允許。如沒有反應，請在此電腦執行一次「Install DBSWIN Bridge」。',
            '正在 DBSWIN 打开 {NO}。如 Chrome 询问，请选择打开并勾选始终允许。如没有反应，请在此电脑运行一次“Install DBSWIN Bridge”。']
    };

    function tr(key, vars) {
        var lang = (typeof getAppLang === 'function') ? String(getAppLang() || '') : 'en';
        var i = /^zh-(CN|Hans)/i.test(lang) ? 2 : (/^zh/i.test(lang) ? 1 : 0);
        var s = TEXT[key][i];
        Object.keys(vars || {}).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
        return s;
    }

    function notify(msg, kind) {
        if (typeof xrayNotify === 'function') xrayNotify(msg, kind);
        else window.alert(msg);
    }

    function bareChartNo(patient) {
        var raw = String(patient.patient_no || '').trim();
        var bare = (typeof clinicNoNumbersOnly === 'function') ? clinicNoNumbersOnly(raw) : '';
        return bare || (raw.match(/\d+/) || [''])[0];   // the bridge strips any prefix again
    }

    function openInDbswin() {
        var p = (typeof xrayResolveCurrentPatient === 'function') ? xrayResolveCurrentPatient() : null;
        if (!p || !p.id) { notify(tr('needPatient'), 'error'); return; }
        if (typeof xrayEnsurePatientForBridge === 'function') xrayEnsurePatientForBridge(p, send);
        else send(p);
    }

    function send(p) {
        var q = {
            patient_no: bareChartNo(p),
            patient_name: String(p.full_name || '').trim(),
            dob: String(p.dob || '').slice(0, 10),
            sex: p.sex || '',
            phone: p.phone_number || p.phone || p.mobile_phone || ''
        };
        // Same rule as the bridge, so staff hear about it in Banana first.
        var words = q.patient_name.replace(/[^A-Za-z ,]/g, ' ').split(/[ ,]+/).filter(Boolean);
        if (!q.patient_no || !q.dob || words.length < 2) { notify(tr('needData'), 'error'); return; }

        var link = document.createElement('a');
        link.href = 'csdbswin://patient?' + Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) {
            return k + '=' + encodeURIComponent(q[k]);
        }).join('&');
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        link.remove();
        notify(tr('opening', { NO: q.patient_no }), 'info');
    }

    function refreshHint() {
        var b = document.getElementById('btnOpenDbswin');
        if (b) b.title = tr('openHint');
    }

    function addButton() {
        var after = document.getElementById('btnOpenRayscan');
        if (!after || document.getElementById('btnOpenDbswin')) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.id = 'btnOpenDbswin';
        b.className = 'xray-sys-btn xray-sys-dbswin';
        b.style.borderColor = b.style.color = '#1d4ed8';
        b.innerHTML = '<span class="sys-icon">🦷</span><span>DBSWIN</span>';
        b.addEventListener('click', openInDbswin);
        after.parentNode.insertBefore(b, after.nextSibling);
        refreshHint();
    }

    document.addEventListener('app-lang-change', refreshHint);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton);
    else addButton();
})();
