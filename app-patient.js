// ════════════════════════════════════════════════════════════════
// PATIENT STATE
// ════════════════════════════════════════════════════════════════
var selPatientId  = null;
var editPatientId = null;
/** Snapshot of patients.clinic_tag when edit modal opened (for refilling dropdown after clinics load). */
var editPatientLoadedClinicTag = '';
var editPatientLoadedReferredBy = '';
var selPatientClinicTag = null;
/** Last fetched patient list (for i18n re-render). */
var patientListCache = [];
var PATIENT_DIR_PAGE_SIZE = 100;
var PATIENT_DIR_PAGE_SIZE_OPTIONS = [50, 100, 200];
var patientDirPageIndex = 0;
var patientDirTotalCount = 0;
var patientDirFetchToken = 0;
var patientDirSearchTimer = null;
/**
 * When set, the patient directory shows this Advanced Search result set
 * (client-side paging) instead of live Supabase pages.
 */
var patientDirAdvFilterList = null;
/** Patient row shown in treatment-history modal (language refresh). */
var _patientDetailsPatient = null;

function patTr(key) {
    return typeof t === 'function' ? t(key) : key;
}

function patTrRepl(key, pairs) {
    var s = patTr(key);
    if (!pairs) return s;
    for (var k in pairs) {
        if (Object.prototype.hasOwnProperty.call(pairs, k)) {
            s = s.split('{' + k + '}').join(String(pairs[k]));
        }
    }
    return s;
}

function readBananaIndexField(selectId) {
    var sel = g(selectId);
    if (!sel || !sel.value) return null;
    var n = parseInt(sel.value, 10);
    return (n >= 1 && n <= 10) ? n : null;
}

function readBananaNotesField(inputId) {
    var el = g(inputId);
    if (!el) return null;
    var txt = String(el.value || '').trim();
    return txt ? txt : null;
}

/** Patient id for quick banana edit from directory list. */
var patientDirBananaEditId = null;

function patientDirBananaIndexValue(p) {
    if (!p || p.banana_index == null || p.banana_index === '') return null;
    var n = parseInt(p.banana_index, 10);
    return (n >= 1 && n <= 10) ? n : null;
}

function patientDirBananaNotesText(p) {
    if (!p) return '';
    return String(p.banana_notes || '').trim();
}

function patientDirBananaCellHtml(p) {
    var idx = patientDirBananaIndexValue(p);
    if (idx == null) {
        return '<span class="patient-dir-banana-empty">-</span>';
    }
    var level = idx >= 8 ? 3 : (idx >= 4 ? 2 : 1);
    var scoreCls = 'pd-banana-score pd-banana-lv' + level;
    var label = patTrRepl('patient.dirBanana.scoreTitle', { N: idx });
    var notes = patientDirBananaNotesText(p);
    if (notes) {
        var preview = notes.length > 120 ? notes.slice(0, 117) + '…' : notes;
        return '<button type="button" class="patient-dir-banana-link ' + scoreCls + ' has-notes" data-id="' +
            esc(p.id) + '" title="' + esc(label + '\n' + preview + '\n\n' + patTr('patient.dirBanana.linkTitle')) + '">' +
            idx + '</button>';
    }
    return '<span class="' + scoreCls + '" title="' + esc(label) + '">' + idx + '</span>';
}

function openPatientDirBananaPanel(patientId) {
    var p = (patientListCache || []).find(function(x) {
        return String(x.id) === String(patientId);
    });
    if (!p) return;
    patientDirBananaEditId = p.id;
    var idxVal = patientDirBananaIndexValue(p);
    sv('patientDir_banana_index', idxVal != null ? String(idxVal) : '');
    sv('patientDir_banana_notes', patientDirBananaNotesText(p));
    var meta = g('patientBananaMeta');
    if (meta) {
        var bits = [];
        if (p.patient_no) bits.push('# ' + p.patient_no);
        var nameLine = typeof patientDetailsNameLine === 'function'
            ? patientDetailsNameLine(p)
            : (String(p.full_name || '').trim() || '—');
        bits.push(nameLine);
        meta.textContent = bits.join(' · ');
    }
    openModal('patientBananaModal');
}

function savePatientDirBananaPanel() {
    if (!patientDirBananaEditId) return;
    var idx = readBananaIndexField('patientDir_banana_index');
    var notes = readBananaNotesField('patientDir_banana_notes');
    var payload = {
        banana_index: idx,
        banana_notes: notes
    };
    var savedId = patientDirBananaEditId;
    function doneSave() {
        closeModal('patientBananaModal');
        patientDirBananaEditId = null;
        (patientListCache || []).forEach(function(row) {
            if (String(row.id) === String(savedId)) {
                row.banana_index = payload.banana_index;
                row.banana_notes = payload.banana_notes;
            }
        });
        renderPatients(patientListCache);
        var savedP = (patientListCache || []).find(function (row) {
            return String(row.id) === String(savedId);
        });
        if (typeof patientViewOnActiveChange === 'function') patientViewOnActiveChange(savedP);
        alert(patTr('patient.dirBanana.saved'));
    }
    SB.from('patients').update(payload).eq('id', savedId)
    .then(function(r) {
        if (!r.error) { doneSave(); return; }
        alert(bananaSaveErrorMessage(r.error));
    });
}

/** Unticking only hides/deactivates the fields; values stay so re-ticking restores them. */
function toggleAddBananaInfoZone() {
    var chk = g('banana_info_enabled');
    var body = g('addBananaInfoBody');
    var idx = g('banana_index');
    var nts = g('banana_notes');
    var on = !!(chk && chk.checked);
    if (body) {
        body.classList.toggle('is-disabled', !on);
        body.hidden = !on;
    }
    if (idx) idx.disabled = !on;
    if (nts) nts.disabled = !on;
}

function toggleEditBananaInfoZone(forceDisabled) {
    var chk = g('edit_banana_info_enabled');
    var body = g('editAddBananaInfoBody');
    var idx = g('edit_banana_index');
    var nts = g('edit_banana_notes');
    var on = !!(chk && chk.checked);
    var disabled = !!forceDisabled || !on;
    if (body) {
        body.classList.toggle('is-disabled', disabled);
        body.hidden = !on;
    }
    if (chk) chk.disabled = !!forceDisabled;
    if (idx) idx.disabled = disabled;
    if (nts) nts.disabled = disabled;
}

/**
 * banana_index is only kept while the zone is ticked; banana_notes is always kept
 * (hidden + inactive when unticked) so it is never silently lost.
 */
function readBananaPayload(enabledId, indexId, notesId) {
    var on = !!(g(enabledId) && g(enabledId).checked);
    return {
        banana_index: on ? readBananaIndexField(indexId) : null,
        banana_notes: readBananaNotesField(notesId)
    };
}

function bananaSaveErrorMessage(err) {
    var msg = String((err && err.message) || '');
    if (msg.toLowerCase().indexOf('banana_') >= 0) {
        return patTr('patient.alertBananaColumnsMissing') + '\n\n' + msg;
    }
    return trRepl('appt.msg.error', { MSG: msg });
}

function refreshPatientSexSelects() {
    ['sex', 'edit_sex'].forEach(function(id) {
        var sel = g(id);
        if (!sel || !sel.options.length) return;
        var cur = sel.value;
        if (sel.options[0]) sel.options[0].textContent = patTr('patient.form.select');
        var mOpt = sel.querySelector('option[value="M"]');
        var fOpt = sel.querySelector('option[value="F"]');
        if (mOpt) mOpt.textContent = patTr('patient.form.sexMale');
        if (fOpt) fOpt.textContent = patTr('patient.form.sexFemale');
        sel.value = cur;
    });
}

/** HK district codes for residential_district (labels reuse ai.district.* i18n). */
var PATIENT_RES_DISTRICT_CODES = [
    'central_western', 'wanchai', 'eastern', 'southern',
    'yautsimmong', 'shamshuipo', 'klncity', 'wongtaisin', 'kwuntong',
    'tuenmun', 'yuenlong', 'tsuenwan', 'kwaising', 'north', 'tupo',
    'shatin', 'saikung', 'islands'
];

var PATIENT_RES_DISTRICT_LABEL_KEYS = {
    central_western: 'ai.district.centralWestern',
    wanchai: 'ai.district.wanchai',
    eastern: 'ai.district.eastern',
    southern: 'ai.district.southern',
    yautsimmong: 'ai.district.yauTsimMong',
    shamshuipo: 'ai.district.shamShuiPo',
    klncity: 'ai.district.kowloonCity',
    wongtaisin: 'ai.district.wongTaiSin',
    kwuntong: 'ai.district.kwunTong',
    tuenmun: 'ai.district.tuenMun',
    yuenlong: 'ai.district.yuenLong',
    tsuenwan: 'ai.district.tsuenWan',
    kwaising: 'ai.district.kwaiTsing',
    north: 'ai.district.northNt',
    tupo: 'ai.district.taiPo',
    shatin: 'ai.district.shaTin',
    saikung: 'ai.district.saiKung',
    islands: 'ai.district.islands'
};

var _patientResDistrictInited = false;

function patientResDistrictLabel(code) {
    var key = PATIENT_RES_DISTRICT_LABEL_KEYS[code];
    return key ? patTr(key) : code;
}

function initPatientResidentialDistrictSelectsOnce() {
    if (_patientResDistrictInited) return;
    _patientResDistrictInited = true;
    refreshPatientResidentialDistrictSelects();
}

function refreshPatientResidentialDistrictSelects() {
    ['residentialDistrict', 'edit_residentialDistrict'].forEach(function(id) {
        var sel = g(id);
        if (!sel) return;
        var cur = sel.value;
        sel.innerHTML = '';
        var blank = document.createElement('option');
        blank.value = '';
        blank.textContent = patTr('patient.form.resDistrictSelect');
        sel.appendChild(blank);
        PATIENT_RES_DISTRICT_CODES.forEach(function(code) {
            var o = document.createElement('option');
            o.value = code;
            o.textContent = patientResDistrictLabel(code);
            sel.appendChild(o);
        });
        if (cur) {
            for (var i = 0; i < sel.options.length; i++) {
                if (sel.options[i].value === cur) {
                    sel.value = cur;
                    break;
                }
            }
        }
    });
}

function readPatientExtraFields(isEdit) {
    var mob = g(isEdit ? 'edit_mobilePhone' : 'mobilePhone');
    var dist = g(isEdit ? 'edit_residentialDistrict' : 'residentialDistrict');
    var fam = g(isEdit ? 'edit_familyHistory' : 'familyHistory');
    var ref = g(isEdit ? 'edit_referredBy' : 'referredBy');
    var refId = g(isEdit ? 'edit_referredById' : 'referredById');
    var refKind = document.querySelector('input[name="refKind_' + (isEdit ? 'edit_referredBy' : 'referredBy') + '"]:checked:not(:disabled)');
    return {
        mobile_phone: mob ? String(mob.value || '').trim() || null : null,
        residential_district: dist ? String(dist.value || '').trim() || null : null,
        family_history: fam ? String(fam.value || '').trim() || null : null,
        referred_by: ref ? String(ref.value || '').trim() || null : null,
        referrer_id: refId ? String(refId.value || '').trim() || null : null,
        referral_kind: refKind ? refKind.value : ''
    };
}

function refreshPatientDirI18n() {
    if (typeof refreshPatientSexSelects === 'function') refreshPatientSexSelects();
    if (typeof refreshPatientResidentialDistrictSelects === 'function') {
        refreshPatientResidentialDistrictSelects();
    }
    if (patientListCache.length && typeof renderPatients === 'function') {
        renderPatients(patientListCache);
    }
    if (typeof refreshPatientDirPaginationUI === 'function') {
        refreshPatientDirPaginationUI(false);
    }
    var sec = g('patientSection');
    if (sec && typeof applyI18nInRoot === 'function') {
        if (patientListCache.length || sec.style.display !== 'none') {
            applyI18nInRoot(sec);
        }
    }
    ['addPatientModal', 'editPatientModal', 'patientDetailsModal'].forEach(function(mid) {
        var mod = g(mid);
        if (!mod) return;
        if (mod.style.display === 'block' && typeof applyI18nInRoot === 'function') {
            applyI18nInRoot(mod);
        }
    });
    refreshPatientSexSelects();
    var addModal = g('addPatientModal');
    if (addModal && addModal.style.display === 'block') {
        if (typeof toggleAddBananaInfoZone === 'function') toggleAddBananaInfoZone();
        if (typeof updateAddPatientNoAvailabilityUI === 'function') {
            updateAddPatientNoAvailabilityUI();
        }
    }
    var editModal = g('editPatientModal');
    if (editModal && editModal.style.display === 'block') {
        fillEditPatientClinicSelect(editPatientLoadedClinicTag);
        if (typeof toggleEditBananaInfoZone === 'function') {
            toggleEditBananaInfoZone(currentRole === 'nurse');
        }
        setEditPatientModalForRole();
    }
    if (_patientDetailsPatient && selPatientId) {
        refreshPatientDetailsModalHeader(_patientDetailsPatient);
        refreshPatientDetailsBulkSection();
    }
    if (typeof refreshPatientViewsI18n === 'function') refreshPatientViewsI18n();
    var detModal = g('patientDetailsModal');
    if (detModal && detModal.style.display === 'block' && selPatientId) {
        if (typeof loadTreatments === 'function') loadTreatments(selPatientId);
    }
}

/** Sources where the user is already browsing the directory — do not overwrite search. */
var PATIENT_DIR_SEARCH_SKIP_SOURCES = {
    'patient-row': true,
    'patient-history': true,
    'patient-directory': true
};

function patientDirSearchTextFromPatient(p) {
    if (!p) return '';
    var no = String(p.patient_no || '').trim();
    if (no) return no;
    var cn = String(p.chinese_name || '').trim();
    if (cn) return cn;
    var en = String(p.full_name || '').trim();
    if (en) return en;
    var ph = String(p.phone_number || p.mobile_phone || '').trim();
    if (ph) return ph;
    return '';
}

var patientDirScrollActivePending = false;
/** When set, a directory fetch that misses this id retries once with clinic filter = All. */
var patientDirEnsurePatientId = null;

function clearPatientDirAdvLockForLiveSearch() {
    if (patientDirAdvFilterList == null) return;
    patientDirAdvFilterList = null;
    var root = document.getElementById('patientViewDirectory');
    if (root) root.classList.remove('patient-dir-adv-filtered');
    if (typeof window.PatientAdvancedSearch !== 'undefined' &&
        typeof window.PatientAdvancedSearch.onDirectoryLiveSearch === 'function') {
        window.PatientAdvancedSearch.onDirectoryLiveSearch();
    }
}

function applyPatientDirSearchQuery(q, patientId) {
    var qEl = g('searchInput');
    if (!qEl || !q) return;
    var cur = String(qEl.value || '').trim();
    var inCache = patientId && (patientListCache || []).some(function (row) {
        return row && String(row.id) === String(patientId);
    });
    if (cur === q && inCache && patientDirAdvFilterList == null) {
        patientDirEnsurePatientId = null;
        updatePatientDirActiveRowHighlight();
        scrollPatientDirActiveRowIntoView();
        return;
    }
    qEl.value = q;
    patientDirScrollActivePending = true;
    clearPatientDirAdvLockForLiveSearch();
    if (typeof schedulePatientDirSearch === 'function') {
        clearTimeout(patientDirSearchTimer);
        fetchPatients({ resetPage: true, clearAdv: true });
    } else if (typeof fetchPatients === 'function') {
        fetchPatients({ resetPage: true, clearAdv: true });
    }
}

/**
 * Patient directory: click on a filled active-patient card copies that
 * patient into #searchInput and runs the live search so the row is fetched.
 */
function searchPatientDirFromActiveCard(p) {
    if (!p || !p.id) return;
    if (typeof sectionVisible === 'function' && !sectionVisible('patientSection')) return;
    if (typeof patViewSetMode === 'function') {
        patViewSetMode('directory', { skipScroll: true });
    }
    selPatientId = p.id;
    selPatientClinicTag = p[PATIENT_CLINIC_TAG_FIELD] ||
        (typeof currentClinicCodeForTagging === 'function'
            ? currentClinicCodeForTagging()
            : '');
    _patientDetailsPatient = p;
    patientDirEnsurePatientId = String(p.id);
    var q = patientDirSearchTextFromPatient(p);
    if (q) {
        applyPatientDirSearchQuery(q, p.id);
        updatePatientDirActiveRowHighlight();
        var searchEl = g('searchInput');
        if (searchEl && typeof searchEl.focus === 'function') {
            try { searchEl.focus(); searchEl.select(); } catch (_) {}
        }
        return;
    }
    if (typeof SB === 'undefined' || !SB.from) return;
    SB.from('patients')
        .select('id,patient_no,full_name,chinese_name,phone_number,mobile_phone,' + PATIENT_CLINIC_TAG_FIELD)
        .eq('id', p.id)
        .limit(1)
        .then(function (r) {
            if (!r.data || !r.data[0]) return;
            var row = r.data[0];
            overlayCanonicalPatientFields(p, row);
            var q2 = patientDirSearchTextFromPatient(row);
            if (!q2) return;
            applyPatientDirSearchQuery(q2, row.id);
            updatePatientDirActiveRowHighlight();
        });
}

function syncPatientDirSearchFromActivePatient(p, source) {
    if (!p || !p.id) return;
    var src = String(source || '');
    if (source && PATIENT_DIR_SEARCH_SKIP_SOURCES[source]) return;
    if (src.indexOf('consultation-') === 0 || src.indexOf('active-slot-') === 0) return;
    var q = patientDirSearchTextFromPatient(p);
    if (q) {
        applyPatientDirSearchQuery(q, p.id);
        return;
    }
    if (typeof SB === 'undefined' || !SB.from) return;
    SB.from('patients')
        .select('id,patient_no,full_name,chinese_name,phone_number,mobile_phone')
        .eq('id', p.id)
        .limit(1)
        .then(function (r) {
            if (!r.data || !r.data[0]) return;
            if (selPatientId && String(selPatientId) !== String(p.id)) return;
            var row = r.data[0];
            var q2 = patientDirSearchTextFromPatient(row);
            if (q2) applyPatientDirSearchQuery(q2, row.id);
        });
}

function scrollPatientDirActiveRowIntoView() {
    if (!selPatientId) return;
    var tb = g('patientTableBody');
    if (!tb) return;
    var activeId = String(selPatientId);
    var row = null;
    tb.querySelectorAll('tr[data-patient-id]').forEach(function (tr) {
        if (String(tr.getAttribute('data-patient-id') || '') === activeId) row = tr;
    });
    if (row && row.scrollIntoView) {
        row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
}

function setDirectoryActivePatient(p, source) {
    if (!p || !p.id) return;
    if (_patientDetailsPatient && String(_patientDetailsPatient.id) === String(p.id) &&
        _patientDetailsPatient !== p) {
        Object.keys(p).forEach(function (k) {
            if (p[k] != null && p[k] !== '') _patientDetailsPatient[k] = p[k];
        });
        p = _patientDetailsPatient;
    } else {
        _patientDetailsPatient = p;
    }
    selPatientId = p.id;
    selPatientClinicTag = p[PATIENT_CLINIC_TAG_FIELD] ||
        (typeof currentClinicCodeForTagging === 'function'
            ? currentClinicCodeForTagging()
            : '');
    if (typeof conPatientId !== 'undefined') conPatientId = p.id;
    if (typeof conPatientData !== 'undefined') {
        if (conPatientData && String(conPatientData.id) === String(p.id) && conPatientData !== p) {
            Object.keys(p).forEach(function (k) {
                if (p[k] != null && p[k] !== '') conPatientData[k] = p[k];
            });
        } else {
            conPatientData = p;
        }
    }
    syncPatientDirSearchFromActivePatient(p, source);
    updatePatientDirActiveRowHighlight();
    try {
        document.dispatchEvent(new CustomEvent('app-active-patient-change', {
            detail: { patient: p, source: source || 'patient-directory' }
        }));
    } catch (_) {}
    if (typeof patientViewOnActiveChange === 'function') {
        patientViewOnActiveChange(p);
    }
}

function updatePatientDirActiveRowHighlight() {
    var tb = g('patientTableBody');
    if (!tb) return;
    var active = selPatientId ? String(selPatientId) : '';
    tb.querySelectorAll('tr[data-patient-id]').forEach(function(row) {
        var rid = String(row.getAttribute('data-patient-id') || '');
        row.classList.toggle('patient-dir-row-active', !!active && rid === active);
    });
}

// ════════════════════════════════════════════════════════════════
// PATIENT NUMBER — one shared sequence (010000+) for all clinics;
// clinic_tag is for search / identification only.
// ════════════════════════════════════════════════════════════════
var MIN_PATIENT_REG_NO       = 10000; // display 010000
var MAX_PATIENT_REG_NO       = 999999;
var addPatientNoCheckTimer = null;
var PATIENT_NO_PAGE_SIZE = 1000;

/**
 * Loads all patient_no values (paginated) to compute the next global registry number.
 * Supabase does not aggregate MAX in client; paging avoids silently using only the first chunk.
 */
function collectAllPatientNumbersThen(cb) {
    var acc = [];

    function page(from) {
        var to = from + PATIENT_NO_PAGE_SIZE - 1;
        SB.from('patients')
            .select('patient_no')
            .order('patient_no', { ascending: true })
            .range(from, to)
            .then(function(r) {
                if (r.error) {
                    if (typeof cb === 'function') cb(null, r.error);
                    return;
                }
                var rows = r.data || [];
                rows.forEach(function(row) {
                    if (row && row.patient_no != null) acc.push(row.patient_no);
                });
                if (rows.length < PATIENT_NO_PAGE_SIZE) {
                    if (typeof cb === 'function') cb(acc, null);
                    return;
                }
                page(to + 1);
            })
            .catch(function(e) {
                if (typeof cb === 'function') cb(null, e || new Error('patient_no fetch failed'));
            });
    }

    page(0);
}

/** Returns normalized numeric core or null if invalid/out of range. */
function normalizePatientNoInput(raw) {
    var digits = (typeof patientNoDigitWidth === 'function') ? patientNoDigitWidth() : 6;
    var minReg = (typeof patientNoMinReg === 'function') ? patientNoMinReg() : MIN_PATIENT_REG_NO;
    var maxReg = (typeof patientNoMaxReg === 'function') ? patientNoMaxReg() : MAX_PATIENT_REG_NO;
    var core = (typeof stripPatientNoPrefix === 'function')
        ? stripPatientNoPrefix(raw)
        : String(raw || '').trim();
    var s = String(core || '').trim().replace(/\D/g, '');
    if (!s.length) return null;
    if (s.length > digits) return null;
    var n = parseInt(s, 10);
    if (isNaN(n) || n < minReg || n > maxReg) return null;
    return (typeof formatPatientNoFromNumber === 'function')
        ? formatPatientNoFromNumber(n)
        : String(n).padStart(digits, '0');
}

/** True if any patient row already uses this patient_no (all clinics). */
function patientNoDupQuery(normalizedSix) {
    return SB.from('patients')
        .select('id')
        .eq('patient_no', normalizedSix)
        .limit(1);
}

/** Selected clinic row id in the add-patient modal (defaults to login clinic when filled). */
function addPatientSelectedClinicId() {
    var sel = g('addPatientClinicSelect');
    if (!sel) return '';
    return String(sel.value || '').trim();
}

/** Tag stored on patients row for the modal’s clinic pick (matches login tagging rules). */
function addPatientClinicTagFromSelect() {
    var id = addPatientSelectedClinicId();
    if (!id) return '';
    var rec =
        typeof clinicRecordFromId === 'function'
            ? clinicRecordFromId(id)
            : null;
    if (rec) {
        var code = String(rec.clinic_code || '').trim();
        if (code) return code;
    }
    return String(id);
}

/** Populate clinic list; defaults selection to global login clinic (`currentClinicId`). */
function fillAddPatientClinicSelect() {
    var sel = g('addPatientClinicSelect');
    if (!sel) return;

    var defaultId =
        typeof currentClinicId !== 'undefined' && currentClinicId
            ? String(currentClinicId)
            : '';

    sel.innerHTML = '';

    if (typeof APP_CLINICS === 'undefined' || !APP_CLINICS.length) {
        sel.innerHTML = '<option value="">' + esc(patTr('patient.select.noClinics')) + '</option>';
        return;
    }

    var clinicOpts = (typeof clinicsForWorkingSession === 'function')
        ? clinicsForWorkingSession()
        : APP_CLINICS;
    clinicOpts.forEach(function(c) {
        var label = (typeof clinicDisplayName === 'function')
            ? clinicDisplayName(c)
            : (c.english_name || c.chinese_name || (typeof clinicDisplayFallback === 'function'
                ? clinicDisplayFallback()
                : patTr('common.clinic')));
        var o = document.createElement('option');
        o.value = String(c.id);
        o.textContent = label;
        sel.appendChild(o);
    });

    var match =
        defaultId &&
        Array.from(sel.options).some(function(opt) {
            return opt.value === defaultId;
        });
    sel.value = match ? defaultId : String((clinicOpts[0] && clinicOpts[0].id) || '');
}

function editPatientSelectedClinicId() {
    var sel = g('editPatientClinicSelect');
    if (!sel) return '';
    return String(sel.value || '').trim();
}

function editPatientClinicTagFromSelect() {
    var id = editPatientSelectedClinicId();
    if (!id) return '';
    var rec =
        typeof clinicRecordFromId === 'function'
            ? clinicRecordFromId(id)
            : null;
    if (rec) {
        var code = String(rec.clinic_code || '').trim();
        if (code) return code;
    }
    return String(id);
}

/** Populate edit modal clinic list; pre-select from existing patients.clinic_tag. */
function fillEditPatientClinicSelect(storedClinicTag) {
    var sel = g('editPatientClinicSelect');
    if (!sel) return;

    sel.innerHTML = '';

    if (typeof APP_CLINICS === 'undefined' || !APP_CLINICS.length) {
        sel.innerHTML = '<option value="">' + esc(patTr('patient.select.noClinics')) + '</option>';
        return;
    }

    APP_CLINICS.forEach(function(c) {
        var label = (typeof clinicDisplayName === 'function')
            ? clinicDisplayName(c)
            : (c.english_name || c.chinese_name || (typeof clinicDisplayFallback === 'function'
                ? clinicDisplayFallback()
                : patTr('common.clinic')));
        var o = document.createElement('option');
        o.value = String(c.id);
        o.textContent = label;
        sel.appendChild(o);
    });

    var preferred =
        typeof clinicIdFromStoredPatientTag === 'function'
            ? clinicIdFromStoredPatientTag(storedClinicTag)
            : '';
    var matchPreferred =
        preferred &&
        Array.from(sel.options).some(function(opt) {
            return opt.value === preferred;
        });
    var defaultId =
        typeof currentClinicId !== 'undefined' && currentClinicId
            ? String(currentClinicId)
            : '';
    var matchLogin =
        defaultId &&
        Array.from(sel.options).some(function(opt) {
            return opt.value === defaultId;
        });

    if (matchPreferred) sel.value = preferred;
    else if (matchLogin) sel.value = defaultId;
    else sel.value = String(APP_CLINICS[0].id || '');
}

/** If clinics arrive after the edit modal opened, repopulate options without losing context. */
function refreshEditPatientClinicIfModalOpen() {
    if (!editPatientId) return;
    var m = g('editPatientModal');
    if (!m || m.style.display !== 'block') return;
    fillEditPatientClinicSelect(editPatientLoadedClinicTag);
}

function scheduleAddPatientNoAvailabilityCheck() {
    clearTimeout(addPatientNoCheckTimer);
    addPatientNoCheckTimer = setTimeout(updateAddPatientNoAvailabilityUI, 320);
}

function updateAddPatientNoAvailabilityUI() {
    var inp  = g('preview_patientNo');
    var stat = g('addPatientNoStatus');
    if (!inp || !stat) return;

    var norm = normalizePatientNoInput(inp.value);
    if (!norm) {
        stat.textContent =
            inp.value.trim() ? patTr('patient.noStatusRange') : '';
        stat.style.color = '#64748b';
        return;
    }

    patientNoDupQuery(norm).then(function(r) {
        if (!stat) return;
        var taken = !r.error && r.data && r.data.length > 0;
        stat.textContent = taken
            ? patTr('patient.noStatusTaken')
            : patTr('patient.noStatusAvailable');
        stat.style.color = taken ? 'var(--danger)' : '#15803d';
    });
}

function genPatientNo(cb) {
    collectAllPatientNumbersThen(function(list, err) {
        if (err) {
            if (typeof cb === 'function') cb(null, err);
            return;
        }
        var minReg = (typeof patientNoMinReg === 'function') ? patientNoMinReg() : MIN_PATIENT_REG_NO;
        var maxReg = (typeof patientNoMaxReg === 'function') ? patientNoMaxReg() : MAX_PATIENT_REG_NO;
        var digits = (typeof patientNoDigitWidth === 'function') ? patientNoDigitWidth() : 6;
        var used = {};
        (list || []).forEach(function(no) {
            var n = (typeof parsePatientNoCore === 'function')
                ? parsePatientNoCore(no)
                : null;
            if (n != null) used[n] = true;
        });

        var nextNum = null;
        var usedNums = Object.keys(used).map(function(k) { return parseInt(k, 10); });
        if (usedNums.length) {
            var candidate = Math.max.apply(null, usedNums) + 1;
            if (candidate <= maxReg && !used[candidate]) nextNum = candidate;
        } else {
            nextNum = minReg;
        }

        if (nextNum == null) {
            for (var n = minReg; n <= maxReg; n++) {
                if (!used[n]) {
                    nextNum = n;
                    break;
                }
            }
        }

        if (nextNum == null) {
            if (typeof cb === 'function') cb(null);
            return;
        }

        var out = (typeof formatPatientNoFromNumber === 'function')
            ? formatPatientNoFromNumber(nextNum)
            : String(nextNum).padStart(digits, '0');
        if (typeof cb === 'function') cb(out);
    });
}

function applyAddPatientPrefill(prefill) {
    if (!prefill) return;
    var fn = prefill.fullName != null ? String(prefill.fullName).trim() : '';
    var cn = prefill.chineseName != null ? String(prefill.chineseName).trim() : '';
    var ph = prefill.phone != null ? String(prefill.phone).trim() : '';
    if (fn && g('fullName')) g('fullName').value = fn;
    if (cn && g('chineseName')) g('chineseName').value = cn;
    if (ph && g('phone')) g('phone').value = ph;
    var hk = prefill.hkid != null ? String(prefill.hkid).trim() : '';
    if (hk && g('hkid')) g('hkid').value = hk;
}

function openAddPatient(prefill) {
    prefill = prefill || null;
    g('patientForm').reset();
    if (typeof COUPONS !== 'undefined' && COUPONS.resetReferrerPicker) COUPONS.resetReferrerPicker('referredBy');
    sv('preview_patientNo','');
    if (g('banana_info_enabled')) {
        g('banana_info_enabled').checked = false;
        g('banana_info_enabled').onchange = toggleAddBananaInfoZone;
    }
    toggleAddBananaInfoZone();
    var st = g('addPatientNoStatus');
    if (st) { st.textContent = ''; st.style.color = '#64748b'; }
    fillAddPatientClinicSelect();
    ensureModalNoBackdropClose('addPatientModal');
    openModal('addPatientModal');
    var am = g('addPatientModal');
    if (am && typeof applyI18nInRoot === 'function') applyI18nInRoot(am);
    initPatientResidentialDistrictSelectsOnce();
    refreshPatientSexSelects();
    refreshPatientResidentialDistrictSelects();
    applyAddPatientPrefill(prefill);
    if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(function () { applyAddPatientPrefill(prefill); });
    }
    if (typeof programSettingBool === 'function' && programSettingBool('default_patient_female', false)) {
        sv('sex', 'F');
    }
    var autoGen = (typeof programSettingBool !== 'function') || programSettingBool('auto_generate_patient_code', true);
    if (!autoGen) return;
    genPatientNo(function(no, err) {
        if (no) {
            sv('preview_patientNo', no);
            updateAddPatientNoAvailabilityUI();
            applyAddPatientPrefill(prefill);
            return;
        }
        sv('preview_patientNo', '');
        if (!st) return;
        if (err) {
            st.textContent = patTrRepl('patient.alertVerifyNoFail', {
                MSG: (err && err.message) ? err.message : String(err)
            });
        } else {
            st.textContent = patTr('patient.noStatusExhausted');
        }
        st.style.color = 'var(--danger)';
    });
}

// ════════════════════════════════════════════════════════════════
// PATIENT — ADD
// ════════════════════════════════════════════════════════════════
function submitAddPatient(e) {
    e.preventDefault();

    var no = normalizePatientNoInput(g('preview_patientNo').value);
    if (!no) {
        alert(patTr('patient.alertInvalidNo'));
        return;
    }

    if (!addPatientSelectedClinicId()) {
        alert(patTr('patient.alertSelectClinic'));
        return;
    }

    var ctAdd = addPatientClinicTagFromSelect();
    if (!ctAdd) {
        alert(patTr('patient.alertSelectClinic'));
        return;
    }

    patientNoDupQuery(no).then(function(dupr) {
        if (dupr.error) {
            alert(patTrRepl('patient.alertVerifyNoFail', { MSG: dupr.error.message }));
            return;
        }
        if (dupr.data && dupr.data.length) {
            alert(patTr('patient.alertNoInUse'));
            updateAddPatientNoAvailabilityUI();
            return;
        }

        var payload = {
            patient_no:     no,
            full_name:      (g('fullName').value     ||'').trim(),
            chinese_name:   (g('chineseName').value  ||'').trim()||null,
            phone_number:   (g('phone').value        ||'').trim()||null,
            email:          (g('email').value        ||'').trim()||null,
            sex:             g('sex').value           ||null,
            dob:             g('dob').value           ||null,
            hkid:           (g('hkid').value         ||'').trim()||null,
            insurance_no:   (g('insuranceNo').value  ||'').trim()||null,
            occupation:     (g('occupation').value   ||'').trim()||null,
            address:        (g('address').value      ||'').trim()||null,
            medical_alerts: (g('alerts').value       ||'').trim()||null,
            remarks:        (g('remarks').value      ||'').trim()||null
        };
        Object.assign(payload, readBananaPayload('banana_info_enabled', 'banana_index', 'banana_notes'));
        var extra = readPatientExtraFields(false);
        payload.mobile_phone = extra.mobile_phone;
        payload.residential_district = extra.residential_district;
        payload.family_history = extra.family_history;
        payload.referred_by = extra.referred_by;
        payload[PATIENT_CLINIC_TAG_FIELD] = ctAdd;
        function finishInsert(r) {
            var row = r.data && r.data[0] ? r.data[0] : null;

            function afterSaveUi() {
                closeModal('addPatientModal');
                g('patientForm').reset();
                fetchPatients();
                if (row && row.id && typeof setDirectoryActivePatient === 'function') {
                    setDirectoryActivePatient(row, 'new-patient');
                }
            }

            if (row && typeof COUPONS !== 'undefined' && typeof COUPONS.onPatientCreated === 'function') {
                COUPONS.onPatientCreated(row, payload.referred_by, extra.referrer_id, extra.referral_kind);
            }
            var linkedToday = row &&
                typeof linkTodayApptAfterPatientRegistration === 'function' &&
                linkTodayApptAfterPatientRegistration(row);
            afterSaveUi();
            if (!linkedToday) {
                alert(patTrRepl('patient.alertRegistered', { NO: no }));
            }
        }
        SB.from('patients').insert([payload]).select('id,patient_no,full_name,chinese_name')
        .then(function(r) {
            if (!r.error) { finishInsert(r); return; }
            alert(bananaSaveErrorMessage(r.error));
        });
    });
}

// ════════════════════════════════════════════════════════════════
// PATIENT — FETCH + RENDER
// ════════════════════════════════════════════════════════════════

/** Drive the live patient directory table from an Advanced Search result list. */
function applyPatientDirAdvancedFilter(list) {
    patientDirAdvFilterList = Array.isArray(list) ? list.slice() : [];
    patientDirFetchToken++; // cancel any in-flight normal fetch
    patientDirPageIndex = 0;
    renderPatientDirAdvPage();
}

function clearPatientDirAdvancedFilter(opts) {
    opts = opts || {};
    var was = patientDirAdvFilterList != null;
    patientDirAdvFilterList = null;
    var root = document.getElementById('patientViewDirectory');
    if (root) root.classList.remove('patient-dir-adv-filtered');
    if (opts.refetch === false) return;
    if (was || opts.force) fetchPatients({ resetPage: true, clearAdv: true });
}

function isPatientDirAdvFiltered() {
    return patientDirAdvFilterList != null;
}

function renderPatientDirAdvPage() {
    if (patientDirAdvFilterList == null) return;
    var root = document.getElementById('patientViewDirectory');
    if (root) root.classList.add('patient-dir-adv-filtered');
    var total = patientDirAdvFilterList.length;
    patientDirTotalCount = total;
    var maxPage = Math.max(0, Math.ceil((total || 1) / PATIENT_DIR_PAGE_SIZE) - 1);
    if (!total) maxPage = 0;
    if (patientDirPageIndex > maxPage) patientDirPageIndex = maxPage;
    if (patientDirPageIndex < 0) patientDirPageIndex = 0;
    var from = patientDirPageIndex * PATIENT_DIR_PAGE_SIZE;
    var page = patientDirAdvFilterList.slice(from, from + PATIENT_DIR_PAGE_SIZE);
    renderPatients(page);
    refreshPatientDirPaginationUI(false);
    if (typeof window.PatientAdvancedSearch !== 'undefined' &&
        typeof window.PatientAdvancedSearch.syncPageFromDirectory === 'function') {
        window.PatientAdvancedSearch.syncPageFromDirectory(patientDirPageIndex);
    }
}

/**
 * Quick search needs 2+ characters, except a single CJK character (e.g. surname 陳)
 * which is already selective. One Latin letter / digit would scan every patient.
 */
function patientDirSearchLongEnough(q) {
    var raw = typeof patientSearchNormalizeInputQuery === 'function'
        ? patientSearchNormalizeInputQuery(q)
        : String(q || '').trim();
    if (!raw) return true;
    if (/[\u3400-\u9fff\uf900-\ufaff]/.test(raw)) return true;
    return raw.replace(/\s+/g, '').length >= 2;
}

/**
 * opts.keepCount: page / page-size / jump changes reuse patientDirTotalCount instead of
 * re-counting every patient (an exact count over the whole table is ~1s per request).
 */
var patientDirPageSizeLoadedFor = null;

function patientDirPageSizeStorageKey() {
    return 'joyful_patient_dir_page_size_v1:' +
        (typeof currentUserId !== 'undefined' && currentUserId ? currentUserId : 'anon');
}

function restorePatientDirPageSizeForUser() {
    var uid = typeof currentUserId !== 'undefined' ? (currentUserId || null) : null;
    if (patientDirPageSizeLoadedFor === uid) return;
    patientDirPageSizeLoadedFor = uid;
    var n = 0;
    try { n = parseInt(localStorage.getItem(patientDirPageSizeStorageKey()), 10); } catch (_) {}
    if (PATIENT_DIR_PAGE_SIZE_OPTIONS.indexOf(n) >= 0) PATIENT_DIR_PAGE_SIZE = n;
}

function fetchPatients() {
    var opts = arguments[0] || {};
    restorePatientDirPageSizeForUser();
    if (opts.clearAdv) patientDirAdvFilterList = null;
    // Stay on the Advanced Search result set for pager / page-size changes.
    if (patientDirAdvFilterList != null && !opts.clearAdv && !opts.forceLive) {
        if (opts.resetPage) patientDirPageIndex = 0;
        if (patientDirPageIndex < 0) patientDirPageIndex = 0;
        renderPatientDirAdvPage();
        return;
    }
    if (opts.resetPage) patientDirPageIndex = 0;
    if (patientDirPageIndex < 0) patientDirPageIndex = 0;

    var qText = '';
    var qEl = g('searchInput');
    if (qEl) qText = String(qEl.value || '').trim();

    if (qText && !patientDirSearchLongEnough(qText)) {
        ++patientDirFetchToken;
        var hintEl = g('patientDirPagerInfo');
        if (hintEl) hintEl.textContent = patTr('patient.page.minChars');
        return;
    }

    var reuseCount = !!opts.keepCount && patientDirTotalCount > 0;
    var from = patientDirPageIndex * PATIENT_DIR_PAGE_SIZE;
    var to = from + PATIENT_DIR_PAGE_SIZE - 1;
    var token = ++patientDirFetchToken;
    refreshPatientDirPaginationUI(true);

    function applyDirSearchFilter(builder, q, fallbackCore) {
        var filter = '';
        if (fallbackCore && typeof patientSearchOrFilterCore === 'function') {
            filter = patientSearchOrFilterCore(q);
        } else if (typeof patientSearchOrFilter === 'function') {
            filter = patientSearchOrFilter(q);
        }
        if (!filter) return builder;
        return builder.or(filter);
    }

    function runQuery(useCoreFilterFallback) {
        var q = SB.from('patients')
            .select('*', reuseCount ? undefined : { count: 'exact' })
            .order('patient_no', { ascending: true });
        q = typeof applyPatientQueryClinicTag === 'function'
            ? applyPatientQueryClinicTag(q, 'patientDirClinicFilter')
            : q;
        if (qText) q = applyDirSearchFilter(q, qText, useCoreFilterFallback);
        return q.range(from, to);
    }

    function onDone(r) {
        if (token !== patientDirFetchToken) return;
        if (r.error) {
            console.error(r.error);
            patientDirEnsurePatientId = null;
            patientListCache = [];
            patientDirTotalCount = 0;
            renderPatients([]);
            refreshPatientDirPaginationUI(false);
            return;
        }
        patientListCache = r.data || [];
        if (typeof r.count === 'number') {
            patientDirTotalCount = r.count;
        } else if (!reuseCount) {
            patientDirTotalCount = (patientDirPageIndex * PATIENT_DIR_PAGE_SIZE) + patientListCache.length;
        }
        if (patientDirPageIndex > 0 && !patientListCache.length && patientDirTotalCount > 0) {
            patientDirPageIndex = Math.max(0, Math.ceil(patientDirTotalCount / PATIENT_DIR_PAGE_SIZE) - 1);
            fetchPatients();
            return;
        }
        renderPatients(patientListCache);
        refreshPatientDirPaginationUI(false);
        if (patientDirEnsurePatientId) {
            var ensureId = String(patientDirEnsurePatientId);
            var foundEnsure = (patientListCache || []).some(function (row) {
                return row && String(row.id) === ensureId;
            });
            if (!foundEnsure) {
                var cf = g('patientDirClinicFilter');
                if (cf && String(cf.value || '').trim()) {
                    cf.value = '';
                    fetchPatients({ resetPage: true, clearAdv: true });
                    return;
                }
            }
            patientDirEnsurePatientId = null;
        }
        if (qText && patientDirTotalCount === 1 && patientListCache.length === 1) {
            var sole = patientListCache[0];
            if (sole && sole.id &&
                String(selPatientId || '') !== String(sole.id)) {
                setDirectoryActivePatient(sole, 'patient-dir-search-single');
            }
            setPatientDirKbdRow(0, { noScroll: true });
        }
        if (patientDirScrollActivePending) {
            patientDirScrollActivePending = false;
            updatePatientDirActiveRowHighlight();
            scrollPatientDirActiveRowIntoView();
        }
    }

    runQuery(false).then(function(r) {
        if (
            r.error &&
            qText &&
            typeof patientSearchOrFilterCore === 'function' &&
            String(r.error.message || '').toLowerCase().indexOf('column') >= 0
        ) {
            runQuery(true).then(onDone);
            return;
        }
        onDone(r);
    });
}

function closePatientDirMoreMenus(exceptMenu) {
    document.querySelectorAll('#patientTableBody .patient-dir-more-menu').forEach(function (m) {
        if (m === exceptMenu || m.hidden) return;
        m.hidden = true;
        var btn = m.parentNode && m.parentNode.querySelector('.patient-dir-more-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        var tr = m.closest('tr');
        if (tr) tr.classList.remove('patient-dir-row-menu-open');
    });
}

function togglePatientDirMoreMenu(btn) {
    var menu = btn && btn.parentNode && btn.parentNode.querySelector('.patient-dir-more-menu');
    if (!menu) return;
    closePatientDirMoreMenus(menu);
    var open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var tr = btn.closest('tr');
    if (tr) tr.classList.toggle('patient-dir-row-menu-open', open);
    if (open) {
        // Open upwards when the row sits near the bottom of the window.
        var r = btn.getBoundingClientRect();
        menu.classList.toggle('is-up', (window.innerHeight - r.bottom) < 110);
        var first = menu.querySelector('button');
        if (first) first.focus();
    }
}

function syncPatientDirStickyOffsets() {
    var pager = document.querySelector('.patient-dir-pager');
    var host = pager && pager.parentElement;
    if (!host) return;
    var strip = document.getElementById('appSessionStrip');
    var top = 0;
    if (strip && getComputedStyle(strip).position === 'fixed' && strip.offsetHeight) {
        top = Math.max(0, Math.round(strip.getBoundingClientRect().bottom));
    }
    host.style.setProperty('--pd-sticky-top', top + 'px');
    host.style.setProperty('--pd-sticky-thead-top', (top + (pager.offsetHeight || 0)) + 'px');
}

(function initPatientDirStickyOffsets() {
    function start() {
        syncPatientDirStickyOffsets();
        if (typeof ResizeObserver === 'function') {
            var ro = new ResizeObserver(syncPatientDirStickyOffsets);
            var pager = document.querySelector('.patient-dir-pager');
            var strip = document.getElementById('appSessionStrip');
            if (pager) ro.observe(pager);
            if (strip) ro.observe(strip);
        }
        window.addEventListener('resize', syncPatientDirStickyOffsets);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();

document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.patient-dir-more')) return;
    closePatientDirMoreMenus();
});
var patientDirKbdIndex = -1;
var patientDirRenderedQuery = '';

function patientDirRows() {
    var tb = g('patientTableBody');
    if (!tb || !patientListCache.length) return [];
    return Array.prototype.slice.call(tb.children, 0, patientListCache.length);
}

function setPatientDirKbdRow(idx, opts) {
    var rows = patientDirRows();
    rows.forEach(function (r) { r.classList.remove('patient-dir-row-kbd'); });
    if (idx < 0 || !rows.length) { patientDirKbdIndex = -1; return; }
    patientDirKbdIndex = Math.max(0, Math.min(idx, rows.length - 1));
    var row = rows[patientDirKbdIndex];
    row.classList.add('patient-dir-row-kbd');
    if (!(opts && opts.noScroll)) row.scrollIntoView({ block: 'nearest' });
}

function patientDirKeyboardEnabled() {
    var pane = g('patientViewDirectory');
    if (!pane || !pane.classList.contains('active') || pane.offsetParent === null) return false;
    var modals = document.querySelectorAll('.modal');
    for (var i = 0; i < modals.length; i++) {
        if (modals[i].offsetParent !== null || getComputedStyle(modals[i]).display !== 'none') return false;
    }
    return true;
}

function patientDirIsTypingTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
    return !!el.isContentEditable;
}

function onPatientDirKeydown(e) {
    var openMenu = document.querySelector('#patientTableBody .patient-dir-more-menu:not([hidden])');
    if (e.key === 'Escape' && openMenu) {
        var btn = openMenu.parentNode.querySelector('.patient-dir-more-btn');
        closePatientDirMoreMenus();
        if (btn) btn.focus();
        return;
    }
    if (!patientDirKeyboardEnabled()) return;

    var search = g('searchInput');
    var tgt = e.target;
    var inSearch = tgt === search;
    var typing = patientDirIsTypingTarget(tgt);
    var plain = !e.ctrlKey && !e.metaKey && !e.altKey;

    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && String(e.key).toLowerCase() === 'k') {
        e.preventDefault();
        if (search) { search.focus(); search.select(); }
        return;
    }
    if (typing && !inSearch) return;

    if (inSearch) {
        if (e.key === 'ArrowDown' && patientListCache.length) {
            e.preventDefault();
            search.blur();
            setPatientDirKbdRow(0);
        } else if (e.key === 'Enter' && patientListCache.length &&
                   String(search.value || '').trim() === patientDirRenderedQuery) {
            e.preventDefault();
            setPatientDirKbdRow(0);
            setDirectoryActivePatient(patientListCache[0], 'patient-row');
        } else if (e.key === 'Escape' && search.value) {
            e.preventDefault();
            search.value = '';
            schedulePatientDirSearch();
        }
        return;
    }
    if (!plain) return;

    if (e.key === '/') {
        e.preventDefault();
        if (search) { search.focus(); search.select(); }
        return;
    }
    if (patientDirKbdIndex < 0) return;
    var row = patientDirRows()[patientDirKbdIndex];
    if (!row) { patientDirKbdIndex = -1; return; }

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (e.key === 'ArrowUp' && patientDirKbdIndex === 0) {
            setPatientDirKbdRow(-1);
            if (search) search.focus();
            return;
        }
        setPatientDirKbdRow(patientDirKbdIndex + (e.key === 'ArrowDown' ? 1 : -1));
    } else if (e.key === 'Enter') {
        if (tgt && tgt.closest && tgt.closest('button, a')) return;
        e.preventDefault();
        setDirectoryActivePatient(patientListCache[patientDirKbdIndex], 'patient-row');
    } else if (e.key === 'c' || e.key === 'C') {
        var ci = row.querySelector('.btn-checkin-p');
        if (ci) { e.preventDefault(); ci.click(); }
    } else if (e.key === 'e' || e.key === 'E') {
        var ed = row.querySelector('.btn-editp');
        if (ed) { e.preventDefault(); ed.click(); }
    } else if (e.key === 'Escape') {
        setPatientDirKbdRow(-1);
    }
}

document.addEventListener('keydown', onPatientDirKeydown);

/** Lower-cased needles mirroring patientSearchOrFilter(): raw text, no-space form, and digits-only (4+). */
function patientDirSearchNeedles(q) {
    var raw = String(q || '').trim().toLowerCase();
    if (!raw) return [];
    var out = [raw];
    var compact = raw.replace(/\s+/g, '');
    if (compact && compact !== raw) out.push(compact);
    var digits = raw.replace(/\D/g, '');
    if (digits.length >= 4 && out.indexOf(digits) < 0) out.push(digits);
    return out;
}

function patientDirTextHits(text, needles) {
    var s = String(text || '');
    if (!s || !needles.length) return false;
    var low = s.toLowerCase();
    return needles.some(function (n) { return low.indexOf(n) >= 0; });
}

/** Escaped text with <mark> around every case-insensitive needle occurrence. */
function patientDirHighlight(text, needles) {
    var s = String(text == null ? '' : text);
    if (!s || !needles || !needles.length) return esc(s);
    var low = s.toLowerCase();
    var marks = [];
    needles.forEach(function (n) {
        if (!n) return;
        var i = low.indexOf(n);
        while (i >= 0) {
            marks.push([i, i + n.length]);
            i = low.indexOf(n, i + n.length);
        }
    });
    if (!marks.length) return esc(s);
    marks.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    var merged = [];
    marks.forEach(function (m) {
        var last = merged[merged.length - 1];
        if (last && m[0] <= last[1]) last[1] = Math.max(last[1], m[1]);
        else merged.push(m.slice());
    });
    var html = '';
    var pos = 0;
    merged.forEach(function (m) {
        html += esc(s.slice(pos, m[0])) + '<mark class="pd-hit">' + esc(s.slice(m[0], m[1])) + '</mark>';
        pos = m[1];
    });
    return html + esc(s.slice(pos));
}

var PATIENT_DIR_HIDDEN_MATCH_FIELDS = [
    ['mobile_phone', 'patient.dir.field.mobile'],
    ['email', 'patient.dir.field.email'],
    ['address', 'patient.dir.field.address'],
    ['occupation', 'patient.dir.field.occupation'],
    ['remarks', 'patient.dir.field.remarks'],
    ['medical_history', 'patient.dir.field.medHistory'],
    ['current_medications', 'patient.dir.field.medications'],
    ['allergy', 'patient.dir.field.allergy'],
    ['medical_alerts', 'patient.dir.field.alerts']
];

/** Labels of searched-but-not-shown fields that explain why this row matched. */
function patientDirHiddenMatchLabels(p, needles, visibleTexts) {
    if (!needles.length) return [];
    if (visibleTexts.some(function (t) { return patientDirTextHits(t, needles); })) return [];
    var labels = [];
    PATIENT_DIR_HIDDEN_MATCH_FIELDS.forEach(function (f) {
        if (patientDirTextHits(p[f[0]], needles)) labels.push(patTr(f[1]));
    });
    return labels;
}

function patientDirNewPatientPrefill(q) {
    var raw = String(q || '').trim();
    if (!raw) return null;
    if (/[\u3400-\u9fff\uf900-\ufaff]/.test(raw)) return { chineseName: raw };
    var compact = raw.replace(/[\s()-]/g, '');
    if (/^\d{8}$/.test(compact) || /^\+?\d{8,15}$/.test(compact)) return { phone: raw };
    if (/^[A-Za-z]{1,2}\d{6}[0-9Aa]?$/.test(compact)) return { hkid: raw.toUpperCase() };
    if (/^[A-Za-z][A-Za-z ,.'-]*$/.test(raw)) return { fullName: raw.toUpperCase() };
    return null;
}

function renderPatientDirEmpty(tb, qText) {
    var cols = 9;
    var head = document.querySelector('.patient-dir-table thead tr');
    if (head && head.children.length) cols = head.children.length;
    if (!qText) {
        tb.innerHTML = '<tr><td colspan="' + cols + '" class="patient-dir-empty">' +
            esc(patTr('patient.empty')) + '</td></tr>';
        return;
    }
    tb.innerHTML = '<tr><td colspan="' + cols + '" class="patient-dir-empty">' +
        '<div class="patient-dir-empty-msg">' +
            esc(patTrRepl('patient.dir.noMatch', { Q: qText })) + '</div>' +
        '<button type="button" class="patient-dir-empty-add">' +
            esc(patTr('patient.dir.addFromSearch')) + '</button>' +
        '</td></tr>';
    var btn = tb.querySelector('.patient-dir-empty-add');
    if (btn) {
        btn.addEventListener('click', function () {
            openAddPatient(patientDirNewPatientPrefill(qText));
        });
    }
}

function renderPatients(list) {
    patientListCache = list || [];
    patientDirKbdIndex = -1;
    var tb = g('patientTableBody');
    var qText = patientDirAdvFilterList == null && g('searchInput')
        ? String(g('searchInput').value || '').trim() : '';
    var needles = patientDirSearchNeedles(qText);
    var dobSearch = qText && typeof patientSearchDobFilterParts === 'function' &&
        patientSearchDobFilterParts(qText).length > 0;
    var dobYearOnly = dobSearch && /^\d{4}$/.test(qText);
    patientDirRenderedQuery = qText;
    if (!list.length) {
        renderPatientDirEmpty(tb, qText);
        return;
    }
    tb.innerHTML = '';
    list.forEach(function(p) {
        var dob = '--';
        if (p.dob) {
            dob = typeof formatDobAge === 'function'
                ? formatDobAge(p.dob)
                : p.dob;
        }
        var cn = String(p.chinese_name || '').trim();
        var en = String(p.full_name || '').trim();
        var nameHtml = '';
        var sexIcon = typeof patientSexSymbolHtml === 'function'
            ? patientSexSymbolHtml(p.sex, { hideUnknown: true })
            : '';
        if (p.patient_no || sexIcon) {
            nameHtml += '<div class="patient-dir-name-meta">';
            if (p.patient_no) {
                nameHtml += '<span class="pno-badge"># ' + patientDirHighlight(p.patient_no, needles) + '</span>';
            }
            if (sexIcon) nameHtml += sexIcon;
            nameHtml += '</div>';
        }
        if (cn) {
            nameHtml += '<span class="patient-dir-name-cn">' + patientDirHighlight(cn, needles) + '</span>';
        }
        if (en) {
            nameHtml += (cn ? '<br>' : '') +
                '<span class="patient-dir-name-en">' + patientDirHighlight(en, needles) + '</span>';
        }
        if (!cn && !en) {
            nameHtml += '<span class="patient-dir-name-en">—</span>';
        }
        if (p.id && typeof YEARLY_PLAN !== 'undefined' && YEARLY_PLAN &&
            typeof YEARLY_PLAN.markHtml === 'function') {
            nameHtml += YEARLY_PLAN.markHtml(p.id);
        }

        var alertTxt = typeof buildPatientAlertDisplayText === 'function'
            ? buildPatientAlertDisplayText(p)
            : String(p.medical_alerts || '').trim();

        var hiddenHits = patientDirHiddenMatchLabels(p, needles,
            [p.patient_no, cn, en, p.phone_number, p.hkid, p.insurance_no, alertTxt]);
        if (hiddenHits.length) {
            nameHtml += '<div class="patient-dir-matched">' +
                esc(patTrRepl('patient.dir.matchedIn', { FIELDS: hiddenHits.join(', ') })) + '</div>';
        }

        var tr = document.createElement('tr');
        tr.setAttribute('data-patient-id', p.id);
        tr.style.cursor = 'pointer';
        tr.setAttribute('draggable', 'true');
        tr.innerHTML =
            '<td class="patient-dir-name-cell">' + nameHtml + '</td>' +
            '<td>' + (p.phone_number ? patientDirHighlight(p.phone_number, needles) : '--') + '</td>' +
            '<td style="font-size:12px;color:#64748b;">' +
                esc(p[PATIENT_CLINIC_TAG_FIELD]||'—') +
            '</td>' +
            '<td style="white-space:nowrap;">' + patientDirHighlight(dob, !dobSearch || !p.dob ? [] :
                dobYearOnly ? [qText] :
                [String(typeof formatDobDisplay === 'function' ? formatDobDisplay(p.dob) : p.dob).toLowerCase()]) + '</td>' +
            '<td>' + (p.hkid ? patientDirHighlight(p.hkid, needles) : '--') + '</td>' +
            '<td>'+esc(p.insurance_no||'--')+'</td>' +
            '<td><small style="color:' + (alertTxt ? 'var(--danger)' : '#bbb') + ';">' +
                (alertTxt ? patientDirHighlight(alertTxt, needles) : esc(patTr('patient.alertsNone'))) +
            '</small></td>' +
            '<td class="patient-dir-banana-cell">' +
                (typeof patientDirBananaCellHtml === 'function' ? patientDirBananaCellHtml(p) : '-') +
            '</td>' +
            '<td class="patient-dir-actions-cell">' +
                '<div class="patient-dir-actions">' +
                    '<button type="button" class="pd-act pd-act--notes btn-notes" data-id="' + esc(p.id) + '">' +
                        esc(patTr('patient.btnNotes')) + '</button>' +
                    '<button type="button" class="pd-act pd-act--checkin btn-checkin-p" data-id="' + esc(p.id) + '">' +
                        esc(patTr('patient.btnCheckIn')) + '</button>' +
                    '<button type="button" class="pd-act pd-act--edit btn-editp" data-id="' + esc(p.id) + '">' +
                        esc(currentRole === 'nurse' ? patTr('patient.btnClinicTag') : patTr('patient.btnEdit')) +
                    '</button>' +
                    '<div class="patient-dir-more">' +
                        '<button type="button" data-no-click-guard="1" class="pd-act pd-act--more patient-dir-more-btn" aria-haspopup="true" aria-expanded="false"' +
                            ' title="' + esc(patTr('patient.dir.moreActions')) + '" aria-label="' + esc(patTr('patient.dir.moreActions')) + '">⋯</button>' +
                        '<div class="patient-dir-more-menu" role="menu" hidden>' +
                            '<button type="button" role="menuitem" class="pd-more-item btn-dup-clinic" data-id="' + esc(p.id) + '">' +
                                esc(patTr('patient.dup.btn')) + '</button>' +
                            '<button type="button" role="menuitem" class="pd-more-item btn-appt-reminder" data-id="' + esc(p.id) + '">' +
                                esc(patTr('patient.apptReminder.btn')) + '</button>' +
                            '<button type="button" role="menuitem" class="pd-more-item btn-reward-ledger" data-id="' + esc(p.id) + '"' +
                                ' title="' + esc(patTr('patient.dir.rewardLedgerTitle')) + '">' +
                                esc(patTr('patient.dir.rewardLedger')) + '</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</td>';
        tr.addEventListener('click', function(e) {
            var tgt = e.target;
            if (tgt && tgt.closest &&
                (tgt.closest('button') || tgt.closest('.patient-dir-banana-link') ||
                 tgt.closest('.patient-dir-more'))) return;
            setPatientDirKbdRow(Array.prototype.indexOf.call(tb.children, tr), { noScroll: true });
            setDirectoryActivePatient(p, 'patient-row');
        });
        tr.addEventListener('dragstart', function(e) {
            var payload = typeof serializePatientDragPayload === 'function'
                ? serializePatientDragPayload(p)
                : '';
            if (!payload) return;
            if (typeof setPatientDragPayloadSession === 'function') {
                setPatientDragPayloadSession(p);
            }
            e.dataTransfer.effectAllowed = 'copyMove';
            e.dataTransfer.setData('application/x-joyful-patient', payload);
            e.dataTransfer.setData('text/plain', payload);
        });
        tr.addEventListener('dragend', function() {
            if (typeof clearPatientDragPayloadSession === 'function') {
                clearPatientDragPayloadSession();
            }
        });
        tb.appendChild(tr);
    });
    updatePatientDirActiveRowHighlight();
    tb.querySelectorAll('.btn-notes').forEach(function(b) {
        b.addEventListener('click', function(e){
            e.stopPropagation();
            var pid = b.dataset.id;
            if (typeof openConForPatient === 'function') {
                openConForPatient(pid);
            } else {
                viewHistory(pid);
            }
        });
    });
    tb.querySelectorAll('.btn-checkin-p').forEach(function (b) {
        b.addEventListener('click', function (e) {
            e.stopPropagation();
            var pid = b.dataset.id;
            var row = (patientListCache || []).find(function (x) {
                return x && String(x.id) === String(pid);
            });
            if (row && typeof checkInPatientFromRecord === 'function') {
                checkInPatientFromRecord(row);
            }
        });
    });
    tb.querySelectorAll('.btn-editp').forEach(function(b) {
        b.addEventListener('click', function(e){
            e.stopPropagation();
            openEditPatient(b.dataset.id);
        });
    });
    syncPatientDirStickyOffsets();
    tb.querySelectorAll('.patient-dir-more-btn').forEach(function(b) {
        b.addEventListener('click', function(e) {
            e.stopPropagation();
            togglePatientDirMoreMenu(b);
        });
    });
    tb.querySelectorAll('.btn-dup-clinic').forEach(function(b) {
        b.addEventListener('click', function(e){
            e.stopPropagation();
            closePatientDirMoreMenus();
            openDuplicatePatientToClinic(b.dataset.id);
        });
    });
    tb.querySelectorAll('.btn-appt-reminder').forEach(function(b) {
        b.addEventListener('click', function(e){
            e.stopPropagation();
            closePatientDirMoreMenus();
            openApptReminderForPatient(b.dataset.id);
        });
    });
    tb.querySelectorAll('.btn-reward-ledger').forEach(function(b) {
        b.addEventListener('click', function(e){
            e.stopPropagation();
            closePatientDirMoreMenus();
            var pid = b.dataset.id;
            if (typeof REWARDS !== 'undefined' && typeof REWARDS.openPatientPanel === 'function') {
                REWARDS.openPatientPanel(pid);
            } else {
                alert(typeof patTr === 'function'
                    ? patTr('patient.dir.rewardLedgerMissing')
                    : 'Reward module not loaded.');
            }
        });
    });
    tb.querySelectorAll('.patient-dir-banana-link').forEach(function(b) {
        b.addEventListener('click', function(e) {
            e.stopPropagation();
            if (typeof openPatientDirBananaPanel === 'function') {
                openPatientDirBananaPanel(b.dataset.id);
            }
        });
    });
    if (typeof YEARLY_PLAN !== 'undefined' && YEARLY_PLAN && typeof YEARLY_PLAN.paintSoon === 'function') {
        YEARLY_PLAN.paintSoon(tb);
    }
}

/** Patient Directory row action — opens the standalone Appointment Reminder
 *  modal (app-patient-recall.js) for the given patient id. */
function openApptReminderForPatient(pid) {
    if (!pid) return;
    if (typeof PATIENT_RECALL === 'undefined' || typeof PATIENT_RECALL.open !== 'function') return;
    var p = (patientListCache || []).find(function (x) {
        return x && String(x.id) === String(pid);
    }) || {};
    PATIENT_RECALL.open({
        patientId: pid,
        patientNo: p.patient_no || '',
        patientName: p.full_name || '',
        chineseName: p.chinese_name || '',
        source: 'directory',
        clinicTag: p[PATIENT_CLINIC_TAG_FIELD] || ''
    });
}

function filterTable() {
    schedulePatientDirSearch();
}

function patientDirFmtInt(n) {
    var v = Number(n) || 0;
    try { return v.toLocaleString('en-US'); } catch (_) { return String(v); }
}

function refreshPatientDirPaginationUI(isLoading) {
    var info = g('patientDirPagerInfo');
    var prev = g('patientDirPrevBtn');
    var next = g('patientDirNextBtn');
    var lbl = g('patientDirPageLabel');
    var pageSizeSel = g('patientDirPageSize');
    var jumpInp = g('patientDirJumpPageInput');
    if (!info || !prev || !next || !lbl) return;

    var total = patientDirTotalCount || 0;
    var pageCount = Math.max(1, Math.ceil(total / PATIENT_DIR_PAGE_SIZE));
    var curPage = pageCount ? Math.min(patientDirPageIndex + 1, pageCount) : 1;
    var from = total ? (patientDirPageIndex * PATIENT_DIR_PAGE_SIZE + 1) : 0;
    var to = total ? (patientDirPageIndex * PATIENT_DIR_PAGE_SIZE + patientListCache.length) : 0;

    if (isLoading) {
        info.textContent = patTr('patient.page.loading');
    } else if (!total) {
        info.textContent = patTr('patient.page.empty');
    } else {
        info.textContent = patTrRepl('patient.page.summary', {
            FROM: patientDirFmtInt(from),
            TO: patientDirFmtInt(to),
            TOTAL: patientDirFmtInt(total)
        });
    }

    lbl.textContent = patTrRepl('patient.page.counter', {
        PAGE: patientDirFmtInt(curPage),
        PAGES: patientDirFmtInt(pageCount)
    });
    prev.disabled = !!isLoading || patientDirPageIndex <= 0 || !total;
    next.disabled = !!isLoading || (patientDirPageIndex + 1) >= pageCount || !total;
    if (pageSizeSel) pageSizeSel.value = String(PATIENT_DIR_PAGE_SIZE);
    if (jumpInp) {
        jumpInp.max = String(pageCount || 1);
        jumpInp.placeholder = String(curPage);
    }
}

function setPatientDirJumpHint(msg) {
    var el = g('patientDirJumpHint');
    if (!el) return;
    el.textContent = msg ? String(msg) : '';
}

function schedulePatientDirSearch() {
    clearTimeout(patientDirSearchTimer);
    patientDirSearchTimer = setTimeout(function() {
        // Typing in the quick search exits Advanced Search directory lock-in.
        if (patientDirAdvFilterList != null) {
            patientDirAdvFilterList = null;
            var root = document.getElementById('patientViewDirectory');
            if (root) root.classList.remove('patient-dir-adv-filtered');
            if (typeof window.PatientAdvancedSearch !== 'undefined' &&
                typeof window.PatientAdvancedSearch.onDirectoryLiveSearch === 'function') {
                window.PatientAdvancedSearch.onDirectoryLiveSearch();
            }
        }
        fetchPatients({ resetPage: true, clearAdv: true });
    }, 300);
}

function patientDirChangePage(delta) {
    var step = parseInt(delta, 10) || 0;
    if (!step) return;
    var target = patientDirPageIndex + step;
    if (target < 0) target = 0;
    var max = Math.max(0, Math.ceil((patientDirTotalCount || 0) / PATIENT_DIR_PAGE_SIZE) - 1);
    if (target > max) target = max;
    if (target === patientDirPageIndex) return;
    patientDirPageIndex = target;
    fetchPatients({ keepCount: true });
}

function patientDirApplyPageSize() {
    var sel = g('patientDirPageSize');
    if (!sel) return;
    var n = parseInt(sel.value, 10);
    if (PATIENT_DIR_PAGE_SIZE_OPTIONS.indexOf(n) < 0) {
        sel.value = String(PATIENT_DIR_PAGE_SIZE);
        return;
    }
    if (n === PATIENT_DIR_PAGE_SIZE) return;
    PATIENT_DIR_PAGE_SIZE = n;
    try { localStorage.setItem(patientDirPageSizeStorageKey(), String(n)); } catch (_) {}
    patientDirPageIndex = 0;
    setPatientDirJumpHint('');
    fetchPatients({ keepCount: true });
}

function patientDirJumpToPage(rawValue) {
    var jumpInp = g('patientDirJumpPageInput');
    var maxPage = Math.max(1, Math.ceil((patientDirTotalCount || 0) / PATIENT_DIR_PAGE_SIZE));
    var raw = String(rawValue || '').trim();
    if (!raw) {
        setPatientDirJumpHint(patTr('patient.page.jumpNeedNumber'));
        return;
    }
    var n = parseInt(raw, 10);
    if (isNaN(n)) {
        setPatientDirJumpHint(patTr('patient.page.jumpNeedNumber'));
        return;
    }
    if (n < 1 || n > maxPage) {
        setPatientDirJumpHint(patTrRepl('patient.page.jumpRange', { MAX: maxPage }));
        return;
    }
    var target = n - 1;
    setPatientDirJumpHint('');
    if (target === patientDirPageIndex) return;
    patientDirPageIndex = target;
    if (jumpInp) jumpInp.value = '';
    fetchPatients({ keepCount: true });
}

function onPatientDirClinicFilterChange() {
    if (patientDirAdvFilterList != null) {
        patientDirAdvFilterList = null;
        var root = document.getElementById('patientViewDirectory');
        if (root) root.classList.remove('patient-dir-adv-filtered');
        if (typeof window.PatientAdvancedSearch !== 'undefined' &&
            typeof window.PatientAdvancedSearch.onDirectoryLiveSearch === 'function') {
            window.PatientAdvancedSearch.onDirectoryLiveSearch();
        }
    }
    fetchPatients({ resetPage: true, clearAdv: true });
}

// ════════════════════════════════════════════════════════════════
// PATIENT — EDIT
// ════════════════════════════════════════════════════════════════
function setEditPatientModalForRole() {
    var nurse = currentRole === 'nurse';
    var title = g('editPatientModalTitle');
    var hint = g('editPatientNurseHint');
    var saveBtn = g('editPatientSaveBtn');
    var delBtn = g('edit_deleteBtn');
    var form = g('editPatientForm');

    if (title) title.textContent = nurse ? patTr('patient.nurseEditTitle') : patTr('patient.editTitle');
    if (hint) hint.style.display = nurse ? 'block' : 'none';
    if (saveBtn) saveBtn.textContent = nurse ? patTr('patient.nurseSaveBtn') : patTr('patient.editSaveBtn');
    if (delBtn) delBtn.style.display = nurse ? 'none' : '';

    if (form) form.noValidate = nurse;

    [
        'edit_fullName',
        'edit_chineseName',
        'edit_phone',
        'edit_mobilePhone',
        'edit_email',
        'edit_dob',
        'edit_hkid',
        'edit_insuranceNo',
        'edit_occupation',
        'edit_address',
        'edit_referredBy'
    ].forEach(function(fid) {
        var el = g(fid);
        if (el) el.readOnly = nurse;
    });
    var sex = g('edit_sex');
    if (sex) sex.disabled = nurse;
    var resDist = g('edit_residentialDistrict');
    if (resDist) resDist.disabled = nurse;
    ['edit_alerts', 'edit_remarks', 'edit_banana_notes', 'edit_familyHistory'].forEach(function(fid) {
        var el = g(fid);
        if (el) el.readOnly = nurse;
    });
    if (typeof toggleEditBananaInfoZone === 'function') {
        toggleEditBananaInfoZone(nurse);
    }

    var clin = g('editPatientClinicSelect');
    if (clin) {
        clin.removeAttribute('disabled');
    }
}

function openEditPatient(id) {
    editPatientId = id;
    SB.from('patients').select('*').eq('id',id).single()
    .then(function(r) {
        if (r.error||!r.data) { alert(patTr('patient.alertCouldNotLoad')); return; }
        var p = r.data;
        sv('edit_patientNo',   p.patient_no    ||'');
        sv('edit_fullName',    p.full_name      ||'');
        sv('edit_chineseName', p.chinese_name   ||'');
        sv('edit_phone',       p.phone_number   ||'');
        sv('edit_mobilePhone', p.mobile_phone   ||'');
        sv('edit_email',       p.email          ||'');
        sv('edit_sex',         p.sex            ||'');
        sv('edit_dob',         p.dob            ||'');
        sv('edit_hkid',        p.hkid           ||'');
        sv('edit_insuranceNo', p.insurance_no   ||'');
        sv('edit_occupation',  p.occupation     ||'');
        sv('edit_address',     p.address        ||'');
        initPatientResidentialDistrictSelectsOnce();
        var resSel = g('edit_residentialDistrict');
        if (resSel) resSel.value = p.residential_district || '';
        sv('edit_familyHistory', p.family_history || '');
        sv('edit_referredBy',    p.referred_by    || '');
        editPatientLoadedReferredBy = p.referred_by || '';
        if (typeof COUPONS !== 'undefined' && COUPONS.resetReferrerPicker) COUPONS.resetReferrerPicker('edit_referredBy');
        sv('edit_alerts',      p.medical_alerts ||'');
        sv('edit_remarks',     p.remarks        ||'');
        sv('edit_banana_index', p.banana_index != null ? String(p.banana_index) : '');
        sv('edit_banana_notes', p.banana_notes || '');
        var hasBanana = readBananaIndexField('edit_banana_index') != null;
        if (g('edit_banana_info_enabled')) {
            g('edit_banana_info_enabled').checked = hasBanana;
            g('edit_banana_info_enabled').onchange = function() {
                toggleEditBananaInfoZone(currentRole === 'nurse');
            };
        }
        toggleEditBananaInfoZone(currentRole === 'nurse');
        editPatientLoadedClinicTag = p[PATIENT_CLINIC_TAG_FIELD] || '';
        fillEditPatientClinicSelect(editPatientLoadedClinicTag);
        setEditPatientModalForRole();
        ensureModalNoBackdropClose('editPatientModal');
        openModal('editPatientModal');
        var em = g('editPatientModal');
        if (em && typeof applyI18nInRoot === 'function') applyI18nInRoot(em);
        refreshPatientSexSelects();
        refreshPatientResidentialDistrictSelects();
        if (resSel && p.residential_district) resSel.value = p.residential_district;
    });
}

function submitEditPatient(e) {
    e.preventDefault();
    if (!editPatientId) return;
    if (!editPatientSelectedClinicId()) {
        alert(patTr('patient.alertSelectClinic'));
        return;
    }
    var ctEdit = editPatientClinicTagFromSelect();
    if (!ctEdit) {
        alert(patTr('patient.alertSelectClinic'));
        return;
    }
    var nurse = currentRole === 'nurse';
    var payload = nurse
        ? (function() {
              var o = {};
              o[PATIENT_CLINIC_TAG_FIELD] = ctEdit;
              return o;
          })()
        : {
              full_name:      (g('edit_fullName').value    ||'').trim(),
              chinese_name:   (g('edit_chineseName').value ||'').trim()||null,
              phone_number:   (g('edit_phone').value       ||'').trim()||null,
              email:          (g('edit_email').value       ||'').trim()||null,
              sex:             g('edit_sex').value          ||null,
              dob:             g('edit_dob').value          ||null,
              hkid:           (g('edit_hkid').value        ||'').trim()||null,
              insurance_no:   (g('edit_insuranceNo').value ||'').trim()||null,
              occupation:     (g('edit_occupation').value  ||'').trim()||null,
              address:        (g('edit_address').value     ||'').trim()||null,
              medical_alerts: (g('edit_alerts').value      ||'').trim()||null,
              remarks:        (g('edit_remarks').value     ||'').trim()||null
          };
    if (!nurse) {
        Object.assign(payload, readBananaPayload('edit_banana_info_enabled', 'edit_banana_index', 'edit_banana_notes'));
        var extraEdit = readPatientExtraFields(true);
        payload.mobile_phone = extraEdit.mobile_phone;
        payload.residential_district = extraEdit.residential_district;
        payload.family_history = extraEdit.family_history;
        payload.referred_by = extraEdit.referred_by;
    }
    if (!nurse) payload[PATIENT_CLINIC_TAG_FIELD] = ctEdit;
    function doneUpdate(savedPatient) {
        var savedId = (savedPatient && savedPatient.id) || editPatientId;
        if (!nurse && extraEdit && typeof COUPONS !== 'undefined' && COUPONS.onReferrerEdited &&
            (extraEdit.referrer_id || String(extraEdit.referred_by || '') !== String(editPatientLoadedReferredBy || ''))) {
            COUPONS.onReferrerEdited(savedId, extraEdit.referred_by, extraEdit.referrer_id, extraEdit.referral_kind);
        }
        closeModal('editPatientModal');
        fetchPatients();
        if (typeof refreshApptListsAfterPatientEdit === 'function') {
            refreshApptListsAfterPatientEdit(savedPatient || Object.assign({ id: savedId }, payload, {
                patient_no: (g('edit_patientNo') && g('edit_patientNo').value) || ''
            }));
        }
        // Silently patch the denormalized patient_name on all bills so that the
        // bill history panel always shows the up-to-date name after a rename.
        if (savedId && savedPatient && savedPatient.full_name) {
            SB.from('bills')
                .update({ patient_name: savedPatient.full_name })
                .eq('patient_id', savedId)
                .then(function() {})
                .catch(function() {});
        }

        if (savedPatient && typeof activePatientSlots !== 'undefined') {
            for (var si = 0; si < activePatientSlots.length; si++) {
                if (activePatientSlots[si] && String(activePatientSlots[si].id) === String(savedPatient.id)) {
                    if (typeof normalizeActivePatientPayload === 'function') {
                        var updated = normalizeActivePatientPayload(savedPatient);
                        if (updated) {
                            updated.address = savedPatient.address || '';
                            updated.email = savedPatient.email || '';
                            activePatientSlots[si] = updated;
                        }
                    }
                }
            }
            if (typeof renderActivePatientSlots === 'function') renderActivePatientSlots();
        }
        if (typeof patientViewOnActiveChange === 'function') {
            patientViewOnActiveChange(savedPatient);
        }
        alert(nurse ? patTr('patient.alertClinicTagSaved') : patTr('patient.alertUpdated'));
    }
    SB.from('patients').update(payload).eq('id',editPatientId)
    .then(function(r) {
        if (!r.error) {
            SB.from('patients').select('*').eq('id', editPatientId).single()
            .then(function(sr) {
                doneUpdate(sr && !sr.error ? sr.data : null);
            })
            .catch(function() {
                doneUpdate(null);
            });
            return;
        }
        alert(bananaSaveErrorMessage(r.error));
    });
}

function deletePatient() {
    if (currentRole==='nurse') { alert(patTr('patient.alertPermissionDenied')); return; }
    if (!editPatientId) return;
    var deletedId = editPatientId;
    var name = g('edit_fullName').value  || patTr('patient.thisPatient');
    var no   = g('edit_patientNo').value || '';
    if (!confirm(patTrRepl('patient.confirmDelete', { NO: no, NAME: name }))) return;
    SB.from('treatments').delete().eq('patient_id',editPatientId)
    .then(function() {
        return SB.from('patients').delete().eq('id',editPatientId);
    })
    .then(function(r) {
        if (r.error) { alert(trRepl('appt.msg.error', { MSG: r.error.message })); return; }
        if (typeof COUPONS !== 'undefined' && COUPONS.onPatientDeleted) COUPONS.onPatientDeleted(deletedId);
        closeModal('editPatientModal');
        fetchPatients();
        alert(patTr('patient.alertDeleted'));
    });
}

// ════════════════════════════════════════════════════════════════
// TREATMENT HISTORY
// ════════════════════════════════════════════════════════════════
function patientDetailsNameLine(p) {
    if (!p) return '—';
    var en = String(p.full_name || '').trim();
    var cn = String(p.chinese_name || '').trim();
    if (en && cn) return en + '  ' + cn;
    return en || cn || '—';
}

function refreshPatientDetailsModalHeader(p) {
    p = p || _patientDetailsPatient;
    if (!p) return;
    var noEl = g('det_patientNo');
    var nameEl = g('det_patientName');
    var alertsEl = g('det_alerts');
    if (noEl) noEl.textContent = p.patient_no ? '# ' + p.patient_no : '';
    if (nameEl) nameEl.textContent = patientDetailsNameLine(p);
    if (alertsEl) alertsEl.textContent = p.medical_alerts || '';
}

function refreshPatientDetailsBulkSection() {
    var bs = g('bulkSec');
    if (!bs) return;
    if (currentRole !== 'nurse') {
        bs.innerHTML =
            '<h3 style="margin-top:0;font-size:16px;">' +
            esc(patTr('patient.history.addNoteTitle')) + '</h3>' +
            '<textarea id="bulkNoteInput" rows="3" ' +
            'placeholder="' + esc(patTr('patient.history.addNotePh')) + '" ' +
            'style="width:100%;padding:10px;border:1px solid #ddd;' +
            'border-radius:6px;font-size:14px;box-sizing:border-box;' +
            'resize:vertical;"></textarea>' +
            '<button class="btn-add" id="noteSaveBtn" ' +
            'style="margin-top:10px;">' + esc(patTr('patient.history.addBtn')) + '</button>';
        var saveBtn = g('noteSaveBtn');
        if (saveBtn) saveBtn.addEventListener('click', saveNote);
    } else {
        bs.innerHTML =
            '<p style="color:#888;font-style:italic;margin:0;">' +
            esc(patTr('patient.history.viewingMode')) + '</p>';
    }
}

function viewHistory(pid) {
    SB.from('patients').select('*').eq('id',pid).single()
    .then(function(r) {
        if (r.error||!r.data) { alert(patTr('patient.alertCouldNotLoad')); return; }
        var p = r.data;
        setDirectoryActivePatient(p, 'patient-history');
        refreshPatientDetailsModalHeader(p);
        refreshPatientDetailsBulkSection();
        loadTreatments(p.id);
        openModal('patientDetailsModal');
    });
}

function loadTreatments(pid) {
    var tl = g('treatmentTimeline');
    tl.innerHTML = '<p style="color:#999;">' + esc(patTr('patient.history.loading')) + '</p>';
    SB.from('treatments').select('*')
        .eq('patient_id',pid)
        .order('created_at',{ascending:false})
    .then(function(r) {
        if (r.error||!r.data||!r.data.length) {
            tl.innerHTML =
                '<p style="color:#999;margin:0;">' + esc(patTr('patient.history.empty')) + '</p>';
            return;
        }
        var todayIso = typeof todayISO === 'function' ? todayISO() : '';
        tl.innerHTML = '';
        r.data.forEach(function(t) {
            var dk = '';
            if (t.created_at && typeof d2iso === 'function') {
                var nd = new Date(t.created_at);
                if (!isNaN(nd.getTime())) dk = d2iso(nd);
            }
            var isToday = todayIso && dk === todayIso;
            var canEdit = isToday && currentRole!=='nurse';
            var div = document.createElement('div');
            div.className = 'note-card';
            div.innerHTML =
                (canEdit
                    ? '<button data-note="'+t.id+'" ' +
                      'style="position:absolute;right:12px;top:12px;' +
                      'background:var(--primary);color:white;border:none;' +
                      'padding:4px 10px;border-radius:4px;cursor:pointer;' +
                      'font-size:12px;">' + esc(patTr('patient.history.editBtn')) + '</button>'
                    : '') +
                '<small style="color:#aaa;">' +
                    esc(fmtDateTime(t.created_at)) +
                '</small>' +
                '<div id="nt-'+t.id+'" ' +
                'style="white-space:pre-wrap;margin-top:6px;font-size:14px;">' +
                    esc(t.notes) +
                '</div>';
            tl.appendChild(div);
            if (canEdit) {
                div.querySelector('button').addEventListener('click', function(){
                    editNote(t.id);
                });
            }
        });
    });
}

function saveNote() {
    var inp = g('bulkNoteInput');
    if (!inp) return;
    var note = inp.value.trim();
    if (!note) { alert(patTr('patient.alertEnterNote')); return; }
    var ins = { patient_id: selPatientId, notes: note };
    var tagIns = selPatientClinicTag ||
        (typeof currentClinicCodeForTagging === 'function'
            ? currentClinicCodeForTagging()
            : '');
    if (tagIns) ins[TREATMENT_CLINIC_TAG_FIELD] = tagIns;
    SB.from('treatments')
        .insert([typeof withWorkingCreatedAt === 'function' ? withWorkingCreatedAt(ins) : ins])
    .then(function(r) {
        if (r.error) { alert(trRepl('appt.msg.error', { MSG: r.error.message })); return; }
        inp.value = '';
        loadTreatments(selPatientId);
    });
}

function editNote(nid) {
    var div = g('nt-'+nid);
    if (!div) return;
    var orig = div.innerText.trim();
    div.innerHTML =
        '<textarea id="ei-'+nid+'" ' +
        'style="width:100%;height:80px;padding:8px;border:1px solid #ddd;' +
        'border-radius:6px;font-size:14px;box-sizing:border-box;' +
        'margin-top:8px;resize:vertical;">' + esc(orig) + '</textarea>' +
        '<div style="display:flex;justify-content:space-between;margin-top:8px;">' +
            '<button id="del-'+nid+'" ' +
            'style="background:var(--danger);color:white;border:none;' +
            'padding:6px 14px;border-radius:4px;cursor:pointer;">' +
            esc(patTr('patient.history.deleteBtn')) + '</button>' +
            '<div style="display:flex;gap:8px;">' +
                '<button id="can-'+nid+'" ' +
                'style="background:var(--gray);color:white;border:none;' +
                'padding:6px 14px;border-radius:4px;cursor:pointer;">' +
                esc(patTr('patient.history.cancelBtn')) + '</button>' +
                '<button id="sav-'+nid+'" ' +
                'style="background:var(--success);color:white;border:none;' +
                'padding:6px 14px;border-radius:4px;cursor:pointer;">' +
                esc(patTr('patient.history.saveBtn')) + '</button>' +
            '</div>' +
        '</div>';
    g('del-'+nid).addEventListener('click', function() {
        if (!confirm(patTr('patient.confirmDeleteNote'))) return;
        SB.from('treatments').delete().eq('id',nid)
        .then(function(r) {
            if (r.error) { alert(trRepl('appt.msg.error', { MSG: r.error.message })); return; }
            loadTreatments(selPatientId);
        });
    });
    g('can-'+nid).addEventListener('click', function() {
        loadTreatments(selPatientId);
    });
    g('sav-'+nid).addEventListener('click', function() {
        var v = g('ei-'+nid).value.trim();
        SB.from('treatments').update({notes:v}).eq('id',nid)
        .then(function(r) {
            if (r.error) { alert(trRepl('appt.msg.error', { MSG: r.error.message })); return; }
            loadTreatments(selPatientId);
        });
    });
}

// ════════════════════════════════════════════════════════════════
// DUPLICATE PATIENT → ANOTHER CLINIC (+ optional BF opening bill)
// ════════════════════════════════════════════════════════════════
var _patientDupSource = null;

function patientDupClinicTagFromSelect() {
    var sel = g('patientDupClinicSelect');
    if (!sel || !sel.value) return '';
    var rec = typeof clinicRecordFromId === 'function'
        ? clinicRecordFromId(sel.value) : null;
    if (rec) {
        var code = String(rec.clinic_code || '').trim();
        if (code) return code;
        return String(rec.id || '').trim();
    }
    return String(sel.value || '').trim();
}

function fillPatientDupClinicSelect(excludeTag) {
    var sel = g('patientDupClinicSelect');
    if (!sel) return;
    sel.innerHTML = '';
    var exclude = String(excludeTag || '').trim().toUpperCase();
    var list = (typeof APP_CLINICS !== 'undefined' && APP_CLINICS) ? APP_CLINICS : [];
    var n = 0;
    list.forEach(function (c) {
        if (!c || c.is_active === false) return;
        var code = String(c.clinic_code || c.id || '').trim();
        if (exclude && code.toUpperCase() === exclude) return;
        var opt = document.createElement('option');
        opt.value = String(c.id || '');
        opt.textContent = String(c.name || c.clinic_code || c.id || '—');
        sel.appendChild(opt);
        n++;
    });
    if (!n) {
        var o = document.createElement('option');
        o.value = '';
        o.textContent = patTr('patient.select.loadingClinics');
        sel.appendChild(o);
    }
}

function fillPatientDupBfTreatmentSelect() {
    var sel = g('patientDupBfTreatment');
    if (!sel) return;
    var prev = String(sel.value || '').trim();
    function applyOptions() {
        if (typeof buildTreatmentItemOptions === 'function') {
            sel.innerHTML = buildTreatmentItemOptions(prev);
        } else {
            var fallback = patTr('patient.dup.bfItem') || 'Brought-forward balance';
            sel.innerHTML = '<option value="">' +
                (typeof esc === 'function' ? esc(patTr('bill.treatSelectCustom') || '— Custom —') : '— Custom —') +
                '</option><option value="' +
                (typeof esc === 'function' ? esc(fallback) : fallback) + '">' +
                (typeof esc === 'function' ? esc(fallback) : fallback) + '</option>';
        }
        if (prev) {
            var has = false;
            for (var i = 0; i < sel.options.length; i++) {
                if (String(sel.options[i].value) === prev) { has = true; break; }
            }
            if (has) sel.value = prev;
        }
        var cacheLen = (typeof treatmentItemsCache !== 'undefined' && treatmentItemsCache)
            ? treatmentItemsCache.length : 0;
        if (!cacheLen && sel.options.length <= 1) {
            var fb = patTr('patient.dup.bfItem') || 'Brought-forward balance';
            var hasFb = false;
            for (var j = 0; j < sel.options.length; j++) {
                if (String(sel.options[j].value) === fb) { hasFb = true; break; }
            }
            if (!hasFb) {
                var opt = document.createElement('option');
                opt.value = fb;
                opt.textContent = fb;
                sel.appendChild(opt);
            }
        }
    }
    if (typeof loadTreatmentItemsForBilling === 'function') {
        loadTreatmentItemsForBilling(applyOptions);
    } else {
        applyOptions();
    }
}

function openDuplicatePatientToClinic(patientId) {
    var id = String(patientId || '');
    var p = (patientListCache || []).find(function (x) {
        return x && String(x.id) === id;
    });
    function show(src) {
        if (!src) {
            alert(patTr('patient.alertNotFound') || 'Patient not found.');
            return;
        }
        _patientDupSource = src;
        var meta = g('patientDupSourceMeta');
        if (meta) {
            var nm = ((src.chinese_name ? src.chinese_name + ' ' : '') + (src.full_name || '')).trim();
            meta.textContent = patTrRepl('patient.dup.sourceMeta', {
                NAME: nm || '—',
                NO: src.patient_no || '—',
                CLINIC: src[PATIENT_CLINIC_TAG_FIELD] || '—'
            });
        }
        fillPatientDupClinicSelect(src[PATIENT_CLINIC_TAG_FIELD]);
        var err = g('patientDupError');
        if (err) { err.style.display = 'none'; err.textContent = ''; }
        var bfCb = g('patientDupCreateBf');
        if (bfCb) bfCb.checked = false;
        var bfFields = g('patientDupBfFields');
        if (bfFields) bfFields.hidden = true;
        var amtEl = g('patientDupBfAmount');
        if (amtEl) amtEl.value = '';
        var treatEl = g('patientDupBfTreatment');
        if (treatEl) treatEl.innerHTML = '';
        fillPatientDupBfTreatmentSelect();
        var notesEl = g('patientDupBfNotes');
        if (notesEl) {
            notesEl.value = patTrRepl('patient.dup.bfNotesPh', {
                CLINIC: src[PATIENT_CLINIC_TAG_FIELD] || 'clinic'
            });
        }
        // Prefill BF amount from current outstanding if available
        if (typeof SB !== 'undefined' && SB.from) {
            SB.from('bills').select('balance,voided_at')
                .eq('patient_id', src.id)
                .then(function (r) {
                    var due = 0;
                    (r.data || []).forEach(function (b) {
                        if (!b || b.voided_at) return;
                        var x = parseFloat(b.balance);
                        if (isFinite(x) && x > 0.005) due += x;
                    });
                    if (amtEl && due > 0.005) amtEl.value = due.toFixed(2);
                });
        }
        genPatientNo(function (no) {
            var noEl = g('patientDupNewNo');
            if (noEl && no) noEl.value = no;
        });
        if (!g('patientDupClinicSelect')._dupBound) {
            g('patientDupClinicSelect')._dupBound = true;
            var createBf = g('patientDupCreateBf');
            if (createBf) {
                createBf.addEventListener('change', function () {
                    var box = g('patientDupBfFields');
                    if (box) box.hidden = !createBf.checked;
                    if (createBf.checked) fillPatientDupBfTreatmentSelect();
                });
            }
            var genBtn = g('patientDupGenNoBtn');
            if (genBtn) {
                genBtn.addEventListener('click', function () {
                    genPatientNo(function (no) {
                        var noEl = g('patientDupNewNo');
                        if (noEl && no) noEl.value = no;
                    });
                });
            }
            var conf = g('patientDupConfirmBtn');
            if (conf) conf.addEventListener('click', confirmDuplicatePatientToClinic);
        }
        ensureModalNoBackdropClose('patientDupClinicModal');
        openModal('patientDupClinicModal');
        if (typeof applyI18nInRoot === 'function') {
            applyI18nInRoot(g('patientDupClinicModal'));
        }
    }
    if (p) {
        show(p);
        return;
    }
    SB.from('patients').select('*').eq('id', id).maybeSingle().then(function (r) {
        show(r.data || null);
    });
}

function confirmDuplicatePatientToClinic() {
    if (!_patientDupSource) return;
    var err = g('patientDupError');
    function fail(msg) {
        if (err) { err.textContent = msg; err.style.display = ''; }
    }
    var clinicId = g('patientDupClinicSelect')
        ? String(g('patientDupClinicSelect').value || '').trim() : '';
    var clinicTag = patientDupClinicTagFromSelect();
    if (!clinicId || !clinicTag) {
        fail(patTr('patient.dup.needClinic'));
        return;
    }
    var srcTag = String(_patientDupSource[PATIENT_CLINIC_TAG_FIELD] || '').trim().toUpperCase();
    if (clinicTag.toUpperCase() === srcTag) {
        fail(patTr('patient.dup.needClinic'));
        return;
    }
    var no = normalizePatientNoInput(g('patientDupNewNo') && g('patientDupNewNo').value);
    if (!no) {
        fail(patTr('patient.dup.needNo'));
        return;
    }
    var createBf = !!(g('patientDupCreateBf') && g('patientDupCreateBf').checked);
    var bfAmt = parseFloat(g('patientDupBfAmount') && g('patientDupBfAmount').value) || 0;
    if (createBf && bfAmt <= 0.005) {
        fail(patTr('patient.dup.needBfAmt'));
        return;
    }
    var bfTreatment = g('patientDupBfTreatment')
        ? String(g('patientDupBfTreatment').value || '').trim() : '';
    if (createBf && !bfTreatment) {
        fail(patTr('patient.dup.needBfTreatment'));
        return;
    }
    var bfNotes = (g('patientDupBfNotes') && g('patientDupBfNotes').value) || '';
    if (err) err.style.display = 'none';

    patientNoDupQuery(no).then(function (dupr) {
        if (dupr.error) {
            fail(patTrRepl('patient.alertVerifyNoFail', { MSG: dupr.error.message }));
            return;
        }
        if (dupr.data && dupr.data.length) {
            fail(patTr('patient.alertNoInUse'));
            return;
        }
        var src = _patientDupSource;
        var payload = {
            patient_no: no,
            full_name: src.full_name || '',
            chinese_name: src.chinese_name || null,
            phone_number: src.phone_number || null,
            mobile_phone: src.mobile_phone || null,
            email: src.email || null,
            sex: src.sex || null,
            dob: src.dob || null,
            hkid: src.hkid || null,
            insurance_no: src.insurance_no || null,
            occupation: src.occupation || null,
            address: src.address || null,
            residential_district: src.residential_district || null,
            medical_alerts: src.medical_alerts || null,
            family_history: src.family_history || null,
            referred_by: src.referred_by || null,
            remarks: src.remarks || null,
            banana_index: src.banana_index != null ? src.banana_index : null,
            banana_notes: src.banana_notes || null
        };
        payload[PATIENT_CLINIC_TAG_FIELD] = clinicTag;

        function insertBill(newPatient, done) {
            if (!createBf) { done(null); return; }
            var itemName = bfTreatment ||
                (patTr('patient.dup.bfItem') || 'Brought-forward balance');
            // Same item shape as payment-panel billItemsForBillSave → bills.items in Supabase
            var lineItems = [{
                desc: itemName,
                qty: 1,
                price: bfAmt,
                disc: 0
            }];
            var billNotes = String(bfNotes || '').trim() ||
                ('Brought forward from ' + (src[PATIENT_CLINIC_TAG_FIELD] || ''));
            var bill = {
                patient_id: newPatient.id,
                patient_name: ((src.chinese_name ? src.chinese_name + ' ' : '') +
                    (src.full_name || '')).trim() || null,
                patient_no: no,
                bill_date: (typeof todayISO === 'function') ? todayISO() : new Date().toISOString().slice(0, 10),
                bill_type: (typeof billPendingPayTypeValue === 'function')
                    ? billPendingPayTypeValue() : 'Pending',
                items: JSON.stringify(
                    (typeof billItemsForBillSave === 'function')
                        ? billItemsForBillSave(lineItems)
                        : lineItems
                ),
                subtotal: bfAmt,
                discount: 0,
                total: bfAmt,
                amount_paid: 0,
                balance: bfAmt,
                notes: billNotes,
                status: 'Partial',
                clinic_tag: clinicTag
            };
            if (clinicId) bill.clinic_id = clinicId;
            SB.from('bills').insert([bill]).select('id').single().then(function (br) {
                if (br.error) {
                    fail(trRepl('appt.msg.error', { MSG: br.error.message }));
                    return;
                }
                done(br.data);
            });
        }

        function finishOk(newPatient, billRow) {
            closeModal('patientDupClinicModal');
            _patientDupSource = null;
            fetchPatients({ resetPage: true, clearAdv: true });
            var msg = billRow
                ? patTrRepl('patient.dup.okBf', {
                    NO: no, CLINIC: clinicTag, AMT: bfAmt.toFixed(2)
                })
                : patTrRepl('patient.dup.ok', { NO: no, CLINIC: clinicTag });
            alert(msg);
            if (newPatient && newPatient.id && typeof setDirectoryActivePatient === 'function') {
                setDirectoryActivePatient(newPatient, 'dup-patient');
            }
        }

        function doInsert(pl) {
            SB.from('patients').insert([pl]).select('id,patient_no,full_name,chinese_name')
                .then(function (r) {
                    if (r.error) {
                        fail(bananaSaveErrorMessage(r.error));
                        return;
                    }
                    var row = r.data && r.data[0] ? r.data[0] : null;
                    if (!row) {
                        fail(trRepl('appt.msg.error', { MSG: 'No patient row' }));
                        return;
                    }
                    insertBill(row, function (billRow) {
                        finishOk(row, billRow);
                    });
                });
        }
        doInsert(payload);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initPatientResidentialDistrictSelectsOnce();
});

document.addEventListener('app-lang-change', function() {
    if (typeof refreshPatientDirI18n === 'function') refreshPatientDirI18n();
});

