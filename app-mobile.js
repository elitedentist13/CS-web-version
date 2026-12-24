// ════════════════════════════════════════════════════════════════
// PHONE APP CHROME (≤ 767 px)
// Bottom tab bar, Back button / back-swipe handling, and the cell
// labels used by the card layouts in style-mobile.css.
// Nothing here is visible or active on desktop widths.
// ════════════════════════════════════════════════════════════════

(function () {
    'use strict';

    var PHONE = window.matchMedia('(max-width: 767px)');

    var CARD_TABLES = '#arTable, #recallTable, #rsvpTable, #wbTable, table.queue-tbl, ' +
        'table.today-tbl, table.patient-dir-table, table.bill-items-table';

    var TABS = [
        { id: 'home', icon: '🏠', screen: 'dashboardSection',
          label: { en: 'Home', 'zh-CN': '主页', 'zh-Hant': '主頁' } },
        { id: 'appt', icon: '📅', screen: 'appointmentSection', card: 'card-appointment',
          label: { en: 'Appts', 'zh-CN': '预约', 'zh-Hant': '預約' } },
        { id: 'patient', icon: '👥', screen: 'patientSection', card: 'card-patient',
          label: { en: 'Patients', 'zh-CN': '患者', 'zh-Hant': '患者' } },
        { id: 'consult', icon: '🩺', screen: 'consultationSection', card: 'card-consultation',
          label: { en: 'Consult', 'zh-CN': '诊疗', 'zh-Hant': '診療' } },
        { id: 'quick', icon: '🍌',
          label: { en: 'Quick', 'zh-CN': '快捷', 'zh-Hant': '快捷' } }
    ];

    function byId(id) { return document.getElementById(id); }

    function shown(el) {
        if (!el || !el.getClientRects().length) return false;
        return window.getComputedStyle(el).visibility !== 'hidden';
    }

    function sessionActive() {
        return document.body.classList.contains('app-session-active');
    }

    function screenIds() {
        return (typeof SCREENS !== 'undefined' && SCREENS) ? SCREENS : [];
    }

    function currentScreen() {
        var ids = screenIds();
        for (var i = 0; i < ids.length; i++) {
            var el = byId(ids[i]);
            if (el && el.style.display && el.style.display !== 'none') return ids[i];
        }
        return '';
    }

    function billPanelOpen() {
        var panel = byId('billPanel');
        return !!(panel && panel.classList.contains('open'));
    }

    function quickOpen() {
        var root = byId('appQuickLaunch');
        return !!(root && root.classList.contains('ql-open'));
    }

    // Leaving consultation keeps the same safeguards as its own Back button.
    function leaveThen(next) {
        if (currentScreen() === 'consultationSection') {
            if (typeof pinConsultationPatientToActiveSlot === 'function') {
                pinConsultationPatientToActiveSlot('consultation-leave');
            }
            if (typeof _conFormsDirty !== 'undefined' && _conFormsDirty &&
                    typeof _conFormsCheckUnsavedThen === 'function') {
                _conFormsCheckUnsavedThen(next);
                return;
            }
        }
        next();
    }

    function goTab(tab) {
        leaveThen(function () {
            if (billPanelOpen() && typeof closeBillPanel === 'function') closeBillPanel();
            if (quickOpen() && typeof closeQuickLaunch === 'function') closeQuickLaunch();
            if (tab.card) {
                // Reuse the dashboard card so permission checks and module init run.
                var card = byId(tab.card);
                if (card) card.click();
            } else if (typeof showDashboard === 'function') {
                showDashboard();
            }
            window.scrollTo(0, 0);
        });
    }

    // ── bottom tab bar ────────────────────────────────────────
    function buildNav() {
        if (byId('mobNav')) return;
        var nav = document.createElement('nav');
        nav.id = 'mobNav';
        TABS.forEach(function (tab) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'mob-nav-btn';
            btn.setAttribute('data-mob-tab', tab.id);
            btn.setAttribute('data-no-click-guard', '1');
            btn.innerHTML = '<span class="mob-nav-icon" aria-hidden="true">' + tab.icon + '</span>' +
                '<span class="mob-nav-label"></span>';
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                if (tab.id === 'quick') {
                    if (quickOpen()) { if (typeof closeQuickLaunch === 'function') closeQuickLaunch(); }
                    else if (typeof openQuickLaunch === 'function') openQuickLaunch();
                } else {
                    goTab(tab);
                }
                setTimeout(afterInteraction, 350);
            });
            nav.appendChild(btn);
        });
        document.body.appendChild(nav);
        refreshNavLabels();
        refreshNavActive();
    }

    function refreshNavLabels() {
        var lang = typeof getAppLang === 'function' ? getAppLang() : 'en';
        TABS.forEach(function (tab) {
            var el = document.querySelector('[data-mob-tab="' + tab.id + '"] .mob-nav-label');
            if (el) el.textContent = tab.label[lang] || tab.label.en;
        });
    }

    function refreshNavActive() {
        var screen = currentScreen();
        TABS.forEach(function (tab) {
            var btn = document.querySelector('[data-mob-tab="' + tab.id + '"]');
            if (!btn) return;
            var on = !!tab.screen && tab.screen === screen;
            btn.classList.toggle('active', on);
            if (on) btn.setAttribute('aria-current', 'page');
            else btn.removeAttribute('aria-current');
        });
    }

    // ── hide the patient dock while no patient is selected ────
    function refreshPatientDock() {
        var slots = (typeof activePatientSlots !== 'undefined' && activePatientSlots) || [];
        var any = false;
        for (var i = 0; i < slots.length; i++) {
            if (slots[i] && slots[i].id) any = true;
        }
        document.body.classList.toggle('mob-no-patient', !any);
    }

    // ── Back button / back swipe ──────────────────────────────
    // Full-screen fixed layer under the middle of the screen (modal, bill panel, viewer).
    function topOverlay() {
        var screens = screenIds();
        var el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
        while (el && el !== document.body && el !== document.documentElement) {
            if (screens.indexOf(el.id) !== -1) return null;
            if (window.getComputedStyle(el).position === 'fixed') {
                var r = el.getBoundingClientRect();
                if (r.width >= window.innerWidth * 0.9 && r.height >= window.innerHeight * 0.6) return el;
            }
            el = el.parentElement;
        }
        return null;
    }

    function closeButtonOf(overlay) {
        var selectors = ['#billPanelClose', '.mclose', 'button[id*="Close" i]', 'button[class*="close" i]',
            'span[class*="close" i]', '[aria-label="Close" i]', 'button[id*="Cancel" i]'];
        for (var i = 0; i < selectors.length; i++) {
            var found = overlay.querySelectorAll(selectors[i]);
            for (var j = 0; j < found.length; j++) {
                if (shown(found[j])) return found[j];
            }
        }
        return null;
    }

    function canGoBack() {
        if (!sessionActive()) return false;
        var screen = currentScreen();
        return quickOpen() || billPanelOpen() || shown(byId('bcWindow')) ||
            !!document.querySelector('.action-drop.open') || !!topOverlay() ||
            (!!screen && screen !== 'dashboardSection' && screen !== 'loginOverlay');
    }

    function stepBack() {
        if (quickOpen()) { closeQuickLaunch(); return; }
        if (document.querySelector('.action-drop.open') && typeof queueCloseAllActionDrops === 'function') {
            queueCloseAllActionDrops();
            return;
        }
        var overlay = topOverlay();
        if (overlay) {
            var close = closeButtonOf(overlay);
            if (close) close.click();
            return;
        }
        if (billPanelOpen() && typeof closeBillPanel === 'function') { closeBillPanel(); return; }
        if (shown(byId('bcWindow')) && typeof BROADCAST !== 'undefined' && BROADCAST.toggle) {
            BROADCAST.toggle();
            return;
        }
        var screenEl = byId(currentScreen());
        var backs = screenEl ? screenEl.querySelectorAll('.back-btn') : [];
        for (var i = 0; i < backs.length; i++) {
            if (shown(backs[i])) { backs[i].click(); return; }
        }
        leaveThen(function () {
            if (typeof showDashboard === 'function') showDashboard();
        });
    }

    // One history entry stands for "there is something to go back from".
    function syncHistory() {
        if (!PHONE.matches || !canGoBack()) return;
        if (history.state && history.state.jsmBack) return;
        history.pushState({ jsmBack: 1 }, '');
    }

    window.addEventListener('popstate', function () {
        if (!PHONE.matches || !canGoBack()) return;
        stepBack();
        setTimeout(afterInteraction, 350);
    });

    // ── keep the selected tab of a scrolling tab strip in view ─
    function centerActiveTabs() {
        if (!PHONE.matches) return;
        document.querySelectorAll('.appt-tabs, .con-tabs, .cfg-sidebar').forEach(function (bar) {
            var active = bar.querySelector('.appt-tab.active, .con-tab.active, .cfg-nav-item.active');
            if (!active || !bar.clientWidth) return;
            var delta = active.getBoundingClientRect().left - bar.getBoundingClientRect().left -
                (bar.clientWidth - active.offsetWidth) / 2;
            if (Math.abs(delta) > 4) bar.scrollLeft += delta;
        });
    }

    // ── column names for table rows shown as cards ────────────
    function labelTable(table) {
        if (!table.tHead || !table.tHead.rows.length) return;
        var allHeads = Array.prototype.slice.call(table.tHead.rows[table.tHead.rows.length - 1].cells);
        var shownHeads = allHeads.filter(function (th) { return th.style.display !== 'none'; });
        Array.prototype.forEach.call(table.tBodies, function (body) {
            Array.prototype.forEach.call(body.rows, function (row) {
                // Rows leave out hidden optional columns (e.g. Clinic in Records).
                var heads = row.cells.length === allHeads.length ? allHeads : shownHeads;
                var col = 0;
                Array.prototype.forEach.call(row.cells, function (cell) {
                    var th = heads[col];
                    col += cell.colSpan || 1;
                    var label = (th && cell.colSpan === 1) ? th.textContent.trim() : '';
                    if (cell.querySelector('input[type="checkbox"]')) label = '';
                    var text = cell.textContent.trim();
                    var empty = !cell.querySelector('button, input, select, textarea, img') &&
                        (text === '' || text === '—' || text === '-' || text === '--');
                    cell.setAttribute('data-label', label);
                    cell.toggleAttribute('data-empty', empty);
                });
            });
        });
    }

    var pendingTables = new Set();
    var labelTimer = null;

    function queueLabels(table) {
        if (!table || !table.matches(CARD_TABLES)) return;
        pendingTables.add(table);
        if (labelTimer) return;
        labelTimer = setTimeout(function () {
            labelTimer = null;
            pendingTables.forEach(labelTable);
            pendingTables.clear();
        }, 60);
    }

    function labelAllTables() {
        document.querySelectorAll(CARD_TABLES).forEach(queueLabels);
    }

    function afterInteraction() {
        refreshNavActive();
        centerActiveTabs();
        syncHistory();
    }

    var started = false;

    // Desktop widths get nothing at all: no tab bar, observers or cell attributes.
    // Starts later if the window narrows to phone width (rotation, resize).
    function init() {
        if (started || !PHONE.matches) return;
        started = true;
        buildNav();
        refreshPatientDock();
        labelAllTables();

        new MutationObserver(function (records) {
            records.forEach(function (rec) {
                var el = rec.target.nodeType === 1 ? rec.target : rec.target.parentElement;
                if (el && el.closest) queueLabels(el.closest('table'));
            });
        }).observe(document.body, { childList: true, subtree: true });

        var screenWatch = new MutationObserver(function () {
            refreshNavActive();
            refreshPatientDock();
            setTimeout(afterInteraction, 60);
        });
        screenIds().forEach(function (id) {
            var el = byId(id);
            if (el) screenWatch.observe(el, { attributes: true, attributeFilter: ['style'] });
        });

        var dock = byId('activePatientDock');
        if (dock) {
            new MutationObserver(refreshPatientDock)
                .observe(dock, { childList: true, subtree: true, characterData: true });
        }

        document.addEventListener('app-active-patient-change', refreshPatientDock);
        document.addEventListener('app-lang-change', function () {
            refreshNavLabels();
            setTimeout(labelAllTables, 300);
        });
        document.addEventListener('click', function () {
            setTimeout(afterInteraction, 350);
        }, true);
    }

    if (PHONE.addEventListener) PHONE.addEventListener('change', init);
    else if (PHONE.addListener) PHONE.addListener(init);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
