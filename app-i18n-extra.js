// ════════════════════════════════════════════════════════════════
// EXTENDED UI STRINGS — merged into I18N_STRINGS (all modules, zh-Hant first quality)
// Load immediately after app-i18n.js
// ════════════════════════════════════════════════════════════════
(function() {
    var MORE = {
        'session.bannerAria': { en: 'Session', 'zh-CN': '会话', 'zh-Hant': '工作階段' },
        'session.stripTitle': { en: '<span class="banana-brand">Banana</span> Clinic Manager', 'zh-CN': '<span class="banana-brand">香蕉</span>診所管理系統', 'zh-Hant': '<span class="banana-brand">香蕉</span>診所管理系統' },
        'session.viewClinic': { en: 'View clinic', 'zh-CN': '查看诊所', 'zh-Hant': '查看診所' },
        'session.clinicSelectTitle': {
            en: 'Switch clinic for appointments and records (patients are global)',
            'zh-CN': '切换诊所以查看预约与记录（患者为全院共用）',
            'zh-Hant': '切換診所以查看預約與紀錄（病人為全院共用）'
        },
        'session.windowControlsTitle': { en: 'Window controls (display only)', 'zh-CN': '窗口控制（仅显示）', 'zh-Hant': '視窗控制（僅顯示）' },
        'session.todayPrefix': { en: 'Today:', 'zh-CN': '今天：', 'zh-Hant': '今天：' },
        'session.workingDatePrefix': { en: 'Working Date:', 'zh-CN': '工作日期：', 'zh-Hant': '工作日期：' },
        'session.workingDateOn': { en: 'Working Date ON', 'zh-CN': '工作日期已启用', 'zh-Hant': '工作日期已啟用' },
        'session.dateAdjustTitle': { en: 'Working Date Override', 'zh-CN': '工作日期调整', 'zh-Hant': '工作日期調整' },
        'session.dateAdjustApply': { en: 'Apply', 'zh-CN': '套用', 'zh-Hant': '套用' },
        'session.dateAdjustToday': { en: 'Real Today', 'zh-CN': '真实今天', 'zh-Hant': '真實今天' },
        'session.dateAdjustClear': { en: 'Clear', 'zh-CN': '清除', 'zh-Hant': '清除' },

        'login.title': { en: '🦷 Joyful Smile Clinic', 'zh-CN': '🦷 乐意牙科', 'zh-Hant': '🦷 樂意牙科' },
        'login.userId': { en: 'User ID', 'zh-CN': '用户 ID', 'zh-Hant': '使用者 ID' },
        'login.userIdPh': { en: 'e.g. admin / drchan / nurse', 'zh-CN': '例如 admin / drchan / nurse', 'zh-Hant': '例如 admin / drchan / nurse' },
        'login.password': { en: 'Password', 'zh-CN': '密码', 'zh-Hant': '密碼' },
        'login.passwordPh': { en: '••••••••', 'zh-CN': '••••••••', 'zh-Hant': '••••••••' },
        'login.clinicLabel': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'login.loadingClinics': { en: 'Loading clinics…', 'zh-CN': '正在加载诊所…', 'zh-Hant': '正在載入診所…' },
        'login.doctorLabel': { en: 'Doctor identity *', 'zh-CN': '医生身份 *', 'zh-Hant': '醫生身份 *' },
        'login.loadingDoctors': { en: 'Loading doctors…', 'zh-CN': '正在加载医生…', 'zh-Hant': '正在載入醫生…' },
        'login.hintDefault': {
            en: 'Choose a clinic to filter doctors, or ALL to show every doctor.',
            'zh-CN': '选择诊所以筛选医生，或选择「全部」显示所有医生。',
            'zh-Hant': '選擇診所以篩選醫生，或選擇「全部」顯示所有醫生。'
        },
        'login.loginBtn': { en: 'Log In', 'zh-CN': '登录', 'zh-Hant': '登入' },
        'login.tryAi': { en: '✨ Try AI Patient Assistant — no login', 'zh-CN': '✨ 试用 AI 患者助手 — 免登录', 'zh-Hant': '✨ 試用 AI 患者助手 — 免登入' },
        'login.doctorOptional': { en: 'Working doctor (optional)', 'zh-CN': '工作医生（可选）', 'zh-Hant': '工作醫生（可選）' },
        'login.doctorRequired': { en: 'Doctor identity *', 'zh-CN': '医生身份 *', 'zh-Hant': '醫生身份 *' },
        'login.hintStaff': {
            en: 'Optional schedule filter (All = all doctors). Your login ID stays your identity. You can change working doctor on the Appointment page.',
            'zh-CN': '可选工作医生筛选（全部＝所有医生）。身份保持您的登录账号。可在预约页随时更改工作医生。',
            'zh-Hant': '可選工作醫生篩選（全部＝所有醫生）。身份保持您的登入帳號。可在預約頁隨時更改工作醫生。'
        },
        'login.hintDoctor': {
            en: 'User ID and password must match a doctor with a login in Configuration. Clinic filters this list.',
            'zh-CN': '用户 ID 与密码须与「设置」中已开通登录的医生一致。诊所会筛选此列表。',
            'zh-Hant': '使用者 ID 與密碼須與「設定」中已開通登入的醫生一致。診所會篩選此列表。'
        },
        'login.noDoctorLogins': { en: '(No doctor logins configured)', 'zh-CN': '（未配置医生登录）', 'zh-Hant': '（未設定醫生登入）' },
        'login.selectAllOpt': { en: 'ALL', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'login.selectDoctorOpt': { en: '-- Select doctor identity --', 'zh-CN': '-- 选择医生身份 --', 'zh-Hant': '-- 選擇醫生身份 --' },

        'common.printReminderMsg': {
            en: 'Before printing, please note:\n\n1) Remember to adjust the zoom/scale so text is not too small.\n\n2) An unanswered print dialog may hide behind this window and block the interface.\n\nContinue printing?',
            'zh-CN': '打印前请留意：\n\n1) 请记得调整缩放比例，以免字体太细。\n\n2) 未回应的打印视窗可能会躲在后方，令界面不能按键。\n\n是否继续打印？',
            'zh-Hant': '列印前請留意：\n\n1) 請記得調整縮放比例，以免字體太細。\n\n2) 未回應的列印視窗可能會躲在後方，令介面不能按鍵。\n\n是否繼續列印？'
        },
        'common.backDashboard': { en: '← Back to Dashboard', 'zh-CN': '← 返回控制台', 'zh-Hant': '← 返回控制台' },
        'common.backDashboardShort': { en: '← Dashboard', 'zh-CN': '← 控制台', 'zh-Hant': '← 控制台' },
        'common.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'common.staffFallback': { en: 'Staff', 'zh-CN': '员工', 'zh-Hant': '職員' },
        'common.all': { en: 'ALL', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'appt.psClinic.current': {
            en: 'Current clinic',
            'zh-CN': '当前诊所',
            'zh-Hant': '目前診所'
        },
        'common.noClinics': { en: '(No clinics)', 'zh-CN': '（无诊所）', 'zh-Hant': '（無診所）' },
        'common.loadingDoctors': { en: 'Loading doctors...', 'zh-CN': '正在加载医生...', 'zh-Hant': '正在載入醫生...' },
        'dashboard.context.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'dashboard.context.doctor': { en: 'Working doctor', 'zh-CN': '工作医生', 'zh-Hant': '工作醫生' },
        'dashboard.context.hint': {
            en: 'Schedule filter for queue / calendar. Front desk identity stays your login ID; billing uses the bill doctor. Doctor logins still use this as clinical identity.',
            'zh-CN': '预约队列／日历的工作医生筛选。前台身份保持登录账号；收费使用账单医生。医生登录仍以此作为诊症身份。',
            'zh-Hant': '預約隊列／日曆的工作醫生篩選。前台身份保持登入帳號；收費使用帳單醫生。醫生登入仍以此作為診症身份。'
        },
        'whatsapp.action.short': { en: 'WA', 'zh-CN': 'WA', 'zh-Hant': 'WA' },
        'whatsapp.action.reminder': { en: 'WhatsApp reminder', 'zh-CN': 'WhatsApp 提醒', 'zh-Hant': 'WhatsApp 提醒' },
        'whatsapp.alert.noPhone': { en: 'No valid WhatsApp phone number is available.', 'zh-CN': '没有可用的 WhatsApp 电话号码。', 'zh-Hant': '沒有可用的 WhatsApp 電話號碼。' },
        'whatsapp.alert.linkCopied': { en: 'WhatsApp link copied. Paste it into your browser if the window did not open.', 'zh-CN': 'WhatsApp 链接已复制。如窗口未打开，请粘贴到浏览器。', 'zh-Hant': 'WhatsApp 連結已複製。如視窗未開啟，請貼到瀏覽器。' },
        'whatsapp.alert.popupBlockedPrompt': { en: 'Pop-up blocked. Copy this WhatsApp link:', 'zh-CN': '弹窗被阻止。请复制此 WhatsApp 链接：', 'zh-Hant': '彈出視窗被阻止。請複製此 WhatsApp 連結：' },

        'realtime.status.off': { en: 'Live sync off', 'zh-CN': '实时同步未连接', 'zh-Hant': '即時同步未連線' },
        'realtime.status.connecting': { en: 'Connecting live sync…', 'zh-CN': '正在连接实时同步…', 'zh-Hant': '正在連線即時同步…' },
        'realtime.status.live': {
            en: 'Live sync active — queue, billing, notes, Rx, photos, X-rays, documents, and charts update across PCs',
            'zh-CN': '实时同步已启用 — 队列、账单、笔记、处方、照片、X光、文档及图表会在各电脑间同步',
            'zh-Hant': '即時同步已啟用 — 隊列、帳單、筆記、處方、相片、X光、文件及圖表會在各電腦間同步'
        },
        'realtime.status.error': { en: 'Live sync connection error — data may be stale until refresh', 'zh-CN': '实时同步连接异常 — 请手动刷新以确保数据最新', 'zh-Hant': '即時同步連線異常 — 請手動重新整理以確保資料最新' },
        'realtime.lastSync.never': { en: '—', 'zh-CN': '—', 'zh-Hant': '—' },
        'realtime.lastSync.waiting': { en: '…', 'zh-CN': '…', 'zh-Hant': '…' },
        'realtime.lastSync.waitingTitle': { en: 'Waiting for first live update', 'zh-CN': '等待首次实时更新', 'zh-Hant': '等待首次即時更新' },
        'realtime.lastSync.at': { en: 'Synced {T}', 'zh-CN': '已同步 {T}', 'zh-Hant': '已同步 {T}' },
        'whatsapp.msg.appointmentReminder': {
            en: 'Hi {NAME}, this is {CLINIC}. Reminder: your appointment is on {DATE} at {TIME} with Dr {DOCTOR}. Please reply to confirm. Thank you.',
            'zh-CN': '{NAME} 您好，这里是 {CLINIC}。温馨提示：您的预约为 {DATE} {TIME}，医生：{DOCTOR}。请回复确认，谢谢。',
            'zh-Hant': '{NAME} 您好，這裡是 {CLINIC}。溫馨提示：您的預約為 {DATE} {TIME}，醫生：{DOCTOR}。請回覆確認，謝謝。'
        },
        'whatsapp.msg.runningLate': {
            en: 'Hi {NAME}, this is {CLINIC}. We are running slightly behind schedule today. We will see you as soon as possible. Thank you for your patience.',
            'zh-CN': '{NAME} 您好，这里是 {CLINIC}。今天诊症时间稍有延误，我们会尽快为您安排。感谢您的耐心等候。',
            'zh-Hant': '{NAME} 您好，這裡是 {CLINIC}。今天診症時間稍有延誤，我們會盡快為您安排。感謝您的耐心等候。'
        },
        'whatsapp.msg.labReady': {
            en: 'Hi {NAME}, this is {CLINIC}. Your lab item is ready. Please contact us to arrange the next appointment. Thank you.',
            'zh-CN': '{NAME} 您好，这里是 {CLINIC}。您的技工项目已完成，请联系我们安排下一次预约。谢谢。',
            'zh-Hant': '{NAME} 您好，這裡是 {CLINIC}。您的技工項目已完成，請聯絡我們安排下一次預約。謝謝。'
        },
        'whatsapp.msg.consultationHello': {
            en: 'Hi {NAME}, this is {CLINIC}.',
            'zh-CN': '{NAME} 您好，这里是 {CLINIC}。',
            'zh-Hant': '{NAME} 您好，這裡是 {CLINIC}。'
        },
        'common.from': { en: 'From', 'zh-CN': '从', 'zh-Hant': '由' },
        'common.to': { en: 'To', 'zh-CN': '至', 'zh-Hant': '至' },
        'common.table': { en: 'Table', 'zh-CN': '表格', 'zh-Hant': '表格' },
        'common.graph': { en: 'Graph', 'zh-CN': '图表', 'zh-Hant': '圖表' },
        'common.selectReportTab': { en: 'Select a report tab.', 'zh-CN': '请选择一个报表标签。', 'zh-Hant': '請選擇一個報表分頁。' },
        'common.loadingEllipsis': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'common.fmtHkd': { en: 'HK$ {AMT}', 'zh-CN': 'HK$ {AMT}', 'zh-Hant': 'HK$ {AMT}' },
        'common.fmtHkdNeg': { en: '- HK$ {AMT}', 'zh-CN': '- HK$ {AMT}', 'zh-Hant': '- HK$ {AMT}' },
        'common.fmtHkdHtml': { en: 'HK$&nbsp;{AMT}', 'zh-CN': 'HK$&nbsp;{AMT}', 'zh-Hant': 'HK$&nbsp;{AMT}' },
        'common.fmtHkdQtyLine': { en: '{QTY} x {UNIT} = {TOTAL}', 'zh-CN': '{QTY} x {UNIT} = {TOTAL}', 'zh-Hant': '{QTY} x {UNIT} = {TOTAL}' },
        'common.currencyPrefix': { en: 'HK$', 'zh-CN': 'HK$', 'zh-Hant': 'HK$' },
        'common.btnSave': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'common.btnCancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'common.btnDelete': { en: 'Delete', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'common.apptClinicHint': { en: 'Appointments for the selected clinic only', 'zh-CN': '仅显示所选诊所的预约', 'zh-Hant': '僅顯示所選診所的預約' },
        'common.apptClinicTitle': {
            en: 'Switch clinic — queue, today, calendar, records, and recall each show that clinic\'s appointments only',
            'zh-CN': '切换诊所 — 队列、今日、日历、记录与召回仅显示该诊所预约',
            'zh-Hant': '切換診所 — 佇列、今日、日曆、紀錄與召回僅顯示該診所預約'
        },
        'common.reportClinicHint': { en: 'Income, doctor, and patient reports use this clinic', 'zh-CN': '收入、医生与患者报表均使用此诊所', 'zh-Hant': '收入、醫生與病人報表均使用此診所' },
        'common.reportClinicTitle': { en: 'All report tabs show data for the selected clinic only', 'zh-CN': '所有报表标签仅显示所选诊所数据', 'zh-Hant': '所有報表分頁僅顯示所選診所資料' },
        'common.closeAria': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'common.patientDirFilterTitle': { en: 'Show patients for one clinic tag only', 'zh-CN': '仅按一个诊所标签筛选患者', 'zh-Hant': '僅按一個診所標籤篩選病人' },
        'common.arRecordsClinicTitle': { en: 'Filter records by clinic', 'zh-CN': '按诊所筛选记录', 'zh-Hant': '按診所篩選紀錄' },
        'common.conPsClinicTitle': { en: 'Limit patient search by clinic tag', 'zh-CN': '按诊所标签限制病人搜索', 'zh-Hant': '按診所標籤限制病人搜尋' },

        'alert.cfgLoading': { en: 'Configuration module is loading...', 'zh-CN': '设置模块加载中...', 'zh-Hant': '設定模組載入中...' },
        'alert.reportLoading': { en: 'Report module is loading...', 'zh-CN': '报表模块加载中...', 'zh-Hant': '報表模組載入中...' },
        'alert.docToolsLoading': { en: 'Document Converter is loading...', 'zh-CN': '文件转换模块加载中...', 'zh-Hant': '文件轉換模組載入中...' },
        'doctools.title': { en: '🔄 Document Converter', 'zh-CN': '🔄 文件格式转换', 'zh-Hant': '🔄 文件格式轉換' },
        'alert.aiLoading': { en: 'AI Patient Assistant module is loading...', 'zh-CN': 'AI 患者助手加载中...', 'zh-Hant': 'AI 患者助手載入中...' },
        'alert.memoLoading': { en: 'Memo module is loading...', 'zh-CN': '备忘模块加载中...', 'zh-Hant': '備忘模組載入中...' },
        'toast.expensesSoon': { en: 'Expenses — coming soon!', 'zh-CN': '费用 — 即将推出！', 'zh-Hant': '開支 — 即將推出！' },
        'toast.inventorySoon': { en: 'Inventory — coming soon!', 'zh-CN': '库存 — 即将推出！', 'zh-Hant': '庫存 — 即將推出！' },

        'dashboard.badgeFree': { en: 'FREE', 'zh-CN': '免费', 'zh-Hant': '免費' },
        'dashboard.memoDockAria': {
            en: 'Draggable memo sticky notes floating over dashboard',
            'zh-CN': '可拖动的备忘便签，浮动于控制台上方',
            'zh-Hant': '可拖動的備忘便簽，浮動於控制台上'
        },

        'patient.title': { en: '👥 Patient Directory', 'zh-CN': '👥 患者名册', 'zh-Hant': '👥 病人名冊' },
        'patient.newBtn': { en: '+ New Patient', 'zh-CN': '+ 新建患者', 'zh-Hant': '+ 新增病人' },
        'patient.searchPh': { en: '🔍  Search by name, no., phone, HKID…', 'zh-CN': '🔍  按姓名、编号、电话、身份证…搜索', 'zh-Hant': '🔍  按姓名、編號、電話、身份證…搜尋' },
        'patient.adv.toggle': { en: 'Advanced search', 'zh-CN': '高级搜索', 'zh-Hant': '進階搜尋' },
        'patient.adv.title': { en: 'Advanced search', 'zh-CN': '高级搜索', 'zh-Hant': '進階搜尋' },
        'patient.adv.close': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'patient.adv.age': { en: 'Age', 'zh-CN': '年龄', 'zh-Hant': '年齡' },
        'patient.adv.ageMin': { en: 'Age Min', 'zh-CN': '最小年龄', 'zh-Hant': '最小年齡' },
        'patient.adv.ageMax': { en: 'Age Max', 'zh-CN': '最大年龄', 'zh-Hant': '最大年齡' },
        'patient.adv.age.all': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'patient.adv.age.child': { en: 'Under 12', 'zh-CN': '12岁以下', 'zh-Hant': '12歲以下' },
        'patient.adv.age.adult': { en: 'Ages 12–65', 'zh-CN': '12–65岁', 'zh-Hant': '12–65歲' },
        'patient.adv.age.senior': { en: 'Over 65', 'zh-CN': '65岁以上', 'zh-Hant': '65歲以上' },
        'patient.adv.sex': { en: 'Sex', 'zh-CN': '性别', 'zh-Hant': '性別' },
        'patient.adv.sex.all': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'patient.adv.sex.male': { en: 'Male', 'zh-CN': '男', 'zh-Hant': '男' },
        'patient.adv.sex.female': { en: 'Female', 'zh-CN': '女', 'zh-Hant': '女' },
        'patient.adv.birthday': { en: 'Birthday', 'zh-CN': '生日', 'zh-Hant': '生日' },
        'patient.adv.birthday.any': { en: 'Any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'patient.adv.birthday.coming': { en: 'Coming month', 'zh-CN': '下个月生日', 'zh-Hant': '下個月生日' },
        'patient.adv.district': { en: 'Living district', 'zh-CN': '居住地区', 'zh-Hant': '居住地區' },
        'patient.adv.district.any': { en: 'Any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'patient.adv.notes': { en: 'Last treatment notes', 'zh-CN': '最近治疗记录', 'zh-Hant': '最近治療記錄' },
        'patient.adv.notes.any': { en: 'Any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'patient.adv.notes.1y': { en: 'More than 1 year ago', 'zh-CN': '超过1年', 'zh-Hant': '超過1年' },
        'patient.adv.notes.2y': { en: 'More than 2 years ago', 'zh-CN': '超过2年', 'zh-Hant': '超過2年' },
        'patient.adv.notes.3y': { en: 'More than 3 years ago', 'zh-CN': '超过3年', 'zh-Hant': '超過3年' },
        'patient.adv.notes.5y': { en: 'More than 5 years ago', 'zh-CN': '超过5年', 'zh-Hant': '超過5年' },
        'patient.adv.scaling': { en: 'Last scaling', 'zh-CN': '最近洗牙', 'zh-Hant': '最近洗牙' },
        'patient.adv.scaling.any': { en: 'Any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'patient.adv.scaling.6m': { en: 'More than 6 months ago', 'zh-CN': '超过6个月', 'zh-Hant': '超過6個月' },
        'patient.adv.scaling.9m': { en: 'More than 9 months ago', 'zh-CN': '超过9个月', 'zh-Hant': '超過9個月' },
        'patient.adv.scaling.12m': { en: 'More than 12 months ago', 'zh-CN': '超过12个月', 'zh-Hant': '超過12個月' },
        'patient.adv.loadingScaling': { en: 'Scanning scaling history… {N}', 'zh-CN': '扫描洗牙记录… {N}', 'zh-Hant': '掃描洗牙記錄… {N}' },
        'patient.adv.treatments': { en: 'Treatment received', 'zh-CN': '曾接受治疗', 'zh-Hant': '曾接受治療' },
        'patient.adv.treat.rootPlaning': { en: 'Root planing', 'zh-CN': '牙周刮治', 'zh-Hant': '牙周刮治' },
        'patient.adv.treat.implants': {
            en: 'Dental implants (all brands)',
            'zh-CN': '植牙（各品牌）',
            'zh-Hant': '植牙（各品牌）'
        },
        'patient.adv.treat.ortho': {
            en: 'Orthodontics (all — fixed + Invisalign)',
            'zh-CN': '矫齿（全部：钢线 + 隐适美）',
            'zh-Hant': '矯齒（全部：鋼線 + 隱適美）'
        },
        'patient.adv.treat.fixedAppliances': {
            en: '↳ Fixed appliances (鋼線)',
            'zh-CN': '↳ 固定矫治器（钢线）',
            'zh-Hant': '↳ 固定矯治器（鋼線）'
        },
        'patient.adv.treat.invisalign': {
            en: '↳ Invisalign',
            'zh-CN': '↳ 隐适美',
            'zh-Hant': '↳ 隱適美'
        },
        'patient.adv.treat.bleaching': { en: 'Bleaching', 'zh-CN': '美白', 'zh-Hant': '美白' },
        'patient.adv.treat.rootCanal': { en: 'Root canal treatment', 'zh-CN': '根管治疗', 'zh-Hant': '根管治療' },
        'patient.adv.treat.crown': { en: 'Crown / ceramic crown', 'zh-CN': '牙冠 / 全瓷牙套', 'zh-Hant': '牙冠 / 全瓷牙套' },
        'patient.adv.treat.wisdomMos': { en: 'Wisdom teeth removal / minor oral surgery', 'zh-CN': '智齿拔除 / 小型口腔手术', 'zh-Hant': '智齒拔除 / 小型口腔手術' },
        'patient.adv.yearlyPlan': { en: 'Joyful Yearly Plan (active members)', 'zh-CN': '乐意洗牙年费计划（有效会员）', 'zh-Hant': '樂意洗牙年費計劃（有效會員）' },
        'patient.adv.yearlyPlanMissing': { en: 'Yearly plan helper is not loaded.', 'zh-CN': '年费计划模块未加载。', 'zh-Hant': '年費計劃模組未載入。' },
        'patient.adv.loadingYearlyPlan': { en: 'Scanning yearly plan bills… {N}', 'zh-CN': '扫描年费计划账单… {N}', 'zh-Hant': '掃描年費計劃帳單… {N}' },
        'yearlyPlan.badge': { en: 'Plan', 'zh-CN': '年费', 'zh-Hant': '年費' },
        'yearlyPlan.badgeTitle': { en: 'Joyful Yearly Plan · joined {JOINED} · until {UNTIL}', 'zh-CN': '乐意洗牙年费计划 · 加入 {JOINED} · 有效至 {UNTIL}', 'zh-Hant': '樂意洗牙年費計劃 · 加入 {JOINED} · 有效至 {UNTIL}' },
        'patient.adv.spend': { en: 'Accumulated expenditure', 'zh-CN': '累计消费', 'zh-Hant': '累計消費' },
        'patient.adv.spend.unpaid': { en: 'Has unpaid balances', 'zh-CN': '有未结余额', 'zh-Hant': '有未結餘額' },
        'patient.adv.spend.total': { en: 'Total expenditure', 'zh-CN': '累计消费金额', 'zh-Hant': '累計消費金額' },
        'patient.adv.spend.any': { en: 'Any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'patient.adv.spend.below1k': { en: 'Below 1k', 'zh-CN': '1千以下', 'zh-Hant': '1千以下' },
        'patient.adv.spend.gte': { en: '≥ HK${AMT}', 'zh-CN': '≥ HK${AMT}', 'zh-Hant': '≥ HK${AMT}' },
        'patient.adv.spend.over200k': { en: '≥ 200k+', 'zh-CN': '≥ 20万+', 'zh-Hant': '≥ 20萬+' },
        'patient.adv.spend.stale': { en: 'Stale unsettled balance', 'zh-CN': '陈旧未结余额', 'zh-Hant': '陳舊未結餘額' },
        'patient.adv.spend.stale.any': { en: 'Any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'patient.adv.spend.stale.1y': { en: 'More than 1 year ago', 'zh-CN': '超过1年', 'zh-Hant': '超過1年' },
        'patient.adv.spend.stale.2y': { en: 'More than 2 years ago', 'zh-CN': '超过2年', 'zh-Hant': '超過2年' },
        'patient.adv.spend.stale.3y': { en: 'More than 3 years ago', 'zh-CN': '超过3年', 'zh-Hant': '超過3年' },
        'patient.adv.spend.stale.5y': { en: 'More than 5 years ago', 'zh-CN': '超过5年', 'zh-Hant': '超過5年' },
        'patient.adv.install': { en: 'Installment payments', 'zh-CN': '分期付款', 'zh-Hant': '分期付款' },
        'patient.adv.install.moreThan': { en: 'More than', 'zh-CN': '多于', 'zh-Hant': '多於' },
        'patient.adv.install.any': { en: 'Any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'patient.adv.install.gt': { en: 'More than {N}', 'zh-CN': '多于 {N} 期', 'zh-Hant': '多於 {N} 期' },
        'patient.adv.install.gt10': { en: 'More than 10+', 'zh-CN': '多于 10+ 期', 'zh-Hant': '多於 10+ 期' },
        'patient.adv.loadingInstallments': {
            en: 'Scanning installment payments… {N}',
            'zh-CN': '正在扫描分期付款… {N}',
            'zh-Hant': '正在掃描分期付款… {N}'
        },
        'patient.adv.loadingSpend': { en: 'Scanning bill expenditure… {N}', 'zh-CN': '扫描账单消费… {N}', 'zh-Hant': '掃描帳單消費… {N}' },
        'patient.adv.run': { en: 'Search', 'zh-CN': '搜索', 'zh-Hant': '搜尋' },
        'patient.adv.clear': { en: 'Clear', 'zh-CN': '清除', 'zh-Hant': '清除' },
        'patient.adv.selPage': { en: 'Select page', 'zh-CN': '选本页', 'zh-Hant': '選本頁' },
        'patient.adv.selAll': { en: 'Select all', 'zh-CN': '全选结果', 'zh-Hant': '全選結果' },
        'patient.adv.selNone': { en: 'Clear selection', 'zh-CN': '取消选择', 'zh-Hant': '取消選擇' },
        'patient.adv.saveBroadcast': { en: 'Save result', 'zh-CN': '保存结果', 'zh-Hant': '儲存結果' },
        'patient.adv.saveResult': { en: 'Save result', 'zh-CN': '保存结果', 'zh-Hant': '儲存結果' },
        'patient.adv.transferBroadcast': { en: 'Transfer to Broadcast', 'zh-CN': '转到群发', 'zh-Hant': '轉到群發' },
        'patient.adv.needFilter': { en: 'Choose at least one advanced filter, then search.', 'zh-CN': '请先选择至少一个筛选条件。', 'zh-Hant': '請先選擇至少一個篩選條件。' },
        'patient.adv.searching': { en: 'Searching…', 'zh-CN': '搜索中…', 'zh-Hant': '搜尋中…' },
        'patient.adv.loadingPatients': { en: 'Loading patients… {N}', 'zh-CN': '加载患者… {N}', 'zh-Hant': '載入病人… {N}' },
        'patient.adv.loadingBills': { en: 'Scanning treatment history… {N}', 'zh-CN': '扫描治疗记录… {N}', 'zh-Hant': '掃描治療記錄… {N}' },
        'patient.adv.loadingNotes': { en: 'Scanning consultation notes… {N}', 'zh-CN': '扫描病历笔记… {N}', 'zh-Hant': '掃描病歷筆記… {N}' },
        'patient.adv.found': { en: 'Found {N} patient(s).', 'zh-CN': '找到 {N} 位患者。', 'zh-Hant': '找到 {N} 位病人。' },
        'patient.adv.noResults': { en: 'No matching patients.', 'zh-CN': '没有符合条件的患者。', 'zh-Hant': '沒有符合條件的病人。' },
        'patient.adv.resultMeta': { en: '{N} results · {SEL} selected · page {PAGE}/{PAGES}', 'zh-CN': '{N} 条结果 · 已选 {SEL} · 第 {PAGE}/{PAGES} 页', 'zh-Hant': '{N} 筆結果 · 已選 {SEL} · 第 {PAGE}/{PAGES} 頁' },
        'patient.adv.needResults': { en: 'Run a search first.', 'zh-CN': '请先执行搜索。', 'zh-Hant': '請先執行搜尋。' },
        'patient.adv.promptListName': { en: 'Save filter result — name:', 'zh-CN': '保存筛选结果 — 名称：', 'zh-Hant': '儲存篩選結果 — 名稱：' },
        'patient.adv.defaultListName': { en: 'Advanced search', 'zh-CN': '高级搜索', 'zh-Hant': '進階搜尋' },
        'patient.adv.savingList': { en: 'Saving contact list…', 'zh-CN': '正在保存名单…', 'zh-Hant': '正在儲存名單…' },
        'patient.adv.savedOk': { en: 'Saved “{NAME}” ({N}). Re-open anytime from Saved filter results.', 'zh-CN': '已保存「{NAME}」({N})。可随时在已保存筛选结果中重新打开。', 'zh-Hant': '已儲存「{NAME}」({N})。可隨時在已儲存篩選結果中重新開啟。' },
        'patient.adv.saveFail': { en: 'Could not save list.', 'zh-CN': '无法保存名单。', 'zh-Hant': '無法儲存名單。' },
        'patient.adv.noSb': { en: 'Supabase unavailable.', 'zh-CN': '无法连接数据库。', 'zh-Hant': '無法連接資料庫。' },
        'patient.adv.saved.title': { en: 'Saved filter results', 'zh-CN': '已保存的筛选结果', 'zh-Hant': '已儲存的篩選結果' },
        'patient.adv.saved.refresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'patient.adv.saved.empty': { en: 'No saved filter results yet. Run a search, then Save result.', 'zh-CN': '尚无已保存结果。请先搜索，再点“保存结果”。', 'zh-Hant': '尚無已儲存結果。請先搜尋，再按「儲存結果」。' },
        'patient.adv.saved.meta': { en: '{N} patients · {D}', 'zh-CN': '{N} 位患者 · {D}', 'zh-Hant': '{N} 位病人 · {D}' },
        'patient.adv.saved.open': { en: 'Open', 'zh-CN': '打开', 'zh-Hant': '開啟' },
        'patient.adv.saved.rename': { en: 'Rename', 'zh-CN': '重命名', 'zh-Hant': '重新命名' },
        'patient.adv.saved.update': { en: 'Update', 'zh-CN': '更新', 'zh-Hant': '更新' },
        'patient.adv.saved.transfer': { en: 'Transfer', 'zh-CN': '转到群发', 'zh-Hant': '轉到群發' },
        'patient.adv.saved.delete': { en: 'Delete', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'patient.adv.saved.missing': { en: 'Saved list not found.', 'zh-CN': '找不到已保存名单。', 'zh-Hant': '找不到已儲存名單。' },
        'patient.adv.saved.emptyMembers': { en: 'This saved list has no patients.', 'zh-CN': '此名单没有患者。', 'zh-Hant': '此名單沒有病人。' },
        'patient.adv.saved.loading': { en: 'Loading saved result…', 'zh-CN': '正在加载已保存结果…', 'zh-Hant': '正在載入已儲存結果…' },
        'patient.adv.saved.opened': { en: 'Opened “{NAME}” ({N} patients).', 'zh-CN': '已打开「{NAME}」（{N} 位）。', 'zh-Hant': '已開啟「{NAME}」（{N} 位）。' },
        'patient.adv.saved.renamePrompt': { en: 'Rename saved result:', 'zh-CN': '重命名已保存结果：', 'zh-Hant': '重新命名已儲存結果：' },
        'patient.adv.saved.renamed': { en: 'Renamed to “{NAME}”.', 'zh-CN': '已重命名为「{NAME}」。', 'zh-Hant': '已重新命名為「{NAME}」。' },
        'patient.adv.saved.needActive': { en: 'Open a saved result first, or use Save result.', 'zh-CN': '请先打开一个已保存结果，或使用“保存结果”。', 'zh-Hant': '請先開啟一個已儲存結果，或使用「儲存結果」。' },
        'patient.adv.saved.confirmUpdate': { en: 'Replace this saved result with the current {N} patient(s)?', 'zh-CN': '用当前 {N} 位患者替换此已保存结果？', 'zh-Hant': '用目前 {N} 位病人取代此已儲存結果？' },
        'patient.adv.saved.updated': { en: 'Updated “{NAME}” ({N}).', 'zh-CN': '已更新「{NAME}」（{N}）。', 'zh-Hant': '已更新「{NAME}」（{N}）。' },
        'patient.adv.saved.confirmDelete': { en: 'Delete saved result “{NAME}”?', 'zh-CN': '删除已保存结果「{NAME}」？', 'zh-Hant': '刪除已儲存結果「{NAME}」？' },
        'patient.adv.saved.deleted': { en: 'Deleted “{NAME}”.', 'zh-CN': '已删除「{NAME}」。', 'zh-Hant': '已刪除「{NAME}」。' },
        'patient.adv.saved.transferring': { en: 'Opening Broadcast…', 'zh-CN': '正在打开群发…', 'zh-Hant': '正在開啟群發…' },
        'patient.adv.saved.transferred': { en: 'Opened in Appointment → Broadcast for mass messaging.', 'zh-CN': '已在 预约 → 群发 中打开，可进行群发。', 'zh-Hant': '已在 預約 → 群發 中開啟，可進行群發。' },
        'patient.page.loading': { en: 'Loading patients...', 'zh-CN': '正在加载患者...', 'zh-Hant': '正在載入病人...' },
        'patient.page.empty': { en: 'No matching patients.', 'zh-CN': '没有符合条件的患者。', 'zh-Hant': '沒有符合條件的病人。' },
        'patient.page.minChars': { en: 'Type at least 2 characters (or one Chinese character) to search.', 'zh-CN': '请输入至少 2 个字符（或 1 个中文字）以搜索。', 'zh-Hant': '請輸入至少 2 個字元（或 1 個中文字）以搜尋。' },
        'patient.page.summary': { en: 'Showing {FROM}–{TO} of {TOTAL}', 'zh-CN': '显示第 {FROM}–{TO} 条，共 {TOTAL} 条', 'zh-Hant': '顯示第 {FROM}–{TO} 筆，共 {TOTAL} 筆' },
        'patient.page.counter': { en: 'Page {PAGE}/{PAGES}', 'zh-CN': '第 {PAGE}/{PAGES} 页', 'zh-Hant': '第 {PAGE}/{PAGES} 頁' },
        'patient.page.counterDefault': { en: 'Page 1/1', 'zh-CN': '第 1/1 页', 'zh-Hant': '第 1/1 頁' },
        'patient.page.prev': { en: 'Prev', 'zh-CN': '上一页', 'zh-Hant': '上一頁' },
        'patient.page.next': { en: 'Next', 'zh-CN': '下一页', 'zh-Hant': '下一頁' },
        'patient.page.sizeLabel': { en: 'Rows:', 'zh-CN': '每页：', 'zh-Hant': '每頁：' },
        'patient.page.jumpLabel': { en: 'Jump:', 'zh-CN': '跳转：', 'zh-Hant': '跳至：' },
        'patient.page.go': { en: 'Go', 'zh-CN': '前往', 'zh-Hant': '前往' },
        'patient.page.jumpNeedNumber': { en: 'Enter a page number.', 'zh-CN': '请输入页码。', 'zh-Hant': '請輸入頁碼。' },
        'patient.page.jumpRange': { en: 'Use a number from 1 to {MAX}.', 'zh-CN': '请输入 1 到 {MAX} 的页码。', 'zh-Hant': '請輸入 1 到 {MAX} 的頁碼。' },
        'activePatient.primaryTitle': { en: 'Primary', 'zh-CN': '主患者', 'zh-Hant': '主病人' },
        'activePatient.secondaryTitle': { en: 'Secondary', 'zh-CN': '次患者', 'zh-Hant': '次病人' },
        'activePatient.hintPrimary': { en: 'Default for actions', 'zh-CN': '默认用于各项操作', 'zh-Hant': '預設用於各項操作' },
        'activePatient.hintSecondary': { en: 'Drag row/card here for couples', 'zh-CN': '情侣/家属可拖到此卡', 'zh-Hant': '伴侶/家屬可拖到此卡' },
        'activePatient.clearPrimaryAria': { en: 'Clear primary patient', 'zh-CN': '清除主患者', 'zh-Hant': '清除主病人' },
        'activePatient.clearSecondaryAria': { en: 'Clear secondary patient', 'zh-CN': '清除次患者', 'zh-Hant': '清除次病人' },
        'activePatient.swapTitle': { en: 'Swap primary/secondary', 'zh-CN': '交换主/次患者', 'zh-Hant': '交換主/次病人' },
        'activePatient.swapAria': { en: 'Swap primary and secondary patient', 'zh-CN': '交换主患者和次患者', 'zh-Hant': '交換主病人和次病人' },
        'activePatient.metaNo': { en: 'No: {NO}', 'zh-CN': '编号：{NO}', 'zh-Hant': '編號：{NO}' },
        'activePatient.metaPhone': { en: 'Phone: {PHONE}', 'zh-CN': '电话：{PHONE}', 'zh-Hant': '電話：{PHONE}' },
        'activePatient.metaEmpty': { en: '—', 'zh-CN': '—', 'zh-Hant': '—' },
        'activePatient.setToast': {
            en: 'Active patient: {NAME}',
            'zh-CN': '当前患者：{NAME}',
            'zh-Hant': '目前病人：{NAME}'
        },
        'activePatient.dragFromApptTitle': {
            en: 'Drag to active patient card (left)',
            'zh-CN': '拖到左侧当前患者卡',
            'zh-Hant': '拖到左側目前病人卡'
        },
        'activePatient.collapseDock': {
            en: 'Hide active patient panel',
            'zh-CN': '隐藏当前患者栏',
            'zh-Hant': '隱藏目前病人欄'
        },
        'activePatient.expandDock': {
            en: 'Show active patient panel',
            'zh-CN': '显示当前患者栏',
            'zh-Hant': '顯示目前病人欄'
        },
        'activePatient.collapsedLabel': {
            en: 'Active patient',
            'zh-CN': '当前患者',
            'zh-Hant': '目前病人'
        },
        'activePatient.badgeSexMale': { en: 'Male', 'zh-CN': '男性', 'zh-Hant': '男性' },
        'activePatient.badgeSexFemale': { en: 'Female', 'zh-CN': '女性', 'zh-Hant': '女性' },
        'activePatient.copyPhoneTitle': {
            en: 'Copy mobile number',
            'zh-CN': '复制手机号码',
            'zh-Hant': '複製手機號碼'
        },
        'activePatient.copyInsuranceTitle': {
            en: 'Copy note',
            'zh-CN': '复制备注',
            'zh-Hant': '複製備註'
        },
        'activePatient.copyInsuranceToast': {
            en: 'Note copied',
            'zh-CN': '备注已复制',
            'zh-Hant': '備註已複製'
        },
        'activePatient.copyPhoneToast': {
            en: 'Mobile number copied',
            'zh-CN': '手机号码已复制',
            'zh-Hant': '手機號碼已複製'
        },
        'activePatient.copyAllTitle': {
            en: 'Copy all patient info (except date)',
            'zh-CN': '复制全部患者信息（不含日期）',
            'zh-Hant': '複製全部病人資料（不含日期）'
        },
        'activePatient.copyAllToast': {
            en: 'Patient info copied',
            'zh-CN': '患者信息已复制',
            'zh-Hant': '病人資料已複製'
        },
        'activePatient.copyFailToast': {
            en: 'Could not copy to clipboard',
            'zh-CN': '无法复制到剪贴板',
            'zh-Hant': '無法複製到剪貼簿'
        },
        'activePatient.searchDirTitle': {
            en: 'Search this patient in the directory',
            'zh-CN': '在患者目录中搜索此患者',
            'zh-Hant': '在病人目錄中搜尋此病人'
        },
        'patient.th.patientNoName': { en: 'Patient No. / Name', 'zh-CN': '患者编号 / 姓名', 'zh-Hant': '病人編號 / 姓名' },
        'patient.th.phone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'patient.th.clinicTag': { en: 'Clinic tag', 'zh-CN': '诊所标签', 'zh-Hant': '診所標籤' },
        'patient.th.dob': { en: 'DOB', 'zh-CN': '出生日期', 'zh-Hant': '出生日期' },
        'patient.th.hkid': { en: 'HKID', 'zh-CN': '香港身份证', 'zh-Hant': '香港身份證' },
        'patient.dir.kbdHint': {
            en: 'Shortcuts: / or Ctrl+K search · ↓ into the list · ↑↓ move · Enter select · C check in · E edit · Esc clear',
            'zh-CN': '快捷键：/ 或 Ctrl+K 搜索 · ↓ 进入列表 · ↑↓ 移动 · Enter 选择 · C 签到 · E 编辑 · Esc 清除',
            'zh-Hant': '快捷鍵：/ 或 Ctrl+K 搜尋 · ↓ 進入列表 · ↑↓ 移動 · Enter 選擇 · C 簽到 · E 編輯 · Esc 清除'
        },
        'patient.dir.noMatch': { en: 'No patient matches “{Q}”.', 'zh-CN': '没有符合「{Q}」的病人。', 'zh-Hant': '沒有符合「{Q}」的病人。' },
        'patient.dir.addFromSearch': { en: '+ New Patient with this', 'zh-CN': '+ 以此新增病人', 'zh-Hant': '+ 以此新增病人' },
        'patient.dir.matchedIn': { en: 'Matched in: {FIELDS}', 'zh-CN': '符合于：{FIELDS}', 'zh-Hant': '符合於：{FIELDS}' },
        'patient.dir.field.mobile': { en: 'Mobile', 'zh-CN': '手提电话', 'zh-Hant': '手提電話' },
        'patient.dir.field.email': { en: 'Email', 'zh-CN': '电邮', 'zh-Hant': '電郵' },
        'patient.dir.field.address': { en: 'Address', 'zh-CN': '地址', 'zh-Hant': '地址' },
        'patient.dir.field.occupation': { en: 'Occupation', 'zh-CN': '职业', 'zh-Hant': '職業' },
        'patient.dir.field.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'patient.dir.field.medHistory': { en: 'Medical history', 'zh-CN': '病历', 'zh-Hant': '病歷' },
        'patient.dir.field.medications': { en: 'Medications', 'zh-CN': '药物', 'zh-Hant': '藥物' },
        'patient.dir.field.allergy': { en: 'Allergy', 'zh-CN': '过敏', 'zh-Hant': '過敏' },
        'patient.dir.field.alerts': { en: 'Medical alerts', 'zh-CN': '医疗警示', 'zh-Hant': '醫療警示' },
        'patient.dir.moreActions': { en: 'More actions (Duplicate, Appt Reminder, Rewards)', 'zh-CN': '更多操作（复制到诊所、覆诊提醒、奖赏）', 'zh-Hant': '更多操作（複製到診所、覆診提醒、獎賞）' },
        'patient.dir.rewardLedger': { en: 'Rewards', 'zh-CN': '奖赏', 'zh-Hant': '獎賞' },
        'patient.dir.rewardLedgerTitle': { en: 'Reward points and discount coupons', 'zh-CN': '奖励积分及优惠券', 'zh-Hant': '獎勵積分及優惠券' },
        'patient.dir.rewardLedgerMissing': { en: 'Reward module not loaded. Reload the page.', 'zh-CN': '积分模块未加载，请刷新页面。', 'zh-Hant': '積分模組未載入，請重新整理頁面。' },
        'patient.th.insurance': { en: 'Insurance No.', 'zh-CN': '保险编号', 'zh-Hant': '保險編號' },
        'patient.th.alerts': { en: 'Alerts', 'zh-CN': '警示', 'zh-Hant': '警示' },
        'patient.alertCol.history': { en: 'Hx', 'zh-CN': '病史', 'zh-Hant': '病史' },
        'patient.alertCol.meds': { en: 'Meds', 'zh-CN': '药物', 'zh-Hant': '藥物' },
        'patient.alertCol.allergy': { en: 'Allergy', 'zh-CN': '过敏', 'zh-Hant': '過敏' },
        'patient.th.bananaIndex': { en: 'Banana Index', 'zh-CN': '香蕉指数', 'zh-Hant': '香蕉指數' },
        'patient.th.actions': { en: 'Actions', 'zh-CN': '操作', 'zh-Hant': '操作' },
        'patient.dirBanana.title': { en: 'Banana Info', 'zh-CN': '香蕉信息', 'zh-Hant': '香蕉資訊' },
        'patient.th.bananaIndexHelp': {
            en: 'Banana Index (1–10). Scores with a dot have notes: click to view or edit.',
            'zh-CN': '香蕉指数（1–10）。带圆点的分数有备注：点击查看或编辑。',
            'zh-Hant': '香蕉指數（1–10）。帶圓點的分數有備註：點擊查看或編輯。'
        },
        'patient.dirBanana.scoreTitle': { en: 'Banana Index: {N}/10', 'zh-CN': '香蕉指数：{N}/10', 'zh-Hant': '香蕉指數：{N}/10' },
        'patient.dirBanana.linkTitle': { en: 'View and edit banana index and notes', 'zh-CN': '查看并编辑香蕉指数与备注', 'zh-Hant': '查看並編輯香蕉指數與備註' },
        'patient.alertBananaColumnsMissing': {
            en: 'Banana Info could not be saved: the database is missing the banana columns. Run banana_fields.sql in the Supabase SQL Editor, then try again. Nothing was saved.',
            'zh-CN': '无法保存香蕉信息：数据库缺少香蕉栏位。请在 Supabase SQL Editor 执行 banana_fields.sql 后再试。本次未有保存任何资料。',
            'zh-Hant': '無法儲存香蕉資訊：資料庫缺少香蕉欄位。請在 Supabase SQL Editor 執行 banana_fields.sql 後再試。本次未有儲存任何資料。'
        },
        'patient.dirBanana.saved': { en: 'Banana info saved.', 'zh-CN': '香蕉信息已保存。', 'zh-Hant': '香蕉資訊已儲存。' },
        'patient.empty': { en: 'No patients found.', 'zh-CN': '未找到患者。', 'zh-Hant': '未找到病人。' },
        'patient.alertsNone': { en: 'None', 'zh-CN': '无', 'zh-Hant': '無' },
        'patient.btnNotes': { en: '📋 Notes', 'zh-CN': '📋 记录', 'zh-Hant': '📋 記錄' },
        'patient.btnCheckIn': { en: '✅ Check In', 'zh-CN': '✅ 签到', 'zh-Hant': '✅ 簽到' },
        'patient.view.directory': { en: '🔍 Search', 'zh-CN': '🔍 搜索', 'zh-Hant': '🔍 搜尋' },
        'patient.view.profile': { en: '📋 Profile', 'zh-CN': '📋 档案', 'zh-Hant': '📋 檔案' },
        'patient.profile.noPatients': { en: 'No patients on record yet. Register a new patient first.', 'zh-CN': '暂无患者记录。请先登记新患者。', 'zh-Hant': '暫無病人記錄。請先登記新病人。' },
        'patient.view.dashboard': { en: '📊 Dashboard', 'zh-CN': '📊 总览', 'zh-Hant': '📊 總覽' },
        'patient.view.selectPatient': { en: 'Select a patient from Search, or click a row in the list.', 'zh-CN': '请先在「搜索」中选择患者，或点击列表中的一行。', 'zh-Hant': '請先在「搜尋」中選擇病人，或點擊列表中的一行。' },
        'patient.view.gotoDirectory': { en: 'Go to Search', 'zh-CN': '前往搜索', 'zh-Hant': '前往搜尋' },
        'patient.view.loading': { en: 'Loading patient…', 'zh-CN': '正在加载患者…', 'zh-Hant': '正在載入病人…' },
        'patient.view.openConsult': { en: '🩺 Consultation', 'zh-CN': '🩺 诊疗', 'zh-Hant': '🩺 診療' },
        'patient.view.card.contact': { en: 'Contact', 'zh-CN': '联系方式', 'zh-Hant': '聯絡方式' },
        'patient.view.card.identity': { en: 'Identity & insurance', 'zh-CN': '身份与保险', 'zh-Hant': '身份與保險' },
        'patient.view.card.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'patient.view.card.medical': { en: 'Medical history', 'zh-CN': '病史', 'zh-Hant': '病史' },
        'patient.view.card.dental': { en: 'Dental history', 'zh-CN': '牙科病史', 'zh-Hant': '牙科病史' },
        'patient.view.card.banana': { en: 'Banana index', 'zh-CN': '香蕉指数', 'zh-Hant': '香蕉指數' },
        'patient.view.bananaEmpty': { en: 'No banana index recorded', 'zh-CN': '未记录香蕉指数', 'zh-Hant': '未記錄香蕉指數' },
        'patient.view.editBanana': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'patient.view.medHistory': { en: 'Medical history', 'zh-CN': '病史', 'zh-Hant': '病史' },
        'patient.view.medMeds': { en: 'Current medications', 'zh-CN': '现用药物', 'zh-Hant': '現用藥物' },
        'patient.view.medAllergy': { en: 'Allergies', 'zh-CN': '过敏', 'zh-Hant': '過敏' },
        'patient.view.denHistory': { en: 'Dental history', 'zh-CN': '牙科病史', 'zh-Hant': '牙科病史' },
        'patient.view.denHabits': { en: 'Parafunctional habits', 'zh-CN': '口腔习惯', 'zh-Hant': '口腔習慣' },
        'patient.view.denHygiene': { en: 'Oral hygiene notes', 'zh-CN': '口腔卫生记录', 'zh-Hant': '口腔衛生記錄' },
        'patient.view.balanceDue': { en: 'Outstanding balance', 'zh-CN': '未结余额', 'zh-Hant': '未結餘額' },
        'patient.view.balanceHint': { en: 'Click to open bill history', 'zh-CN': '点击查看账单记录', 'zh-Hant': '點擊查看帳單記錄' },
        'patient.view.rewardsLabel': { en: 'Reward points', 'zh-CN': '奖励积分', 'zh-Hant': '獎勵積分' },
        'patient.view.rewardsTitle': { en: 'Open reward points ledger', 'zh-CN': '打开奖励积分账本', 'zh-Hant': '開啟獎勵積分賬本' },
        'patient.view.rewardsHint': { en: 'Click to open ledger', 'zh-CN': '点击打开积分账本', 'zh-Hant': '點擊開啟積分賬本' },
        'patient.view.couponsLabel': { en: 'Coupon wallet', 'zh-CN': '优惠券钱包', 'zh-Hant': '優惠券錢包' },
        'patient.view.couponsTitle': { en: 'Show the QR / link of the patient’s coupon wallet phone page', 'zh-CN': '显示病人手机优惠券钱包的二维码 / 链接', 'zh-Hant': '顯示病人手機優惠券錢包的二維碼 / 連結' },
        'patient.view.couponsHint': { en: 'Open phone wallet (QR / link)', 'zh-CN': '打开手机钱包（二维码 / 链接）', 'zh-Hant': '開啟手機錢包（二維碼 / 連結）' },
        'patient.view.couponsCount': { en: '{n} live', 'zh-CN': '{n} 张可用', 'zh-Hant': '{n} 張可用' },
        'patient.view.widget.personal': { en: 'Personal info', 'zh-CN': '个人资料', 'zh-Hant': '個人資料' },
        'patient.view.widget.upcoming': { en: 'Upcoming appointments', 'zh-CN': '即将到来预约', 'zh-Hant': '即將到來預約' },
        'patient.view.widget.pastAppts': { en: 'Past visits', 'zh-CN': '过往就诊', 'zh-Hant': '過往就診' },
        'patient.view.widget.notes': { en: 'Treatment notes', 'zh-CN': '治疗记录', 'zh-Hant': '治療記錄' },
        'patient.view.widget.medical': { en: 'Medical summary', 'zh-CN': '病史摘要', 'zh-Hant': '病史摘要' },
        'patient.view.widget.dental': { en: 'Dental summary', 'zh-CN': '牙科摘要', 'zh-Hant': '牙科摘要' },
        'patient.view.widget.rx': { en: 'Recent prescriptions', 'zh-CN': '近期处方', 'zh-Hant': '近期處方' },
        'patient.view.widget.photos': { en: 'Photos', 'zh-CN': '照片', 'zh-Hant': '相片' },
        'patient.view.widget.docs': { en: 'Documents & letters', 'zh-CN': '文件与信件', 'zh-Hant': '文件與信件' },
        'patient.view.widget.xrays': { en: 'X-rays', 'zh-CN': 'X光片', 'zh-Hant': 'X光片' },
        'patient.view.widget.charts': { en: 'Dental / Perio Charts', 'zh-CN': '牙科 / 牙周图表', 'zh-Hant': '牙科 / 牙周圖表' },
        'patient.view.widget.timeline': { en: 'Patient Timeline', 'zh-CN': '患者时间轴', 'zh-Hant': '患者時間軸' },
        'patient.view.noXrays': { en: 'No X-rays uploaded', 'zh-CN': '暂无X光片', 'zh-Hant': '暫無X光片' },
        'patient.view.none': { en: 'None on record', 'zh-CN': '暂无记录', 'zh-Hant': '暫無記錄' },
        'patient.view.noPhotos': { en: 'No photos uploaded', 'zh-CN': '暂无照片', 'zh-Hant': '暫無相片' },
        'patient.view.noDocs': { en: 'No documents saved', 'zh-CN': '暂无文件', 'zh-Hant': '暫無文件' },
        'patient.view.noCharts': { en: 'No charts recorded yet', 'zh-CN': '暂无图表记录', 'zh-Hant': '暫無圖表記錄' },
        'patient.btnEdit': { en: '✏️ Edit', 'zh-CN': '✏️ 编辑', 'zh-Hant': '✏️ 編輯' },
        'patient.btnClinicTag': { en: '🏷 Clinic', 'zh-CN': '🏷 诊所', 'zh-Hant': '🏷 診所' },
        'patient.checkInNeedRecord': {
            en: 'A saved patient record is required before check-in.',
            'zh-CN': '签到前须先保存患者记录。',
            'zh-Hant': '簽到前須先儲存病人記錄。'
        },
        'patient.checkInAlreadyInQueue': {
            en: 'This patient is already in today\'s queue.',
            'zh-CN': '此患者已在今日队列中。',
            'zh-Hant': '此病人已在今日隊列中。'
        },
        'patient.editTitle': { en: '✏️ Edit Patient', 'zh-CN': '✏️ 编辑患者', 'zh-Hant': '✏️ 編輯病人' },
        'patient.nurseEditTitle': { en: '🏷 Patient clinic / branch', 'zh-CN': '🏷 患者诊所 / 分店', 'zh-Hant': '🏷 病人診所 / 分店' },
        'patient.nurseSaveBtn': { en: '💾 Save clinic tag', 'zh-CN': '💾 保存诊所标签', 'zh-Hant': '💾 儲存診所標籤' },
        'patient.editSaveBtn': { en: '💾 Save Changes', 'zh-CN': '💾 保存更改', 'zh-Hant': '💾 儲存變更' },
        'patient.noStatusRange': { en: 'Use 010000–999999 (digits only).', 'zh-CN': '请使用 010000–999999（仅数字）。', 'zh-Hant': '請使用 010000–999999（僅數字）。' },
        'patient.noStatusTaken': { en: 'Already in use (same number cannot exist twice)', 'zh-CN': '已被使用（同一编号不能重复）', 'zh-Hant': '已被使用（同一編號不能重複）' },
        'patient.noStatusAvailable': { en: 'Available', 'zh-CN': '可用', 'zh-Hant': '可用' },
        'patient.noStatusExhausted': {
            en: 'No free patient numbers below 999999 (shared across all clinics).',
            'zh-CN': '999999 以下已无可用患者编号（全诊所共用序列）。',
            'zh-Hant': '999999 以下已無可用病人編號（全診所共用序列）。'
        },
        'patient.alertInvalidNo': {
            en: 'Enter a valid patient number from 010000 to 999999 (6 digits).',
            'zh-CN': '请输入 010000 至 999999 的有效患者编号（6 位数字）。',
            'zh-Hant': '請輸入 010000 至 999999 的有效病人編號（6 位數字）。'
        },
        'patient.alertSelectClinic': { en: 'Please select a clinic.', 'zh-CN': '请选择诊所。', 'zh-Hant': '請選擇診所。' },
        'patient.alertVerifyNoFail': { en: 'Could not verify patient number: {MSG}', 'zh-CN': '无法验证患者编号：{MSG}', 'zh-Hant': '無法驗證病人編號：{MSG}' },
        'patient.alertNoInUse': { en: 'This patient number is already in use.', 'zh-CN': '此患者编号已被使用。', 'zh-Hant': '此病人編號已被使用。' },
        'patient.alertRegistered': { en: 'Patient registered!  No: {NO}', 'zh-CN': '患者已登记！编号：{NO}', 'zh-Hant': '病人已登記！編號：{NO}' },
        'patient.alertCouldNotLoad': { en: 'Could not load patient.', 'zh-CN': '无法加载患者。', 'zh-Hant': '無法載入病人。' },
        'patient.alertPermissionDenied': { en: 'Permission denied.', 'zh-CN': '权限不足。', 'zh-Hant': '權限不足。' },
        'patient.alertUpdated': { en: 'Patient updated!', 'zh-CN': '患者已更新！', 'zh-Hant': '病人已更新！' },
        'patient.alertClinicTagSaved': { en: 'Clinic tag saved.', 'zh-CN': '诊所标签已保存。', 'zh-Hant': '診所標籤已儲存。' },
        'patient.alertDeleted': { en: 'Patient deleted.', 'zh-CN': '患者已删除。', 'zh-Hant': '病人已刪除。' },
        'patient.thisPatient': { en: 'this patient', 'zh-CN': '此患者', 'zh-Hant': '此病人' },
        'patient.confirmDelete': {
            en: 'Delete Patient #{NO} "{NAME}"?\nCannot be undone.',
            'zh-CN': '删除患者 #{NO}「{NAME}」？\n此操作无法撤销。',
            'zh-Hant': '刪除病人 #{NO}「{NAME}」？\n此操作無法復原。'
        },
        'patient.alertEnterNote': { en: 'Please enter a note.', 'zh-CN': '请输入记录内容。', 'zh-Hant': '請輸入記錄內容。' },
        'patient.confirmDeleteNote': { en: 'Delete this note?', 'zh-CN': '删除此记录？', 'zh-Hant': '刪除此記錄？' },
        'patient.history.addNoteTitle': { en: 'Add Clinical Note', 'zh-CN': '添加临床记录', 'zh-Hant': '新增臨床記錄' },
        'patient.history.addNotePh': { en: 'Enter treatment details…', 'zh-CN': '输入治疗详情…', 'zh-Hant': '輸入治療詳情…' },
        'patient.history.addBtn': { en: 'Add to History', 'zh-CN': '加入历史', 'zh-Hant': '加入歷史' },
        'patient.history.viewingMode': { en: 'Viewing Mode', 'zh-CN': '查看模式', 'zh-Hant': '查看模式' },
        'patient.history.loading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'patient.history.empty': { en: 'No treatment history yet.', 'zh-CN': '暂无治疗记录。', 'zh-Hant': '暫無治療記錄。' },
        'patient.history.editBtn': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'patient.history.deleteBtn': { en: 'Delete', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'patient.history.cancelBtn': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'patient.history.saveBtn': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'patient.add.title': { en: '🆕 New Patient Registration', 'zh-CN': '🆕 新建患者登记', 'zh-Hant': '🆕 新增病人登記' },
        'patient.add.clinicLabel': { en: 'Clinic *', 'zh-CN': '诊所 *', 'zh-Hant': '診所 *' },
        'patient.select.loadingClinics': { en: '-- Loading clinics… --', 'zh-CN': '-- 正在加载诊所… --', 'zh-Hant': '-- 正在載入診所… --' },
        'patient.select.noClinics': { en: '(No clinics)', 'zh-CN': '（无诊所）', 'zh-Hant': '（無診所）' },
        'patient.add.clinicHint': {
            en: 'Defaults to your login clinic. The clinic tag is for finding this patient later; patient numbers are one shared series for every clinic.',
            'zh-CN': '默认使用您登录的诊所。诊所标签用于日后查找此患者；患者编号为全诊所共用序列。',
            'zh-Hant': '預設使用您登入的診所。診所標籤用於日後查找此病人；病人編號為全診所共用序列。'
        },
        'patient.add.noLabel': {
            en: 'Patient number * — one shared sequence for all clinics (from 010000); edit if needed.',
            'zh-CN': '患者编号 * — 全诊所共用序列（从 010000 起）；可按需修改。',
            'zh-Hant': '病人編號 * — 全診所共用序列（從 010000 起）；可按需修改。'
        },
        'patient.add.noPh': { en: '010000', 'zh-CN': '010000', 'zh-Hant': '010000' },
        'patient.add.suggestBtn': { en: 'Suggest next no.', 'zh-CN': '建议下一编号', 'zh-Hant': '建議下一編號' },
        'patient.add.noHint': {
            en: '6 digits (010000–999999). Patient numbers are one shared series for the whole practice; each number exists only once. Clinic choice sets the tag for search and records only.',
            'zh-CN': '6 位数字（010000–999999）。患者编号为全机构共用序列，每个编号唯一。诊所选择仅设定搜索与记录用的标签。',
            'zh-Hant': '6 位數字（010000–999999）。病人編號為全機構共用序列，每個編號唯一。診所選擇僅設定搜尋與記錄用的標籤。'
        },
        'patient.add.staffNoteHtml': {
            en: '<strong>Staff note:</strong> Registration numbers are organisation-wide (not restarted per branch). Use the clinic field so this chart is easy to find by site; it does not create a separate number pool.',
            'zh-CN': '<strong>员工须知：</strong>登记编号为机构共用（各分店不重新编号）。请填写诊所字段以便按地点查找病历；不会另设编号池。',
            'zh-Hant': '<strong>員工須知：</strong>登記編號為機構共用（各分店不重新編號）。請填寫診所欄位以便按地點查找病歷；不會另設編號池。'
        },
        'patient.add.registerBtn': { en: '✅ Register Patient', 'zh-CN': '✅ 登记患者', 'zh-Hant': '✅ 登記病人' },
        'patient.form.fullName': { en: 'Full Name *', 'zh-CN': '全名 *', 'zh-Hant': '全名 *' },
        'patient.form.chineseName': { en: 'Chinese Name', 'zh-CN': '中文姓名', 'zh-Hant': '中文姓名' },
        'patient.form.chineseNamePh': { en: '中文姓名', 'zh-CN': '中文姓名', 'zh-Hant': '中文姓名' },
        'patient.form.phone': { en: 'Phone Number', 'zh-CN': '电话号码', 'zh-Hant': '電話號碼' },
        'patient.form.phoneShort': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'patient.form.mobilePhone': { en: 'Mobile Phone', 'zh-CN': '手机号码', 'zh-Hant': '手機號碼' },
        'patient.form.otherPhones': { en: 'Other Phone Numbers', 'zh-CN': '其他电话', 'zh-Hant': '其他電話' },
        'patient.form.email': { en: 'Email', 'zh-CN': '邮箱', 'zh-Hant': '電郵' },
        'patient.form.sex': { en: 'Sex', 'zh-CN': '性别', 'zh-Hant': '性別' },
        'patient.form.select': { en: '-- Select --', 'zh-CN': '-- 请选择 --', 'zh-Hant': '-- 請選擇 --' },
        'patient.form.sexMale': { en: 'Male', 'zh-CN': '男', 'zh-Hant': '男' },
        'patient.form.sexFemale': { en: 'Female', 'zh-CN': '女', 'zh-Hant': '女' },
        'patient.form.sexNotSet': { en: 'Sex not set', 'zh-CN': '未设性别', 'zh-Hant': '未設性別' },
        'patient.form.dob': { en: 'Date of Birth', 'zh-CN': '出生日期', 'zh-Hant': '出生日期' },
        'patient.form.hkid': { en: 'HKID No.', 'zh-CN': '香港身份证号码', 'zh-Hant': '香港身份證號碼' },
        'patient.form.bananaInfo': { en: 'Banana Info', 'zh-CN': '香蕉信息', 'zh-Hant': '香蕉資訊' },
        'patient.form.bananaInfoEnable': { en: 'Enable banana info input', 'zh-CN': '启用香蕉信息输入', 'zh-Hant': '啟用香蕉資訊輸入' },
        'patient.form.bananaInfoHelp': { en: 'Leave unchecked to skip Banana Info and hide it from the patient banner. Unticking keeps any banana text (hidden); tick again to bring it back.', 'zh-CN': '保持未勾选可跳过香蕉信息，且不会显示在病人横幅中。取消勾选会保留香蕉备注（隐藏），再次勾选即可恢复。', 'zh-Hant': '保持未勾選可略過香蕉資訊，且不會顯示在病人橫幅中。取消勾選會保留香蕉備註（隱藏），再次勾選即可恢復。' },
        'patient.form.bananaIndex': { en: 'Banana Index', 'zh-CN': '香蕉指数', 'zh-Hant': '香蕉指數' },
        'patient.form.bananaNotes': { en: 'Banana Notes', 'zh-CN': '香蕉备注', 'zh-Hant': '香蕉備註' },
        'patient.form.bananaNotesPh': { en: 'Optional notes for banana index...', 'zh-CN': '可填写与香蕉指数相关备注…', 'zh-Hant': '可填寫與香蕉指數相關備註…' },
        'patient.form.insurance': {
            en: 'Insurance No. / Reminder',
            'zh-CN': '保险编号 / 备忘',
            'zh-Hant': '保險編號 / 備忘'
        },
        'patient.form.occupation': { en: 'Occupation', 'zh-CN': '职业', 'zh-Hant': '職業' },
        'patient.form.address': { en: 'Address', 'zh-CN': '地址', 'zh-Hant': '地址' },
        'patient.form.resDistrict': { en: 'Res. District', 'zh-CN': '居住地区', 'zh-Hant': '居住地區' },
        'patient.form.resDistrictSelect': { en: '-- Select district --', 'zh-CN': '-- 请选择地区 --', 'zh-Hant': '-- 請選擇地區 --' },
        'patient.form.familyHistory': { en: 'Family History', 'zh-CN': '家族病史', 'zh-Hant': '家族病史' },
        'patient.form.familyHistoryPh': {
            en: 'e.g. diabetes, heart disease in family…',
            'zh-CN': '例如：家族中有糖尿病、心脏病…',
            'zh-Hant': '例如：家族中有糖尿病、心臟病…'
        },
        'patient.form.referredBy': { en: 'Referred by:', 'zh-CN': '转介人：', 'zh-Hant': '轉介人：' },
        'patient.form.alerts': { en: 'Medical Alerts ⚠️', 'zh-CN': '医疗警示 ⚠️', 'zh-Hant': '醫療警示 ⚠️' },
        'patient.form.alertsPh': { en: 'Allergies, conditions…', 'zh-CN': '过敏、病史…', 'zh-Hant': '過敏、病史…' },
        'patient.form.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'patient.details.historyTitle': { en: 'Treatment History', 'zh-CN': '治疗记录', 'zh-Hant': '治療記錄' },
        'patient.edit.nurseHint': {
            en: 'You can update this patient\'s clinic tag for filters and records. Other details can only be changed by clinical staff.',
            'zh-CN': '您可更新此患者的诊所标签（用于筛选与记录）。其他资料仅可由临床人员修改。',
            'zh-Hant': '您可更新此病人的診所標籤（用於篩選與記錄）。其他資料僅可由臨床人員修改。'
        },
        'patient.edit.patientNo': { en: 'Patient Number', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'patient.edit.clinicLabel': { en: 'Associated clinic *', 'zh-CN': '关联网点 *', 'zh-Hant': '關聯診所 *' },
        'patient.edit.clinicHint': {
            en: 'Current branch tag for this chart. Change if the patient mainly attends another clinic; filters and reports use this tag. Patient numbers stay organisation-wide.',
            'zh-CN': '此病历目前的分店标签。若患者主要到其他诊所就诊可更改；筛选与报表使用此标签。患者编号仍为机构共用。',
            'zh-Hant': '此病歷目前的診所標籤。若病人主要到其他診所就診可更改；篩選與報表使用此標籤。病人編號仍為機構共用。'
        },
        'patient.edit.deleteBtn': { en: '🗑 Delete Patient', 'zh-CN': '🗑 删除患者', 'zh-Hant': '🗑 刪除病人' },
        'patient.edit.cancelBtn': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },

        'report.title': { en: '📊 Reports', 'zh-CN': '📊 报表', 'zh-Hant': '📊 報表' },
        'report.tabGroup.income': { en: 'Income', 'zh-CN': '收入', 'zh-Hant': '收入' },
        'report.tabGroup.doctors': { en: 'Doctors', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'report.tabGroup.records': { en: 'Records', 'zh-CN': '记录', 'zh-Hant': '記錄' },
        'report.tab.dailySummary': { en: 'Clinic this month', 'zh-CN': '本月诊所', 'zh-Hant': '本月診所' },
        'report.tab.dailyIncome': { en: 'Daily', 'zh-CN': '每日', 'zh-Hant': '每日' },
        'report.tab.weeklyIncome': { en: 'Weekly', 'zh-CN': '每周', 'zh-Hant': '每週' },
        'report.tab.monthlyIncome': { en: 'Monthly', 'zh-CN': '每月', 'zh-Hant': '每月' },
        'report.tab.drDaily': { en: 'Doctor today', 'zh-CN': '医生今日', 'zh-Hant': '醫生今日' },
        'report.tab.drMonthly': { en: 'Doctor this month', 'zh-CN': '医生本月', 'zh-Hant': '醫生本月' },
        'report.tab.txStats': { en: 'Treatments', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'report.tab.payStats': { en: 'How they paid', 'zh-CN': '付款方式', 'zh-Hant': '付款方式' },
        'report.tab.patientDir': { en: 'Patients', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'report.tab.auditTrail': { en: 'Audit', 'zh-CN': '审查', 'zh-Hant': '審查' },
        'report.tabGroup.loyalty': { en: 'Loyalty', 'zh-CN': '会员优惠', 'zh-Hant': '會員優惠' },
        'report.tab.loyalty': { en: 'Coupons & points', 'zh-CN': '优惠券及积分', 'zh-Hant': '優惠券及積分' },
        'report.title.loyalty': { en: 'Coupons & points', 'zh-CN': '优惠券及积分', 'zh-Hant': '優惠券及積分' },
        'report.hint.loyalty': {
            en: 'Unused value per clinic, coupons issued vs used, refer-a-friend return, coupons / points used on bills, and the coupon tracking log.',
            'zh-CN': '各诊所未用价值、优惠券发出与使用、介绍朋友回报、期间内账单使用的优惠券及积分，以及优惠券追踪记录。',
            'zh-Hant': '各診所未用價值、優惠券發出與使用、介紹朋友回報、期間內賬單使用的優惠券及積分，以及優惠券追蹤記錄。'
        },
        'report.col.couponsNotIncome': { en: 'Coupons used (not income)', 'zh-CN': '已用优惠券（非收入）', 'zh-Hant': '已用優惠券（非收入）' },
        'report.col.pointsNotIncome': { en: 'Points used (not income)', 'zh-CN': '已用积分（非收入）', 'zh-Hant': '已用積分（非收入）' },
        'loyaltyReport.none': { en: 'Nothing in this period', 'zh-CN': '此期间没有记录', 'zh-Hant': '此期間沒有記錄' },
        'loyaltyReport.total': { en: 'Total', 'zh-CN': '合计', 'zh-Hant': '合計' },
        'loyaltyReport.outstanding': { en: 'Unused coupons and unspent points (today)', 'zh-CN': '未用优惠券及积分（今日）', 'zh-Hant': '未用優惠券及積分（今日）' },
        'loyaltyReport.outstandingHint': {
            en: 'What the clinic would give away if every live coupon and point were used. % coupons have no fixed value and are counted only.',
            'zh-CN': '若所有有效优惠券及积分都被使用，诊所须让出的金额。百分比优惠券没有固定金额，只计张数。',
            'zh-Hant': '若所有有效優惠券及積分都被使用，診所須讓出的金額。百分比優惠券沒有固定金額，只計張數。'
        },
        'loyaltyReport.campaigns': { en: 'Coupons issued in this period: used or not', 'zh-CN': '期间发出的优惠券：用了没有', 'zh-Hant': '期間發出的優惠券：用了沒有' },
        'loyaltyReport.campaignsHint': {
            en: 'Counts coupons issued between the dates and what has happened to them since.',
            'zh-CN': '统计期间内发出的优惠券及其后的状况。',
            'zh-Hant': '統計期間內發出的優惠券及其後的狀況。'
        },
        'loyaltyReport.referrals': { en: 'Refer a friend: return', 'zh-CN': '介绍朋友：回报', 'zh-Hant': '介紹朋友：回報' },
        'loyaltyReport.referralsHint': {
            en: 'Friends referred between the dates, what they have paid so far, and the bonus given to the referrers.',
            'zh-CN': '期间内介绍的朋友、他们至今已付的金额，以及给介绍人的奖赏。',
            'zh-Hant': '期間內介紹的朋友、他們至今已付的金額，以及給介紹人的獎賞。'
        },
        'loyaltyReport.bills': { en: 'Coupons and points used on bills', 'zh-CN': '账单使用的优惠券及积分', 'zh-Hant': '賬單使用的優惠券及積分' },
        'loyaltyReport.billsHint': {
            en: 'Before coupons = coupons + points + paid (income) + balance. Coupons and points are not income.',
            'zh-CN': '用券前金额 = 优惠券 + 积分 + 已付（收入）+ 余额。优惠券及积分不算收入。',
            'zh-Hant': '用券前金額 = 優惠券 + 積分 + 已付（收入）+ 餘額。優惠券及積分不算收入。'
        },
        'loyaltyReport.log': { en: 'Coupon tracking log', 'zh-CN': '优惠券追踪记录', 'zh-Hant': '優惠券追蹤記錄' },
        'loyaltyReport.logHint': {
            en: 'Use, payment and void lines for tracking. These are not income. The full list is also on Configuration → Coupon log.',
            'zh-CN': '使用、付款及作废记录，只供追踪，不算收入。完整列表亦在设定 → 优惠券记录。',
            'zh-Hant': '使用、付款及作廢記錄，只供追蹤，不算收入。完整列表亦在設定 → 優惠券記錄。'
        },
        'loyaltyReport.col.when': { en: 'When', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'loyaltyReport.col.action': { en: 'Action', 'zh-CN': '动作', 'zh-Hant': '動作' },
        'loyaltyReport.col.who': { en: 'By', 'zh-CN': '经手人', 'zh-Hant': '經手人' },
        'loyaltyReport.col.chart': { en: 'Chart no.', 'zh-CN': '病历号', 'zh-Hant': '病歷號' },
        'loyaltyReport.col.detail': { en: 'Detail', 'zh-CN': '详情', 'zh-Hant': '詳情' },
        'loyaltyReport.cal.range': { en: 'Dates', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'loyaltyReport.cal.hint': { en: 'Tap a date, then another, to filter.', 'zh-CN': '点一个日期，再点另一个，即可筛选。', 'zh-Hant': '點一個日期，再點另一個，即可篩選。' },
        'loyaltyReport.cal.hintEnd': { en: 'Tap the end date.', 'zh-CN': '再点结束日期。', 'zh-Hant': '再點結束日期。' },
        'loyaltyReport.cal.today': { en: 'Today', 'zh-CN': '今天', 'zh-Hant': '今天' },
        'loyaltyReport.cal.month': { en: 'This month', 'zh-CN': '本月', 'zh-Hant': '本月' },
        'loyaltyReport.cal.ytd': { en: 'Year to date', 'zh-CN': '今年至今', 'zh-Hant': '今年至今' },
        'loyaltyReport.cal.days30': { en: 'Last 30 days', 'zh-CN': '近 30 天', 'zh-Hant': '近 30 天' },
        'loyaltyReport.cal.wd': { en: 'S,M,T,W,T,F,S', 'zh-CN': '日,一,二,三,四,五,六', 'zh-Hant': '日,一,二,三,四,五,六' },
        'loyaltyReport.col.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'loyaltyReport.col.liveCoupons': { en: 'Unused coupons', 'zh-CN': '未用优惠券', 'zh-Hant': '未用優惠券' },
        'loyaltyReport.col.couponValue': { en: 'Coupon cash value', 'zh-CN': '优惠券现金值', 'zh-Hant': '優惠券現金值' },
        'loyaltyReport.col.percentCoupons': { en: 'of which % coupons', 'zh-CN': '其中百分比券', 'zh-Hant': '其中百分比券' },
        'loyaltyReport.col.pointsCharts': { en: 'Charts with points', 'zh-CN': '有积分的病历', 'zh-Hant': '有積分的病歷' },
        'loyaltyReport.col.points': { en: 'Unspent points (HK$)', 'zh-CN': '未用积分（港元）', 'zh-Hant': '未用積分（港元）' },
        'loyaltyReport.col.owed': { en: 'Owed if all used', 'zh-CN': '全部使用时的金额', 'zh-Hant': '全部使用時的金額' },
        'loyaltyReport.col.coupon': { en: 'Coupon', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'loyaltyReport.col.issued': { en: 'Issued', 'zh-CN': '发出', 'zh-Hant': '發出' },
        'loyaltyReport.col.issuedValue': { en: 'Cash value issued', 'zh-CN': '发出现金值', 'zh-Hant': '發出現金值' },
        'loyaltyReport.col.used': { en: 'Used', 'zh-CN': '已用', 'zh-Hant': '已用' },
        'loyaltyReport.col.usedValue': { en: 'Value used', 'zh-CN': '已用金额', 'zh-Hant': '已用金額' },
        'loyaltyReport.col.useRate': { en: 'Use rate', 'zh-CN': '使用率', 'zh-Hant': '使用率' },
        'loyaltyReport.col.stillLive': { en: 'Still unused', 'zh-CN': '尚未使用', 'zh-Hant': '尚未使用' },
        'loyaltyReport.col.expired': { en: 'Expired', 'zh-CN': '已过期', 'zh-Hant': '已過期' },
        'loyaltyReport.col.voided': { en: 'Cancelled', 'zh-CN': '已取消', 'zh-Hant': '已取消' },
        'loyaltyReport.col.referred': { en: 'Friends referred', 'zh-CN': '介绍朋友', 'zh-Hant': '介紹朋友' },
        'loyaltyReport.col.rewarded': { en: 'Rewarded', 'zh-CN': '已奖赏', 'zh-Hant': '已獎賞' },
        'loyaltyReport.col.waiting': { en: 'Waiting', 'zh-CN': '等待中', 'zh-Hant': '等待中' },
        'loyaltyReport.col.friendSpend': { en: 'Friends\u2019 spend so far', 'zh-CN': '朋友至今消费', 'zh-Hant': '朋友至今消費' },
        'loyaltyReport.col.bonusCoupons': { en: 'Bonus coupons', 'zh-CN': '奖赏优惠券', 'zh-Hant': '獎賞優惠券' },
        'loyaltyReport.col.bonusPoints': { en: 'Bonus points (HK$)', 'zh-CN': '奖赏积分（港元）', 'zh-Hant': '獎賞積分（港元）' },
        'loyaltyReport.col.return': { en: 'Spend per HK$1 bonus', 'zh-CN': '每 HK$1 奖赏带来的消费', 'zh-Hant': '每 HK$1 獎賞帶來的消費' },
        'loyaltyReport.col.date': { en: 'Bill date', 'zh-CN': '账单日期', 'zh-Hant': '賬單日期' },
        'loyaltyReport.col.patient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'loyaltyReport.col.before': { en: 'Before coupons', 'zh-CN': '用券前', 'zh-Hant': '用券前' },
        'loyaltyReport.col.couponUsed': { en: 'Coupons', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'loyaltyReport.col.pointsUsed': { en: 'Points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'loyaltyReport.col.paidIncome': { en: 'Paid (income)', 'zh-CN': '已付（收入）', 'zh-Hant': '已付（收入）' },
        'loyaltyReport.col.balance': { en: 'Balance', 'zh-CN': '余额', 'zh-Hant': '餘額' },
        'report.headline.received': { en: 'Money received', 'zh-CN': '已收金额', 'zh-Hant': '已收金額' },
        'report.headline.fees': { en: 'Treatment fees arranged', 'zh-CN': '本期安排的治疗收费', 'zh-Hant': '本期安排的治療收費' },
        'report.headline.lastMonth': { en: 'Last month', 'zh-CN': '上月', 'zh-Hant': '上月' },
        'report.headline.previous': { en: 'Previous period', 'zh-CN': '上一时段', 'zh-Hant': '上一時段' },
        'report.headline.doctors': { en: 'Doctors', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'report.headline.agree': { en: 'Same {A} as clinic income for this doctor.', 'zh-CN': '与该医生的诊所收入相同：{A}。', 'zh-Hant': '與此醫生的診所收入相同：{A}。' },
        'report.headline.agreeAll': { en: 'This is the clinic total for the period.', 'zh-CN': '这是本时段的诊所合计。', 'zh-Hant': '這是本時段的診所合計。' },
        'report.headline.txNote': { en: 'Each treatment shows its share of the money received in this period.', 'zh-CN': '每项治疗显示的是本期内收到金额的分摊。', 'zh-Hant': '每項治療顯示的是本期內收到金額的分攤。' },
        'report.title.auditTrail': { en: 'Audit Trail Report', 'zh-CN': '审查记录报告', 'zh-Hant': '審查記錄報告' },
        'report.hint.auditTrail': {
            en: 'Full audit log and void-bill history. Admin only.',
            'zh-CN': '完整审计记录与作废账单历史。仅限管理员。',
            'zh-Hant': '完整審計記錄與作廢帳單歷史。僅限管理員。'
        },
        'report.hint.auditTrailAdmin': { en: 'Admin access required.', 'zh-CN': '需要管理员权限。', 'zh-Hant': '需要管理員權限。' },
        'report.alert.auditTrailAdminOnly': {
            en: 'Audit Trail Report is admin-only.',
            'zh-CN': '审查记录报告仅限管理员。',
            'zh-Hant': '審查記錄報告僅限管理員。'
        },
        'report.audit.adminOnlyNote': {
            en: 'This report is admin-only. It may contain sensitive audit data such as password changes.',
            'zh-CN': '此报告仅限管理员，可能包含密码变更等敏感审计数据。',
            'zh-Hant': '此報告僅限管理員，可能包含密碼變更等敏感審計資料。'
        },
        'report.audit.filterItem': { en: 'Audit item', 'zh-CN': '审计项目', 'zh-Hant': '審計項目' },
        'report.audit.filterUser': { en: 'User', 'zh-CN': '用户', 'zh-Hant': '使用者' },
        'report.audit.searchPatient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '患者' },
        'report.audit.searchPatientPh': {
            en: 'Chart no, name, phone…',
            'zh-CN': '病历号、姓名、电话…',
            'zh-Hant': '病歷號、姓名、電話…'
        },
        'report.audit.noMatchFilters': {
            en: 'No audit rows match the current filters. Widen the date range or clear the patient search.',
            'zh-CN': '没有符合当前筛选条件的审计记录。请扩大日期范围或清空患者搜索。',
            'zh-Hant': '沒有符合目前篩選條件的審計記錄。請擴大日期範圍或清空患者搜尋。'
        },
        'report.audit.allItems': { en: 'ALL', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'report.audit.allUsers': { en: 'ALL', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'report.audit.allClinics': { en: 'All clinics', 'zh-CN': '全部诊所', 'zh-Hant': '全部診所' },
        'report.audit.summaryCount': {
            en: 'Showing {SHOWN} of {TOTAL} loaded (newest first)',
            'zh-CN': '显示 {SHOWN} / {TOTAL} 笔已加载（最新在前）',
            'zh-Hant': '顯示 {SHOWN} / {TOTAL} 筆已載入（最新在前）'
        },
        'report.audit.truncated': {
            en: 'List capped at 50,000 rows — narrow the date range',
            'zh-CN': '列表上限 50,000 笔 — 请缩小日期范围',
            'zh-Hant': '列表上限 50,000 筆 — 請縮小日期範圍'
        },
        'report.audit.loading': {
            en: 'Loading audit trail…',
            'zh-CN': '正在加载审计记录…',
            'zh-Hant': '正在載入審計記錄…'
        },
        'report.audit.loadingPages': {
            en: 'Loading audit trail… {LOADED} rows (batch {PAGE})',
            'zh-CN': '正在加载审计记录… 已加载 {LOADED} 笔（第 {PAGE} 批）',
            'zh-Hant': '正在載入審計記錄… 已載入 {LOADED} 筆（第 {PAGE} 批）'
        },
        'report.audit.page.summary': {
            en: 'Showing {FROM}–{TO} of {TOTAL} (newest first)',
            'zh-CN': '显示第 {FROM}–{TO} 条，共 {TOTAL} 条（最新在前）',
            'zh-Hant': '顯示第 {FROM}–{TO} 筆，共 {TOTAL} 筆（最新在前）'
        },
        'report.audit.page.counter': { en: 'Page {PAGE}/{PAGES}', 'zh-CN': '第 {PAGE}/{PAGES} 页', 'zh-Hant': '第 {PAGE}/{PAGES} 頁' },
        'report.audit.page.prev': { en: '◀ Prev', 'zh-CN': '◀ 上一页', 'zh-Hant': '◀ 上一頁' },
        'report.audit.page.next': { en: 'Next ▶', 'zh-CN': '下一页 ▶', 'zh-Hant': '下一頁 ▶' },
        'report.audit.page.sizeLabel': { en: 'Per page:', 'zh-CN': '每页：', 'zh-Hant': '每頁：' },
        'report.audit.page.jumpLabel': { en: 'Jump:', 'zh-CN': '跳转：', 'zh-Hant': '跳至：' },
        'report.audit.page.go': { en: 'Go', 'zh-CN': '前往', 'zh-Hant': '前往' },
        'report.audit.page.jumpNeedNumber': { en: 'Enter a page number.', 'zh-CN': '请输入页码。', 'zh-Hant': '請輸入頁碼。' },
        'report.audit.page.jumpRange': {
            en: 'Use a number from 1 to {MAX}.',
            'zh-CN': '请输入 1 到 {MAX} 的页码。',
            'zh-Hant': '請輸入 1 到 {MAX} 的頁碼。'
        },
        'report.audit.detailPlaceholder': {
            en: 'Select a row to view change detail ([FIELD]=value).',
            'zh-CN': '选择一行以查看变更明细（[字段]=值）。',
            'zh-Hant': '選擇一列以查看變更明細（[欄位]=值）。'
        },
        'report.audit.noDetail': { en: '(No field detail recorded)', 'zh-CN': '（无字段明细）', 'zh-Hant': '（無欄位明細）' },
        'report.audit.tableMissing': {
            en: 'Audit trail table not found. Run sql/20260524_audit_trail.sql in Supabase, then refresh. New saves will be logged automatically.',
            'zh-CN': '未找到审计追踪表。请在 Supabase 运行 sql/20260524_audit_trail.sql，然后刷新。之后的新保存将自动记录。',
            'zh-Hant': '未找到審計追蹤表。請在 Supabase 執行 sql/20260524_audit_trail.sql，然後重新整理。之後的新儲存將自動記錄。'
        },
        'report.audit.col.time': { en: 'Time', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'report.audit.col.serverDate': { en: 'Server date', 'zh-CN': '服务器日期', 'zh-Hant': '伺服器日期' },
        'report.audit.col.computer': { en: 'Computer', 'zh-CN': '电脑', 'zh-Hant': '電腦' },
        'report.audit.col.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'report.audit.col.user': { en: 'User', 'zh-CN': '用户', 'zh-Hant': '使用者' },
        'report.audit.col.item': { en: 'Audit item', 'zh-CN': '审计项目', 'zh-Hant': '審計項目' },
        'report.audit.subTab.log': { en: 'Full Audit Log', 'zh-CN': '完整审计记录', 'zh-Hant': '完整審計記錄' },
        'report.audit.subTab.voidBills': { en: 'Void Bills Manager', 'zh-CN': '作废账单管理', 'zh-Hant': '作廢帳單管理' },
        'report.hint.voidBills': {
            en: 'Monitor whole-bill void actions by date range and clinic. Search by patient, user, doctor, or clinic. Click a row for void time, location, and bill detail.',
            'zh-CN': '按日期范围与诊所监控整单作废操作。可按患者、用户、医生或诊所搜索。点击行查看作废时间、位置与账单明细。',
            'zh-Hant': '按日期範圍與診所監控整單作廢操作。可按病人、使用者、醫生或診所搜尋。點擊列查看作廢時間、位置與帳單明細。'
        },
        'report.voidBills.dockTitle': { en: 'Void Bills Monitor', 'zh-CN': '作废账单监控', 'zh-Hant': '作廢帳單監控' },
        'report.voidBills.dockHint': {
            en: 'All voided bills load automatically (newest first). Use date range, clinic selector, and search boxes to narrow results.',
            'zh-CN': '所有作废账单自动加载（最新在前）。可用日期范围、诊所选择器与搜索框缩小结果。',
            'zh-Hant': '所有作廢帳單自動載入（最新在前）。可用日期範圍、診所選擇器與搜尋框縮小結果。'
        },
        'report.voidBills.searchPatient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'report.voidBills.searchPatientPh': { en: 'No. or name…', 'zh-CN': '编号或姓名…', 'zh-Hant': '編號或姓名…' },
        'report.voidBills.searchUser': { en: 'User', 'zh-CN': '用户', 'zh-Hant': '使用者' },
        'report.voidBills.searchUserPh': { en: 'Name or ID…', 'zh-CN': '姓名或 ID…', 'zh-Hant': '姓名或 ID…' },
        'report.voidBills.searchDoctor': { en: 'Doctor / clinic Dr', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'report.voidBills.searchDoctorPh': { en: 'Tag or name…', 'zh-CN': '代号或姓名…', 'zh-Hant': '代號或姓名…' },
        'report.voidBills.searchClinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'report.voidBills.searchClinicPh': { en: 'Clinic code…', 'zh-CN': '诊所代号…', 'zh-Hant': '診所代號…' },
        'report.voidBills.summaryCount': {
            en: 'Showing {SHOWN} of {TOTAL} loaded (newest first)',
            'zh-CN': '显示 {SHOWN} / {TOTAL} 笔已加载（最新在前）',
            'zh-Hant': '顯示 {SHOWN} / {TOTAL} 筆已載入（最新在前）'
        },
        'report.voidBills.noMatchFilters': {
            en: 'No voided bills match the current date range, clinic, or search filters. Widen the date range or clear search boxes.',
            'zh-CN': '没有符合当前日期范围、诊所或搜索条件的作废账单。请扩大日期范围或清空搜索框。',
            'zh-Hant': '沒有符合目前日期範圍、診所或搜尋條件的作廢帳單。請擴大日期範圍或清空搜尋框。'
        },
        'report.voidBills.noVoidBills': {
            en: 'No voided bills found on the server yet.',
            'zh-CN': '服务器上尚无作废账单记录。',
            'zh-Hant': '伺服器上尚無作廢帳單記錄。'
        },
        'report.voidBills.detailPlaceholder': {
            en: 'Select a voided bill to view action detail, location, and bill fields.',
            'zh-CN': '选择一笔作废账单以查看操作明细、位置与账单字段。',
            'zh-Hant': '選擇一筆作廢帳單以查看操作明細、位置與帳單欄位。'
        },
        'report.voidBills.detailTitle': { en: 'Voided bill', 'zh-CN': '已作废账单', 'zh-Hant': '已作廢帳單' },
        'report.voidBills.sectionVoidAction': { en: 'Void action', 'zh-CN': '作废操作', 'zh-Hant': '作廢操作' },
        'report.voidBills.sectionPatient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'report.voidBills.sectionDoctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'report.voidBills.sectionBill': { en: 'Bill detail', 'zh-CN': '账单明细', 'zh-Hant': '帳單明細' },
        'report.voidBills.sectionAudit': { en: 'Audit trail excerpt', 'zh-CN': '审计记录摘录', 'zh-Hant': '審計記錄摘錄' },
        'report.voidBills.field.voidDateTime': { en: 'Void date & time', 'zh-CN': '作废日期时间', 'zh-Hant': '作廢日期時間' },
        'report.voidBills.field.location': { en: 'Location / computer', 'zh-CN': '位置 / 电脑', 'zh-Hant': '位置 / 電腦' },
        'report.voidBills.field.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'report.voidBills.field.user': { en: 'User who voided', 'zh-CN': '作废用户', 'zh-Hant': '作廢使用者' },
        'report.voidBills.field.patientNo': { en: 'Patient no.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'report.voidBills.field.patientName': { en: 'Patient name', 'zh-CN': '患者姓名', 'zh-Hant': '病人姓名' },
        'report.voidBills.field.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'report.voidBills.field.doctorTag': { en: 'Doctor tag', 'zh-CN': '医生代号', 'zh-Hant': '醫生代號' },
        'report.voidBills.field.billId': { en: 'Bill ref', 'zh-CN': '账单参考', 'zh-Hant': '帳單參考' },
        'report.voidBills.field.billDate': { en: 'Bill date', 'zh-CN': '账单日期', 'zh-Hant': '帳單日期' },
        'report.voidBills.field.billType': { en: 'Bill type', 'zh-CN': '账单类型', 'zh-Hant': '帳單類型' },
        'report.voidBills.field.total': { en: 'Total', 'zh-CN': '总额', 'zh-Hant': '總額' },
        'report.voidBills.field.paid': { en: 'Paid', 'zh-CN': '已付', 'zh-Hant': '已付' },
        'report.voidBills.field.balance': { en: 'Balance', 'zh-CN': '余额', 'zh-Hant': '餘額' },
        'report.voidBills.field.status': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'report.voidBills.field.notes': { en: 'Notes', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'report.voidBills.locationUnknown': { en: '(Not recorded)', 'zh-CN': '（未记录）', 'zh-Hant': '（未記錄）' },
        'report.voidBills.col.voidTime': { en: 'Void time', 'zh-CN': '作废时间', 'zh-Hant': '作廢時間' },
        'report.voidBills.col.patient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'report.voidBills.col.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'report.voidBills.col.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'report.voidBills.col.user': { en: 'User', 'zh-CN': '用户', 'zh-Hant': '使用者' },
        'report.voidBills.col.location': { en: 'Location', 'zh-CN': '位置', 'zh-Hant': '位置' },
        'report.voidBills.col.bill': { en: 'Bill', 'zh-CN': '账单', 'zh-Hant': '帳單' },
        'report.voidBills.page.summary': {
            en: 'Showing {FROM}–{TO} of {TOTAL} (newest first)',
            'zh-CN': '显示第 {FROM}–{TO} 条，共 {TOTAL} 条（最新在前）',
            'zh-Hant': '顯示第 {FROM}–{TO} 筆，共 {TOTAL} 筆（最新在前）'
        },
        'report.voidBills.page.counter': { en: 'Page {PAGE}/{PAGES}', 'zh-CN': '第 {PAGE}/{PAGES} 页', 'zh-Hant': '第 {PAGE}/{PAGES} 頁' },
        'report.voidBills.page.prev': { en: '◀ Prev', 'zh-CN': '◀ 上一页', 'zh-Hant': '◀ 上一頁' },
        'report.voidBills.page.next': { en: 'Next ▶', 'zh-CN': '下一页 ▶', 'zh-Hant': '下一頁 ▶' },
        'report.voidBills.page.sizeLabel': { en: 'Per page:', 'zh-CN': '每页：', 'zh-Hant': '每頁：' },
        'report.voidBills.page.jumpLabel': { en: 'Jump:', 'zh-CN': '跳转：', 'zh-Hant': '跳至：' },
        'report.voidBills.page.go': { en: 'Go', 'zh-CN': '前往', 'zh-Hant': '前往' },
        'report.voidBills.page.jumpNeedNumber': { en: 'Enter a page number.', 'zh-CN': '请输入页码。', 'zh-Hant': '請輸入頁碼。' },
        'report.voidBills.page.jumpRange': {
            en: 'Use a number from 1 to {MAX}.',
            'zh-CN': '请输入 1 到 {MAX} 的页码。',
            'zh-Hant': '請輸入 1 到 {MAX} 的頁碼。'
        },
        'report.chart.disabledAuditTrail': {
            en: 'Chart disabled for audit trail.',
            'zh-CN': '审计追踪不使用图表。',
            'zh-Hant': '審計追蹤不使用圖表。'
        },
        'report.printTable': { en: '🖨️ Print Table', 'zh-CN': '🖨️ 打印表格', 'zh-Hant': '🖨️ 列印表格' },
        'report.printChart': { en: '🖨️ Print Chart', 'zh-CN': '🖨️ 打印图表', 'zh-Hant': '🖨️ 列印圖表' },
        'report.exportCsv': { en: '⬇ Output Excel', 'zh-CN': '⬇ 导出 Excel', 'zh-Hant': '⬇ 匯出 Excel' },
        'report.refresh': { en: '🔄 Refresh', 'zh-CN': '🔄 刷新', 'zh-Hant': '🔄 重新整理' },
        'report.magnify': { en: '🔎 Magnify', 'zh-CN': '🔎 放大', 'zh-Hant': '🔎 放大' },
        'report.chartType.bar': { en: 'Bar', 'zh-CN': '柱状', 'zh-Hant': '柱狀' },
        'report.chartType.line': { en: 'Trend line', 'zh-CN': '趋势线', 'zh-Hant': '趨勢線' },
        'report.chartType.pie': { en: 'Pie', 'zh-CN': '饼图', 'zh-Hant': '餅圖' },

        'appt.queueTab': { en: '🏥 Current Queue', 'zh-CN': '🏥 当前队列', 'zh-Hant': '🏥 目前候診' },
        'appt.sharedMemo.label': { en: 'Daily memo', 'zh-CN': '当日备忘', 'zh-Hant': '當日備忘' },
        'appt.sharedMemo.placeholder': {
            en: 'Notes for this clinic and date (shared across queue, today, planner, calendar)…',
            'zh-CN': '本诊所当日备忘（候诊、今日预约、预约与日历共用）…',
            'zh-Hant': '本診所當日備忘（候診、今日預約、預約與日曆共用）…'
        },
        'appt.todayTab': { en: '📋 Today\'s Appointments', 'zh-CN': '📋 今日预约', 'zh-Hant': '📋 今日預約' },
        'appt.plusApptTab': { en: '➕ Appointment', 'zh-CN': '➕ 预约', 'zh-Hant': '➕ 預約' },
        'appt.plusAppt.searchPatient': { en: 'Search patient', 'zh-CN': '搜索患者', 'zh-Hant': '搜尋病人' },
        'appt.plusAppt.searchPatientPh': {
            en: 'Name, patient no., phone…',
            'zh-CN': '姓名、患者编号、电话…',
            'zh-Hant': '姓名、病人編號、電話…'
        },
        'appt.plusAppt.addBtn': { en: '+ Appointment', 'zh-CN': '+ 预约', 'zh-Hant': '+ 預約' },
        'appt.plusAppt.addBtnHint': {
            en: 'Select clinic, Dr and time slot first.',
            'zh-CN': '请先选择诊所、医生和时段。',
            'zh-Hant': '請先選擇診所、醫生和時段。'
        },
        'appt.plusAppt.hint': {
            en: 'Choose clinic and doctor. Select ALL to see two doctor columns at a time (scroll sideways). Pick a date, a time row, then + Appointment.',
            'zh-CN': '选择诊所和医生。选「全部」可并排查看两位医生时间线（左右滑动）。选日期、时间行后点「+ 预约」。',
            'zh-Hant': '選擇診所和醫生。選「全部」可並排查看兩位醫生時間線（左右滑動）。選日期、時間列後按「+ 預約」。'
        },
        'appt.plusAppt.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'appt.plusAppt.doctorTitle': {
            en: 'Timeline for this doctor',
            'zh-CN': '该医生的时间线',
            'zh-Hant': '該醫生的時間線'
        },
        'appt.plusAppt.timelineFor': { en: 'Timeline', 'zh-CN': '时间线', 'zh-Hant': '時間線' },
        'appt.plusAppt.pickDoctor': {
            en: 'Select a doctor to view their timeline',
            'zh-CN': '请选择医生以查看时间线',
            'zh-Hant': '請選擇醫生以查看時間線'
        },
        'appt.plusAppt.pickDoctorFirst': {
            en: 'Please select a doctor first.',
            'zh-CN': '请先选择医生。',
            'zh-Hant': '請先選擇醫生。'
        },
        'appt.plusAppt.allTimelines': {
            en: 'All doctors',
            'zh-CN': '全部医生',
            'zh-Hant': '全部醫生'
        },
        'appt.plusAppt.allScrollHint': {
            en: '{N} timelines — scroll sideways (2 visible)',
            'zh-CN': '共{N}位医生 — 左右滑动（每次显示两列）',
            'zh-Hant': '共{N}位醫生 — 左右滑動（每次顯示兩列）'
        },
        'appt.plusAppt.th.patNo': { en: 'Patient No.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'appt.plusAppt.th.name': { en: 'Patient name', 'zh-CN': '患者姓名', 'zh-Hant': '病人姓名' },
        'appt.plusAppt.th.treatment': { en: 'Treatment', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'appt.plusAppt.clearMode': { en: 'Clear mode', 'zh-CN': '简洁模式', 'zh-Hant': '簡潔模式' },
        'appt.plusAppt.clearModeTitle': {
            en: 'Compact rows — text only, no badges or action buttons',
            'zh-CN': '紧凑行 — 仅显示基本文字，隐藏徽章与操作按钮',
            'zh-Hant': '緊湊列 — 僅顯示基本文字，隱藏徽章與操作按鈕'
        },
        'appt.plusAppt.clearModeSetting': {
            en: 'Clear mode (compact text rows)',
            'zh-CN': '简洁模式（紧凑文字行）',
            'zh-Hant': '簡潔模式（緊湊文字列）'
        },
        'appt.plusAppt.sidebarHideTitle': {
            en: 'Hide sidebar — more room for schedule columns',
            'zh-CN': '隐藏侧栏 — 为排程列腾出更多空间',
            'zh-Hant': '隱藏側欄 — 為排程欄騰出更多空間'
        },
        'appt.plusAppt.sidebarShowTitle': {
            en: 'Show sidebar — calendar and settings',
            'zh-CN': '显示侧栏 — 日历与设置',
            'zh-Hant': '顯示側欄 — 日曆與設定'
        },
        'appt.ar.sidebarHideTitle': {
            en: 'Hide sidebar — more room for records table',
            'zh-CN': '隐藏侧栏 — 为记录表腾出更多空间',
            'zh-Hant': '隱藏側欄 — 為紀錄表騰出更多空間'
        },
        'appt.ar.sidebarShowTitle': {
            en: 'Show sidebar — mini calendar',
            'zh-CN': '显示侧栏 — 迷你日历',
            'zh-Hant': '顯示側欄 — 迷你日曆'
        },
        'appt.plusAppt.remarksDblClickHint': {
            en: 'Double-click to edit remarks',
            'zh-CN': '双击编辑备注',
            'zh-Hant': '雙擊編輯備註'
        },
        'appt.plusAppt.remarksLineUp': {
            en: 'Previous remarks line',
            'zh-CN': '上一条备注',
            'zh-Hant': '上一條備註'
        },
        'appt.plusAppt.remarksLineDown': {
            en: 'Next remarks line',
            'zh-CN': '下一条备注',
            'zh-Hant': '下一條備註'
        },
        'appt.plusAppt.treatmentDblClickHint': {
            en: 'Double-click to edit treatment',
            'zh-CN': '双击编辑治疗项目',
            'zh-Hant': '雙擊編輯治療項目'
        },
        'appt.plusAppt.shortcuts': { en: 'Shortcuts', 'zh-CN': '快捷', 'zh-Hant': '快捷' },
        'appt.plusAppt.scEditPatient': { en: 'Edit patient', 'zh-CN': '编辑患者', 'zh-Hant': '編輯病人' },
        'appt.plusAppt.scNotes': { en: 'Notes', 'zh-CN': '病历', 'zh-Hant': '病歷' },
        'appt.plusAppt.scDrugs': { en: 'Drugs / Rx', 'zh-CN': '药物/处方', 'zh-Hant': '藥物/處方' },
        'appt.plusAppt.scBill': { en: 'Bill', 'zh-CN': '账单', 'zh-Hant': '帳單' },
        'appt.plusAppt.scHistory': { en: 'Appt history', 'zh-CN': '预约记录', 'zh-Hant': '預約紀錄' },
        'appt.plusAppt.scRemarks': { en: 'Edit remarks', 'zh-CN': '编辑备注', 'zh-Hant': '編輯備註' },
        'appt.plusAppt.scEditAppt': { en: 'Edit appointment', 'zh-CN': '编辑预约', 'zh-Hant': '編輯預約' },
        'appt.plusAppt.moreAtSlot': { en: '+{N} at this time', 'zh-CN': '此时段共{N}个', 'zh-Hant': '此時段共{N}個' },
        'appt.patientCount.label': { en: 'Patients', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'appt.patientCount.am': { en: 'AM', 'zh-CN': '上午', 'zh-Hant': '上午' },
        'appt.patientCount.pm': { en: 'PM', 'zh-CN': '下午', 'zh-Hant': '下午' },
        'appt.patientCount.total': { en: 'Total', 'zh-CN': '合计', 'zh-Hant': '合計' },
        'appt.patientCount.title': {
            en: 'Patient count · AM {AM} · PM {PM} · Total {TOTAL}',
            'zh-CN': '患者人数 · 上午 {AM} · 下午 {PM} · 合计 {TOTAL}',
            'zh-Hant': '病人人數 · 上午 {AM} · 下午 {PM} · 合計 {TOTAL}'
        },
        'appt.unpaidBadge': { en: 'Unpaid {AMT}', 'zh-CN': '欠款 {AMT}', 'zh-Hant': '欠款 {AMT}' },
        'appt.plusAppt.noSlots': { en: 'No time slots configured.', 'zh-CN': '未配置时段。', 'zh-Hant': '未設定時段。' },
        'appt.plusAppt.taskLab': { en: 'Lab', 'zh-CN': '工场', 'zh-Hant': '工場' },
        'appt.plusAppt.taskLabPending': { en: 'Not back', 'zh-CN': '未回件', 'zh-Hant': '未回件' },
        'appt.plusAppt.taskLabBack': { en: 'Back', 'zh-CN': '已回件', 'zh-Hant': '已回件' },
        'appt.plusAppt.taskLabNA': { en: 'N/A', 'zh-CN': '不适用', 'zh-Hant': '不適用' },
        'appt.plusAppt.taskRecall': { en: 'Recall', 'zh-CN': '回访', 'zh-Hant': '回訪' },
        'appt.plusAppt.taskRecallNone': { en: 'Not set', 'zh-CN': '未标记', 'zh-Hant': '未標記' },
        'appt.plusAppt.taskRecallSuccess': { en: 'Reached', 'zh-CN': '联系成功', 'zh-Hant': '聯絡成功' },
        'appt.plusAppt.taskRecallCant': { en: 'No contact', 'zh-CN': '联系不上', 'zh-Hant': '聯絡不上' },
        'appt.plusAppt.taskRecallWhatsapp': { en: 'WhatsApp', 'zh-CN': 'WhatsApp', 'zh-Hant': 'WhatsApp' },
        'appt.plusAppt.taskRecallVoice': { en: 'Voice msg', 'zh-CN': '语音留言', 'zh-Hant': '語音留言' },
        'appt.plusAppt.taskRecallCancel': { en: 'Cancel appt', 'zh-CN': '取消预约', 'zh-Hant': '取消預約' },
        'appt.plusAppt.confirmCancelAppt': {
            en: 'Cancel this appointment? The row will be marked as cancelled.',
            'zh-CN': '确定取消此预约？该预约将标记为已取消。',
            'zh-Hant': '確定取消此預約？該預約將標記為已取消。'
        },
        'appt.plusAppt.transferArmed': { en: 'Transfer mode armed', 'zh-CN': '已启动转移模式', 'zh-Hant': '已啟動轉移模式' },
        'appt.plusAppt.transferLogTitle': {
            en: 'Transfer history',
            'zh-CN': '转期记录',
            'zh-Hant': '轉期記錄'
        },
        'appt.plusAppt.transferLogTimeRange': {
            en: 'Time · {FROM} → {TO}',
            'zh-CN': '时段 · {FROM} → {TO}',
            'zh-Hant': '時段 · {FROM} → {TO}'
        },
        'appt.plusAppt.transferLogClose': {
            en: 'Close log',
            'zh-CN': '关闭记录',
            'zh-Hant': '關閉記錄'
        },
        'appt.plusAppt.transferCutPending': {
            en: 'Patient ready to move — pick a date, then drop or click a +Appointment slot',
            'zh-CN': '患者已就绪 — 选择日期后，拖放或点击 +预约 时段完成转期',
            'zh-Hant': '病人已就緒 — 選擇日期後，拖放或點擊 +預約 時段完成轉期'
        },
        'appt.plusAppt.transferCancelled': {
            en: 'Transfer cancelled — appointment restored',
            'zh-CN': '已取消转移 — 预约已恢复',
            'zh-Hant': '已取消轉移 — 預約已恢復'
        },
        'appt.plusAppt.transferDragHint': { en: 'Drag this card to target time slot', 'zh-CN': '将此卡拖到目标时段', 'zh-Hant': '將此卡拖到目標時段' },
        'appt.plusAppt.transferFromTo': { en: 'From {FROM} to {TO}', 'zh-CN': '由 {FROM} 转到 {TO}', 'zh-Hant': '由 {FROM} 轉到 {TO}' },
        'appt.plusAppt.transferDoneToast': { en: '{NAME} transferred to {DATE} {TIME}', 'zh-CN': '{NAME} 已转到 {DATE} {TIME}', 'zh-Hant': '{NAME} 已轉到 {DATE} {TIME}' },
        'appt.plusAppt.transferBulkConfirm': {
            en: 'Move all {N} appointments from {FROM} to {TO}?',
            'zh-CN': '将 {FROM} 的全部 {N} 个预约移到 {TO}？',
            'zh-Hant': '將 {FROM} 的全部 {N} 個預約移到 {TO}？'
        },
        'appt.plusAppt.transferMiniHint': {
            en: 'Tip: Drag appointment to active patient card, pick a new date, then drop or click a time slot to transfer.',
            'zh-CN': '提示：将预约拖到左侧活跃患者卡，选择新日期，再拖放或点击时段完成转期。',
            'zh-Hant': '提示：將預約拖到左側活躍病人卡，選擇新日期，再拖放或點擊時段完成轉期。'
        },
        'appt.plusAppt.transferSnapSlot': {
            en: 'Drop · {TIME}',
            'zh-CN': '放置 · {TIME}',
            'zh-Hant': '放置 · {TIME}'
        },
        'appt.calendarTab': { en: '📅 Calendar', 'zh-CN': '📅 日历', 'zh-Hant': '📅 日曆' },
        'appt.recordsTab': { en: '📁 Appointment Records', 'zh-CN': '📁 预约记录', 'zh-Hant': '📁 預約紀錄' },
        'appt.recallTab': { en: '📞 Recall Patient', 'zh-CN': '📞 召回患者', 'zh-Hant': '📞 召回病人' },
        'appt.rsvpTab': { en: '✅ Two-way RSVP', 'zh-CN': '✅ 双向确认', 'zh-Hant': '✅ 雙向確認' },
        'appt.broadcastTab': { en: '📣 Broadcast', 'zh-CN': '📣 群发消息', 'zh-Hant': '📣 群發訊息' },
        'appt.webbookTab': { en: '🌐 Web Bookings', 'zh-CN': '🌐 网上预约', 'zh-Hant': '🌐 網上預約' },

        'rsvp.title': {
            en: 'Two-way RSVP recall',
            'zh-CN': '双向预约确认（WhatsApp）',
            'zh-Hant': '雙向預約確認（WhatsApp）'
        },
        'rsvp.subtitle': {
            en: 'Send the WhatsApp Confirm / Cancel template for a day of appointments. Replies update each appointment’s RSVP status. Existing Recall Patient tab is unchanged.',
            'zh-CN': '按日发送带「确认 / 取消」按钮的 WhatsApp 模板；患者回复会写回该预约的 RSVP 状态。原「召回患者」功能不受影响。',
            'zh-Hant': '按日傳送帶「確認 / 取消」按鈕的 WhatsApp 範本；病人回覆會寫回該預約的 RSVP 狀態。原「召回病人」功能不受影響。'
        },
        'rsvp.contentSidLabel': { en: 'Content SID', 'zh-CN': '内容模板 SID', 'zh-Hant': '內容範本 SID' },
        'rsvp.dateLabel': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'rsvp.refresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'rsvp.pickDate': { en: 'Select a date', 'zh-CN': '请选择日期', 'zh-Hant': '請選擇日期' },
        'rsvp.dateHdr': { en: 'Appointments on', 'zh-CN': '预约日期', 'zh-Hant': '預約日期' },
        'rsvp.count': { en: '{N} appointment(s)', 'zh-CN': '{N} 个预约', 'zh-Hant': '{N} 個預約' },
        'rsvp.countZero': { en: 'No appointments', 'zh-CN': '无预约', 'zh-Hant': '無預約' },
        'rsvp.selected': { en: '{N} selected', 'zh-CN': '已选 {N}', 'zh-Hant': '已選 {N}' },
        'rsvp.selectAll': { en: 'Select all', 'zh-CN': '全选', 'zh-Hant': '全選' },
        'rsvp.clear': { en: 'Clear', 'zh-CN': '清除', 'zh-Hant': '清除' },
        'rsvp.th.pick': { en: 'Pick', 'zh-CN': '选', 'zh-Hant': '選' },
        'rsvp.th.patNo': { en: 'No.', 'zh-CN': '编号', 'zh-Hant': '編號' },
        'rsvp.th.name': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'rsvp.th.phone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'rsvp.th.time': { en: 'Time', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'rsvp.th.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'rsvp.th.reply': { en: 'Reply status', 'zh-CN': '回复状态', 'zh-Hant': '回覆狀態' },
        'rsvp.th.actions': { en: 'Staff override', 'zh-CN': '人工标记', 'zh-Hant': '人手標記' },
        'rsvp.fromLabel': {
            en: 'Send from (Twilio WhatsApp)',
            'zh-CN': '发送号码（Twilio WhatsApp）',
            'zh-Hant': '傳送號碼（Twilio WhatsApp）'
        },
        'rsvp.fromDefault': {
            en: 'Default (Edge secret)',
            'zh-CN': '默认（Edge 密钥）',
            'zh-Hant': '預設（Edge 密鑰）'
        },
        'rsvp.sendBtn': {
            en: 'Send RSVP WhatsApp',
            'zh-CN': '发送 RSVP WhatsApp',
            'zh-Hant': '傳送 RSVP WhatsApp'
        },
        'rsvp.hint': {
            en: 'Patient must tap Confirm/Cancel then press Send (green arrow) if WhatsApp only fills the text box. Twilio must POST inbound to twilio-whatsapp-inbound (see TWILIO_WHATSAPP_RSVP_SETUP.md). Check Supabase table wa_rsvp_inbound_log after a reply — empty means webhook not wired. Staff override works anytime.',
            'zh-CN': '若 WhatsApp 仅把按钮文字填入输入框，患者还需点绿色发送键。Twilio 须将入站消息 POST 到 twilio-whatsapp-inbound（见 TWILIO_WHATSAPP_RSVP_SETUP.md）。回复后查看 Supabase 表 wa_rsvp_inbound_log — 无新行表示 Webhook 未接通。可随时用「人工标记」。',
            'zh-Hant': '若 WhatsApp 僅把按鈕文字填入輸入框，病人還需點綠色傳送鍵。Twilio 須將入站訊息 POST 到 twilio-whatsapp-inbound（見 TWILIO_WHATSAPP_RSVP_SETUP.md）。回覆後查看 Supabase 表 wa_rsvp_inbound_log — 無新列表示 Webhook 未接通。可隨時用「人手標記」。'
        },
        'rsvp.status.confirmed': { en: 'Coming', 'zh-CN': '会到', 'zh-Hant': '會到' },
        'rsvp.status.declined': { en: 'Not coming', 'zh-CN': '不到', 'zh-Hant': '唔到' },
        'rsvp.status.pending': { en: 'Awaiting reply', 'zh-CN': '等回复', 'zh-Hant': '等回覆' },
        'rsvp.status.failed': { en: 'Send failed', 'zh-CN': '发送失败', 'zh-Hant': '傳送失敗' },
        'rsvp.status.expired': { en: 'Expired', 'zh-CN': '已过期', 'zh-Hant': '已過期' },
        'rsvp.status.none': { en: 'Not sent', 'zh-CN': '未发送', 'zh-Hant': '未傳送' },
        'rsvp.filter.all': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'rsvp.filter.coming': { en: 'Coming', 'zh-CN': '会到', 'zh-Hant': '會到' },
        'rsvp.filter.notComing': { en: 'Not coming', 'zh-CN': '不到', 'zh-Hant': '唔到' },
        'rsvp.filter.awaiting': { en: 'Awaiting', 'zh-CN': '等回复', 'zh-Hant': '等回覆' },
        'rsvp.filter.notSent': { en: 'Not sent', 'zh-CN': '未发送', 'zh-Hant': '未傳送' },
        'rsvp.th.age': { en: 'Age', 'zh-CN': '年龄', 'zh-Hant': '年齡' },
        'rsvp.age.title': {
            en: 'Age / sex',
            'zh-CN': '年龄 / 性别',
            'zh-Hant': '年齡 / 性別'
        },
        'rsvp.age.hint': {
            en: 'Filter the RSVP list by age group or sex.',
            'zh-CN': '按年龄段或性别筛选 RSVP 名单。',
            'zh-Hant': '按年齡段或性別篩選 RSVP 名單。'
        },
        'rsvp.age.smartLabel': { en: 'Ask', 'zh-CN': '提问', 'zh-Hant': '提問' },
        'rsvp.age.smartPh': {
            en: 'e.g. male awaiting · not sent · has phone · hide under 12 · dr lam',
            'zh-CN': '例如：只要男 等回复 · 未发送 · 有电话 · 隐藏未满12 · dr lam',
            'zh-Hant': '例如：只要男 等回覆 · 未傳送 · 有電話 · 隱藏未滿12 · dr lam'
        },
        'rsvp.age.smartApply': { en: 'Ask', 'zh-CN': '提问', 'zh-Hant': '提問' },
        'rsvp.smart.none': {
            en: 'No filters (showing all)',
            'zh-CN': '无筛选（显示全部）',
            'zh-Hant': '無篩選（顯示全部）'
        },
        'rsvp.smart.reply': {
            en: 'Got it — applied: {MODE}',
            'zh-CN': '已套用：{MODE}',
            'zh-Hant': '已套用：{MODE}'
        },
        'rsvp.smart.showing': { en: '{N} shown', 'zh-CN': '显示 {N} 人', 'zh-Hant': '顯示 {N} 人' },
        'rsvp.smart.ask': {
            en: 'Try: “male only”, “awaiting”, “not sent”, “has phone”, “hide under 12”, “dr lam”, or “clear filters”.',
            'zh-CN': '可试：“只要男”、“等回复”、“未发送”、“有电话”、“隐藏未满12”、“dr lam”、或“清除筛选”。',
            'zh-Hant': '可試：「只要男」、「等回覆」、「未傳送」、「有電話」、「隱藏未滿12」、「dr lam」、或「清除篩選」。'
        },
        'rsvp.smart.chip.clear': { en: 'Clear filters', 'zh-CN': '清除筛选', 'zh-Hant': '清除篩選' },
        'rsvp.smart.chip.male': { en: 'Male only', 'zh-CN': '仅男性', 'zh-Hant': '僅男性' },
        'rsvp.smart.chip.female': { en: 'Female only', 'zh-CN': '仅女性', 'zh-Hant': '僅女性' },
        'rsvp.smart.chip.hideChild': { en: 'Hide under 12', 'zh-CN': '隐藏未满12', 'zh-Hant': '隱藏未滿12' },
        'rsvp.smart.chip.hideSenior': { en: 'Hide over 65', 'zh-CN': '隐藏超过65', 'zh-Hant': '隱藏超過65' },
        'rsvp.smart.chip.awaiting': { en: 'Awaiting', 'zh-CN': '等回复', 'zh-Hant': '等回覆' },
        'rsvp.smart.chip.notSent': { en: 'Not sent', 'zh-CN': '未发送', 'zh-Hant': '未傳送' },
        'rsvp.smart.chip.coming': { en: 'Coming', 'zh-CN': '会到', 'zh-Hant': '會到' },
        'rsvp.smart.chip.hasPhone': { en: 'Has phone', 'zh-CN': '有电话', 'zh-Hant': '有電話' },
        'rsvp.smart.chip.noPhone': { en: 'No phone', 'zh-CN': '无电话', 'zh-Hant': '無電話' },
        'rsvp.doctor.label': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'rsvp.doctor.hint': {
            en: 'Multiple doctors today — filter the RSVP list by doctor.',
            'zh-CN': '今日有多位医生 — 可按医生筛选 RSVP 列表。',
            'zh-Hant': '今日有多位醫生 — 可按醫生篩選 RSVP 列表。'
        },
        'rsvp.doctor.all': { en: 'All doctors', 'zh-CN': '全部医生', 'zh-Hant': '全部醫生' },
        'rsvp.doctor.only': { en: 'Doctor: {N}', 'zh-CN': '医生: {N}', 'zh-Hant': '醫生: {N}' },
        'rsvp.phone.has': { en: 'Has phone', 'zh-CN': '有电话', 'zh-Hant': '有電話' },
        'rsvp.phone.none': { en: 'No phone', 'zh-CN': '无电话', 'zh-Hant': '無電話' },
        'rsvp.sex.all': { en: 'All sexes', 'zh-CN': '全部性别', 'zh-Hant': '全部性別' },
        'rsvp.sex.maleOnly': { en: 'Male only', 'zh-CN': '仅男性', 'zh-Hant': '僅男性' },
        'rsvp.sex.femaleOnly': { en: 'Female only', 'zh-CN': '仅女性', 'zh-Hant': '僅女性' },
        'rsvp.sex.meta': {
            en: 'M: {M} · F: {F} · sex ?: {X}',
            'zh-CN': '男: {M} · 女: {F} · 性别?: {X}',
            'zh-Hant': '男: {M} · 女: {F} · 性別?: {X}'
        },
        'rsvp.age.all': { en: 'All ages', 'zh-CN': '全部年龄', 'zh-Hant': '全部年齡' },
        'rsvp.age.excludeBoth': { en: 'Hide <12 & 65+', 'zh-CN': '隐藏 <12 与 65+', 'zh-Hant': '隱藏 <12 與 65+' },
        'rsvp.age.excludeChild': { en: 'Hide under 12', 'zh-CN': '隐藏未满 12', 'zh-Hant': '隱藏未滿 12' },
        'rsvp.age.excludeSenior': { en: 'Hide over 65', 'zh-CN': '隐藏超过 65', 'zh-Hant': '隱藏超過 65' },
        'rsvp.age.onlyAdult': { en: 'Ages 12–65 only', 'zh-CN': '仅 12–65 岁', 'zh-Hant': '僅 12–65 歲' },
        'rsvp.age.onlyChild': { en: 'Under 12 only', 'zh-CN': '仅未满 12', 'zh-Hant': '僅未滿 12' },
        'rsvp.age.onlySenior': { en: 'Over 65 only', 'zh-CN': '仅超过 65', 'zh-Hant': '僅超過 65' },
        'rsvp.age.meta': {
            en: 'Showing {V} of {T} · under 12: {C} · over 65: {S} · no DOB: {U}',
            'zh-CN': '显示 {V}/{T} · 未满12: {C} · 超过65: {S} · 无生日: {U}',
            'zh-Hant': '顯示 {V}/{T} · 未滿12: {C} · 超過65: {S} · 無生日: {U}'
        },
        'rsvp.age.hiddenN': {
            en: 'filtered out: {H}',
            'zh-CN': '已筛除: {H}',
            'zh-Hant': '已篩除: {H}'
        },
        'rsvp.age.noDob': { en: 'No date of birth', 'zh-CN': '无出生日期', 'zh-Hant': '無出生日期' },
        'rsvp.age.ofTotal': { en: 'of {T}', 'zh-CN': '/ 共 {T}', 'zh-Hant': '/ 共 {T}' },
        'rsvp.age.aiLoading': {
            en: 'Loading Transformers.js model (first time may take a minute)…',
            'zh-CN': '正在加载 Transformers.js 模型（首次可能需一分钟）…',
            'zh-Hant': '正在載入 Transformers.js 模型（首次可能需一分鐘）…'
        },
        'rsvp.age.aiNeedPhrase': { en: 'Enter a phrase first.', 'zh-CN': '请先输入筛选语句。', 'zh-Hant': '請先輸入篩選語句。' },
        'rsvp.age.aiRuleOk': { en: 'Matched: {MODE}', 'zh-CN': '已匹配: {MODE}', 'zh-Hant': '已匹配: {MODE}' },
        'rsvp.age.aiFuzzyOk': { en: 'Matched (smart): {MODE}', 'zh-CN': '智能匹配: {MODE}', 'zh-Hant': '智能匹配: {MODE}' },
        'rsvp.age.aiHint': {
            en: 'Press Ask / Enter to interpret…',
            'zh-CN': '按「提问」或 Enter 理解…',
            'zh-Hant': '按「提問」或 Enter 理解…'
        },
        'rsvp.age.aiRunning': {
            en: 'Interpreting with Transformers.js…',
            'zh-CN': '正在用 Transformers.js 理解…',
            'zh-Hant': '正在用 Transformers.js 理解…'
        },
        'rsvp.age.aiOk': { en: 'AI matched: {MODE} ({PCT}%)', 'zh-CN': 'AI 匹配: {MODE}（{PCT}%）', 'zh-Hant': 'AI 匹配: {MODE}（{PCT}%）' },
        'rsvp.age.aiFail': {
            en: 'Could not match. Try: “hide under 12”, “hide over 65”, or “exclude kids and elderly”.',
            'zh-CN': '无法识别。可试：“隐藏未满12”、“隐藏超过65”、或“排除小孩和老人”。',
            'zh-Hant': '無法識別。可試：「隱藏未滿12」、「隱藏超過65」、或「排除小孩同老人」。'
        },
        'rsvp.age.aiErr': {
            en: 'AI model slow/unavailable — try “hide under 12” or “hide over 65”, or use the buttons.',
            'zh-CN': 'AI 模型较慢或不可用 — 可试“隐藏未满12 / 超过65”，或用上方按钮。',
            'zh-Hant': 'AI 模型較慢或不可用 — 可試「隱藏未滿12 / 超過65」，或用上方按鈕。'
        },
        'rsvp.emptyFiltered': {
            en: 'No appointments match the current status / age filters.',
            'zh-CN': '没有符合当前状态 / 年龄筛选的预约。',
            'zh-Hant': '沒有符合目前狀態 / 年齡篩選的預約。'
        },
        'rsvp.summary.coming': { en: 'Coming', 'zh-CN': '会到', 'zh-Hant': '會到' },
        'rsvp.summary.notComing': { en: 'Not coming', 'zh-CN': '不到', 'zh-Hant': '唔到' },
        'rsvp.summary.awaiting': { en: 'Awaiting', 'zh-CN': '等回复', 'zh-Hant': '等回覆' },
        'rsvp.summary.notSent': { en: 'Not sent', 'zh-CN': '未发送', 'zh-Hant': '未傳送' },
        'rsvp.chip.tooltip': {
            en: 'RSVP: {STATUS} · {WHEN} · via {SOURCE}',
            'zh-CN': 'RSVP：{STATUS} · {WHEN} · {SOURCE}',
            'zh-Hant': 'RSVP：{STATUS} · {WHEN} · {SOURCE}'
        },
        'rsvp.source.whatsapp': { en: 'WhatsApp', 'zh-CN': 'WhatsApp', 'zh-Hant': 'WhatsApp' },
        'rsvp.source.staff': { en: 'Staff', 'zh-CN': '人工', 'zh-Hant': '人手' },
        'rsvp.diag.title': { en: 'Inbound webhook diagnostic', 'zh-CN': '入站 Webhook 诊断', 'zh-Hant': '入站 Webhook 診斷' },
        'rsvp.diag.url': { en: 'Twilio POST URL', 'zh-CN': 'Twilio POST 地址', 'zh-Hant': 'Twilio POST 網址' },
        'rsvp.diag.lastHit': { en: 'Last inbound received', 'zh-CN': '上次收到入站', 'zh-Hant': '上次收到入站' },
        'rsvp.diag.never': {
            en: 'Never — Twilio is not reaching Supabase. Set “A message comes in” on your WhatsApp sender AND Messaging Service (if used).',
            'zh-CN': '从未收到 — Twilio 未连到 Supabase。请在 WhatsApp 发送号码及 Messaging Service（如有）设置「A message comes in」。',
            'zh-Hant': '從未收到 — Twilio 未連到 Supabase。請在 WhatsApp 發送號碼及 Messaging Service（如有）設定「A message comes in」。'
        },
        'rsvp.diag.lastOk': { en: 'Last successful RSVP update', 'zh-CN': '上次成功更新 RSVP', 'zh-Hant': '上次成功更新 RSVP' },
        'rsvp.diag.pending': { en: 'Pending replies waiting', 'zh-CN': '等待回复中', 'zh-Hant': '等待回覆中' },
        'rsvp.diag.sendReminder': {
            en: 'If the button only fills WhatsApp text, the patient must tap Send (green arrow). Until then status stays Awaiting.',
            'zh-CN': '若按钮只填入 WhatsApp 文字，患者须点绿色发送键；否则状态会一直显示等回复。',
            'zh-Hant': '若按鈕只填入 WhatsApp 文字，病人須點綠色傳送鍵；否則狀態會一直顯示等回覆。'
        },
        'rsvp.diag.checkTable': { en: 'Debug table', 'zh-CN': '调试表', 'zh-Hant': '除錯表' },
        'rsvp.sentAt': { en: 'Sent', 'zh-CN': '已发', 'zh-Hant': '已傳' },
        'rsvp.repliedAt': { en: 'Reply', 'zh-CN': '回复', 'zh-Hant': '回覆' },
        'rsvp.act.confirm': { en: 'Mark Yes', 'zh-CN': '标为确认', 'zh-Hant': '標為確認' },
        'rsvp.act.decline': { en: 'Mark No', 'zh-CN': '标为取消', 'zh-Hant': '標為取消' },
        'rsvp.loading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'rsvp.empty': {
            en: 'No appointments for this date / clinic.',
            'zh-CN': '此日期 / 诊所得不到预约。',
            'zh-Hant': '此日期 / 診所得不到預約。'
        },
        'rsvp.sending': { en: 'Sending RSVP… ', 'zh-CN': '正在发送 RSVP… ', 'zh-Hant': '正在傳送 RSVP… ' },
        'rsvp.sendDone': {
            en: 'Done: {OK} sent, {FAIL} failed.',
            'zh-CN': '完成：成功 {OK}，失败 {FAIL}。',
            'zh-Hant': '完成：成功 {OK}，失敗 {FAIL}。'
        },
        'rsvp.marked': { en: 'Updated reply status.', 'zh-CN': '已更新回复状态。', 'zh-Hant': '已更新回覆狀態。' },
        'rsvp.alert.needSql': {
            en: 'Run wa_appointment_rsvp.sql in Supabase SQL Editor once.',
            'zh-CN': '请先在 Supabase SQL 编辑器执行 wa_appointment_rsvp.sql。',
            'zh-Hant': '請先在 Supabase SQL 編輯器執行 wa_appointment_rsvp.sql。'
        },
        'rsvp.alert.noAi': {
            en: 'AI Helper / Twilio send is unavailable.',
            'zh-CN': '无法使用 AI 助手 / Twilio 发送。',
            'zh-Hant': '無法使用 AI 助手 / Twilio 傳送。'
        },
        'rsvp.alert.noneSelected': {
            en: 'Select at least one appointment.',
            'zh-CN': '请至少选择一个预约。',
            'zh-Hant': '請至少選擇一個預約。'
        },
        'rsvp.alert.noPhone': {
            en: 'Selected patients have no valid phone.',
            'zh-CN': '所选患者没有有效电话。',
            'zh-Hant': '所選病人沒有有效電話。'
        },
        'rsvp.confirm.skipNoPhone': {
            en: '{N} without phone will be skipped. Continue?',
            'zh-CN': '{N} 位没有电话将被跳过。是否继续？',
            'zh-Hant': '{N} 位沒有電話將被跳過。是否繼續？'
        },

        'mb.title': { en: 'Mass Broadcast', 'zh-CN': '群发消息', 'zh-Hant': '群發訊息' },
        'mb.subtitle': {
            en: 'Contact list → filter → Twilio WhatsApp template or SMS → send log',
            'zh-CN': '联系人列表 → 筛选 → Twilio WhatsApp 模板或短信 → 发送记录',
            'zh-Hant': '聯絡人列表 → 篩選 → Twilio WhatsApp 範本或短訊 → 傳送紀錄'
        },
        'mb.mode.contacts': { en: 'Contacts', 'zh-CN': '联系人', 'zh-Hant': '聯絡人' },
        'mb.mode.campaign': { en: 'Campaign', 'zh-CN': '活动', 'zh-Hant': '活動' },
        'mb.mode.twilio': { en: 'Twilio Setup', 'zh-CN': 'Twilio 设置', 'zh-Hant': 'Twilio 設定' },
        'mb.mode.history': { en: 'History', 'zh-CN': '记录', 'zh-Hant': '紀錄' },
        'mb.openTwilioSetup': { en: 'Twilio Setup', 'zh-CN': 'Twilio 设置', 'zh-Hant': 'Twilio 設定' },
        'mb.backToContacts': { en: 'Back to Contacts', 'zh-CN': '返回联系人', 'zh-Hant': '返回聯絡人' },
        'mb.twilio.setupTitle': { en: 'Twilio Setup', 'zh-CN': 'Twilio 设置', 'zh-Hant': 'Twilio 設定' },
        'mb.twilio.setupIntro': {
            en: 'Configure clinic Twilio sender numbers and WhatsApp content templates here. No contact selection needed — settings apply to Broadcast, Recall, and AI Helper.',
            'zh-CN': '在此配置诊所 Twilio 发件号码与 WhatsApp 内容模板。无需先选联系人 — 设置同时用于群发、召回与 AI 助手。',
            'zh-Hant': '在此設定診所 Twilio 發件號碼與 WhatsApp 內容範本。無需先選聯絡人 — 設定同時用於群發、召回與 AI 助手。'
        },
        'mb.twilio.setupLinkHint': {
            en: 'Add or edit clinic Twilio numbers and WhatsApp content templates in Twilio Setup — no patient selection needed.',
            'zh-CN': '请在「Twilio 设置」中添加或编辑发件号码与 WhatsApp 内容模板 — 无需先选患者。',
            'zh-Hant': '請在「Twilio 設定」中新增或編輯發件號碼與 WhatsApp 內容範本 — 無需先選病人。'
        },
        'mb.setup.fromList': { en: 'Saved numbers', 'zh-CN': '已保存号码', 'zh-Hant': '已儲存號碼' },
        'mb.setup.tplList': { en: 'Saved templates', 'zh-CN': '已保存模板', 'zh-Hant': '已儲存範本' },
        'mb.setup.fromPick': {
            en: 'Select a number to edit…',
            'zh-CN': '选择要编辑的号码…',
            'zh-Hant': '選擇要編輯的號碼…'
        },
        'mb.setup.tplPick': {
            en: 'Select a template to edit…',
            'zh-CN': '选择要编辑的模板…',
            'zh-Hant': '選擇要編輯的範本…'
        },
        'mb.setup.tplEmpty': {
            en: 'No templates yet — add below',
            'zh-CN': '尚无模板 — 请在下方添加',
            'zh-Hant': '尚無範本 — 請在下方新增'
        },
        'mb.setup.tplPreview': {
            en: 'Template preview',
            'zh-CN': '模板预览',
            'zh-Hant': '範本預覽'
        },
        'mb.setup.tplPreviewEmpty': {
            en: 'Select a template to preview its notes and variables.',
            'zh-CN': '请选择模板以预览备注与变量。',
            'zh-Hant': '請選擇範本以預覽備註與變數。'
        },
        'mb.setup.tplPreviewNote': {
            en: 'Preview substitutes sample values into the Preview body (or an auto next-day sample from your variable map). Live WhatsApp text still comes from Twilio Content Template Builder.',
            'zh-CN': '预览会把示例值填入「预览正文」（若留空则按变量映射自动生成翌日提醒样例）。实际 WhatsApp 正文仍以 Twilio Content Template Builder 为准。',
            'zh-Hant': '預覽會把範例值填入「預覽正文」（若留空則按變數對應自動產生翌日提醒樣例）。實際 WhatsApp 正文仍以 Twilio Content Template Builder 為準。'
        },
        'mb.setup.tplPreviewNoNotes': {
            en: '(No preview body yet — paste Twilio template text below, or rely on auto sample from the map.)',
            'zh-CN': '（尚无预览正文 — 请粘贴 Twilio 模板正文，或使用下方映射自动样例。）',
            'zh-Hant': '（尚無預覽正文 — 請貼上 Twilio 範本正文，或使用下方對應自動樣例。）'
        },
        'mb.setup.tplPreviewAuto': {
            en: 'auto sample',
            'zh-CN': '自动样例',
            'zh-Hant': '自動樣例'
        },
        'mb.setup.tplPreviewLabel': { en: 'Label', 'zh-CN': '标签', 'zh-Hant': '標籤' },
        'mb.setup.tplPreviewSid': { en: 'Content SID', 'zh-CN': 'Content SID', 'zh-Hant': 'Content SID' },
        'mb.setup.tplPreviewVars': { en: 'Variables', 'zh-CN': '变量', 'zh-Hant': '變數' },
        'mb.setup.tplPreviewSample': { en: 'Sample', 'zh-CN': '示例', 'zh-Hant': '範例' },
        'mb.seg.heading': { en: 'Lists', 'zh-CN': '分组', 'zh-Hant': '分組' },
        'mb.seg.all': { en: 'All contacts', 'zh-CN': '全部联系人', 'zh-Hant': '全部聯絡人' },
        'mb.seg.scope': { en: 'Clinic / doctor bar', 'zh-CN': '诊所/医生栏', 'zh-Hant': '診所/醫生欄' },
        'mb.seg.hasPhone': { en: 'Has phone', 'zh-CN': '有电话', 'zh-Hant': '有電話' },
        'mb.seg.birthday': { en: 'Birthday this month', 'zh-CN': '本月生日', 'zh-Hant': '本月生日' },
        'mb.seg.sent': { en: 'Messaged in window', 'zh-CN': '窗口内已发', 'zh-Hant': '視窗內已發' },
        'mb.seg.unsent': { en: 'Not messaged in window', 'zh-CN': '窗口内未发', 'zh-Hant': '視窗內未發' },
        'mb.seg.save': { en: 'Save as list', 'zh-CN': '存为分组', 'zh-Hant': '存為分組' },
        'mb.seg.delete': { en: 'Delete list', 'zh-CN': '删除分组', 'zh-Hant': '刪除分組' },
        'mb.union.label': {
            en: '{N} lists combined',
            'zh-CN': '已合并 {N} 个列表',
            'zh-Hant': '已合併 {N} 個列表'
        },
        'mb.union.status': {
            en: 'Combined {N} checked lists (add-on / union).',
            'zh-CN': '已合并 {N} 个勾选列表（叠加合计）。',
            'zh-Hant': '已合併 {N} 個勾選列表（疊加合計）。'
        },
        'mb.org.hint': { en: 'Campaign organiser', 'zh-CN': '群发整理器', 'zh-Hant': '群發整理器' },
        'mb.org.smart': { en: 'Default filters', 'zh-CN': '默认筛选', 'zh-Hant': '預設篩選' },
        'mb.org.saved': { en: 'Folders & lists', 'zh-CN': '文件夹与分组', 'zh-Hant': '資料夾與分組' },
        'mb.org.col.name': { en: 'List', 'zh-CN': '名称', 'zh-Hant': '名稱' },
        'mb.org.selectAll': { en: 'Select all', 'zh-CN': '全选', 'zh-Hant': '全選' },
        'mb.org.emptySaved': {
            en: 'No saved folders or lists yet.',
            'zh-CN': '尚无已保存的文件夹或分组。',
            'zh-Hant': '尚無已儲存的資料夾或分組。'
        },
        'mb.org.newFolder': { en: 'New folder', 'zh-CN': '新建文件夹', 'zh-Hant': '新建資料夾' },
        'mb.org.newFolderShort': { en: '📁+', 'zh-CN': '📁+', 'zh-Hant': '📁+' },
        'mb.org.newSubfolder': { en: 'New subfolder', 'zh-CN': '新建子文件夹', 'zh-Hant': '新建子資料夾' },
        'mb.org.newSubfolderShort': { en: '↳📁', 'zh-CN': '↳📁', 'zh-Hant': '↳📁' },
        'mb.org.markSelected': { en: 'Mark selected', 'zh-CN': '标记所选', 'zh-Hant': '標記所選' },
        'mb.org.markSelectedShort': { en: '★', 'zh-CN': '★', 'zh-Hant': '★' },
        'mb.org.deleteSelected': { en: 'Delete selected', 'zh-CN': '删除所选', 'zh-Hant': '刪除所選' },
        'mb.org.deleteSelectedShort': { en: '🗑', 'zh-CN': '🗑', 'zh-Hant': '🗑' },
        'mb.org.saveUnder': { en: 'Save under folder', 'zh-CN': '存到当前文件夹', 'zh-Hant': '存到目前資料夾' },
        'mb.org.moveUnder': { en: 'Move under folder', 'zh-CN': '移到文件夹下', 'zh-Hant': '移到資料夾下' },
        'mb.org.moveUnderN': {
            en: 'Move {N} under folder',
            'zh-CN': '将 {N} 项移到文件夹下',
            'zh-Hant': '將 {N} 項移到資料夾下'
        },
        'mb.patch.btn': { en: 'Auto patch lists', 'zh-CN': '自动分批列表', 'zh-Hant': '自動分批列表' },
        'mb.patch.needContacts': {
            en: 'Select contacts (or open a list / filter) first, then run Auto patch lists.',
            'zh-CN': '请先选择联系人（或打开列表/筛选），再运行自动分批列表。',
            'zh-Hant': '請先選擇聯絡人（或開啟列表/篩選），再執行自動分批列表。'
        },
        'mb.patch.limitPrompt': {
            en: 'Daily send limit (contacts per patch).\nCurrent pool: {N} contacts.',
            'zh-CN': '每日可发送上限（每批联系人数）。\n当前池：{N} 位联系人。',
            'zh-Hant': '每日可傳送上限（每批聯絡人數）。\n目前池：{N} 位聯絡人。'
        },
        'mb.patch.limitInvalid': {
            en: 'Enter a valid daily limit (e.g. 250).',
            'zh-CN': '请输入有效的每日上限（例如 250）。',
            'zh-Hant': '請輸入有效的每日上限（例如 250）。'
        },
        'mb.patch.folderDefault': { en: 'Patches {D}', 'zh-CN': '分批 {D}', 'zh-Hant': '分批 {D}' },
        'mb.patch.folderPrompt': {
            en: 'New folder name for {P} patches ({N} contacts ÷ {L}/day):',
            'zh-CN': '新建文件夹名称（将生成 {P} 批，共 {N} 人，每批 {L}）：',
            'zh-Hant': '新建資料夾名稱（將產生 {P} 批，共 {N} 人，每批 {L}）：'
        },
        'mb.patch.confirm': {
            en: 'Create folder “{FOLDER}” with {P} lists (Patch 1…Patch {P}), up to {L} contacts each?\nTotal: {N} contacts.',
            'zh-CN': '创建文件夹「{FOLDER}」，内含 {P} 个列表（Patch 1…Patch {P}），每批最多 {L} 人？\n合计：{N} 位联系人。',
            'zh-Hant': '建立資料夾「{FOLDER}」，內含 {P} 個列表（Patch 1…Patch {P}），每批最多 {L} 人？\n合計：{N} 位聯絡人。'
        },
        'mb.patch.working': {
            en: 'Creating patch folder and lists…',
            'zh-CN': '正在创建分批文件夹与列表…',
            'zh-Hant': '正在建立分批資料夾與列表…'
        },
        'mb.patch.progress': {
            en: 'Saving Patch {CUR} / {P}…',
            'zh-CN': '正在保存 Patch {CUR} / {P}…',
            'zh-Hant': '正在儲存 Patch {CUR} / {P}…'
        },
        'mb.patch.fail': {
            en: 'Could not create patch folder.',
            'zh-CN': '无法创建分批文件夹。',
            'zh-Hant': '無法建立分批資料夾。'
        },
        'mb.patch.done': {
            en: 'Created “{FOLDER}” with {P} patches ({N} contacts, {L}/list).',
            'zh-CN': '已创建「{FOLDER}」，含 {P} 个批次（{N} 人，每批 {L}）。',
            'zh-Hant': '已建立「{FOLDER}」，含 {P} 個批次（{N} 人，每批 {L}）。'
        },
        'mb.org.moveTop': { en: 'Move to top level', 'zh-CN': '移到顶层', 'zh-Hant': '移到頂層' },
        'mb.org.moveTopN': {
            en: 'Move {N} to top level',
            'zh-CN': '将 {N} 项移到顶层',
            'zh-Hant': '將 {N} 項移到頂層'
        },
        'mb.org.dragHint': {
            en: 'Tip: drag a list onto a folder to move it.',
            'zh-CN': '提示：把列表拖到文件夹上即可移动。',
            'zh-Hant': '提示：把列表拖到資料夾上即可移動。'
        },
        'mb.org.dragTitle': {
            en: 'Drag onto a folder to move',
            'zh-CN': '拖到文件夹上可移动',
            'zh-Hant': '拖到資料夾上可移動'
        },
        'mb.org.dropRootHint': {
            en: 'Drop here to move to top level',
            'zh-CN': '拖放到此处移到顶层',
            'zh-Hant': '拖放到此處移到頂層'
        },
        'mb.org.dropRootShort': { en: '↓ top level', 'zh-CN': '↓ 顶层', 'zh-Hant': '↓ 頂層' },
        'mb.org.topLevel': { en: 'Top level', 'zh-CN': '顶层', 'zh-Hant': '頂層' },
        'mb.org.noFoldersYet': {
            en: 'No folders yet — create one with 📁+',
            'zh-CN': '还没有文件夹 — 请先用 📁+ 创建',
            'zh-Hant': '還沒有資料夾 — 請先用 📁+ 建立'
        },
        'mb.org.needSelectSavedMove': {
            en: 'Select a saved list or folder first, then choose Move to top level.',
            'zh-CN': '请先选择一个已保存的列表或文件夹，再点“移到顶层”。',
            'zh-Hant': '請先選擇一個已儲存的列表或資料夾，再點「移到頂層」。'
        },
        'mb.org.movePrompt': {
            en: 'Move {N} item(s) under which folder?',
            'zh-CN': '将 {N} 项移到哪个文件夹下？',
            'zh-Hant': '將 {N} 項移到哪個資料夾下？'
        },
        'mb.org.moveEnter': { en: 'Enter number:', 'zh-CN': '输入编号：', 'zh-Hant': '輸入編號：' },
        'mb.org.moveCycle': {
            en: 'Cannot move a folder into itself or one of its subfolders.',
            'zh-CN': '不能把文件夹移到自身或其子文件夹下。',
            'zh-Hant': '不能把資料夾移到自身或其子資料夾下。'
        },
        'mb.org.moveNeedFolder': {
            en: 'Choose a folder as the destination.',
            'zh-CN': '请选择文件夹作为目标。',
            'zh-Hant': '請選擇資料夾作為目標。'
        },
        'mb.org.moveAlready': {
            en: 'Already in that folder.',
            'zh-CN': '已在该文件夹下。',
            'zh-Hant': '已在該資料夾下。'
        },
        'mb.org.movedOk': {
            en: 'Moved {N} item(s) under “{NAME}”.',
            'zh-CN': '已将 {N} 项移到「{NAME}」下。',
            'zh-Hant': '已將 {N} 項移到「{NAME}」下。'
        },
        'mb.org.folderPrompt': { en: 'Folder name', 'zh-CN': '文件夹名称', 'zh-Hant': '資料夾名稱' },
        'mb.org.folderDefault': { en: 'Campaign folder', 'zh-CN': '群发文件夹', 'zh-Hant': '群發資料夾' },
        'mb.org.subfolderPrompt': {
            en: 'Subfolder name (under “{NAME}”)',
            'zh-CN': '子文件夹名称（在「{NAME}」下）',
            'zh-Hant': '子資料夾名稱（在「{NAME}」下）'
        },
        'mb.org.subfolderDefault': { en: 'Subfolder', 'zh-CN': '子文件夹', 'zh-Hant': '子資料夾' },
        'mb.org.needParent': {
            en: 'Open a folder first (lists cannot contain subfolders), then create a subfolder under it.',
            'zh-CN': '请先打开一个文件夹（列表不能包含子文件夹），再在其下创建子文件夹。',
            'zh-Hant': '請先開啟一個資料夾（列表不能包含子資料夾），再在其下建立子資料夾。'
        },
        'mb.org.needParentSave': {
            en: 'Open a saved folder first, then save contacts under it.',
            'zh-CN': '请先打开一个已保存的文件夹，再把联系人存到其下。',
            'zh-Hant': '請先開啟一個已儲存的資料夾，再把聯絡人存到其下。'
        },
        'mb.org.listCannotNest': {
            en: 'A patient list cannot contain other lists. Open a folder, then use “Save under folder”.',
            'zh-CN': '患者列表不能包含其他列表。请打开文件夹，再使用“存到当前文件夹”。',
            'zh-Hant': '病人列表不能包含其他列表。請開啟資料夾，再使用「存到目前資料夾」。'
        },
        'mb.org.saveClashFolder': {
            en: 'A folder already uses that name. Choose a different list name.',
            'zh-CN': '已有文件夹使用该名称。请换一个列表名称。',
            'zh-Hant': '已有資料夾使用該名稱。請換一個列表名稱。'
        },
        'mb.org.renameHint': {
            en: 'Double-click to rename',
            'zh-CN': '双击可重命名',
            'zh-Hant': '按兩下可重新命名'
        },
        'mb.org.renamePrompt': {
            en: 'Rename {KIND}',
            'zh-CN': '重命名{KIND}',
            'zh-Hant': '重新命名{KIND}'
        },
        'mb.org.renameEmpty': {
            en: 'Name cannot be empty.',
            'zh-CN': '名称不能为空。',
            'zh-Hant': '名稱不能為空。'
        },
        'mb.org.renameClash': {
            en: 'Another item is already named “{NAME}”.',
            'zh-CN': '已有项目名为「{NAME}」。',
            'zh-Hant': '已有項目名為「{NAME}」。'
        },
        'mb.org.renaming': { en: 'Renaming…', 'zh-CN': '正在重命名…', 'zh-Hant': '正在重新命名…' },
        'mb.org.renamedOk': {
            en: 'Renamed to “{NAME}”.',
            'zh-CN': '已重命名为「{NAME}」。',
            'zh-Hant': '已重新命名為「{NAME}」。'
        },
        'mb.org.renameFail': {
            en: 'Could not rename: {MSG}',
            'zh-CN': '无法重命名：{MSG}',
            'zh-Hant': '無法重新命名：{MSG}'
        },
        'mb.org.folderCreated': {
            en: 'Folder “{NAME}” created.',
            'zh-CN': '已创建文件夹「{NAME}」。',
            'zh-Hant': '已建立資料夾「{NAME}」。'
        },
        'mb.org.folderTag': { en: 'folder', 'zh-CN': '文件夹', 'zh-Hant': '資料夾' },
        'mb.org.needSelect': {
            en: 'Select one or more lists first (left checkboxes).',
            'zh-CN': '请先用左侧复选框选择一个或多个列表。',
            'zh-Hant': '請先用左側核取方塊選擇一個或多個列表。'
        },
        'mb.org.needSelectSaved': {
            en: 'Select one or more saved folders/lists to delete.',
            'zh-CN': '请选择要删除的已保存文件夹/分组。',
            'zh-Hant': '請選擇要刪除的已儲存資料夾/分組。'
        },
        'mb.org.confirmBulkDelete': {
            en: 'Delete {N} selected folder(s)/list(s)? Subfolders are removed too.',
            'zh-CN': '删除所选的 {N} 个文件夹/分组？子项也会一并删除。',
            'zh-Hant': '刪除所選的 {N} 個資料夾/分組？子項也會一併刪除。'
        },
        'mb.org.confirmDeleteTree': {
            en: 'Delete “{NAME}” and {N} subfolder(s)/list(s)?',
            'zh-CN': '删除「{NAME}」及其下 {N} 个子项？',
            'zh-Hant': '刪除「{NAME}」及其下 {N} 個子項？'
        },
        'mb.org.mark.title': { en: 'Remarks', 'zh-CN': '备注标记', 'zh-Hant': '備註標記' },
        'mb.org.mark.hint': { en: 'Set remark / marker', 'zh-CN': '设置备注/标记', 'zh-Hant': '設定備註/標記' },
        'mb.org.mark.none': { en: 'None', 'zh-CN': '无', 'zh-Hant': '無' },
        'mb.org.mark.star': { en: 'Starred', 'zh-CN': '已加星标', 'zh-Hant': '已加星號' },
        'mb.org.mark.important': { en: 'Important', 'zh-CN': '重要', 'zh-Hant': '重要' },
        'mb.org.mark.done': { en: 'Done', 'zh-CN': '已完成', 'zh-Hant': '已完成' },
        'mb.org.mark.flag': { en: 'Flagged', 'zh-CN': '已旗标', 'zh-Hant': '已旗標' },
        'mb.org.mark.question': { en: 'Question', 'zh-CN': '待确认', 'zh-Hant': '待確認' },
        'mb.org.mark.progress': { en: 'In progress', 'zh-CN': '进行中', 'zh-Hant': '進行中' },
        'mb.org.mark.hold': { en: 'On hold', 'zh-CN': '暂缓', 'zh-Hant': '暫緩' },
        'mb.org.remark': { en: 'Note', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'mb.org.remarkPh': { en: 'Optional note…', 'zh-CN': '可选备注…', 'zh-Hant': '可選備註…' },
        'mb.org.remarkSave': { en: 'Save note', 'zh-CN': '保存备注', 'zh-Hant': '儲存備註' },
        'mb.org.bulkMarkPrompt': {
            en: 'Set marker for selected lists:',
            'zh-CN': '为所选列表设置标记：',
            'zh-Hant': '為所選列表設定標記：'
        },
        'mb.org.bulkMarkEnter': {
            en: 'Enter number (1–{N}):',
            'zh-CN': '输入数字（1–{N}）：',
            'zh-Hant': '輸入數字（1–{N}）：'
        },
        'mb.org.bulkMarkSub': {
            en: 'Apply to {N} selected',
            'zh-CN': '应用到已选的 {N} 项',
            'zh-Hant': '套用到已選的 {N} 項'
        },
        'mb.org.metaNeedCloud': {
            en: 'Remarks need Supabase table broadcast_organiser_meta — run broadcast_organiser_meta.sql, then refresh.',
            'zh-CN': '备注需要 Supabase 表 broadcast_organiser_meta。请在 SQL Editor 运行 broadcast_organiser_meta.sql，然后刷新。',
            'zh-Hant': '備註需要 Supabase 資料表 broadcast_organiser_meta。請在 SQL Editor 執行 broadcast_organiser_meta.sql，然後重新整理。'
        },
        'mb.seg.promptName': { en: 'List name', 'zh-CN': '分组名称', 'zh-Hant': '分組名稱' },
        'mb.seg.needContacts': {
            en: 'No contacts to save. Filter or tick contacts first.',
            'zh-CN': '没有可保存的联系人。请先筛选或勾选联系人。',
            'zh-Hant': '沒有可儲存的聯絡人。請先篩選或勾選聯絡人。'
        },
        'mb.seg.defaultSelected': { en: 'Selected contacts', 'zh-CN': '已选联系人', 'zh-Hant': '已選聯絡人' },
        'mb.seg.defaultFiltered': { en: 'Filtered contacts', 'zh-CN': '筛选结果', 'zh-Hant': '篩選結果' },
        'mb.seg.confirmOverwrite': {
            en: 'List “{NAME}” already exists. Replace it with {N} contact(s)?',
            'zh-CN': '分组「{NAME}」已存在。是否用 {N} 位联系人覆盖？',
            'zh-Hant': '分組「{NAME}」已存在。是否用 {N} 位聯絡人覆寫？'
        },
        'mb.seg.confirmDelete': {
            en: 'Delete list “{NAME}”?',
            'zh-CN': '删除分组「{NAME}」？',
            'zh-Hant': '刪除分組「{NAME}」？'
        },
        'mb.seg.savedOk': {
            en: 'Saved list “{NAME}” ({N} contacts).',
            'zh-CN': '已保存分组「{NAME}」（{N} 位联系人）。',
            'zh-Hant': '已儲存分組「{NAME}」（{N} 位聯絡人）。'
        },
        'mb.seg.saving': { en: 'Saving list to cloud…', 'zh-CN': '正在保存分组到云端…', 'zh-Hant': '正在儲存分組到雲端…' },
        'mb.seg.needCloud': {
            en: 'Cloud contact lists need the Supabase table. Run broadcast_contact_lists.sql in the Supabase SQL Editor, then refresh.',
            'zh-CN': '云端联系人分组需要 Supabase 表。请在 Supabase SQL Editor 运行 broadcast_contact_lists.sql，然后刷新。',
            'zh-Hant': '雲端聯絡人分組需要 Supabase 資料表。請在 Supabase SQL Editor 執行 broadcast_contact_lists.sql，然後重新整理。'
        },
        'mb.seg.saveFail': {
            en: 'Could not save list: {MSG}',
            'zh-CN': '无法保存分组：{MSG}',
            'zh-Hant': '無法儲存分組：{MSG}'
        },
        'mb.seg.saveFailGeneric': { en: 'Could not save list.', 'zh-CN': '无法保存分组。', 'zh-Hant': '無法儲存分組。' },
        'mb.seg.deleteFail': {
            en: 'Could not delete list: {MSG}',
            'zh-CN': '无法删除分组：{MSG}',
            'zh-Hant': '無法刪除分組：{MSG}'
        },
        'mb.aud.list': { en: 'List', 'zh-CN': '分组', 'zh-Hant': '分組' },
        'mb.group.patient': { en: 'Patient filters', 'zh-CN': '患者筛选', 'zh-Hant': '病人篩選' },
        'mb.group.outreach': { en: 'Outreach tags', 'zh-CN': '发送标记', 'zh-Hant': '傳送標記' },
        'mb.group.sort': { en: 'Sort', 'zh-CN': '排序', 'zh-Hant': '排序' },
        'mb.field.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'mb.field.sex': { en: 'Sex', 'zh-CN': '性别', 'zh-Hant': '性別' },
        'mb.field.dobMonth': { en: 'DOB month', 'zh-CN': '出生月', 'zh-Hant': '出生月' },
        'mb.field.phone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'mb.field.optOut': { en: 'Opt-out', 'zh-CN': '退订', 'zh-Hant': '退訂' },
        'mb.field.loyalty': { en: 'Loyalty', 'zh-CN': '积分优惠券', 'zh-Hant': '積分優惠券' },
        'mb.field.tagWindow': { en: 'Tag window', 'zh-CN': '标记窗口', 'zh-Hant': '標記視窗' },
        'mb.field.sentStatus': { en: 'Messaged', 'zh-CN': '发送状态', 'zh-Hant': '傳送狀態' },
        'mb.field.sortBy': { en: 'Sort by', 'zh-CN': '排序字段', 'zh-Hant': '排序欄位' },
        'mb.field.order': { en: 'Order', 'zh-CN': '顺序', 'zh-Hant': '順序' },
        'mb.filter.clearAll': { en: 'Clear All', 'zh-CN': '全部清除', 'zh-Hant': '全部清除' },
        'mb.filter.cleared': {
            en: 'Filters cleared · showing all contacts.',
            'zh-CN': '已清除筛选 · 显示全部联系人。',
            'zh-Hant': '已清除篩選 · 顯示全部聯絡人。'
        },
        'mb.filter.clinicAll': { en: 'Clinic: All', 'zh-CN': '诊所：全部', 'zh-Hant': '診所：全部' },
        'mb.filter.sentPeriod1': { en: 'Tag window: 1 mo', 'zh-CN': '标记窗口：1 个月', 'zh-Hant': '標記視窗：1 個月' },
        'mb.filter.sentPeriod3': { en: 'Tag window: 3 mo', 'zh-CN': '标记窗口：3 个月', 'zh-Hant': '標記視窗：3 個月' },
        'mb.filter.sentPeriod6': { en: 'Tag window: 6 mo', 'zh-CN': '标记窗口：半年', 'zh-Hant': '標記視窗：半年' },
        'mb.filter.sentPeriod12': { en: 'Tag window: 12 mo', 'zh-CN': '标记窗口：12 个月', 'zh-Hant': '標記視窗：12 個月' },
        'mb.filter.sentPeriod1Short': { en: '1 month', 'zh-CN': '1 个月', 'zh-Hant': '1 個月' },
        'mb.filter.sentPeriod3Short': { en: '3 months', 'zh-CN': '3 个月', 'zh-Hant': '3 個月' },
        'mb.filter.sentPeriod6Short': { en: '6 months', 'zh-CN': '半年', 'zh-Hant': '半年' },
        'mb.filter.sentPeriod12Short': { en: '12 months', 'zh-CN': '12 个月', 'zh-Hant': '12 個月' },
        'mb.filter.sentAll': { en: 'Sent: All', 'zh-CN': '发送：全部', 'zh-Hant': '傳送：全部' },
        'mb.filter.sentYes': { en: 'Messaged in window', 'zh-CN': '窗口内已发', 'zh-Hant': '視窗內已發' },
        'mb.filter.sentNo': { en: 'Not messaged in window', 'zh-CN': '窗口内未发', 'zh-Hant': '視窗內未發' },
        'mb.sort.no': { en: 'Sort: No.', 'zh-CN': '排序：编号', 'zh-Hant': '排序：編號' },
        'mb.sort.name': { en: 'Sort: English name', 'zh-CN': '排序：英文名', 'zh-Hant': '排序：英文名' },
        'mb.sort.phone': { en: 'Sort: Phone', 'zh-CN': '排序：电话', 'zh-Hant': '排序：電話' },
        'mb.sort.clinic': { en: 'Sort: Clinic', 'zh-CN': '排序：诊所', 'zh-Hant': '排序：診所' },
        'mb.sort.dob': { en: 'Sort: DOB', 'zh-CN': '排序：生日', 'zh-Hant': '排序：生日' },
        'mb.sort.lastSent': { en: 'Sort: Last sent', 'zh-CN': '排序：最近发送', 'zh-Hant': '排序：最近傳送' },
        'mb.sort.noShort': { en: 'Patient no.', 'zh-CN': '编号', 'zh-Hant': '編號' },
        'mb.sort.nameShort': { en: 'English name', 'zh-CN': '英文名', 'zh-Hant': '英文名' },
        'mb.sort.phoneShort': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'mb.sort.clinicShort': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'mb.sort.dobShort': { en: 'DOB', 'zh-CN': '生日', 'zh-Hant': '生日' },
        'mb.sort.lastSentShort': { en: 'Last sent', 'zh-CN': '最近发送', 'zh-Hant': '最近傳送' },
        'mb.sort.asc': { en: 'Asc', 'zh-CN': '升序', 'zh-Hant': '升序' },
        'mb.sort.desc': { en: 'Desc', 'zh-CN': '降序', 'zh-Hant': '降序' },
        'mb.sent.legend': {
            en: 'Mini-tags mark patients who received a successful mass message within the selected window (default 6 months).',
            'zh-CN': '迷你标签标记在所选时间窗口内（默认半年）成功收到群发消息的患者。',
            'zh-Hant': '迷你標籤標記在所選時間視窗內（預設半年）成功收到群發訊息的病人。'
        },
        'mb.sent.legendShort': {
            en: 'Mini-tags show successful mass sends inside this window.',
            'zh-CN': '迷你标签显示此窗口内成功群发。',
            'zh-Hant': '迷你標籤顯示此視窗內成功群發。'
        },
        'mb.sent.today': { en: 'today', 'zh-CN': '今天', 'zh-Hant': '今天' },
        'mb.sent.d': { en: 'd', 'zh-CN': '天', 'zh-Hant': '天' },
        'mb.sent.w': { en: 'w', 'zh-CN': '周', 'zh-Hant': '週' },
        'mb.sent.mo': { en: 'mo', 'zh-CN': '月', 'zh-Hant': '月' },
        'mb.sent.tagTitle': {
            en: 'Last {CH} {DATE} · {N} in last {M} mo',
            'zh-CN': '最近 {CH} {DATE} · 近 {M} 月共 {N} 次',
            'zh-Hant': '最近 {CH} {DATE} · 近 {M} 月共 {N} 次'
        },
        'mb.col.lastSent': { en: 'Last sent', 'zh-CN': '最近发送', 'zh-Hant': '最近傳送' },
        'mb.loadingN': {
            en: 'Loading contacts… {N}',
            'zh-CN': '正在加载联系人… {N}',
            'zh-Hant': '正在載入聯絡人… {N}'
        },
        'mb.loadedTagged': {
            en: 'Loaded {N} contacts · {T} tagged (last {M} mo)',
            'zh-CN': '已加载 {N} 位 · {T} 位已标记（近 {M} 月）',
            'zh-Hant': '已載入 {N} 位 · {T} 位已標記（近 {M} 月）'
        },
        'mb.countsTagged': {
            en: '{F} shown · {T} tagged/{M}mo · {S} selected · {P} sendable · {O} opt-out',
            'zh-CN': '显示 {F} · 标记 {T}/{M}月 · 已选 {S} · 可发 {P} · 退订 {O}',
            'zh-Hant': '顯示 {F} · 標記 {T}/{M}月 · 已選 {S} · 可發 {P} · 退訂 {O}'
        },
        'mb.searchPh': {
            en: 'Search name, no., phone, email…',
            'zh-CN': '搜索姓名、编号、电话、电邮…',
            'zh-Hant': '搜尋姓名、編號、電話、電郵…'
        },
        'mb.filter.sexAll': { en: 'Sex: All', 'zh-CN': '性别：全部', 'zh-Hant': '性別：全部' },
        'mb.filter.sexM': { en: 'Male', 'zh-CN': '男', 'zh-Hant': '男' },
        'mb.filter.sexF': { en: 'Female', 'zh-CN': '女', 'zh-Hant': '女' },
        'mb.filter.dobAll': { en: 'DOB month: All', 'zh-CN': '出生月：全部', 'zh-Hant': '出生月：全部' },
        'mb.filter.phoneAll': { en: 'Phone: All', 'zh-CN': '电话：全部', 'zh-Hant': '電話：全部' },
        'mb.filter.phoneYes': { en: 'Has phone', 'zh-CN': '有电话', 'zh-Hant': '有電話' },
        'mb.filter.phoneNo': { en: 'No phone', 'zh-CN': '无电话', 'zh-Hant': '無電話' },
        'mb.filter.optExclude': { en: 'Hide opt-out', 'zh-CN': '隐藏退订', 'zh-Hant': '隱藏退訂' },
        'mb.filter.optAll': { en: 'Opt-out: All', 'zh-CN': '退订：全部', 'zh-Hant': '退訂：全部' },
        'mb.filter.optOnly': { en: 'Opt-out only', 'zh-CN': '仅退订', 'zh-Hant': '僅退訂' },
        'mb.filter.loyCoupon': { en: 'Unused coupon', 'zh-CN': '未用优惠券', 'zh-Hant': '未用優惠券' },
        'mb.filter.loyExpiring': { en: 'Coupon in 30 days', 'zh-CN': '30天内到期', 'zh-Hant': '30天內到期' },
        'mb.filter.loyPoints500': { en: 'Points ≥ 500', 'zh-CN': '积分 ≥ 500', 'zh-Hant': '積分 ≥ 500' },
        'mb.filter.loyaltyLoading': { en: 'Loading coupons and points…', 'zh-CN': '正在载入优惠券和积分…', 'zh-Hant': '正在載入優惠券和積分…' },
        'mb.cols.edit': { en: 'Columns', 'zh-CN': '列', 'zh-Hant': '欄' },
        'mb.cols.save': { en: 'Save columns', 'zh-CN': '保存列', 'zh-Hant': '儲存欄' },
        'mb.refresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'mb.cond.label': { en: 'Filter by condition', 'zh-CN': '条件筛选', 'zh-Hant': '條件篩選' },
        'mb.cond.district': { en: 'District', 'zh-CN': '地区', 'zh-Hant': '地區' },
        'mb.cond.referred': { en: 'Referred by', 'zh-CN': '转介', 'zh-Hant': '轉介' },
        'mb.cond.clinic': { en: 'Clinic tag', 'zh-CN': '诊所标签', 'zh-Hant': '診所標籤' },
        'mb.cond.email': { en: 'Email', 'zh-CN': '电邮', 'zh-Hant': '電郵' },
        'mb.cond.contains': { en: 'contains', 'zh-CN': '包含', 'zh-Hant': '包含' },
        'mb.cond.eq': { en: 'equals', 'zh-CN': '等于', 'zh-Hant': '等於' },
        'mb.cond.neq': { en: 'not equals', 'zh-CN': '不等于', 'zh-Hant': '不等於' },
        'mb.cond.empty': { en: 'is empty', 'zh-CN': '为空', 'zh-Hant': '為空' },
        'mb.cond.notempty': { en: 'is not empty', 'zh-CN': '非空', 'zh-Hant': '非空' },
        'mb.cond.valuePh': { en: 'Value', 'zh-CN': '值', 'zh-Hant': '值' },
        'mb.cond.add': { en: 'Add', 'zh-CN': '添加', 'zh-Hant': '新增' },
        'mb.cond.clear': { en: 'Clear', 'zh-CN': '清除', 'zh-Hant': '清除' },
        'mb.selectAll': { en: 'Select all filtered', 'zh-CN': '全选筛选结果', 'zh-Hant': '全選篩選結果' },
        'mb.selectByPage': { en: 'Select by page', 'zh-CN': '按页选择', 'zh-Hant': '按頁選擇' },
        'mb.selectByPageGo': { en: 'Select', 'zh-CN': '选择', 'zh-Hant': '選擇' },
        'mb.selectByPage.empty': {
            en: 'No contacts to select on this result set.',
            'zh-CN': '当前结果没有可选择的联系人。',
            'zh-Hant': '目前結果沒有可選擇的聯絡人。'
        },
        'mb.selectByPage.okOne': {
            en: 'Selected page {P} ({N} contacts).',
            'zh-CN': '已选择第 {P} 页（{N} 位联系人）。',
            'zh-Hant': '已選擇第 {P} 頁（{N} 位聯絡人）。'
        },
        'mb.selectByPage.okRange': {
            en: 'Selected pages {FROM}–{TO} ({N} contacts).',
            'zh-CN': '已选择第 {FROM}–{TO} 页（{N} 位联系人）。',
            'zh-Hant': '已選擇第 {FROM}–{TO} 頁（{N} 位聯絡人）。'
        },
        'mb.shiftSelect.ok': {
            en: 'Shift-selected {N} contacts (from–to).',
            'zh-CN': '已用 Shift 连选 {N} 位联系人。',
            'zh-Hant': '已用 Shift 連選 {N} 位聯絡人。'
        },
        'mb.hint.shiftSelect': {
            en: 'Tip: tick one contact, then Shift+click another to select every row between them.',
            'zh-CN': '提示：先勾选一位联系人，再按住 Shift 点击另一位，即可连选中间所有行。',
            'zh-Hant': '提示：先勾選一位聯絡人，再按住 Shift 點擊另一位，即可連選中間所有列。'
        },
        'mb.clearSel': { en: 'Clear selection', 'zh-CN': '清除选择', 'zh-Hant': '清除選擇' },
        'mb.newBroadcast': { en: 'New broadcast', 'zh-CN': '新建群发', 'zh-Hant': '新建群發' },
        'mb.hint.scope': {
            en: 'Clinic / doctor filters use the appointment bar above. Use the “Clinic / doctor bar” list to apply them.',
            'zh-CN': '诊所/医生筛选使用上方预约栏。请选择「诊所/医生栏」分组以套用。',
            'zh-Hant': '診所/醫生篩選使用上方預約欄。請選擇「診所/醫生欄」分組以套用。'
        },
        'mb.step1': { en: '1. Channel', 'zh-CN': '1. 通道', 'zh-Hant': '1. 通道' },
        'mb.step2': { en: '2. Content', 'zh-CN': '2. 内容', 'zh-Hant': '2. 內容' },
        'mb.step3': { en: '3. Audience', 'zh-CN': '3. 受众', 'zh-Hant': '3. 受眾' },
        'mb.step4': { en: '4. Test', 'zh-CN': '4. 测试', 'zh-Hant': '4. 測試' },
        'mb.step5': { en: '5. Review', 'zh-CN': '5. 确认', 'zh-Hant': '5. 確認' },
        'mb.campaign.name': { en: 'Campaign name', 'zh-CN': '活动名称', 'zh-Hant': '活動名稱' },
        'mb.campaign.namePh': { en: 'e.g. July recall SMS', 'zh-CN': '例如：七月召回短信', 'zh-Hant': '例如：七月召回短訊' },
        'mb.channel': { en: 'Channel', 'zh-CN': '通道', 'zh-Hant': '通道' },
        'mb.ch.wa': { en: 'Twilio WhatsApp', 'zh-CN': 'Twilio WhatsApp', 'zh-Hant': 'Twilio WhatsApp' },
        'mb.ch.sms': { en: 'Twilio SMS', 'zh-CN': 'Twilio 短信', 'zh-Hant': 'Twilio 短訊' },
        'mb.from': { en: 'Send from', 'zh-CN': '发件号码', 'zh-Hant': '發件號碼' },
        'mb.manageFrom': { en: 'Twilio Setup', 'zh-CN': 'Twilio 设置', 'zh-Hant': 'Twilio 設定' },
        'mb.from.reload': { en: 'Reload', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'mb.from.hintDefault': {
            en: 'Default uses Edge secrets. Pick a saved clinic number to override.',
            'zh-CN': '默认使用 Edge 密钥。选择已保存的诊所号码可覆盖。',
            'zh-Hant': '預設使用 Edge 密鑰。選擇已儲存的診所號碼可覆寫。'
        },
        'mb.from.hintSelected': {
            en: 'Sending from {LABEL} ({FROM})',
            'zh-CN': '将从 {LABEL}（{FROM}）发送',
            'zh-Hant': '將從 {LABEL}（{FROM}）傳送'
        },
        'mb.from.manageTitle': {
            en: 'Twilio sender numbers (clinic-wide)',
            'zh-CN': 'Twilio 发件号码（全诊所共享）',
            'zh-Hant': 'Twilio 發件號碼（全診所共用）'
        },
        'mb.from.manageHint': {
            en: 'Add, edit, or remove sender numbers for all staff. Saved to Supabase — no need to open AI Helper.',
            'zh-CN': '在此添加、编辑或删除发件号码，全员共用。保存到 Supabase，无需打开 AI 助手。',
            'zh-Hant': '在此新增、編輯或刪除發件號碼，全員共用。儲存到 Supabase，無需開啟 AI 助手。'
        },
        'mb.from.save': { en: 'Save selected', 'zh-CN': '保存所选', 'zh-Hant': '儲存所選' },
        'mb.from.add': { en: 'Add number', 'zh-CN': '添加号码', 'zh-Hant': '新增號碼' },
        'mb.from.addNewBtn': { en: '+ New', 'zh-CN': '+ 新建', 'zh-Hant': '+ 新建' },
        'mb.from.addNewOpt': { en: '+ Add new number…', 'zh-CN': '+ 添加新号码…', 'zh-Hant': '+ 新增號碼…' },
        'mb.from.addNewHint': {
            en: 'Choose “+ Add new number…” or click + New, enter Label + phone in E.164 (e.g. +85291234567), then Add number.',
            'zh-CN': '选择「+ 添加新号码…」或点 + 新建，填写标签与 E.164 电话（如 +85291234567），再点添加号码。',
            'zh-Hant': '選擇「+ 新增號碼…」或按 + 新建，填寫標籤與 E.164 電話（如 +85291234567），再按新增號碼。'
        },
        'mb.from.newHint': {
            en: 'New number — enter Label + E.164 phone (e.g. +85291234567), tick channels, then Add number.',
            'zh-CN': '新建号码 — 填写标签与 E.164 电话（如 +85291234567），勾选渠道，再点添加号码。',
            'zh-Hant': '新建號碼 — 填寫標籤與 E.164 電話（如 +85291234567），勾選渠道，再按新增號碼。'
        },
        'mb.from.phoneFormatHint': {
            en: 'Format: + country code + number, no spaces (e.g. +85291234567). Also accepts 85291234567 or whatsapp:+852…',
            'zh-CN': '格式：+国家码+号码，不要空格（如 +85291234567）。也接受 85291234567 或 whatsapp:+852…',
            'zh-Hant': '格式：+國家碼+號碼，不要空格（如 +85291234567）。也接受 85291234567 或 whatsapp:+852…'
        },
        'mb.from.remove': { en: 'Remove selected', 'zh-CN': '删除所选', 'zh-Hant': '刪除所選' },
        'mb.from.saving': { en: 'Saving…', 'zh-CN': '保存中…', 'zh-Hant': '儲存中…' },
        'mb.from.reloading': { en: 'Reloading…', 'zh-CN': '刷新中…', 'zh-Hant': '重新整理中…' },
        'mb.from.added': { en: 'Sender number added for all staff.', 'zh-CN': '发件号码已添加（全员可见）。', 'zh-Hant': '發件號碼已新增（全員可見）。' },
        'mb.from.saved': { en: 'Sender number saved for all staff.', 'zh-CN': '发件号码已保存（全员可见）。', 'zh-Hant': '發件號碼已儲存（全員可見）。' },
        'mb.from.removed': { en: 'Sender number removed from clinic list.', 'zh-CN': '发件号码已从列表移除。', 'zh-Hant': '發件號碼已從清單移除。' },
        'mb.from.reloaded': { en: 'Sender numbers reloaded from cloud.', 'zh-CN': '已从云端刷新发件号码。', 'zh-Hant': '已從雲端重新整理發件號碼。' },
        'mb.from.needPhone': {
            en: 'Enter a valid E.164 phone (e.g. +85291234567). Digits only after +, with country code.',
            'zh-CN': '请输入有效的 E.164 电话（如 +85291234567）。+ 后仅为数字，须含国家码。',
            'zh-Hant': '請輸入有效的 E.164 電話（如 +85291234567）。+ 後僅為數字，須含國家碼。'
        },
        'mb.from.needCap': {
            en: 'Enable WhatsApp and/or SMS.',
            'zh-CN': '请勾选 WhatsApp 和/或短信。',
            'zh-Hant': '請勾選 WhatsApp 和/或短訊。'
        },
        'mb.from.needSelect': {
            en: 'Select a saved number from the list first.',
            'zh-CN': '请先从列表选择已保存号码。',
            'zh-Hant': '請先從清單選擇已儲存號碼。'
        },
        'mb.from.dup': {
            en: 'That number is already in the list.',
            'zh-CN': '该号码已在列表中。',
            'zh-Hant': '該號碼已在清單中。'
        },
        'mb.from.dbMissing': {
            en: 'Cloud from-numbers table missing. Run twilio_from_numbers.sql in Supabase.',
            'zh-CN': '缺少云端发件号码表。请执行 twilio_from_numbers.sql。',
            'zh-Hant': '缺少雲端發件號碼表。請執行 twilio_from_numbers.sql。'
        },
        'mb.from.saveFail': { en: 'Could not save sender number.', 'zh-CN': '无法保存发件号码。', 'zh-Hant': '無法儲存發件號碼。' },
        'mb.from.removeConfirm': {
            en: 'Remove sender “{LABEL}” from the clinic list?',
            'zh-CN': '从诊所列表删除发件号码「{LABEL}」？',
            'zh-Hant': '從診所清單刪除發件號碼「{LABEL}」？'
        },
        'mb.manageTpl': { en: 'Twilio Setup', 'zh-CN': 'Twilio 设置', 'zh-Hant': 'Twilio 設定' },
        'mb.tpl': { en: 'WhatsApp content template', 'zh-CN': 'WhatsApp 内容模板', 'zh-Hant': 'WhatsApp 內容範本' },
        'mb.tpl.note': {
            en: 'Map Twilio {{n}} keys to web placeholders ({NAME}, {CLINIC}, {DATE}, {TIME}, {DOCTOR}, …) in Twilio Setup.',
            'zh-CN': '在 Twilio 设置中，将 Twilio {{n}} 键映射到网页占位符（{NAME}、{CLINIC}、{DATE}、{TIME}、{DOCTOR} 等）。',
            'zh-Hant': '在 Twilio 設定中，將 Twilio {{n}} 鍵對應到網頁佔位符（{NAME}、{CLINIC}、{DATE}、{TIME}、{DOCTOR} 等）。'
        },
        'mb.tpl.reload': { en: 'Reload', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'mb.tpl.manageTitle': {
            en: 'Message content templates (clinic-wide)',
            'zh-CN': '消息内容模板（全诊所共享）',
            'zh-Hant': '訊息內容範本（全診所共用）'
        },
        'mb.tpl.manageHint': {
            en: 'Add or remove Content SIDs (HX…) for all staff. Saved to Supabase — no Edge secret change needed.',
            'zh-CN': '在此添加或删除 Content SID（HX…），全员共用。保存到 Supabase，无需改 Edge 密钥。',
            'zh-Hant': '在此新增或刪除 Content SID（HX…），全員共用。儲存到 Supabase，無需改 Edge 密鑰。'
        },
        'mb.tpl.save': { en: 'Save selected', 'zh-CN': '保存所选', 'zh-Hant': '儲存所選' },
        'mb.tpl.add': { en: 'Add to list', 'zh-CN': '加入列表', 'zh-Hant': '加入清單' },
        'mb.tpl.addNewOpt': {
            en: '+ Add new template…',
            'zh-CN': '+ 添加新模板…',
            'zh-Hant': '+ 新增範本…'
        },
        'mb.tpl.addNewBtn': { en: '+ New', 'zh-CN': '+ 新建', 'zh-Hant': '+ 新增' },
        'mb.tpl.addNewHint': {
            en: 'Choose “+ Add new template…” or click + New, fill Label + Content SID + variable map, then Add to list.',
            'zh-CN': '选择「+ 添加新模板…」或点「+ 新建」，填写标签、Content SID 与变量映射，再点「加入列表」。',
            'zh-Hant': '選擇「+ 新增範本…」或按「+ 新增」，填寫標籤、Content SID 與變數對應，再按「加入清單」。'
        },
        'mb.tpl.newHint': {
            en: 'New template — fill Label + Content SID, map variables, then click Add to list.',
            'zh-CN': '新建模板 — 填写标签与 Content SID，映射变量，然后点「加入列表」。',
            'zh-Hant': '新增範本 — 填寫標籤與 Content SID，對應變數，然後按「加入清單」。'
        },
        'mb.tpl.remove': { en: 'Remove selected', 'zh-CN': '删除所选', 'zh-Hant': '刪除所選' },
        'mb.tpl.saving': { en: 'Saving…', 'zh-CN': '保存中…', 'zh-Hant': '儲存中…' },
        'mb.tpl.reloading': { en: 'Reloading…', 'zh-CN': '刷新中…', 'zh-Hant': '重新整理中…' },
        'mb.tpl.added': { en: 'Template added for all staff.', 'zh-CN': '模板已添加（全员可见）。', 'zh-Hant': '範本已新增（全員可見）。' },
        'mb.tpl.saved': { en: 'Template saved for all staff.', 'zh-CN': '模板已保存（全员可见）。', 'zh-Hant': '範本已儲存（全員可見）。' },
        'mb.tpl.removed': { en: 'Template removed from clinic list.', 'zh-CN': '模板已从列表移除。', 'zh-Hant': '範本已從清單移除。' },
        'mb.tpl.reloaded': { en: 'Templates reloaded from cloud.', 'zh-CN': '已从云端刷新模板。', 'zh-Hant': '已從雲端重新整理範本。' },
        'mb.tpl.needSid': {
            en: 'Enter a valid Content SID (HX…, 34 chars).',
            'zh-CN': '请输入有效的 Content SID（HX…，34 位）。',
            'zh-Hant': '請輸入有效的 Content SID（HX…，34 位）。'
        },
        'mb.tpl.needSelect': {
            en: 'Select a template from the list first.',
            'zh-CN': '请先从列表选择模板。',
            'zh-Hant': '請先從清單選擇範本。'
        },
        'mb.tpl.dup': {
            en: 'That Content SID is already in the list.',
            'zh-CN': '该 Content SID 已在列表中。',
            'zh-Hant': '該 Content SID 已在清單中。'
        },
        'mb.tpl.dbMissing': {
            en: 'Cloud template table missing. Run twilio_content_templates.sql in Supabase.',
            'zh-CN': '缺少云端模板表。请执行 twilio_content_templates.sql。',
            'zh-Hant': '缺少雲端範本表。請執行 twilio_content_templates.sql。'
        },
        'mb.tpl.saveFail': { en: 'Could not save template.', 'zh-CN': '无法保存模板。', 'zh-Hant': '無法儲存範本。' },
        'mb.tpl.keepOne': {
            en: 'Keep at least one template in the list.',
            'zh-CN': '列表中请至少保留一个模板。',
            'zh-Hant': '清單中請至少保留一個範本。'
        },
        'mb.tpl.removeConfirm': {
            en: 'Remove “{LABEL}” from the clinic template list?',
            'zh-CN': '从诊所模板列表删除「{LABEL}」？',
            'zh-Hant': '從診所範本清單刪除「{LABEL}」？'
        },
        'mb.sms.body': { en: 'SMS message', 'zh-CN': '短信内容', 'zh-Hant': '短訊內容' },
        'mb.sms.bodyPh': { en: 'Hi {NAME}, this is {CLINIC}. …', 'zh-CN': '您好 {NAME}，这里是 {CLINIC}。…', 'zh-Hant': '您好 {NAME}，這裡是 {CLINIC}。…' },
        'mb.sms.vars': {
            en: 'Variables: {NAME} {FULL_NAME} {CLINIC} {DATE} {TIME} {DOCTOR} {PHONE} {PATIENT_NO}. Bilingual: {NAME_EN}/{NAME_ZH} {CLINIC_EN}/{CLINIC_ZH} {DOCTOR_EN}/{DOCTOR_ZH}',
            'zh-CN': '变量：{NAME} {FULL_NAME} {CLINIC} {DATE} {TIME} {DOCTOR} {PHONE} {PATIENT_NO}。双语请用：{NAME_EN}/{NAME_ZH} {CLINIC_EN}/{CLINIC_ZH} {DOCTOR_EN}/{DOCTOR_ZH}',
            'zh-Hant': '變數：{NAME} {FULL_NAME} {CLINIC} {DATE} {TIME} {DOCTOR} {PHONE} {PATIENT_NO}。雙語請用：{NAME_EN}/{NAME_ZH} {CLINIC_EN}/{CLINIC_ZH} {DOCTOR_EN}/{DOCTOR_ZH}'

        },
        'mb.aud.hint': {
            en: 'Audience is the selection from Contacts. Go back to Contacts to change it.',
            'zh-CN': '受众来自联系人页的勾选。请返回联系人修改。',
            'zh-Hant': '受眾來自聯絡人頁的勾選。請返回聯絡人修改。'
        },
        'mb.aud.edit': { en: 'Edit audience', 'zh-CN': '编辑受众', 'zh-Hant': '編輯受眾' },
        'mb.test.hint': {
            en: 'Send a test to your own phone before publishing.',
            'zh-CN': '发布前请先向自己的手机发送测试。',
            'zh-Hant': '發佈前請先向自己的手機發送測試。'
        },
        'mb.test.send': { en: 'Send test message', 'zh-CN': '发送测试', 'zh-Hant': '傳送測試' },
        'mb.publish': { en: 'Publish broadcast', 'zh-CN': '发布群发', 'zh-Hant': '發佈群發' },
        'mb.back': { en: 'Back', 'zh-CN': '返回', 'zh-Hant': '返回' },
        'mb.next': { en: 'Next', 'zh-CN': '下一步', 'zh-Hant': '下一步' },
        'mb.prev': { en: 'Prev', 'zh-CN': '上一步', 'zh-Hant': '上一步' },
        'mb.page.next': { en: 'Next', 'zh-CN': '下一页', 'zh-Hant': '下一頁' },
        'mb.page.prev': { en: 'Prev', 'zh-CN': '上一页', 'zh-Hant': '上一頁' },
        'mb.page.first': { en: 'First page', 'zh-CN': '第一页', 'zh-Hant': '第一頁' },
        'mb.page.last': { en: 'Last page', 'zh-CN': '最后一页', 'zh-Hant': '最後一頁' },
        'mb.page.firstShort': { en: '« First', 'zh-CN': '« 首页', 'zh-Hant': '« 首頁' },
        'mb.page.lastShort': { en: 'Last »', 'zh-CN': '末页 »', 'zh-Hant': '末頁 »' },
        'mb.page.jump': { en: 'Page', 'zh-CN': '页', 'zh-Hant': '頁' },
        'mb.page.go': { en: 'Go', 'zh-CN': '跳转', 'zh-Hant': '跳至' },
        'mb.page.range': {
            en: 'Showing {FROM}–{TO} of {N}',
            'zh-CN': '显示 {FROM}–{TO} / 共 {N}',
            'zh-Hant': '顯示 {FROM}–{TO} / 共 {N}'
        },
        'mb.history.hint': {
            en: 'Click a campaign to view recipient log.',
            'zh-CN': '点击活动查看收件记录。',
            'zh-Hant': '點擊活動查看收件紀錄。'
        },
        'mb.col.campaign': { en: 'Campaign', 'zh-CN': '活动', 'zh-Hant': '活動' },
        'mb.col.channel': { en: 'Channel', 'zh-CN': '通道', 'zh-Hant': '通道' },
        'mb.col.status': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'mb.col.totals': { en: 'Sent / Fail / Skip', 'zh-CN': '成功/失败/跳过', 'zh-Hant': '成功/失敗/略過' },
        'mb.col.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'mb.col.when': { en: 'When', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'mb.col.no': { en: 'No.', 'zh-CN': '编号', 'zh-Hant': '編號' },
        'mb.col.name': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'mb.col.phone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'mb.col.sex': { en: 'Sex', 'zh-CN': '性别', 'zh-Hant': '性別' },
        'mb.col.dob': { en: 'DOB', 'zh-CN': '生日', 'zh-Hant': '生日' },
        'mb.col.district': { en: 'District', 'zh-CN': '地区', 'zh-Hant': '地區' },
        'mb.col.email': { en: 'Email', 'zh-CN': '电邮', 'zh-Hant': '電郵' },
        'mb.col.error': { en: 'Error', 'zh-CN': '错误', 'zh-Hant': '錯誤' },
        'mb.exportCsv': { en: 'Export CSV', 'zh-CN': '导出 CSV', 'zh-Hant': '匯出 CSV' },
        'mb.loading': { en: 'Loading contacts…', 'zh-CN': '加载联系人…', 'zh-Hant': '載入聯絡人…' },
        'mb.empty': { en: 'No contacts match these filters.', 'zh-CN': '没有符合条件的联系人。', 'zh-Hant': '沒有符合條件的聯絡人。' },
        'mb.optOut': { en: 'Opt-out', 'zh-CN': '退订', 'zh-Hant': '退訂' },
        'mb.optOut.markBtn': { en: 'Mark opt-out', 'zh-CN': '标记退订', 'zh-Hant': '標記退訂' },
        'mb.optOut.clearBtn': { en: 'Allow messages', 'zh-CN': '允许接收', 'zh-Hant': '允許接收' },
        'mb.optOut.markOne': { en: 'Opt out', 'zh-CN': '退订', 'zh-Hant': '退訂' },
        'mb.optOut.allowOne': { en: 'Allow', 'zh-CN': '允许', 'zh-Hant': '允許' },
        'mb.optOut.rowTitle': {
            en: 'Opted out — will not receive clinic broadcast messages',
            'zh-CN': '已退订 — 不会接收诊所群发消息',
            'zh-Hant': '已退訂 — 不會接收診所群發訊息'
        },
        'mb.optOut.disabledCheck': {
            en: 'Opted-out contacts cannot be selected for broadcast',
            'zh-CN': '已退订的联系人不能加入群发',
            'zh-Hant': '已退訂的聯絡人不能加入群發'
        },
        'mb.optOut.confirmMark': {
            en: 'Mark {N} contact(s) as opt-out? They will not receive clinic broadcasts.',
            'zh-CN': '将 {N} 位联系人标记为退订？他们将不再接收诊所群发。',
            'zh-Hant': '將 {N} 位聯絡人標記為退訂？他們將不再接收診所群發。'
        },
        'mb.optOut.confirmClear': {
            en: 'Allow {N} contact(s) to receive clinic broadcasts again?',
            'zh-CN': '允许 {N} 位联系人再次接收诊所群发？',
            'zh-Hant': '允許 {N} 位聯絡人再次接收診所群發？'
        },
        'mb.optOut.saving': {
            en: 'Saving opt-out preference…',
            'zh-CN': '正在保存退订偏好…',
            'zh-Hant': '正在儲存退訂偏好…'
        },
        'mb.optOut.markedOk': {
            en: 'Marked {N} contact(s) as opt-out.',
            'zh-CN': '已将 {N} 位标记为退订。',
            'zh-Hant': '已將 {N} 位標記為退訂。'
        },
        'mb.optOut.clearedOk': {
            en: 'Cleared opt-out for {N} contact(s).',
            'zh-CN': '已清除 {N} 位的退订标记。',
            'zh-Hant': '已清除 {N} 位的退訂標記。'
        },
        'mb.optOut.markedOneOk': {
            en: 'Contact marked as opt-out.',
            'zh-CN': '已标记该联系人为退订。',
            'zh-Hant': '已標記該聯絡人為退訂。'
        },
        'mb.optOut.clearedOneOk': {
            en: 'Contact can receive broadcasts again.',
            'zh-CN': '该联系人可再次接收群发。',
            'zh-Hant': '該聯絡人可再次接收群發。'
        },
        'mb.optOut.saveFail': {
            en: 'Could not save opt-out. {ERR}',
            'zh-CN': '无法保存退订。{ERR}',
            'zh-Hant': '無法儲存退訂。{ERR}'
        },
        'mb.optOut.savePartial': {
            en: 'Updated {OK}; failed {FAIL}.',
            'zh-CN': '已更新 {OK}；失败 {FAIL}。',
            'zh-Hant': '已更新 {OK}；失敗 {FAIL}。'
        },
        'mb.optOut.needSql': {
            en: 'Opt-out needs the patients.messaging_opt_out column. Run message_broadcast.sql in Supabase SQL Editor.',
            'zh-CN': '退订需要 patients.messaging_opt_out 字段。请在 Supabase SQL 编辑器执行 message_broadcast.sql。',
            'zh-Hant': '退訂需要 patients.messaging_opt_out 欄位。請在 Supabase SQL 編輯器執行 message_broadcast.sql。'
        },
        'mb.optOut.noSb': {
            en: 'Supabase is not available.',
            'zh-CN': '无法连接 Supabase。',
            'zh-Hant': '無法連接 Supabase。'
        },
        'mb.hint.optOut': {
            en: 'Red / grey rows are opt-out (do not receive clinic broadcasts). Use Mark opt-out / Allow messages, or the per-row button. They are excluded from receiver selection and send.',
            'zh-CN': '红色／灰色行表示退订（不接收诊所群发）。可用「标记退订／允许接收」或行内按钮记录。退订者不会进入收件人选中，发送时也会排除。',
            'zh-Hant': '紅色／灰色列表示退訂（不接收診所群發）。可用「標記退訂／允許接收」或列內按鈕記錄。退訂者不會進入收件人選取，傳送時也會排除。'
        },
        'mb.selectAll.ok': {
            en: 'Selected {N} sendable contacts (opt-out skipped).',
            'zh-CN': '已选 {N} 位可发送联系人（已跳过退订）。',
            'zh-Hant': '已選 {N} 位可傳送聯絡人（已略過退訂）。'
        },
        'mb.history.needSql': {
            en: 'No campaign log yet. Apply message_broadcast.sql in Supabase SQL Editor.',
            'zh-CN': '尚无发送记录。请在 Supabase SQL 编辑器执行 message_broadcast.sql。',
            'zh-Hant': '尚無傳送紀錄。請在 Supabase SQL 編輯器執行 message_broadcast.sql。'
        },
        'mb.history.empty': { en: 'No campaigns yet.', 'zh-CN': '尚无活动。', 'zh-Hant': '尚無活動。' },
        'mb.alert.selectFirst': { en: 'Select at least one contact first.', 'zh-CN': '请先勾选至少一位联系人。', 'zh-Hant': '請先勾選至少一位聯絡人。' },
        'mb.alert.needTpl': { en: 'Select a WhatsApp content template.', 'zh-CN': '请选择 WhatsApp 内容模板。', 'zh-Hant': '請選擇 WhatsApp 內容範本。' },
        'mb.alert.needBody': { en: 'Enter an SMS message body.', 'zh-CN': '请输入短信内容。', 'zh-Hant': '請輸入短訊內容。' },
        'mb.alert.needName': { en: 'Enter a campaign name.', 'zh-CN': '请输入活动名称。', 'zh-Hant': '請輸入活動名稱。' },
        'mb.alert.noneSendable': {
            en: 'No sendable recipients (phone + not opted out).',
            'zh-CN': '没有可发送的收件人（需有电话且未退订）。',
            'zh-Hant': '沒有可傳送的收件人（需有電話且未退訂）。'
        },
        'mb.alert.twilioDown': {
            en: 'Twilio send unavailable. Open AI Helper → Twilio Send.',
            'zh-CN': '无法使用 Twilio。请打开 AI 助手 → Twilio 发送。',
            'zh-Hant': '無法使用 Twilio。請開啟 AI 助手 → Twilio 傳送。'
        },
        'mb.alert.badPhone': { en: 'Invalid phone number.', 'zh-CN': '电话号码无效。', 'zh-Hant': '電話號碼無效。' },
        'mb.confirm.publish': {
            en: 'Send {CH} to {N} contacts? ({SKIP} will be skipped)',
            'zh-CN': '向 {N} 位联系人发送 {CH}？（将跳过 {SKIP} 位）',
            'zh-Hant': '向 {N} 位聯絡人傳送 {CH}？（將略過 {SKIP} 位）'
        },
        'mb.test.prompt': {
            en: 'Send test to phone (E.164, e.g. +85291234567)',
            'zh-CN': '测试发送至电话（E.164，如 +85291234567）',
            'zh-Hant': '測試傳送至電話（E.164，如 +85291234567）'
        },
        'mb.test.ok': { en: 'Test sent', 'zh-CN': '测试已发送', 'zh-Hant': '測試已傳送' },
        'mb.sending': { en: 'Sending…', 'zh-CN': '发送中…', 'zh-Hant': '傳送中…' },
        'mb.send.fail': { en: 'Send failed', 'zh-CN': '发送失败', 'zh-Hant': '傳送失敗' },
        'mb.send.done': {
            en: 'Done — sent {S}, failed {F}, skipped {K}',
            'zh-CN': '完成 — 成功 {S}，失败 {F}，跳过 {K}',
            'zh-Hant': '完成 — 成功 {S}，失敗 {F}，略過 {K}'
        },
        'mb.send.progress': {
            en: 'Sending {CUR}/{TOTAL}: {NAME}',
            'zh-CN': '发送 {CUR}/{TOTAL}：{NAME}',
            'zh-Hant': '傳送 {CUR}/{TOTAL}：{NAME}'
        },
        'mb.counts': {
            en: '{F} shown · {S} selected · {P} sendable · {O} opt-out',
            'zh-CN': '显示 {F} · 已选 {S} · 可发 {P} · 退订 {O}',
            'zh-Hant': '顯示 {F} · 已選 {S} · 可發 {P} · 退訂 {O}'
        },
        'mb.pageOf': {
            en: 'Page {CUR} / {TOTAL} · {N} contacts',
            'zh-CN': '第 {CUR} / {TOTAL} 页 · {N} 位',
            'zh-Hant': '第 {CUR} / {TOTAL} 頁 · {N} 位'
        },
        'mb.loaded': { en: 'Loaded {N} contacts', 'zh-CN': '已加载 {N} 位联系人', 'zh-Hant': '已載入 {N} 位聯絡人' },
        'mb.from.default': { en: 'Default (Edge secret)', 'zh-CN': '默认（Edge 密钥）', 'zh-Hant': '預設（Edge 密鑰）' },
        'mb.tpl.empty': {
            en: 'No templates — open Twilio Setup',
            'zh-CN': '无模板 — 请打开 Twilio 设置',
            'zh-Hant': '無範本 — 請開啟 Twilio 設定'
        },
        'mb.campaign.defaultName': { en: 'Broadcast {D}', 'zh-CN': '群发 {D}', 'zh-Hant': '群發 {D}' },
        'mb.aud.selected': { en: 'selected', 'zh-CN': '已选', 'zh-Hant': '已選' },
        'mb.aud.sendable': { en: 'sendable', 'zh-CN': '可发送', 'zh-Hant': '可傳送' },
        'mb.aud.noPhone': { en: 'no phone', 'zh-CN': '无电话', 'zh-Hant': '無電話' },
        'mb.aud.optOut': { en: 'opt-out', 'zh-CN': '退订', 'zh-Hant': '退訂' },
        'mb.review.name': { en: 'Name', 'zh-CN': '名称', 'zh-Hant': '名稱' },
        'mb.review.channel': { en: 'Channel', 'zh-CN': '通道', 'zh-Hant': '通道' },
        'mb.review.from': { en: 'From', 'zh-CN': '发件', 'zh-Hant': '發件' },
        'mb.review.content': { en: 'Content', 'zh-CN': '内容', 'zh-Hant': '內容' },
        'mb.review.audience': { en: 'Audience', 'zh-CN': '受众', 'zh-Hant': '受眾' },
        'mb.selectPage': { en: 'Select page', 'zh-CN': '选择本页', 'zh-Hant': '選擇本頁' },

        'appt.badge.web': { en: 'WEB', 'zh-CN': '网约', 'zh-Hant': '網約' },
        'appt.badge.webPending': { en: 'WEB?', 'zh-CN': '待确认', 'zh-Hant': '待確認' },
        'appt.badge.webArrange': { en: 'ARRANGE', 'zh-CN': '待安排', 'zh-Hant': '待安排' },
        'webbook.title': { en: 'Web Bookings', 'zh-CN': '网上预约管理', 'zh-Hant': '網上預約管理' },
        'webbook.help': { en: '❓ Help — Staff manual', 'zh-CN': '❓ 帮助 — 同事手册', 'zh-Hant': '❓ 說明 — 同事手冊' },
        'webbook.helpTitle': {
            en: 'Open online booking staff manual (PDF)',
            'zh-CN': '打开网上预约同事手册（PDF）',
            'zh-Hant': '開啟網上預約同事手冊（PDF）'
        },
        'webbook.refresh': { en: 'Refresh List', 'zh-CN': '刷新列表', 'zh-Hant': '重新整理清單' },
        'webbook.filterCreated': { en: 'Date created', 'zh-CN': '创建日期', 'zh-Hant': '建立日期' },
        'webbook.from': { en: 'From', 'zh-CN': '从', 'zh-Hant': '從' },
        'webbook.to': { en: 'To', 'zh-CN': '至', 'zh-Hant': '至' },
        'webbook.filterStatus': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'webbook.statusAll': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'webbook.showTypes': { en: 'Show', 'zh-CN': '显示', 'zh-Hant': '顯示' },
        'webbook.type.new': { en: 'New patient', 'zh-CN': '新患者', 'zh-Hant': '新病人' },
        'webbook.type.existing': { en: 'Existing patient', 'zh-CN': '现有患者', 'zh-Hant': '現有病人' },
        'webbook.type.recall': { en: 'Recall', 'zh-CN': '召回', 'zh-Hant': '召回' },
        'webbook.type.asap': { en: 'ASAP', 'zh-CN': '尽快', 'zh-Hant': '盡快' },
        'webbook.th.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'webbook.th.created': { en: 'Date Time Created', 'zh-CN': '创建时间', 'zh-Hant': '建立時間' },
        'webbook.th.appt': { en: 'Appt Date Time', 'zh-CN': '预约时间', 'zh-Hant': '預約時間' },
        'webbook.th.name': { en: 'Patient Name', 'zh-CN': '患者姓名', 'zh-Hant': '病人姓名' },
        'webbook.th.phone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'webbook.th.dob': { en: 'Patient DOB', 'zh-CN': '出生日期', 'zh-Hant': '出生日期' },
        'webbook.th.status': { en: 'Confirmation Status', 'zh-CN': '确认状态', 'zh-Hant': '確認狀態' },
        'webbook.th.note': { en: 'Appt Note', 'zh-CN': '预约备注', 'zh-Hant': '預約備註' },
        'webbook.th.type': { en: 'Type', 'zh-CN': '类型', 'zh-Hant': '類型' },
        'webbook.status.pendingOtp': { en: 'Awaiting verification', 'zh-CN': '待验证', 'zh-Hant': '待驗證' },
        'webbook.status.pendingStaff': { en: 'Created from Web', 'zh-CN': '网上预约待确认', 'zh-Hant': '網上預約待確認' },
        'webbook.status.pendingArrange': { en: 'Arrange by front desk', 'zh-CN': '待前台安排', 'zh-Hant': '待前台安排' },
        'webbook.timeTbc': { en: 'Time TBC', 'zh-CN': '时间待定', 'zh-Hant': '時間待定' },
        'webbook.sess.am': { en: 'AM', 'zh-CN': '上午', 'zh-Hant': '上午' },
        'webbook.sess.pm': { en: 'PM', 'zh-CN': '下午', 'zh-Hant': '下午' },
        'webbook.sess.night': { en: 'Night', 'zh-CN': '晚间', 'zh-Hant': '晚間' },
        'webbook.arrangeHint': { en: 'Set a time (Reschedule), then confirm.', 'zh-CN': '请先改期设定时间，再确认。', 'zh-Hant': '請先改期設定時間，再確認。' },
        'webbook.arrangeConfirmBlock': { en: 'Set an appointment time first (Reschedule), then confirm.', 'zh-CN': '请先通过「改期」设定预约时间，再确认。', 'zh-Hant': '請先透過「改期」設定預約時間，再確認。' },
        'webbook.waMsgArrange': {
            en: 'Hi {NAME}, regarding your appointment request on {DATE}. Our team will contact you to arrange a time. — Joyful Smile',
            'zh-CN': '您好 {NAME}，关于您 {DATE} 的预约申请，我们将尽快联系您安排时间。— Joyful Smile',
            'zh-Hant': '您好 {NAME}，關於您 {DATE} 的預約申請，我們將盡快聯絡您安排時間。— Joyful Smile'
        },
        'webbook.status.confirmed': { en: 'Confirmed', 'zh-CN': '已确认', 'zh-Hant': '已確認' },
        'webbook.status.cancelled': { en: 'Cancelled', 'zh-CN': '已取消', 'zh-Hant': '已取消' },
        'webbook.status.expired': { en: 'Expired', 'zh-CN': '已过期', 'zh-Hant': '已過期' },
        'webbook.count': { en: '{N} booking(s)', 'zh-CN': '{N} 条预约', 'zh-Hant': '{N} 筆預約' },
        'webbook.badgeAria': { en: 'Pending web bookings', 'zh-CN': '待处理网上预约', 'zh-Hant': '待處理網上預約' },
        'webbook.clinicScope': { en: 'Web bookings · {CLINIC}', 'zh-CN': '网上预约 · {CLINIC}', 'zh-Hant': '網上預約 · {CLINIC}' },
        'webbook.clinicAll': { en: 'All clinics', 'zh-CN': '全部诊所', 'zh-Hant': '全部診所' },
        'webbook.empty': { en: 'No web bookings in this period.', 'zh-CN': '此期间没有网上预约。', 'zh-Hant': '此期間沒有網上預約。' },
        'webbook.loading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'webbook.selectRow': { en: 'Select a booking below', 'zh-CN': '请在下方选择一条预约', 'zh-Hant': '請在下方選擇一筆預約' },
        'webbook.act.confirm': { en: 'Confirm', 'zh-CN': '确认', 'zh-Hant': '確認' },
        'webbook.act.reschedule': { en: 'Reschedule', 'zh-CN': '改期', 'zh-Hant': '改期' },
        'webbook.act.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'webbook.act.link': { en: 'Link patient', 'zh-CN': '关联患者', 'zh-Hant': '關聯病人' },
        'webbook.act.whatsapp': { en: 'WhatsApp', 'zh-CN': 'WhatsApp', 'zh-Hant': 'WhatsApp' },
        'webbook.act.calendar': { en: 'View calendar', 'zh-CN': '查看日历', 'zh-Hant': '查看日曆' },
        'webbook.confirmPrompt': { en: 'Confirm this web booking?', 'zh-CN': '确认此网上预约？', 'zh-Hant': '確認此網上預約？' },
        'webbook.cancelPrompt': { en: 'Cancel this web booking?', 'zh-CN': '取消此网上预约？', 'zh-Hant': '取消此網上預約？' },
        'webbook.noPhone': { en: 'No phone number on file.', 'zh-CN': '没有电话号码。', 'zh-Hant': '沒有電話號碼。' },
        'webbook.waMsg': {
            en: 'Hi {NAME}, regarding your online appointment on {DATE} at {TIME}. — Joyful Smile',
            'zh-CN': '您好 {NAME}，关于您 {DATE} {TIME} 的网上预约。— Joyful Smile',
            'zh-Hant': '您好 {NAME}，關於您 {DATE} {TIME} 的網上預約。— Joyful Smile'
        },
        'webbook.sub.bookings': { en: 'Bookings', 'zh-CN': '预约列表', 'zh-Hant': '預約清單' },
        'webbook.sub.roster': { en: 'Doctor Roster', 'zh-CN': '医生排班', 'zh-Hant': '醫生排班' },
        'webbook.roster.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'webbook.roster.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'webbook.roster.mode': { en: 'Roster mode', 'zh-CN': '排班模式', 'zh-Hant': '排班模式' },
        'webbook.roster.modePattern': { en: 'Pattern (weekly)', 'zh-CN': '规律排班', 'zh-Hant': '規律排班' },
        'webbook.roster.modeManual': { en: 'Manual month', 'zh-CN': '按月手动', 'zh-Hant': '按月手動' },
        'webbook.roster.modeExclusive': {
            en: 'Use either weekly pattern or manual month — only the selected mode is saved online; the other panel stays visible but disabled.',
            'zh-CN': '规律排班与按月手动只能二选一；仅保存当前所选模式到系统，另一项面板保留但变灰不可编辑。',
            'zh-Hant': '規律排班與按月手動只能二選一；僅儲存目前所選模式到系統，另一項面板保留但變灰不可編輯。'
        },
        'webbook.roster.saveBothWarn': {
            en: 'Both weekly pattern and manual dates are set. Only "{mode}" will be saved online — the other will not be used for booking. Continue?',
            'zh-CN': '规律排班与手动日期均已设置。仅“{mode}”会保存到系统用于预约，另一项不会生效。是否继续？',
            'zh-Hant': '規律排班與手動日期均已設定。僅「{mode}」會儲存到系統用於預約，另一項不會生效。是否繼續？'
        },
        'webbook.roster.savedPattern': {
            en: 'Weekly pattern saved for online booking. Manual dates kept on screen only.',
            'zh-CN': '规律排班已保存用于网上预约。手动日期仅保留在画面上。',
            'zh-Hant': '規律排班已儲存用於網上預約。手動日期僅保留在畫面上。'
        },
        'webbook.roster.savedManual': {
            en: 'Manual dates saved for online booking. Weekly pattern kept on screen only.',
            'zh-CN': '手动日期已保存用于网上预约。规律排班仅保留在画面上。',
            'zh-Hant': '手動日期已儲存用於網上預約。規律排班僅保留在畫面上。'
        },
        'webbook.roster.mon': { en: 'Mon', 'zh-CN': '一', 'zh-Hant': '一' },
        'webbook.roster.tue': { en: 'Tue', 'zh-CN': '二', 'zh-Hant': '二' },
        'webbook.roster.wed': { en: 'Wed', 'zh-CN': '三', 'zh-Hant': '三' },
        'webbook.roster.thu': { en: 'Thu', 'zh-CN': '四', 'zh-Hant': '四' },
        'webbook.roster.fri': { en: 'Fri', 'zh-CN': '五', 'zh-Hant': '五' },
        'webbook.roster.sat': { en: 'Sat', 'zh-CN': '六', 'zh-Hant': '六' },
        'webbook.roster.sun': { en: 'Sun', 'zh-CN': '日', 'zh-Hant': '日' },
        'webbook.roster.onDuty': { en: 'On duty', 'zh-CN': '值班', 'zh-Hant': '值班' },
        'webbook.roster.altWk': { en: 'Alt wk', 'zh-CN': '隔周', 'zh-Hant': '隔週' },
        'webbook.roster.sessAm': { en: 'AM', 'zh-CN': '上午', 'zh-Hant': '上午' },
        'webbook.roster.sessPm': { en: 'PM', 'zh-CN': '下午', 'zh-Hant': '下午' },
        'webbook.roster.sessNight': { en: 'Night', 'zh-CN': '晚间', 'zh-Hant': '晚間' },
        'webbook.roster.manualSessions': { en: 'Sessions for', 'zh-CN': '时段：', 'zh-Hant': '時段：' },
        'webbook.roster.removeDay': { en: 'Remove day', 'zh-CN': '取消该日', 'zh-Hant': '取消該日' },
        'webbook.roster.anchor': { en: 'Anchor week (Week A starts)', 'zh-CN': 'A周起始日', 'zh-Hant': 'A週起始日' },
        'webbook.roster.patternHint': {
            en: 'Tick On duty for weekly days. Choose AM / PM / Night sessions per day. Tick Alt wk on a day to make only that weekday alternate (A/B weeks). *PM ends 18:30 on Sat/Sun and red public holidays.',
            'zh-CN': '勾选值班日为每周上班。按日选择上午/下午/晚间时段。勾选隔周则仅该星期几改为隔周（A/B周）。*周末及公众假期下午至18:30。',
            'zh-Hant': '勾選值班日為每週上班。按日選擇上午/下午/晚間時段。勾選隔週則僅該星期幾改為隔週（A/B週）。*週末及公眾假期下午至18:30。'
        },
        'webbook.roster.manualHint': {
            en: 'Click dates to toggle on-duty days. Click an on-duty date again to edit AM / PM / Night sessions.',
            'zh-CN': '点击日期切换值班。再次点击已选值班日可编辑上午/下午/晚间时段。',
            'zh-Hant': '點擊日期切換值班。再次點擊已選值班日可編輯上午/下午/晚間時段。'
        },
        'webbook.roster.phLegend': {
            en: 'Red shading = HK public holiday (hover for name).',
            'zh-CN': '红色底色 = 香港公众假期（悬停查看名称）。',
            'zh-Hant': '紅色底色 = 香港公眾假期（懸停查看名稱）。'
        },
        'webbook.roster.publicHoliday': { en: 'Public holiday', 'zh-CN': '公众假期', 'zh-Hant': '公眾假期' },
        'webbook.roster.copyMonth': { en: 'Copy from previous month', 'zh-CN': '复制上月', 'zh-Hant': '複製上月' },
        'webbook.roster.clearMonth': { en: 'Clear this month', 'zh-CN': '清除本月', 'zh-Hant': '清除本月' },
        'webbook.roster.save': { en: 'Save roster', 'zh-CN': '保存排班', 'zh-Hant': '儲存排班' },
        'webbook.roster.saved': { en: 'Roster saved.', 'zh-CN': '排班已保存。', 'zh-Hant': '排班已儲存。' },
        'webbook.roster.saving': { en: 'Saving…', 'zh-CN': '保存中…', 'zh-Hant': '儲存中…' },
        'webbook.roster.loading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'webbook.roster.loadErr': { en: 'Could not load roster.', 'zh-CN': '无法加载排班。', 'zh-Hant': '無法載入排班。' },
        'webbook.roster.saveErr': { en: 'Save failed.', 'zh-CN': '保存失败。', 'zh-Hant': '儲存失敗。' },
        'webbook.roster.sessionSettingsTitle': {
            en: 'Session times & slot interval',
            'zh-CN': '时段与预约间隔',
            'zh-Hant': '時段與預約間隔'
        },
        'webbook.roster.sessionSettingsSub': {
            en: 'Per clinic + doctor. Defaults shown until you save a custom setup.',
            'zh-CN': '按诊所及医生个别设定。未储存前显示系统默认值。',
            'zh-Hant': '按診所及醫生個別設定。未儲存前顯示系統預設值。'
        },
        'webbook.roster.sessionSettingsHint': {
            en: 'Saved with roster below. Patient booking page uses these windows for available time slots.',
            'zh-CN': '与下方排班一并保存。病人网上预约页会按此时段产生可选时间。',
            'zh-Hant': '與下方排班一併儲存。病人網上預約頁會按此時段產生可選時間。'
        },
        'webbook.roster.timeStart': { en: 'Start', 'zh-CN': '开始', 'zh-Hant': '開始' },
        'webbook.roster.timeEnd': { en: 'End', 'zh-CN': '结束', 'zh-Hant': '結束' },
        'webbook.roster.pmEndWeekday': { en: 'End (weekday)', 'zh-CN': '结束（平日）', 'zh-Hant': '結束（平日）' },
        'webbook.roster.pmEndWeekend': { en: 'End (Sat/Sun & PH)', 'zh-CN': '结束（六日及公众假期）', 'zh-Hant': '結束（六日及公眾假期）' },
        'webbook.roster.slotInterval': { en: 'Appointment interval', 'zh-CN': '预约间隔', 'zh-Hant': '預約間隔' },
        'webbook.roster.sessionTimeInvalid': {
            en: '{PERIOD}: start time must be before end time.',
            'zh-CN': '{PERIOD}：开始时间必须早于结束时间。',
            'zh-Hant': '{PERIOD}：開始時間必須早於結束時間。'
        },
        'webbook.roster.savedSessionSettings': {
            en: 'Session times and interval saved.',
            'zh-CN': '时段与预约间隔已保存。',
            'zh-Hant': '時段與預約間隔已儲存。'
        },
        'appt.queueHead': { en: '🏥 Current Queue', 'zh-CN': '🏥 当前队列', 'zh-Hant': '🏥 目前候診' },
        'appt.queueHint': {
            en: 'Drag rows to reorder who goes in to see the doctor (order is saved). Double-click a row (outside buttons) to edit patient information.',
            'zh-CN': '拖动行可重排就诊顺序（会保存）。双击行（按钮外）可编辑患者资料。',
            'zh-Hant': '拖曳列可重排看診順序（會儲存）。雙擊列（按鈕外）可編輯病人資料。'
        },
        'appt.queue.refresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'appt.queue.updatedAt': { en: 'Updated {T}', 'zh-CN': '已更新 {T}', 'zh-Hant': '已更新 {T}' },
        'appt.queue.updatedNever': { en: 'Not refreshed yet', 'zh-CN': '尚未刷新', 'zh-Hant': '尚未重新整理' },
        'appt.queueTh.no': { en: 'No.', 'zh-CN': '序号', 'zh-Hant': '序號' },
        'appt.queueTh.patNo': { en: 'Patient No.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'appt.queueTh.name': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'appt.queueTh.treatment': { en: 'Treatment', 'zh-CN': '治疗', 'zh-Hant': '治療' },
        'appt.queueTh.alert': { en: 'Alert', 'zh-CN': '警示', 'zh-Hant': '警示' },
        'appt.queueTh.time': { en: 'Appt Time', 'zh-CN': '预约时间', 'zh-Hant': '預約時間' },
        'appt.queueTh.duration': { en: 'Duration', 'zh-CN': '时长', 'zh-Hant': '時長' },
        'appt.queueTh.arrived': { en: 'Arrived', 'zh-CN': '到达', 'zh-Hant': '到達' },
        'appt.queueTh.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'appt.queueTh.billStatus': { en: 'Bill Status', 'zh-CN': '账单状态', 'zh-Hant': '帳單狀態' },
        'appt.queueTh.actions': { en: 'Actions', 'zh-CN': '操作', 'zh-Hant': '操作' },
        'appt.todayFor': { en: 'Appointments for', 'zh-CN': '预约于', 'zh-Hant': '預約於' },
        'appt.addAppt': { en: '+ Add Appointment', 'zh-CN': '+ 添加预约', 'zh-Hant': '+ 新增預約' },
        'appt.printList': { en: '🖨️ Print List', 'zh-CN': '🖨️ 打印列表', 'zh-Hant': '🖨️ 列印清單' },
        'appt.todayTh.time': { en: 'Time', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'appt.todayTh.patNo': { en: 'Patient No.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'appt.todayTh.name': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'appt.todayTh.treatment': { en: 'Treatment', 'zh-CN': '治疗', 'zh-Hant': '治療' },
        'appt.todayTh.alert': { en: 'Alert', 'zh-CN': '警示', 'zh-Hant': '警示' },
        'appt.todayTh.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'appt.todayTh.duration': { en: 'Duration', 'zh-CN': '时长', 'zh-Hant': '時長' },
        'appt.todayTh.status': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'appt.todayTh.action': { en: 'Action', 'zh-CN': '操作', 'zh-Hant': '操作' },
        'appt.walkinHint': {
            en: '💡 Walk-ins without a patient number: use New Patient to register, then Check In to move to the queue. Double-click a row for the same action.',
            'zh-CN': '💡 无患者编号的临时患者：请用「新建患者」登记，再「签到」进入队列。双击行同样可操作。',
            'zh-Hant': '💡 無病人編號的臨時患者：請用「新增病人」登記，再「簽到」進入候診。雙擊列同樣可操作。'
        },
        'appt.walkinHintHtml': {
            en: '💡 Walk-ins without a patient number: use <strong>New Patient</strong> to register, then <strong>Check In</strong> to move to the queue. Double-click a row for the same action.',
            'zh-CN': '💡 无患者编号的临时患者：请用<strong>新建患者</strong>登记，再<strong>签到</strong>进入队列。双击行同样可操作。',
            'zh-Hant': '💡 無病人編號的臨時患者：請用<strong>新增病人</strong>登記，再<strong>簽到</strong>進入候診。雙擊列同樣可操作。'
        },
        'appt.calWeekly': { en: 'Weekly', 'zh-CN': '按周', 'zh-Hant': '按週' },
        'appt.calMonthly': { en: 'Monthly', 'zh-CN': '按月', 'zh-Hant': '按月' },
        'appt.calToday': { en: 'Today', 'zh-CN': '今天', 'zh-Hant': '今天' },
        'appt.ph.defaultName': { en: 'Public holiday', 'zh-CN': '公众假期', 'zh-Hant': '公眾假期' },
        'appt.calShowDoctors': { en: 'Show doctors', 'zh-CN': '显示医生', 'zh-Hant': '顯示醫生' },
        'appt.calAll': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'appt.calNone': { en: 'None', 'zh-CN': '无', 'zh-Hant': '無' },
        'appt.calDoctorColours': { en: 'Doctor colours', 'zh-CN': '医生颜色', 'zh-Hant': '醫生顏色' },
        'appt.calDoctorColoursTitle': { en: 'Assign colours to each doctor', 'zh-CN': '为每位医生指定颜色', 'zh-Hant': '為每位醫生指定顏色' },
        'appt.cal.dragMoveHint': {
            en: 'Tip: Drag an appointment card to another day/time slot to move it.',
            'zh-CN': '提示：可将预约卡片拖到其他日期/时段以改期。',
            'zh-Hant': '提示：可將預約卡片拖到其他日期/時段以改期。'
        },
        'appt.cal.undo': { en: 'Undo', 'zh-CN': '撤销', 'zh-Hant': '復原' },
        'appt.cal.redo': { en: 'Redo', 'zh-CN': '重做', 'zh-Hant': '重做' },
        'appt.cal.undoTitle': { en: 'Undo last calendar change (Ctrl+Z)', 'zh-CN': '撤销上一次日历更改（Ctrl+Z）', 'zh-Hant': '復原上一次日曆更改（Ctrl+Z）' },
        'appt.cal.redoTitle': { en: 'Redo last undone change (Ctrl+Y)', 'zh-CN': '重做上一次撤销（Ctrl+Y）', 'zh-Hant': '重做上一次復原（Ctrl+Y）' },
        'appt.cal.undoShortcut': { en: 'Ctrl+Z', 'zh-CN': 'Ctrl+Z', 'zh-Hant': 'Ctrl+Z' },
        'appt.cal.redoShortcut': { en: 'Ctrl+Y', 'zh-CN': 'Ctrl+Y', 'zh-Hant': 'Ctrl+Y' },
        'appt.cal.histEmpty': { en: 'No calendar changes yet.', 'zh-CN': '尚未有日历更改。', 'zh-Hant': '尚未有日曆更改。' },
        'appt.cal.histSomeone': { en: 'Appointment', 'zh-CN': '预约', 'zh-Hant': '預約' },
        'appt.cal.histMoved': { en: '{NAME}: {FROM} → {TO}', 'zh-CN': '{NAME}：{FROM} → {TO}', 'zh-Hant': '{NAME}：{FROM} → {TO}' },
        'appt.cal.histResized': { en: '{NAME}: {FROM} → {TO}', 'zh-CN': '{NAME}：{FROM} → {TO}', 'zh-Hant': '{NAME}：{FROM} → {TO}' },
        'appt.cal.histEdited': { en: '{NAME}: edited {SLOT}', 'zh-CN': '{NAME}：已编辑 {SLOT}', 'zh-Hant': '{NAME}：已編輯 {SLOT}' },
        'appt.cal.histDeleted': { en: '{NAME}: deleted {SLOT}', 'zh-CN': '{NAME}：已删除 {SLOT}', 'zh-Hant': '{NAME}：已刪除 {SLOT}' },
        'appt.cal.histBulkMoved': { en: '{N} appointments: {FROM} → {TO}', 'zh-CN': '{N} 个预约：{FROM} → {TO}', 'zh-Hant': '{N} 個預約：{FROM} → {TO}' },
        'appt.cal.histUndo': { en: 'Undo · {DETAIL}', 'zh-CN': '撤销 · {DETAIL}', 'zh-Hant': '復原 · {DETAIL}' },
        'appt.cal.histRedo': { en: 'Redo · {DETAIL}', 'zh-CN': '重做 · {DETAIL}', 'zh-Hant': '重做 · {DETAIL}' },
        'appt.cal.couldUndo': { en: 'Could not undo: {MSG}', 'zh-CN': '无法撤销：{MSG}', 'zh-Hant': '無法復原：{MSG}' },
        'appt.cal.couldRedo': { en: 'Could not redo: {MSG}', 'zh-CN': '无法重做：{MSG}', 'zh-Hant': '無法重做：{MSG}' },
        'appt.cal.more': { en: '+{N} more', 'zh-CN': '+{N} 更多', 'zh-Hant': '+{N} 更多' },
        'appt.cal.noApptsDay': { en: 'No appointments', 'zh-CN': '没有预约', 'zh-Hant': '沒有預約' },
        'appt.cal.noRemarks': { en: 'No remarks', 'zh-CN': '无备注', 'zh-Hant': '沒有備注' },
        'appt.cal.editRemarks': { en: 'Edit remarks', 'zh-CN': '编辑备注', 'zh-Hant': '編輯備注' },
        'appt.cal.dpiPatientBtn': { en: '👤 Patient File', 'zh-CN': '👤 病人档案', 'zh-Hant': '👤 病人檔案' },
        'appt.cal.dpiConsultBtn': { en: '📋 Consultation', 'zh-CN': '📋 诊症', 'zh-Hant': '📋 診症' },
        'appt.cal.dpiBillBtn': { en: '💲 Billing', 'zh-CN': '💲 账单', 'zh-Hant': '💲 帳單' },
        'appt.cal.dpiDeleteBtn': { en: 'Delete appointment', 'zh-CN': '删除预约', 'zh-Hant': '刪除預約' },
        'appt.cal.popupTitle': { en: '📋 Appointment', 'zh-CN': '📋 预约', 'zh-Hant': '📋 預約' },
        'appt.cal.popupLocked': { en: '🔒 Locked — pinned to this time slot', 'zh-CN': '🔒 已锁定 — 固定在此时段', 'zh-Hant': '🔒 已鎖定 — 固定在此時段' },
        'appt.cal.popupWalkin': { en: '✨ Walk-in / New Patient — not yet linked to a record', 'zh-CN': '✨ 即场 / 新患者 — 尚未关联档案', 'zh-Hant': '✨ 即場 / 新病人 — 尚未關聯檔案' },
        'appt.cal.popupPatient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'appt.cal.popupNo': { en: 'No.', 'zh-CN': '编号', 'zh-Hant': '編號' },
        'appt.cal.popupDob': { en: 'DOB', 'zh-CN': '出生日期', 'zh-Hant': '出生日期' },
        'appt.cal.popupDate': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'appt.cal.popupTime': { en: 'Time', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'appt.cal.popupTreatment': { en: 'Treatment', 'zh-CN': '治疗', 'zh-Hant': '治療' },
        'appt.cal.popupStatus': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'appt.cal.popupRemarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'appt.cal.popupEdit': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'appt.cal.popupUnlock': { en: '🔓 Unlock', 'zh-CN': '🔓 解锁', 'zh-Hant': '🔓 解鎖' },
        'appt.cal.popupLock': { en: '🔒 Lock', 'zh-CN': '🔒 锁定', 'zh-Hant': '🔒 鎖定' },
        'appt.cal.popupCheckIn': { en: 'Check In', 'zh-CN': '签到', 'zh-Hant': '簽到' },
        'appt.cal.cardWalkin': { en: 'Walk-in', 'zh-CN': '即场', 'zh-Hant': '即場' },
        'appt.cal.lockPinTitle': { en: 'Lock — pin to this time slot', 'zh-CN': '锁定 — 固定在此时段', 'zh-Hant': '鎖定 — 固定在此時段' },
        'appt.cal.lockUnlockTitle': { en: 'Unlock — allow move & delete', 'zh-CN': '解锁 — 允许移动和删除', 'zh-Hant': '解鎖 — 允許移動和刪除' },
        'appt.cal.lockAriaLock': { en: 'Lock appointment', 'zh-CN': '锁定预约', 'zh-Hant': '鎖定預約' },
        'appt.cal.lockAriaUnlock': { en: 'Unlock appointment', 'zh-CN': '解锁预约', 'zh-Hant': '解鎖預約' },
        'appt.cal.settingsBtnTitle': { en: 'Calendar settings', 'zh-CN': '日历设置', 'zh-Hant': '日曆設定' },
        'appt.cal.miniCalBtnTitle': { en: 'Mini calendar / jump to date', 'zh-CN': '迷你日历 / 跳转日期', 'zh-Hant': '迷你日曆 / 跳轉日期' },
        'appt.cal.settingsTitle': { en: '⚙️ Calendar Settings', 'zh-CN': '⚙️ 日历设置', 'zh-Hant': '⚙️ 日曆設定' },
        'appt.cal.timeInterval': { en: 'Time Interval', 'zh-CN': '时间间隔', 'zh-Hant': '時間間隔' },
        'appt.cal.startTimeLabel': { en: 'Start Time', 'zh-CN': '开始时间', 'zh-Hant': '開始時間' },
        'appt.cal.endTimeLabel': { en: 'End Time', 'zh-CN': '结束时间', 'zh-Hant': '結束時間' },
        'appt.cal.rowHeight': { en: 'Row Height', 'zh-CN': '行高', 'zh-Hant': '行高' },
        'appt.cal.rowFontScale': { en: 'Row Font Scale', 'zh-CN': '行字体缩放', 'zh-Hant': '行字體縮放' },
        'appt.cal.rowFontColor': { en: 'Row Font Color', 'zh-CN': '行字体颜色', 'zh-Hant': '行字體顏色' },
        'appt.cal.rowFontScale75': { en: '75% — extra small', 'zh-CN': '75% — 特小', 'zh-Hant': '75% — 特小' },
        'appt.cal.rowFontScale85': { en: '85% — small', 'zh-CN': '85% — 小', 'zh-Hant': '85% — 小' },
        'appt.cal.rowFontScale100': { en: '100% — default', 'zh-CN': '100% — 默认', 'zh-Hant': '100% — 預設' },
        'appt.cal.rowFontScale110': { en: '110% — large', 'zh-CN': '110% — 大', 'zh-Hant': '110% — 大' },
        'appt.cal.rowFontScale120': { en: '120% — extra large', 'zh-CN': '120% — 特大', 'zh-Hant': '120% — 特大' },
        'appt.cal.rowFontScale135': { en: '135% — maximum', 'zh-CN': '135% — 最大', 'zh-Hant': '135% — 最大' },
        'appt.cal.rowFontColorDefault': { en: 'Default (theme colors)', 'zh-CN': '默认（主题色）', 'zh-Hant': '預設（主題色）' },
        'appt.cal.rowFontColorDeepBluePurple': { en: 'Deep blue-purple', 'zh-CN': '深藍紫色', 'zh-Hant': '深藍紫色' },
        'appt.cal.rowFontColorNavy': { en: 'Navy blue', 'zh-CN': '海军蓝', 'zh-Hant': '海軍藍' },
        'appt.cal.rowFontColorBlack': { en: 'Near black', 'zh-CN': '近黑色', 'zh-Hant': '近黑色' },
        'appt.cal.rowFontColorForest': { en: 'Forest green', 'zh-CN': '墨绿色', 'zh-Hant': '墨綠色' },
        'appt.cal.rowFontColorBurgundy': { en: 'Burgundy', 'zh-CN': '酒红色', 'zh-Hant': '酒紅色' },
        'appt.cal.drColoursLabel': { en: 'Doctor colours (weekly & monthly views)', 'zh-CN': '医生颜色（周/月视图）', 'zh-Hant': '醫生顏色（週/月檢視）' },
        'appt.cal.drColoursHint': { en: 'Pick a colour per doctor so multiple doctors on the same day are easy to spot. Click a preset or use the colour wheel.', 'zh-CN': '为每位医生选择颜色，便于在同日区分。可点预设或使用调色盘。', 'zh-Hant': '為每位醫生選擇顏色，便於在同日區分。可點預設或使用調色盤。' },
        'appt.cal.applyRefresh': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'appt.cal.endAfterStart': { en: 'End time must be after start time.', 'zh-CN': '结束时间须晚于开始时间。', 'zh-Hant': '結束時間須晚於開始時間。' },
        'appt.cal.noDoctorsHint': { en: 'Add doctors in Configuration, or book appointments with a doctor assigned.', 'zh-CN': '请在配置中添加医生，或预约时指定医生。', 'zh-Hant': '請在設定中新增醫生，或預約時指定醫生。' },
        'appt.cal.intervalMin': { en: '{N} min', 'zh-CN': '{N} 分钟', 'zh-Hant': '{N} 分鐘' },
        'appt.cal.slotExtraCompact': { en: 'Extra-compact (12 px)', 'zh-CN': '超紧凑 (12 px)', 'zh-Hant': '超緊湊 (12 px)' },
        'appt.cal.slotMoreCompact': { en: 'More compact (14 px)', 'zh-CN': '更紧凑 (14 px)', 'zh-Hant': '更緊湊 (14 px)' },
        'appt.cal.slotCompact': { en: 'Compact (16 px)', 'zh-CN': '紧凑 (16 px)', 'zh-Hant': '緊湊 (16 px)' },
        'appt.cal.slotNormal': { en: 'Normal (20 px)', 'zh-CN': '标准 (20 px)', 'zh-Hant': '標準 (20 px)' },
        'appt.cal.slotComfortable': { en: 'Comfortable (24 px)', 'zh-CN': '舒适 (24 px)', 'zh-Hant': '舒適 (24 px)' },
        'appt.cal.slotSpacious': { en: 'Spacious (32 px)', 'zh-CN': '宽松 (32 px)', 'zh-Hant': '寬鬆 (32 px)' },
        'appt.cal.jumpToday': { en: 'Jump to Today', 'zh-CN': '跳转到今天', 'zh-Hant': '跳轉到今天' },
        'appt.cal.resizeHint': { en: 'Drag bottom edge to resize', 'zh-CN': '拖动底边调整时长', 'zh-Hant': '拖動底邊調整時長' },
        'appt.cal.lockUpdateFail': { en: 'Could not update lock: {MSG}', 'zh-CN': '无法更新锁定：{MSG}', 'zh-Hant': '無法更新鎖定：{MSG}' },
        'appt.cal.couldReschedule': { en: 'Could not reschedule: {MSG}', 'zh-CN': '无法改期：{MSG}', 'zh-Hant': '無法改期：{MSG}' },
        'appt.cal.rescheduledToast': { en: 'Moved to {TIME}', 'zh-CN': '已移动到 {TIME}', 'zh-Hant': '已移動到 {TIME}' },

        'cal.doctor.noDoctor': { en: 'No doctor', 'zh-CN': '无医生', 'zh-Hant': '無醫生' },
        'cal.doctor.legendEmpty': { en: 'No doctors — assign a doctor on appointments or configure staff.', 'zh-CN': '无医生 — 请在预约时指定医生或在配置中添加。', 'zh-Hant': '無醫生 — 請在預約時指定醫生或在設定中新增。' },
        'cal.doctor.filterCalendarTitle': { en: 'Show or hide {NAME} on the calendar', 'zh-CN': '在日历上显示或隐藏 {NAME}', 'zh-Hant': '在日曆上顯示或隱藏 {NAME}' },
        'cal.doctor.filterListTitle': { en: 'Show or hide {NAME} on this list', 'zh-CN': '在此列表显示或隐藏 {NAME}', 'zh-Hant': '在此清單顯示或隱藏 {NAME}' },
        'cal.doctor.filterShowAria': { en: 'Show {NAME}', 'zh-CN': '显示 {NAME}', 'zh-Hant': '顯示 {NAME}' },
        'cal.doctor.changeColourTitle': { en: 'Change colour for {NAME}', 'zh-CN': '更改 {NAME} 的颜色', 'zh-Hant': '更改 {NAME} 的顏色' },
        'cal.doctor.rowDotAria': { en: 'Doctor: {NAME}', 'zh-CN': '医生：{NAME}', 'zh-Hant': '醫生：{NAME}' },
        'cal.doctor.colorsEmpty': { en: 'Configure doctors under Configuration, or assign a doctor when booking.', 'zh-CN': '请在配置中添加医生，或在预约时指定医生。', 'zh-Hant': '請在設定中新增醫生，或在預約時指定醫生。' },
        'cal.doctor.modalTitle': { en: 'Doctor colours', 'zh-CN': '医生颜色', 'zh-Hant': '醫生顏色' },
        'cal.doctor.modalHint': { en: 'Each doctor gets a colour on the weekly and monthly calendars (like Google Calendar). Your choices are saved for the clinic and restored after re-login.', 'zh-CN': '每位医生在周历和月历上有专属颜色（类似 Google Calendar）。所选颜色会保存并在重新登录后恢复。', 'zh-Hant': '每位醫生在週曆和月曆上有專屬顏色（類似 Google Calendar）。所選顏色會儲存並在重新登入後恢復。' },
        'cal.doctor.done': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'cal.doctor.resetBtn': { en: 'Reset doctor colours', 'zh-CN': '重置医生颜色', 'zh-Hant': '重設醫生顏色' },
        'cal.doctor.resetHint': { en: 'Clears saved picks and restores default preview colours.', 'zh-CN': '清除已保存的颜色，恢复默认预览色。', 'zh-Hant': '清除已儲存的顏色，恢復預設預覽色。' },
        'cal.doctor.resetConfirm': { en: 'Reset all saved doctor colours? You can assign new colours afterward.', 'zh-CN': '确定重置所有已保存的医生颜色？之后可重新指定。', 'zh-Hant': '確定重設所有已儲存的醫生顏色？之後可重新指定。' },

        'appt.today.btnNewPatient': { en: 'New Patient', 'zh-CN': '新建患者', 'zh-Hant': '新增病人' },
        'appt.today.btnCheckIn': { en: 'Check In', 'zh-CN': '签到', 'zh-Hant': '簽到' },
        'appt.today.btnEdit': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'appt.today.remarksDblClickHint': {
            en: 'Double-click to edit remarks',
            'zh-CN': '双击编辑备注',
            'zh-Hant': '雙擊編輯備註'
        },
        'appt.today.btnNoShow': { en: 'No Show', 'zh-CN': '爽约', 'zh-Hant': '失約' },
        'appt.today.btnRemove': { en: 'Remove', 'zh-CN': '移除', 'zh-Hant': '移除' },
        'appt.today.confirmCheckIn': { en: 'Check in {NAME} now?', 'zh-CN': '现在为 {NAME} 签到？', 'zh-Hant': '現在為 {NAME} 簽到？' },
        'appt.today.thisPatient': { en: 'this patient', 'zh-CN': '此患者', 'zh-Hant': '此病人' },
        'appt.today.regNotAvailable': { en: 'Patient registration is not available.', 'zh-CN': '患者登记功能不可用。', 'zh-Hant': '病人登記功能不可用。' },
        'appt.today.regLinkFail': { en: 'Patient saved but could not link to appointment: {MSG}', 'zh-CN': '患者已保存但无法关联预约：{MSG}', 'zh-Hant': '病人已儲存但無法關聯預約：{MSG}' },
        'appt.today.regLinkOk': { en: 'Patient registered (No. {NO}).\nYou can now use Check In to add them to the queue.', 'zh-CN': '患者已登记（编号 {NO}）。\n现在可使用「签到」将其加入队列。', 'zh-Hant': '病人已登記（編號 {NO}）。\n現在可使用「簽到」將其加入候診。' },
        'appt.today.registerWalkinFirst': { en: 'Please register this walk-in patient first (New Patient).', 'zh-CN': '请先登记此即场患者（新建患者）。', 'zh-Hant': '請先登記此即場病人（新增病人）。' },
        'appt.today.printDailyTitle': { en: '📋 {CLINIC} – Daily Appointment List', 'zh-CN': '📋 {CLINIC} – 每日预约列表', 'zh-Hant': '📋 {CLINIC} – 每日預約清單' },
        'appt.today.printSubtitle': { en: '{DATE}  |  {N} appointment(s)', 'zh-CN': '{DATE}  |  {N} 个预约', 'zh-Hant': '{DATE}  |  {N} 個預約' },
        'appt.today.printFooter': { en: 'Printed on {WHEN}', 'zh-CN': '打印于 {WHEN}', 'zh-Hant': '列印于 {WHEN}' },
        'appt.today.printDocTitle': { en: 'Appointments – {DATE}', 'zh-CN': '预约 – {DATE}', 'zh-Hant': '預約 – {DATE}' },
        'appt.today.popupBlocked': { en: 'Pop-up blocked – please allow pop-ups for this page.', 'zh-CN': '弹窗被阻止 — 请允许此页面的弹窗。', 'zh-Hant': '彈出視窗被阻止 — 請允許此頁面的彈出視窗。' },

        'appt.queue.noPatientLinked': { en: 'No patient linked to this queue entry.', 'zh-CN': '此队列条目未关联患者。', 'zh-Hant': '此候診項目未關聯病人。' },
        'appt.queue.noRecordLinked': { en: 'No patient record is linked to this queue entry.\nRegister the patient first (Today tab: New Patient), or link a patient on the appointment.', 'zh-CN': '此队列条目未关联患者档案。\n请先在「今日」标签登记患者（新建患者），或在预约中关联患者。', 'zh-Hant': '此候診項目未關聯病人檔案。\n請先在「今日」標籤登記病人（新增病人），或在預約中關聯病人。' },
        'appt.queue.confirmRemove': { en: 'Remove {NAME} from queue?', 'zh-CN': '从队列移出 {NAME}？', 'zh-Hant': '從候診移出 {NAME}？' },
        'appt.queue.orderSaveFail': { en: 'Could not save queue order: {MSG}', 'zh-CN': '无法保存队列顺序：{MSG}', 'zh-Hant': '無法儲存候診順序：{MSG}' },
        'appt.queue.remarksTitle': { en: '📝 Appointment remarks', 'zh-CN': '📝 预约备注', 'zh-Hant': '📝 預約備註' },
        'appt.queue.remarksLabel': { en: 'Remarks (saved on this appointment)', 'zh-CN': '备注（保存于此预约）', 'zh-Hant': '備註（儲存于此預約）' },
        'appt.queue.remarksPh': { en: 'Internal notes for this visit, phone hints, recalls…', 'zh-CN': '此次就诊内部备注、电话提示、召回…', 'zh-Hant': '此次就診內部備註、電話提示、召回…' },
        'appt.remarksRich.toolbarAria': { en: 'Remarks text formatting', 'zh-CN': '备注文字格式', 'zh-Hant': '備註文字格式' },
        'appt.remarksRich.size': { en: 'Size', 'zh-CN': '字号', 'zh-Hant': '字號' },
        'appt.remarksRich.style': { en: 'Font', 'zh-CN': '字体', 'zh-Hant': '字體' },
        'appt.remarksRich.color': { en: 'Color', 'zh-CN': '颜色', 'zh-Hant': '顏色' },
        'appt.remarksRich.bold': { en: 'Bold', 'zh-CN': '粗体', 'zh-Hant': '粗體' },
        'appt.remarksRich.italic': { en: 'Italic', 'zh-CN': '斜体', 'zh-Hant': '斜體' },
        'appt.remarksRich.bullets': { en: 'Bullet list', 'zh-CN': '项目符号列表', 'zh-Hant': '項目符號列表' },
        'appt.remarksRich.sizeDefault': { en: 'Size…', 'zh-CN': '字号…', 'zh-Hant': '字號…' },
        'appt.remarksRich.styleDefault': { en: 'Font…', 'zh-CN': '字体…', 'zh-Hant': '字體…' },
        'appt.queue.noName': { en: '(No name)', 'zh-CN': '（无姓名）', 'zh-Hant': '（無姓名）' },
        'appt.msg.error': { en: 'Error: {MSG}', 'zh-CN': '错误：{MSG}', 'zh-Hant': '錯誤：{MSG}' },
        'appt.arFilterAll': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'appt.arFilterUpcoming': { en: '🗓 Upcoming', 'zh-CN': '🗓 即将到来', 'zh-Hant': '🗓 即將到來' },
        'appt.arFilterPast': { en: '✅ Past / Done', 'zh-CN': '✅ 过去 / 已完成', 'zh-Hant': '✅ 過去 / 已完成' },
        'appt.arFilterNoshow': { en: '⚠️ No-show / Failed', 'zh-CN': '⚠️ 爽约 / 失败', 'zh-Hant': '⚠️ 失約 / 失敗' },
        'appt.ar.doctorLabel': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'appt.ar.doctorTitle': { en: 'Show appointments for this doctor only', 'zh-CN': '仅显示该医生的预约', 'zh-Hant': '僅顯示該醫生的預約' },
        'appt.ar.doctorAll': { en: 'All doctors', 'zh-CN': '全部医生', 'zh-Hant': '全部醫生' },
        'appt.ar.clinicAll': { en: 'All clinics', 'zh-CN': '全部诊所', 'zh-Hant': '全部診所' },
        'appt.ar.dateAll': { en: 'All dates', 'zh-CN': '全部日期', 'zh-Hant': '全部日期' },
        'appt.ar.dateFiltered': { en: 'Date: {DATE}', 'zh-CN': '日期：{DATE}', 'zh-Hant': '日期：{DATE}' },
        'appt.arSearchPh': { en: '🔍  Search name, patient no., phone, HKID, email…', 'zh-CN': '🔍  搜索姓名、编号、电话、身份证、电邮…', 'zh-Hant': '🔍  搜尋姓名、編號、電話、身份證、電郵…' },
        'appt.arTh.date': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'appt.arTh.time': { en: 'Time', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'appt.arTh.duration': { en: 'Duration', 'zh-CN': '时长', 'zh-Hant': '時長' },
        'appt.arTh.patNo': { en: 'Pat. No.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'appt.arTh.name': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'appt.arTh.treatment': { en: 'Treatment', 'zh-CN': '治疗', 'zh-Hant': '治療' },
        'appt.arTh.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'appt.arTh.status': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'appt.arTh.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'appt.arEmpty': { en: 'No records found.', 'zh-CN': '未找到记录。', 'zh-Hant': '找不到紀錄。' },
        'appt.recallCalHint': {
            en: '💡 Select a date to load patients with appointments on that day.',
            'zh-CN': '💡 选择日期以加载当天有预约的患者。',
            'zh-Hant': '💡 選擇日期以載入當天有預約的病人。'
        },
        'appt.recallSelectDate': { en: '— select a date —', 'zh-CN': '— 请选择日期 —', 'zh-Hant': '— 請選擇日期 —' },
        'appt.recallSelectAll': { en: '☑ Select All', 'zh-CN': '☑ 全选', 'zh-Hant': '☑ 全選' },
        'appt.recallClear': { en: '☐ Clear', 'zh-CN': '☐ 清除', 'zh-Hant': '☐ 清除' },
        'appt.recallThPick': { en: '☑', 'zh-CN': '☑', 'zh-Hant': '☑' },
        'appt.recallThPatNo': { en: 'Pat. No.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'appt.recallThName': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'appt.recallThPhone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'appt.recallThTreatment': { en: 'Treatment', 'zh-CN': '治疗', 'zh-Hant': '治療' },
        'appt.recallSendVia': { en: 'Send via:', 'zh-CN': '发送方式：', 'zh-Hant': '發送方式：' },
        'appt.recallWa': { en: '💬 WhatsApp', 'zh-CN': '💬 WhatsApp', 'zh-Hant': '💬 WhatsApp' },
        'appt.recallSms': { en: '📱 SMS', 'zh-CN': '📱 短信', 'zh-Hant': '📱 短訊' },
        'appt.recallTwilioWa': {
            en: 'Twilio WhatsApp',
            'zh-CN': 'Twilio WhatsApp',
            'zh-Hant': 'Twilio WhatsApp'
        },
        'appt.recallTwilioSms': {
            en: 'Twilio SMS',
            'zh-CN': 'Twilio 短信',
            'zh-Hant': 'Twilio 短訊'
        },
        'appt.recallTwilioFrom': {
            en: 'Send from (Twilio number)',
            'zh-CN': '发送号码（Twilio）',
            'zh-Hant': '傳送號碼（Twilio）'
        },
        'appt.recallTwilioFromDefault': {
            en: 'Default (Edge secret)',
            'zh-CN': '默认（Edge 密钥）',
            'zh-Hant': '預設（Edge 密鑰）'
        },
        'appt.recallTwilioFromHintDefault': {
            en: 'Default uses Edge secrets (TWILIO_WHATSAPP_FROM / TWILIO_SMS_FROM). Pick a saved number to override.',
            'zh-CN': '默认使用 Edge 密钥（TWILIO_WHATSAPP_FROM / TWILIO_SMS_FROM）。选择已保存号码可覆盖。',
            'zh-Hant': '預設使用 Edge 密鑰（TWILIO_WHATSAPP_FROM / TWILIO_SMS_FROM）。選擇已儲存號碼可覆寫。'
        },
        'appt.recallTwilioFromHintWa': {
            en: 'WhatsApp will send from {FROM}.',
            'zh-CN': 'WhatsApp 将从 {FROM} 发送。',
            'zh-Hant': 'WhatsApp 將從 {FROM} 傳送。'
        },
        'appt.recallTwilioFromHintSms': {
            en: 'SMS will send from {FROM}. Use an SMS-capable number.',
            'zh-CN': '短信将从 {FROM} 发送。请使用可发短信的号码。',
            'zh-Hant': '短訊將從 {FROM} 傳送。請使用可發短訊的號碼。'
        },
        'appt.recallTwilioManageFrom': {
            en: 'Twilio Setup',
            'zh-CN': 'Twilio 设置',
            'zh-Hant': 'Twilio 設定'
        },
        'appt.recallTwilioTpl': {
            en: 'Twilio Content Template',
            'zh-CN': 'Twilio 内容模板',
            'zh-Hant': 'Twilio 內容範本'
        },
        'appt.recallTwilioTplEmpty': {
            en: 'No templates yet — add them in Broadcast → Twilio Setup',
            'zh-CN': '尚无模板 — 请到 群发 → Twilio 设置 中添加',
            'zh-Hant': '尚無範本 — 請到 群發 → Twilio 設定 中新增'
        },
        'appt.recallTwilioTplHint': {
            en: 'SID {SID} · {VARS}',
            'zh-CN': 'SID {SID} · {VARS}',
            'zh-Hant': 'SID {SID} · {VARS}'
        },
        'appt.recall.twilioTplPreviewEmpty': {
            en: 'Select a Twilio content template to preview sample text.',
            'zh-CN': '请选择 Twilio 内容模板以预览示例正文。',
            'zh-Hant': '請選擇 Twilio 內容範本以預覽範例正文。'
        },
        'appt.recall.twilioTplPreviewNote': {
            en: 'Preview uses the template’s preview body (or an auto sample from the variable map). Live WhatsApp text comes from Twilio.',
            'zh-CN': '预览使用模板的预览正文（或按变量映射自动样例）。实际 WhatsApp 正文来自 Twilio。',
            'zh-Hant': '預覽使用範本的預覽正文（或按變數對應自動樣例）。實際 WhatsApp 正文來自 Twilio。'
        },
        'appt.recallTwilioManageTpl': {
            en: 'Twilio Setup',
            'zh-CN': 'Twilio 设置',
            'zh-Hant': 'Twilio 設定'
        },
        'appt.recallTwilioSmsHint': {
            en: 'Twilio SMS needs an SMS-capable From number (not WhatsApp-only). Prefer a number with SMS checked in Twilio Setup, or leave Default and set Edge secret TWILIO_SMS_FROM. Error 21659 usually means the selected From is not SMS-capable on this Twilio account.',
            'zh-CN': 'Twilio 短信需要可发短信的发件号码（不能只用 WhatsApp 号）。请在 Twilio 设置勾选短信，或选 Default 并设置 Edge 密钥 TWILIO_SMS_FROM。错误 21659 通常表示所选 From 在此 Twilio 账户上不能发短信。',
            'zh-Hant': 'Twilio 短訊需要可發短訊的發件號碼（不能只用 WhatsApp 號）。請在 Twilio 設定勾選短訊，或選 Default 並設定 Edge 密鑰 TWILIO_SMS_FROM。錯誤 21659 通常表示所選 From 在此 Twilio 帳戶上不能發短訊。'
        },
        'appt.recallTwilioWaBodyNote': {
            en: 'Read-only: this is the approved Twilio Content Template body (from Twilio Setup / Content Template Builder). Live WhatsApp text is sent by Twilio — it cannot be free-edited here. Change the template in Twilio Setup.',
            'zh-CN': '只读：此处显示已批准的 Twilio 内容模板正文（来自 Twilio 设置 / Content Template Builder）。实际 WhatsApp 文案由 Twilio 发送，不可在此自由编辑。请到 Twilio 设置中更改模板。',
            'zh-Hant': '唯讀：此處顯示已批准的 Twilio 內容範本正文（來自 Twilio 設定 / Content Template Builder）。實際 WhatsApp 文案由 Twilio 傳送，不可在此自由編輯。請到 Twilio 設定中更改範本。'
        },
        'appt.recall.twilioBodyReadonlyPh': {
            en: 'Approved Twilio Content Template body (read-only)',
            'zh-CN': '已批准的 Twilio 内容模板正文（只读）',
            'zh-Hant': '已批准的 Twilio 內容範本正文（唯讀）'
        },
        'appt.recall.twilioBodyEmpty': {
            en: 'No Content Template selected — open Twilio Setup to add a template, then Reload.',
            'zh-CN': '未选择内容模板 — 请到 Twilio 设置添加模板，然后刷新。',
            'zh-Hant': '未選擇內容範本 — 請到 Twilio 設定新增範本，然後重新整理。'
        },
        'appt.recall.twilioCannotSaveBody': {
            en: 'Twilio WhatsApp uses the approved Content Template — it cannot be saved as a free-text template. Edit templates in Twilio Setup.',
            'zh-CN': 'Twilio WhatsApp 使用已批准的内容模板，不能存为自由文本模板。请到 Twilio 设置中编辑模板。',
            'zh-Hant': 'Twilio WhatsApp 使用已批准的內容範本，不能存為自由文本範本。請到 Twilio 設定中編輯範本。'
        },
        'appt.recall.alertNeedTwilioTpl': {
            en: 'Select a Twilio Content Template first (or add one in Broadcast → Twilio Setup).',
            'zh-CN': '请先选择 Twilio 内容模板（或到 群发 → Twilio 设置 中添加）。',
            'zh-Hant': '請先選擇 Twilio 內容範本（或到 群發 → Twilio 設定 中新增）。'
        },
        'appt.recall.alertTwilioApiDown': {
            en: 'Twilio send is unavailable. Ensure AI Helper scripts loaded and Edge twilio-whatsapp is deployed.',
            'zh-CN': '无法使用 Twilio 发送。请确认 AI 助手脚本已加载且已部署 Edge twilio-whatsapp。',
            'zh-Hant': '無法使用 Twilio 傳送。請確認 AI 助手腳本已載入且已部署 Edge twilio-whatsapp。'
        },
        'appt.recall.sendTwilio': {
            en: 'Send via Twilio',
            'zh-CN': '通过 Twilio 发送',
            'zh-Hant': '透過 Twilio 傳送'
        },
        'appt.recall.twilioHint': {
            en: 'Sends from your clinic Twilio number via Supabase Edge. WhatsApp uses the selected Content Template.',
            'zh-CN': '通过 Supabase Edge 用诊所 Twilio 号码发送。WhatsApp 使用所选内容模板。',
            'zh-Hant': '透過 Supabase Edge 用診所 Twilio 號碼傳送。WhatsApp 使用所選內容範本。'
        },
        'appt.recall.twilioTplPreview': {
            en: 'Content template to send',
            'zh-CN': '将发送的内容模板',
            'zh-Hant': '將傳送的內容範本'
        },
        'appt.recall.twilioSending': { en: 'Sending…', 'zh-CN': '发送中…', 'zh-Hant': '傳送中…' },
        'appt.recall.twilioSent': { en: 'Sent', 'zh-CN': '已发送', 'zh-Hant': '已傳送' },
        'appt.recall.twilioFail': {
            en: 'Twilio send failed.',
            'zh-CN': 'Twilio 发送失败。',
            'zh-Hant': 'Twilio 傳送失敗。'
        },
        'appt.recallPlaceholderHint': {
            en: 'WhatsApp uses the same placeholders as appointment reminders',
            'zh-CN': 'WhatsApp 使用与预约提醒相同的占位符',
            'zh-Hant': 'WhatsApp 使用與預約提醒相同的佔位符'
        },
        'appt.recallPlaceholderHintHtml': {
            en: 'Same as appointment WhatsApp: <code>{NAME}</code> <code>{CLINIC}</code> <code>{DATE}</code> <code>{TIME}</code> <code>{DOCTOR}</code> <code>{TREATMENT}</code>',
            'zh-CN': '与预约 WhatsApp 相同：<code>{NAME}</code> <code>{CLINIC}</code> <code>{DATE}</code> <code>{TIME}</code> <code>{DOCTOR}</code> <code>{TREATMENT}</code>',
            'zh-Hant': '與預約 WhatsApp 相同：<code>{NAME}</code> <code>{CLINIC}</code> <code>{DATE}</code> <code>{TIME}</code> <code>{DOCTOR}</code> <code>{TREATMENT}</code>'
        },
        'appt.recall.waPlaceholderNote': {
            en: 'Same placeholders as appointment WhatsApp: {NAME} {CLINIC} {DATE} {TIME} {DOCTOR} {TREATMENT} plus {FULL_NAME} {CHINESE} {ENGLISH} {PHONE} {PATIENT_NO}. Click a chip to insert.',
            'zh-CN': '与预约 WhatsApp 相同的占位符：{NAME} {CLINIC} {DATE} {TIME} {DOCTOR} {TREATMENT}，另有 {FULL_NAME} {CHINESE} {ENGLISH} {PHONE} {PATIENT_NO}。点击标签可插入。',
            'zh-Hant': '與預約 WhatsApp 相同的佔位符：{NAME} {CLINIC} {DATE} {TIME} {DOCTOR} {TREATMENT}，另有 {FULL_NAME} {CHINESE} {ENGLISH} {PHONE} {PATIENT_NO}。點擊標籤可插入。'
        },
        'appt.recall.placeholdersLabel': {
            en: 'Insert:',
            'zh-CN': '插入：',
            'zh-Hant': '插入：'
        },
        'appt.recall.insertReminder': {
            en: 'Insert appointment reminder',
            'zh-CN': '插入预约提醒',
            'zh-Hant': '插入預約提醒'
        },
        'appt.recall.insertLate': {
            en: 'Insert running-late',
            'zh-CN': '插入延误通知',
            'zh-Hant': '插入延誤通知'
        },
        'appt.recall.insertLab': {
            en: 'Insert lab-ready',
            'zh-CN': '插入技工完成',
            'zh-Hant': '插入技工完成'
        },
        'appt.recall.confirmReplaceMsg': {
            en: 'Replace the current message with the standard WhatsApp template?',
            'zh-CN': '用标准 WhatsApp 模板替换当前消息？',
            'zh-Hant': '用標準 WhatsApp 範本取代目前訊息？'
        },
        'appt.recallMsgPh': {
            en: 'Type your WhatsApp message… or click “Insert appointment reminder”.\nHi {NAME}, this is {CLINIC}. Reminder: your appointment is on {DATE} at {TIME} with Dr {DOCTOR}.',
            'zh-CN': '输入 WhatsApp 消息…或点「插入预约提醒」。\n{NAME} 您好，这里是 {CLINIC}。温馨提示：您的预约为 {DATE} {TIME}，医生：{DOCTOR}。',
            'zh-Hant': '輸入 WhatsApp 訊息…或按「插入預約提醒」。\n{NAME} 您好，這裡是 {CLINIC}。溫馨提示：您的預約為 {DATE} {TIME}，醫生：{DOCTOR}。'
        },
        'appt.recallSendBtn': { en: '🚀 Send to Selected Patients', 'zh-CN': '🚀 发送给所选患者', 'zh-Hant': '🚀 發送給所選病人' },
        'appt.recallSaveTmpl': { en: '💾 Save as Template', 'zh-CN': '💾 存为模板', 'zh-Hant': '💾 存為範本' },
        'appt.recall.confirmOverwriteTmpl': {
            en: 'A template named “{NAME}” already exists.\n\nOverwrite it with the current message?',
            'zh-CN': '已存在名为「{NAME}」的模板。\n\n是否用当前消息覆盖它？',
            'zh-Hant': '已存在名為「{NAME}」的範本。\n\n是否用目前訊息覆寫它？'
        },
        'appt.recall.editingTmpl': {
            en: 'Opened template: {NAME}',
            'zh-CN': '已打开模板：{NAME}',
            'zh-Hant': '已開啟範本：{NAME}'
        },
        'appt.recall.newTmplDraft': { en: 'New draft', 'zh-CN': '新建草稿', 'zh-Hant': '新建草稿' },
        'appt.recall.tmplEditingBadge': { en: 'open', 'zh-CN': '已打开', 'zh-Hant': '已開啟' },
        'appt.recall.tmplUpdated': {
            en: 'Template “{NAME}” saved.',
            'zh-CN': '模板「{NAME}」已保存。',
            'zh-Hant': '範本「{NAME}」已儲存。'
        },
        'appt.recall.tmplCreated': {
            en: 'Template “{NAME}” created.',
            'zh-CN': '模板「{NAME}」已创建。',
            'zh-Hant': '範本「{NAME}」已建立。'
        },
        'appt.recallPleaseSelectRow': { en: 'Please select a date.', 'zh-CN': '请选择日期。', 'zh-Hant': '請選擇日期。' },

        'con.title': { en: '🩺 Consultation', 'zh-CN': '🩺 诊疗', 'zh-Hant': '🩺 診療' },
        'con.activeDoctor': { en: 'Active Doctor:', 'zh-CN': '当前医生：', 'zh-Hant': '目前醫生：' },
        'con.tab.treatment': { en: '📝 Treatment Notes', 'zh-CN': '📝 治疗记录', 'zh-Hant': '📝 治療記錄' },
        'con.tnSub.notes': { en: 'Notes', 'zh-CN': '记录', 'zh-Hant': '記錄' },
        'con.tnSub.timeline': { en: 'Timeline', 'zh-CN': '时间线', 'zh-Hant': '時間線' },
        'con.ptl.hint': {
            en: 'Combined history for this patient (newest first). Click an entry to open the related area. Use filters to focus on one type.',
            'zh-CN': '此患者的综合病史（最新在上）。点击条目可打开相关模块；可用筛选查看单一类型。',
            'zh-Hant': '此病人的綜合病史（最新在上）。點擊項目可開啟相關模組；可用篩選查看單一類型。'
        },
        'con.ptl.selectPatient': { en: 'Select a patient to load the timeline.', 'zh-CN': '请选择患者以加载时间线。', 'zh-Hant': '請選擇病人以載入時間線。' },
        'con.ptl.loading': { en: 'Loading timeline…', 'zh-CN': '正在加载时间线…', 'zh-Hant': '正在載入時間線…' },
        'con.ptl.empty': { en: 'No history entries yet for this patient.', 'zh-CN': '此患者尚无病史记录。', 'zh-Hant': '此病人尚無病史記錄。' },
        'con.ptl.emptyFilter': { en: 'No entries match this filter.', 'zh-CN': '此筛选下没有记录。', 'zh-Hant': '此篩選下沒有記錄。' },
        'con.ptl.errLoad': { en: 'Could not load some timeline data. Showing partial results.', 'zh-CN': '部分时间线数据加载失败，仅显示可用记录。', 'zh-Hant': '部分時間線資料載入失敗，僅顯示可用記錄。' },
        'con.ptl.filter.all': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'con.ptl.filter.note': { en: 'Notes', 'zh-CN': '记录', 'zh-Hant': '記錄' },
        'con.ptl.filter.rx': { en: 'Rx', 'zh-CN': '处方', 'zh-Hant': '處方' },
        'con.ptl.filter.visit': { en: 'Visits', 'zh-CN': '就诊', 'zh-Hant': '就診' },
        'con.ptl.filter.bill': { en: 'Bills', 'zh-CN': '账单', 'zh-Hant': '帳單' },
        'con.ptl.filter.payment': { en: 'Payments', 'zh-CN': '付款', 'zh-Hant': '付款' },
        'con.ptl.filter.doc': { en: 'Documents', 'zh-CN': '文件', 'zh-Hant': '文件' },
        'con.ptl.filter.xray': { en: 'X-rays', 'zh-CN': 'X 光', 'zh-Hant': 'X 光' },
        'con.ptl.filter.photo': { en: 'Photos', 'zh-CN': '照片', 'zh-Hant': '相片' },
        'con.ptl.filter.chart': { en: 'Charts', 'zh-CN': '图表', 'zh-Hant': '圖表' },
        'con.ptl.filter.task': { en: 'Lab / Recall', 'zh-CN': '技工 / 召回', 'zh-Hant': '技工 / 召回' },
        'con.ptl.filter.history': { en: 'History', 'zh-CN': '病史', 'zh-Hant': '病史' },
        'con.ptl.type.note': { en: 'Treatment note', 'zh-CN': '治疗记录', 'zh-Hant': '治療記錄' },
        'con.ptl.type.medHist': { en: 'Medical History saved', 'zh-CN': '病史已保存', 'zh-Hant': '病史已儲存' },
        'con.ptl.type.denHist': { en: 'Dental History saved', 'zh-CN': '牙科病史已保存', 'zh-Hant': '牙科病史已儲存' },
        'con.ptl.type.rx': { en: 'Prescription', 'zh-CN': '处方', 'zh-Hant': '處方' },
        'con.ptl.type.visit': { en: 'Visit', 'zh-CN': '预约/就诊', 'zh-Hant': '預約/就診' },
        'con.ptl.type.bill': { en: 'Bill', 'zh-CN': '账单', 'zh-Hant': '帳單' },
        'con.ptl.type.payment': { en: 'Payment', 'zh-CN': '付款', 'zh-Hant': '付款' },
        'con.ptl.type.doc': { en: 'Document', 'zh-CN': '表格/信件', 'zh-Hant': '表格/信件' },
        'con.ptl.type.xray': { en: 'X-ray', 'zh-CN': 'X 光片', 'zh-Hant': 'X 光片' },
        'con.ptl.type.photo': { en: 'Photo', 'zh-CN': '照片', 'zh-Hant': '相片' },
        'con.ptl.type.chart': { en: 'Dental / Perio Chart', 'zh-CN': '牙科 / 牙周图表', 'zh-Hant': '牙科 / 牙周圖表' },
        'con.ptl.chartNoFindings': { en: 'Chart recorded — no findings entered', 'zh-CN': '已记录图表 — 未输入任何检查结果', 'zh-Hant': '已記錄圖表 — 未輸入任何檢查結果' },
        'con.ptl.type.task': { en: 'Lab / Recall', 'zh-CN': '技工 / 召回', 'zh-Hant': '技工 / 召回' },
        'con.ptl.searchPh': { en: 'Search timeline: treatment, doctor, payment, X-ray…', 'zh-CN': '搜索时间线：治疗、医生、付款、X 光…', 'zh-Hant': '搜尋時間線：治療、醫生、付款、X 光…' },
        'con.ptl.refresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '刷新' },
        'con.ptl.rxSummary': { en: '{N} medication(s)', 'zh-CN': '{N} 种药物', 'zh-Hant': '{N} 種藥物' },
        'con.ptl.visitScheduled': { en: 'Scheduled visit', 'zh-CN': '预约', 'zh-Hant': '預約' },
        'con.ptl.upcoming': { en: 'Upcoming', 'zh-CN': '即将到来', 'zh-Hant': '即將到來' },
        'con.ptl.treatmentLine': { en: 'Treatment: {ITEMS}', 'zh-CN': '治疗项目：{ITEMS}', 'zh-Hant': '治療項目：{ITEMS}' },
        'con.ptl.billSummary': { en: 'Total {TOTAL} · Balance {BAL}', 'zh-CN': '总额 {TOTAL} · 余额 {BAL}', 'zh-Hant': '總額 {TOTAL} · 結餘 {BAL}' },
        'con.ptl.billVoided': { en: '(voided)', 'zh-CN': '（已作废）', 'zh-Hant': '（已作廢）' },
        'con.ptl.paymentSummary': { en: 'HK$ {AMT} · {METHOD}', 'zh-CN': 'HK$ {AMT} · {METHOD}', 'zh-Hant': 'HK$ {AMT} · {METHOD}' },
        'con.ptl.paymentVoided': { en: '(voided)', 'zh-CN': '（已作废）', 'zh-Hant': '（已作廢）' },
        'con.ptl.taskLabPending': { en: 'Lab pending', 'zh-CN': '技工待处理', 'zh-Hant': '技工待處理' },
        'con.ptl.taskLabBack': { en: 'Lab back', 'zh-CN': '技工已回', 'zh-Hant': '技工已回' },
        'con.ptl.taskRecallSuccess': { en: 'Recall success', 'zh-CN': '召回成功', 'zh-Hant': '召回成功' },
        'con.ptl.taskRecallCant': { en: 'Recall cannot contact', 'zh-CN': '召回无法联络', 'zh-Hant': '召回無法聯絡' },
        'con.ptl.taskRecallWhatsapp': { en: 'Recall WhatsApp', 'zh-CN': '召回 WhatsApp', 'zh-Hant': '召回 WhatsApp' },
        'con.ptl.taskRecallVoice': { en: 'Recall voice call', 'zh-CN': '召回电话', 'zh-Hant': '召回電話' },
        'con.ptl.taskRecallCancel': { en: 'Recall cancel appt', 'zh-CN': '召回取消预约', 'zh-Hant': '召回取消預約' },
        'con.ptl.summaryTotal': { en: '{N} total', 'zh-CN': '共 {N}', 'zh-Hant': '共 {N}' },
        'con.ptl.summaryShown': { en: '{N} shown', 'zh-CN': '显示 {N}', 'zh-Hant': '顯示 {N}' },
        'con.ptl.summaryUpcoming': { en: '{N} upcoming', 'zh-CN': '{N} 个即将到来', 'zh-Hant': '{N} 個即將到來' },
        'con.ptl.summaryUnpaid': { en: '{N} unpaid bill(s)', 'zh-CN': '{N} 张未清账单', 'zh-Hant': '{N} 張未清帳單' },
        'con.ptl.actionOpen': { en: 'Open', 'zh-CN': '打开', 'zh-Hant': '開啟' },
        'con.ptl.actionVisit': { en: 'Open Visit', 'zh-CN': '打开预约', 'zh-Hant': '開啟預約' },
        'con.ptl.actionBill': { en: 'Open Bill', 'zh-CN': '打开账单', 'zh-Hant': '開啟帳單' },
        'con.ptl.actionRx': { en: 'Open Rx', 'zh-CN': '打开处方', 'zh-Hant': '開啟處方' },
        'con.ptl.actionDoc': { en: 'Open Document', 'zh-CN': '打开文件', 'zh-Hant': '開啟文件' },
        'con.ptl.actionXray': { en: 'Open X-ray', 'zh-CN': '打开 X 光', 'zh-Hant': '開啟 X 光' },
        'con.ptl.actionPhoto': { en: 'Open Photos', 'zh-CN': '打开照片', 'zh-Hant': '開啟相片' },
        'con.ptl.actionChart': { en: 'Open Chart', 'zh-CN': '打开图表', 'zh-Hant': '開啟圖表' },
        'con.ptl.jumpHint': { en: 'Open →', 'zh-CN': '打开 →', 'zh-Hant': '開啟 →' },
        'con.tab.medical': { en: '🏥 Medical History', 'zh-CN': '🏥 病史', 'zh-Hant': '🏥 病史' },
        'con.tab.dental': { en: '🦷 Dental History', 'zh-CN': '🦷 牙科病史', 'zh-Hant': '🦷 牙科病史' },
        'con.tab.xrays': { en: '🔬 X-Rays', 'zh-CN': '🔬 X 光', 'zh-Hant': '🔬 X 光片' },
        'con.tab.charting': { en: '📊 Charting', 'zh-CN': '📊 图表记录', 'zh-Hant': '📊 圖表記錄' },
        'con.tab.photos': { en: '📁 Photos / Docs', 'zh-CN': '📁 照片 / 文件', 'zh-Hant': '📁 相片 / 文件' },
        'con.tab.forms': { en: '📄 Forms / Letters', 'zh-CN': '📄 表格 / 信件', 'zh-Hant': '📄 表格 / 信件' },
        'con.searchPh': { en: '🔍  Search patient by name, no. or phone…', 'zh-CN': '🔍  按姓名、编号或电话搜索患者…', 'zh-Hant': '🔍  按姓名、編號或電話搜尋病人…' },
        'con.billBtn': { en: '🧾 Bill', 'zh-CN': '🧾 账单', 'zh-Hant': '🧾 帳單' },
        'con.searchHint': { en: 'Select a patient to begin consultation', 'zh-CN': '选择患者以开始诊疗', 'zh-Hant': '選擇病人以開始診療' },
        'con.banner.alertPrefix': { en: '⚠️\u00a0', 'zh-CN': '⚠️\u00a0', 'zh-Hant': '⚠️\u00a0' },
        'con.banner.none': { en: 'None', 'zh-CN': '无', 'zh-Hant': '無' },
        'con.banner.noLabel': { en: 'No:', 'zh-CN': '编号：', 'zh-Hant': '編號：' },
        'con.banner.sexLabel': { en: 'Sex:', 'zh-CN': '性别：', 'zh-Hant': '性別：' },
        'con.banner.sexTitle': { en: 'Sex', 'zh-CN': '性别', 'zh-Hant': '性別' },
        'con.banner.dobLabel': { en: 'DOB:', 'zh-CN': '出生日期：', 'zh-Hant': '出生日期：' },
        'con.banner.phoneLabel': { en: 'Tel:', 'zh-CN': '电话：', 'zh-Hant': '電話：' },
        'con.banner.mobileLabel': { en: 'Other Phone No:', 'zh-CN': '其他电话：', 'zh-Hant': '其他電話：' },
        'con.banner.addressLabel': { en: 'Address:', 'zh-CN': '地址：', 'zh-Hant': '地址：' },
        'con.banner.emailLabel': { en: 'Email:', 'zh-CN': '电邮：', 'zh-Hant': '電郵：' },
        'con.banner.hkidLabel': { en: 'HKID:', 'zh-CN': '身份证号：', 'zh-Hant': '身份證號：' },
        'con.banner.todayLabel': { en: 'Today:', 'zh-CN': '今日：', 'zh-Hant': '今日：' },
        'con.banner.doctorLabel': { en: 'Dentist:', 'zh-CN': '医生：', 'zh-Hant': '牙醫：' },
        'con.banner.balanceLabel': { en: 'Due:', 'zh-CN': '尚欠款：', 'zh-Hant': '應付餘款：' },
        'con.banner.balanceBtnTitle': { en: 'Click to open payment history', 'zh-CN': '点击查看缴费记录', 'zh-Hant': '按此查看付款記錄' },
        'con.banner.reminderBtnTitle': { en: 'Set appointment reminder / recall', 'zh-CN': '设定复诊提醒', 'zh-Hant': '設定覆診提醒' },
        'con.banner.bananaIndexLabel': { en: 'Banana Index:', 'zh-CN': '香蕉指数：', 'zh-Hant': '香蕉指數：' },
        'con.banner.bananaNotesLabel': { en: 'Banana Notes:', 'zh-CN': '香蕉备注：', 'zh-Hant': '香蕉備註：' },
        'con.dob.ageFmt': { en: '{DATE} ({AGE} yrs)', 'zh-CN': '{DATE} ({AGE} 岁)', 'zh-Hant': '{DATE} ({AGE} 歲)' },
        'con.treatmentTitle': { en: '📝 Treatment Notes', 'zh-CN': '📝 治疗记录', 'zh-Hant': '📝 治療記錄' },
        'con.notesCharts.label': { en: 'Charts with this ID', 'zh-CN': '同一身份证的病历', 'zh-Hant': '同一身份證的病歷' },
        'con.notesCharts.viewing': {
            en: 'Viewing {CLINIC} #{NO}. New notes stay on the chart you opened.',
            'zh-CN': '正在查看 {CLINIC} #{NO}。新记录仍写在你打开的病历上。',
            'zh-Hant': '正在查看 {CLINIC} #{NO}。新記錄仍寫在你打開的病歷上。'
        },
        'con.notesCharts.differ': {
            en: 'Name or date of birth differs',
            'zh-CN': '姓名或出生日期不同',
            'zh-Hant': '姓名或出生日期不同'
        },
        'con.tnBackQueue.btn': { en: '↩ Current Queue', 'zh-CN': '↩ 当前队列', 'zh-Hant': '↩ 目前候診' },
        'con.tnPrint.btn': { en: '🖨️ Print', 'zh-CN': '🖨️ 打印', 'zh-Hant': '🖨️ 列印' },
        'con.tnPrint.filterTitle': { en: 'Print treatment notes', 'zh-CN': '打印治疗记录', 'zh-Hant': '列印治療記錄' },
        'con.tnPrint.rangeLegend': { en: 'Date range', 'zh-CN': '日期范围', 'zh-Hant': '日期範圍' },
        'con.tnPrint.rangeToday': { en: 'Today', 'zh-CN': '今天', 'zh-Hant': '今天' },
        'con.tnPrint.rangeAll': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'con.tnPrint.rangeDated': { en: 'Dated', 'zh-CN': '指定日期', 'zh-Hant': '指定日期' },
        'con.tnPrint.from': { en: 'From', 'zh-CN': '由', 'zh-Hant': '由' },
        'con.tnPrint.to': { en: 'To', 'zh-CN': '至', 'zh-Hant': '至' },
        'con.tnPrint.datedHint': {
            en: 'Tap a day on each calendar. Selected range is shown above.',
            'zh-CN': '在每张日历上点击日期。所选范围显示在上方。',
            'zh-Hant': '在每張日曆上點擊日期。所選範圍顯示在上方。'
        },
        'con.tnPrint.fromCalAria': { en: 'From date calendar', 'zh-CN': '开始日期日历', 'zh-Hant': '開始日期日曆' },
        'con.tnPrint.toCalAria': { en: 'To date calendar', 'zh-CN': '结束日期日历', 'zh-Hant': '結束日期日曆' },
        'con.tnPrint.previewBtn': { en: 'Preview…', 'zh-CN': '预览…', 'zh-Hant': '預覽…' },
        'con.tnPrint.previewTitle': { en: 'Treatment notes — print preview', 'zh-CN': '治疗记录 — 打印预览', 'zh-Hant': '治療記錄 — 列印預覽' },
        'con.tnPrint.previewPane': { en: 'Preview', 'zh-CN': '预览', 'zh-Hant': '預覽' },
        'con.tnPrint.settingsHint': { en: 'Printer and layout apply to this print job. Save defaults in Configuration → Print.', 'zh-CN': '打印机与版面适用于本次打印。默认设置可在「设置 → 打印」中保存。', 'zh-Hant': '印表機與版面適用於本次列印。預設可在「設定 → 列印」中儲存。' },
        'con.tnPrint.refreshPreview': { en: 'Refresh preview', 'zh-CN': '刷新预览', 'zh-Hant': '重新整理預覽' },
        'con.tnPrint.printBtn': { en: 'Print', 'zh-CN': '打印', 'zh-Hant': '列印' },
        'con.tnPrint.alertNoPatient': { en: 'Select a patient first.', 'zh-CN': '请先选择患者。', 'zh-Hant': '請先選擇患者。' },
        'con.tnPrint.alertNoNotes': { en: 'No treatment notes match the selected range.', 'zh-CN': '所选范围内没有治疗记录。', 'zh-Hant': '所選範圍內沒有治療記錄。' },
        'con.tnPrint.alertBadRange': { en: '“From” date must be on or before “To” date.', 'zh-CN': '「由」日期不能晚于「至」日期。', 'zh-Hant': '「由」日期不能晚於「至」日期。' },
        'con.tnPrint.docTitle': { en: 'Treatment Notes', 'zh-CN': '治疗记录', 'zh-Hant': '治療記錄' },
        'con.tnPrint.rangeTodayLbl': { en: 'Today', 'zh-CN': '今天', 'zh-Hant': '今天' },
        'con.tnPrint.rangeAllLbl': { en: 'All dates', 'zh-CN': '全部日期', 'zh-Hant': '全部日期' },
        'con.tnPrint.rangeDatedLbl': { en: '{FROM} — {TO}', 'zh-CN': '{FROM} — {TO}', 'zh-Hant': '{FROM} — {TO}' },
        'con.tnPrint.patientLine': { en: 'Patient: {NAME} ({NO})', 'zh-CN': '患者：{NAME}（{NO}）', 'zh-Hant': '患者：{NAME}（{NO}）' },
        'con.tnPrint.clinicLine': { en: 'Clinic: {CLINIC}', 'zh-CN': '诊所：{CLINIC}', 'zh-Hant': '診所：{CLINIC}' },
        'con.tnPrint.generatedLine': { en: 'Printed: {AT}', 'zh-CN': '打印时间：{AT}', 'zh-Hant': '列印時間：{AT}' },
        'con.notePh': { en: 'Enter clinical findings, treatment done, plans…', 'zh-CN': '输入临床发现、已做治疗、计划…', 'zh-Hant': '輸入臨床所見、已做治療、計劃…' },
        'con.saveNote': { en: '💾 Save Note', 'zh-CN': '💾 保存记录', 'zh-Hant': '💾 儲存記錄' },
        'con.note.saveTemplate': { en: '📌 Save as Template', 'zh-CN': '📌 存为模板', 'zh-Hant': '📌 存為範本' },
        'con.note.fromTemplate': { en: '📂 From Template', 'zh-CN': '📂 从模板导入', 'zh-Hant': '📂 從範本匯入' },
        'con.note.templateModalTitle': { en: 'Use Treatment Note Template', 'zh-CN': '使用治疗记录模板', 'zh-Hant': '使用治療記錄範本' },
        'con.note.templateModalHint': { en: 'Choose a saved template name, then inject into notes.', 'zh-CN': '选择已保存模板名称，然后导入到记录框。', 'zh-Hant': '選擇已儲存範本名稱，然後匯入到記錄框。' },
        'con.note.useTemplate': { en: 'Use Template', 'zh-CN': '使用模板', 'zh-Hant': '使用範本' },
        'con.note.noTemplates': { en: 'No saved templates yet.', 'zh-CN': '尚无已保存模板。', 'zh-Hant': '尚無已儲存範本。' },
        'con.note.templateNamePrompt': { en: 'Template name:', 'zh-CN': '模板名称：', 'zh-Hant': '範本名稱：' },
        'con.note.alertTemplateName': { en: 'Please enter a template name.', 'zh-CN': '请输入模板名称。', 'zh-Hant': '請輸入範本名稱。' },
        'con.note.templateSaved': { en: 'Template "{NAME}" saved.', 'zh-CN': '模板「{NAME}」已保存。', 'zh-Hant': '範本「{NAME}」已儲存。' },
        'con.note.templateUpdated': { en: 'Template "{NAME}" updated.', 'zh-CN': '模板「{NAME}」已更新。', 'zh-Hant': '範本「{NAME}」已更新。' },
        'con.note.templateDeleted': { en: 'Template "{NAME}" deleted.', 'zh-CN': '模板「{NAME}」已删除。', 'zh-Hant': '範本「{NAME}」已刪除。' },
        'con.note.templateNameExists': { en: 'Template name "{NAME}" already exists.', 'zh-CN': '模板名称「{NAME}」已存在。', 'zh-Hant': '範本名稱「{NAME}」已存在。' },
        'con.note.confirmDeleteTemplate': { en: 'Delete template "{NAME}"?', 'zh-CN': '删除模板「{NAME}」？', 'zh-Hant': '刪除範本「{NAME}」？' },
        'con.note.confirmOverwriteTemplate': { en: 'Template "{NAME}" exists. Overwrite it?', 'zh-CN': '模板「{NAME}」已存在，是否覆盖？', 'zh-Hant': '範本「{NAME}」已存在，是否覆蓋？' },
        'con.noNotes': { en: 'No notes yet.', 'zh-CN': '尚无记录。', 'zh-Hant': '尚無記錄。' },
        'con.noTreatmentNotes': { en: 'No treatment notes yet.', 'zh-CN': '尚无治疗记录。', 'zh-Hant': '尚無治療記錄。' },
        'con.medsTitle': { en: '💊 Medications', 'zh-CN': '💊 用药', 'zh-Hant': '💊 用藥' },
        'con.medsDoctorLine': { en: 'Doctor:', 'zh-CN': '医生：', 'zh-Hant': '醫生：' },
        'con.addDrug': { en: '+ Add Drug', 'zh-CN': '+ 添加药品', 'zh-Hant': '+ 新增藥物' },
        'con.manageList': { en: '⚙ List', 'zh-CN': '⚙ 列表', 'zh-Hant': '⚙ 清單' },
        'con.newRx': { en: 'New Prescription', 'zh-CN': '新处方', 'zh-Hant': '新處方' },
        'con.rxDate': { en: 'Date:', 'zh-CN': '日期：', 'zh-Hant': '日期：' },
        'con.rxDr': { en: 'Dr:', 'zh-CN': '医生：', 'zh-Hant': '醫生：' },
        'con.noDoctors': { en: '(No doctors)', 'zh-CN': '（无医生）', 'zh-Hant': '（無醫生）' },
        'con.selectDoctor': { en: '-- Select Doctor --', 'zh-CN': '-- 选择医生 --', 'zh-Hant': '-- 選擇醫生 --' },

        'memo.title': { en: '🗒️ Memo Cards', 'zh-CN': '🗒️ 备忘卡片', 'zh-Hant': '🗒️ 備忘卡片' },
        'memo.newCard': { en: '+ New card', 'zh-CN': '+ 新建卡片', 'zh-Hant': '+ 新增卡片' },
        'memo.duplicate': { en: 'Duplicate', 'zh-CN': '复制', 'zh-Hant': '複製' },
        'memo.delete': { en: 'Delete', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'memo.saveNow': { en: 'Save now', 'zh-CN': '立即保存', 'zh-Hant': '立即儲存' },
        'memo.intro': {
            en: 'Sticky snippets live inside this browser (local storage). On the dashboard, the same cards show as draggable mini notes; new ones appear along the bottom so tiles stay easy to see — drag them anywhere. Tap a memo here to edit — AI polishing uses the same secure Edge lane as Outreach when deployed. No clinical jargon required; omit secrets from AI prompts where possible.',
            'zh-CN': '备忘片段保存在本浏览器（本地存储）。控制台上相同卡片显示为可拖动小便签；新便签默认排在底部以免遮挡卡片——可拖到任意位置。在此点按备忘即可编辑——若已部署，AI 润色与外展模块使用相同的安全 Edge 通道。无需临床术语；请勿在 AI 提示中包含机密。',
            'zh-Hant': '備忘片段儲存在本瀏覽器（本機儲存）。控制台上相同卡片顯示為可拖動小便簽；新便簽預設排在底部以免遮擋卡片——可拖到任意位置。在此點按備忘即可編輯——若已部署，AI 潤色與外展模組使用相同的安全 Edge 通道。無需臨床術語；請勿在 AI 提示中包含機密。'
        },
        'memo.cardsHeading': { en: 'Cards', 'zh-CN': '卡片', 'zh-Hant': '卡片' },
        'memo.fieldTitle': { en: 'Title', 'zh-CN': '标题', 'zh-Hant': '標題' },
        'memo.titlePh': { en: 'Short label pinned to the picker', 'zh-CN': '显示在列表中的短标签', 'zh-Hant': '顯示在清單中的短標籤' },
        'memo.colourStrip': { en: 'Colour strip', 'zh-CN': '颜色条', 'zh-Hant': '顏色條' },
        'memo.colourPresetLabel': { en: 'Card colour presets', 'zh-CN': '卡片预设颜色', 'zh-Hant': '卡片預設顏色' },
        'memo.colourTitle': { en: 'Left border cue', 'zh-CN': '左边框提示', 'zh-Hant': '左邊框提示' },
        'memo.body': { en: 'Memo body', 'zh-CN': '备忘正文', 'zh-Hant': '備忘正文' },
        'memo.bodyPh': { en: 'Checklists · phone scripts · quick reminders …', 'zh-CN': '清单 · 电话话术 · 快速提醒 …', 'zh-Hant': '清單 · 電話話術 · 快速提醒 …' },
        'memo.aiAssist': { en: 'AI assist', 'zh-CN': 'AI 辅助', 'zh-Hant': 'AI 輔助' },
        'memo.aiAction': { en: 'Action', 'zh-CN': '操作', 'zh-Hant': '操作' },
        'memo.aiPolish': { en: 'Polish wording', 'zh-CN': '润色措辞', 'zh-Hant': '潤色措辭' },
        'memo.aiShorten': { en: 'Compress / shorten', 'zh-CN': '压缩 / 缩短', 'zh-Hant': '壓縮 / 縮短' },
        'memo.aiBullets': { en: 'Rebuild as bullets', 'zh-CN': '改为要点列表', 'zh-Hant': '改為要點列表' },
        'memo.aiCustom': { en: 'Custom tweak', 'zh-CN': '自定义调整', 'zh-Hant': '自訂調整' },
        'memo.aiApply': { en: 'Apply AI to body', 'zh-CN': '将 AI 应用到正文', 'zh-Hant': '將 AI 套用到正文' },
        'memo.aiCustomLab': { en: 'Custom instruction (when “custom” picked)', 'zh-CN': '自定义说明（选「自定义」时）', 'zh-Hant': '自訂說明（選「自訂」時）' },
        'memo.aiCustomPh': { en: 'e.g. Add an extra line thanking the team calmly.', 'zh-CN': '例如：多加一行，平静感谢团队。', 'zh-Hant': '例如：多加一行，平靜感謝團隊。' },
        'memo.quick.sizeDown': { en: 'Smaller card', 'zh-CN': '缩小卡片', 'zh-Hant': '縮小卡片' },
        'memo.quick.sizeUp': { en: 'Larger card', 'zh-CN': '放大卡片', 'zh-Hant': '放大卡片' },
        'memo.quick.fontDown': { en: 'Smaller text', 'zh-CN': '缩小文字', 'zh-Hant': '縮小文字' },
        'memo.quick.fontUp': { en: 'Larger text', 'zh-CN': '放大文字', 'zh-Hant': '放大文字' },
        'memo.quick.bold': { en: 'Toggle bold', 'zh-CN': '切换粗体', 'zh-Hant': '切換粗體' },
        'memo.quick.italic': { en: 'Toggle italic', 'zh-CN': '切换斜体', 'zh-Hant': '切換斜體' },
        'memo.quick.color': { en: 'Toggle card colour', 'zh-CN': '切换卡片颜色', 'zh-Hant': '切換卡片顏色' },
        'memo.quick.photo': { en: 'Add/replace photo', 'zh-CN': '添加/替换照片', 'zh-Hant': '新增/更換相片' },
        'memo.quick.photoClear': { en: 'Remove photo', 'zh-CN': '移除照片', 'zh-Hant': '移除相片' },
        'memo.quick.resize': { en: 'Drag corner to resize', 'zh-CN': '拖动右下角调整大小', 'zh-Hant': '拖動右下角調整大小' },
        'memo.quick.open': { en: 'Open full editor', 'zh-CN': '打开完整编辑器', 'zh-Hant': '打開完整編輯器' },
        'memo.photoAlt': { en: 'Memo photo', 'zh-CN': '备忘照片', 'zh-Hant': '備忘相片' },
        'memo.alert.photoType': { en: 'Please choose an image file.', 'zh-CN': '请选择图片文件。', 'zh-Hant': '請選擇圖片檔案。' },

        'drug.back': { en: '← Dashboard', 'zh-CN': '← 控制台', 'zh-Hant': '← 控制台' },
        'drug.exportCsv': { en: '📥 Export CSV', 'zh-CN': '📥 导出 CSV', 'zh-Hant': '📥 匯出 CSV' },
        'drug.addNew': { en: '+ Add New Drug', 'zh-CN': '+ 新建药品', 'zh-Hant': '+ 新增藥物' },
        'drug.searchPh': { en: '🔍 Search drug name, category, route…', 'zh-CN': '🔍 搜索药名、类别、途径…', 'zh-Hant': '🔍 搜尋藥名、類別、途徑…' },
        'drug.loading': { en: '⏳ Loading…', 'zh-CN': '⏳ 加载中…', 'zh-Hant': '⏳ 載入中…' },
        'drug.placeholder': {
            en: 'Select a drug to edit or click + Add New Drug',
            'zh-CN': '选择药品编辑或点击 + 新建药品',
            'zh-Hant': '選擇藥物編輯或按 + 新增藥物'
        },
        'drug.placeholderHtml': {
            en: 'Select a drug to edit<br>or click <strong>+ Add New Drug</strong>',
            'zh-CN': '选择药品编辑<br>或点击 <strong>+ 新建药品</strong>',
            'zh-Hant': '選擇藥物編輯<br>或按 <strong>+ 新增藥物</strong>'
        },
        'drug.editorTitle': { en: 'Drug Editor', 'zh-CN': '药品编辑器', 'zh-Hant': '藥物編輯器' },
        'drug.unsavedTitle': { en: 'Unsaved changes', 'zh-CN': '未保存更改', 'zh-Hant': '未儲存變更' },
        'drug.label.name': { en: 'Drug Name *', 'zh-CN': '药名 *', 'zh-Hant': '藥名 *' },
        'drug.ph.name': { en: 'e.g. Amoxicillin', 'zh-CN': '例如阿莫西林', 'zh-Hant': '例如阿莫西林' },
        'drug.label.category': { en: 'Category', 'zh-CN': '类别', 'zh-Hant': '類別' },
        'drug.ph.category': { en: 'e.g. Antibiotic', 'zh-CN': '例如抗生素', 'zh-Hant': '例如抗生素' },
        'drug.label.route': { en: 'Route', 'zh-CN': '途径', 'zh-Hant': '途徑' },
        'drug.ph.route': { en: 'e.g. Oral', 'zh-CN': '例如口服', 'zh-Hant': '例如口服' },
        'drug.label.dosage': { en: 'Dosage', 'zh-CN': '剂量', 'zh-Hant': '劑量' },
        'drug.ph.dosage': { en: 'e.g. 500 mg', 'zh-CN': '例如 500 mg', 'zh-Hant': '例如 500 mg' },
        'drug.label.frequency': { en: 'Frequency', 'zh-CN': '频次', 'zh-Hant': '次數' },
        'drug.ph.frequency': { en: 'e.g. TID', 'zh-CN': '例如每日三次', 'zh-Hant': '例如 TID' },
        'drug.label.duration': { en: 'Days (default)', 'zh-CN': '日数（默认）', 'zh-Hant': '日數（預設）' },
        'drug.label.defaultQty': { en: 'Quantity (default)', 'zh-CN': '总数（默认）', 'zh-Hant': '總數（預設）' },
        'drug.ph.defaultQty': { en: 'Auto from dose × frequency × days', 'zh-CN': '由剂量×次数×天数自动计算', 'zh-Hant': '由劑量×次數×日數自動計算' },
        'drug.label.intakeCaution': { en: 'Intake caution', 'zh-CN': '服用备注', 'zh-Hant': '服用備註' },
        'drug.label.generalCaution': { en: 'Caution (general)', 'zh-CN': '备注（一般）', 'zh-Hant': '備註（一般）' },
        'drug.ph.intakeCaution': { en: 'e.g. Take after meal…', 'zh-CN': '例如：饭后服用（英）…', 'zh-Hant': '例如：飯後服用（英）…' },
        'drug.ph.dosageCustom': { en: 'Custom dose (EN)', 'zh-CN': '自定义剂量（英）', 'zh-Hant': '自訂劑量（英）' },
        'drug.ph.frequencyCustom': { en: 'Custom frequency (EN)', 'zh-CN': '自定义次数（英）', 'zh-Hant': '自訂次數（英）' },
        'drug.ph.intakeCautionZh': { en: 'e.g. 飯後服用…', 'zh-CN': '例如：饭后服用…', 'zh-Hant': '例如：飯後服用…' },
        'drug.ph.generalCautionZh': { en: 'e.g. 止痛、儲存…', 'zh-CN': '例如：止痛、储存…', 'zh-Hant': '例如：止痛、儲存…' },
        'drug.phrasePick': { en: '(pick preset)', 'zh-CN': '（选择预设）', 'zh-Hant': '（選擇預設）' },
        'drug.bilingualHint': {
            en: 'Both languages shown; labels print in EN or 中文 per button.',
            'zh-CN': '同行显示双语；标签按英文/中文按钮打印对应语言。',
            'zh-Hant': '同行顯示雙語；標籤按英文/中文按鈕列印對應語言。'
        },
        'drug.ph.generalCaution': { en: 'e.g. For pain, storage…', 'zh-CN': '例如：止痛、储存…', 'zh-Hant': '例如：止痛、儲存…' },
        'drug.remarkPresetPick': { en: '(pick preset)', 'zh-CN': '（选择预设）', 'zh-Hant': '（選擇預設）' },
        'drug.ph.duration': { en: 'e.g. 5 days', 'zh-CN': '例如 5 天', 'zh-Hant': '例如 5 天' },
        'drug.ph.durationDefault': { en: 'e.g. 7 days (suggested when prescribing)', 'zh-CN': '例如 7 天（开处方时建议）', 'zh-Hant': '例如 7 天（開處方時建議）' },
        'drug.sectionDefaultRx': { en: 'Default prescription (auto-filled)', 'zh-CN': '默认处方（自动填入）', 'zh-Hant': '預設處方（自動填入）' },
        'drug.sectionDefaultRxHint': {
            en: 'Defaults auto-fill when prescribing: pick drug → choose days → quantity calculates. Shown on EN/ZH labels.',
            'zh-CN': '开处方时自动填入：选药 → 选天数 → 数量自动计算。会显示在中/英文标签上。',
            'zh-Hant': '開處方時自動填入：選藥 → 選日數 → 數量自動計算。會顯示在中/英文標籤上。'
        },
        'drug.label.addedBy': { en: 'Added By (Dentist)', 'zh-CN': '添加者（牙医）', 'zh-Hant': '新增者（牙醫）' },
        'drug.ph.dentist': { en: 'Dentist name', 'zh-CN': '牙医姓名', 'zh-Hant': '牙醫姓名' },
        'drug.label.remarks': { en: 'Remarks / Notes', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'drug.ph.remarks': { en: 'Special instructions, contraindications, notes…', 'zh-CN': '特别说明、禁忌、备注…', 'zh-Hant': '特別說明、禁忌、備註…' },
        'drug.label.activeToggle': { en: 'Active (visible in prescriptions)', 'zh-CN': '启用（处方中可见）', 'zh-Hant': '啟用（處方中可見）' },
        'drug.label.id': { en: 'ID:', 'zh-CN': 'ID：', 'zh-Hant': 'ID：' },
        'drug.label.created': { en: 'Created:', 'zh-CN': '创建：', 'zh-Hant': '建立：' },
        'drug.btnSave': { en: '💾 Save Drug', 'zh-CN': '💾 保存药品', 'zh-Hant': '💾 儲存藥物' },
        'drug.btnSaving': { en: 'Saving…', 'zh-CN': '保存中…', 'zh-Hant': '儲存中…' },
        'drug.btnDelete': { en: '🗑 Delete', 'zh-CN': '🗑 删除', 'zh-Hant': '🗑 刪除' },
        'drug.allPill': { en: 'All ({N})', 'zh-CN': '全部（{N}）', 'zh-Hant': '全部（{N}）' },
        'drug.uncategorised': { en: 'Uncategorised', 'zh-CN': '未分类', 'zh-Hant': '未分類' },
        'drug.cat.antibiotic': { en: 'Antibiotic', 'zh-CN': '抗生素', 'zh-Hant': '抗生素' },
        'drug.cat.analgesic': { en: 'Analgesic', 'zh-CN': '止痛药', 'zh-Hant': '止痛藥' },
        'drug.cat.antiseptic': { en: 'Antiseptic', 'zh-CN': '消毒剂', 'zh-Hant': '消毒劑' },
        'drug.cat.steroid': { en: 'Steroid', 'zh-CN': '类固醇', 'zh-Hant': '類固醇' },
        'drug.cat.antifungal': { en: 'Antifungal', 'zh-CN': '抗真菌药', 'zh-Hant': '抗真菌藥' },
        'drug.cat.antiviral': { en: 'Antiviral', 'zh-CN': '抗病毒药', 'zh-Hant': '抗病毒藥' },
        'drug.cat.anaesthetic': { en: 'Anaesthetic', 'zh-CN': '麻醉药', 'zh-Hant': '麻醉藥' },
        'drug.cat.antihistamine': { en: 'Antihistamine', 'zh-CN': '抗组胺药', 'zh-Hant': '抗組胺藥' },
        'drug.cat.fluoride': { en: 'Fluoride', 'zh-CN': '氟化物', 'zh-Hant': '氟化物' },
        'drug.cat.gastroprotect': { en: 'Gastroprotect', 'zh-CN': '胃肠保护', 'zh-Hant': '腸胃保護' },
        'drug.cat.other': { en: 'Other', 'zh-CN': '其他', 'zh-Hant': '其他' },
        'drug.cat.antiInflammatory': { en: 'Anti-inflammatory', 'zh-CN': '抗炎药', 'zh-Hant': '抗炎藥' },
        'drug.cat.localAnaesthetic': { en: 'Local Anaesthetic', 'zh-CN': '局部麻醉', 'zh-Hant': '局部麻醉' },
        'drug.cat.sedative': { en: 'Sedative', 'zh-CN': '镇静剂', 'zh-Hant': '鎮靜劑' },
        'drug.cat.vitaminSupplement': { en: 'Vitamin / Supplement', 'zh-CN': '维生素/补充剂', 'zh-Hant': '維他命/補充劑' },
        'drug.cat.mouthwash': { en: 'Mouthwash', 'zh-CN': '漱口水', 'zh-Hant': '漱口水' },
        'drug.noMatch': { en: '🔍 No drugs match your search.', 'zh-CN': '🔍 没有符合搜索的药品。', 'zh-Hant': '🔍 沒有符合搜尋的藥物。' },
        'drug.noDrugsYet': { en: '💊 No drugs yet. Click "+ Add New Drug" to begin.', 'zh-CN': '💊 暂无药品。点击「+ 新建药品」开始。', 'zh-Hant': '💊 暫無藥物。按「+ 新增藥物」開始。' },
        'drug.inactive': { en: 'Inactive', 'zh-CN': '已停用', 'zh-Hant': '已停用' },
        'drug.labelNew': { en: '(new)', 'zh-CN': '（新建）', 'zh-Hant': '（新建）' },
        'drug.newDrugTitle': { en: 'New Drug', 'zh-CN': '新建药品', 'zh-Hant': '新增藥物' },
        'drug.confirmDiscardSwitch': { en: 'You have unsaved changes. Discard and switch drug?', 'zh-CN': '有未保存的更改。放弃并切换药品？', 'zh-Hant': '有未儲存的變更。放棄並切換藥物？' },
        'drug.confirmDiscardNew': { en: 'You have unsaved changes. Discard and add new?', 'zh-CN': '有未保存的更改。放弃并新建？', 'zh-Hant': '有未儲存的變更。放棄並新增？' },
        'drug.alertNameRequired': { en: 'Drug name is required.', 'zh-CN': '药名为必填项。', 'zh-Hant': '藥名為必填項。' },
        'drug.alertSaveFailed': { en: 'Save failed: {MSG}', 'zh-CN': '保存失败：{MSG}', 'zh-Hant': '儲存失敗：{MSG}' },
        'drug.alertDeleteFailed': { en: 'Delete failed: {MSG}', 'zh-CN': '删除失败：{MSG}', 'zh-Hant': '刪除失敗：{MSG}' },
        'drug.toastSaved': { en: '✅ {NAME} saved successfully.', 'zh-CN': '✅ {NAME} 保存成功。', 'zh-Hant': '✅ {NAME} 儲存成功。' },
        'drug.thisDrug': { en: 'this drug', 'zh-CN': '此药品', 'zh-Hant': '此藥物' },
        'drug.confirmDelete': {
            en: 'Delete "{NAME}" from the masterlist?\n\nExisting prescription records will not be affected.',
            'zh-CN': '从主清单删除「{NAME}」？\n\n现有处方记录不会受影响。',
            'zh-Hant': '從主清單刪除「{NAME}」？\n\n現有處方記錄不會受影響。'
        },
        'drug.toastDeleted': { en: '🗑 Drug deleted.', 'zh-CN': '🗑 药品已删除。', 'zh-Hant': '🗑 藥物已刪除。' },
        'drug.toastActivated': { en: '✅ Activated: {NAME}', 'zh-CN': '✅ 已启用：{NAME}', 'zh-Hant': '✅ 已啟用：{NAME}' },
        'drug.toastDeactivated': { en: '⏸ Deactivated: {NAME}', 'zh-CN': '⏸ 已停用：{NAME}', 'zh-Hant': '⏸ 已停用：{NAME}' },
        'drug.alertNoExport': { en: 'No drugs to export.', 'zh-CN': '没有可导出的药品。', 'zh-Hant': '沒有可匯出的藥物。' },
        'drug.loadingList': { en: '⏳ Loading drug masterlist…', 'zh-CN': '⏳ 正在加载药品主清单…', 'zh-Hant': '⏳ 正在載入藥物主清單…' },
        'drug.loadError': { en: '⚠ Error loading drugs: {MSG}', 'zh-CN': '⚠ 加载药品失败：{MSG}', 'zh-Hant': '⚠ 載入藥物失敗：{MSG}' },

        'cfg.confirmMsg': { en: 'Are you sure?', 'zh-CN': '确定吗？', 'zh-Hant': '確定嗎？' },
        'cfg.confirmDelete': { en: 'Delete', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'cfg.confirmCancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'cfg.printTitle': { en: 'Print setup', 'zh-CN': '打印设置', 'zh-Hant': '列印設定' },
        'cfg.closeAria': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'cfg.printCancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'cfg.printSave': { en: 'Save for this clinic', 'zh-CN': '保存到此诊所', 'zh-Hant': '儲存到此診所' },
        'cfg.navTitle': { en: 'Configuration', 'zh-CN': '设置', 'zh-Hant': '設定' },
        'cfg.nav.clinic': { en: '🏥 Clinic Profile', 'zh-CN': '🏥 诊所资料', 'zh-Hant': '🏥 診所資料' },
        'cfg.nav.doctors': { en: '👨‍⚕️ Doctors', 'zh-CN': '👨‍⚕️ 医生', 'zh-Hant': '👨‍⚕️ 醫生' },
        'cfg.nav.payment': { en: '💳 Payment Methods', 'zh-CN': '💳 付款方式', 'zh-Hant': '💳 付款方式' },
        'cfg.nav.treatment': { en: '🦷 Treatment Items', 'zh-CN': '🦷 治疗项目', 'zh-Hant': '🦷 治療項目' },
        'cfg.nav.program': { en: '⚙️ Program Settings', 'zh-CN': '⚙️ 程序设置', 'zh-Hant': '⚙️ 程式設定' },
        'cfg.nav.users': { en: '👤 Users', 'zh-CN': '👤 用户', 'zh-Hant': '👤 使用者' },
        'cfg.nav.templates': { en: '📄 Templates', 'zh-CN': '📄 模板', 'zh-Hant': '📄 範本' },
        'cfg.nav.print': { en: '🖨️ Print', 'zh-CN': '🖨️ 打印', 'zh-Hant': '🖨️ 列印' },
        'cfg.nav.data': { en: '💾 Data & Backup', 'zh-CN': '💾 数据与备份', 'zh-Hant': '💾 資料與備份' },
        'cfg.nav.rewards': { en: '🎁 Reward Points', 'zh-CN': '🎁 奖励积分', 'zh-Hant': '🎁 獎勵積分' },
        'cfg.nav.coupons': { en: '🎟️ Discount Coupons', 'zh-CN': '🎟️ 优惠券', 'zh-Hant': '🎟️ 優惠券' },
        'coupons.cfg.title': { en: 'Discount Coupons', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'coupons.cfg.join': { en: 'Join', 'zh-CN': '加入', 'zh-Hant': '加入' },
        'coupons.cfg.allDoctors': { en: 'All Doctors', 'zh-CN': '全部医生', 'zh-Hant': '全部醫生' },
        'coupons.cfg.clinics': { en: 'Clinics in scheme', 'zh-CN': '参与诊所', 'zh-Hant': '參與診所' },
        'coupons.cfg.campaigns': { en: 'Campaigns', 'zh-CN': '优惠活动', 'zh-Hant': '優惠活動' },
        'coupons.cfg.spendTitle': { en: 'Expenditure coupons', 'zh-CN': '消费满额券', 'zh-Hant': '消費滿額券' },
        'coupons.cfg.spendHint': {
            en: 'Five combinations. The first three are filled in. The last two stay empty until you set the spend and the coupon. A row issues only when it is on and both amounts are filled. One bill can earn every row it reaches.',
            'zh-CN': '五个组合。前三个已填好。后两个留空，由你填写消费额和优惠额。一行要开启并且两个金额都填了才会发出。一张账单达到多行时，每一行都会发出。',
            'zh-Hant': '五個組合。前三個已填好。後兩個留空，由你填寫消費額和優惠額。一行要開啟並且兩個金額都填了才會發出。一張賬單達到多行時，每一行都會發出。'
        },
        'coupons.cfg.spend': { en: 'Spend HK$', 'zh-CN': '消费 HK$', 'zh-Hant': '消費 HK$' },
        'coupons.cfg.hold': { en: 'Hold up to', 'zh-CN': '最多持有', 'zh-Hant': '最多持有' },
        'coupons.bill.best': { en: 'Best', 'zh-CN': '最优', 'zh-Hant': '最優' },
        'coupons.bill.picked': { en: 'Selected', 'zh-CN': '已选', 'zh-Hant': '已選' },
        'coupons.bill.slotBill': { en: 'Whole bill', 'zh-CN': '全单券', 'zh-Hant': '全單券' },
        'coupons.bill.slotItems': { en: 'Treatment', 'zh-CN': '治疗券', 'zh-Hant': '治療券' },
        'coupons.bill.saving': { en: 'Saving', 'zh-CN': '节省', 'zh-Hant': '節省' },
        'coupons.bill.rule': {
            en: 'One treatment coupon plus any number of whole-bill coupons (cash, spend, new chart, Refer a friend) can be used together. Tap a card to choose or unchoose it.',
            'zh-CN': '每张账单可同时使用一张治疗券，加上多张全单券（现金、满额、新客、介绍）。点击卡片可选择或取消。',
            'zh-Hant': '每張賬單可同時使用一張治療券，加上多張全單券（現金、滿額、新客、介紹）。點擊卡片可選擇或取消。'
        },
        'coupons.rules.title': { en: 'Coupon rules (tap to open)', 'zh-CN': '优惠券使用规则（点击展开）', 'zh-Hant': '優惠券使用規則（點擊展開）' },
        'coupons.rules.r1': {
            en: 'Per bill: one treatment coupon plus any number of cash, spend, new-chart and Refer a friend coupons (by default up to HK$3,000 per bill, no % limit; change it in Configuration). The treatment coupon comes off first; the rest comes off what is left.',
            'zh-CN': '每张单：一张治疗券＋多张现金券、满额券、新客券及介绍券（预设每张单最多扣HK$3,000，不设百分比上限，可在设定更改）。先扣治疗券，其余再扣余下金额。',
            'zh-Hant': '每張單：一張治療券＋多張現金券、滿額券、新客券及介紹券（預設每張單最多扣HK$3,000，不設百分比上限，可在設定更改）。先扣治療券，其餘再扣餘下金額。'
        },
        'coupons.rules.r2': {
            en: 'Treatment coupons only cover treatment-list items ticked for that coupon. A typed line counts only if its name is exactly the same as the treatment list.',
            'zh-CN': '治疗券只适用于该券已勾选的治疗项目。手打项目须与治疗项目表名称完全相同才计算。',
            'zh-Hant': '治療券只適用於該券已勾選的治療項目。手打項目須與治療項目表名稱完全相同才計算。'
        },
        'coupons.rules.r3': {
            en: 'No change and no cash back: if a coupon is worth more than the bill, the rest is lost.',
            'zh-CN': '不设找续、不退现金：券面值高于账单时，余额作废。',
            'zh-Hant': '不設找續、不退現金：券面值高於賬單時，餘額作廢。'
        },
        'coupons.rules.r4': {
            en: 'Spend coupons count all cash paid on the bill (not reward points, balance transfer or voided payments). A coupon earned on a bill can be used from the next bill.',
            'zh-CN': '满额券按本单已付现金总额计算（不计积分、余额转移及已作废付款）。本单赚到的券由下一张单起可用。',
            'zh-Hant': '滿額券按本單已付現金總額計算（不計積分、餘額轉移及已作廢付款）。本單賺到的券由下一張單起可用。'
        },
        'coupons.rules.r5': {
            en: 'New-chart and referral coupons stay with the patient. Other coupons can be transferred to another chart no.',
            'zh-CN': '新客券及介绍券只限本人，不可转让；其他券可转往另一病历号。',
            'zh-Hant': '新客券及介紹券只限本人，不可轉讓；其他券可轉往另一病歷號。'
        },
        'coupons.rules.r6': {
            en: 'Dr / reception / nurses can gift a cash coupon (HK$1–200) or a switched-on treatment coupon. Spend, new-chart and referral coupons are issued automatically only. Every gift and transfer is logged under your login.',
            'zh-CN': '医生／前台／护士可赠现金券（HK$1–200）或已开启的治疗券入钱包。满额、新客、介绍券只会自动发出。所有赠送及转让均以你的登入记录。',
            'zh-Hant': '醫生／前台／護士可贈現金券（HK$1–200）或已開啟的治療券入錢包。滿額、新客、介紹券只會自動發出。所有贈送及轉讓均以你的登入記錄。'
        },
        'coupons.rules.r7': {
            en: 'Voiding a bill returns the coupons used on it and cancels coupons it issued. A refund after payment does not create a new coupon.',
            'zh-CN': '作废账单会退回该单已用的券，并取消该单发出的券。付款后退款不会补发新券。',
            'zh-Hant': '作廢賬單會退回該單已用的券，並取消該單發出的券。付款後退款不會補發新券。'
        },
        'coupons.rules.r8': {
            en: 'Expired coupons cannot be used. Patients get an SMS 1 month and again 7 days before expiry. With Set zero on year end, the SMS goes on 30 Nov and 24 Dec.',
            'zh-CN': '过期券不能使用。到期前 1 个月及 7 日会短信提醒病人。若设为每年年底清零，短信会于 11 月 30 日及 12 月 24 日发出。',
            'zh-Hant': '過期券不能使用。到期前 1 個月及 7 日會短訊提醒病人。若設為每年年底清零，短訊會於 11 月 30 日及 12 月 24 日發出。'
        },
        'coupons.rules.r9': {
            en: 'A bill with any Government, PDCC or CCF payment is outside the scheme: it earns no coupons or reward points, and no coupons or points can be used on it.',
            'zh-CN': '账单只要有政府、PDCC 或 CCF 付款，即不属于本计划：不赚取优惠券或积分，亦不可在该账单使用优惠券或积分。',
            'zh-Hant': '賬單只要有政府、PDCC 或 CCF 付款，即不屬於本計劃：不賺取優惠券或積分，亦不可在該賬單使用優惠券或積分。'
        },
        'coupons.rules.hold': {
            en: 'Wallet holds up to 20 unused coupons. Per type:',
            'zh-CN': '钱包最多 20 张未用券。每类上限：',
            'zh-Hant': '錢包最多 20 張未用券。每類上限：'
        },
        'coupons.camp.cash': { en: 'Cash coupon', 'zh-CN': '现金券', 'zh-Hant': '現金券' },
        'coupons.camp.spend_1': { en: 'Spend $1000 get $100', 'zh-CN': '满$1000送$100', 'zh-Hant': '滿$1000送$100' },
        'coupons.camp.spend_2': { en: 'Spend $5000 get $500', 'zh-CN': '满$5000送$500', 'zh-Hant': '滿$5000送$500' },
        'coupons.camp.spend_3': { en: 'Spend $10000 get $1000', 'zh-CN': '满$10000送$1000', 'zh-Hant': '滿$10000送$1000' },
        'coupons.camp.spend_4': { en: 'Custom spend 1', 'zh-CN': '自订满额 1', 'zh-Hant': '自訂滿額 1' },
        'coupons.camp.spend_5': { en: 'Custom spend 2', 'zh-CN': '自订满额 2', 'zh-Hant': '自訂滿額 2' },
        'coupons.camp.new_chart': { en: 'New chart', 'zh-CN': '新客券', 'zh-Hant': '新客券' },
        'coupons.camp.referral': { en: 'Refer a friend', 'zh-CN': '介绍新客', 'zh-Hant': '介紹新客' },
        'coupons.camp.free_scaling': { en: 'Free scaling', 'zh-CN': '免费洗牙', 'zh-Hant': '免費洗牙' },
        'coupons.camp.free_filling': { en: 'Free filling', 'zh-CN': '免费补牙', 'zh-Hant': '免費補牙' },
        'coupons.camp.free_extraction': { en: 'Free extraction', 'zh-CN': '免费脱牙', 'zh-Hant': '免費脫牙' },
        'coupons.camp.implant': { en: 'Implant discount', 'zh-CN': '植牙优惠', 'zh-Hant': '植牙優惠' },
        'coupons.camp.ortho': { en: 'Orthodontic discount', 'zh-CN': '矫齿优惠', 'zh-Hant': '矯齒優惠' },
        'coupons.camp.crown_bridge': { en: 'Crown and bridge', 'zh-CN': '牙套牙桥优惠', 'zh-Hant': '牙套牙橋優惠' },
        'coupons.camp.root_canal': { en: 'Root canal', 'zh-CN': '根管优惠', 'zh-Hant': '根管優惠' },
        'coupons.camp.whitening': { en: 'Whitening', 'zh-CN': '美白优惠', 'zh-Hant': '美白優惠' },
        'coupons.chip.all': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'coupons.chip.bill': { en: 'Whole bill', 'zh-CN': '全单券', 'zh-Hant': '全單券' },
        'coupons.chip.free': { en: 'Free treatment', 'zh-CN': '免费治疗', 'zh-Hant': '免費治療' },
        'coupons.chip.items': { en: 'Implant / ortho', 'zh-CN': '植牙／矫齿', 'zh-Hant': '植牙／矯齒' },
        'coupons.cfg.blurb': {
            en: 'Separate from reward points. KT is joined. Other clinics stay off until you tick them. Each bill can use one whole-bill coupon plus one treatment coupon. A treatment coupon applies only to the catalog items listed on it.',
            'zh-CN': '与奖励积分分开。KT 已加入，其他诊所须勾选才开启。每张单可用一张全单券加一张治疗券。治疗券只适用于其列出的治疗项目。',
            'zh-Hant': '與獎勵積分分開。KT 已加入，其他診所須勾選才開啟。每張單可用一張全單券加一張治療券。治療券只適用於其列出的治療項目。'
        },
        'coupons.cfg.clinicsHintDoctors': {
            en: 'Tick All Doctors for every dentist. Untick one dentist and All Doctors turns off; the others stay in. A green dot means the clinic is still in while any dentist is ticked. Refer a friend coupons only apply on those dentists’ bills.',
            'zh-CN': '勾选「全部医生」即全体参加。取消其中一位时，「全部医生」会自动取消，其余已勾选的医生仍留在计划内。只要仍有医生勾选，诊所页签就有绿点，介绍新客也仍可选；优惠券只记在该医生的账单上。',
            'zh-Hant': '剔選「全部醫生」即全體參加。取消其中一位時，「全部醫生」會自動取消，其餘已剔選的醫生仍留在計劃內。只要仍有醫生剔選，診所分頁就有綠點，介紹新客也仍可選；優惠券只記在該醫生的賬單上。'
        },
        'coupons.cfg.expiry': { en: 'Days', 'zh-CN': '有效日数', 'zh-Hant': '有效日數' },
        'coupons.cfg.campaignHint': {
            en: 'Turn each offer on or off. A treatment coupon fits the items ticked in its list; the smart keyword filter ticks matching items for you.',
            'zh-CN': '逐项开启或关闭优惠。治疗券适用于清单中已勾选的项目；智能关键字筛选会自动勾选相符项目。',
            'zh-Hant': '逐項開啟或關閉優惠。治療券適用於清單中已勾選的項目；智能關鍵字篩選會自動勾選相符項目。'
        },
        'coupons.cfg.ceiling': { en: 'Ceiling', 'zh-CN': '上限', 'zh-Hant': '上限' },
        'coupons.info.nonCash': {
            en: 'Reward points and balance transfer do not count towards spend coupons.',
            'zh-CN': '积分及余额转移不计入满额券。',
            'zh-Hant': '積分及餘額轉移不計入滿額券。'
        },
        'coupons.info.excluded': {
            en: 'Government / PDCC / CCF bill: no discount coupons or reward points are earned or used.',
            'zh-CN': '政府 / PDCC / CCF 账单：不赚取亦不可使用优惠券及积分。',
            'zh-Hant': '政府 / PDCC / CCF 賬單：不賺取亦不可使用優惠券及積分。'
        },
        'coupons.info.needFull': { en: 'Issued once the bill is fully paid.', 'zh-CN': '账单全数付清后发出。', 'zh-Hant': '賬單全數付清後發出。' },
        'coupons.pick.noCatalog': { en: 'Treatment list not loaded yet.', 'zh-CN': '治疗项目表尚未载入。', 'zh-Hant': '治療項目表尚未載入。' },
        'coupons.pick.auto': { en: 'keyword', 'zh-CN': '关键字', 'zh-Hant': '關鍵字' },
        'coupons.pick.excluded': { en: 'unticked', 'zh-CN': '已剔除', 'zh-Hant': '已剔除' },
        'coupons.pick.gone': { en: 'not in list', 'zh-CN': '不在项目表', 'zh-Hant': '不在項目表' },
        'coupons.pick.summary': { en: 'Treatment items', 'zh-CN': '适用治疗项目', 'zh-Hant': '適用治療項目' },
        'coupons.pick.ticked': { en: 'ticked', 'zh-CN': '项已勾选', 'zh-Hant': '項已勾選' },
        'coupons.pick.byKeyword': { en: 'by keyword', 'zh-CN': '项由关键字', 'zh-Hant': '項由關鍵字' },
        'coupons.pick.smart': { en: 'Smart keyword filter', 'zh-CN': '智能关键字筛选', 'zh-Hant': '智能關鍵字篩選' },
        'coupons.pick.keywords': { en: 'Keywords (comma separated)', 'zh-CN': '关键字（以逗号分隔）', 'zh-Hant': '關鍵字（以逗號分隔）' },
        'coupons.pick.exclude': { en: 'Exclude words', 'zh-CN': '排除字词', 'zh-Hant': '排除字詞' },
        'coupons.pick.search': { en: 'Search treatment…', 'zh-CN': '搜寻治疗项目…', 'zh-Hant': '搜尋治療項目…' },
        'coupons.pick.hint': {
            en: 'Ticked items always fit this coupon. With the smart filter on, items whose name has a keyword (and no exclude word) are ticked for you; untick one to leave it out.',
            'zh-CN': '已勾选的项目一定适用此券。开启智能筛选后，名称含关键字（且不含排除字词）的项目会自动勾选；取消勾选即可剔除。',
            'zh-Hant': '已勾選的項目一定適用此券。開啟智能篩選後，名稱含關鍵字（且不含排除字詞）的項目會自動勾選；取消勾選即可剔除。'
        },
        'coupons.log.chart': { en: 'Chart no.', 'zh-CN': '病历号', 'zh-Hant': '病歷號' },
        'coupons.log.load': { en: 'Show', 'zh-CN': '显示', 'zh-Hant': '顯示' },
        'coupons.log.auto': { en: 'Automatic', 'zh-CN': '自动', 'zh-Hant': '自動' },
        'coupons.log.noDb': { en: 'Database not connected.', 'zh-CN': '未连接数据库。', 'zh-Hant': '未連接資料庫。' },
        'coupons.log.empty': { en: 'No coupon activity in this period.', 'zh-CN': '此期间没有优惠券记录。', 'zh-Hant': '此期間沒有優惠券記錄。' },
        'coupons.log.gift': { en: 'Gift', 'zh-CN': '赠送', 'zh-Hant': '贈送' },
        'coupons.log.issue': { en: 'Issue', 'zh-CN': '发出', 'zh-Hant': '發出' },
        'coupons.log.transfer': { en: 'Transfer', 'zh-CN': '转让', 'zh-Hant': '轉讓' },
        'coupons.log.restore': { en: 'Restore', 'zh-CN': '退回', 'zh-Hant': '退回' },
        'coupons.log.use': { en: 'Use', 'zh-CN': '使用', 'zh-Hant': '使用' },
        'coupons.log.pay': { en: 'Payment', 'zh-CN': '付款', 'zh-Hant': '付款' },
        'coupons.log.voidPay': { en: 'Void payment', 'zh-CN': '作废付款', 'zh-Hant': '作廢付款' },
        'coupons.log.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'coupons.log.referral': { en: 'Referral', 'zh-CN': '介绍', 'zh-Hant': '介紹' },
        'coupons.log.when': { en: 'When', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'coupons.log.what': { en: 'Action', 'zh-CN': '动作', 'zh-Hant': '動作' },
        'coupons.log.who': { en: 'By', 'zh-CN': '经手人', 'zh-Hant': '經手人' },
        'coupons.log.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'coupons.log.coupon': { en: 'Coupon', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'coupons.log.amount': { en: 'Amount', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'coupons.log.code': { en: 'Code', 'zh-CN': '编号', 'zh-Hant': '編號' },
        'coupons.log.note': { en: 'Detail', 'zh-CN': '详情', 'zh-Hant': '詳情' },
        'coupons.bill.applied': { en: 'Coupon applied', 'zh-CN': '已使用优惠券', 'zh-Hant': '已使用優惠券' },
        'coupons.bill.none': { en: 'No coupon', 'zh-CN': '未使用优惠券', 'zh-Hant': '未使用優惠券' },
        'coupons.bill.clinicOff': { en: 'This clinic is not in the coupon scheme.', 'zh-CN': '此诊所未加入优惠券计划。', 'zh-Hant': '此診所未加入優惠券計劃。' },
        'coupons.bill.empty': { en: 'This patient has no unused coupons.', 'zh-CN': '此病人没有未用的优惠券。', 'zh-Hant': '此病人沒有未用的優惠券。' },
        'coupons.bill.totalStays': { en: 'Total stays', 'zh-CN': '总额不变', 'zh-Hant': '總額不變' },
        'coupons.xfer.to': { en: 'Transfer selected to a patient', 'zh-CN': '将所选券转给病人', 'zh-Hant': '將所選券轉給病人' },
        'coupons.xfer.go': { en: 'Transfer', 'zh-CN': '转让', 'zh-Hant': '轉讓' },
        'coupons.xfer.missing': { en: 'Chart not found', 'zh-CN': '找不到该病历', 'zh-Hant': '找不到該病歷' },
        'coupons.xfer.onBill': { en: 'Take selected coupons off the bill before transferring them', 'zh-CN': '请先从账单移除所选券再转让', 'zh-Hant': '請先從賬單移除所選券再轉讓' },
        'coupons.xfer.pick': { en: 'Select at least one coupon', 'zh-CN': '请先选择至少一张券', 'zh-Hant': '請先選擇至少一張券' },
        'coupons.xfer.selectAll': { en: 'Select all', 'zh-CN': '全选', 'zh-Hant': '全選' },
        'coupons.xfer.multiHint': { en: 'Tick one or more coupons, then search for the destination patient.', 'zh-CN': '勾选一张或多张券，再搜索要转给的病人。', 'zh-Hant': '勾選一張或多張券，再搜尋要轉給的病人。' },
        'coupons.xfer.partial': { en: 'Transferred {n}, then stopped.', 'zh-CN': '已转让 {n} 张后中止。', 'zh-Hant': '已轉讓 {n} 張後中止。' },
        'coupons.xfer.need': { en: 'Search for the destination patient', 'zh-CN': '请搜索要转给的病人', 'zh-Hant': '請搜尋要轉給的病人' },
        'coupons.xfer.expired': { en: 'This coupon has expired', 'zh-CN': '此券已过期', 'zh-Hant': '此券已過期' },
        'coupons.xfer.locked': {
            en: 'New-chart and referral coupons stay with the patient',
            'zh-CN': '新客券及介绍新客券不可转让',
            'zh-Hant': '新客券及介紹新客券不可轉讓'
        },
        'coupons.xfer.same': { en: 'That is the same chart', 'zh-CN': '这是同一个病历', 'zh-Hant': '這是同一個病歷' },
        'coupons.xfer.notUnused': { en: 'Only an unused coupon can be transferred', 'zh-CN': '只可转让未使用的券', 'zh-Hant': '只可轉讓未使用的券' },
        'coupons.cash.title': { en: 'Using cash coupons on one bill', 'zh-CN': '同一张单使用现金券', 'zh-Hant': '同一張單使用現金券' },
        'coupons.cash.count': { en: 'Cash coupons per bill', 'zh-CN': '每张单现金券数量', 'zh-Hant': '每張單現金券數量' },
        'coupons.cash.maxOff': { en: 'Max cash off per bill', 'zh-CN': '每张单现金券扣减上限', 'zh-Hant': '每張單現金券扣減上限' },
        'coupons.cash.ofBill': { en: 'of the bill', 'zh-CN': '账单金额', 'zh-Hant': '賬單金額' },
        'coupons.cash.sumCount': { en: 'Up to', 'zh-CN': '最多', 'zh-Hant': '最多' },
        'coupons.cash.sumPer': { en: 'cash coupons per bill', 'zh-CN': '张现金券／每张单', 'zh-Hant': '張現金券／每張單' },
        'coupons.cash.sumMax': { en: 'at most', 'zh-CN': '最多扣', 'zh-Hant': '最多扣' },
        'coupons.cash.noLimit': { en: 'no amount limit', 'zh-CN': '不设金额上限', 'zh-Hant': '不設金額上限' },
        'coupons.cash.sumAny': { en: 'Any number of cash coupons per bill', 'zh-CN': '每张单现金券数量不限', 'zh-Hant': '每張單現金券數量不限' },
        'coupons.cash.anyCount': { en: 'No limit', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'coupons.cash.upTo': { en: 'up to', 'zh-CN': '上限', 'zh-Hant': '上限' },
        'coupons.void.stuck': {
            en: 'A spend coupon earned by this bill was already used, so it cannot be taken back:',
            'zh-CN': '此账单所赚取的满额券已被使用，无法收回：',
            'zh-Hant': '此賬單所賺取的滿額券已被使用，無法收回：'
        },
        'coupons.void.payment': {
            en: 'Payment voided: the spend coupon earned by this bill was taken back. It is issued again when the bill is fully paid.',
            'zh-CN': '付款已作废：此账单所赚取的满额券已收回，账单再次全数付清时会重新发出。',
            'zh-Hant': '付款已作廢：此賬單所賺取的滿額券已收回，賬單再次全數付清時會重新發出。'
        },
        'coupons.ref.pickPh': { en: 'Search chart no. / name / phone', 'zh-CN': '搜索病历号／姓名／电话', 'zh-Hant': '搜尋病歷號／姓名／電話' },
        'coupons.ref.minFirst': { en: 'Min first-visit payment HK$ (full or part payment)', 'zh-CN': '首次就诊最低付款 HK$（全数或部分付款）', 'zh-Hant': '首次診症最低付款 HK$（全數或部分付款）' },
        'coupons.ref.cfgHint': {
            en: 'The referrer gets this coupon as soon as the new patient has paid at least the minimum in cash on one bill — a full payment or a part payment both count (blank = any amount). Pick the referrer in “Referred by” on the patient form and choose this coupon or reward points (set in Reward Points configuration).',
            'zh-CN': '新病人在同一张账单的现金付款累计达最低金额（全数或部分付款均计算；留空＝不限），介绍人即获发此券。请在病人表格的「转介人」选择介绍人，并选择优惠券或积分（积分于积分设定中设定）。',
            'zh-Hant': '新病人在同一張賬單的現金付款累計達最低金額（全數或部分付款均計算；留空＝不限），介紹人即獲發此券。請在病人表格的「轉介人」選擇介紹人，並選擇優惠券或積分（積分於積分設定中設定）。'
        },
        'coupons.ref.cfgHintLadder': {
            en: 'The referrer gets a cash coupon worth {P}% of the cash the new patient paid on the bill, once a bill of at least HK${MIN} is fully paid — the more the friend spends, the bigger the coupon, up to HK${MAX} (a HK${TOP} bill). Rounded down to HK${STEP}. Pick the referrer in “Referred by” on the patient form and choose this coupon or reward points (set in Reward Points configuration).',
            'zh-CN': '新病人一张至少 HK${MIN} 的账单全数付清后，介绍人获发相等于该账单现金付款 {P}% 的现金券——朋友消费越多，现金券越大，最高 HK${MAX}（账单 HK${TOP}）。金额向下取整至 HK${STEP}。请在病人表格的「转介人」选择介绍人，并选择优惠券或积分（积分于积分设定中设定）。',
            'zh-Hant': '新病人一張至少 HK${MIN} 的賬單全數付清後，介紹人獲發相等於該賬單現金付款 {P}% 的現金券——朋友消費越多，現金券越大，最高 HK${MAX}（賬單 HK${TOP}）。金額向下取整至 HK${STEP}。請在病人表格的「轉介人」選擇介紹人，並選擇優惠券或積分（積分於積分設定中設定）。'
        },
        'coupons.ref.pct': { en: '% of the friend’s bill', 'zh-CN': '朋友账单的 %', 'zh-Hant': '朋友賬單的 %' },
        'coupons.ref.max': { en: 'Max coupon HK$', 'zh-CN': '现金券上限 HK$', 'zh-Hant': '現金券上限 HK$' },
        'coupons.ref.step': { en: 'Round down to HK$', 'zh-CN': '向下取整至 HK$', 'zh-Hant': '向下取整至 HK$' },
        'coupons.ref.minBill': { en: 'Min bill HK$ (fully paid)', 'zh-CN': '最低账单 HK$（全数付清）', 'zh-Hant': '最低賬單 HK$（全數付清）' },
        'coupons.ref.fixed': { en: 'Fixed HK$ (when % is blank)', 'zh-CN': '固定 HK$（% 留空时）', 'zh-Hant': '固定 HK$（% 留空時）' },
        'coupons.ref.ladder': { en: 'Referral coupon ladder', 'zh-CN': '介绍券阶梯', 'zh-Hant': '介紹券階梯' },
        'coupons.ref.aLadder': { en: 'a referral coupon worth {P}% of the bill', 'zh-CN': '相等于账单 {P}% 的介绍券', 'zh-Hant': '相等於賬單 {P}% 的介紹券' },
        'coupons.ref.afterFull': { en: 'once this patient’s bill is fully paid', 'zh-CN': '于此病人的账单全数付清后发出', 'zh-Hant': '於此病人的賬單全數付清後發出' },
        'coupons.ref.soFar': { en: 'coupon so far', 'zh-CN': '目前券值', 'zh-Hant': '目前券值' },
        'coupons.ref.r.waitFull': {
            en: 'Waiting until this bill is fully paid — the referral coupon is worked out from the full payment',
            'zh-CN': '等待此账单全数付清——介绍券按全数付款计算',
            'zh-Hant': '等待此賬單全數付清——介紹券按全數付款計算'
        },
        'coupons.ref.title': { en: 'Referral coupons', 'zh-CN': '介绍券记录', 'zh-Hant': '介紹券記錄' },
        'coupons.ref.listHint': {
            en: 'Coupon-reward referrals only. Pending waits for the new patient’s fully paid bill of at least the minimum. Points-reward referrals are on Configuration → Reward Points. Blocked shows why no coupon was given.',
            'zh-CN': '只列出优惠券介绍记录。「等待中」表示等待新病人至少达最低金额的账单全数付清。积分介绍记录在「设定 → 积分」。「不发出」会显示原因。',
            'zh-Hant': '只列出優惠券介紹記錄。「等待中」表示等待新病人至少達最低金額的賬單全數付清。積分介紹記錄在「設定 → 積分」。「不發出」會顯示原因。'
        },
        'coupons.ref.nonePoints': { en: 'No referral-points records yet.', 'zh-CN': '暂无介绍积分记录。', 'zh-Hant': '暫無介紹積分記錄。' },
        'coupons.ref.bonusTitle': { en: 'Refer a friend bonus activated', 'zh-CN': '介绍新客奖赏已启动', 'zh-Hant': '介紹新客獎賞已啟動' },
        'coupons.ref.bonusCoupon': { en: 'Referrer #{REF} gets a HK${N} coupon', 'zh-CN': '介绍人 #{REF} 获发 HK${N} 优惠券', 'zh-Hant': '介紹人 #{REF} 獲發 HK${N} 優惠券' },
        'coupons.ref.bonusPts': { en: 'Referrer #{REF} gets +{N} reward points', 'zh-CN': '介绍人 #{REF} 获发 +{N} 积分', 'zh-Hant': '介紹人 #{REF} 獲發 +{N} 積分' },
        'coupons.ref.heldTitle': { en: 'Refer a friend: not given yet', 'zh-CN': '介绍新客奖赏：暂未发出', 'zh-Hant': '介紹新客獎賞：暫未發出' },
        'coupons.ref.heldReferrer': { en: 'referrer', 'zh-CN': '介绍人', 'zh-Hant': '介紹人' },
        'coupons.ref.bonusPaid': { en: '#{FRIEND} paid HK${PAID} on this bill', 'zh-CN': '#{FRIEND} 此账单已付 HK${PAID}', 'zh-Hant': '#{FRIEND} 此賬單已付 HK${PAID}' },
        'coupons.ref.noReward': { en: 'no referral reward', 'zh-CN': '不发介绍奖赏', 'zh-Hant': '不發介紹獎賞' },
        'coupons.ref.gets': { en: 'gets', 'zh-CN': '将获', 'zh-Hant': '將獲' },
        'coupons.ref.aCoupon': { en: 'a referral coupon', 'zh-CN': '介绍券', 'zh-Hant': '介紹券' },
        'coupons.ref.points': { en: 'reward points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'coupons.ref.issuedPts': { en: 'Referral points sent to the referrer', 'zh-CN': '介绍积分已发给介绍人', 'zh-Hant': '介紹積分已發給介紹人' },
        'coupons.ref.rewardWith': { en: 'Reward the referrer with', 'zh-CN': '介绍人奖赏', 'zh-Hant': '介紹人獎賞' },
        'coupons.ref.kindCoupon': { en: 'Discount coupon', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'coupons.ref.kindPoints': { en: 'Reward points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'coupons.ref.colReward': { en: 'Reward', 'zh-CN': '奖赏', 'zh-Hant': '獎賞' },
        'coupons.ref.r.pointsOff': { en: 'Referral points are switched off in Reward Points configuration', 'zh-CN': '「介绍新客」积分已在积分设定中关闭', 'zh-Hant': '「介紹新客」積分已在積分設定中關閉' },
        'coupons.ref.r.pointsClinic': { en: 'This clinic or the bill’s doctor is switched off in the reward points scheme (Configuration → Reward Points)', 'zh-CN': '此诊所或账单医生未参加积分计划（设定 → 积分）', 'zh-Hant': '此診所或賬單醫生未參加積分計劃（設定 → 積分）' },
        'coupons.ref.r.spent': { en: 'Referral points were already used, so they were not taken back', 'zh-CN': '介绍积分已被使用，未能收回', 'zh-Hant': '介紹積分已被使用，未能收回' },
        'coupons.ref.r.noScheme': { en: 'This clinic is in neither scheme, so no referral reward', 'zh-CN': '此诊所未参加任何计划，不发介绍奖赏', 'zh-Hant': '此診所未參加任何計劃，不發介紹獎賞' },
        'rewards.cfg.refTitle': { en: 'Refer a friend (points)', 'zh-CN': '介绍新客（积分）', 'zh-Hant': '介紹新客（積分）' },
        'rewards.cfg.refBlurb': {
            en: 'The referrer gets these points as soon as the new patient has paid at least the minimum in cash on one bill — a full payment or a part payment both count. Staff choose points or a discount coupon under “Referred by”; a choice is greyed out where the clinic is not in that scheme.',
            'zh-CN': '新病人在同一张账单的现金付款累计达最低金额（全数或部分付款均计算），介绍人即获发此积分。职员在「转介人」下选择积分或优惠券；诊所未参加的计划会显示为灰色。',
            'zh-Hant': '新病人在同一張賬單的現金付款累計達最低金額（全數或部分付款均計算），介紹人即獲發此積分。職員在「轉介人」下選擇積分或優惠券；診所未參加的計劃會顯示為灰色。'
        },
        'rewards.cfg.refOn': { en: 'Give reward points for referrals', 'zh-CN': '介绍新客可获积分', 'zh-Hant': '介紹新客可獲積分' },
        'rewards.cfg.refPoints': { en: 'Points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'rewards.cfg.refMin': { en: 'Min first-visit payment HK$ (full or part payment)', 'zh-CN': '首次就诊最低付款 HK$（全数或部分付款）', 'zh-Hant': '首次診症最低付款 HK$（全數或部分付款）' },
        'rewards.cfg.refLogHint': {
            en: 'Points-reward referrals only. Pending waits for the new patient to pay at least the minimum in cash on one bill (full or part payment). Coupon-reward referrals are on Configuration → Discount Coupons.',
            'zh-CN': '只列出积分介绍记录。「等待中」表示等待新病人在一张账单现金付款达最低金额（全数或部分付款）。优惠券介绍记录在「设定 → 优惠券」。',
            'zh-Hant': '只列出積分介紹記錄。「等待中」表示等待新病人在一張賬單現金付款達最低金額（全數或部分付款）。優惠券介紹記錄在「設定 → 優惠券」。'
        },
        'coupons.ref.after': { en: 'once this patient has paid the minimum on a bill (full or part payment)', 'zh-CN': '于此病人在一张账单付款达最低金额后发出（全数或部分付款）', 'zh-Hant': '於此病人在一張賬單付款達最低金額後發出（全數或部分付款）' },
        'coupons.ref.min': { en: 'min', 'zh-CN': '最低', 'zh-Hant': '最低' },
        'coupons.ref.recorded': { en: 'Referral already recorded', 'zh-CN': '已有介绍记录', 'zh-Hant': '已有介紹記錄' },
        'coupons.ref.waitNote': { en: 'for now', 'zh-CN': '目前', 'zh-Hant': '目前' },
        'coupons.ref.issued': { en: 'Referral coupon sent to the referrer', 'zh-CN': '介绍券已发给介绍人', 'zh-Hant': '介紹券已發給介紹人' },
        'coupons.ref.noTable': {
            en: 'Referrals table not set up yet — run discount_coupon_referrals.sql in Supabase.',
            'zh-CN': '尚未建立介绍记录表——请在 Supabase 执行 discount_coupon_referrals.sql。',
            'zh-Hant': '尚未建立介紹記錄表——請在 Supabase 執行 discount_coupon_referrals.sql。'
        },
        'coupons.ref.none': { en: 'No referral-coupon records yet.', 'zh-CN': '暂无介绍券记录。', 'zh-Hant': '暫無介紹券記錄。' },
        'coupons.ref.colFriend': { en: 'New patient', 'zh-CN': '新病人', 'zh-Hant': '新病人' },
        'coupons.ref.colReferrer': { en: 'Referrer', 'zh-CN': '介绍人', 'zh-Hant': '介紹人' },
        'coupons.ref.colStatus': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'coupons.ref.s.pending': { en: 'Pending', 'zh-CN': '等待中', 'zh-Hant': '等待中' },
        'coupons.ref.s.issued': { en: 'Issued', 'zh-CN': '已发出', 'zh-Hant': '已發出' },
        'coupons.ref.s.blocked': { en: 'Blocked', 'zh-CN': '不发出', 'zh-Hant': '不發出' },
        'coupons.ref.s.void': { en: 'Void', 'zh-CN': '已作废', 'zh-Hant': '已作廢' },
        'coupons.ref.r.noReferrer': { en: 'No chart with that number', 'zh-CN': '找不到此病历号', 'zh-Hant': '找不到此病歷號' },
        'coupons.ref.r.already': { en: 'This patient already has a referrer recorded', 'zh-CN': '此病人已有介绍人记录', 'zh-Hant': '此病人已有介紹人記錄' },
        'coupons.ref.r.off': { en: 'Refer a friend is switched off in Configuration', 'zh-CN': '「介绍新客」已在设定中关闭', 'zh-Hant': '「介紹新客」已在設定中關閉' },
        'coupons.ref.r.clinic': { en: 'This clinic or the bill’s doctor is switched off in the coupon scheme (Configuration → Discount Coupons)', 'zh-CN': '此诊所或账单医生未参加优惠券计划（设定 → 优惠券）', 'zh-Hant': '此診所或賬單醫生未參加優惠券計劃（設定 → 優惠券）' },
        'coupons.ref.r.window': { en: 'A referrer can only be added within 30 days of registration', 'zh-CN': '只可于登记后 30 天内加入介绍人', 'zh-Hant': '只可於登記後 30 天內加入介紹人' },
        'coupons.ref.r.same': {
            en: 'Referrer looks like the same person (same chart or HKID). A shared phone counts only when an HKID is missing.',
            'zh-CN': '介绍人与病人似为同一人（同病历或身份证）。缺少身份证时，相同电话也算同一人。',
            'zh-Hant': '介紹人與病人似為同一人（同病歷或身份證）。缺少身份證時，相同電話也算同一人。'
        },
        'coupons.ref.r.newer': { en: 'Referrer’s chart is newer than this patient’s', 'zh-CN': '介绍人的病历比此病人新', 'zh-Hant': '介紹人的病歷比此病人新' },
        'coupons.ref.r.notNew': { en: 'This patient already had an earlier chart', 'zh-CN': '此病人之前已有病历', 'zh-Hant': '此病人之前已有病歷' },
        'coupons.ref.r.min': { en: 'Paid so far on the bill is below the minimum', 'zh-CN': '账单已付金额低于最低金额', 'zh-Hant': '賬單已付金額低於最低金額' },
        'coupons.ref.r.full': { en: 'Referrer’s wallet is full', 'zh-CN': '介绍人的钱包已满', 'zh-Hant': '介紹人的錢包已滿' },
        'coupons.ref.r.holding': { en: 'Referrer already holds the most referral coupons allowed', 'zh-CN': '介绍人持有的介绍券已达上限', 'zh-Hant': '介紹人持有的介紹券已達上限' },
        'coupons.ref.r.cap': { en: 'Referral coupon issue limit reached', 'zh-CN': '介绍券发出数量已达上限', 'zh-Hant': '介紹券發出數量已達上限' },
        'coupons.ref.r.budget': { en: 'Referral coupon budget used up', 'zh-CN': '介绍券预算已用完', 'zh-Hant': '介紹券預算已用完' },
        'coupons.ref.r.voided': { en: 'The paid bill was voided; waiting for another paid visit', 'zh-CN': '已付账单被作废；等待下次付款', 'zh-Hant': '已付賬單被作廢；等待下次付款' },
        'coupons.ref.r.deleted': { en: 'Chart deleted', 'zh-CN': '病历已删除', 'zh-Hant': '病歷已刪除' },
        'coupons.ref.r.insert': { en: 'Could not save the coupon; tries again at the next paid visit', 'zh-CN': '未能储存优惠券；下次付款时再试', 'zh-Hant': '未能儲存優惠券；下次付款時再試' },
        'coupons.wqr.btn': { en: 'Wallet QR', 'zh-CN': '钱包二维码', 'zh-Hant': '錢包 QR 碼' },
        'coupons.wqr.title': { en: 'Coupon wallet on the phone', 'zh-CN': '手机查看优惠券钱包', 'zh-Hant': '手機查看優惠券錢包' },
        'coupons.wqr.hint': {
            en: 'Ask the patient to scan this with the phone camera. They can browse their coupons only — nothing can be used, added or removed from the phone.',
            'zh-CN': '请病人用手机相机扫描。病人只可浏览自己的优惠券，不能在手机上使用、新增或删除。',
            'zh-Hant': '請病人用手機相機掃描。病人只可瀏覽自己的優惠券，不能在手機上使用、新增或刪除。'
        },
        'coupons.wqr.making': { en: 'Making the QR code…', 'zh-CN': '正在生成二维码…', 'zh-Hant': '正在產生 QR 碼…' },
        'coupons.wqr.local': {
            en: 'This address only works on this computer. Set the public address in Phone scan first, or the phone cannot open it.',
            'zh-CN': '此地址只在本机有效。请先在手机扫描设定公开地址，否则手机无法打开。',
            'zh-Hant': '此地址只在本機有效。請先在手機掃描設定公開地址，否則手機無法開啟。'
        },
        'coupons.wqr.link': { en: 'Wallet link', 'zh-CN': '钱包链接', 'zh-Hant': '錢包連結' },
        'coupons.wqr.reset': { en: 'New QR code', 'zh-CN': '重新生成二维码', 'zh-Hant': '重新產生 QR 碼' },
        'coupons.wqr.copy': { en: 'Copy link', 'zh-CN': '复制链接', 'zh-Hant': '複製連結' },
        'coupons.wqr.copied': { en: 'Copied', 'zh-CN': '已复制', 'zh-Hant': '已複製' },
        'coupons.wqr.resetNote': {
            en: 'New QR code stops the old one from working (for example if the patient lost the phone).',
            'zh-CN': '重新生成后，旧二维码即失效（例如病人遗失手机时）。',
            'zh-Hant': '重新產生後，舊 QR 碼即失效（例如病人遺失手機時）。'
        },
        'coupons.wqr.resetAsk': { en: 'Make a new QR code? The old one will stop working.', 'zh-CN': '重新生成二维码？旧的将会失效。', 'zh-Hant': '重新產生 QR 碼？舊的將會失效。' },
        'coupons.wqr.noSql': {
            en: 'The phone wallet is not set up yet. Run discount_coupon_wallet.sql in Supabase first.',
            'zh-CN': '手机钱包尚未设定，请先在 Supabase 执行 discount_coupon_wallet.sql。',
            'zh-Hant': '手機錢包尚未設定，請先在 Supabase 執行 discount_coupon_wallet.sql。'
        },
        'coupons.wqr.fail': { en: 'Could not make the wallet link. Try again.', 'zh-CN': '无法生成钱包链接，请再试。', 'zh-Hant': '無法產生錢包連結，請再試。' },
        'coupons.wqr.qrFail': { en: 'The QR code could not be drawn. Copy the link instead.', 'zh-CN': '无法生成二维码，请复制链接。', 'zh-Hant': '無法產生 QR 碼，請複製連結。' },
        'coupons.wqr.png': { en: 'Download PNG', 'zh-CN': '下载 PNG', 'zh-Hant': '下載 PNG' },
        'coupons.wqr.clickCopy': { en: '(click to copy)', 'zh-CN': '（点击复制）', 'zh-Hant': '（點擊複製）' },
        'coupons.wqr.clickCopyTitle': { en: 'Click to copy the link', 'zh-CN': '点击复制链接', 'zh-Hant': '點擊複製連結' },
        'coupons.wqr.print': { en: 'Print slip', 'zh-CN': '打印小卡', 'zh-Hant': '列印小卡' },
        'coupons.wqr.whatsapp': { en: 'WhatsApp', 'zh-CN': 'WhatsApp', 'zh-Hant': 'WhatsApp' },
        'coupons.wqr.waTitle': {
            en: 'Open WhatsApp with the link ready — press Send in WhatsApp',
            'zh-CN': '打开 WhatsApp 并预填链接，请在 WhatsApp 按发送',
            'zh-Hant': '開啟 WhatsApp 並預填連結，請在 WhatsApp 按傳送'
        },
        'coupons.wqr.noPhone': {
            en: 'No phone number on this chart — type one in',
            'zh-CN': '此病历没有电话号码，请输入',
            'zh-Hant': '此病歷沒有電話號碼，請輸入'
        },
        'coupons.wqr.waTo': { en: 'WhatsApp to (phone)', 'zh-CN': 'WhatsApp 发送至（电话）', 'zh-Hant': 'WhatsApp 傳送至（電話）' },
        'coupons.wqr.waPhonePh': { en: 'e.g. 9123 4567', 'zh-CN': '例如 9123 4567', 'zh-Hant': '例如 9123 4567' },
        'coupons.wqr.waLocalAsk': {
            en: 'This link only works on this computer, so the patient cannot open it. Send anyway?',
            'zh-CN': '此链接只能在这部电脑打开，病人无法使用。仍要发送？',
            'zh-Hant': '此連結只能在這部電腦開啟，病人無法使用。仍要傳送？'
        },
        'coupons.wqr.noPatient': { en: 'This chart could not be found. Save the patient first, then try again.', 'zh-CN': '找不到此病历，请先保存病人资料再试。', 'zh-Hant': '找不到此病歷，請先儲存病人資料再試。' },
        'coupons.wqr.offline': { en: 'No connection to the database. Check the internet and try again.', 'zh-CN': '无法连接数据库，请检查网络后再试。', 'zh-Hant': '無法連接資料庫，請檢查網絡後再試。' },
        'coupons.wqr.detail': { en: 'Database says', 'zh-CN': '数据库信息', 'zh-Hant': '資料庫訊息' },
        'coupons.wqr.centre': { en: '優惠券', 'zh-CN': '優惠券', 'zh-Hant': '優惠券' },
        'coupons.wqr.slipTitle': { en: '我的優惠券 My coupons', 'zh-CN': '我的優惠券 My coupons', 'zh-Hant': '我的優惠券 My coupons' },
        'coupons.wqr.slipTip': {
            en: '用手機相機掃描，即可查看你的優惠券。 Scan with the phone camera to see your coupons.',
            'zh-CN': '用手機相機掃描，即可查看你的優惠券。 Scan with the phone camera to see your coupons.',
            'zh-Hant': '用手機相機掃描，即可查看你的優惠券。 Scan with the phone camera to see your coupons.'
        },
        'coupons.wqr.slipKeep': {
            en: '請勿轉發此二維碼。 Please do not share this QR code.',
            'zh-CN': '請勿轉發此二維碼。 Please do not share this QR code.',
            'zh-Hant': '請勿轉發此二維碼。 Please do not share this QR code.'
        },
        'coupons.cash.pctLabel': { en: 'Max % of the bill', 'zh-CN': '最多扣账单百分比', 'zh-Hant': '最多扣賬單百分比' },
        'coupons.cash.amtLabel': { en: 'Max HK$ per bill', 'zh-CN': '每张单最多扣（HK$）', 'zh-Hant': '每張單最多扣（HK$）' },
        'coupons.cash.hint': {
            en: 'Cash, spend, new-chart and Refer a friend coupons stack under the same per-bill cash limit. Default: any number, up to HK$3,000 per bill, no % limit. If you also set a %, both limits apply and the smaller one wins. Leave a box blank to drop that limit. The percentage is of the whole bill before coupons.',
            'zh-CN': '现金券、满额券、新客券及介绍券可叠加使用，共用同一张单的现金券上限。预设：数量不限，每张单最多扣HK$3,000，不设百分比上限。如另设百分比，两个上限同时生效，以较低者为准。留空即取消该项上限；百分比按使用优惠券前的整张账单金额计算。',
            'zh-Hant': '現金券、滿額券、新客券及介紹券可疊加使用，共用同一張單的現金券上限。預設：數量不限，每張單最多扣HK$3,000，不設百分比上限。如另設百分比，兩個上限同時生效，以較低者為準。留空即取消該項上限；百分比按使用優惠券前的整張賬單金額計算。'
        },
        'coupons.cash.tooMany': { en: 'Cash coupons per bill', 'zh-CN': '每张单现金券数量上限', 'zh-Hant': '每張單現金券數量上限' },
        'coupons.cash.untickOne': { en: 'Untick one to use this one instead.', 'zh-CN': '请先取消一张再选这张。', 'zh-Hant': '請先取消一張再選這張。' },
        'coupons.cash.capReached': { en: 'Cash limit reached', 'zh-CN': '已达现金券扣减上限', 'zh-Hant': '已達現金券扣減上限' },
        'coupons.cash.covered': {
            en: 'The bill is already covered, so this coupon is not needed.',
            'zh-CN': '账单已全数扣减，毋须再用这张券。',
            'zh-Hant': '賬單已全數扣減，毋須再用這張券。'
        },
        'coupons.cash.lostShort': { en: 'HK$', 'zh-CN': 'HK$', 'zh-Hant': 'HK$' },
        'coupons.cash.lost': { en: 'lost', 'zh-CN': '作废', 'zh-Hant': '作廢' },
        'coupons.cash.lostLong': {
            en: 'of coupon value is lost (no change given)',
            'zh-CN': '券值作废（不设找赎）',
            'zh-Hant': '券值作廢（不設找贖）'
        },
        'coupons.auth.giftTitle': { en: 'Confirm gift', 'zh-CN': '确认赠送', 'zh-Hant': '確認贈送' },
        'coupons.auth.xferTitle': { en: 'Confirm transfer', 'zh-CN': '确认转让', 'zh-Hant': '確認轉讓' },
        'coupons.auth.confirm': { en: 'Confirm', 'zh-CN': '确认', 'zh-Hant': '確認' },
        'coupons.auth.thisPatient': { en: 'this patient', 'zh-CN': '此病人', 'zh-Hant': '此病人' },
        'coupons.auth.logged': {
            en: 'This will be recorded in the coupon log under your login.',
            'zh-CN': '此操作会以你的登入记录在优惠券记录中。',
            'zh-Hant': '此操作會以你的登入記錄在優惠券記錄中。'
        },
        'coupons.auth.needed': {
            en: 'Asks for your own login and password, then records it in the coupon log.',
            'zh-CN': '需输入你自己的登入及密码，并记录在优惠券记录中。',
            'zh-Hant': '需輸入你自己的登入及密碼，並記錄在優惠券記錄中。'
        },
        'coupons.notice.giftedOk': { en: 'added to the wallet.', 'zh-CN': '已加入钱包。', 'zh-Hant': '已加入錢包。' },
        'coupons.notice.loggedUnder': { en: 'Logged under', 'zh-CN': '记录于登入', 'zh-Hant': '記錄於登入' },
        'coupons.notice.logFail': {
            en: 'The coupon log entry could not be saved — tell the admin.',
            'zh-CN': '未能写入优惠券记录，请通知管理员。',
            'zh-Hant': '未能寫入優惠券記錄，請通知管理員。'
        },
        'coupons.xfer.which': { en: 'Coupons to transfer', 'zh-CN': '要转让的券', 'zh-Hant': '要轉讓的券' },
        'coupons.xfer.toChart': { en: 'To patient', 'zh-CN': '转给病人', 'zh-Hant': '轉給病人' },
        'coupons.xfer.searchPh': { en: '🔍  Search by name, no., phone, HKID…', 'zh-CN': '🔍  按姓名、编号、电话、身份证…搜索', 'zh-Hant': '🔍  按姓名、編號、電話、身份證…搜尋' },
        'coupons.xfer.noneMovable': {
            en: 'No coupon here can be transferred. Coupons on this bill, expired coupons, and new-chart or referral coupons stay with this patient.',
            'zh-CN': '这里没有可转让的券。已用在此账单、已过期，以及新症或推荐券都只属于此病人。',
            'zh-Hant': '這裡沒有可轉讓的券。已用在此賬單、已過期，以及新症或推薦券都只屬於此病人。'
        },
        'coupons.tab.use': { en: 'Use', 'zh-CN': '使用', 'zh-Hant': '使用' },
        'coupons.tab.gift': { en: 'Gift', 'zh-CN': '赠送', 'zh-Hant': '贈送' },
        'coupons.tab.transfer': { en: 'Transfer', 'zh-CN': '转让', 'zh-Hant': '轉讓' },
        'coupons.sum.none': { en: 'No unused coupons in this wallet', 'zh-CN': '钱包内没有未使用的券', 'zh-Hant': '錢包內沒有未使用的券' },
        'coupons.sum.coupons': { en: 'coupons', 'zh-CN': '张券', 'zh-Hant': '張券' },
        'coupons.sum.value': { en: 'cash value', 'zh-CN': '现金面值', 'zh-Hant': '現金面值' },
        'coupons.sum.next': { en: 'next expiry', 'zh-CN': '最快到期', 'zh-Hant': '最快到期' },
        'coupons.exp.today': { en: 'Last day today', 'zh-CN': '今天到期', 'zh-Hant': '今天到期' },
        'coupons.exp.daysLeft': { en: 'days left', 'zh-CN': '天后到期', 'zh-Hant': '天後到期' },
        'coupons.exp.until': { en: 'Valid until', 'zh-CN': '有效至', 'zh-Hant': '有效至' },
        'coupons.exp.valid': { en: 'Valid', 'zh-CN': '有效', 'zh-Hant': '有效' },
        'coupons.exp.days': { en: 'days', 'zh-CN': '天', 'zh-Hant': '天' },
        'coupons.kind.cash': { en: 'Cash', 'zh-CN': '现金', 'zh-Hant': '現金' },
        'coupons.kind.spend': { en: 'Spend reward', 'zh-CN': '消费奖赏', 'zh-Hant': '消費獎賞' },
        'coupons.kind.welcome': { en: 'Welcome', 'zh-CN': '新症', 'zh-Hant': '新症' },
        'coupons.kind.referral': { en: 'Referral', 'zh-CN': '推荐', 'zh-Hant': '推薦' },
        'coupons.kind.free': { en: 'Free treatment', 'zh-CN': '免费治疗', 'zh-Hant': '免費治療' },
        'coupons.kind.treat': { en: 'Treatment', 'zh-CN': '治疗', 'zh-Hant': '治療' },
        'coupons.face.free': { en: 'FREE', 'zh-CN': '免费', 'zh-Hant': '免費' },
        'coupons.face.max': { en: 'up to', 'zh-CN': '最多', 'zh-Hant': '最多' },
        'coupons.prog.top': { en: 'Top spend reward reached', 'zh-CN': '已达最高消费奖赏', 'zh-Hant': '已達最高消費獎賞' },
        'coupons.prog.label': { en: 'Progress to the next spend reward', 'zh-CN': '距离下一个消费奖赏', 'zh-Hant': '距離下一個消費獎賞' },
        'coupons.badge.on': { en: 'On', 'zh-CN': '已开启', 'zh-Hant': '已開啟' },
        'coupons.badge.off': { en: 'Off', 'zh-CN': '已关闭', 'zh-Hant': '已關閉' },
        'coupons.badge.setup': { en: 'Needs setup', 'zh-CN': '需设定', 'zh-Hant': '需設定' },
        'coupons.badge.full': { en: 'Limit reached', 'zh-CN': '已达上限', 'zh-Hant': '已達上限' },
        'coupons.ladder.title': { en: 'Spend ladder', 'zh-CN': '消费阶梯', 'zh-Hant': '消費階梯' },
        'coupons.ladder.empty': { en: 'No spend tiers filled in yet.', 'zh-CN': '尚未填写消费阶梯。', 'zh-Hant': '尚未填寫消費階梯。' },
        'coupons.ladder.blank': { en: 'more rows left blank.', 'zh-CN': '行仍留空。', 'zh-Hant': '行仍留空。' },
        'coupons.banner.off': { en: 'Coupons are switched off at', 'zh-CN': '以下诊所未开启优惠券：', 'zh-Hant': '以下診所未開啟優惠券：' },
        'coupons.banner.offHint': {
            en: 'Bills at these clinics do not use or earn coupons.',
            'zh-CN': '这些诊所的账单不会使用或赚取优惠券。',
            'zh-Hant': '這些診所的賬單不會使用或賺取優惠券。'
        },
        'coupons.log.csv': { en: 'Export CSV', 'zh-CN': '导出 CSV', 'zh-Hant': '匯出 CSV' },
        'coupons.cfg.cap': { en: 'Issue cap', 'zh-CN': '发放上限', 'zh-Hant': '發放上限' },
        'coupons.cfg.budget': { en: 'Budget HK$', 'zh-CN': '预算 HK$', 'zh-Hant': '預算 HK$' },
        'coupons.cfg.issued': { en: 'Issued', 'zh-CN': '已发出', 'zh-Hant': '已發出' },
        'coupons.cfg.budgetUsed': { en: 'Budget used', 'zh-CN': '已用预算', 'zh-Hant': '已用預算' },
        'coupons.cfg.capHint': {
            en: 'Issue cap and budget are optional. Leave them blank for no limit. Voided coupons do not count.',
            'zh-CN': '发放上限及预算可留空，即不设限制。已作废的券不计算在内。',
            'zh-Hant': '發放上限及預算可留空，即不設限制。已作廢的券不計算在內。'
        },
        'coupons.notice.gifted': { en: 'added to the wallet. Logged under', 'zh-CN': '已存入钱包。记录经手人', 'zh-Hant': '已存入錢包。記錄經手人' },
        'coupons.why.item': {
            en: 'No treatment on this bill matches this coupon. Pick the item from the treatment list',
            'zh-CN': '此账单没有符合此券的治疗项目，请从治疗项目表选择',
            'zh-Hant': '此賬單沒有符合此券的治療項目，請從治療項目表選擇'
        },
        'coupons.why.noItems': { en: 'No treatments are ticked for this coupon in Configuration', 'zh-CN': '设定中此券未勾选任何治疗项目', 'zh-Hant': '設定中此券未勾選任何治療項目' },
        'coupons.why.next': { en: 'Earned from this bill, so it can be used from the next bill', 'zh-CN': '此券由本单赚取，下一张单起可用', 'zh-Hant': '此券由本單賺取，下一張單起可用' },
        'coupons.why.zero': { en: 'Nothing left on the bill for this coupon to take off', 'zh-CN': '账单已无余额可供此券扣减', 'zh-Hant': '賬單已無餘額可供此券扣減' },
        'coupons.reason.item': { en: 'Add the matching treatment', 'zh-CN': '需加入相符治疗', 'zh-Hant': '需加入相符治療' },
        'coupons.reason.short': { en: 'Short by', 'zh-CN': '还差', 'zh-Hant': '還差' },
        'coupons.reason.expired': { en: 'Expired', 'zh-CN': '已过期', 'zh-Hant': '已過期' },
        'coupons.reason.used': { en: 'Used', 'zh-CN': '已使用', 'zh-Hant': '已使用' },
        'coupons.reason.next': { en: 'For a later bill', 'zh-CN': '下次账单可用', 'zh-Hant': '下次賬單可用' },
        'coupons.grant.cashRange': { en: 'Type HK$1 to HK$200', 'zh-CN': '输入 HK$1 至 HK$200', 'zh-Hant': '輸入 HK$1 至 HK$200' },
        'coupons.grant.ceiling': { en: 'ceiling', 'zh-CN': '上限', 'zh-Hant': '上限' },
        'coupons.grant.amount': { en: 'Enter HK$1 to HK$200', 'zh-CN': '请输入 HK$1 至 HK$200', 'zh-Hant': '請輸入 HK$1 至 HK$200' },
        'coupons.grant.full': { en: 'Wallet already holds 20 unused coupons', 'zh-CN': '钱包已有 20 张未用券', 'zh-Hant': '錢包已有 20 張未用券' },
        'coupons.grant.holding': {
            en: 'This patient already holds the most allowed of this coupon (see “Hold up to” in Configuration)',
            'zh-CN': '此病人持有此券已达上限（见设定中的「最多持有」）',
            'zh-Hant': '此病人持有此券已達上限（見設定中的「最多持有」）'
        },
        'coupons.grant.clinic': { en: 'This clinic is not in the coupon scheme', 'zh-CN': '此诊所未加入优惠券计划', 'zh-Hant': '此診所未加入優惠券計劃' },
        'coupons.grant.patient': { en: 'Open a patient bill first', 'zh-CN': '请先打开病人账单', 'zh-Hant': '請先打開病人賬單' },
        'coupons.grant.automatic': { en: 'This coupon is issued automatically', 'zh-CN': '此券只会自动发出', 'zh-Hant': '此券只會自動發出' },
        'coupons.grant.off': { en: 'Turn this coupon on in Configuration', 'zh-CN': '请先在设定中开启此券', 'zh-Hant': '請先在設定中開啟此券' },
        'coupons.grant.items': { en: 'Tick the treatments for this coupon in Configuration', 'zh-CN': '请在设定中为此券勾选治疗项目', 'zh-Hant': '請在設定中為此券勾選治療項目' },
        'coupons.save.fail': { en: 'Could not save. Check the connection and try again.', 'zh-CN': '未能储存，请检查网络后再试。', 'zh-Hant': '未能儲存，請檢查網絡後再試。' },
        'coupons.bill.paidLock': { en: 'This bill is fully paid; its coupons cannot change. Void the bill to undo.', 'zh-CN': '此单已全数付清，优惠券不可更改；如需更改请作废此单。', 'zh-Hant': '此單已全數付清，優惠券不可更改；如需更改請作廢此單。' },
        'coupons.bill.usedElsewhere': { en: 'This coupon was already used on another bill', 'zh-CN': '此券已用于另一张单', 'zh-Hant': '此券已用於另一張單' },
        'coupons.info.pointsEarn': { en: 'Paying HK${AMT} earns about {PTS} reward points', 'zh-CN': '支付 HK${AMT} 约可赚取 {PTS} 积分', 'zh-Hant': '支付 HK${AMT} 約可賺取 {PTS} 積分' },
        'coupons.lqr.btn': { en: 'Points + coupons (one QR)', 'zh-CN': '积分＋优惠券（一个二维码）', 'zh-Hant': '積分＋優惠券（一個 QR 碼）' },
        'coupons.lqr.btnTitle': {
            en: 'One QR code: the patient sees both reward points and coupons on the phone',
            'zh-CN': '一个二维码：病人可在手机同时查看积分及优惠券',
            'zh-Hant': '一個 QR 碼：病人可在手機同時查看積分及優惠券'
        },
        'coupons.lqr.title': { en: 'Points and coupons on the phone', 'zh-CN': '手机查看积分及优惠券', 'zh-Hant': '手機查看積分及優惠券' },
        'coupons.lqr.hint': {
            en: 'One QR for both. The patient scans it with the phone camera to see their reward points and coupons (browse only).',
            'zh-CN': '一个二维码看两样。请病人用手机相机扫描，即可查看积分及优惠券（只供浏览）。',
            'zh-Hant': '一個 QR 碼看兩樣。請病人用手機相機掃描，即可查看積分及優惠券（只供瀏覽）。'
        },
        'coupons.lqr.link': { en: 'Phone page link', 'zh-CN': '手机页面链接', 'zh-Hant': '手機頁面連結' },
        'coupons.lqr.centre': { en: 'Member', 'zh-CN': '会员', 'zh-Hant': '會員' },
        'coupons.lqr.noSql': {
            en: 'Phone pages are not set up yet. Run discount_coupon_wallet.sql and reward_points_wallet.sql in Supabase first.',
            'zh-CN': '手机页面尚未设定。请先在 Supabase 执行 discount_coupon_wallet.sql 及 reward_points_wallet.sql。',
            'zh-Hant': '手機頁面尚未設定。請先在 Supabase 執行 discount_coupon_wallet.sql 及 reward_points_wallet.sql。'
        },
        'coupons.lqr.fail': { en: 'Could not make the phone link. Try again.', 'zh-CN': '未能产生手机链接，请再试。', 'zh-Hant': '未能產生手機連結，請再試。' },
        'coupons.grant.role': { en: 'This login cannot gift coupons', 'zh-CN': '此登入不能赠送优惠券', 'zh-Hant': '此登入不能贈送優惠券' },
        'coupons.grant.budget': { en: 'This coupon has reached its budget', 'zh-CN': '此券已达预算', 'zh-Hant': '此券已達預算' },
        'coupons.grant.cap': { en: 'This coupon has reached its issue limit', 'zh-CN': '此券已达发放上限', 'zh-Hant': '此券已達發放上限' },
        'coupons.grant.fail': { en: 'Could not gift the coupon', 'zh-CN': '未能赠送优惠券', 'zh-Hant': '未能贈送優惠券' },
        'coupons.auth.title': { en: 'Staff login to gift or transfer', 'zh-CN': '赠送或转让须员工登入', 'zh-Hant': '贈送或轉讓須員工登入' },
        'coupons.auth.hint': {
            en: 'Gifting or transferring a coupon needs your own login and password. The shared Nurse login cannot be used.',
            'zh-CN': '赠送或转让优惠券须输入你本人的登入名称及密码。共用的 Nurse 登入不可使用。',
            'zh-Hant': '贈送或轉讓優惠券須輸入你本人的登入名稱及密碼。共用的 Nurse 登入不可使用。'
        },
        'coupons.auth.user': { en: 'Login ID', 'zh-CN': '登入名称', 'zh-Hant': '登入名稱' },
        'coupons.auth.pw': { en: 'Password', 'zh-CN': '密码', 'zh-Hant': '密碼' },
        'coupons.auth.need': { en: 'Enter your login ID and password', 'zh-CN': '请输入登入名称及密码', 'zh-Hant': '請輸入登入名稱及密碼' },
        'coupons.auth.creds': { en: 'Login ID or password is incorrect', 'zh-CN': '登入名称或密码不正确', 'zh-Hant': '登入名稱或密碼不正確' },
        'coupons.auth.shared': {
            en: 'The shared Nurse login cannot gift or transfer coupons. Use your own login.',
            'zh-CN': '共用的 Nurse 登入不能赠送或转让优惠券，请用你本人的登入。',
            'zh-Hant': '共用的 Nurse 登入不能贈送或轉讓優惠券，請用你本人的登入。'
        },
        'coupons.saved.title': { en: 'Saved on this bill', 'zh-CN': '本单共节省', 'zh-Hant': '本單共節省' },
        'coupons.saved.lines': { en: 'Line discounts', 'zh-CN': '项目折扣', 'zh-Hant': '項目折扣' },
        'coupons.saved.extra': { en: 'Extra discount', 'zh-CN': '额外折扣', 'zh-Hant': '額外折扣' },
        'coupons.saved.coupon': { en: 'Coupons', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'coupons.info.earned': { en: 'Earned from this bill', 'zh-CN': '本单获得', 'zh-Hant': '本單獲得' },
        'coupons.info.expires': { en: 'expires', 'zh-CN': '到期', 'zh-Hant': '到期' },
        'coupons.info.willEarn': { en: 'Paid in full by cash, this bill earns', 'zh-CN': '以现金付清后，本单可获得', 'zh-Hant': '以現金付清後，本單可獲得' },
        'coupons.info.short': { en: 'Spend', 'zh-CN': '再消费', 'zh-Hant': '再消費' },
        'coupons.info.more': { en: 'more for', 'zh-CN': '即可获得', 'zh-Hant': '即可獲得' },
        'coupons.info.itemFit': { en: 'Treatment coupons that fit this bill', 'zh-CN': '适合本单项目的治疗券', 'zh-Hant': '適合本單項目的治療券' },
        'coupons.appt.coupons': { en: 'Unused coupons', 'zh-CN': '未用优惠券', 'zh-Hant': '未用優惠券' },
        'coupons.appt.points': { en: 'Reward points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'coupons.notice.earned': { en: 'This bill earned', 'zh-CN': '本单获得', 'zh-Hant': '本單獲得' },
        'coupons.notice.wallet': { en: 'added to the wallet for the next visit.', 'zh-CN': '已存入钱包，下次可用。', 'zh-Hant': '已存入錢包，下次可用。' },
        'coupons.log.title': { en: 'Coupon log', 'zh-CN': '优惠券记录', 'zh-Hant': '優惠券記錄' },
        'coupons.wl.hint': {
            en: 'Browse only. To use a coupon, open the patient’s bill and press Choose.',
            'zh-CN': '只供浏览。如需使用优惠券，请打开病人的账单并点「选择」。',
            'zh-Hant': '只供瀏覽。如需使用優惠券，請打開病人的賬單並按「選擇」。'
        },
        'coupons.wl.hintHousehold': {
            en: 'This chart and other charts of the same person. Use a coupon from that patient’s bill. Household coupons stay on their own chart.',
            'zh-CN': '此病历及同一人的其他病历。请在该病人的账单上使用优惠券。家庭券留在原病历。',
            'zh-Hant': '此病歷及同一人的其他病歷。請在該病人的賬單上使用優惠券。家庭券留在原病歷。'
        },
        'coupons.tab.wallet': { en: 'Wallet', 'zh-CN': '钱包', 'zh-Hant': '錢包' },
        'coupons.grant.hintWallet': {
            en: 'Cash and treatment coupons that are switched on. The coupon is stored unused in the wallet until someone chooses it on a bill.',
            'zh-CN': '已开启的现金券和治疗券。优惠券以未使用状态存入钱包，直至在账单上选择使用。',
            'zh-Hant': '已開啟的現金券和治療券。優惠券以未使用狀態存入錢包，直至在賬單上選擇使用。'
        },
        'coupons.xfer.noneMovableWallet': {
            en: 'No coupon here can be transferred. Expired coupons, and new-chart or referral coupons, stay with this patient.',
            'zh-CN': '这里没有可转让的券。已过期，以及新症或推荐券都只属于此病人。',
            'zh-Hant': '這裡沒有可轉讓的券。已過期，以及新症或推薦券都只屬於此病人。'
        },
        'coupons.wl.live': { en: 'Unused coupons', 'zh-CN': '未使用的优惠券', 'zh-Hant': '未使用的優惠券' },
        'coupons.wl.history': { en: 'Used, cancelled, expired and other activity', 'zh-CN': '已使用、已取消、已过期及其他纪录', 'zh-Hant': '已使用、已取消、已過期及其他紀錄' },
        'coupons.wl.noHistory': {
            en: 'No uses, payments, voids, transfers or expired coupons yet.',
            'zh-CN': '暂无使用、付款、作废、转让或过期的优惠券纪录。',
            'zh-Hant': '暫無使用、付款、作廢、轉讓或過期的優惠券紀錄。'
        },
        'coupons.wl.when': { en: 'When', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'coupons.wl.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'coupons.wl.doctor': { en: 'Dr', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'coupons.wl.coupon': { en: 'Coupon', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'coupons.wl.value': { en: 'Value', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'coupons.wl.status': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'coupons.wl.note': { en: 'Note', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'coupons.wl.used': { en: 'Used', 'zh-CN': '已使用', 'zh-Hant': '已使用' },
        'coupons.wl.void': { en: 'Cancelled', 'zh-CN': '已取消', 'zh-Hant': '已取消' },
        'coupons.wl.fail': { en: 'Could not load the coupon wallet.', 'zh-CN': '无法载入优惠券钱包。', 'zh-Hant': '無法載入優惠券錢包。' },
        'coupons.zero.title': { en: 'Set discount coupons to zero', 'zh-CN': '优惠券清零', 'zh-Hant': '優惠券清零' },
        'coupons.zero.blurb': {
            en: 'Voids every unused coupon in the chosen clinics. Choose how coupons are cleared. Saving a policy change and Manual RESET ZERO need admin SMS + Google Authenticator. Every clear keeps a safety log so you can Step back.',
            'zh-CN': '作废所选诊所内所有未使用的优惠券。请选择清零方式。保存策略变更及手动清零均需管理员短信与 Google 验证器验证。每次清零均保留安全日志，可回退。',
            'zh-Hant': '作廢所選診所內所有未使用的優惠券。請選擇清零方式。儲存策略變更及手動清零均需管理員短訊與 Google 驗證器驗證。每次清零均保留安全日誌，可回退。'
        },
        'coupons.zero.lifespan': {
            en: 'Set each coupon’s life span to at most:',
            'zh-CN': '设置每张优惠券有效期最长为：',
            'zh-Hant': '設定每張優惠券有效期最長為：'
        },
        'coupons.zero.lifeHint': {
            en: 'Life span clears unused coupons issued longer ago than the months picked, even if their own expiry is later. Year-end clears coupons issued before 1 Jan.',
            'zh-CN': '有效期模式会作废发出时间早于所选月数的未使用优惠券（即使其自身到期日较后）。年终模式会作废 1 月 1 日前发出的优惠券。',
            'zh-Hant': '有效期模式會作廢發出時間早於所選月數的未使用優惠券（即使其自身到期日較後）。年終模式會作廢 1 月 1 日前發出的優惠券。'
        },
        'coupons.zero.manualBlurb': {
            en: 'Requires admin SMS + Google Authenticator. Then pick clinics and type confirm to void their unused coupons.',
            'zh-CN': '需管理员短信与 Google 验证器验证。随后选择诊所并输入 confirm 以作废其未使用的优惠券。',
            'zh-Hant': '需管理員短訊與 Google 驗證器驗證。其後選擇診所並輸入 confirm 以作廢其未使用的優惠券。'
        },
        'coupons.zero.stepBack': {
            en: 'Step back and give back the coupons of the last set zero',
            'zh-CN': '回退并退回上次清零的优惠券',
            'zh-Hant': '回退並退回上次清零的優惠券'
        },
        'coupons.zero.stepBackAsk': {
            en: 'Give back the coupons voided by the last set zero?',
            'zh-CN': '要退回上次清零所作废的优惠券吗？',
            'zh-Hant': '要退回上次清零所作廢的優惠券嗎？'
        },
        'coupons.zero.stepBackDone': { en: 'Gave back {N} coupon(s).', 'zh-CN': '已退回 {N} 张优惠券。', 'zh-Hant': '已退回 {N} 張優惠券。' },
        'coupons.zero.none': {
            en: 'No set zero safety log to step back yet.',
            'zh-CN': '尚无可回退的清零安全日志。',
            'zh-Hant': '尚無可回退的清零安全日誌。'
        },
        'coupons.zero.lastMeta': {
            en: 'Last safety log: {when} · {source} · {scope} · {N} coupon(s)',
            'zh-CN': '最近安全日志：{when} · {source} · {scope} · {N} 张优惠券',
            'zh-Hant': '最近安全日誌：{when} · {source} · {scope} · {N} 張優惠券'
        },
        'coupons.zero.policyAuthTitle': {
            en: 'Verify to change the coupon zero policy',
            'zh-CN': '验证以更改优惠券清零策略',
            'zh-Hant': '驗證以更改優惠券清零策略'
        },
        'coupons.zero.typeTitle': { en: 'Type confirm to void coupons', 'zh-CN': '输入 confirm 以作废优惠券', 'zh-Hant': '輸入 confirm 以作廢優惠券' },
        'coupons.zero.typeHint': {
            en: 'This voids every unused discount coupon issued at: {scope}. Type the word confirm below.',
            'zh-CN': '此操作将作废以下诊所发出的所有未使用优惠券：{scope}。请在下方输入 confirm。',
            'zh-Hant': '此操作將作廢以下診所發出的所有未使用優惠券：{scope}。請在下方輸入 confirm。'
        },
        'coupons.zero.wipeBtn': { en: 'Void coupons now', 'zh-CN': '立即作废优惠券', 'zh-Hant': '立即作廢優惠券' },
        'coupons.zero.running': { en: 'Voiding coupons…', 'zh-CN': '正在作废优惠券…', 'zh-Hant': '正在作廢優惠券…' },
        'coupons.zero.done': {
            en: 'Voided {N} coupon(s), HK${V} face value.',
            'zh-CN': '已作废 {N} 张优惠券，面值 HK${V}。',
            'zh-Hant': '已作廢 {N} 張優惠券，面值 HK${V}。'
        },
        'coupons.zero.autoRan': {
            en: 'Auto set zero voided {N} coupon(s).',
            'zh-CN': '自动清零已作废 {N} 张优惠券。',
            'zh-Hant': '自動清零已作廢 {N} 張優惠券。'
        },
        'coupons.zero.needClinic': { en: 'Select All or at least one clinic.', 'zh-CN': '请选择全部或至少一间诊所。', 'zh-Hant': '請選擇全部或至少一間診所。' },
        'coupons.zero.noSql': {
            en: 'Set zero is not set up yet. Run discount_coupon_zero.sql in Supabase first.',
            'zh-CN': '清零尚未设置。请先在 Supabase 运行 discount_coupon_zero.sql。',
            'zh-Hant': '清零尚未設定。請先在 Supabase 執行 discount_coupon_zero.sql。'
        },
        'coupons.zero.saveNeedsAuth': {
            en: 'Changing the set zero option needs the admin SMS code and the Google Authenticator code.',
            'zh-CN': '更改清零选项需输入管理员短信验证码及 Google 验证器验证码。',
            'zh-Hant': '更改清零選項需輸入管理員短訊驗證碼及 Google 驗證器驗證碼。'
        },
        'coupons.zero.failed': { en: 'Set zero failed.', 'zh-CN': '清零失败。', 'zh-Hant': '清零失敗。' },
        'coupons.zero.noGate': {
            en: 'Admin verification is not available. Reload and try again.',
            'zh-CN': '管理员验证不可用，请重新载入后再试。',
            'zh-Hant': '管理員驗證不可用，請重新載入後再試。'
        },
        'coupons.log.hint': {
            en: 'Every coupon issued, gifted, transferred, used on a bill, plus each payment and payment void. Gifts show the login that gave them.',
            'zh-CN': '所有发出、赠送、转让、在账单使用的优惠券，以及每笔付款与作废付款。赠送会显示操作的登入用户。',
            'zh-Hant': '所有發出、贈送、轉讓、在賬單使用的優惠券，以及每筆付款與作廢付款。贈送會顯示操作的登入用戶。'
        },
        'coupons.cfg.get': { en: 'Coupon HK$', 'zh-CN': '优惠 HK$', 'zh-Hant': '優惠 HK$' },
        'coupons.bill.title': { en: 'Discount coupon', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'coupons.bill.apply': { en: 'Apply', 'zh-CN': '使用', 'zh-Hant': '使用' },
        'coupons.bill.clear': { en: 'Do not use a coupon', 'zh-CN': '不使用优惠券', 'zh-Hant': '不使用優惠券' },
        'coupons.bill.pick': { en: 'Choose', 'zh-CN': '选择', 'zh-Hant': '選擇' },
        'coupons.grant.go': { en: 'Gift to wallet', 'zh-CN': '赠入钱包', 'zh-Hant': '贈入錢包' },
        'coupons.grant.title': { en: 'Gift a coupon into this wallet', 'zh-CN': '把优惠券赠入这个钱包', 'zh-Hant': '把優惠券贈入這個錢包' },
        'coupons.grant.hint': {
            en: 'Cash and treatment coupons that are switched on. The coupon is stored unused and does not reduce this bill until someone chooses it later.',
            'zh-CN': '已开启的现金券和治疗券。优惠券以未使用状态存入钱包，在之后选择使用之前，不会减少这张账单。',
            'zh-Hant': '已開啟的現金券和治療券。優惠券以未使用狀態存入錢包，在之後選擇使用之前，不會減少這張賬單。'
        },
        'coupons.grant.none': {
            en: 'Turn a cash or treatment coupon on in Configuration before gifting.',
            'zh-CN': '请先在设定里开启现金券或治疗券，才可以赠入钱包。',
            'zh-Hant': '請先在設定裡開啟現金券或治療券，才可以贈入錢包。'
        },
        'coupons.grant.paid': {
            en: 'This bill is already paid. A gifted coupon stays in the wallet for a later bill.',
            'zh-CN': '这张账单已付款。赠出的优惠券留在钱包，供之后的账单使用。',
            'zh-Hant': '這張賬單已付款。贈出的優惠券留在錢包，供之後的賬單使用。'
        },

        'bill.pay.rewardPoints': { en: 'Reward points', 'zh-CN': '奖励积分', 'zh-Hant': '獎勵積分' },
        'bill.pay.discountCoupon': { en: 'Discount coupon', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },

        'rewards.link.label': { en: 'Rewards', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'rewards.link.title': { en: 'Reward points', 'zh-CN': '奖励积分', 'zh-Hant': '獎勵積分' },
        'rewards.panel.title': { en: 'Reward points', 'zh-CN': '奖励积分', 'zh-Hant': '獎勵積分' },
        'rewards.panel.tabCoupons': { en: 'Discount coupons', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'rewards.panel.tabOff': { en: 'Clinic not in scheme', 'zh-CN': '诊所未加入', 'zh-Hant': '診所未加入' },
        'rewards.panel.tabOffTitle': {
            en: 'This clinic has not joined this scheme.',
            'zh-CN': '此诊所未加入此计划。',
            'zh-Hant': '此診所未加入此計劃。'
        },
        'rewards.panel.balance': { en: 'Balance', 'zh-CN': '结余', 'zh-Hant': '結餘' },
        'rewards.panel.clinicBreakdownAria': {
            en: 'Balance by clinic: {DETAIL}',
            'zh-CN': '各诊所结余：{DETAIL}',
            'zh-Hant': '各診所結餘：{DETAIL}'
        },
        'rewards.panel.started': { en: 'Started', 'zh-CN': '开始日期', 'zh-Hant': '開始日期' },
        'loyalty.guideBtn': { en: '📖 How to use', 'zh-CN': '📖 使用说明', 'zh-Hant': '📖 使用說明' },
        'loyalty.guideTitle': {
            en: 'Open the Reward Points & Discount Coupons manual (English / 繁體中文 / 简体中文 — printable, PDF download)',
            'zh-CN': '打开奖励积分及优惠券使用说明（English / 繁體中文 / 简体中文，可打印及下载 PDF）',
            'zh-Hant': '開啟獎勵積分及優惠券使用說明（English / 繁體中文 / 简体中文，可列印及下載 PDF）'
        },
        'rewards.cap.title': { en: 'Using points on one bill', 'zh-CN': '单张账单使用积分上限', 'zh-Hant': '單張賬單使用積分上限' },
        'rewards.cap.maxOff': { en: 'Max points used per bill', 'zh-CN': '每张账单最多使用积分', 'zh-Hant': '每張賬單最多使用積分' },
        'rewards.cap.pctLabel': { en: 'Max % of the bill', 'zh-CN': '账单最高百分比', 'zh-Hant': '賬單最高百分比' },
        'rewards.cap.amtLabel': { en: 'Max HK$ per bill', 'zh-CN': '每张账单最高港元', 'zh-Hant': '每張賬單最高港元' },
        'rewards.cap.ofBill': { en: 'of the bill', 'zh-CN': '账单金额', 'zh-Hant': '賬單金額' },
        'rewards.cap.upTo': { en: 'up to', 'zh-CN': '最多', 'zh-Hant': '最多' },
        'rewards.cap.sumMax': { en: 'At most', 'zh-CN': '最多', 'zh-Hant': '最多' },
        'rewards.cap.sumPer': { en: 'in points per bill', 'zh-CN': '积分／每张账单', 'zh-Hant': '積分／每張賬單' },
        'rewards.cap.noLimit': { en: 'No limit on points per bill', 'zh-CN': '每张账单使用积分不设上限', 'zh-Hant': '每張賬單使用積分不設上限' },
        'rewards.cap.hint': {
            en: 'Counts every payment on the same bill. Default: up to HK$3,000 per bill. Both limits apply and the smaller one wins; leave a box blank to drop that limit. The percentage is of the bill total.',
            'zh-CN': '同一张账单的每次付款合并计算。默认：每张账单最多 HK$3,000。两个上限同时适用，以较小者为准；留空即取消该上限。百分比以账单总额计算。',
            'zh-Hant': '同一張賬單的每次付款合併計算。預設：每張賬單最多 HK$3,000。兩個上限同時適用，以較小者為準；留空即取消該上限。百分比以賬單總額計算。'
        },
        'rewards.cap.payNote': {
            en: 'Per-bill limit HK${LIMIT} · already used on this bill {USED} · can use now {LEFT}',
            'zh-CN': '每张账单上限 HK${LIMIT} · 此账单已使用 {USED} · 现可使用 {LEFT}',
            'zh-Hant': '每張賬單上限 HK${LIMIT} · 此賬單已使用 {USED} · 現可使用 {LEFT}'
        },
        'rewards.cap.errOver': {
            en: 'Over the per-bill points limit. At most {LEFT} more points can be used on this bill.',
            'zh-CN': '超过每张账单积分上限。此账单最多只可再使用 {LEFT} 积分。',
            'zh-Hant': '超過每張賬單積分上限。此賬單最多只可再使用 {LEFT} 積分。'
        },
        'rewards.pqr.btn': { en: 'Points on the phone', 'zh-CN': '手机查看积分', 'zh-Hant': '手機查看積分' },
        'rewards.pqr.btnTitle': {
            en: 'Show a QR code the patient scans to see their points on the phone',
            'zh-CN': '显示二维码，病人用手机扫描即可查看积分',
            'zh-Hant': '顯示 QR 碼，病人用手機掃描即可查看積分'
        },
        'rewards.pqr.title': { en: 'Reward points on the phone', 'zh-CN': '手机查看积分', 'zh-Hant': '手機查看積分' },
        'rewards.pqr.hint': {
            en: 'Ask the patient to scan this with the phone camera. They can see their points balance and history only — points cannot be used or moved from the phone.',
            'zh-CN': '请病人用手机相机扫描。病人只可查看积分结余及记录，不能在手机上使用或转移积分。',
            'zh-Hant': '請病人用手機相機掃描。病人只可查看積分結餘及紀錄，不能在手機上使用或轉移積分。'
        },
        'rewards.pqr.link': { en: 'Points link', 'zh-CN': '积分链接', 'zh-Hant': '積分連結' },
        'rewards.pqr.centre': { en: '積分', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'rewards.pqr.noSql': {
            en: 'Points on the phone is not set up yet. Run reward_points_wallet.sql in Supabase first.',
            'zh-CN': '手机积分尚未设置。请先在 Supabase 执行 reward_points_wallet.sql。',
            'zh-Hant': '手機積分尚未設定。請先在 Supabase 執行 reward_points_wallet.sql。'
        },
        'rewards.pqr.fail': { en: 'Could not make the points link. Try again.', 'zh-CN': '无法建立积分链接，请再试。', 'zh-Hant': '無法建立積分連結，請再試。' },
        'rewards.col.when': { en: 'When', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'rewards.col.kind': { en: 'Type', 'zh-CN': '类型', 'zh-Hant': '類型' },
        'rewards.col.points': { en: 'Points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'rewards.col.balance': { en: 'Balance', 'zh-CN': '结余', 'zh-Hant': '結餘' },
        'rewards.col.ref': { en: 'Ref', 'zh-CN': '参考', 'zh-Hant': '參考' },
        'rewards.col.patient': { en: 'Patient', 'zh-CN': '病人', 'zh-Hant': '病人' },
        'rewards.col.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'rewards.col.clinicTag': { en: 'Clinic tags', 'zh-CN': '诊所标签', 'zh-Hant': '診所標籤' },
        'rewards.col.drName': { en: 'Dr Name', 'zh-CN': '医生姓名', 'zh-Hant': '醫生姓名' },
        'rewards.col.chartNo': { en: 'Chart no.', 'zh-CN': '病历号', 'zh-Hant': '病歷號' },
        'rewards.col.handler': { en: 'Handled by', 'zh-CN': '操作人', 'zh-Hant': '操作人' },
        'rewards.adj.title': { en: 'Admin adjust', 'zh-CN': '管理员调整', 'zh-Hant': '管理員調整' },
        'rewards.adj.reset': { en: 'Reset', 'zh-CN': '归零', 'zh-Hant': '歸零' },
        'rewards.adj.amountPh': { en: 'Amount', 'zh-CN': '数额', 'zh-Hant': '數額' },
        'rewards.adj.notePh': { en: 'Required note', 'zh-CN': '必填备注', 'zh-Hant': '必填備註' },
        'rewards.adj.adminOnly': { en: 'Only Admin can adjust balances.', 'zh-CN': '仅管理员可调整余额。', 'zh-Hant': '僅管理員可調整結餘。' },
        'rewards.adj.needNote': { en: 'Enter a note for this adjustment.', 'zh-CN': '请填写调整备注。', 'zh-Hant': '請填寫調整備註。' },
        'rewards.adj.needAmt': { en: 'Enter an amount greater than 0.', 'zh-CN': '请输入大于 0 的数额。', 'zh-Hant': '請輸入大於 0 的數額。' },
        'rewards.adj.alreadyZero': { en: 'Balance is already 0.', 'zh-CN': '余额已是 0。', 'zh-Hant': '結餘已是 0。' },
        'rewards.adj.resetConfirm': { en: 'Reset this patient\'s reward balance to 0?', 'zh-CN': '将此病人的积分余额归零？', 'zh-Hant': '將此病人的積分結餘歸零？' },
        'rewards.adj.fail': { en: 'Adjust failed.', 'zh-CN': '调整失败。', 'zh-Hant': '調整失敗。' },
        'rewards.finder.title': { en: 'Reward points ledger', 'zh-CN': '奖励积分账本', 'zh-Hant': '獎勵積分賬本' },
        'rewards.finder.blurb': {
            en: 'Search a patient to open their reward points history.',
            'zh-CN': '搜索病人以打开其积分历史。',
            'zh-Hant': '搜尋病人以開啟其積分歷史。'
        },
        'rewards.finder.search': { en: 'Patient', 'zh-CN': '病人', 'zh-Hant': '病人' },
        'alert.rewardsLoading': { en: 'Reward module is still loading…', 'zh-CN': '积分模块仍在加载…', 'zh-Hant': '積分模組仍在載入…' },
        'rewards.ledger.empty': { en: 'No reward transactions yet.', 'zh-CN': '尚无积分记录。', 'zh-Hant': '尚無積分紀錄。' },
        'rewards.ledger.noneOfType': { en: 'No entries of this type.', 'zh-CN': '没有此类记录。', 'zh-Hant': '沒有此類紀錄。' },
        'rewards.ledger.in': { en: 'Points in', 'zh-CN': '积分收入', 'zh-Hant': '積分收入' },
        'rewards.ledger.out': { en: 'Points out', 'zh-CN': '积分支出', 'zh-Hant': '積分支出' },
        'rewards.ledger.count': { en: 'Entries', 'zh-CN': '记录数', 'zh-Hant': '紀錄數' },
        'rewards.ledger.last': { en: 'Last activity', 'zh-CN': '最近变动', 'zh-Hant': '最近變動' },
        'rewards.ledger.f.all': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'rewards.ledger.f.earn': { en: 'Earned', 'zh-CN': '赚取', 'zh-Hant': '賺取' },
        'rewards.ledger.f.redeem': { en: 'Used', 'zh-CN': '使用', 'zh-Hant': '使用' },
        'rewards.ledger.f.xfer': { en: 'Transfers', 'zh-CN': '转账', 'zh-Hant': '轉賬' },
        'rewards.ledger.f.other': { en: 'Adjust & void', 'zh-CN': '调整及撤销', 'zh-Hant': '調整及撤銷' },
        'rewards.ledger.f.gift': { en: 'Gifts', 'zh-CN': '赠送', 'zh-Hant': '贈送' },
        'rewards.gift.title': { en: 'Gift points', 'zh-CN': '赠送积分', 'zh-Hant': '贈送積分' },
        'rewards.gift.sUpTo': { en: 'Up to', 'zh-CN': '最多', 'zh-Hant': '最多' },
        'rewards.gift.sPerDay': { en: 'gift(s) per patient per day', 'zh-CN': '次／每位病人每天', 'zh-Hant': '次／每位病人每天' },
        'rewards.gift.sNoDaily': { en: 'no daily limit per patient', 'zh-CN': '每位病人每天不限次数', 'zh-Hant': '每位病人每天不限次數' },
        'rewards.gift.sStaff': { en: 'staff max', 'zh-CN': '每位职员最多', 'zh-Hant': '每位職員最多' },
        'rewards.gift.sStaffDay': { en: 'points a day', 'zh-CN': '分／天', 'zh-Hant': '分／天' },
        'rewards.gift.sLogin': { en: 'own login + password', 'zh-CN': '须本人登录及密码', 'zh-Hant': '須本人登入及密碼' },
        'rewards.gift.sNoLogin': { en: 'no password (screen login)', 'zh-CN': '不需密码（以画面登录记录）', 'zh-Hant': '不需密碼（以畫面登入記錄）' },
        'rewards.gift.sReason': { en: 'reason required', 'zh-CN': '须填写原因', 'zh-Hant': '須填寫原因' },
        'rewards.gift.cfgOff': { en: 'Gift points is off.', 'zh-CN': '赠送积分已关闭。', 'zh-Hant': '贈送積分已關閉。' },
        'rewards.gift.cfgTitle': { en: 'Gift points', 'zh-CN': '赠送积分', 'zh-Hant': '贈送積分' },
        'rewards.gift.cfgHint': {
            en: 'Staff can gift points to a patient from the patient’s points ledger. Gifted points belong to the chosen doctor, follow the per-bill limit and RESET ZERO, and are listed in the Gift log below.',
            'zh-CN': '职员可在病人的积分纪录赠送积分。赠送的积分属于所选医生，受每张账单上限及 RESET ZERO 规限，并列于下方的赠送纪录。',
            'zh-Hant': '職員可在病人的積分紀錄贈送積分。贈送的積分屬於所選醫生，受每張賬單上限及 RESET ZERO 規限，並列於下方的贈送紀錄。'
        },
        'rewards.gift.cfgOn': { en: 'Allow staff to gift reward points', 'zh-CN': '允许职员赠送积分', 'zh-Hant': '允許職員贈送積分' },
        'rewards.gift.cfgMax': { en: 'Max points per gift', 'zh-CN': '每次赠送最多积分', 'zh-Hant': '每次贈送最多積分' },
        'rewards.gift.cfgDaily': { en: 'Gifts per patient per day', 'zh-CN': '每位病人每天赠送次数', 'zh-Hant': '每位病人每天贈送次數' },
        'rewards.gift.cfgZero': { en: '0 = no limit', 'zh-CN': '0 = 不限', 'zh-Hant': '0 = 不限' },
        'rewards.gift.cfgStaff': { en: 'Max points one staff login can gift per day', 'zh-CN': '每位职员每天最多可赠送积分', 'zh-Hant': '每位職員每天最多可贈送積分' },
        'rewards.gift.cfgBlank': { en: 'blank = no limit', 'zh-CN': '留空 = 不限', 'zh-Hant': '留空 = 不限' },
        'rewards.gift.cfgLogin': { en: 'Ask for the giver’s own login and password', 'zh-CN': '须输入赠送人本人的登录及密码', 'zh-Hant': '須輸入贈送人本人的登入及密碼' },
        'rewards.gift.cfgLoginHint': {
            en: 'Untick to record the gift under the login on screen without a password. The shared Nurse login always has to type a personal login.',
            'zh-CN': '取消勾选即以画面上的登录记录，不需密码。共用的 Nurse 登录仍须输入个人登录。',
            'zh-Hant': '取消勾選即以畫面上的登入記錄，不需密碼。共用的 Nurse 登入仍須輸入個人登入。'
        },
        'rewards.gift.cfgReason': { en: 'Reason required', 'zh-CN': '须填写原因', 'zh-Hant': '須填寫原因' },
        'rewards.gift.cfgRoles': { en: 'Who can gift', 'zh-CN': '可赠送的职位', 'zh-Hant': '可贈送的職位' },
        'rewards.gift.cfgNoRoles': { en: 'Tick at least one role.', 'zh-CN': '请至少勾选一个职位。', 'zh-Hant': '請至少勾選一個職位。' },
        'rewards.gift.cfgLoginOffConfirm': {
            en: 'Gifts will be recorded under the login on screen without asking for a password. Continue?',
            'zh-CN': '赠送将以画面上的登录记录，不会要求密码。继续？',
            'zh-Hant': '贈送將以畫面上的登入記錄，不會要求密碼。繼續？'
        },
        'rewards.gift.role.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'rewards.gift.role.dentist': { en: 'Dentist', 'zh-CN': '牙医', 'zh-Hant': '牙醫' },
        'rewards.gift.role.nurse': { en: 'Nurse (own login)', 'zh-CN': '护士（个人登录）', 'zh-Hant': '護士（個人登入）' },
        'rewards.gift.role.receptionist': { en: 'Receptionist', 'zh-CN': '接待员', 'zh-Hant': '接待員' },
        'rewards.gift.role.reception': { en: 'Reception', 'zh-CN': '前台', 'zh-Hant': '前台' },
        'rewards.gift.role.staff': { en: 'Staff', 'zh-CN': '职员', 'zh-Hant': '職員' },
        'rewards.gift.notePhOpt': { en: 'Reason (optional)', 'zh-CN': '原因（选填）', 'zh-Hant': '原因（選填）' },
        'rewards.gift.lockScreen': {
            en: 'Recorded under the login on this screen (no password asked). Shown in the points history and the gift log.',
            'zh-CN': '以此画面的登录记录（不需密码），并显示于积分纪录及赠送纪录。',
            'zh-Hant': '以此畫面的登入記錄（不需密碼），並顯示於積分紀錄及贈送紀錄。'
        },
        'rewards.gift.todayN': { en: 'Gifts today', 'zh-CN': '今天已赠送', 'zh-Hant': '今天已贈送' },
        'rewards.gift.e.pointsMax': { en: 'Enter whole points from 1 to', 'zh-CN': '请输入整数积分，1 至', 'zh-Hant': '請輸入整數積分，1 至' },
        'rewards.gift.e.staff': { en: 'You reached your daily gift limit.', 'zh-CN': '你今天的赠送额度已用完。', 'zh-Hant': '你今天的贈送額度已用完。' },
        'rewards.gift.e.staffLeft': { en: 'Points left today:', 'zh-CN': '今天尚余：', 'zh-Hant': '今天尚餘：' },
        'rewards.gift.e.dailyN': {
            en: 'This patient reached today’s gift limit.',
            'zh-CN': '此病人今天的赠送次数已满。',
            'zh-Hant': '此病人今天的贈送次數已滿。'
        },
        'rewards.gift.pointsPh': { en: 'Points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'rewards.gift.pts': { en: 'points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'rewards.gift.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'rewards.gift.pickDoctor': { en: '— Doctor —', 'zh-CN': '— 选择医生 —', 'zh-Hant': '— 選擇醫生 —' },
        'rewards.gift.notePh': { en: 'Reason (required)', 'zh-CN': '原因（必填）', 'zh-Hant': '原因（必填）' },
        'rewards.gift.go': { en: 'Gift points', 'zh-CN': '赠送积分', 'zh-Hant': '贈送積分' },
        'rewards.gift.lock': {
            en: 'Asks for your own login and password. Recorded in the points history and the gift log under your name.',
            'zh-CN': '需输入你自己的登入名称及密码。会以你的名字记录在积分纪录及赠送纪录。',
            'zh-Hant': '需輸入你自己的登入名稱及密碼。會以你的名字記錄在積分紀錄及贈送紀錄。'
        },
        'rewards.gift.confirm': { en: 'Confirm points gift', 'zh-CN': '确认赠送积分', 'zh-Hant': '確認贈送積分' },
        'rewards.gift.authHint': {
            en: 'Gifting points needs your own login and password. The shared Nurse login cannot be used.',
            'zh-CN': '赠送积分须使用你自己的登入名称及密码，不可使用共用的 Nurse 登入。',
            'zh-Hant': '贈送積分須使用你自己的登入名稱及密碼，不可使用共用的 Nurse 登入。'
        },
        'rewards.gift.logged': {
            en: 'This gift will be recorded in the points history and the gift log under your login.',
            'zh-CN': '此赠送会以你的登入记录在积分纪录及赠送纪录。',
            'zh-Hant': '此贈送會以你的登入記錄在積分紀錄及贈送紀錄。'
        },
        'rewards.gift.ok': { en: 'Gift saved', 'zh-CN': '已赠送', 'zh-Hant': '已贈送' },
        'rewards.gift.by': { en: 'Given by', 'zh-CN': '赠送人', 'zh-Hant': '贈送人' },
        'rewards.gift.reason': { en: 'Reason', 'zh-CN': '原因', 'zh-Hant': '原因' },
        'rewards.gift.doneToday': { en: 'Already gifted today', 'zh-CN': '今天已赠送', 'zh-Hant': '今天已贈送' },
        'rewards.gift.nextDay': { en: 'next gift tomorrow.', 'zh-CN': '明天才可再赠送。', 'zh-Hant': '明天才可再贈送。' },
        'rewards.gift.logTitle': { en: 'Gift log', 'zh-CN': '赠送纪录', 'zh-Hant': '贈送紀錄' },
        'rewards.gift.logHint': {
            en: 'Every points gift: who gave it, when, where, for which doctor and why. Up to 200 points, one per patient per day.',
            'zh-CN': '所有积分赠送：赠送人、时间、诊所、医生及原因。最多 200 分，每位病人每天一次。',
            'zh-Hant': '所有積分贈送：贈送人、時間、診所、醫生及原因。最多 200 分，每位病人每天一次。'
        },
        'rewards.gift.logEmpty': { en: 'No gifts yet.', 'zh-CN': '暂无赠送。', 'zh-Hant': '暫無贈送。' },
        'rewards.gift.e.auth': { en: 'Enter your login ID and password.', 'zh-CN': '请输入登入名称及密码。', 'zh-Hant': '請輸入登入名稱及密碼。' },
        'rewards.gift.e.creds': { en: 'Login ID or password is incorrect.', 'zh-CN': '登入名称或密码不正确。', 'zh-Hant': '登入名稱或密碼不正確。' },
        'rewards.gift.e.shared': {
            en: 'The shared Nurse login cannot gift points. Use your own login.',
            'zh-CN': '共用的 Nurse 登入不可赠送积分，请使用你自己的登入。',
            'zh-Hant': '共用的 Nurse 登入不可贈送積分，請使用你自己的登入。'
        },
        'rewards.gift.e.role': { en: 'This login is not allowed to gift points.', 'zh-CN': '此登入不可赠送积分。', 'zh-Hant': '此登入不可贈送積分。' },
        'rewards.gift.e.note': { en: 'Enter the reason for this gift.', 'zh-CN': '请填写赠送原因。', 'zh-Hant': '請填寫贈送原因。' },
        'rewards.gift.e.doctor': { en: 'Pick the doctor these points are for.', 'zh-CN': '请选择积分所属医生。', 'zh-Hant': '請選擇積分所屬醫生。' },
        'rewards.gift.e.joined': {
            en: 'This clinic or doctor has not joined Gain in the reward points scheme.',
            'zh-CN': '此诊所或医生未参加积分赚取。',
            'zh-Hant': '此診所或醫生未參加積分賺取。'
        },
        'rewards.gift.e.noSql': {
            en: 'Gift points is not set up yet. Run reward_points_gift.sql in Supabase first.',
            'zh-CN': '赠送积分尚未设定，请先在 Supabase 执行 reward_points_gift.sql。',
            'zh-Hant': '贈送積分尚未設定，請先在 Supabase 執行 reward_points_gift.sql。'
        },
        'rewards.gift.e.fail': { en: 'Gift failed.', 'zh-CN': '赠送失败。', 'zh-Hant': '贈送失敗。' },
        'rewards.pay.balanceLabel': {
            en: 'Available for this doctor (all clinics)',
            'zh-CN': '本医生可用积分（全部诊所）',
            'zh-Hant': '本醫生可用積分（全部診所）'
        },
        'rewards.pay.doctorLabel': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'rewards.pay.noDoctor': { en: 'No doctor on bill', 'zh-CN': '账单未选医生', 'zh-Hant': '賬單未選醫生' },
        'rewards.pay.needDoctor': {
            en: 'Select the treating doctor on the bill before redeeming reward points.',
            'zh-CN': '兑换积分前请先在账单选择主诊医生。',
            'zh-Hant': '兌換積分前請先在賬單選擇主診醫生。'
        },
        'rewards.pay.excludedMethod': {
            en: 'Government / PDCC / CCF bill: reward points and discount coupons are not earned or used.',
            'zh-CN': '政府 / PDCC / CCF 账单：不赚取亦不可使用积分及优惠券。',
            'zh-Hant': '政府 / PDCC / CCF 賬單：不賺取亦不可使用積分及優惠券。'
        },
        'rewards.pay.excludedCoupon': {
            en: 'This bill used a discount coupon. Remove the coupon before taking a Government / PDCC / CCF payment.',
            'zh-CN': '此账单已使用优惠券。收取政府 / PDCC / CCF 付款前，请先移除优惠券。',
            'zh-Hant': '此賬單已使用優惠券。收取政府 / PDCC / CCF 付款前，請先移除優惠券。'
        },
        'rewards.pay.excludedPointsUsed': {
            en: 'This bill used reward points. Void the reward points payment before taking a Government / PDCC / CCF payment.',
            'zh-CN': '此账单已使用积分。收取政府 / PDCC / CCF 付款前，请先作废积分付款。',
            'zh-Hant': '此賬單已使用積分。收取政府 / PDCC / CCF 付款前，請先作廢積分付款。'
        },
        'rewards.pay.hintSameDoctor': {
            en: 'Only points earned with {DOCTOR} can be redeemed on this bill. Points used here are not counted as income.',
            'zh-CN': '本账单仅可使用 {DOCTOR} 赚取的积分。抵扣积分不计作收入。',
            'zh-Hant': '本賬單僅可使用 {DOCTOR} 賺取的積分。抵扣積分不計作收入。'
        },
        'rewards.pay.hintSameDoctorCross': {
            en: 'Redeem {DOCTOR}\'s points from any of the {N} clinic(s) below on this bill. Points used here are not counted as income.',
            'zh-CN': '可在本账单使用 {DOCTOR} 于下列 {N} 个诊所赚取的积分。抵扣不计作收入。',
            'zh-Hant': '可在本賬單使用 {DOCTOR} 於下列 {N} 個診所賺取的積分。抵扣不計作收入。'
        },
        'rewards.pay.clinicMeta': {
            en: '{N} clinic(s) · {CLINICS} · same doctor ({DOCTOR})',
            'zh-CN': '{N} 个诊所 · {CLINICS} · 同一医生（{DOCTOR}）',
            'zh-Hant': '{N} 個診所 · {CLINICS} · 同一醫生（{DOCTOR}）'
        },
        'rewards.pay.byClinicTitle': {
            en: 'By clinic (same doctor)',
            'zh-CN': '按诊所（同一医生）',
            'zh-Hant': '按診所（同一醫生）'
        },
        'rewards.pay.crossClinicBlurb': {
            en: 'Tick a chart to start at its full balance, up to what this bill can take. Type a smaller amount on that row if needed.',
            'zh-CN': '勾选病历即先用满其余额，但不超过本账单可用上限。可在该行改成较小金额。',
            'zh-Hant': '勾選病歷即先用滿其餘額，但不超過本賬單可用上限。可在該行改成較小金額。'
        },
        'rewards.pay.colClinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'rewards.pay.colChart': { en: 'Chart', 'zh-CN': '病历号', 'zh-Hant': '病歷號' },
        'rewards.pay.colPts': { en: 'Points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'rewards.pay.colUse': { en: 'Use', 'zh-CN': '使用', 'zh-Hant': '使用' },
        'rewards.pay.allocPrefix': { en: 'Will take:', 'zh-CN': '将扣除：', 'zh-Hant': '將扣除：' },
        'rewards.pay.sameDoctorShort': {
            en: 'Only {AVAIL} pts available for {DOCTOR} (same doctor only).',
            'zh-CN': '{DOCTOR} 仅有 {AVAIL} 积分可兑（须同一医生）。',
            'zh-Hant': '{DOCTOR} 僅有 {AVAIL} 積分可兌（須同一醫生）。'
        },
        'rewards.pay.sameDoctorNone': {
            en: 'No reward points for {DOCTOR} to redeem.',
            'zh-CN': '{DOCTOR} 没有可兑换积分。',
            'zh-Hant': '{DOCTOR} 沒有可兌換積分。'
        },
        'rewards.pay.useLabel': { en: 'Use reward points as discount', 'zh-CN': '使用积分抵扣', 'zh-Hant': '使用積分抵扣' },
        'rewards.pay.redeemAll': { en: 'Redeem all', 'zh-CN': '全部兑换', 'zh-Hant': '全部兌換' },
        'rewards.pay.redeemAllHint': {
            en: 'Fill every ticked chart up to its balance, within what this bill can take.',
            'zh-CN': '将每个已勾选病历填至其余额，且不超过本账单可用上限。',
            'zh-Hant': '將每個已勾選病歷填至其餘額，且不超過本賬單可用上限。'
        },
        'rewards.pay.noCharts': { en: 'No chart balances available.', 'zh-CN': '暂无可用病历余额。', 'zh-Hant': '暫無可用病歷結餘。' },
        'rewards.pay.allocShort': {
            en: 'Selected clinics do not cover this amount.',
            'zh-CN': '所选诊所余额不足。',
            'zh-Hant': '所選診所結餘不足。'
        },
        'rewards.pay.amountLabel': { en: 'Points to use', 'zh-CN': '使用积分数', 'zh-Hant': '使用積分數' },
        'rewards.pay.friendsTitle': { en: 'Friends & relatives', 'zh-CN': '亲友积分', 'zh-Hant': '親友積分' },
        'rewards.pay.friendsBlurb': {
            en: 'Search like the patient directory: name, chart number, or phone. Clinic letters are optional. Add as many friends and relatives as you need, one chart after another. Tick a clinic to start at its full balance, then type a smaller amount if needed.',
            'zh-CN': '搜索方式与病人目录相同：姓名、病历号或电话。诊所字母可省略。亲友病历可逐一加入，数量不限。勾选诊所即先用满余额，可再改成较小金额。',
            'zh-Hant': '搜尋方式與病人目錄相同：姓名、病歷號或電話。診所字母可省略。親友病歷可逐一加入，數量不限。勾選診所即先用滿結餘，可再改成較小金額。'
        },
        'rewards.pay.friendsPh': {
            en: 'Name, no., phone, HKID…',
            'zh-CN': '姓名、编号、电话、身份证…',
            'zh-Hant': '姓名、編號、電話、身份證…'
        },
        'rewards.pay.friendsAdd': { en: 'Add', 'zh-CN': '加入', 'zh-Hant': '加入' },
        'rewards.pay.friendsAddMore': { en: 'Add another', 'zh-CN': '再加入', 'zh-Hant': '再加入' },
        'rewards.pay.friendsAnother': {
            en: 'Add another chart…',
            'zh-CN': '再加入一个病历…',
            'zh-Hant': '再加入一個病歷…'
        },
        'rewards.pay.friendsAdded': {
            en: 'Added #{CHART}. You can add another.',
            'zh-CN': '已加入 #{CHART}。可以再加入下一个。',
            'zh-Hant': '已加入 #{CHART}。可以再加入下一個。'
        },
        'rewards.pay.friendsRemove': { en: 'Remove', 'zh-CN': '移除', 'zh-Hant': '移除' },
        'rewards.pay.friendsNotFound': { en: 'No matching chart.', 'zh-CN': '找不到相符病历。', 'zh-Hant': '找不到相符病歷。' },
        'rewards.pay.friendsPick': {
            en: 'Several charts match. Pick one from the list.',
            'zh-CN': '有多个病历相符，请从列表选择。',
            'zh-Hant': '有多個病歷相符，請從列表選擇。'
        },
        'rewards.pay.friendsSelf': { en: 'That chart is this patient.', 'zh-CN': '该病历就是本病人。', 'zh-Hant': '該病歷就是本病人。' },
        'rewards.pay.friendsHave': { en: 'That chart is already added.', 'zh-CN': '该病历已加入。', 'zh-Hant': '該病歷已加入。' },
        'rewards.pay.friendsNone': {
            en: 'No points for {DOCTOR} on that chart.',
            'zh-CN': '该病历没有 {DOCTOR} 的积分。',
            'zh-Hant': '該病歷沒有 {DOCTOR} 的積分。'
        },
        'rewards.pay.friendsIncluded': {
            en: 'Those clinics are already in this patient’s list.',
            'zh-CN': '这些诊所已在本病人的列表中。',
            'zh-Hant': '這些診所已在本病人的列表中。'
        },
        'rewards.pay.friendsNeedDoctor': {
            en: 'This bill has no doctor, so a friend’s points cannot be used.',
            'zh-CN': '账单未选医生，不能使用亲友积分。',
            'zh-Hant': '賬單未選醫生，不能使用親友積分。'
        },
        'rewards.pay.capsule': {
            en: 'Selected {SEL} · Use {USE} · Self-pay {CASH}',
            'zh-CN': '已选 {SEL} · 使用 {USE} · 自付 {CASH}',
            'zh-Hant': '已選 {SEL} · 使用 {USE} · 自付 {CASH}'
        },
        'rewards.pay.hintUse': {
            en: 'Optional — points used here are not counted as income. Points earned on this payment can be redeemed on a later payment only (not on the same payment).',
            'zh-CN': '可选 — 积分抵扣不计入收入。本次付款赚取的积分可在之后的付款使用，不可在同一笔付款内抵扣。',
            'zh-Hant': '可選 — 積分抵扣不計入收入。今次付款賺取的積分可於之後的付款使用，不可在同一筆付款內抵扣。'
        },
        'rewards.cfg.blurbEarn': {
            en: 'Every eligible payment earns points from the first payment onward. Redeem only on a later payment.',
            'zh-CN': '从第一笔符合条件的付款起即可赚取积分；抵扣仅可用于之后的付款。',
            'zh-Hant': '從第一筆符合條件的付款起即可賺取積分；抵扣僅可用於之後的付款。'
        },
        'rewards.pay.hintEmpty': { en: 'No reward points available yet.', 'zh-CN': '暂无可用积分。', 'zh-Hant': '暫無可用積分。' },
        'rewards.pay.redeemNote': { en: 'Reward points discount', 'zh-CN': '积分抵扣', 'zh-Hant': '積分抵扣' },
        'rewards.xfer.title': { en: 'Transfer to another patient', 'zh-CN': '转给其他病人', 'zh-Hant': '轉給其他病人' },
        'rewards.xfer.sub': {
            en: 'Move points from this patient’s charts to another chart no.',
            'zh-CN': '把此病人病历的积分转到另一个病历号',
            'zh-Hant': '把此病人病歷的積分轉到另一個病歷號'
        },
        'rewards.xfer.to': { en: 'Destination chart no.', 'zh-CN': '转入病历号', 'zh-Hant': '轉入病歷號' },
        'rewards.xfer.toPh': { en: 'Search name / patient no.', 'zh-CN': '搜索姓名 / 病历号', 'zh-Hant': '搜尋姓名 / 病歷號' },
        'rewards.xfer.sources': { en: 'Source charts (same person)', 'zh-CN': '来源病历（同一人）', 'zh-Hant': '來源病歷（同一人）' },
        'rewards.xfer.noSources': { en: 'No chart balances to transfer from.', 'zh-CN': '无可转出的病历余额。', 'zh-Hant': '無可轉出的病歷結餘。' },
        'rewards.xfer.needSources': { en: 'Select at least one source chart.', 'zh-CN': '请至少选择一个来源病历。', 'zh-Hant': '請至少選擇一個來源病歷。' },
        'rewards.xfer.amount': { en: 'Points', 'zh-CN': '积分', 'zh-Hant': '積分' },
        'rewards.xfer.note': { en: 'Note', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'rewards.xfer.submit': { en: 'Transfer points', 'zh-CN': '转移积分', 'zh-Hant': '轉移積分' },
        'rewards.xfer.needTo': { en: 'Select a destination patient chart.', 'zh-CN': '请选择转入病历号。', 'zh-Hant': '請選擇轉入病歷號。' },
        'rewards.xfer.same': { en: 'Cannot transfer to the same patient.', 'zh-CN': '不能转给同一病人。', 'zh-Hant': '不能轉給同一病人。' },
        'rewards.xfer.needAmt': { en: 'Enter a points amount greater than 0.', 'zh-CN': '请输入大于 0 的积分数。', 'zh-Hant': '請輸入大於 0 的積分數。' },
        'rewards.xfer.fail': { en: 'Transfer failed.', 'zh-CN': '转移失败。', 'zh-Hant': '轉移失敗。' },
        'rewards.panel.charts': { en: 'charts', 'zh-CN': '个病历', 'zh-Hant': '個病歷' },
        'rewards.cfg.clinicsHintJoin': {
            en: 'Reception can join Gain and/or Redeem per clinic. Earn credits the patient chart; redeem may draw from multiple charts of the same person.',
            'zh-CN': '前台可为每间诊所加入赚取／兑换。赚取记入该病历号；兑换可从同一人多个病历扣减。',
            'zh-Hant': '前台可為每間診所加入賺取／兌換。賺取記入該病歷號；兌換可從同一人多個病歷扣減。'
        },
        'rewards.cfg.clinicsHintDoctors': {
            en: 'Default: PL · All Doctors joined. Tick All Doctors for every dentist. Untick one dentist and All Doctors turns off; the others stay in. A green dot means the clinic is still in while any dentist is ticked. Refer a friend points only apply on those dentists’ bills.',
            'zh-CN': '默认：宝林（PL）· 全部医生已加入。勾选「全部医生」即全体参加。取消其中一位时，「全部医生」会自动取消，其余已勾选的医生仍留在计划内。只要仍有医生勾选，诊所页签就有绿点，介绍新客也仍可选；积分只记在该医生的账单上。',
            'zh-Hant': '預設：寶琳（PL）· 全部醫生已加入。剔選「全部醫生」即全體參加。取消其中一位時，「全部醫生」會自動取消，其餘已剔選的醫生仍留在計劃內。只要仍有醫生剔選，診所分頁就有綠點，介紹新客也仍可選；積分只記在該醫生的賬單上。'
        },
        'rewards.cfg.allDoctors': { en: 'All Doctors', 'zh-CN': '全部医生', 'zh-Hant': '全部醫生' },
        'rewards.cfg.joined': { en: 'joined', 'zh-CN': '已加入', 'zh-Hant': '已加入' },
        'rewards.cfg.join': { en: 'Join', 'zh-CN': '加入', 'zh-Hant': '加入' },
        'rewards.cfg.joinGain': { en: 'Gain', 'zh-CN': '赚取', 'zh-Hant': '賺取' },
        'rewards.cfg.joinRedeem': { en: 'Redeem', 'zh-CN': '兑换', 'zh-Hant': '兌換' },
        'rewards.err.needDoctorJoinSql': {
            en: 'Run reward_points_patch_doctor_join.sql in Supabase for per-doctor participation.',
            'zh-CN': '请在 Supabase 执行 reward_points_patch_doctor_join.sql 以启用按医生参与。',
            'zh-Hant': '請在 Supabase 執行 reward_points_patch_doctor_join.sql 以啟用按醫生參與。'
        },
        'rewards.pay.doctorNotJoined': {
            en: 'This doctor is not joined for redeem at the current clinic.',
            'zh-CN': '该医生未在当前诊所有加入兑换。',
            'zh-Hant': '該醫生未在目前診所有加入兌換。'
        },
        'rewards.err.needSqlPatch': {
            en: 'Multi-chart redeem needs SQL patch reward_points_patch_chart_ledgers.sql applied in Supabase.',
            'zh-CN': '多病历兑换需先在 Supabase 执行 reward_points_patch_chart_ledgers.sql。',
            'zh-Hant': '多病歷兌換需先在 Supabase 執行 reward_points_patch_chart_ledgers.sql。'
        },
        'rewards.cfg.title': { en: 'Reward Points', 'zh-CN': '奖励积分', 'zh-Hant': '獎勵積分' },
        'rewards.cfg.blurb': {
            en: 'Patients earn points from every eligible payment from the first one onward (default 10%). Points from a payment can only be redeemed on a later payment. Discount redemptions are not counted as clinic income.',
            'zh-CN': '从第一笔符合条件的付款起即可赚取积分（默认 10%）。一笔付款赚取的积分只能在之后的付款抵扣。积分抵扣不计入诊所收入。',
            'zh-Hant': '從第一筆符合條件的付款起即可賺取積分（預設 10%）。一筆付款賺取的積分只能在之後的付款抵扣。積分抵扣不計入診所收入。'
        },
        'rewards.cfg.rateTitle': { en: 'Earn rate', 'zh-CN': '赚取比率', 'zh-Hant': '賺取比率' },
        'rewards.cfg.adminOnly': { en: 'Only Admin can change this setting.', 'zh-CN': '仅管理员可更改此设置。', 'zh-Hant': '僅管理員可更改此設定。' },
        'rewards.cfg.smsTitle': { en: 'SMS notify on balance change', 'zh-CN': '余额变动短信通知', 'zh-Hant': '結餘變動短訊通知' },
        'rewards.cfg.smsLabel': { en: 'Send Twilio SMS when points change', 'zh-CN': '积分变动时发送 Twilio 短信', 'zh-Hant': '積分變動時發送 Twilio 短訊' },
        'rewards.cfg.clinicsTitle': { en: 'Clinics in scheme', 'zh-CN': '参与诊所', 'zh-Hant': '參與診所' },
        'rewards.cfg.clinicsHint': {
            en: 'Default: Po Lam (PL) joined. Others off until enabled.',
            'zh-CN': '默认：宝林（PL）已加入。其他诊所需手动开启。',
            'zh-Hant': '預設：寶琳（PL）已加入。其他診所需手動開啟。'
        },
        'rewards.cfg.logTitle': { en: 'Summary log', 'zh-CN': '汇总日志', 'zh-Hant': '匯總日誌' },
        'rewards.cfg.saved': { en: 'Saved', 'zh-CN': '已保存', 'zh-Hant': '已儲存' },
        'rewards.cfg.resetZeroTitle': {
            en: 'Reset reward points to zero',
            'zh-CN': '将奖励积分清零',
            'zh-Hant': '將獎勵積分清零'
        },
        'rewards.cfg.resetZeroPolicyBlurb': {
            en: 'Choose how balances are cleared. Saving a policy change requires admin SMS + Google Authenticator. Manual RESET ZERO always keeps a safety log so you can Step Back.',
            'zh-CN': '选择清零方式。保存策略更改需管理员短信与 Google 验证器。手动 RESET ZERO 会写入安全日志，可用 Step Back 恢复。',
            'zh-Hant': '選擇清零方式。儲存策略更改需管理員短訊與 Google 驗證器。手動 RESET ZERO 會寫入安全日誌，可用 Step Back 還原。'
        },
        'rewards.cfg.zeroPolicyAuthTitle': {
            en: 'Verify to change zero policy',
            'zh-CN': '验证以更改清零策略',
            'zh-Hant': '驗證以更改清零策略'
        },
        'rewards.cfg.zeroPolicyManual': { en: 'Manual', 'zh-CN': '手动', 'zh-Hant': '手動' },
        'rewards.cfg.zeroPolicyDefault': { en: 'default', 'zh-CN': '默认', 'zh-Hant': '預設' },
        'rewards.cfg.zeroPolicyYearEnd': {
            en: 'Auto set zero every year on 31 Dec 23:59 (HK)',
            'zh-CN': '每年 12 月 31 日 23:59（香港时间）自动清零',
            'zh-Hant': '每年 12 月 31 日 23:59（香港時間）自動清零'
        },
        'rewards.cfg.zeroPolicyLifespan': {
            en: 'Set each reward points life span of:',
            'zh-CN': '设置每笔奖励积分有效期为：',
            'zh-Hant': '設定每筆獎勵積分有效期為：'
        },
        'rewards.cfg.monthsShort': { en: ' mo', 'zh-CN': ' 个月', 'zh-Hant': ' 個月' },
        'rewards.cfg.resetZeroManualTitle': {
            en: 'Manual RESET ZERO',
            'zh-CN': '手动清零',
            'zh-Hant': '手動清零'
        },
        'rewards.cfg.resetZeroBlurb': {
            en: 'Requires admin SMS + Google Authenticator. Then pick clinics and type confirm to wipe balances.',
            'zh-CN': '需管理员短信与 Google 验证器验证。随后选择诊所并输入 confirm 以清零余额。',
            'zh-Hant': '需管理員短訊與 Google 驗證器驗證。其後選擇診所並輸入 confirm 以清零結餘。'
        },
        'rewards.cfg.resetZeroBtn': { en: 'RESET ZERO', 'zh-CN': '清零重置', 'zh-Hant': '清零重置' },
        'rewards.cfg.stepBackBtn': {
            en: 'Step back and recover last balance before set zero',
            'zh-CN': '回退并恢复清零前的上次余额',
            'zh-Hant': '回退並還原清零前的上次結餘'
        },
        'rewards.cfg.stepBackNone': {
            en: 'No unreverted RESET ZERO safety log yet.',
            'zh-CN': '尚无可回退的清零安全日志。',
            'zh-Hant': '尚無可回退的清零安全日誌。'
        },
        'rewards.cfg.stepBackMeta': {
            en: 'Last safety log: {when} · {source} · {accounts} accounts · {points} pts',
            'zh-CN': '最近安全日志：{when} · {source} · {accounts} 账户 · {points} 分',
            'zh-Hant': '最近安全日誌：{when} · {source} · {accounts} 帳戶 · {points} 分'
        },
        'rewards.cfg.stepBackConfirm': {
            en: 'Recover balances from the last RESET ZERO safety log?',
            'zh-CN': '要从最近一次清零安全日志恢复余额吗？',
            'zh-Hant': '要從最近一次清零安全日誌還原結餘嗎？'
        },
        'rewards.cfg.stepBackDone': {
            en: 'Restored {accounts} account(s), {points} points.',
            'zh-CN': '已恢复 {accounts} 个账户，共 {points} 积分。',
            'zh-Hant': '已還原 {accounts} 個帳戶，共 {points} 積分。'
        },
        'rewards.cfg.stepBackFailed': { en: 'Recover failed.', 'zh-CN': '恢复失败。', 'zh-Hant': '還原失敗。' },
        'rewards.cfg.resetZeroBatchKept': {
            en: 'Safety log saved. You can Step Back to recover.',
            'zh-CN': '已保存安全日志，可用 Step Back 恢复。',
            'zh-Hant': '已保存安全日誌，可用 Step Back 還原。'
        },
        'rewards.cfg.autoZeroRan': {
            en: 'Auto reset cleared {accounts} account(s).',
            'zh-CN': '自动清零已处理 {accounts} 个账户。',
            'zh-Hant': '自動清零已處理 {accounts} 個帳戶。'
        },
        'rewards.cfg.resetZeroPickTitle': {
            en: 'Select clinics to reset',
            'zh-CN': '选择要清零的诊所',
            'zh-Hant': '選擇要清零的診所'
        },
        'rewards.cfg.resetZeroPickHint': {
            en: 'Choose All clinics or individual clinics, then confirm.',
            'zh-CN': '可勾选全部诊所或个别诊所，然后确认。',
            'zh-Hant': '可勾選全部診所或個別診所，然後確認。'
        },
        'rewards.cfg.resetZeroAll': { en: 'All clinics', 'zh-CN': '全部诊所', 'zh-Hant': '全部診所' },
        'rewards.cfg.resetZeroConfirmBtn': {
            en: 'Confirm set zero',
            'zh-CN': '确认清零',
            'zh-Hant': '確認清零'
        },
        'rewards.cfg.resetZeroNeedClinic': {
            en: 'Select All or at least one clinic.',
            'zh-CN': '请勾选全部或至少一个诊所。',
            'zh-Hant': '請勾選全部或至少一個診所。'
        },
        'rewards.cfg.resetZeroTypeTitle': {
            en: 'Type confirm to wipe points',
            'zh-CN': '输入 confirm 以清零积分',
            'zh-Hant': '輸入 confirm 以清零積分'
        },
        'rewards.cfg.resetZeroTypeHint': {
            en: 'This permanently sets reward balances to 0 for: {scope}. Type the word confirm below.',
            'zh-CN': '将永久把以下范围的积分余额设为 0：{scope}。请在下方输入单词 confirm。',
            'zh-Hant': '將永久把以下範圍的積分結餘設為 0：{scope}。請在下方輸入單詞 confirm。'
        },
        'rewards.cfg.resetZeroTypeMismatch': {
            en: 'Please type the word confirm exactly.',
            'zh-CN': '请准确输入单词 confirm。',
            'zh-Hant': '請準確輸入單詞 confirm。'
        },
        'rewards.cfg.resetZeroWipeBtn': {
            en: 'Wipe points now',
            'zh-CN': '立即清零',
            'zh-Hant': '立即清零'
        },
        'rewards.cfg.resetZeroRunning': {
            en: 'Resetting reward points…',
            'zh-CN': '正在清零奖励积分…',
            'zh-Hant': '正在清零獎勵積分…'
        },
        'rewards.cfg.resetZeroDoneTitle': { en: 'Reset complete', 'zh-CN': '清零完成', 'zh-Hant': '清零完成' },
        'rewards.cfg.resetZeroDone': {
            en: 'Cleared {accounts} account(s), {points} points.',
            'zh-CN': '已清零 {accounts} 个账户，共 {points} 积分。',
            'zh-Hant': '已清零 {accounts} 個帳戶，共 {points} 積分。'
        },
        'rewards.cfg.resetZeroFailed': { en: 'Reset failed.', 'zh-CN': '清零失败。', 'zh-Hant': '清零失敗。' },
        'rewards.cfg.resetZeroErrVerify': {
            en: 'Verification unavailable. Reload and try again.',
            'zh-CN': '验证不可用，请刷新后重试。',
            'zh-Hant': '驗證不可用，請重新整理後再試。'
        },
        'common.close': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'common.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'rewards.err.load': { en: 'Failed to load rewards.', 'zh-CN': '无法加载积分。', 'zh-Hant': '無法載入積分。' },
        'rewards.err.needSql': {
            en: 'If tables are missing, run reward_points.sql in Supabase.',
            'zh-CN': '若数据表不存在，请在 Supabase 运行 reward_points.sql。',
            'zh-Hant': '若資料表不存在，請在 Supabase 執行 reward_points.sql。'
        },
        'rewards.err.modalMissing': { en: 'Reward panel not found. Reload the page.', 'zh-CN': '找不到积分面板，请刷新页面。', 'zh-Hant': '找不到積分面板，請重新整理頁面。' },
        'rewards.err.moduleMissing': { en: 'Reward module not loaded.', 'zh-CN': '积分模块未加载。', 'zh-Hant': '積分模組未載入。' },
        'common.on': { en: 'On', 'zh-CN': '开', 'zh-Hant': '開' },
        'common.off': { en: 'Off', 'zh-CN': '关', 'zh-Hant': '關' },
        'common.save': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'cfg.clinicHeader': { en: 'Clinic Profile', 'zh-CN': '诊所资料', 'zh-Hant': '診所資料' },
        'cfg.addClinic': { en: '+ Add Clinic', 'zh-CN': '+ 添加诊所', 'zh-Hant': '+ 新增診所' },

        'ai.back': { en: '← Back to Dashboard', 'zh-CN': '← 返回控制台', 'zh-Hant': '← 返回控制台' },
        'ai.tierPill': { en: 'AI outreach — open preview (no login required)', 'zh-CN': 'AI 外展 — 开放预览（免登录）', 'zh-Hant': 'AI 外展 — 開放預覽（免登入）' },
        'ai.heroTitle': { en: '✨ AI Patient Assistant', 'zh-CN': '✨ AI 患者助手', 'zh-Hant': '✨ AI 患者助手' },
        'ai.heroDesc': {
            en: 'Warm birthday touches, polite recall reminders, and ready-to-send messages for WhatsApp, SMS, or email — drafted from your prompts so every patient hears a consistent, human voice.',
            'zh-CN': '温馨的生日问候、礼貌的复诊提醒，以及可立即发送的 WhatsApp、短信或邮件草稿——根据您的提示撰写，让患者感受到一致而人性化的沟通。',
            'zh-Hant': '溫馨的生日問候、禮貌的覆診提醒，以及可立即發送的 WhatsApp、短訊或電郵草稿——根據您的提示撰寫，讓病人感受到一致而人性化的溝通。'
        },
        'ai.bullet1': { en: 'Slice patients by age, sex, HK district cues (from address text)', 'zh-CN': '按年龄、性别、香港地区线索（从地址文本）筛选患者', 'zh-Hant': '按年齡、性別、香港地區線索（從地址文字）篩選病人' },
        'ai.bullet2': { en: 'Checkbox roster with select-all helpers + smart templated drafts', 'zh-CN': '复选名册，含全选辅助与智能模板草稿', 'zh-Hant': '複選名冊，含全選輔助與智能範本草稿' },
        'ai.bullet3': { en: 'Review before outreach — WhatsApp/SMS/email one recipient at a time', 'zh-CN': '发送前复核 — WhatsApp/短信/邮件每次一位收件人', 'zh-Hant': '發送前覆核 — WhatsApp/短訊/電郵每次一位收件人' },
        'ai.priceChip': { en: 'Free to use — try birthday & recall drafts without signing in', 'zh-CN': '免费使用 — 免登录试用生日与复诊草稿', 'zh-Hant': '免費使用 — 免登入試用生日與覆診草稿' },
        'ai.pitchToggle': { en: 'Why clinics buy this ↓', 'zh-CN': '诊所为何愿意付费 ↓', 'zh-Hant': '診所為何願意付費 ↓' },
        'ai.disclaimer': {
            en: 'Responsible use: Suggested text only — not medical advice. Omit sensitive health details from prompts sent to external AI services.',
            'zh-CN': '负责任使用：仅为建议文案，非医疗建议。请勿在发送至外部 AI 的提示中包含敏感健康信息。',
            'zh-Hant': '負責任使用：僅為建議文案，非醫療建議。請勿在發送至外部 AI 的提示中包含敏感健康資訊。'
        },
        'ai.disclaimerHtml': {
            en: '<strong>Responsible use:</strong> Suggested text only — not medical advice. Omit sensitive health details from prompts sent to external AI services.',
            'zh-CN': '<strong>负责任使用：</strong>仅为建议文案，非医疗建议。请勿在发送至外部 AI 的提示中包含敏感健康信息。',
            'zh-Hant': '<strong>負責任使用：</strong>僅為建議文案，非醫療建議。請勿在發送至外部 AI 的提示中包含敏感健康資訊。'
        },
        'ai.tabRecall': { en: '🔔 Recall', 'zh-CN': '🔔 复诊提醒', 'zh-Hant': '🔔 覆診提醒' },
        'ai.tabTwilio': { en: '📱 Twilio Send', 'zh-CN': '📱 Twilio 发送', 'zh-Hant': '📱 Twilio 傳送' },
        'ai.tabIntel': { en: '⚙ Intelligence', 'zh-CN': '⚙ 智能设置', 'zh-Hant': '⚙ 智能設定' },
        'ai.reloadPatients': { en: 'Reload patients', 'zh-CN': '重新加载患者', 'zh-Hant': '重新載入病人' },
        'ai.sub.filterRoster': { en: '1) Filter roster', 'zh-CN': '1) 筛选名册', 'zh-Hant': '1) 篩選名冊' },
        'ai.filterHintBirth': { en: 'Age uses DOB. District matches phrases inside Patient Address.', 'zh-CN': '年龄按出生日期。地区匹配患者「地址」中的词句。', 'zh-Hant': '年齡按出生日期。地區匹配病人「地址」中的詞句。' },
        'ai.filterHintBirthHtml': {
            en: 'Age uses DOB. District matches phrases inside Patient <strong>Address</strong>.',
            'zh-CN': '年龄按出生日期。地区匹配患者<strong>地址</strong>栏中的词句。',
            'zh-Hant': '年齡按出生日期。地區匹配病人<strong>地址</strong>欄中的詞句。'
        },
        'ai.label.ageMin': { en: 'Age min', 'zh-CN': '最小年龄', 'zh-Hant': '最小年齡' },
        'ai.label.ageMax': { en: 'Age max', 'zh-CN': '最大年龄', 'zh-Hant': '最大年齡' },
        'ai.ph.any': { en: 'any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'ai.label.sex': { en: 'Sex', 'zh-CN': '性别', 'zh-Hant': '性別' },
        'ai.opt.any': { en: 'Any', 'zh-CN': '不限', 'zh-Hant': '不限' },
        'ai.opt.male': { en: 'Male', 'zh-CN': '男', 'zh-Hant': '男' },
        'ai.opt.female': { en: 'Female', 'zh-CN': '女', 'zh-Hant': '女' },
        'ai.label.district': { en: 'Living district (HK areas)', 'zh-CN': '居住地区（香港）', 'zh-Hant': '居住地區（香港）' },
        'ai.label.districtShort': { en: 'Living district', 'zh-CN': '居住地区', 'zh-Hant': '居住地區' },
        'ai.label.clinicTag': { en: 'Clinic tag (patient roster)', 'zh-CN': '诊所标签（患者名册）', 'zh-Hant': '診所標籤（病人名冊）' },
        'ai.cb.upcomingBirth': { en: 'Prefer birthdays within the next ~60 days', 'zh-CN': '优先显示约 60 天内生日', 'zh-Hant': '優先顯示約 60 天內生日' },
        'ai.btn.refreshList': { en: 'Refresh list', 'zh-CN': '刷新列表', 'zh-Hant': '重新整理清單' },
        'ai.btn.quickBirth': { en: 'Quick: upcoming birthdays', 'zh-CN': '快捷：即将到来生日', 'zh-Hant': '快捷：即將到來生日' },
        'ai.cb.selectAllList': { en: 'Select / deselect all in current list', 'zh-CN': '全选 / 取消全选当前列表', 'zh-Hant': '全選 / 取消全選目前清單' },
        'ai.btn.clearTicks': { en: 'Clear all ticks', 'zh-CN': '清除所有勾选', 'zh-Hant': '清除所有勾選' },
        'ai.countMatch': { en: 'match', 'zh-CN': '条匹配', 'zh-Hant': '筆符合' },
        'ai.label.tickBirth': { en: 'Tick patients for this outreach', 'zh-CN': '勾选本次外展的患者', 'zh-Hant': '勾選本次外展的病人' },
        'ai.guestFold': { en: 'Guest outreach (manual name — no roster)', 'zh-CN': '访客外展（手动姓名 — 无名册）', 'zh-Hant': '訪客外展（手動姓名 — 無名冊）' },
        'ai.label.firstName': { en: 'First name', 'zh-CN': '名', 'zh-Hant': '名字' },
        'ai.label.phoneEmail': { en: 'Phone / email', 'zh-CN': '电话 / 邮箱', 'zh-Hant': '電話 / 電郵' },
        'ai.ph.phone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'ai.ph.email': { en: 'Email', 'zh-CN': '邮箱', 'zh-Hant': '電郵' },
        'ai.sub.smartMsg': { en: '2) Smart message', 'zh-CN': '2) 智能信息', 'zh-Hant': '2) 智能訊息' },
        'ai.label.templateStarters': { en: 'Common template starters', 'zh-CN': '常用模板开头', 'zh-Hant': '常用範本開頭' },
        'ai.hint.placeholdersHtml': {
            en: 'Placeholders: <code>{{first}}</code>, <code>{{full}}</code>, <code>{{no}}</code>, <code>{{dob_dm}}</code>, <code>{{sex}}</code>, <code>{{clinic}}</code>',
            'zh-CN': '占位符：<code>{{first}}</code>、<code>{{full}}</code>、<code>{{no}}</code>、<code>{{dob_dm}}</code>、<code>{{sex}}</code>、<code>{{clinic}}</code>',
            'zh-Hant': '佔位符：<code>{{first}}</code>、<code>{{full}}</code>、<code>{{no}}</code>、<code>{{dob_dm}}</code>、<code>{{sex}}</code>、<code>{{clinic}}</code>'
        },
        'ai.label.templateBrief': { en: 'Template & briefing (editable)', 'zh-CN': '模板与说明（可编辑）', 'zh-Hant': '範本與說明（可編輯）' },
        'ai.label.extraNotes': { en: 'Extra notes for AI (merge)', 'zh-CN': '给 AI 的补充说明（合并）', 'zh-Hant': '給 AI 的補充說明（合併）' },
        'ai.ph.extraNotes': { en: 'Promos, blackout dates, special tone…', 'zh-CN': '促销、不可用日期、语气…', 'zh-Hant': '促銷、不可用日期、語氣…' },
        'ai.label.voice': { en: 'Voice', 'zh-CN': '语气', 'zh-Hant': '語氣' },
        'ai.voice.warmProf': { en: 'Warm & professional', 'zh-CN': '温暖专业', 'zh-Hant': '溫暖專業' },
        'ai.voice.festive': { en: 'Festive & light', 'zh-CN': '节日轻松', 'zh-Hant': '節日輕鬆' },
        'ai.voice.minimal': { en: 'Minimal & modern', 'zh-CN': '极简现代', 'zh-Hant': '極簡現代' },
        'ai.btn.genBirth': { en: 'Generate drafts', 'zh-CN': '生成草稿', 'zh-Hant': '產生草稿' },
        'ai.label.previewBulk': { en: 'Preview (bulk = blocks per patient)', 'zh-CN': '预览（批量 = 每位患者一段）', 'zh-Hant': '預覽（批量 = 每位病人一段）' },
        'ai.label.sendVia': { en: 'Send one block via…', 'zh-CN': '通过…发送一段', 'zh-Hant': '透過…發送一段' },
        'ai.btn.wa': { en: 'WhatsApp', 'zh-CN': 'WhatsApp', 'zh-Hant': 'WhatsApp' },
        'ai.btn.sms': { en: 'SMS', 'zh-CN': '短信', 'zh-Hant': '短訊' },
        'ai.btn.email': { en: 'Email', 'zh-CN': '邮件', 'zh-Hant': '電郵' },
        'ai.btn.copy': { en: '📋 Copy', 'zh-CN': '📋 复制', 'zh-Hant': '📋 複製' },
        'ai.twilio.openPanel': {
            en: 'Open Twilio Send panel (SMS / WhatsApp via clinic number)',
            'zh-CN': '打开 Twilio 发送面板（用诊所号码发短信 / WhatsApp）',
            'zh-Hant': '開啟 Twilio 傳送面板（用診所號碼發短訊 / WhatsApp）'
        },
        'ai.twilio.viaClinic': {
            en: 'Via clinic Twilio number',
            'zh-CN': '用诊所 Twilio 号码发送',
            'zh-Hant': '用診所 Twilio 號碼傳送'
        },
        'ai.twilio.btn.waClinic': {
            en: 'Twilio WhatsApp',
            'zh-CN': 'Twilio WhatsApp',
            'zh-Hant': 'Twilio WhatsApp'
        },
        'ai.twilio.btn.smsClinic': {
            en: 'Twilio SMS',
            'zh-CN': 'Twilio 短信',
            'zh-Hant': 'Twilio 短訊'
        },
        'ai.twilio.title': { en: 'Twilio Send', 'zh-CN': 'Twilio 发送', 'zh-Hant': 'Twilio 傳送' },
        'ai.twilio.hint': {
            en: 'Choose your clinic Twilio number, then send SMS or WhatsApp via Supabase Edge. WhatsApp uses the approved Content Template; SMS sends the message body as a regular text.',
            'zh-CN': '选择诊所 Twilio 号码，再通过 Supabase Edge 发送短信或 WhatsApp。WhatsApp 使用已批准的内容模板；短信按正文普通发送。',
            'zh-Hant': '選擇診所 Twilio 號碼，再透過 Supabase Edge 發送短訊或 WhatsApp。WhatsApp 使用已批准的內容範本；短訊按正文普通發送。'
        },
        'ai.twilio.from': {
            en: 'Send from (Twilio number)',
            'zh-CN': '发送号码（Twilio）',
            'zh-Hant': '傳送號碼（Twilio）'
        },
        'ai.twilio.fromDefault': {
            en: 'Default (Edge secret TWILIO_WHATSAPP_FROM)',
            'zh-CN': '默认（Edge 密钥 TWILIO_WHATSAPP_FROM）',
            'zh-Hant': '預設（Edge 密鑰 TWILIO_WHATSAPP_FROM）'
        },
        'ai.twilio.fromHintDefault': {
            en: 'Default uses the Edge secret TWILIO_WHATSAPP_FROM / Messaging Service. Pick a saved number to override.',
            'zh-CN': '默认使用 Edge 密钥 TWILIO_WHATSAPP_FROM / Messaging Service。选择已保存号码可覆盖。',
            'zh-Hant': '預設使用 Edge 密鑰 TWILIO_WHATSAPP_FROM / Messaging Service。選擇已儲存號碼可覆寫。'
        },
        'ai.twilio.fromHintWa': {
            en: 'WhatsApp will send from {from}. Number must be a Twilio WhatsApp sender on this account.',
            'zh-CN': 'WhatsApp 将从 {from} 发送。号码须为本账号的 Twilio WhatsApp 发送方。',
            'zh-Hant': 'WhatsApp 將從 {from} 傳送。號碼須為本帳號的 Twilio WhatsApp 發送方。'
        },
        'ai.twilio.fromHintSms': {
            en: 'SMS will send from {from}. Number must support Programmable Messaging SMS.',
            'zh-CN': '短信将从 {from} 发送。号码须支持 Programmable Messaging 短信。',
            'zh-Hant': '短訊將從 {from} 傳送。號碼須支援 Programmable Messaging 短訊。'
        },
        'ai.twilio.fromManage': {
            en: 'Manage Twilio numbers (clinic-wide)',
            'zh-CN': '管理 Twilio 号码（全诊所共享）',
            'zh-Hant': '管理 Twilio 號碼（全診所共用）'
        },
        'ai.twilio.fromClinicHint': {
            en: 'Numbers are saved in Supabase for all staff (also editable under Appointment → Broadcast → Twilio Setup).',
            'zh-CN': '号码保存在 Supabase，全员共用（也可在 预约 → 群发 → Twilio 设置 中编辑）。',
            'zh-Hant': '號碼儲存在 Supabase，全員共用（亦可在 預約 → 群發 → Twilio 設定 中編輯）。'
        },
        'ai.twilio.fromDbMissing': {
            en: 'Cloud from-numbers table missing. Run twilio_from_numbers.sql in Supabase SQL Editor.',
            'zh-CN': '缺少云端发件号码表。请在 Supabase 执行 twilio_from_numbers.sql。',
            'zh-Hant': '缺少雲端發件號碼表。請在 Supabase 執行 twilio_from_numbers.sql。'
        },
        'ai.twilio.fromSaving': {
            en: 'Saving sender number…',
            'zh-CN': '正在保存发件号码…',
            'zh-Hant': '正在儲存發件號碼…'
        },
        'ai.twilio.fromSaveFail': {
            en: 'Could not save sender number to Supabase.',
            'zh-CN': '无法将发件号码保存到 Supabase。',
            'zh-Hant': '無法將發件號碼儲存到 Supabase。'
        },
        'ai.twilio.fromAddedClinic': {
            en: 'Sender number added for all staff.',
            'zh-CN': '发件号码已添加（全员可见）。',
            'zh-Hant': '發件號碼已新增（全員可見）。'
        },
        'ai.twilio.fromRemovedClinic': {
            en: 'Sender number removed from clinic list.',
            'zh-CN': '发件号码已从诊所列表移除。',
            'zh-Hant': '發件號碼已從診所清單移除。'
        },
        'ai.twilio.fromReloaded': {
            en: 'Sender numbers reloaded from cloud.',
            'zh-CN': '已从云端刷新发件号码。',
            'zh-Hant': '已從雲端重新整理發件號碼。'
        },
        'ai.twilio.fromDup': {
            en: 'That number is already in the clinic list.',
            'zh-CN': '该号码已在诊所列表中。',
            'zh-Hant': '該號碼已在診所清單中。'
        },
        'ai.twilio.btn.reloadFrom': {
            en: 'Reload from cloud',
            'zh-CN': '从云端刷新',
            'zh-Hant': '從雲端重新整理'
        },
        'ai.twilio.fromLabel': { en: 'Label', 'zh-CN': '标签', 'zh-Hant': '標籤' },
        'ai.twilio.fromLabelPh': { en: 'Clinic main', 'zh-CN': '诊所主号', 'zh-Hant': '診所主號' },
        'ai.twilio.fromPhone': { en: 'Phone (E.164)', 'zh-CN': '电话（E.164）', 'zh-Hant': '電話（E.164）' },
        'ai.twilio.fromPhonePh': { en: '+85291234567', 'zh-CN': '+85291234567', 'zh-Hant': '+85291234567' },
        'ai.twilio.btn.addFrom': { en: 'Add number', 'zh-CN': '添加号码', 'zh-Hant': '新增號碼' },
        'ai.twilio.btn.removeFrom': { en: 'Remove selected', 'zh-CN': '删除所选', 'zh-Hant': '刪除所選' },
        'ai.twilio.needFromPhone': {
            en: 'Enter a valid Twilio From number in E.164 (e.g. +85291234567).',
            'zh-CN': '请输入有效的 Twilio 发送号码（E.164，如 +85291234567）。',
            'zh-Hant': '請輸入有效的 Twilio 傳送號碼（E.164，如 +85291234567）。'
        },
        'ai.twilio.needFromCap': {
            en: 'Enable at least one channel (WhatsApp or SMS) for this number.',
            'zh-CN': '请至少勾选一个渠道（WhatsApp 或短信）。',
            'zh-Hant': '請至少勾選一個渠道（WhatsApp 或短訊）。'
        },
        'ai.twilio.cannotRemoveDefault': {
            en: 'Select a saved Twilio number to remove (not Default).',
            'zh-CN': '请选择要删除的已保存号码（不能删默认项）。',
            'zh-Hant': '請選擇要刪除的已儲存號碼（不能刪預設項）。'
        },
        'ai.twilio.fromAdded': { en: 'Twilio number saved.', 'zh-CN': '已保存 Twilio 号码。', 'zh-Hant': '已儲存 Twilio 號碼。' },
        'ai.twilio.fromRemoved': { en: 'Twilio number removed.', 'zh-CN': '已删除 Twilio 号码。', 'zh-Hant': '已刪除 Twilio 號碼。' },
        'ai.twilio.fromNoWa': {
            en: 'This From number is not enabled for WhatsApp. Pick another or enable WhatsApp on it.',
            'zh-CN': '此发送号码未启用 WhatsApp。请另选或勾选 WhatsApp。',
            'zh-Hant': '此傳送號碼未啟用 WhatsApp。請另選或勾選 WhatsApp。'
        },
        'ai.twilio.fromNoSms': {
            en: 'This From number is not enabled for SMS. Pick another or enable SMS on it.',
            'zh-CN': '此发送号码未启用短信。请另选或勾选短信。',
            'zh-Hant': '此傳送號碼未啟用短訊。請另選或勾選短訊。'
        },
        'ai.twilio.err21659': {
            en: 'Twilio Error 21659: “{FROM}” is not a valid SMS From number on this Twilio account (or country mismatch).\n\nCommon cause: WhatsApp senders cannot send SMS. In Twilio Console → Phone Numbers, confirm this number is owned by the same account as your Edge secrets and has SMS capability. Or uncheck SMS on this number in Twilio Setup and use a separate SMS-capable number / TWILIO_SMS_FROM secret.',
            'zh-CN': 'Twilio 错误 21659：“{FROM}”不是此 Twilio 账户上有效的短信发件号码（或国家不匹配）。\n\n常见原因：WhatsApp 发送号通常不能发短信。请在 Twilio Console → Phone Numbers 确认该号码属于 Edge 密钥同一账户且具备 SMS 能力；或在 Twilio 设置中取消勾选短信，改用可发短信的号码 / TWILIO_SMS_FROM。',
            'zh-Hant': 'Twilio 錯誤 21659：「{FROM}」不是此 Twilio 帳戶上有效的短訊發件號碼（或國家不符）。\n\n常見原因：WhatsApp 發送號通常不能發短訊。請在 Twilio Console → Phone Numbers 確認該號碼屬於 Edge 密鑰同一帳戶且具備 SMS 能力；或在 Twilio 設定中取消勾選短訊，改用可發短訊的號碼 / TWILIO_SMS_FROM。'
        },
        'ai.twilio.err21606': {
            en: 'Twilio Error 21606: “{FROM}” is not an SMS-capable Twilio number for this account. Use an SMS-enabled number from Phone Numbers, or set TWILIO_SMS_FROM.',
            'zh-CN': 'Twilio 错误 21606：“{FROM}”不是此账户的可发短信号码。请使用 Phone Numbers 中启用 SMS 的号码，或设置 TWILIO_SMS_FROM。',
            'zh-Hant': 'Twilio 錯誤 21606：「{FROM}」不是此帳戶的可發短訊號碼。請使用 Phone Numbers 中啟用 SMS 的號碼，或設定 TWILIO_SMS_FROM。'
        },
        'ai.twilio.prefilled': {
            en: 'Draft & recipient loaded — choose From number, then Send via Twilio.',
            'zh-CN': '已载入草稿与收件人 — 选择发送号码后点「通过 Twilio 发送」。',
            'zh-Hant': '已載入草稿與收件人 — 選擇傳送號碼後按「透過 Twilio 傳送」。'
        },
        'ai.twilio.channel': { en: 'Channel', 'zh-CN': '渠道', 'zh-Hant': '渠道' },
        'ai.twilio.ch.wa': { en: 'WhatsApp', 'zh-CN': 'WhatsApp', 'zh-Hant': 'WhatsApp' },
        'ai.twilio.ch.sms': { en: 'SMS', 'zh-CN': '短信', 'zh-Hant': '短訊' },
        'ai.twilio.draftSource': { en: 'Load draft from', 'zh-CN': '载入草稿来源', 'zh-Hant': '載入草稿來源' },
        'ai.twilio.draft.custom': { en: 'Custom / typed', 'zh-CN': '自定义 / 手输', 'zh-Hant': '自訂 / 手輸' },
        'ai.twilio.draft.recall': { en: 'Recall preview', 'zh-CN': '复诊预览', 'zh-Hant': '覆診預覽' },
        'ai.twilio.draft.birth': { en: 'Birthday preview', 'zh-CN': '生日预览', 'zh-Hant': '生日預覽' },
        'ai.twilio.btn.reloadDraft': { en: 'Reload draft', 'zh-CN': '重新载入草稿', 'zh-Hant': '重新載入草稿' },
        'ai.twilio.btn.refreshRecipients': { en: 'Refresh recipients', 'zh-CN': '刷新收件人', 'zh-Hant': '重新整理收件人' },
        'ai.twilio.recipient': { en: 'Recipient (from ticked lists)', 'zh-CN': '收件人（来自勾选列表）', 'zh-Hant': '收件人（來自勾選清單）' },
        'ai.twilio.recipientNone': { en: '— Manual phone —', 'zh-CN': '— 手动输入号码 —', 'zh-Hant': '— 手動輸入號碼 —' },
        'ai.twilio.to': { en: 'To phone', 'zh-CN': '收件手机号', 'zh-Hant': '收件手機號碼' },
        'ai.twilio.toPh': { en: '+85291234567', 'zh-CN': '+85291234567', 'zh-Hant': '+85291234567' },
        'ai.twilio.tpl': {
            en: 'Content template',
            'zh-CN': '内容模板',
            'zh-Hant': '內容範本'
        },
        'ai.twilio.tplHint': {
            en: 'SID {sid} · vars {vars}',
            'zh-CN': 'SID {sid} · 变量 {vars}',
            'zh-Hant': 'SID {sid} · 變數 {vars}'
        },
        'ai.twilio.tplHintEmpty': {
            en: 'No content templates saved yet. Add one below or open Twilio Console.',
            'zh-CN': '尚未保存内容模板。请在下方添加，或打开 Twilio 控制台。',
            'zh-Hant': '尚未儲存內容範本。請在下方新增，或開啟 Twilio 控制台。'
        },
        'ai.twilio.tplConsoleLink': {
            en: 'Open Twilio Content Template Builder →',
            'zh-CN': '打开 Twilio 内容模板生成器 →',
            'zh-Hant': '開啟 Twilio 內容範本產生器 →'
        },
        'ai.twilio.tplConsoleHint': {
            en: ' — copy Content SIDs (HX…) from approved templates into the list below.',
            'zh-CN': ' — 从已批准模板复制 Content SID（HX…）到下方列表。',
            'zh-Hant': ' — 從已批准範本複製 Content SID（HX…）到下方清單。'
        },
        'ai.twilio.tplManage': {
            en: 'Manage content templates (clinic-wide)',
            'zh-CN': '管理内容模板（全诊所共享）',
            'zh-Hant': '管理內容範本（全診所共用）'
        },
        'ai.twilio.tplClinicHint': {
            en: 'Templates are saved in Supabase for all staff (also editable under Appointment → Broadcast → Twilio Setup). Paste approved Content SIDs (HX…) from Twilio — no need to change Edge secrets.',
            'zh-CN': '模板保存在 Supabase，全员共用（也可在 预约 → 群发 → Twilio 设置 中编辑）。从 Twilio 粘贴已批准的 Content SID（HX…）即可，无需改 Edge 密钥。',
            'zh-Hant': '範本儲存在 Supabase，全員共用（亦可在 預約 → 群發 → Twilio 設定 中編輯）。從 Twilio 貼上已批准的 Content SID（HX…）即可，無需改 Edge 密鑰。'
        },
        'ai.twilio.tplDbMissing': {
            en: 'Cloud template table missing. Run twilio_content_templates.sql in Supabase SQL Editor.',
            'zh-CN': '缺少云端模板表。请在 Supabase SQL 编辑器执行 twilio_content_templates.sql。',
            'zh-Hant': '缺少雲端範本表。請在 Supabase SQL 編輯器執行 twilio_content_templates.sql。'
        },
        'ai.twilio.tplSaving': {
            en: 'Saving template to clinic list…',
            'zh-CN': '正在保存模板到诊所列表…',
            'zh-Hant': '正在儲存範本到診所清單…'
        },
        'ai.twilio.tplSaveFail': {
            en: 'Could not save template to Supabase.',
            'zh-CN': '无法将模板保存到 Supabase。',
            'zh-Hant': '無法將範本儲存到 Supabase。'
        },
        'ai.twilio.tplSavedClinic': {
            en: 'Template saved for all staff.',
            'zh-CN': '模板已保存（全员可见）。',
            'zh-Hant': '範本已儲存（全員可見）。'
        },
        'ai.twilio.tplAddedClinic': {
            en: 'Template added for all staff.',
            'zh-CN': '模板已添加（全员可见）。',
            'zh-Hant': '範本已新增（全員可見）。'
        },
        'ai.twilio.tplRemovedClinic': {
            en: 'Template removed from clinic list.',
            'zh-CN': '模板已从诊所列表移除。',
            'zh-Hant': '範本已從診所清單移除。'
        },
        'ai.twilio.tplReloaded': {
            en: 'Templates reloaded from cloud.',
            'zh-CN': '已从云端重新加载模板。',
            'zh-Hant': '已從雲端重新載入範本。'
        },
        'ai.twilio.btn.reloadTpl': {
            en: 'Reload from cloud',
            'zh-CN': '从云端刷新',
            'zh-Hant': '從雲端重新整理'
        },
        'ai.twilio.tplLabel': { en: 'Label', 'zh-CN': '标签', 'zh-Hant': '標籤' },
        'ai.twilio.tplLabelPh': { en: 'Clinic recall', 'zh-CN': '诊所复诊', 'zh-Hant': '診所覆診' },
        'ai.twilio.tplSid': { en: 'Content SID', 'zh-CN': 'Content SID', 'zh-Hant': 'Content SID' },
        'ai.twilio.tplSidPh': {
            en: 'HXf63c7a58271df43f5c63d97c6a514413',
            'zh-CN': 'HXf63c7a58271df43f5c63d97c6a514413',
            'zh-Hant': 'HXf63c7a58271df43f5c63d97c6a514413'
        },
        'ai.twilio.tplVars': { en: 'Variable keys', 'zh-CN': '变量键', 'zh-Hant': '變數鍵' },
        'ai.twilio.tplVarsPh': { en: '1,2,3,4,5', 'zh-CN': '1,2,3,4,5', 'zh-Hant': '1,2,3,4,5' },
        'ai.twilio.tplVarsHint': {
            en: 'Comma-separated Twilio keys from the approved template (e.g. 1,2,3,4,5). Map each key to a web placeholder below.',
            'zh-CN': '填写已批准模板中的 Twilio 变量键（如 1,2,3,4,5），并在下方映射到网页占位符。',
            'zh-Hant': '填寫已批准範本中的 Twilio 變數鍵（如 1,2,3,4,5），並在下方對應到網頁佔位符。'
        },
        'ai.twilio.varMapHint': {
            en: 'Match Twilio variables → web placeholders',
            'zh-CN': '匹配：Twilio 变量 → 网页占位符',
            'zh-Hant': '對應：Twilio 變數 → 網頁佔位符'
        },
        'ai.twilio.tplVarOverride': {
            en: 'optional override',
            'zh-CN': '可选覆盖',
            'zh-Hant': '可選覆蓋'
        },
        'ai.twilio.field.name': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'ai.twilio.field.full_name': { en: 'Full name', 'zh-CN': '全名', 'zh-Hant': '全名' },
        'ai.twilio.field.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'ai.twilio.field.date': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'ai.twilio.field.time': { en: 'Time', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'ai.twilio.field.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'ai.twilio.field.phone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'ai.twilio.field.patient_no': { en: 'Patient no.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'ai.twilio.field.body': { en: 'Message body', 'zh-CN': '短信正文', 'zh-Hant': '短訊正文' },
        'ai.twilio.varRole.name': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'ai.twilio.varRole.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'ai.twilio.varRole.date': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'ai.twilio.varRole.time': { en: 'Time', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'ai.twilio.varRole.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'ai.twilio.tplNotes': {
            en: 'Preview body (paste Twilio text)',
            'zh-CN': '预览正文（粘贴 Twilio 文本）',
            'zh-Hant': '預覽正文（貼上 Twilio 文字）'
        },
        'ai.twilio.tplNotesPh': {
            en: 'Hi {{1}}, this is {{2}}. Reminder: your appointment is on {{3}} at {{4}} with Dr {{5}}. Please reply to confirm. Thank you.',
            'zh-CN': 'Hi {{1}}, this is {{2}}. Reminder: your appointment is on {{3}} at {{4}} with Dr {{5}}. Please reply to confirm. Thank you.',
            'zh-Hant': 'Hi {{1}}, this is {{2}}. Reminder: your appointment is on {{3}} at {{4}} with Dr {{5}}. Please reply to confirm. Thank you.'
        },
        'ai.twilio.tplNotesHint': {
            en: 'Paste the approved Twilio template body here (with {{1}}, {{2}}…). Preview fills sample values from the map. Leave blank to auto-preview from the mapping.',
            'zh-CN': '在此粘贴已批准的 Twilio 模板正文（含 {{1}}、{{2}}…）。预览会按映射填入示例值；留空则按映射自动预览。',
            'zh-Hant': '在此貼上已批准的 Twilio 範本正文（含 {{1}}、{{2}}…）。預覽會按對應填入範例值；留空則按對應自動預覽。'
        },
        'ai.twilio.btn.saveTpl': { en: 'Save changes', 'zh-CN': '保存修改', 'zh-Hant': '儲存修改' },
        'ai.twilio.btn.addTpl': { en: 'Add as new', 'zh-CN': '添加为新模板', 'zh-Hant': '新增為新範本' },
        'ai.twilio.btn.removeTpl': { en: 'Remove selected', 'zh-CN': '删除所选', 'zh-Hant': '刪除所選' },
        'ai.twilio.tplVarN': {
            en: 'Template variable {n}',
            'zh-CN': '模板变量 {n}',
            'zh-Hant': '範本變數 {n}'
        },
        'ai.twilio.needTplSid': {
            en: 'Enter a valid Content SID (starts with HX, 34 characters).',
            'zh-CN': '请输入有效的 Content SID（以 HX 开头，共 34 位）。',
            'zh-Hant': '請輸入有效的 Content SID（以 HX 開頭，共 34 位）。'
        },
        'ai.twilio.needTplSelect': {
            en: 'Select a content template first.',
            'zh-CN': '请先选择内容模板。',
            'zh-Hant': '請先選擇內容範本。'
        },
        'ai.twilio.needTplVar': {
            en: 'Fill template variable {n} before sending.',
            'zh-CN': '发送前请填写模板变量 {n}。',
            'zh-Hant': '傳送前請填寫範本變數 {n}。'
        },
        'ai.twilio.tplDupSid': {
            en: 'That Content SID is already in your list. Select it or edit it instead.',
            'zh-CN': '该 Content SID 已在列表中。请选择或编辑它。',
            'zh-Hant': '該 Content SID 已在清單中。請選擇或編輯它。'
        },
        'ai.twilio.tplKeepOne': {
            en: 'Keep at least one content template in the list.',
            'zh-CN': '列表中至少保留一个内容模板。',
            'zh-Hant': '清單中至少保留一個內容範本。'
        },
        'ai.twilio.tplRemoveConfirm': {
            en: 'Remove template “{label}” from this clinic list? (Does not delete it in Twilio.)',
            'zh-CN': '从本诊所列表删除模板“{label}”？（不会在 Twilio 中删除。）',
            'zh-Hant': '從本診所清單刪除範本「{label}」？（不會在 Twilio 中刪除。）'
        },
        'ai.twilio.tplSaved': { en: 'Content template saved.', 'zh-CN': '内容模板已保存。', 'zh-Hant': '內容範本已儲存。' },
        'ai.twilio.tplAdded': { en: 'Content template added.', 'zh-CN': '内容模板已添加。', 'zh-Hant': '內容範本已新增。' },
        'ai.twilio.tplRemoved': { en: 'Content template removed.', 'zh-CN': '内容模板已删除。', 'zh-Hant': '內容範本已刪除。' },
        'ai.twilio.name': { en: 'Name (template {{1}})', 'zh-CN': '姓名（模板 {{1}}）', 'zh-Hant': '姓名（範本 {{1}}）' },
        'ai.twilio.namePh': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'ai.twilio.contentSidLabel': {
            en: 'Content SID: HXf63c7a58271df43f5c63d97c6a514413',
            'zh-CN': '内容模板 SID: HXf63c7a58271df43f5c63d97c6a514413',
            'zh-Hant': '內容範本 SID: HXf63c7a58271df43f5c63d97c6a514413'
        },
        'ai.twilio.body': { en: 'Message body', 'zh-CN': '短信正文', 'zh-Hant': '短訊正文' },
        'ai.twilio.bodyPh': {
            en: 'SMS text, or optional WhatsApp fallback…',
            'zh-CN': '短信正文，或 WhatsApp 可选备用内容…',
            'zh-Hant': '短訊正文，或 WhatsApp 可選備用內容…'
        },
        'ai.twilio.mode.wa': {
            en: 'WhatsApp: selected Content Template is sent using the placeholder map from Twilio Setup. Body is optional fallback only.',
            'zh-CN': 'WhatsApp：发送所选内容模板，并使用 Twilio 设置中的占位符映射。正文仅作可选备用。',
            'zh-Hant': 'WhatsApp：發送所選內容範本，並使用 Twilio 設定中的佔位符對應。正文僅作可選備用。'
        },
        'ai.twilio.mode.sms': {
            en: 'SMS: sends the message body from your selected Twilio number (or Edge default).',
            'zh-CN': '短信：用所选 Twilio 号码（或 Edge 默认）发送正文。',
            'zh-Hant': '短訊：用所選 Twilio 號碼（或 Edge 預設）發送正文。'
        },
        'ai.twilio.btn.send': { en: 'Send via Twilio', 'zh-CN': '通过 Twilio 发送', 'zh-Hant': '透過 Twilio 傳送' },
        'ai.twilio.needPhone': { en: 'Enter a destination phone number first.', 'zh-CN': '请先输入收件手机号。', 'zh-Hant': '請先輸入收件手機號碼。' },
        'ai.twilio.needBody': { en: 'Enter an SMS message body first.', 'zh-CN': '请先输入短信正文。', 'zh-Hant': '請先輸入短訊正文。' },
        'ai.twilio.needLogin': { en: 'Log in as a clinic user before sending.', 'zh-CN': '发送前请先以诊所用户登录。', 'zh-Hant': '傳送前請先以診所使用者登入。' },
        'ai.twilio.sending': { en: 'Sending…', 'zh-CN': '发送中…', 'zh-Hant': '傳送中…' },
        'ai.twilio.ok': { en: 'Sent', 'zh-CN': '已发送', 'zh-Hant': '已傳送' },
        'ai.twilio.fail': { en: 'Twilio send failed.', 'zh-CN': 'Twilio 发送失败。', 'zh-Hant': 'Twilio 傳送失敗。' },
        'ai.twilio.apiDown': {
            en: 'Cannot reach Edge Function twilio-whatsapp. Deploy it and set Twilio secrets (TWILIO_WHATSAPP_TEST.md). Edge must accept channel=sms|whatsapp and optional from=.',
            'zh-CN': '无法连接 Edge 函数 twilio-whatsapp。请部署并设置 Twilio 密钥（TWILIO_WHATSAPP_TEST.md）。Edge 需支持 channel=sms|whatsapp 及可选 from=。',
            'zh-Hant': '無法連接 Edge 函式 twilio-whatsapp。請部署並設定 Twilio 密鑰（TWILIO_WHATSAPP_TEST.md）。Edge 需支援 channel=sms|whatsapp 及可選 from=。'
        },
        'ai.twilioWaTest.title': { en: 'Twilio WhatsApp (live)', 'zh-CN': 'Twilio WhatsApp（线上）', 'zh-Hant': 'Twilio WhatsApp（線上）' },
        'ai.twilioWaTest.hint': {
            en: 'Sends via Edge twilio-whatsapp using Content Template HXf63c7a58271df43f5c63d97c6a514413 ({{1}} = name). Deploy the function and set Twilio secrets first (TWILIO_WHATSAPP_TEST.md). Use your own phone for testing.',
            'zh-CN': '通过 Edge 函数 twilio-whatsapp 发送，使用内容模板 HXf63c7a58271df43f5c63d97c6a514413（{{1}} = 姓名）。请先部署函数并设置 Twilio 密钥（TWILIO_WHATSAPP_TEST.md）。请用自己的手机测试。',
            'zh-Hant': '透過 Edge 函式 twilio-whatsapp 發送，使用內容範本 HXf63c7a58271df43f5c63d97c6a514413（{{1}} = 姓名）。請先部署函式並設定 Twilio 密鑰（TWILIO_WHATSAPP_TEST.md）。請用自己的手機測試。'
        },
        'ai.twilioWaTest.contentSidLabel': {
            en: 'Content SID: HXf63c7a58271df43f5c63d97c6a514413',
            'zh-CN': '内容模板 SID: HXf63c7a58271df43f5c63d97c6a514413',
            'zh-Hant': '內容範本 SID: HXf63c7a58271df43f5c63d97c6a514413'
        },
        'ai.twilioWaTest.phone': { en: 'Test phone', 'zh-CN': '测试手机号', 'zh-Hant': '測試手機號碼' },
        'ai.twilioWaTest.phonePh': { en: '+85291234567', 'zh-CN': '+85291234567', 'zh-Hant': '+85291234567' },
        'ai.twilioWaTest.name': { en: 'Name (template {{1}})', 'zh-CN': '姓名（模板 {{1}}）', 'zh-Hant': '姓名（範本 {{1}}）' },
        'ai.twilioWaTest.namePh': { en: 'Test Patient', 'zh-CN': '测试患者', 'zh-Hant': '測試病人' },
        'ai.twilioWaTest.btn': { en: 'Send Twilio WhatsApp', 'zh-CN': '发送 Twilio WhatsApp', 'zh-Hant': '傳送 Twilio WhatsApp' },
        'ai.twilioWaTest.needPhone': { en: 'Enter a test phone number first.', 'zh-CN': '请先输入测试手机号。', 'zh-Hant': '請先輸入測試手機號碼。' },
        'ai.twilioWaTest.needLogin': { en: 'Log in as a clinic user before sending WhatsApp.', 'zh-CN': '发送 WhatsApp 前请先以诊所用户登录。', 'zh-Hant': '傳送 WhatsApp 前請先以診所使用者登入。' },
        'ai.twilioWaTest.sending': { en: 'Sending…', 'zh-CN': '发送中…', 'zh-Hant': '傳送中…' },
        'ai.twilioWaTest.ok': { en: 'Sent', 'zh-CN': '已发送', 'zh-Hant': '已傳送' },
        'ai.twilioWaTest.fail': { en: 'Twilio WhatsApp send failed.', 'zh-CN': 'Twilio WhatsApp 发送失败。', 'zh-Hant': 'Twilio WhatsApp 傳送失敗。' },
        'ai.twilioWaTest.apiDown': {
            en: 'Cannot reach Edge Function twilio-whatsapp. Deploy it and set Twilio secrets (TWILIO_WHATSAPP_TEST.md).',
            'zh-CN': '无法连接 Edge 函数 twilio-whatsapp。请部署并设置 Twilio 密钥（TWILIO_WHATSAPP_TEST.md）。',
            'zh-Hant': '無法連接 Edge 函式 twilio-whatsapp。請部署並設定 Twilio 密鑰（TWILIO_WHATSAPP_TEST.md）。'
        },
        'ai.recall.filterHint': { en: 'Same slicing rules as birthdays; optionally require mobiles for SMS/WhatsApp.', 'zh-CN': '筛选规则与生日相同；可要求必须有手机以便短信/WhatsApp。', 'zh-Hant': '篩選規則與生日相同；可要求必須有手機以便短訊/WhatsApp。' },
        'ai.cb.requirePhone': { en: 'Only show records with plausible phone digits', 'zh-CN': '仅显示含合理电话号码的记录', 'zh-Hant': '僅顯示含合理電話號碼的紀錄' },
        'ai.guestFoldRecall': { en: 'Guest outreach (manual name)', 'zh-CN': '访客外展（手动姓名）', 'zh-Hant': '訪客外展（手動姓名）' },
        'ai.ph.firstName': { en: 'First name', 'zh-CN': '名', 'zh-Hant': '名字' },
        'ai.sub.recallCopy': { en: '2) Smart recall copy', 'zh-CN': '2) 智能复诊文案', 'zh-Hant': '2) 智能覆診文案' },
        'ai.label.recallFocus': { en: 'Recall focus', 'zh-CN': '复诊重点', 'zh-Hant': '覆診重點' },
        'ai.recall.checkup': { en: 'Routine check-up / hygiene', 'zh-CN': '常规检查 / 洁牙', 'zh-Hant': '常規檢查 / 潔牙' },
        'ai.recall.incomplete': { en: 'Incomplete treatment plan', 'zh-CN': '未完成治疗计划', 'zh-Hant': '未完成治療計劃' },
        'ai.recall.review': { en: 'Post-treatment review', 'zh-CN': '治疗后复查', 'zh-Hant': '治療後覆查' },
        'ai.recall.custom': { en: 'Custom (use briefing)', 'zh-CN': '自定义（使用说明）', 'zh-Hant': '自訂（使用說明）' },
        'ai.voice.gentle': { en: 'Gentle reminder', 'zh-CN': '温和提醒', 'zh-Hant': '溫和提醒' },
        'ai.voice.concise': { en: 'Concise', 'zh-CN': '简洁', 'zh-Hant': '簡潔' },
        'ai.ph.recallExtra': { en: 'e.g. "Offer Tue AM block", gentle Cantonese cues…', 'zh-CN': '例如：提供周二上午时段、温和粤语提示…', 'zh-Hant': '例如：提供週二上午時段、溫和粵語提示…' },
        'ai.btn.genRecall': { en: 'Generate recall drafts', 'zh-CN': '生成复诊草稿', 'zh-Hant': '產生覆診草稿' },
        'ai.label.preview': { en: 'Preview', 'zh-CN': '预览', 'zh-Hant': '預覽' },
        'ai.label.tickRecall': { en: 'Tick patients for recalls', 'zh-CN': '勾选需复诊提醒的患者', 'zh-Hant': '勾選需覆診提醒的病人' },
        'ai.settings.lead1': {
            en: 'Default: the app calls your Supabase project\'s Edge Function ai-patient-draft, which validates the logged-in clinic user server-side and calls OpenAI there (never from the browser). Set OPENAI_API_KEY only in Supabase secrets. If the function is missing or errors, Joyful Smile falls back to the optional HTTPS proxy below, then offline demo templates.',
            'zh-CN': '默认：应用调用您 Supabase 项目的 Edge 函数 ai-patient-draft，在服务端校验已登录诊所用户并在该处调用 OpenAI（绝不会在浏览器中）。OPENAI_API_KEY 仅设置在 Supabase 密钥中。若函数缺失或出错，乐意会回退到下方可选 HTTPS 代理，再回退到离线演示模板。',
            'zh-Hant': '預設：應用程式呼叫您 Supabase 專案的 Edge 函式 ai-patient-draft，在伺服器端校驗已登入診所使用者並於該處呼叫 OpenAI（絕不會在瀏覽器中）。OPENAI_API_KEY 僅設定在 Supabase 秘密中。若函式缺失或出錯，樂意會回退到下方可選 HTTPS 代理，再回退到離線示範範本。'
        },
        'ai.settings.deployTitle': { en: 'Deploy on your Supabase project', 'zh-CN': '在您的 Supabase 项目上部署', 'zh-Hant': '在您的 Supabase 專案上部署' },
        'ai.settings.advanced': {
            en: 'Advanced: custom HTTPS gateway (same JSON body + { "message": "…" } response). Include workflow: "memo" plus memoAction, memoBody for memo rewriting.',
            'zh-CN': '高级：自定义 HTTPS 网关（相同 JSON 正文 + { "message": "…" } 响应）。备忘改写需包含 workflow: "memo" 以及 memoAction、memoBody。',
            'zh-Hant': '進階：自訂 HTTPS 閘道（相同 JSON 正文 + { "message": "…" } 回應）。備忘改寫需包含 workflow: "memo" 以及 memoAction、memoBody。'
        },
        'ai.settingsAdvancedHtml': {
            en: 'Advanced: custom HTTPS gateway (same JSON body + <code>{ "message": "…" }</code> response). Include <code>workflow: "memo"</code> plus <code>memoAction</code>, <code>memoBody</code> for memo rewriting.',
            'zh-CN': '高级：自定义 HTTPS 网关（相同 JSON 正文 + <code>{ "message": "…" }</code> 响应）。备忘改写需包含 <code>workflow: "memo"</code> 以及 <code>memoAction</code>、<code>memoBody</code>。',
            'zh-Hant': '進階：自訂 HTTPS 閘道（相同 JSON 正文 + <code>{ "message": "…" }</code> 回應）。備忘改寫需包含 <code>workflow: "memo"</code> 以及 <code>memoAction</code>、<code>memoBody</code>。'
        },
        'ai.label.proxyUrl': { en: 'Proxy URL (POST JSON, HTTPS)', 'zh-CN': '代理 URL（POST JSON，HTTPS）', 'zh-Hant': '代理 URL（POST JSON，HTTPS）' },
        'ai.ph.proxyUrl': { en: 'https://your-clinic-api.example/generate-message', 'zh-CN': 'https://your-clinic-api.example/generate-message', 'zh-Hant': 'https://your-clinic-api.example/generate-message' },
        'ai.hint.proxyCaller': {
            en: 'Include caller fields (callerUserId, callerClinicId) matching the Edge payload if you migrate this route later.',
            'zh-CN': '若日后迁移此路由，请包含与 Edge 负载一致的 callerUserId、callerClinicId。',
            'zh-Hant': '若日後遷移此路由，請包含與 Edge 負載一致的 callerUserId、callerClinicId。'
        },
        'ai.hint.proxyCallerHtml': {
            en: 'Include caller fields (<code>callerUserId</code>, <code>callerClinicId</code>) matching the Edge payload if you migrate this route later.',
            'zh-CN': '若日后迁移此路由，请包含与 Edge 负载一致的 <code>callerUserId</code>、<code>callerClinicId</code>。',
            'zh-Hant': '若日後遷移此路由，請包含與 Edge 負載一致的 <code>callerUserId</code>、<code>callerClinicId</code>。'
        },
        'ai.label.proxyAuth': { en: 'Optional Authorization header value (Bearer …)', 'zh-CN': '可选 Authorization 头（Bearer …）', 'zh-Hant': '可選 Authorization 標頭（Bearer …）' },
        'ai.ph.proxyAuth': { en: 'stored only in this browser session', 'zh-CN': '仅保存在本会话浏览器中', 'zh-Hant': '僅儲存在本工作階段瀏覽器中' },
        'ai.btn.saveSettings': { en: 'Save settings', 'zh-CN': '保存设置', 'zh-Hant': '儲存設定' },
        'ai.btn.clear': { en: 'Clear', 'zh-CN': '清除', 'zh-Hant': '清除' },
        'ai.hint.noKeys': { en: 'Do not vendor API keys in front-end source — Edge secrets or your backend only.', 'zh-CN': '请勿在前端源码中嵌入 API 密钥 — 仅使用 Edge 密钥或您的后端。', 'zh-Hant': '請勿在前端原始碼中嵌入 API 金鑰 — 僅使用 Edge 秘密或您的後端。' },
        'ai.aria.birthPickList': { en: 'Birthday cohort checkboxes', 'zh-CN': '生日群组复选框', 'zh-Hant': '生日群組複選框' },
        'ai.aria.recallPickList': { en: 'Recall cohort checkboxes', 'zh-CN': '复诊群组复选框', 'zh-Hant': '覆診群組複選框' },

        // ═══ Reports (app-report.js) ═══
        'report.hintClinicPrefix': { en: 'Clinic:', 'zh-CN': '诊所：', 'zh-Hant': '診所：' },
        'report.noData': { en: 'No data.', 'zh-CN': '没有数据。', 'zh-Hant': '沒有資料。' },
        'report.loading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'report.unknown': { en: 'Unknown', 'zh-CN': '未知', 'zh-Hant': '不明' },
        'report.chart.jsMissing': { en: 'Chart.js not loaded.', 'zh-CN': 'Chart.js 未加载。', 'zh-Hant': 'Chart.js 尚未載入。' },
        'report.chart.noDataChart': { en: 'No data to chart.', 'zh-CN': '没有可制图的数据。', 'zh-Hant': '沒有可繪製圖表的資料。' },
        'report.chart.disabledDailySummary': { en: 'Charts are disabled for Clinic Summary.', 'zh-CN': '诊所摘要已禁用图表。', 'zh-Hant': '診所摘要已停用圖表。' },
        'report.chart.disabledPatientDir': { en: 'Charts are disabled for patient directories.', 'zh-CN': '患者目录已禁用图表。', 'zh-Hant': '病人名冊已停用圖表。' },
        'report.chart.disabledGenericTab': { en: 'Charts are disabled for this tab.', 'zh-CN': '此标签页已禁用图表。', 'zh-Hant': '此分頁已停用圖表。' },
        'report.chart.disabledDrDaily': { en: 'Charts are disabled for Drs Daily.', 'zh-CN': '医师每日已禁用图表。', 'zh-Hant': '醫師每日已停用圖表。' },
        'report.chart.disabledDrMonthly': { en: 'Charts are disabled for Drs Monthly.', 'zh-CN': '医师每月已禁用图表。', 'zh-Hant': '醫師每月已停用圖表。' },
        'report.chart.renderedFromTable': { en: 'Graph rendered from table.', 'zh-CN': '已从表格生成图表。', 'zh-Hant': '已從表格繪製圖表。' },
        'report.chart.fallbackTitle': { en: 'Report', 'zh-CN': '报表', 'zh-Hant': '報表' },
        'report.chart.noChartThisTab': { en: 'No chart for this tab.', 'zh-CN': '此标签页无图表。', 'zh-Hant': '此分頁沒有圖表。' },
        'report.error.loadingDataNote': { en: 'Error loading data.', 'zh-CN': '加载数据出错。', 'zh-Hant': '載入資料時發生錯誤。' },
        'report.col.error': { en: 'Error', 'zh-CN': '错误', 'zh-Hant': '錯誤' },
        'report.print.popupBlocked': { en: 'Please allow popups to print.', 'zh-CN': '请允许弹出窗口以便打印。', 'zh-Hant': '請允許彈出視窗以便列印。' },
        'report.print.popupBlockedView': { en: 'Please allow popups to view chart.', 'zh-CN': '请允许弹出窗口以便查看图表。', 'zh-Hant': '請允許彈出視窗以便檢視圖表。' },
        'report.print.chartFail': { en: 'Unable to print chart:', 'zh-CN': '无法打印图表：', 'zh-Hant': '無法列印圖表：' },
        'report.print.magnifyFail': { en: 'Unable to magnify chart:', 'zh-CN': '无法放大图表：', 'zh-Hant': '無法放大圖表：' },
        'report.alert.exportNoData': { en: 'No data to export.', 'zh-CN': '没有可导出的数据。', 'zh-Hant': '沒有資料可匯出。' },
        'report.alert.exportFailed': { en: 'Export failed: {MSG}', 'zh-CN': '导出失败：{MSG}', 'zh-Hant': '匯出失敗：{MSG}' },
        'report.alert.patientDirAdminOnly': { en: 'Patient directory report is admin-only.', 'zh-CN': '患者目录报表仅限管理员。', 'zh-Hant': '病人名冊報告僅限管理員。' },
        'report.patientDir.adminOnlyNote': { en: 'This report is admin-only.', 'zh-CN': '此报表仅限管理员。', 'zh-Hant': '此報告僅限管理員。' },
        'report.patientDir.filterLabel': { en: 'Filter', 'zh-CN': '筛选', 'zh-Hant': '篩選' },
        'report.patientDir.searchPh': { en: 'Search patient no, name, phone, clinic tag…', 'zh-CN': '搜索编号、姓名、电话、诊所标签…', 'zh-Hant': '搜尋編號、姓名、電話、診所標籤…' },
        'report.patientDir.sortBy': { en: 'Sort by', 'zh-CN': '排序字段', 'zh-Hant': '排序欄位' },
        'report.patientDir.sortDir': { en: 'Order', 'zh-CN': '顺序', 'zh-Hant': '順序' },
        'report.sort.asc': { en: 'Ascending', 'zh-CN': '升序', 'zh-Hant': '升序' },
        'report.sort.desc': { en: 'Descending', 'zh-CN': '降序', 'zh-Hant': '降序' },
        'report.title.dailySummary': { en: 'Clinic this month', 'zh-CN': '本月诊所', 'zh-Hant': '本月診所' },
        'report.hint.dailySummary': { en: 'Money received in this period, including installments on older bills.', 'zh-CN': '本期内收到的金额，包括较早账单的分期付款。', 'zh-Hant': '本期內收到的金額，包括較早帳單的分期付款。' },
        'report.title.patientDir': { en: 'Patient Directories', 'zh-CN': '患者目录', 'zh-Hant': '病人名冊' },
        'report.hint.patientDir': { en: 'The patient list for this clinic.', 'zh-CN': '本诊所的患者名单。', 'zh-Hant': '本診所的病人名單。' },
        'report.hint.patientDirAdmin': { en: 'Admin access required.', 'zh-CN': '需要管理员权限。', 'zh-Hant': '需要管理員權限。' },
        'report.title.dailyIncome': { en: 'Daily income', 'zh-CN': '每日收入', 'zh-Hant': '每日收入' },
        'report.hint.dailyIncome': { en: 'Money received on each day in the range, including installments on older bills.', 'zh-CN': '范围内每一天收到的金额，包括较早账单的分期付款。', 'zh-Hant': '範圍內每一天收到的金額，包括較早帳單的分期付款。' },
        'report.title.weeklyIncome': { en: 'Weekly income', 'zh-CN': '每周收入', 'zh-Hant': '每週收入' },
        'report.hint.weeklyIncome': { en: 'Money received in each Friday-to-Thursday week.', 'zh-CN': '每个周五至周四收到的金额。', 'zh-Hant': '每個週五至週四收到的金額。' },
        'report.title.monthlyIncome': { en: 'Monthly income', 'zh-CN': '每月收入', 'zh-Hant': '每月收入' },
        'report.hint.monthlyIncome': { en: 'Money received in each month, from the start month through the end month.', 'zh-CN': '由起始月至结束月，每个月收到的金额。', 'zh-Hant': '由起始月至結束月，每個月收到的金額。' },
        'report.mi.labelFromMonth': { en: 'From month', 'zh-CN': '起始月', 'zh-Hant': '起始月' },
        'report.mi.labelToMonth': { en: 'To month', 'zh-CN': '结束月', 'zh-Hant': '結束月' },
        'report.mi.rangeClamped': { en: 'Range limited to {max} months. Showing {from} to {to}.', 'zh-CN': '范围已限制为 {max} 个月。显示 {from} 至 {to}。', 'zh-Hant': '範圍已限制為 {max} 個月。顯示 {from} 至 {to}。' },
        'report.mi.labelYear': { en: 'Year', 'zh-CN': '年份', 'zh-Hant': '年份' },
        'report.col.paymentHkd': { en: 'Payment (HK$)', 'zh-CN': '付款（港币）', 'zh-Hant': '付款（港幣）' },
        'report.title.payStats': { en: 'Payment Method Statistics', 'zh-CN': '付款方式统计', 'zh-Hant': '付款方式統計' },
        'report.hint.payStats': { en: 'How the money received was paid: cash, card, and the other methods.', 'zh-CN': '已收金额的付款方式：现金、信用卡和其他方式。', 'zh-Hant': '已收金額的付款方式：現金、信用卡和其他方式。' },
        'report.title.txStats': { en: 'Treatment Items Statistics', 'zh-CN': '治疗项目统计', 'zh-Hant': '治療項目統計' },
        'report.hint.txStats': {
            en: 'Money received in this period, split across the treatments on those bills.',
            'zh-CN': '本期内收到的金额，按账单上的治疗项目分摊。',
            'zh-Hant': '本期內收到的金額，按帳單上的治療項目分攤。'
        },
        'report.col.englishName': { en: 'English name', 'zh-CN': '英文名', 'zh-Hant': '英文名' },
        'report.col.dateArranged': { en: 'Date arranged', 'zh-CN': '安排日期', 'zh-Hant': '安排日期' },
        'report.col.fee': { en: 'Fee', 'zh-CN': '收费', 'zh-Hant': '收費' },
        'report.col.discountPct': { en: 'Dis. %', 'zh-CN': '折扣%', 'zh-Hant': '折扣%' },
        'report.col.netFee': { en: 'Net Fee', 'zh-CN': '实收', 'zh-Hant': '實收' },
        'report.txStats.grandNet': { en: 'Items Net Total', 'zh-CN': '项目实收合计', 'zh-Hant': '項目實收合計' },
        'report.txStats.grandQty': { en: 'Total Quantity', 'zh-CN': '数量合计', 'zh-Hant': '數量合計' },
        'report.txStats.showSummary': { en: 'Show summary', 'zh-CN': '显示汇总', 'zh-Hant': '顯示匯總' },
        'report.title.drDaily': { en: 'Drs Daily', 'zh-CN': '医师每日', 'zh-Hant': '醫師每日' },
        'report.hint.drDaily': { en: 'Money received that day for the doctor you choose, including installments on older bills.', 'zh-CN': '所选医生当天收到的金额，包括较早账单的分期付款。', 'zh-Hant': '所選醫生當天收到的金額，包括較早帳單的分期付款。' },
        'report.title.drMonthly': { en: 'Drs Monthly', 'zh-CN': '医师每月', 'zh-Hant': '醫師每月' },
        'report.hint.drMonthly': { en: 'Money received in this month for the doctor you choose, including installments on older bills.', 'zh-CN': '所选医生本月收到的金额，包括较早账单的分期付款。', 'zh-Hant': '所選醫生本月收到的金額，包括較早帳單的分期付款。' },
        'report.title.default': { en: 'Reports', 'zh-CN': '报表', 'zh-Hant': '報表' },
        'report.hint.default': { en: 'Select a tab.', 'zh-CN': '请选择一个标签页。', 'zh-Hant': '請選擇分頁。' },
        'report.col.info': { en: 'Info', 'zh-CN': '信息', 'zh-Hant': '資訊' },
        'report.col.patientNo': { en: 'Patient No', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'report.col.name': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'report.col.chinese': { en: 'Chinese', 'zh-CN': '中文名', 'zh-Hant': '中文名' },
        'report.col.phone': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'report.col.clinicTag': { en: 'Clinic tag', 'zh-CN': '诊所标签', 'zh-Hant': '診所標籤' },
        'report.col.dob': { en: 'DOB', 'zh-CN': '出生日期', 'zh-Hant': '出生日期' },
        'report.col.hkid': { en: 'HKID', 'zh-CN': '香港身份证', 'zh-Hant': '香港身份證' },
        'report.col.email': { en: 'Email', 'zh-CN': '邮箱', 'zh-Hant': '電郵' },
        'report.col.sex': { en: 'Sex', 'zh-CN': '性别', 'zh-Hant': '性別' },
        'report.col.address': { en: 'Address', 'zh-CN': '地址', 'zh-Hant': '地址' },
        'report.col.alerts': { en: 'Alerts', 'zh-CN': '警示', 'zh-Hant': '警示' },
        'report.col.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'report.col.date': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'report.col.weekStart': { en: 'Week Start', 'zh-CN': '周起始', 'zh-Hant': '週起始' },
        'report.col.month': { en: 'Month', 'zh-CN': '月份', 'zh-Hant': '月份' },
        'report.col.totalHkd': { en: 'Total (HK$)', 'zh-CN': '合计（港币）', 'zh-Hant': '合計（港幣）' },
        'report.col.paidHkd': { en: 'Paid (HK$)', 'zh-CN': '已付（港币）', 'zh-Hant': '已付（港幣）' },
        'report.col.paymentMethod': { en: 'Payment Method', 'zh-CN': '付款方式', 'zh-Hant': '付款方式' },
        'report.col.item': { en: 'Item', 'zh-CN': '项目', 'zh-Hant': '項目' },
        'report.col.qty': { en: 'Qty', 'zh-CN': '数量', 'zh-Hant': '數量' },
        'report.col.amountHkd': { en: 'Amount (HK$)', 'zh-CN': '金额（港币）', 'zh-Hant': '金額（港幣）' },
        'report.col.billCount': { en: 'Bill Count', 'zh-CN': '账单数', 'zh-Hant': '帳單數' },
        'report.col.billed': { en: 'Billed', 'zh-CN': '应收', 'zh-Hant': '應收' },
        'report.col.paid': { en: 'Paid', 'zh-CN': '已付', 'zh-Hant': '已付' },
        'report.col.balance': { en: 'Balance', 'zh-CN': '结余', 'zh-Hant': '結餘' },
        'report.fallback.reportTable': { en: 'Report Table', 'zh-CN': '报表表格', 'zh-Hant': '報表表格' },
        'report.fallback.reportChart': { en: 'Report Chart', 'zh-CN': '报表图表', 'zh-Hant': '報表圖表' },
        'report.fallback.dailySummary': { en: 'Clinic Summary', 'zh-CN': '诊所摘要', 'zh-Hant': '診所摘要' },
        'report.print.emTable': { en: ' — Table', 'zh-CN': ' — 表格', 'zh-Hant': ' — 表格' },
        'report.print.emChart': { en: ' — Chart', 'zh-CN': ' — 图表', 'zh-Hant': ' — 圖表' },
        'report.print.winTable': { en: ' - Table', 'zh-CN': ' - 表格', 'zh-Hant': ' - 表格' },
        'report.print.winChart': { en: ' - Chart', 'zh-CN': ' - 图表', 'zh-Hant': ' - 圖表' },
        'report.print.genPrefix': { en: 'Generated:', 'zh-CN': '生成时间：', 'zh-Hant': '產生時間：' },
        'report.btn.close': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'report.alt.chart': { en: 'Chart', 'zh-CN': '图表', 'zh-Hant': '圖表' },
        'report.chartLine.dateRange': { en: 'Date: {FROM} → {TO}', 'zh-CN': '日期：{FROM} → {TO}', 'zh-Hant': '日期：{FROM} → {TO}' },
        'report.chartLine.clinic': { en: 'Clinic: {X}', 'zh-CN': '诊所：{X}', 'zh-Hant': '診所：{X}' },
        'report.chartLine.doctor': { en: 'Doctor: {X}', 'zh-CN': '医师：{X}', 'zh-Hant': '醫師：{X}' },
        'report.chartLine.generated': { en: 'Generated: {AT}', 'zh-CN': '生成：{AT}', 'zh-Hant': '產生：{AT}' },
        'report.ds.labelDate': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'report.ds.labelMonth': { en: 'Month', 'zh-CN': '月份', 'zh-Hant': '月份' },
        'report.ds.btnDaily': { en: 'Daily', 'zh-CN': '按日', 'zh-Hant': '按日' },
        'report.ds.btnMonthly': { en: 'Monthly', 'zh-CN': '按月', 'zh-Hant': '按月' },
        'report.ds.btnDetailTx': { en: 'Detail Transaction', 'zh-CN': '逐笔交易', 'zh-Hant': '逐筆交易' },
        'report.ds.on': { en: 'ON', 'zh-CN': '开', 'zh-Hant': '開' },
        'report.ds.off': { en: 'OFF', 'zh-CN': '关', 'zh-Hant': '關' },
        'report.ds.btnPrint': { en: '🖨️ Print', 'zh-CN': '🖨️ 打印', 'zh-Hant': '🖨️ 列印' },
        'report.ds.btnExportCsv': { en: '⬇ Output Excel', 'zh-CN': '⬇ 导出 Excel', 'zh-Hant': '⬇ 輸出 Excel' },
        'report.ds.allClinicsLayoutLabel': { en: 'All clinics view', 'zh-CN': '全诊所显示', 'zh-Hant': '全診所顯示' },
        'report.ds.layoutByDoctors': { en: 'By Doctors', 'zh-CN': '按医师', 'zh-Hant': '按醫師' },
        'report.ds.layoutAltogether': { en: 'Altogether', 'zh-CN': '合并列表', 'zh-Hant': '合併列表' },
        'report.ds.viewDaily': { en: 'Daily ({D})', 'zh-CN': '按日（{D}）', 'zh-Hant': '按日（{D}）' },
        'report.ds.viewMonthly': { en: 'Monthly ({M})', 'zh-CN': '按月（{M}）', 'zh-Hant': '按月（{M}）' },
        'report.dr.labelDoctor': { en: 'Doctor', 'zh-CN': '医师', 'zh-Hant': '醫師' },
        'report.dr.allDoctors': { en: 'ALL', 'zh-CN': '全部医师', 'zh-Hant': '全部醫師' },
        'report.dr.modeSimple': { en: 'Simple', 'zh-CN': '简易', 'zh-Hant': '簡易' },
        'report.dr.modeTreatmentStats': { en: 'Treatment Statistics', 'zh-CN': '治疗统计', 'zh-Hant': '治療統計' },
        'report.dr.noDoctorsOption': { en: '(No doctors)', 'zh-CN': '（无医师）', 'zh-Hant': '（無醫師）' },
        'report.dr.doctorFallback': { en: 'Doctor', 'zh-CN': '医师', 'zh-Hant': '醫師' },
        'report.dr.noDoctorMsg': { en: 'No doctor available. Please configure doctors in Config.', 'zh-CN': '没有可用医师。请在配置中添加医师。', 'zh-Hant': '沒有可用醫師。請在設定中配置醫師。' },
        'report.dr.noBilledDay': { en: 'No billed treatment items for selected doctor/day.', 'zh-CN': '所选医师/日期没有已开单的治疗项目。', 'zh-Hant': '所選醫師/日期沒有已開單的治療項目。' },
        'report.dr.noBilledMonth': { en: 'No billed records for selected doctor/month.', 'zh-CN': '所选医师/月份没有账单记录。', 'zh-Hant': '所選醫師/月份沒有帳單紀錄。' },
        'report.dr.noBilledTreatmentMonth': { en: 'No billed treatment items for selected doctor/month.', 'zh-CN': '所选医师/月份没有已开单的治疗项目。', 'zh-Hant': '所選醫師/月份沒有已開單的治療項目。' },
        'report.drStats.todayItemGrandTotal': { en: 'Today Item Grand Total', 'zh-CN': '本日项目总计', 'zh-Hant': '本日項目總計' },
        'report.drStats.todayTotalFreq': { en: 'Today Total Frequency', 'zh-CN': '本日总次数', 'zh-Hant': '本日總次數' },
        'report.drStats.thTreatmentItem': { en: 'Treatment Item', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'report.drStats.thFrequency': { en: 'Frequency', 'zh-CN': '次数', 'zh-Hant': '次數' },
        'report.drStats.thTotalAmount': { en: 'Total Amount', 'zh-CN': '合计金额', 'zh-Hant': '合計金額' },
        'report.drStats.monthItemGrand': { en: 'Month Items Grand Total', 'zh-CN': '本月项目总计', 'zh-Hant': '本月項目總計' },
        'report.drStats.monthTotalFreq': { en: 'Total Item Frequency', 'zh-CN': '项目总次数', 'zh-Hant': '項目總次數' },
        'report.drStats.thTotalIncome': { en: 'Total Income', 'zh-CN': '合计收入', 'zh-Hant': '合計收入' },
        'report.drStats.totalRow': { en: 'TOTAL', 'zh-CN': '合计', 'zh-Hant': '合計' },
        'report.drMonthly.kpiTotalBilled': { en: 'Total Billed', 'zh-CN': '应收合计', 'zh-Hant': '應收合計' },
        'report.drMonthly.kpiTotalPaid': { en: 'Total Paid', 'zh-CN': '已付合计', 'zh-Hant': '已付合計' },
        'report.drMonthly.kpiOutstanding': { en: 'Outstanding', 'zh-CN': '未结余额', 'zh-Hant': '未結餘額' },
        'report.drMonthly.reportTitle': { en: 'Clinic Income Report', 'zh-CN': '诊所收入报表', 'zh-Hant': '診所收入報表' },
        'report.drMonthly.labelClinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'report.drMonthly.col.date': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'report.drMonthly.col.txCount': { en: 'No. Transaction', 'zh-CN': '交易笔数', 'zh-Hant': '交易筆數' },
        'report.drMonthly.col.account': { en: 'Account', 'zh-CN': '账户', 'zh-Hant': '帳戶' },
        'report.drMonthly.col.amount': { en: 'Amount', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'report.drMonthly.col.total': { en: 'Total', 'zh-CN': '合计', 'zh-Hant': '合計' },
        'report.drMonthly.grandTotal': { en: 'Grand Total', 'zh-CN': '总计', 'zh-Hant': '總計' },
        'report.drMonthly.exportClinic': { en: 'Clinic: {C}', 'zh-CN': '诊所：{C}', 'zh-Hant': '診所：{C}' },
        'report.drMonthly.exportMonth': { en: 'Month: {M}', 'zh-CN': '月份：{M}', 'zh-Hant': '月份：{M}' },
        'report.drMonthly.exportDoctor': { en: 'Doctor: {D}', 'zh-CN': '医师：{D}', 'zh-Hant': '醫師：{D}' },
        'report.drDaily.reportTitle': { en: 'Doctor Income Report', 'zh-CN': '医师收入报表', 'zh-Hant': '醫師收入報表' },
        'report.drDaily.col.transactionCode': { en: 'Transaction Code', 'zh-CN': '交易编号', 'zh-Hant': '交易編號' },
        'report.drDaily.col.received': { en: 'Received', 'zh-CN': '实收', 'zh-Hant': '實收' },
        'report.drDaily.totalLabel': { en: 'Total', 'zh-CN': '合计', 'zh-Hant': '合計' },
        'report.drDaily.exportDate': { en: 'Date: {D}', 'zh-CN': '日期：{D}', 'zh-Hant': '日期：{D}' },
        'report.monthLong.jan': { en: 'January', 'zh-CN': '1月', 'zh-Hant': '1月' },
        'report.monthLong.feb': { en: 'February', 'zh-CN': '2月', 'zh-Hant': '2月' },
        'report.monthLong.mar': { en: 'March', 'zh-CN': '3月', 'zh-Hant': '3月' },
        'report.monthLong.apr': { en: 'April', 'zh-CN': '4月', 'zh-Hant': '4月' },
        'report.monthLong.may': { en: 'May', 'zh-CN': '5月', 'zh-Hant': '5月' },
        'report.monthLong.jun': { en: 'June', 'zh-CN': '6月', 'zh-Hant': '6月' },
        'report.monthLong.jul': { en: 'July', 'zh-CN': '7月', 'zh-Hant': '7月' },
        'report.monthLong.aug': { en: 'August', 'zh-CN': '8月', 'zh-Hant': '8月' },
        'report.monthLong.sep': { en: 'September', 'zh-CN': '9月', 'zh-Hant': '9月' },
        'report.monthLong.oct': { en: 'October', 'zh-CN': '10月', 'zh-Hant': '10月' },
        'report.monthLong.nov': { en: 'November', 'zh-CN': '11月', 'zh-Hant': '11月' },
        'report.monthLong.dec': { en: 'December', 'zh-CN': '12月', 'zh-Hant': '12月' },
        'report.ds.col.english': { en: 'English', 'zh-CN': '英文名', 'zh-Hant': '英文名' },
        'report.ds.col.payment': { en: 'Payment', 'zh-CN': '付款', 'zh-Hant': '付款' },
        'report.ds.col.amount': { en: 'Amount', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'report.ds.col.paid': { en: 'Paid', 'zh-CN': '已付', 'zh-Hant': '已付' },
        'report.ds.dailyGrandTotal': { en: 'Daily Grand Total', 'zh-CN': '本日总计', 'zh-Hant': '本日總計' },
        'report.ds.dailyBillTotal': { en: 'Bill Total', 'zh-CN': '账单合计', 'zh-Hant': '帳單合計' },
        'report.ds.dailyPaidTotal': { en: 'Paid Total', 'zh-CN': '已付合计', 'zh-Hant': '已付合計' },
        'report.ds.dailyOverviewTitle': { en: 'Daily Overview', 'zh-CN': '本日概览', 'zh-Hant': '本日概覽' },
        'report.ds.dailyDueAmount': { en: 'Due Amount', 'zh-CN': '尚欠金额', 'zh-Hant': '尚欠金額' },
        'report.ds.monthly.noMethodTotals': { en: 'No payment method totals for this month.', 'zh-CN': '本月没有付款方式汇总。', 'zh-Hant': '本月沒有付款方式匯總。' },
        'report.ds.monthly.noBillingTx': { en: 'No billing transactions found for this month.', 'zh-CN': '本月没有找到账单交易。', 'zh-Hant': '本月沒有找到帳單交易。' },
        'report.ds.monthly.overviewTitle': { en: 'Monthly Overview', 'zh-CN': '月度概览', 'zh-Hant': '月度概覽' },
        'report.ds.monthly.daysWithBills': { en: 'Days With Bills', 'zh-CN': '有账单日数', 'zh-Hant': '有帳單日數' },
        'report.ds.monthly.transactions': { en: 'Transactions', 'zh-CN': '交易笔数', 'zh-Hant': '交易筆數' },
        'report.ds.monthly.monthGrandTotal': { en: 'Month Grand Total', 'zh-CN': '本月总计', 'zh-Hant': '本月總計' },
        'report.ds.monthly.paymentTotalsTitle': { en: 'Payment Method Totals (Paid)', 'zh-CN': '付款方式合计（已付）', 'zh-Hant': '付款方式合計（已付）' },
        'report.ds.doctorTotalsTitle': { en: 'Doctor Payment Totals (Paid)', 'zh-CN': '医师收款合计（已付）', 'zh-Hant': '醫師收款合計（已付）' },
        'report.ds.unknownDoctor': { en: 'Unassigned doctor', 'zh-CN': '未指定医师', 'zh-Hant': '未指定醫師' },
        'report.ds.monthly.txCount': { en: 'Transactions: {N}', 'zh-CN': '交易：{N} 笔', 'zh-Hant': '交易：{N} 筆' },
        'report.ds.detail.noDetailedTx': { en: 'No detailed transactions found.', 'zh-CN': '没有找到逐笔交易。', 'zh-Hant': '沒有找到逐筆交易。' },
        'report.ds.detail.thBillDate': { en: 'Bill Date', 'zh-CN': '账单日期', 'zh-Hant': '帳單日期' },
        'report.ds.detail.thPatient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'report.ds.detail.thPaymentNotes': { en: 'Payment / Notes', 'zh-CN': '付款 / 备注', 'zh-Hant': '付款 / 備註' },
        'report.ds.detail.thTreatmentDetails': { en: 'Treatment Details', 'zh-CN': '治疗明细', 'zh-Hant': '治療明細' },
        'report.ds.detail.thBill': { en: 'Bill (reference)', 'zh-CN': '账单（参考）', 'zh-Hant': '帳單（參考）' },
        'report.ds.detail.thPaid': { en: 'Paid', 'zh-CN': '已付', 'zh-Hant': '已付' },
        'report.ds.detail.thRemaining': { en: 'Remaining', 'zh-CN': '尚欠', 'zh-Hant': '尚欠' },
        'report.ds.detail.kpiTotalBills': { en: 'Total Bills', 'zh-CN': '账单总数', 'zh-Hant': '帳單總數' },
        'report.ds.detail.kpiTreatmentEntries': { en: 'Treatment Entries', 'zh-CN': '治疗条目', 'zh-Hant': '治療條目' },
        'report.ds.detail.kpiBillTotal': { en: 'Bill Total', 'zh-CN': '账单合计', 'zh-Hant': '帳單合計' },
        'report.ds.detail.kpiRemainingBalance': { en: 'Remaining Balance', 'zh-CN': '尚欠余额', 'zh-Hant': '尚欠餘額' },
        'report.ds.detail.treatmentEntriesCount': { en: 'Treatment Entries: {N}', 'zh-CN': '治疗条目：{N}', 'zh-Hant': '治療條目：{N}' },
        'report.treat.emptyLineItems': { en: 'No treatment entries', 'zh-CN': '没有治疗条目', 'zh-Hant': '沒有治療條目' },
        'report.treat.defaultName': { en: 'Treatment', 'zh-CN': '治疗', 'zh-Hant': '治療' },
        'report.ds.detail.monthlyNoMethods': { en: 'No payment methods for this month.', 'zh-CN': '本月没有付款方式数据。', 'zh-Hant': '本月沒有付款方式資料。' },
        'report.ds.detail.monthlyNoDetailRows': { en: 'No detailed rows.', 'zh-CN': '没有逐笔明细行。', 'zh-Hant': '沒有逐筆明細列。' },
        'report.ds.detail.monthlyEmptySections': { en: 'No detailed monthly transactions found.', 'zh-CN': '没有找到月度逐笔交易。', 'zh-Hant': '沒有找到月度逐筆交易。' },
        'report.ds.detail.monthlyKpiDays': { en: 'Days', 'zh-CN': '天数', 'zh-Hant': '天數' },
        'report.ds.detail.monthlyKpiBills': { en: 'Bills', 'zh-CN': '账单', 'zh-Hant': '帳單' },
        'report.ds.detail.monthlyKpiTreatEntries': { en: 'Treatment Entries', 'zh-CN': '治疗条目', 'zh-Hant': '治療條目' },
        'report.ds.detail.monthlyKpiBillTotal': { en: 'Month Bill Total', 'zh-CN': '本月账单合计', 'zh-Hant': '本月帳單合計' },
        'report.ds.detail.monthlyKpiRemaining': { en: 'Remaining Balance', 'zh-CN': '尚欠余额', 'zh-Hant': '尚欠餘額' },
        'report.ds.detail.monthlyBillsCount': { en: 'Bills: {N}', 'zh-CN': '账单：{N} 笔', 'zh-Hant': '帳單：{N} 筆' },
        'report.csv.patientNo': { en: 'Patient No', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'report.csv.patientChinese': { en: 'Patient Chinese Name', 'zh-CN': '患者中文名', 'zh-Hant': '病人中文名' },
        'report.csv.patientEnglish': { en: 'Patient English Name', 'zh-CN': '患者英文名', 'zh-Hant': '病人英文名' },
        'report.csv.doctor': { en: 'Doctor', 'zh-CN': '医师', 'zh-Hant': '醫師' },
        'report.csv.paymentMethod': { en: 'Payment Method', 'zh-CN': '付款方式', 'zh-Hant': '付款方式' },
        'report.csv.amount': { en: 'Amount', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'report.csv.paid': { en: 'Paid (HK$)', 'zh-CN': '已付（港币）', 'zh-Hant': '已付（港幣）' },
        'report.csv.billAmount': { en: 'Bill amount (HK$)', 'zh-CN': '账单金额（港币）', 'zh-Hant': '帳單金額（港幣）' },
        'report.csv.balance': { en: 'Balance due (HK$)', 'zh-CN': '未付结余（港币）', 'zh-Hant': '未付結餘（港幣）' },
        'report.csv.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },

        // ═══ Report month picker ═══
        'report.month.optionLabel': { en: '{M} {Y}', 'zh-CN': '{Y}年{M}', 'zh-Hant': '{Y}年{M}' },
        'report.month.jan': { en: 'Jan', 'zh-CN': '1月', 'zh-Hant': '1月' },
        'report.month.feb': { en: 'Feb', 'zh-CN': '2月', 'zh-Hant': '2月' },
        'report.month.mar': { en: 'Mar', 'zh-CN': '3月', 'zh-Hant': '3月' },
        'report.month.apr': { en: 'Apr', 'zh-CN': '4月', 'zh-Hant': '4月' },
        'report.month.may': { en: 'May', 'zh-CN': '5月', 'zh-Hant': '5月' },
        'report.month.jun': { en: 'Jun', 'zh-CN': '6月', 'zh-Hant': '6月' },
        'report.month.jul': { en: 'Jul', 'zh-CN': '7月', 'zh-Hant': '7月' },
        'report.month.aug': { en: 'Aug', 'zh-CN': '8月', 'zh-Hant': '8月' },
        'report.month.sep': { en: 'Sep', 'zh-CN': '9月', 'zh-Hant': '9月' },
        'report.month.oct': { en: 'Oct', 'zh-CN': '10月', 'zh-Hant': '10月' },
        'report.month.nov': { en: 'Nov', 'zh-CN': '11月', 'zh-Hant': '11月' },
        'report.month.dec': { en: 'Dec', 'zh-CN': '12月', 'zh-Hant': '12月' },

        // ═══ Billing panel & modals (app-appt.js + index.html) ═══
        'bill.panelTitle': { en: '🧾 Patient Bill', 'zh-CN': '🧾 患者账单', 'zh-Hant': '🧾 病人帳單' },
        'bill.tabStep1': { en: '📋 Step 1 · Bill Items', 'zh-CN': '📋 步骤 1 · 账单项目', 'zh-Hant': '📋 步驟 1 · 帳單項目' },
        'bill.tabStep2': { en: '💳 Step 2 · Payment', 'zh-CN': '💳 步骤 2 · 付款', 'zh-Hant': '💳 步驟 2 · 付款' },
        'bill.sectionNewBill': { en: 'New bill', 'zh-CN': '新建账单', 'zh-Hant': '新建帳單' },
        'bill.btnCreateBill': { en: '✓ Create bill', 'zh-CN': '✓ 创建账单', 'zh-Hant': '✓ 建立帳單' },
        'bill.alert.createListFirst': { en: 'Create a bill list first (+ New List).', 'zh-CN': '请先创建账单清单（+ 新建清单）。', 'zh-Hant': '請先建立帳單清單（+ 新增清單）。' },
        'bill.alert.addItemsFirst': { en: 'Add at least one bill item with an amount before creating the bill.', 'zh-CN': '创建账单前请至少添加一项有金额的账单项目。', 'zh-Hant': '建立帳單前請至少新增一項有金額的帳單項目。' },
        'bill.alert.lockedBillNoEdit': { en: 'This bill is locked because a payment has already been recorded.\nTo add more instalments, use "Add Payment" in Bill History.\nTo modify bill items, void all payments first.', 'zh-CN': '此账单已锁定，因为已记录付款。\n如需追加分期付款，请在账单历史中使用"添加付款"。\n如需修改账单项目，请先撤销所有付款。', 'zh-Hant': '此帳單已鎖定，因為已記錄付款。\n如需追加分期付款，請在帳單紀錄中使用「新增付款」。\n如需修改帳單項目，請先撤銷所有付款。' },
        'bill.status.locked': { en: '🔒 Locked — payment recorded', 'zh-CN': '🔒 已锁定 — 已记录付款', 'zh-Hant': '🔒 已鎖定 — 已記錄付款' },
        'bill.locked.bannerTitle': { en: '🔒 Bill Locked — Items Cannot Be Modified', 'zh-CN': '🔒 账单已锁定 — 项目不可修改', 'zh-Hant': '🔒 帳單已鎖定 — 項目不可修改' },
        'bill.locked.bannerMsg': { en: 'Payment of HK$ {AMT} recorded. Add more instalments via "Add Payment" in Bill History below. To edit items, void all payments first.', 'zh-CN': '已记录付款 HK$ {AMT}。如需追加分期，请在下方账单历史中点击"添加付款"。如需编辑项目，请先撤销所有付款。', 'zh-Hant': '已記錄付款 HK$ {AMT}。如需追加分期，請在下方帳單紀錄中點擊「新增付款」。如需編輯項目，請先撤銷所有付款。' },
        'bill.status.creatingBill': { en: 'Creating bill…', 'zh-CN': '正在创建账单…', 'zh-Hant': '正在建立帳單…' },
        'bill.btnNewList': { en: '+ New List', 'zh-CN': '+ 新建清单', 'zh-Hant': '+ 新增清單' },
        'bill.btnRemoveListTitle': { en: 'Remove this list', 'zh-CN': '删除此清单', 'zh-Hant': '移除此清單' },
        'bill.btnRemoveRowTitle': { en: 'Remove this item', 'zh-CN': '删除此项目', 'zh-Hant': '移除此項目' },
        'bill.navPrevTitle': { en: 'Previous list', 'zh-CN': '上一个清单', 'zh-Hant': '上一個清單' },
        'bill.navNextTitle': { en: 'Next list', 'zh-CN': '下一个清单', 'zh-Hant': '下一個清單' },
        'bill.pending.counterFmt': { en: '{CUR} / {TOTAL}', 'zh-CN': '{CUR} / {TOTAL}', 'zh-Hant': '{CUR} / {TOTAL}' },
        'bill.emptyNoLists': { en: 'No bill item lists for today.', 'zh-CN': '今天还没有账单项目清单。', 'zh-Hant': '今天還沒有帳單項目清單。' },
        'bill.btnCreateFirstList': { en: '+ Create First List', 'zh-CN': '+ 创建第一个清单', 'zh-Hant': '+ 建立第一個清單' },
        'bill.labelListLabel': { en: 'List Label', 'zh-CN': '清单名称', 'zh-Hant': '清單名稱' },
        'bill.phListLabel': { en: 'e.g. Main Treatment, Insurance Claim…', 'zh-CN': '例如：主要治疗、保险索赔…', 'zh-Hant': '例如：主要治療、保險索償…' },
        'bill.labelItems': { en: 'Items', 'zh-CN': '项目', 'zh-Hant': '項目' },
        'bill.btnAddItem': { en: '+ Add Item', 'zh-CN': '+ 添加项目', 'zh-Hant': '+ 新增項目' },
        'bill.th.description': { en: 'Description', 'zh-CN': '描述', 'zh-Hant': '描述' },
        'bill.th.toothNo': { en: 'Tooth No.', 'zh-CN': '牙位', 'zh-Hant': '牙位' },
        'bill.ph.toothNo': { en: '-', 'zh-CN': '-', 'zh-Hant': '-' },
        'bill.toothNoTitle': {
            en: 'Optional tooth number for insurance (shown after item name in parentheses)',
            'zh-CN': '可选牙位（用于保险，显示在项目名称后的括号内）',
            'zh-Hant': '可選牙位（用於保險，顯示在項目名稱後的括號內）'
        },
        'bill.th.qty': { en: 'Qty', 'zh-CN': '数量', 'zh-Hant': '數量' },
        'bill.th.unitPrice': { en: 'Unit Price (HK$)', 'zh-CN': '单价（港币）', 'zh-Hant': '單價（港幣）' },
        'bill.th.discPct': { en: 'Disc %', 'zh-CN': '折扣 %', 'zh-Hant': '折扣 %' },
        'bill.discPctInputTitle': { en: 'Discount percentage (updates amount)', 'zh-CN': '折扣百分比（会更新金额）', 'zh-Hant': '折扣百分比（會更新金額）' },
        'bill.amountInputTitle': { en: 'Line amount after discount (updates Disc %)', 'zh-CN': '折后金额（会反算折扣 %）', 'zh-Hant': '折後金額（會反算折扣 %）' },
        'bill.th.amount': { en: 'Amount', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'bill.labelSubtotal': { en: 'Subtotal', 'zh-CN': '小计', 'zh-Hant': '小計' },
        'bill.subtotalLabel': { en: 'Subtotal:', 'zh-CN': '小计：', 'zh-Hant': '小計：' },
        'bill.btnSaveList': { en: '💾 Save List', 'zh-CN': '💾 保存清单', 'zh-Hant': '💾 儲存清單' },
        'bill.step2.selectListTitle': { en: 'Select Bill Item List to Pay', 'zh-CN': '选择要付款的账单项目清单', 'zh-Hant': '選擇要付款的帳單項目清單' },
        'bill.step2.syncHint': { en: 'List auto-sync is active. Payment fields stay unchanged during refresh.', 'zh-CN': '清单会自动同步；刷新时付款栏位保持不变。', 'zh-Hant': '清單會自動同步；重新整理時付款欄位保持不變。' },
        'bill.step2.noListsMsg': { en: 'No saved lists for today — go to Step 1 to create one.', 'zh-CN': '今天没有已保存清单 — 请前往步骤 1 创建。', 'zh-Hant': '今天沒有已儲存清單 — 請前往步驟 1 建立。' },
        'bill.step2.previewTitle': { en: 'Items Preview', 'zh-CN': '项目预览', 'zh-Hant': '項目預覽' },
        'bill.th.unitShort': { en: 'Unit (HK$)', 'zh-CN': '单价（港币）', 'zh-Hant': '單價（港幣）' },
        'bill.th.amtShort': { en: 'Amt (HK$)', 'zh-CN': '金额（港币）', 'zh-Hant': '金額（港幣）' },
        'bill.labelBillDate': { en: 'Bill Date', 'zh-CN': '账单日期', 'zh-Hant': '帳單日期' },
        'bill.labelPaymentMethod': { en: 'Payment Method', 'zh-CN': '付款方式', 'zh-Hant': '付款方式' },
        'bill.labelDoctor': { en: 'Doctor', 'zh-CN': '医师', 'zh-Hant': '醫師' },
        'bill.labelDiscount': { en: 'Discount', 'zh-CN': '折扣', 'zh-Hant': '折扣' },
        'bill.labelTotal': { en: 'Total', 'zh-CN': '合计', 'zh-Hant': '合計' },
        'bill.labelAmountPaid': { en: 'Amount Paid', 'zh-CN': '已付金额', 'zh-Hant': '已付金額' },
        'bill.btnPayAll': { en: 'Pay All', 'zh-CN': '付全数', 'zh-Hant': '付全數' },
        'bill.labelBalanceDue': { en: 'Balance Due', 'zh-CN': '尚欠余额', 'zh-Hant': '尚欠餘額' },
        'bill.labelNotes': { en: 'Notes', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'bill.phNotes': { en: 'Payment notes, remarks…', 'zh-CN': '付款备注、说明…', 'zh-Hant': '付款備註、說明…' },
        'bill.btnSaveBill': { en: '💾 Save Bill', 'zh-CN': '💾 保存账单', 'zh-Hant': '💾 儲存帳單' },
        'bill.btnSavePrint': { en: '🖨️ Save & Print Receipt', 'zh-CN': '🖨️ 保存并打印收据', 'zh-Hant': '🖨️ 儲存並列印收據' },
        'bill.historyTitle': { en: '📋 Bill History', 'zh-CN': '📋 账单历史', 'zh-Hant': '📋 帳單紀錄' },
        'bill.btnRefresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'bill.refresh.never': { en: '🕒 Not refreshed yet', 'zh-CN': '🕒 尚未刷新', 'zh-Hant': '🕒 尚未重新整理' },
        'bill.refresh.loading': { en: '🕒 Refreshing…', 'zh-CN': '🕒 刷新中…', 'zh-Hant': '🕒 重新整理中…' },
        'bill.refresh.updatedAt': { en: '🕒 Updated {T}', 'zh-CN': '🕒 已于 {T} 刷新', 'zh-Hant': '🕒 已於 {T} 重新整理' },
        'bill.historyEmpty': { en: 'No bills yet.', 'zh-CN': '还没有账单。', 'zh-Hant': '還沒有帳單。' },
        'bill.historyLoading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'bill.history.filterAll': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'bill.history.filterToday': { en: 'Today', 'zh-CN': '今天', 'zh-Hant': '今天' },
        'bill.history.filterByDate': { en: 'By date', 'zh-CN': '按日期', 'zh-Hant': '按日期' },
        'bill.history.filterFrom': { en: 'From', 'zh-CN': '由', 'zh-Hant': '由' },
        'bill.history.filterTo': { en: 'To', 'zh-CN': '至', 'zh-Hant': '至' },
        'bill.history.emptyFilter': {
            en: 'No bills match this date filter.',
            'zh-CN': '没有符合此日期筛选的账单。',
            'zh-Hant': '沒有符合此日期篩選的帳單。'
        },
        'bill.history.btnPrint': { en: '🖨️ Print', 'zh-CN': '🖨️ 打印', 'zh-Hant': '🖨️ 列印' },
        'bill.history.printTitle': { en: 'Bill History', 'zh-CN': '账单历史', 'zh-Hant': '帳單紀錄' },
        'bill.history.printEmpty': {
            en: 'No bills in the current filter to print.',
            'zh-CN': '当前筛选条件下没有可打印的账单。',
            'zh-Hant': '目前篩選條件下沒有可列印的帳單。'
        },
        'bill.history.printScope': { en: 'Scope: {SCOPE}', 'zh-CN': '范围：{SCOPE}', 'zh-Hant': '範圍：{SCOPE}' },
        'bill.history.printScopeDated': { en: '{FROM} — {TO}', 'zh-CN': '{FROM} — {TO}', 'zh-Hant': '{FROM} — {TO}' },
        'bill.history.printCount': { en: '{N} bill(s)', 'zh-CN': '{N} 张账单', 'zh-Hant': '{N} 張帳單' },
        'bill.history.printPrintedOn': { en: 'Printed: {WHEN}', 'zh-CN': '打印时间：{WHEN}', 'zh-Hant': '列印時間：{WHEN}' },
        'bill.history.printThDate': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'bill.history.printThRef': { en: 'Ref', 'zh-CN': '参考', 'zh-Hant': '參考' },
        'bill.history.printThType': { en: 'Type', 'zh-CN': '类型', 'zh-Hant': '類型' },
        'bill.history.printThDoctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'bill.history.printThTotal': { en: 'Total (HK$)', 'zh-CN': '合计（港币）', 'zh-Hant': '合計（港幣）' },
        'bill.history.printThPaid': { en: 'Paid (HK$)', 'zh-CN': '已付（港币）', 'zh-Hant': '已付（港幣）' },
        'bill.history.printThBalance': { en: 'Balance (HK$)', 'zh-CN': '结余（港币）', 'zh-Hant': '結餘（港幣）' },
        'bill.history.printThStatus': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'bill.history.printTotals': { en: 'Totals (active bills)', 'zh-CN': '合计（有效账单）', 'zh-Hant': '合計（有效帳單）' },
        'bill.history.printOptionsTitle': { en: 'Bill History Print', 'zh-CN': '账单历史打印', 'zh-Hant': '帳單紀錄列印' },
        'bill.history.printOptionsHint': {
            en: 'Adjust font size and style, choose which bills to include, then preview before printing.',
            'zh-CN': '调整字体大小和样式，选择要打印的账单，预览后再打印。',
            'zh-Hant': '調整字體大小及樣式，選擇要列印的帳單，預覽後再列印。'
        },
        'bill.history.printOptionsOk': { en: 'Print', 'zh-CN': '打印', 'zh-Hant': '列印' },
        'bill.history.printTypography': { en: 'Typography', 'zh-CN': '字体', 'zh-Hant': '字體' },
        'bill.history.printFontFamily': { en: 'Font', 'zh-CN': '字体', 'zh-Hant': '字體' },
        'bill.history.printFontSystem': { en: 'System (Segoe UI)', 'zh-CN': '系统（Segoe UI）', 'zh-Hant': '系統（Segoe UI）' },
        'bill.history.printFontArial': { en: 'Arial', 'zh-CN': 'Arial', 'zh-Hant': 'Arial' },
        'bill.history.printFontTimes': { en: 'Times New Roman', 'zh-CN': 'Times New Roman', 'zh-Hant': 'Times New Roman' },
        'bill.history.printFontMing': { en: 'Ming / PMingLiU (Chinese)', 'zh-CN': '明体 / 新细明体', 'zh-Hant': '明體 / 新細明體' },
        'bill.history.printFontYahei': { en: 'Microsoft YaHei', 'zh-CN': '微软雅黑', 'zh-Hant': '微軟雅黑' },
        'bill.history.printTitleSize': { en: 'Title size', 'zh-CN': '标题字号', 'zh-Hant': '標題字號' },
        'bill.history.printBodySize': { en: 'Table text size', 'zh-CN': '表格字号', 'zh-Hant': '表格字號' },
        'bill.history.printThSize': { en: 'Header row size', 'zh-CN': '表头字号', 'zh-Hant': '表頭字號' },
        'bill.history.printScale': { en: 'Print scale', 'zh-CN': '打印缩放', 'zh-Hant': '列印縮放' },
        'bill.history.printBold': { en: 'Bold text', 'zh-CN': '粗体', 'zh-Hant': '粗體' },
        'bill.history.printSelectBills': { en: 'Bills to print', 'zh-CN': '选择账单', 'zh-Hant': '選擇帳單' },
        'bill.history.printSelectAll': { en: 'Select all', 'zh-CN': '全选', 'zh-Hant': '全選' },
        'bill.history.printSelectNone': { en: 'Select none', 'zh-CN': '全不选', 'zh-Hant': '全不選' },
        'bill.history.printPreview': { en: 'Preview', 'zh-CN': '预览', 'zh-Hant': '預覽' },
        'bill.history.printNoneSelected': {
            en: 'Select at least one bill to print.',
            'zh-CN': '请至少选择一张账单。',
            'zh-Hant': '請至少選擇一張帳單。'
        },
        'bill.list.defaultLabel': { en: 'List {N}', 'zh-CN': '清单 {N}', 'zh-Hant': '清單 {N}' },
        'bill.list.thisList': { en: 'this list', 'zh-CN': '此清单', 'zh-Hant': '此清單' },
        'bill.status.saved': { en: '✅ Saved', 'zh-CN': '✅ 已保存', 'zh-Hant': '✅ 已儲存' },
        'bill.status.notSaved': { en: '⚠️ Not saved yet', 'zh-CN': '⚠️ 尚未保存', 'zh-Hant': '⚠️ 尚未儲存' },
        'bill.status.saving': { en: 'Saving…', 'zh-CN': '保存中…', 'zh-Hant': '儲存中…' },
        'bill.status.savedAt': { en: '✅ Saved at {T}', 'zh-CN': '✅ 已于 {T} 保存', 'zh-Hant': '✅ 已於 {T} 儲存' },
        'bill.status.savedBillAt': { en: '✅ Bill saved (pending payment) at {T}', 'zh-CN': '✅ 账单已保存（待付款）于 {T}', 'zh-Hant': '✅ 帳單已儲存（待付款）於 {T}' },
        'bill.status.billPendingPayment': { en: '✅ Bill saved — pending payment', 'zh-CN': '✅ 账单已保存 — 待付款', 'zh-Hant': '✅ 帳單已儲存 — 待付款' },
        'bill.status.billSaveFailed': { en: '❌ Bill save failed: {MSG}', 'zh-CN': '❌ 账单保存失败：{MSG}', 'zh-Hant': '❌ 帳單儲存失敗：{MSG}' },
        'bill.status.saveFailed': { en: '❌ Save failed: {MSG}', 'zh-CN': '❌ 保存失败：{MSG}', 'zh-Hant': '❌ 儲存失敗：{MSG}' },
        'bill.removeListConfirm': { en: 'Remove "{LABEL}"? This cannot be undone.', 'zh-CN': '移除「{LABEL}」？此操作无法撤销。', 'zh-Hant': '移除「{LABEL}」？此操作無法復原。' },
        'bill.step2.cardItems': { en: '{N} item(s)', 'zh-CN': '{N} 项', 'zh-Hant': '{N} 項' },
        'bill.step2.cardListFallback': { en: 'List', 'zh-CN': '清单', 'zh-Hant': '清單' },
        'bill.doctorFallback': { en: 'Doctor', 'zh-CN': '医师', 'zh-Hant': '醫師' },
        'bill.noDoctorsOption': { en: '(No doctors)', 'zh-CN': '（无医师）', 'zh-Hant': '（無醫師）' },
        'bill.selectDoctor': { en: '-- Select Doctor --', 'zh-CN': '-- 选择医师 --', 'zh-Hant': '-- 選擇醫師 --' },
        'bill.hintListDoctor': {
            en: 'Required before Save List — this doctor appears on reports and receipts.',
            'zh-CN': '保存清单前必选 — 此医师将显示于报表及收据。',
            'zh-Hant': '儲存清單前必選 — 此醫師將顯示於報表及收據。'
        },
        'bill.hintStep2DoctorFromList': {
            en: 'Set in Step 1 when creating the list. To change, return to Step 1.',
            'zh-CN': '于步骤 1 建立清单时设定。如需更改请返回步骤 1。',
            'zh-Hant': '於步驟 1 建立清單時設定。如需更改請返回步驟 1。'
        },
        'bill.alert.selectDoctorForList': {
            en: 'Please select a doctor for this bill list before saving.',
            'zh-CN': '保存清单前请选择医师。',
            'zh-Hant': '儲存清單前請選擇醫師。'
        },
        'bill.loadingDoctors': { en: 'Loading doctors...', 'zh-CN': '加载医师中…', 'zh-Hant': '載入醫師中…' },
        'bill.supabaseNotReady': { en: '(Supabase not ready)', 'zh-CN': '（Supabase 未就绪）', 'zh-Hant': '（Supabase 未就緒）' },
        'bill.loadingTypes': { en: 'Loading...', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'bill.pay.cash': { en: 'Cash', 'zh-CN': '现金', 'zh-Hant': '現金' },
        'bill.pay.visa': { en: 'Visa', 'zh-CN': 'Visa', 'zh-Hant': 'Visa' },
        'bill.pay.mastercard': { en: 'Mastercard', 'zh-CN': 'Mastercard', 'zh-Hant': 'Mastercard' },
        'bill.pay.eps': { en: 'EPS', 'zh-CN': '易办事', 'zh-Hant': '易辦事' },
        'bill.pay.hkbc': { en: 'HKBC', 'zh-CN': '香港银行', 'zh-Hant': '香港銀行' },
        'bill.pay.cheque': { en: 'Cheque', 'zh-CN': '支票', 'zh-Hant': '支票' },
        'bill.pay.bankTransfer': { en: 'Bank Transfer', 'zh-CN': '银行转账', 'zh-Hant': '銀行轉帳' },
        'bill.pay.insurance': { en: 'Insurance', 'zh-CN': '保险', 'zh-Hant': '保險' },
        'bill.pay.waived': { en: 'Waived', 'zh-CN': '豁免', 'zh-Hant': '豁免' },
        'bill.pay.other': { en: 'Other', 'zh-CN': '其他', 'zh-Hant': '其他' },
        'bill.pay.pending': { en: 'Pending', 'zh-CN': '待付款', 'zh-Hant': '待付款' },
        'bill.pay.na': { en: 'N/A', 'zh-CN': '不适用', 'zh-Hant': '不適用' },
        'bill.payGroup.cash': { en: 'Cash', 'zh-CN': '现金', 'zh-Hant': '現金' },
        'bill.payGroup.card': { en: 'Card', 'zh-CN': '信用卡', 'zh-Hant': '信用卡' },
        'bill.payGroup.bank': { en: 'Bank', 'zh-CN': '银行', 'zh-Hant': '銀行' },
        'bill.payGroup.ewallet': { en: 'E-Wallet', 'zh-CN': '电子钱包', 'zh-Hant': '電子錢包' },
        'bill.payGroup.other': { en: 'Other', 'zh-CN': '其他', 'zh-Hant': '其他' },
        'bill.treatSelectCustom': { en: '-- Select or type custom --', 'zh-CN': '-- 选择或输入自定义 --', 'zh-Hant': '-- 選擇或輸入自訂 --' },
        'bill.phCustomDesc': { en: 'Or type custom description', 'zh-CN': '或输入自定义描述', 'zh-Hant': '或輸入自訂描述' },
        'bill.phDescription': { en: 'Description', 'zh-CN': '描述', 'zh-Hant': '描述' },
        'bill.othersRemarkPh': { en: 'Specify other item (shown as OTHERS - 其他 (…))', 'zh-CN': '请注明其他项目（显示为 OTHERS - 其他（…））', 'zh-Hant': '請註明其他項目（顯示為 OTHERS - 其他（…））' },
        'bill.alert.selectListFirst': { en: 'Add bill items and create a bill first.', 'zh-CN': '请先添加账单项目并创建账单。', 'zh-Hant': '請先新增帳單項目並建立帳單。' },
        'bill.alert.enterPaymentAmount': { en: 'Use Pay in Bill History to record payment.', 'zh-CN': '请在账单历史中使用“付款”记录付款。', 'zh-Hant': '請在帳單紀錄中使用「付款」記錄付款。' },
        'bill.alert.pendingAlreadySaved': { en: 'This bill is already saved as pending. Use Pay in Bill History when the patient pays.', 'zh-CN': '此账单已保存为待付款。患者付款请在账单历史中使用“付款”。', 'zh-Hant': '此帳單已儲存為待付款。患者付款請在帳單紀錄中使用「付款」。' },
        'bill.alert.selectPaymentMethod': { en: 'Please select a payment method.', 'zh-CN': '请选择付款方式。', 'zh-Hant': '請選擇付款方式。' },
        'bill.step2.billSavedPending': { en: 'Bill saved · pending payment', 'zh-CN': '账单已保存 · 待付款', 'zh-Hant': '帳單已儲存 · 待付款' },
        'bill.alert.savedOk': { en: 'Bill saved successfully.', 'zh-CN': '账单保存成功。', 'zh-Hant': '帳單儲存成功。' },
        'bill.alert.errorPrefix': { en: 'Error:', 'zh-CN': '错误：', 'zh-Hant': '錯誤：' },
        'bill.history.btnDetail': { en: 'Detail', 'zh-CN': '详情', 'zh-Hant': '詳情' },
        'bill.history.btnPay': { en: '💰 Pay', 'zh-CN': '💰 付款', 'zh-Hant': '💰 付款' },
        'bill.history.btnDelete': { en: '🗑 Void', 'zh-CN': '🗑 作废', 'zh-Hant': '🗑 作廢' },
        'bill.history.paidBalance': { en: 'Paid: HK$ {PAID} · Balance: HK$ {BAL}', 'zh-CN': '已付：HK$ {PAID} · 结余：HK$ {BAL}', 'zh-Hant': '已付：HK$ {PAID} · 結餘：HK$ {BAL}' },
        'bill.queue.openBill': { en: 'Open Bill', 'zh-CN': '打开账单', 'zh-Hant': '開啟帳單' },
        'bill.detail.title': { en: 'Bill Detail', 'zh-CN': '账单详情', 'zh-Hant': '帳單詳情' },
        'bill.detail.refPrefix': { en: 'Ref', 'zh-CN': '参考编号', 'zh-Hant': '參考編號' },
        'bill.detail.labelPatient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'bill.detail.labelPatientNo': { en: 'Patient No.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'bill.detail.labelBillDate': { en: 'Bill Date', 'zh-CN': '账单日期', 'zh-Hant': '帳單日期' },
        'bill.detail.labelDoctor': { en: 'Doctor', 'zh-CN': '医师', 'zh-Hant': '醫師' },
        'bill.detail.labelClinicCode': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'bill.detail.labelPaymentMethod': { en: 'Payment Method', 'zh-CN': '付款方式', 'zh-Hant': '付款方式' },
        'bill.detail.labelExtraDiscount': { en: 'Extra Discount', 'zh-CN': '额外折扣', 'zh-Hant': '額外折扣' },
        'bill.detail.extraDiscNone': { en: 'None', 'zh-CN': '无', 'zh-Hant': '無' },
        'bill.detail.extraDiscPctOff': { en: '{PCT}% off', 'zh-CN': '减 {PCT}%', 'zh-Hant': '減 {PCT}%' },
        'bill.detail.extraDiscCustom': { en: 'Custom…', 'zh-CN': '自定义…', 'zh-Hant': '自訂…' },
        'bill.detail.extraDiscLocked': { en: '(locked — payment started)', 'zh-CN': '（已锁定 — 已开始付款）', 'zh-Hant': '（已鎖定 — 已開始付款）' },
        'bill.detail.extraDiscSaveFailed': { en: 'Could not apply extra discount.', 'zh-CN': '无法应用额外折扣。', 'zh-Hant': '無法套用額外折扣。' },
        'bill.detail.notesTitle': { en: 'Notes', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'bill.detail.notesEditTitle': { en: 'Edit notes', 'zh-CN': '编辑备注', 'zh-Hant': '編輯備註' },
        'bill.detail.notesEditAria': { en: 'Edit bill notes', 'zh-CN': '编辑账单备注', 'zh-Hant': '編輯帳單備註' },
        'bill.detail.notesEditPh': { en: 'Bill notes…', 'zh-CN': '账单备注…', 'zh-Hant': '帳單備註…' },
        'bill.detail.notesSaveBtn': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'bill.detail.notesCancelBtn': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'bill.detail.notesSaveFailed': { en: 'Could not save notes.', 'zh-CN': '无法保存备注。', 'zh-Hant': '無法儲存備註。' },
        'bill.detail.noItems': { en: 'No items recorded.', 'zh-CN': '没有记录项目。', 'zh-Hant': '沒有紀錄項目。' },
        'bill.detail.paymentHistory': { en: '💰 Payment History', 'zh-CN': '💰 付款记录', 'zh-Hant': '💰 付款紀錄' },
        'bill.detail.couponBadge': { en: 'Coupon', 'zh-CN': '优惠券', 'zh-Hant': '優惠券' },
        'bill.detail.btnAddPayment': { en: '+ Add Payment', 'zh-CN': '+ 添加付款', 'zh-Hant': '+ 新增付款' },
        'bill.detail.outstandingPrefix': { en: '⚠️ Outstanding balance:', 'zh-CN': '⚠️ 尚欠余额：', 'zh-Hant': '⚠️ 尚欠餘額：' },
        'bill.detail.outstandingSuffix': { en: '— payment(s) still pending.', 'zh-CN': '— 仍有待付款项。', 'zh-Hant': '— 仍有待付款項。' },
        'bill.detail.thDate': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'bill.detail.thAmount': { en: 'Amount (HK$)', 'zh-CN': '金额（港币）', 'zh-Hant': '金額（港幣）' },
        'bill.detail.thMethod': { en: 'Method', 'zh-CN': '方式', 'zh-Hant': '方式' },
        'bill.detail.thClinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'bill.detail.thReceivedBy': { en: 'Received By', 'zh-CN': '收款人', 'zh-Hant': '收款人' },
        'bill.detail.noPayments': { en: 'No payment records yet.', 'zh-CN': '还没有付款记录。', 'zh-Hant': '還沒有付款紀錄。' },
        'bill.detail.btnPrintReceipt': { en: '🖨️ Print Receipt', 'zh-CN': '🖨️ 打印收据', 'zh-Hant': '🖨️ 列印收據' },
        'bill.detail.btnClose': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'bill.detail.deletePaymentTitle': { en: 'Void this payment', 'zh-CN': '作废此付款', 'zh-Hant': '作廢此付款' },
        'bill.detail.voidBadge': { en: 'VOID', 'zh-CN': '作废', 'zh-Hant': '作廢' },
        'bill.detail.voidHint': {
            en: 'Voided — not counted toward bill balance',
            'zh-CN': '已作废 — 不计入账单余额',
            'zh-Hant': '已作廢 — 不計入帳單餘額'
        },
        'bill.detail.voidedBy': { en: 'Voided by: {NAME}', 'zh-CN': '作废人：{NAME}', 'zh-Hant': '作廢人：{NAME}' },
        'bill.detail.voidedByUnknown': { en: 'Voided by: —', 'zh-CN': '作废人：—', 'zh-Hant': '作廢人：—' },
        'bill.detail.voidedOn': { en: 'Void date: {DATE}', 'zh-CN': '作废日期：{DATE}', 'zh-Hant': '作廢日期：{DATE}' },
        'bill.detail.thStatus': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'bill.addPayment.title': { en: '💰 Add Payment', 'zh-CN': '💰 添加付款', 'zh-Hant': '💰 新增付款' },
        'bill.addPayment.labelDate': { en: 'Payment Date', 'zh-CN': '付款日期', 'zh-Hant': '付款日期' },
        'bill.addPayment.labelAmount': { en: 'Amount (HK$)', 'zh-CN': '金额（港币）', 'zh-Hant': '金額（港幣）' },
        'bill.addPayment.outstandingPrefix': { en: 'Outstanding balance:', 'zh-CN': '尚欠余额：', 'zh-Hant': '尚欠餘額：' },
        'bill.addPayment.notesOptionalHtml': { en: 'Notes <span style="font-weight:400;color:#aaa;">(optional)</span>', 'zh-CN': '备注 <span style="font-weight:400;color:#aaa;">（可选）</span>', 'zh-Hant': '備註 <span style="font-weight:400;color:#aaa;">（可選）</span>' },
        'bill.addPayment.phNotes': { en: 'e.g. Deposit, 1st instalment…', 'zh-CN': '例如：订金、第一期…', 'zh-Hant': '例如：訂金、第一期…' },
        'bill.addPayment.btnConfirm': { en: '✓ Confirm Payment', 'zh-CN': '✓ 确认付款', 'zh-Hant': '✓ 確認付款' },
        'bill.addPayment.btnCancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'bill.addPayment.summary': { en: 'Bill Ref: {REF} · {DATE} · Total: HK$ {TOTAL}', 'zh-CN': '账单参考：{REF} · {DATE} · 合计：HK$ {TOTAL}', 'zh-Hant': '帳單參考：{REF} · {DATE} · 合計：HK$ {TOTAL}' },
        'bill.addPayment.errInvalidAmount': { en: 'Please enter a valid amount.', 'zh-CN': '请输入有效金额。', 'zh-Hant': '請輸入有效金額。' },
        'bill.addPayment.errExceedsBalance': { en: 'Amount exceeds outstanding balance (HK$ {BAL}).', 'zh-CN': '金额超过尚欠余额（HK$ {BAL}）。', 'zh-Hant': '金額超過尚欠餘額（HK$ {BAL}）。' },
        'bill.addPayment.notesRequiredTransfer': { en: 'Settlement notes (required)', 'zh-CN': '结转备注（必填）', 'zh-Hant': '結轉備註（必填）' },
        'bill.addPayment.transferHint': {
            en: 'Balance transfer closes the bill here and is excluded from income reports. Enter where it was settled.',
            'zh-CN': '余额转移会在此结清账单，且不计入收入报表。请注明于哪间诊所结清。',
            'zh-Hant': '餘額轉移會在此結清帳單，且不計入收入報表。請註明於哪間診所結清。'
        },
        'bill.pay.balanceTransfer': { en: 'Balance transfer', 'zh-CN': '余额转移', 'zh-Hant': '餘額轉移' },
        'bill.transfer.badge': { en: 'Balance transfer', 'zh-CN': '余额转移', 'zh-Hant': '餘額轉移' },
        'bill.transfer.settledLabel': { en: 'Settled via transfer', 'zh-CN': '已转移结清', 'zh-Hant': '已轉移結清' },
        'bill.transferConfirm.title': { en: 'Confirm balance transfer', 'zh-CN': '确认余额转移', 'zh-Hant': '確認餘額轉移' },
        'bill.transferConfirm.body': {
            en: 'This closes the outstanding balance on this bill. The amount will not count as clinic income in reports.',
            'zh-CN': '此操作会结清本账单未付余额。该金额不会计入本诊所收入报表。',
            'zh-Hant': '此操作會結清本帳單未付餘額。該金額不會計入本診所收入報表。'
        },
        'bill.transferConfirm.amount': { en: 'Amount', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'bill.transferConfirm.notesLabel': { en: 'Settlement notes (required)', 'zh-CN': '结转备注（必填）', 'zh-Hant': '結轉備註（必填）' },
        'bill.transferConfirm.notesPh': {
            en: 'e.g. Settled via transfer → {CLINIC} (date)',
            'zh-CN': '例如：已转移结清 → {CLINIC}（日期）',
            'zh-Hant': '例如：已轉移結清 → {CLINIC}（日期）'
        },
        'bill.transferConfirm.defaultNotes': {
            en: 'Settled via transfer → {CLINIC} ({DATE})',
            'zh-CN': '已转移结清 → {CLINIC}（{DATE}）',
            'zh-Hant': '已轉移結清 → {CLINIC}（{DATE}）'
        },
        'bill.transferConfirm.ack': {
            en: 'I confirm this is a balance transfer / settled at another clinic, not cash received here.',
            'zh-CN': '我确认这是余额转移／已在其他诊所结清，并非在本诊所收取现金。',
            'zh-Hant': '我確認這是餘額轉移／已在其他診所結清，並非在本診所收取現金。'
        },
        'bill.transferConfirm.yes': { en: 'Confirm & close balance', 'zh-CN': '确认并结清余额', 'zh-Hant': '確認並結清餘額' },
        'bill.transferConfirm.errNotes': {
            en: 'Please enter settlement notes (receiving clinic / date).',
            'zh-CN': '请填写结转备注（收款诊所／日期）。',
            'zh-Hant': '請填寫結轉備註（收款診所／日期）。'
        },
        'bill.transferConfirm.errAck': {
            en: 'Please confirm this is a balance transfer, not cash received here.',
            'zh-CN': '请勾选确认：这是余额转移，并非本诊所收款。',
            'zh-Hant': '請勾選確認：這是餘額轉移，並非本診所收款。'
        },
        'patient.dup.title': { en: 'Duplicate patient to clinic', 'zh-CN': '复制患者到其他诊所', 'zh-Hant': '複製病人到其他診所' },
        'patient.dup.targetClinic': { en: 'Target clinic', 'zh-CN': '目标诊所', 'zh-Hant': '目標診所' },
        'patient.dup.newNo': { en: 'New patient no.', 'zh-CN': '新患者编号', 'zh-Hant': '新病人編號' },
        'patient.dup.genNo': { en: 'Generate', 'zh-CN': '生成', 'zh-Hant': '產生' },
        'patient.dup.createBf': { en: 'Create brought-forward opening bill', 'zh-CN': '同时创建结转期初账单', 'zh-Hant': '同時建立結轉期初帳單' },
        'patient.dup.bfTreatment': { en: 'Treatment item', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'patient.dup.bfAmount': { en: 'Brought-forward amount (HK$)', 'zh-CN': '结转金额（港币）', 'zh-Hant': '結轉金額（港幣）' },
        'patient.dup.bfNotes': { en: 'Opening bill notes', 'zh-CN': '期初账单备注', 'zh-Hant': '期初帳單備註' },
        'patient.dup.bfNotesPh': {
            en: 'Brought forward from {CLINIC}',
            'zh-CN': '自 {CLINIC} 结转',
            'zh-Hant': '自 {CLINIC} 結轉'
        },
        'patient.alertNotFound': {
            en: 'Patient not found.',
            'zh-CN': '未找到患者。',
            'zh-Hant': '未找到病人。'
        },
        'patient.dup.bfItem': { en: 'Brought-forward balance', 'zh-CN': '结转余额', 'zh-Hant': '結轉餘額' },
        'patient.dup.confirm': { en: 'Duplicate', 'zh-CN': '复制', 'zh-Hant': '複製' },
        'patient.dup.btn': { en: 'Duplicate', 'zh-CN': '复制到诊所', 'zh-Hant': '複製到診所' },
        'patient.apptReminder.btn': { en: 'Appt Reminder', 'zh-CN': '覆診提醒', 'zh-Hant': '覆診提醒' },
        'patient.dup.needClinic': { en: 'Select a different target clinic.', 'zh-CN': '请选择不同的目标诊所。', 'zh-Hant': '請選擇不同的目標診所。' },
        'patient.dup.needNo': { en: 'Enter a valid new patient number.', 'zh-CN': '请输入有效的新患者编号。', 'zh-Hant': '請輸入有效的新病人編號。' },
        'patient.dup.needBfAmt': { en: 'Enter a brought-forward amount greater than 0.', 'zh-CN': '请输入大于 0 的结转金额。', 'zh-Hant': '請輸入大於 0 的結轉金額。' },
        'patient.dup.needBfTreatment': {
            en: 'Please select a treatment item for the brought-forward bill.',
            'zh-CN': '请选择结转账单的治疗项目。',
            'zh-Hant': '請選擇結轉帳單的治療項目。'
        },
        'patient.dup.ok': {
            en: 'Patient duplicated as #{NO} at {CLINIC}.',
            'zh-CN': '已复制患者为 #{NO}（{CLINIC}）。',
            'zh-Hant': '已複製病人為 #{NO}（{CLINIC}）。'
        },
        'patient.dup.okBf': {
            en: 'Patient duplicated as #{NO} at {CLINIC} with brought-forward bill HK$ {AMT}.',
            'zh-CN': '已复制患者为 #{NO}（{CLINIC}），并建立结转账单 HK$ {AMT}。',
            'zh-Hant': '已複製病人為 #{NO}（{CLINIC}），並建立結轉帳單 HK$ {AMT}。'
        },
        'patient.dup.sourceMeta': {
            en: 'From {NAME} (#{NO}) · {CLINIC}',
            'zh-CN': '来源：{NAME}（#{NO}）· {CLINIC}',
            'zh-Hant': '來源：{NAME}（#{NO}）· {CLINIC}'
        },
        'bill.addPayment.clinicConfirmTitle': { en: 'Different receiving clinic', 'zh-CN': '收款诊所不同', 'zh-Hant': '收款診所不同' },
        'bill.addPayment.clinicConfirmBody': {
            en: 'This payment will be recorded at a different clinic from the previous payment on this bill.',
            'zh-CN': '此笔付款的收款诊所与该账单上一笔付款不同。',
            'zh-Hant': '此筆付款的收款診所與此帳單上一筆付款不同。'
        },
        'bill.addPayment.clinicConfirmPrev': { en: 'Previous payment clinic', 'zh-CN': '上一笔付款诊所', 'zh-Hant': '上一筆付款診所' },
        'bill.addPayment.clinicConfirmCurr': { en: 'This payment clinic', 'zh-CN': '本次付款诊所', 'zh-Hant': '本次付款診所' },
        'bill.addPayment.clinicConfirmYes': { en: 'Yes, record payment', 'zh-CN': '是，记录付款', 'zh-Hant': '是，記錄付款' },
        'bill.addPayment.clinicConfirmNo': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'bill.delete.title': { en: 'Void Bill', 'zh-CN': '作废账单', 'zh-Hant': '作廢帳單' },
        'bill.delete.warnHtml': {
            en: 'This marks the bill as <strong>VOID</strong> in history (with your name). It will no longer count toward balances or reports.',
            'zh-CN': '此操作会将账单标记为<strong>作废</strong>并保留于历史（含您的姓名），且不再计入余额或报表。',
            'zh-Hant': '此操作會將帳單標示為<strong>作廢</strong>並保留於紀錄（含您的姓名），且不再計入餘額或報表。'
        },
        'bill.delete.typeConfirmHtml': {
            en: 'Type <strong style="color:#dc2626;">DELETE</strong> to confirm:',
            'zh-CN': '输入 <strong style="color:#dc2626;">DELETE</strong> 以确认：',
            'zh-Hant': '輸入 <strong style="color:#dc2626;">DELETE</strong> 以確認：'
        },
        'bill.delete.phConfirm': { en: 'DELETE', 'zh-CN': 'DELETE', 'zh-Hant': 'DELETE' },
        'bill.delete.btnPermDelete': { en: '✓ Void Bill', 'zh-CN': '✓ 作废账单', 'zh-Hant': '✓ 作廢帳單' },
        'bill.alertVoidBillDenied': {
            en: 'You do not have permission to void bills.',
            'zh-CN': '您没有作废账单的权限。',
            'zh-Hant': '您沒有作廢帳單的權限。'
        },
        'bill.delete.btnCancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'bill.delete.summary': { en: 'Bill Ref: {REF}   |   {DATE}   |   HK$ {TOTAL}   |   {TYPE}', 'zh-CN': '账单参考：{REF}   |   {DATE}   |   HK$ {TOTAL}   |   {TYPE}', 'zh-Hant': '帳單參考：{REF}   |   {DATE}   |   HK$ {TOTAL}   |   {TYPE}' },
        'bill.delete.summaryDoctor': { en: '   |   {DOCTOR}', 'zh-CN': '   |   {DOCTOR}', 'zh-Hant': '   |   {DOCTOR}' },
        'bill.delete.typeDeletePrompt': { en: 'Please type DELETE to confirm.', 'zh-CN': '请输入 DELETE 以确认。', 'zh-Hant': '請輸入 DELETE 以確認。' },
        'bill.deletePaymentConfirm': {
            en: 'Void this payment of HK$ {AMT} ({DATE})?\nThe row will stay in history as VOID and will no longer count toward the bill balance.',
            'zh-CN': '作废此 HK$ {AMT} 付款（{DATE}）？\n记录将保留并标记为「作废」，且不再计入账单余额。',
            'zh-Hant': '作廢此 HK$ {AMT} 付款（{DATE}）？\n紀錄將保留並標示為「作廢」，且不再計入帳單餘額。'
        },
        'bill.alertVoidPaymentDenied': {
            en: 'You do not have permission to void payments.',
            'zh-CN': '您没有作废付款的权限。',
            'zh-Hant': '您沒有作廢付款的權限。'
        },
        'bill.receipt.officialTitle': { en: 'Official Receipt', 'zh-CN': '正式收据', 'zh-Hant': '正式收據' },
        'bill.receipt.no': { en: 'Receipt No:', 'zh-CN': '收据编号：', 'zh-Hant': '收據編號：' },
        'bill.receipt.date': { en: 'Date:', 'zh-CN': '日期：', 'zh-Hant': '日期：' },
        'bill.receipt.billType': { en: 'Bill Type:', 'zh-CN': '账单类型：', 'zh-Hant': '帳單類型：' },
        'bill.receipt.patient': { en: 'Patient:', 'zh-CN': '患者：', 'zh-Hant': '病人：' },
        // Receipt meta — bilingual patient labels (below spacer on receipt).
        'bill.receipt.patientEn': { en: 'Name (English):', 'zh-CN': '姓名（英文）：', 'zh-Hant': '姓名（英文）：' },
        'bill.receipt.patientZh': { en: 'Name (Chinese):', 'zh-CN': '姓名（中文）：', 'zh-Hant': '姓名（中文）：' },
        'bill.receipt.patientNo': { en: 'Patient No:', 'zh-CN': '患者编号：', 'zh-Hant': '病人編號：' },
        'bill.receipt.doctor': { en: 'Doctor:', 'zh-CN': '医师：', 'zh-Hant': '醫師：' },
        'bill.receipt.instalmentsTitle': { en: 'Payment Instalments', 'zh-CN': '分期付款', 'zh-Hant': '分期付款' },
        'bill.receipt.thNum': { en: '#', 'zh-CN': '#', 'zh-Hant': '#' },
        'bill.receipt.thInstDate': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'bill.receipt.thInstAmount': { en: 'Amount (HK$)', 'zh-CN': '金额（港币）', 'zh-Hant': '金額（港幣）' },
        'bill.receipt.thInstMethod': { en: 'Method', 'zh-CN': '方式', 'zh-Hant': '方式' },
        'bill.receipt.thInstNotes': { en: 'Notes', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'bill.receipt.outstandingBanner': { en: '⚠️ Outstanding Balance', 'zh-CN': '⚠️ 尚欠余额', 'zh-Hant': '⚠️ 尚欠餘額' },
        'bill.receipt.thanks': { en: 'Thank you for your visit', 'zh-CN': '感谢您的光临', 'zh-Hant': '感謝您的光臨' },
        'bill.receipt.computerGenerated': { en: 'This is a computer-generated receipt', 'zh-CN': '此为电脑生成的收据', 'zh-Hant': '此為電腦產生的收據' },
        'bill.receipt.btnPrint': { en: '🖨️ Print', 'zh-CN': '🖨️ 打印', 'zh-Hant': '🖨️ 列印' },
        'bill.receipt.btnPrintNow': { en: '🖨️ Print now', 'zh-CN': '🖨️ 立即打印', 'zh-Hant': '🖨️ 立即列印' },
        'bill.receipt.btnPrintEn':     { en: '🖨️ English',   'zh-CN': '🖨️ English',   'zh-Hant': '🖨️ English'   },
        'bill.receipt.btnPrintZhHant': { en: '🖨️ 繁體中文', 'zh-CN': '🖨️ 繁體中文', 'zh-Hant': '🖨️ 繁體中文' },
        'bill.receipt.btnPrintZhCN':   { en: '🖨️ 简体中文', 'zh-CN': '🖨️ 简体中文', 'zh-Hant': '🖨️ 简体中文' },
        'bill.receipt.btnClose': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'bill.receipt.printTitle': { en: 'Receipt', 'zh-CN': '收据', 'zh-Hant': '收據' },
        'bill.receipt.popupBlocked': { en: 'Please allow pop-ups to print the receipt.', 'zh-CN': '请允许弹出窗口以打印收据。', 'zh-Hant': '請允許彈出視窗以列印收據。' },
        'bill.receipt.telPrefix': { en: 'Tel: {TEL}', 'zh-CN': '电话：{TEL}', 'zh-Hant': '電話：{TEL}' },
        'bill.receipt.thanksVisit': { en: 'Thank you for visiting {NAME}', 'zh-CN': '感谢光临 {NAME}', 'zh-Hant': '感謝光臨 {NAME}' },
        'bill.receipt.btnOptions': { en: 'Options', 'zh-CN': '选项', 'zh-Hant': '選項' },
        'bill.receipt.optionsTitle': { en: 'Receipt Print Options', 'zh-CN': '收据打印选项', 'zh-Hant': '收據列印選項' },
        'bill.receipt.optionsHint': {
            en: 'Choose optional sections to include on the printed receipt. Your choices are remembered for next time.',
            'zh-CN': '选择要印在收据上的可选内容。下次会记住您的选择。',
            'zh-Hant': '選擇要印在收據上的可選內容。下次會記住您的選擇。'
        },
        'bill.receipt.optionsOk': { en: 'OK — show receipt', 'zh-CN': '确定 — 显示收据', 'zh-Hant': '確定 — 顯示收據' },
        'bill.receipt.optPrintAddress': { en: 'Print address', 'zh-CN': '列印地址', 'zh-Hant': '列印地址' },
        'bill.receipt.optPrintPaymentHistory': { en: 'Print payment history', 'zh-CN': '列印详细付款记录', 'zh-Hant': '列印詳細付款記錄' },
        'bill.receipt.optPrintBillDate': { en: 'Print bill date', 'zh-CN': '列印发单日期', 'zh-Hant': '列印發單日期' },
        'bill.receipt.optPrintDiagnosis': { en: 'Include diagnosis', 'zh-CN': '采用病因', 'zh-Hant': '採用病因' },
        'bill.receipt.optPrintTreatmentNotes': { en: 'Print treatment notes', 'zh-CN': '列印治疗记录', 'zh-Hant': '列印治療記錄' },
        'bill.receipt.diagnosisInputLabel': { en: 'Diagnosis', 'zh-CN': '诊断', 'zh-Hant': '診斷' },
        'bill.receipt.diagnosisInputPh': { en: 'Enter diagnosis for this receipt…', 'zh-CN': '输入此收据的诊断…', 'zh-Hant': '輸入此收據的診斷…' },
        'bill.receipt.reasonInputLabel': { en: 'Reason for treatment', 'zh-CN': '治疗原因', 'zh-Hant': '治療原因' },
        'bill.receipt.reasonInputPh': { en: 'Enter reason for treatment…', 'zh-CN': '输入治疗原因…', 'zh-Hant': '輸入治療原因…' },
        'bill.receipt.diagnosisLine': { en: 'Diagnosis :', 'zh-CN': '诊断：', 'zh-Hant': '診斷：' },
        'bill.receipt.reasonLine': { en: 'Reason for Treatment :', 'zh-CN': '治疗原因：', 'zh-Hant': '治療原因：' },
        'bill.receipt.treatmentNotesTitle': { en: 'Treatment Notes', 'zh-CN': '治疗记录', 'zh-Hant': 'Treatment Notes' },
        'bill.receipt.optPatientUndersign': { en: 'Patient signature line', 'zh-CN': '病人签署', 'zh-Hant': '病人簽署' },
        'bill.receipt.optPrintPrescription': { en: 'Print prescription', 'zh-CN': '列印药物', 'zh-Hant': '列印藥物' },
        'bill.receipt.optPrintLaboratory': { en: 'Print laboratory', 'zh-CN': '列印化验', 'zh-Hant': '列印化驗' },
        'bill.receipt.patientAddress': { en: 'Patient Address', 'zh-CN': '患者地址', 'zh-Hant': '病人地址' },
        'bill.receipt.diagnosisTitle': { en: 'Diagnosis', 'zh-CN': '病因 / 诊断', 'zh-Hant': '病因 / 診斷' },
        'bill.receipt.prescriptionTitle': { en: 'Prescription', 'zh-CN': '处方', 'zh-Hant': '處方' },
        'bill.receipt.paymentNotesTitle': { en: 'Notes', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'bill.receipt.notesPrintLabel': { en: 'Print notes', 'zh-CN': '打印备注', 'zh-Hant': '列印備註' },
        'bill.receipt.notesPrintHide': { en: 'Hide', 'zh-CN': '隐藏', 'zh-Hant': '隱藏' },
        'bill.receipt.notesPrintAll': { en: 'Print All Notes', 'zh-CN': '打印全部备注', 'zh-Hant': '列印全部備註' },
        'bill.receipt.notesPrintCurrent': { en: 'Print Current only', 'zh-CN': '仅打印当前备注', 'zh-Hant': '只列印目前備註' },
        'bill.receipt.laboratoryTitle': { en: 'Laboratory', 'zh-CN': '化验 / 技工', 'zh-Hant': '化驗 / 技工' },
        'bill.receipt.labStatusPrefix': { en: 'Lab case:', 'zh-CN': '技工状态：', 'zh-Hant': '技工狀態：' },
        'bill.receipt.labItemsPrefix': { en: 'Lab-related items:', 'zh-CN': '化验相关项目：', 'zh-Hant': '化驗相關項目：' },
        'bill.receipt.noDiagnosis': { en: 'No diagnosis recorded for this visit date.', 'zh-CN': '此就诊日暂无诊断记录。', 'zh-Hant': '此就診日暫無診斷記錄。' },
        'bill.receipt.noPrescription': { en: 'No prescription recorded for this visit date.', 'zh-CN': '此就诊日暂无处方记录。', 'zh-Hant': '此就診日暫無處方紀錄。' },
        'bill.receipt.noLaboratory': { en: 'No laboratory information for this visit.', 'zh-CN': '此就诊暂无化验/技工信息。', 'zh-Hant': '此就診暫無化驗/技工資訊。' },
        'bill.alert.doctorColumns': {
            en: 'This database is missing doctor columns on appointments. Run sql/20260521_appointments_doctor_columns.sql in Supabase, then save again.',
            'zh-CN': '数据库缺少 appointments 表的医生字段。请在 Supabase 运行 sql/20260521_appointments_doctor_columns.sql 后重新保存。',
            'zh-Hant': '資料庫缺少 appointments 表的醫師欄位。請在 Supabase 執行 sql/20260521_appointments_doctor_columns.sql 後重新儲存。'
        },

        'status.scheduled': { en: 'Scheduled', 'zh-CN': '已预约', 'zh-Hant': '已預約' },
        'status.queue': { en: 'Queue', 'zh-CN': '候诊中', 'zh-Hant': '候診中' },
        'status.inConsultation': { en: 'Consult', 'zh-CN': '诊疗', 'zh-Hant': '診療' },
        'status.done': { en: 'Done', 'zh-CN': '已完成', 'zh-Hant': '已完成' },
        'status.noShow': { en: 'No Show', 'zh-CN': '未到', 'zh-Hant': '未到' },
        'status.cancelled': { en: 'Cancelled', 'zh-CN': '已取消', 'zh-Hant': '已取消' },
        'status.billed': { en: 'Billed', 'zh-CN': '已开单', 'zh-Hant': '已開單' },
        'status.paid': { en: 'Paid', 'zh-CN': '已付清', 'zh-Hant': '已付清' },
        'status.partial': { en: 'Partial', 'zh-CN': '部分付款', 'zh-Hant': '部分付款' },
        'status.arrived': { en: 'Arrived', 'zh-CN': '已到', 'zh-Hant': '已到' },

        'appt.queue.loading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'appt.queue.empty': { en: 'No patients in queue', 'zh-CN': '队列中暂无患者', 'zh-Hant': '隊列中暫無病人' },
        'appt.queue.emptyFiltered': { en: 'No patients in queue for the selected doctors', 'zh-CN': '所选医生暂无候诊患者', 'zh-Hant': '所選醫生暫無候診病人' },
        'appt.queue.count': { en: '{N} patient(s)', 'zh-CN': '{N} 位患者', 'zh-Hant': '{N} 位病人' },
        'appt.queue.noRemarks': { en: 'No remarks yet', 'zh-CN': '暂无备注', 'zh-Hant': '暫無備註' },
        'appt.queue.actions': { en: 'Actions ▾', 'zh-CN': '操作 ▾', 'zh-Hant': '操作 ▾' },
        'appt.queue.elapsedTitle': { en: 'Elapsed since check-in', 'zh-CN': '报到后已等待时间', 'zh-Hant': '報到後已等待時間' },
        'appt.queue.clinicalNotes': { en: 'Clinical Notes', 'zh-CN': '临床记录', 'zh-Hant': '臨床記錄' },
        'appt.queue.markDone': { en: 'Mark Done', 'zh-CN': '标记完成', 'zh-Hant': '標記完成' },
        'appt.queue.noShow': { en: 'No Show', 'zh-CN': '标记未到', 'zh-Hant': '標記未到' },
        'appt.queue.remove': { en: 'Remove', 'zh-CN': '移出队列', 'zh-Hant': '移出隊列' },
        'appt.queue.dragTitle': {
            en: 'Drag this row onto another row (above/below midpoint) to change consultation order.\n\nDouble-click the row (outside buttons) to edit patient information.',
            'zh-CN': '拖动此行到另一行（上/下中线）以更改看诊顺序。\n\n双击行（按钮以外）可编辑病人资料。',
            'zh-Hant': '拖動此行到另一行（上/下中線）以更改看診順序。\n\n雙擊行（按鈕以外）可編輯病人資料。'
        },
        'appt.queue.editRemarksTitle': { en: 'View / edit remarks', 'zh-CN': '查看 / 编辑备注', 'zh-Hant': '查看 / 編輯備註' },
        'appt.queue.editRemarksAria': { en: 'Edit remarks', 'zh-CN': '编辑备注', 'zh-Hant': '編輯備註' },

        'cfg.btn.save': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'cfg.btn.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'cfg.btn.edit': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'cfg.btn.delete': { en: 'Delete', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'cfg.btn.addClinic': { en: '+ Add Clinic', 'zh-CN': '+ 添加诊所', 'zh-Hant': '+ 新增診所' },
        'cfg.btn.addDoctor': { en: '+ Add Doctor', 'zh-CN': '+ 添加医生', 'zh-Hant': '+ 新增醫生' },
        'cfg.btn.addMethod': { en: '+ Add Method', 'zh-CN': '+ 添加方式', 'zh-Hant': '+ 新增方式' },
        'cfg.btn.addItem': { en: '+ Add Item', 'zh-CN': '+ 添加项目', 'zh-Hant': '+ 新增項目' },
        'cfg.btn.renewTreatmentCatalog': { en: '↻ Renew catalog (A–Z)', 'zh-CN': '↻ 更新项目清单 (A–Z)', 'zh-Hant': '↻ 更新項目清單 (A–Z)' },
        'cfg.btn.saveSettings': { en: 'Save Settings', 'zh-CN': '保存设置', 'zh-Hant': '儲存設定' },
        'cfg.btn.printSelected': { en: '🖨️ Print Selected', 'zh-CN': '🖨️ 打印所选', 'zh-Hant': '🖨️ 列印所選' },
        'cfg.btn.exportCsv': { en: '⬇ {LABEL}', 'zh-CN': '⬇ {LABEL}', 'zh-Hant': '⬇ {LABEL}' },
        'cfg.header.program': { en: 'Program Settings', 'zh-CN': '程序设置', 'zh-Hant': '程式設定' },
        'cfg.header.dataBackup': { en: 'Data / Backup', 'zh-CN': '数据 / 备份', 'zh-Hant': '資料 / 備份' },
        'cfg.header.doctorsRecep': { en: 'Doctors & Reception', 'zh-CN': '医生与接待', 'zh-Hant': '醫生與接待' },
        'cfg.header.payment': { en: 'Payment Methods', 'zh-CN': '付款方式', 'zh-Hant': '付款方式' },
        'cfg.header.treatment': { en: 'Treatment Items', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'cfg.data.exportHint': { en: 'Download a full backup, or export individual tables as CSV. Everything is generated in your browser.', 'zh-CN': '下载完整备份，或将单个数据表导出为 CSV。全部在浏览器中生成。', 'zh-Hant': '下載完整備份，或將個別資料表匯出為 CSV。全部在瀏覽器中產生。' },
        'cfg.data.fullBackup': { en: '🗄️ Full Backup (JSON)', 'zh-CN': '🗄️ 完整备份 (JSON)', 'zh-Hant': '🗄️ 完整備份 (JSON)' },
        'cfg.data.fullBackupHint': { en: 'Save all tables (patients, appointments, billing, clinical records, media metadata & settings) into one JSON file. Login credentials are excluded.', 'zh-CN': '将所有数据表（病人、预约、账单、临床记录、媒体信息与设置）保存为一个 JSON 文件。不含登录凭证。', 'zh-Hant': '將所有資料表（病人、預約、帳單、臨床紀錄、媒體資訊與設定）儲存為一個 JSON 檔案。不含登入憑證。' },
        'cfg.btn.fullBackup': { en: '⬇ Download full backup', 'zh-CN': '⬇ 下载完整备份', 'zh-Hant': '⬇ 下載完整備份' },
        'cfg.data.groupReference': { en: 'Reference & Setup', 'zh-CN': '基础与设置', 'zh-Hant': '基礎與設定' },
        'cfg.data.groupPatients': { en: 'Patients & Clinical', 'zh-CN': '病人与临床', 'zh-Hant': '病人與臨床' },
        'cfg.data.groupBilling': { en: 'Appointments & Billing', 'zh-CN': '预约与账单', 'zh-Hant': '預約與帳單' },
        'cfg.data.groupMedia': { en: 'Media (metadata)', 'zh-CN': '媒体（信息）', 'zh-Hant': '媒體（資訊）' },
        'cfg.data.groupOps': { en: 'Operational', 'zh-CN': '运营', 'zh-Hant': '營運' },
        'cfg.msg.backupStart': { en: 'Building backup… please wait.', 'zh-CN': '正在生成备份…请稍候。', 'zh-Hant': '正在產生備份…請稍候。' },
        'cfg.msg.backupDone': { en: 'Backup downloaded ({N} tables).', 'zh-CN': '备份已下载（{N} 个数据表）。', 'zh-Hant': '備份已下載（{N} 個資料表）。' },
        'cfg.panel.addClinic': { en: 'Add Clinic', 'zh-CN': '添加诊所', 'zh-Hant': '新增診所' },
        'cfg.panel.editClinic': { en: 'Edit Clinic', 'zh-CN': '编辑诊所', 'zh-Hant': '編輯診所' },
        'cfg.panel.addDoctor': { en: 'Add Doctor', 'zh-CN': '添加医生', 'zh-Hant': '新增醫生' },
        'cfg.panel.editDoctor': { en: 'Edit Doctor', 'zh-CN': '编辑医生', 'zh-Hant': '編輯醫生' },
        'cfg.panel.addPayment': { en: 'Add Payment Method', 'zh-CN': '添加付款方式', 'zh-Hant': '新增付款方式' },
        'cfg.panel.editPayment': { en: 'Edit Payment Method', 'zh-CN': '编辑付款方式', 'zh-Hant': '編輯付款方式' },
        'cfg.panel.addTreatment': { en: 'Add Treatment Item', 'zh-CN': '添加治疗项目', 'zh-Hant': '新增治療項目' },
        'cfg.panel.editTreatment': { en: 'Edit Treatment Item', 'zh-CN': '编辑治疗项目', 'zh-Hant': '編輯治療項目' },
        'cfg.panel.editUser': { en: 'Edit User', 'zh-CN': '编辑用户', 'zh-Hant': '編輯使用者' },
        'cfg.panel.newUser': { en: 'New User', 'zh-CN': '新建用户', 'zh-Hant': '新增使用者' },
        'cfg.msg.adminRequired': { en: 'Admin access required.', 'zh-CN': '需要管理员权限。', 'zh-Hant': '需要管理員權限。' },
        'cfg.msg.noClinics': { en: 'No clinics found. Click "+ Add Clinic" to create one.', 'zh-CN': '未找到诊所。点击「+ 添加诊所」创建。', 'zh-Hant': '未找到診所。按「+ 新增診所」建立。' },
        'cfg.msg.noPaymentMethods': { en: 'No payment methods found.', 'zh-CN': '未找到付款方式。', 'zh-Hant': '未找到付款方式。' },
        'cfg.msg.noReceptionUsers': { en: 'No reception users for this clinic.', 'zh-CN': '此诊所暂无接待用户。', 'zh-Hant': '此診所暫無接待使用者。' },
        'cfg.msg.noClinicsSelect': { en: '(No clinics — create one in Clinic Profile)', 'zh-CN': '（无诊所 — 请在诊所资料中创建）', 'zh-Hant': '（無診所 — 請在診所資料中建立）' },
        'cfg.msg.clinicUpdated': { en: 'Clinic updated.', 'zh-CN': '诊所已更新。', 'zh-Hant': '診所已更新。' },
        'cfg.msg.clinicAdded': { en: 'Clinic added.', 'zh-CN': '诊所已添加。', 'zh-Hant': '診所已新增。' },
        'cfg.msg.doctorUpdated': { en: 'Doctor updated.', 'zh-CN': '医生已更新。', 'zh-Hant': '醫生已更新。' },
        'cfg.msg.doctorAdded': { en: 'Doctor added.', 'zh-CN': '医生已添加。', 'zh-Hant': '醫生已新增。' },
        'cfg.msg.paymentUpdated': { en: 'Payment method updated.', 'zh-CN': '付款方式已更新。', 'zh-Hant': '付款方式已更新。' },
        'cfg.msg.paymentAdded': { en: 'Payment method added.', 'zh-CN': '付款方式已添加。', 'zh-Hant': '付款方式已新增。' },
        'cfg.msg.itemUpdated': { en: 'Item updated.', 'zh-CN': '项目已更新。', 'zh-Hant': '項目已更新。' },
        'cfg.msg.itemAdded': { en: 'Item added.', 'zh-CN': '项目已添加。', 'zh-Hant': '項目已新增。' },
        'cfg.msg.treatmentCatalogMissing': { en: 'Treatment catalog file not loaded.', 'zh-CN': '未加载治疗项目目录文件。', 'zh-Hant': '未載入治療項目目錄檔案。' },
        'cfg.msg.renewTreatmentWorking': { en: 'Renewing treatment catalog…', 'zh-CN': '正在更新治疗项目清单…', 'zh-Hant': '正在更新治療項目清單…' },
        'cfg.msg.renewTreatmentDone': { en: 'Treatment catalog renewed ({N} active items).', 'zh-CN': '治疗项目清单已更新（{N} 个启用项目）。', 'zh-Hant': '治療項目清單已更新（{N} 個啟用項目）。' },
        'cfg.msg.userUpdated': { en: 'User updated.', 'zh-CN': '用户已更新。', 'zh-Hant': '使用者已更新。' },
        'cfg.msg.userAdded': { en: 'User added.', 'zh-CN': '用户已添加。', 'zh-Hant': '使用者已新增。' },
        'cfg.msg.noDataExport': { en: 'No data to export.', 'zh-CN': '没有可导出的数据。', 'zh-Hant': '沒有可匯出的資料。' },
        'cfg.msg.exported': { en: '{LABEL} exported.', 'zh-CN': '已导出 {LABEL}。', 'zh-Hant': '已匯出 {LABEL}。' },
        'cfg.confirm.deleteClinic': { en: 'Delete clinic "{NAME}"? This cannot be undone.', 'zh-CN': '删除诊所「{NAME}」？此操作无法撤销。', 'zh-Hant': '刪除診所「{NAME}」？此操作無法復原。' },
        'cfg.confirm.deleteDoctor': { en: 'Delete doctor "{NAME}"? This cannot be undone.', 'zh-CN': '删除医生「{NAME}」？此操作无法撤销。', 'zh-Hant': '刪除醫生「{NAME}」？此操作無法復原。' },
        'cfg.confirm.deletePayment': { en: 'Delete payment method "{NAME}"?', 'zh-CN': '删除付款方式「{NAME}」？', 'zh-Hant': '刪除付款方式「{NAME}」？' },
        'cfg.confirm.deleteTreatment': { en: 'Delete treatment item "{NAME}"?', 'zh-CN': '删除治疗项目「{NAME}」？', 'zh-Hant': '刪除治療項目「{NAME}」？' },
        'cfg.confirm.renewTreatmentCatalog': {
            en: 'Replace the active treatment picker list with {N} items (A→Z)?\n\nOld items stay in the database as inactive — past bill line names are not changed.',
            'zh-CN': '是否以 {N} 个项目（A→Z）替换当前启用的治疗项目清单？\n\n旧项目会保留在数据库中（停用），不会更改过往账单上的项目名称。',
            'zh-Hant': '是否以 {N} 個項目（A→Z）替換目前啟用的治療項目清單？\n\n舊項目會保留在資料庫中（停用），不會更改過往帳單上的項目名稱。'
        },
        'cfg.confirm.deleteUser': { en: 'Delete user "{ID}"?', 'zh-CN': '删除用户「{ID}」？', 'zh-Hant': '刪除使用者「{ID}」？' },
        'cfg.label.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'cfg.label.active': { en: 'Active', 'zh-CN': '启用', 'zh-Hant': '啟用' },
        'cfg.label.clinicActiveHint': { en: 'Clinic still in operation (multiple allowed). Current working clinic is chosen at login / header.', 'zh-CN': '诊所仍在营业（可多选）。当前工作诊所请在登录或顶栏选择。', 'zh-Hant': '診所仍在營業（可多選）。目前工作診所請於登入或頂欄選擇。' },
        'cfg.label.default': { en: 'Default', 'zh-CN': '默认', 'zh-Hant': '預設' },
        'cfg.label.inactive': { en: '(Inactive)', 'zh-CN': '（已停用）', 'zh-Hant': '（已停用）' },
        'cfg.label.group': { en: 'Group:', 'zh-CN': '分组：', 'zh-Hant': '分組：' },
        'cfg.label.surcharge': { en: ' · Surcharge: {PCT}%', 'zh-CN': ' · 附加费：{PCT}%', 'zh-Hant': ' · 附加費：{PCT}%' },
        'cfg.label.adminHint': { en: 'Admin login (User ID & password) is set in Users. Admin appears first for every clinic.', 'zh-CN': '管理员登录（用户 ID 与密码）在「用户」中设置。管理员在每个诊所列表中排第一。', 'zh-Hant': '管理員登入（使用者 ID 與密碼）在「使用者」中設定。管理員在每個診所清單中排第一。' },
        'cfg.th.actions': { en: 'Actions', 'zh-CN': '操作', 'zh-Hant': '操作' },
        'cfg.th.clinicCode': { en: 'Clinic Code', 'zh-CN': '诊所代码', 'zh-Hant': '診所代碼' },
        'cfg.th.englishName': { en: 'English Name', 'zh-CN': '英文名称', 'zh-Hant': '英文名稱' },
        'cfg.th.chineseName': { en: 'Chinese Name', 'zh-CN': '中文名称', 'zh-Hant': '中文名稱' },
        'cfg.th.address': { en: 'Address (EN)', 'zh-CN': '地址（英）', 'zh-Hant': '地址（英）' },
        'cfg.th.addressChinese': { en: 'Address (繁)', 'zh-CN': '地址（繁）', 'zh-Hant': '地址（繁）' },
        'cfg.th.tel': { en: 'Tel', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'cfg.th.openClose': { en: 'Open ~ Close', 'zh-CN': '开门 ~ 关门', 'zh-Hant': '開門 ~ 關門' },
        'cfg.form.clinicCode': { en: 'Clinic Code *', 'zh-CN': '诊所代码 *', 'zh-Hant': '診所代碼 *' },
        'cfg.form.englishName': { en: 'English Name', 'zh-CN': '英文名称', 'zh-Hant': '英文名稱' },
        'cfg.form.chineseName': { en: 'Chinese Name', 'zh-CN': '中文名称', 'zh-Hant': '中文名稱' },
        'cfg.form.qualification': { en: 'Qualification (English)', 'zh-CN': '资格（英文）', 'zh-Hant': '資格（英文）' },
        'cfg.form.ph.qualificationEn': { en: 'e.g. DENTAL SURGEON BDS(HKU)', 'zh-CN': '例如 DENTAL SURGEON BDS(HKU)', 'zh-Hant': '例如 DENTAL SURGEON BDS(HKU)' },
        'cfg.form.address': { en: 'Address (English)', 'zh-CN': '地址（英文）', 'zh-Hant': '地址（英文）' },
        'cfg.form.addressChinese': { en: 'Address (Traditional Chinese)', 'zh-CN': '地址（繁体中文）', 'zh-Hant': '地址（繁體中文）' },
        'cfg.msg.clinicAddrZhColumn': {
            en: 'Could not save Chinese address. Run supabase/clinics_address_chinese.sql in Supabase, then try again.',
            'zh-CN': '无法保存中文地址。请在 Supabase 运行 supabase/clinics_address_chinese.sql 后重试。',
            'zh-Hant': '無法儲存中文地址。請在 Supabase 執行 supabase/clinics_address_chinese.sql 後再試。'
        },
        'cfg.form.tel': { en: 'Tel', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'cfg.form.fax': { en: 'Fax', 'zh-CN': '传真', 'zh-Hant': '傳真' },
        'cfg.form.openAt': { en: 'Open At', 'zh-CN': '开门时间', 'zh-Hant': '開門時間' },
        'cfg.form.closeAt': { en: 'Close At', 'zh-CN': '关门时间', 'zh-Hant': '關門時間' },
        'cfg.form.apptInterval': { en: 'Appt Interval (min)', 'zh-CN': '预约间隔（分钟）', 'zh-Hant': '預約間隔（分鐘）' },
        'cfg.form.doctorCode': { en: 'Doctor Code *', 'zh-CN': '医生代码 *', 'zh-Hant': '醫生代碼 *' },
        'cfg.form.email': { en: 'Email', 'zh-CN': '电邮', 'zh-Hant': '電郵' },
        'cfg.form.calendarColor': { en: 'Calendar Color', 'zh-CN': '日历颜色', 'zh-Hant': '日曆顏色' },
        'cfg.form.typeCode': { en: 'Type Code *', 'zh-CN': '类型代码 *', 'zh-Hant': '類型代碼 *' },
        'cfg.form.displayName': { en: 'Display Name *', 'zh-CN': '显示名称 *', 'zh-Hant': '顯示名稱 *' },
        'cfg.form.typeName': { en: 'Type Name', 'zh-CN': '类型名称', 'zh-Hant': '類型名稱' },
        'cfg.form.typeGroup': { en: 'Group', 'zh-CN': '分组', 'zh-Hant': '分組' },
        'cfg.form.surchargePct': { en: 'Surcharge %', 'zh-CN': '附加费 %', 'zh-Hant': '附加費 %' },
        'cfg.form.itemCode': { en: 'Item Code *', 'zh-CN': '项目代码 *', 'zh-Hant': '項目代碼 *' },
        'cfg.form.itemName': { en: 'Item Name *', 'zh-CN': '项目名称 *', 'zh-Hant': '項目名稱 *' },
        'cfg.form.category': { en: 'Category', 'zh-CN': '类别', 'zh-Hant': '類別' },
        'cfg.form.subCategory': { en: 'Sub Category', 'zh-CN': '子类别', 'zh-Hant': '子類別' },
        'cfg.form.unitPrice': { en: 'Unit Price', 'zh-CN': '单价', 'zh-Hant': '單價' },
        'cfg.form.unit': { en: 'Unit', 'zh-CN': '单位', 'zh-Hant': '單位' },
        'cfg.form.unitPh': { en: 'visit / tooth / set', 'zh-CN': '次 / 牙 / 套', 'zh-Hant': '次 / 牙 / 套' },
        'cfg.form.color': { en: 'Color', 'zh-CN': '颜色', 'zh-Hant': '顏色' },
        'cfg.form.fullName': { en: 'Full Name *', 'zh-CN': '全名 *', 'zh-Hant': '全名 *' },
        'cfg.form.username': { en: 'Username', 'zh-CN': '用户名', 'zh-Hant': '使用者名稱' },
        'cfg.form.role': { en: 'Role', 'zh-CN': '角色', 'zh-Hant': '角色' },
        'cfg.form.searchItemsPh': { en: 'Search items…', 'zh-CN': '搜索项目…', 'zh-Hant': '搜尋項目…' },
        'cfg.setting.patientNoPrefix': { en: 'Patient No. Prefix', 'zh-CN': '患者编号前缀', 'zh-Hant': '病人編號前綴' },
        'cfg.setting.patientNoDigits': { en: 'Patient No. Digits', 'zh-CN': '患者编号位数', 'zh-Hant': '病人編號位數' },
        'cfg.setting.autoPatientCode': { en: 'Auto-generate Patient Code', 'zh-CN': '自动生成患者编号', 'zh-Hant': '自動產生病人編號' },
        'cfg.setting.apptDuration': { en: 'Default Appt Duration (min)', 'zh-CN': '默认预约时长（分钟）', 'zh-Hant': '預設預約時長（分鐘）' },
        'cfg.setting.currencySymbol': { en: 'Currency Symbol', 'zh-CN': '货币符号', 'zh-Hant': '貨幣符號' },
        'cfg.setting.defaultDentist': { en: 'Default Dentist', 'zh-CN': '默认牙医', 'zh-Hant': '預設牙醫' },
        'cfg.setting.defaultFemale': { en: 'Default Patient Gender Female', 'zh-CN': '默认患者性别为女', 'zh-Hant': '預設病人性別為女' },
        'cfg.setting.zeroAr': { en: 'Allow Zero A/R', 'zh-CN': '允许零应收', 'zh-Hant': '允許零應收' },
        'cfg.setting.lockMedNotes': { en: 'Lock Medical Notes', 'zh-CN': '锁定病史记录', 'zh-Hant': '鎖定病史記錄' },
        'cfg.setting.modifyMedNotes': { en: 'Allow Modify Medical Notes', 'zh-CN': '允许修改病史', 'zh-Hant': '允許修改病史' },
        'cfg.setting.addMedTerm': { en: 'Add Medical Terms', 'zh-CN': '允许添加医学术语', 'zh-Hant': '允許新增醫學術語' },
        'cfg.setting.auditTrail': { en: 'Audit Trail', 'zh-CN': '审计追踪', 'zh-Hant': '稽核追蹤' },
        'cfg.setting.loginTimeout': { en: 'Login Timeout (min)', 'zh-CN': '登录超时（分钟）', 'zh-Hant': '登入逾時（分鐘）' },
        'cfg.setting.loginTimeoutHint': {
            en: '0 = disabled (no auto-logout). e.g. 60 = logout after 60 minutes idle.',
            'zh-CN': '0 = 关闭（不会自动登出）。例如 60 = 闲置 60 分钟后自动登出。',
            'zh-Hant': '0 = 關閉（不會自動登出）。例如 60 = 閒置 60 分鐘後自動登出。'
        },
        'cfg.setting.queueRefresh': { en: 'Queue Refresh Interval (s)', 'zh-CN': '队列刷新间隔（秒）', 'zh-Hant': '隊列重新整理間隔（秒）' },
        'cfg.setting.billPendingRefresh': { en: 'Bill Panel Refresh Interval (s)', 'zh-CN': '账单面板刷新间隔（秒）', 'zh-Hant': '帳單面板重新整理間隔（秒）' },
        'cfg.setting.billPendingRefreshHint': { en: 'Minimum 10 seconds recommended.', 'zh-CN': '建议最少 10 秒。', 'zh-Hant': '建議最少 10 秒。' },
        'cfg.setting.receiptHeader': { en: 'Receipt Header', 'zh-CN': '收据页眉', 'zh-Hant': '收據頁首' },
        'cfg.setting.receiptFooter': { en: 'Receipt Footer', 'zh-CN': '收据页脚', 'zh-Hant': '收據頁尾' },
        'cfg.setting.smtpEmail': { en: 'SMTP Email', 'zh-CN': 'SMTP 电邮', 'zh-Hant': 'SMTP 電郵' },
        'cfg.setting.smsConfig': { en: 'SMS Config', 'zh-CN': '短信配置', 'zh-Hant': '短訊設定' },
        'cfg.export.clinics': { en: 'Clinics', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'cfg.export.doctors': { en: 'Doctors', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'cfg.export.paymentMethods': { en: 'Payment Methods', 'zh-CN': '付款方式', 'zh-Hant': '付款方式' },
        'cfg.export.treatmentItems': { en: 'Treatment Items', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'cfg.export.patients': { en: 'Patients', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'cfg.export.templates': { en: 'Templates', 'zh-CN': '模板', 'zh-Hant': '範本' },
        'cfg.export.drugList': { en: 'Drug List', 'zh-CN': '药物清单', 'zh-Hant': '藥物清單' },
        'cfg.export.rxPhrases': { en: 'Rx Phrases', 'zh-CN': '处方短语', 'zh-Hant': '處方短語' },
        'cfg.export.programSettings': { en: 'Program Settings', 'zh-CN': '程序设置', 'zh-Hant': '程式設定' },
        'cfg.export.printSettings': { en: 'Print Settings', 'zh-CN': '打印设置', 'zh-Hant': '列印設定' },
        'cfg.export.consultations': { en: 'Consultations', 'zh-CN': '诊症记录', 'zh-Hant': '診症紀錄' },
        'cfg.export.prescriptions': { en: 'Prescriptions', 'zh-CN': '处方记录', 'zh-Hant': '處方紀錄' },
        'cfg.export.dentalCharts': { en: 'Dental Charts', 'zh-CN': '牙齿图表', 'zh-Hant': '牙齒圖表' },
        'cfg.export.patientDocs': { en: 'Patient Documents', 'zh-CN': '病人文件', 'zh-Hant': '病人文件' },
        'cfg.export.appointments': { en: 'Appointments', 'zh-CN': '预约', 'zh-Hant': '預約' },
        'cfg.export.bills': { en: 'Bills', 'zh-CN': '账单', 'zh-Hant': '帳單' },
        'cfg.export.payments': { en: 'Payments', 'zh-CN': '付款记录', 'zh-Hant': '付款紀錄' },
        'cfg.export.pendingItems': { en: 'Pending Bill Items', 'zh-CN': '待结项目', 'zh-Hant': '待結項目' },
        'cfg.export.photos': { en: 'Photos', 'zh-CN': '照片', 'zh-Hant': '相片' },
        'cfg.export.xrays': { en: 'X-rays', 'zh-CN': 'X 光片', 'zh-Hant': 'X 光片' },
        'cfg.export.auditTrail': { en: 'Audit Trail', 'zh-CN': '审计记录', 'zh-Hant': '稽核紀錄' },
        'cfg.export.taskStates': { en: 'Task States', 'zh-CN': '任务状态', 'zh-Hant': '任務狀態' },
        'cfg.export.users': { en: 'Users (no passwords)', 'zh-CN': '用户（不含密码）', 'zh-Hant': '使用者（不含密碼）' },
        'cfg.restore.title': { en: 'Restore from Backup', 'zh-CN': '从备份还原', 'zh-Hant': '從備份還原' },
        'cfg.restore.hint': { en: 'Upload a backup JSON file to restore. Existing rows with the same ID are updated; new rows are added (nothing is deleted). User accounts are skipped.', 'zh-CN': '上传备份 JSON 文件以还原。相同 ID 的现有记录将被更新，新记录将被添加（不会删除任何数据）。用户账户将被跳过。', 'zh-Hant': '上載備份 JSON 檔案以還原。相同 ID 的現有記錄將被更新，新記錄將被新增（不會刪除任何資料）。使用者帳戶將被略過。' },
        'cfg.restore.btn': { en: '♻ Restore data', 'zh-CN': '♻ 还原数据', 'zh-Hant': '♻ 還原資料' },
        'cfg.restore.noFile': { en: 'Choose a backup file first.', 'zh-CN': '请先选择备份文件。', 'zh-Hant': '請先選擇備份檔案。' },
        'cfg.restore.parseError': { en: 'Not a valid backup file.', 'zh-CN': '不是有效的备份文件。', 'zh-Hant': '不是有效的備份檔案。' },
        'cfg.restore.fileSummary': { en: 'Ready to restore: {T} tables, {R} rows', 'zh-CN': '准备还原：{T} 个数据表，{R} 行', 'zh-Hant': '準備還原：{T} 個資料表，{R} 列' },
        'cfg.restore.skipUsers': { en: 'Note: user accounts in this backup will NOT be restored (passwords are not stored in backups).', 'zh-CN': '注意：此备份中的用户账户将不会被还原（备份不含密码）。', 'zh-Hant': '注意：此備份中的使用者帳戶將不會被還原（備份不含密碼）。' },
        'cfg.restore.confirm': { en: 'Restore data from this backup?\n\nRows with matching IDs will be overwritten with the backup values. This cannot be undone — make a fresh backup first if unsure.', 'zh-CN': '从此备份还原数据？\n\n相同 ID 的记录将被备份中的值覆盖。此操作无法撤销 — 如不确定，请先做一次新备份。', 'zh-Hant': '從此備份還原資料？\n\n相同 ID 的記錄將被備份中的值覆蓋。此操作無法復原 — 如不確定，請先做一次新備份。' },
        'cfg.restore.start': { en: 'Restoring… please wait.', 'zh-CN': '正在还原…请稍候。', 'zh-Hant': '正在還原…請稍候。' },
        'cfg.restore.done': { en: 'Restore finished ({N} tables).', 'zh-CN': '还原完成（{N} 个数据表）。', 'zh-Hant': '還原完成（{N} 個資料表）。' },
        'cfg.restore.doneToast': { en: 'Restored {OK} rows, {ERR} errors.', 'zh-CN': '已还原 {OK} 行，{ERR} 个错误。', 'zh-Hant': '已還原 {OK} 列，{ERR} 個錯誤。' },
        'cfg.print.printerLabel': { en: 'Printer name / queue', 'zh-CN': '打印机名称 / 队列', 'zh-Hant': '印表機名稱 / 佇列' },
        'cfg.print.printerListAria': { en: 'Choose from printer list', 'zh-CN': '从打印机列表选择', 'zh-Hant': '從印表機清單選擇' },
        'cfg.print.selectPrinter': { en: '— Select printer —', 'zh-CN': '— 选择打印机 —', 'zh-Hant': '— 選擇印表機 —' },
        'cfg.print.customOption': { en: 'Custom (type below)…', 'zh-CN': '自定义（在下方输入）…', 'zh-Hant': '自訂（在下方輸入）…' },
        'cfg.print.printerPh': { en: 'Pick above or type any printer name…', 'zh-CN': '从上方选择或输入打印机名称…', 'zh-Hant': '從上方選擇或輸入印表機名稱…' },
        'cfg.print.refreshTitle': { en: 'Try to detect system printers', 'zh-CN': '尝试检测系统打印机', 'zh-Hant': '嘗試偵測系統印表機' },
        'cfg.print.refreshBtn': { en: '↻ Refresh', 'zh-CN': '↻ 刷新', 'zh-Hant': '↻ 重新整理' },
        'cfg.print.cantFind': { en: "Can't find your printer?", 'zh-CN': '找不到打印机？', 'zh-Hant': '找不到印表機？' },
        'cfg.print.hintHtml': {
            en: 'If it still doesn\'t appear, type the exact name from <strong>Windows Settings → Printers</strong>.',
            'zh-CN': '若仍未出现，请输入 <strong>Windows 设置 → 打印机</strong> 中的准确名称。',
            'zh-Hant': '若仍未出現，請輸入 <strong>Windows 設定 → 印表機</strong> 中的準確名稱。'
        },
        'cfg.print.paperSize': { en: 'Paper size', 'zh-CN': '纸张大小', 'zh-Hant': '紙張大小' },
        'cfg.print.paperA4': { en: 'A4', 'zh-CN': 'A4', 'zh-Hant': 'A4' },
        'cfg.print.paperA5': { en: 'A5', 'zh-CN': 'A5', 'zh-Hant': 'A5' },
        'cfg.print.paperLetter': { en: 'Letter', 'zh-CN': '信纸 (Letter)', 'zh-Hant': '信紙 (Letter)' },
        'cfg.print.paper80mm': { en: '80mm roll (receipt)', 'zh-CN': '80mm 卷纸（收据）', 'zh-Hant': '80mm 卷紙（收據）' },
        'cfg.print.paper50mm': { en: '50mm × 60mm (drug label)', 'zh-CN': '50mm × 60mm（药签）', 'zh-Hant': '50mm × 60mm（藥籤）' },
        'cfg.print.widthMm': { en: 'Width (mm)', 'zh-CN': '宽度（mm）', 'zh-Hant': '寬度（mm）' },
        'cfg.print.heightMm': { en: 'Height (mm)', 'zh-CN': '高度（mm）', 'zh-Hant': '高度（mm）' },
        'cfg.print.marginLeft': { en: 'Left margin (mm)', 'zh-CN': '左边距（mm）', 'zh-Hant': '左邊距（mm）' },
        'cfg.print.marginRight': { en: 'Right margin (mm)', 'zh-CN': '右边距（mm）', 'zh-Hant': '右邊距（mm）' },
        'cfg.print.marginTop': { en: 'Upper margin (mm)', 'zh-CN': '上边距（mm）', 'zh-Hant': '上邊距（mm）' },
        'cfg.print.marginBottom': { en: 'Lower margin (mm)', 'zh-CN': '下边距（mm）', 'zh-Hant': '下邊距（mm）' },
        'cfg.print.orientation': { en: 'Orientation', 'zh-CN': '方向', 'zh-Hant': '方向' },
        'cfg.print.portrait': { en: 'Portrait', 'zh-CN': '纵向', 'zh-Hant': '直向' },
        'cfg.print.landscape': { en: 'Landscape', 'zh-CN': '横向', 'zh-Hant': '橫向' },
        'cfg.print.scale': { en: 'Scale (%)', 'zh-CN': '缩放 (%)', 'zh-Hant': '縮放 (%)' },
        'cfg.print.copies': { en: 'Copies', 'zh-CN': '份数', 'zh-Hant': '份數' },
        'cfg.print.colorMode': { en: 'Colour mode', 'zh-CN': '颜色模式', 'zh-Hant': '顏色模式' },
        'cfg.print.color': { en: 'Colour', 'zh-CN': '彩色', 'zh-Hant': '彩色' },
        'cfg.print.grayscale': { en: 'Grayscale', 'zh-CN': '灰度', 'zh-Hant': '灰階' },
        'cfg.print.monochrome': { en: 'Monochrome', 'zh-CN': '黑白', 'zh-Hant': '黑白' },
        'cfg.print.fitToPage': { en: 'Fit content to page when printing', 'zh-CN': '打印时适应页面', 'zh-Hant': '列印時適應頁面' },
        'cfg.print.showHeader': { en: 'Show clinic header on document', 'zh-CN': '在文件上显示诊所页眉', 'zh-Hant': '在文件上顯示診所頁首' },
        'cfg.print.notesStaff': { en: 'Notes (staff only)', 'zh-CN': '备注（仅员工）', 'zh-Hant': '備註（僅員工）' },
        'cfg.print.notesPh': { en: 'Tray, duplex, driver hints…', 'zh-CN': '纸盒、双面、驱动提示…', 'zh-Hant': '紙盒、雙面、驅動提示…' },
        'cfg.print.sectionPrinterPaper': { en: 'Printer & paper', 'zh-CN': '打印机与纸张', 'zh-Hant': '印表機與紙張' },
        'cfg.print.sectionLogo': { en: 'Logo', 'zh-CN': '标志', 'zh-Hant': '標誌' },
        'cfg.print.sectionHeader': { en: 'Header', 'zh-CN': '页眉', 'zh-Hant': '頁首' },
        'cfg.print.sectionFonts': { en: 'Fonts', 'zh-CN': '字体', 'zh-Hant': '字體' },
        'cfg.print.sectionFootnote': { en: 'Footnote', 'zh-CN': '脚注', 'zh-Hant': '腳註' },
        'cfg.print.printerProfileLabel': { en: 'Printer profile', 'zh-CN': '打印机配置', 'zh-Hant': '印表機設定' },
        'cfg.print.printerProfilePh': { en: 'e.g. DOCUMENT-A4', 'zh-CN': '例如 DOCUMENT-A4', 'zh-Hant': '例如 DOCUMENT-A4' },
        'cfg.print.printerDeviceLabel': { en: 'Printer device', 'zh-CN': '打印机设备', 'zh-Hant': '印表機裝置' },
        'cfg.print.printLogo': { en: 'Print logo', 'zh-CN': '打印标志', 'zh-Hant': '列印標誌' },
        'cfg.print.logoBrowse': { en: 'Browse…', 'zh-CN': '浏览…', 'zh-Hant': '瀏覽…' },
        'cfg.print.logoLeft': { en: 'Logo left (mm)', 'zh-CN': '标志左 (mm)', 'zh-Hant': '標誌左 (mm)' },
        'cfg.print.logoTop': { en: 'Logo top (mm)', 'zh-CN': '标志上 (mm)', 'zh-Hant': '標誌上 (mm)' },
        'cfg.print.logoRight': { en: 'Logo right (mm)', 'zh-CN': '标志右 (mm)', 'zh-Hant': '標誌右 (mm)' },
        'cfg.print.logoBottom': { en: 'Logo bottom (mm)', 'zh-CN': '标志下 (mm)', 'zh-Hant': '標誌下 (mm)' },
        'cfg.print.printHeader': { en: 'Print header', 'zh-CN': '打印页眉', 'zh-Hant': '列印頁首' },
        'cfg.print.headerStyle': { en: 'Header style', 'zh-CN': '页眉样式', 'zh-Hant': '頁首樣式' },
        'cfg.print.headerFormA': { en: 'Form A', 'zh-CN': '表格 A', 'zh-Hant': '表格 A' },
        'cfg.print.headerFormB': { en: 'Form B', 'zh-CN': '表格 B', 'zh-Hant': '表格 B' },
        'cfg.print.headerSimple': { en: 'Simple', 'zh-CN': '简洁', 'zh-Hant': '簡潔' },
        'cfg.print.headerType': { en: 'Header type', 'zh-CN': '页眉类型', 'zh-Hant': '頁首類型' },
        'cfg.print.headerClinic': { en: 'Clinic header', 'zh-CN': '诊所页眉', 'zh-Hant': '診所頁首' },
        'cfg.print.headerDoctor': { en: 'Doctor header', 'zh-CN': '医生页眉', 'zh-Hant': '醫生頁首' },
        'cfg.print.fontHeader': { en: 'Header font', 'zh-CN': '页眉字体', 'zh-Hant': '頁首字體' },
        'cfg.print.fontQualification': { en: 'Qualification font', 'zh-CN': '资格字体', 'zh-Hant': '資格字體' },
        'cfg.print.fontAddress': { en: 'Address font', 'zh-CN': '地址字体', 'zh-Hant': '地址字體' },
        'cfg.print.fontDocTitle': { en: 'Document title font', 'zh-CN': '文件标题字体', 'zh-Hant': '文件標題字體' },
        'cfg.print.fontContent': { en: 'Content font', 'zh-CN': '内容字体', 'zh-Hant': '內容字體' },
        'cfg.print.fontFamily': { en: 'Font family', 'zh-CN': '字体', 'zh-Hant': '字體' },
        'cfg.print.fontSizePt': { en: 'Size (pt)', 'zh-CN': '大小 (pt)', 'zh-Hant': '大小 (pt)' },
        'cfg.print.fontBold': { en: 'Bold', 'zh-CN': '粗体', 'zh-Hant': '粗體' },
        'cfg.print.fontApply': { en: 'Apply', 'zh-CN': '应用', 'zh-Hant': '套用' },
        'cfg.print.footnotePh': { en: 'Footnote text for printed documents…', 'zh-CN': '打印文件脚注…', 'zh-Hant': '列印文件腳註…' },
        'cfg.print.returnBtn': { en: 'Return', 'zh-CN': '返回', 'zh-Hant': '返回' },
        'cfg.header.printSettings': { en: 'Print settings', 'zh-CN': '打印设置', 'zh-Hant': '列印設定' },
        'cfg.print.subHint': { en: 'Per-clinic printer, paper, and margins for each document type. Double-click a row to edit.', 'zh-CN': '每个诊所各文件类型的打印机、纸张和边距。双击行编辑。', 'zh-Hant': '每間診所各文件類型的印表機、紙張和邊距。雙擊列編輯。' },
        'cfg.print.selectClinicPh': { en: '— Select clinic —', 'zh-CN': '— 选择诊所 —', 'zh-Hant': '— 選擇診所 —' },
        'cfg.print.saveAllRows': { en: 'Save all rows', 'zh-CN': '保存全部', 'zh-Hant': '儲存全部' },
        'cfg.print.thDocType': { en: 'Type of document', 'zh-CN': '文件类型', 'zh-Hant': '文件類型' },
        'cfg.print.thPrinter': { en: 'Printer selected', 'zh-CN': '所选打印机', 'zh-Hant': '所選印表機' },
        'cfg.print.thPaper': { en: 'Paper size', 'zh-CN': '纸张大小', 'zh-Hant': '紙張大小' },
        'cfg.print.thMarginLeft': { en: 'Left margin', 'zh-CN': '左边距', 'zh-Hant': '左邊距' },
        'cfg.print.thMarginRight': { en: 'Right margin', 'zh-CN': '右边距', 'zh-Hant': '右邊距' },
        'cfg.print.thMarginTop': { en: 'Upper margin', 'zh-CN': '上边距', 'zh-Hant': '上邊距' },
        'cfg.print.thMarginBottom': { en: 'Lower margin', 'zh-CN': '下边距', 'zh-Hant': '下邊距' },
        'cfg.print.setupTitleDoc': { en: 'Print setup — {DOC}', 'zh-CN': '打印设置 — {DOC}', 'zh-Hant': '列印設定 — {DOC}' },
        'cfg.print.documentDoc': { en: 'Document: {DOC}', 'zh-CN': '文件：{DOC}', 'zh-Hant': '文件：{DOC}' },
        'cfg.btn.printSelectedN': { en: '🖨️ Print Selected ({N})', 'zh-CN': '🖨️ 打印所选 ({N})', 'zh-Hant': '🖨️ 列印所選 ({N})' },
        'cfg.msg.selectDoctorPrint': { en: 'Please select at least one doctor to print.', 'zh-CN': '请至少选择一位医生打印。', 'zh-Hant': '請至少選擇一位醫生列印。' },
        'cfg.msg.errorLoadDoctor': { en: 'Error loading doctor data.', 'zh-CN': '加载医生数据出错。', 'zh-Hant': '載入醫生資料出錯。' },
        'cfg.msg.allowPopupsPrint': { en: 'Allow popups to print.', 'zh-CN': '请允许弹出窗口以打印。', 'zh-Hant': '請允許彈出視窗以列印。' },
        'cfg.msg.activeClinicUpdated': { en: 'Active clinic updated to: {ID}', 'zh-CN': '活动诊所已更新为：{ID}', 'zh-Hant': '使用中診所已更新為：{ID}' },
        'cfg.msg.selectActiveClinicFirst': { en: 'Please select another clinic as active first.', 'zh-CN': '请先选择另一个诊所作为活动诊所。', 'zh-Hant': '請先選擇另一間診所作為使用中診所。' },
        'cfg.msg.clinicMarkedOperational': { en: 'Clinic marked as in operation.', 'zh-CN': '诊所已标记为营业中。', 'zh-Hant': '診所已標記為營業中。' },
        'cfg.msg.clinicMarkedInactive': { en: 'Clinic marked as not in operation.', 'zh-CN': '诊所已标记为未营业。', 'zh-Hant': '診所已標記為未營業。' },
        'cfg.msg.clinicIsActiveColumn': { en: 'Add an is_active (boolean) column to the clinics table to save operation status.', 'zh-CN': '请在 clinics 表添加 is_active（布尔）列以保存营业状态。', 'zh-Hant': '請在 clinics 表新增 is_active（布林）欄以儲存營業狀態。' },
        'cfg.msg.selectClinicPrint': { en: 'Please select at least one clinic to print.', 'zh-CN': '请至少选择一间诊所打印。', 'zh-Hant': '請至少選擇一間診所列印。' },
        'cfg.msg.errorLoadClinic': { en: 'Error loading clinic data.', 'zh-CN': '加载诊所数据出错。', 'zh-Hant': '載入診所資料出錯。' },
        'cfg.msg.nothingToSave': { en: 'Nothing to save.', 'zh-CN': '没有可保存的内容。', 'zh-Hant': '沒有可儲存的內容。' },
        'cfg.msg.printSettingsSaved': { en: 'Print settings saved for this clinic.', 'zh-CN': '此诊所的打印设置已保存。', 'zh-Hant': '此診所的列印設定已儲存。' },
        'cfg.msg.printSetupSaved': { en: 'Print setup saved.', 'zh-CN': '打印设置已保存。', 'zh-Hant': '列印設定已儲存。' },
        'cfg.msg.printersFound': { en: 'Found {SYS} system printer(s). {TOTAL} in list.', 'zh-CN': '找到 {SYS} 个系统打印机。列表共 {TOTAL} 个。', 'zh-Hant': '找到 {SYS} 個系統印表機。清單共 {TOTAL} 個。' },
        'cfg.msg.noSystemPrinters': { en: 'No system printers detected in this browser — use the dropdown history or type a custom name. ({N} saved name(s).)', 'zh-CN': '此浏览器未检测到系统打印机 — 请使用下拉历史或输入自定义名称。（已保存 {N} 个名称。）', 'zh-Hant': '此瀏覽器未偵測到系統印表機 — 請使用下拉清單歷史或輸入自訂名稱。（已儲存 {N} 個名稱。）' },
        'cfg.print.doc.bill': { en: 'Bill / Receipt', 'zh-CN': '账单 / 收据', 'zh-Hant': '帳單 / 收據' },
        'cfg.print.doc.drug_label': { en: 'Drug Label', 'zh-CN': '药签', 'zh-Hant': '藥籤' },
        'cfg.print.doc.letters': { en: 'Letters & Medical Documents', 'zh-CN': '信件与医疗文件', 'zh-Hant': '信件與醫療文件' },
        'cfg.print.doc.report': { en: 'Report', 'zh-CN': '报告', 'zh-Hant': '報告' },
        'cfg.print.doc.charting': { en: 'Patient Charting', 'zh-CN': '患者图表', 'zh-Hant': '患者圖表' },
        'cfg.print.doc.appointment': { en: 'Appointment List', 'zh-CN': '预约列表', 'zh-Hant': '預約清單' },
        'cfg.print.doc.today_appt': { en: 'Today Appointments', 'zh-CN': '今日预约', 'zh-Hant': '今日預約' },
        'cfg.print.doc.prescription': { en: 'Prescription / Rx', 'zh-CN': '处方', 'zh-Hant': '處方' },
        'cfg.print.doc.patient_export': { en: 'Patient Directory Export', 'zh-CN': '患者目录导出', 'zh-Hant': '患者名錄匯出' },
        'cfg.print.doc.treatment_notes': { en: 'Treatment Notes', 'zh-CN': '治疗记录', 'zh-Hant': '治療記錄' },

        'cfg.print.rpt.doctorTitle': { en: '👨‍⚕️ Doctor Information Report', 'zh-CN': '👨‍⚕️ 医生资料报告', 'zh-Hant': '👨‍⚕️ 醫生資料報告' },
        'cfg.print.rpt.clinicTitle': { en: '🏥 Clinic Information Report', 'zh-CN': '🏥 诊所资料报告', 'zh-Hant': '🏥 診所資料報告' },
        'cfg.print.rpt.generated': { en: 'Generated:', 'zh-CN': '生成时间：', 'zh-Hant': '產生時間：' },
        'cfg.print.rpt.doctorCode': { en: 'Doctor Code', 'zh-CN': '医生代码', 'zh-Hant': '醫生代碼' },
        'cfg.print.rpt.englishName': { en: 'English Name', 'zh-CN': '英文名称', 'zh-Hant': '英文名稱' },
        'cfg.print.rpt.chineseName': { en: 'Chinese Name', 'zh-CN': '中文名称', 'zh-Hant': '中文名稱' },
        'cfg.print.rpt.qualification': { en: 'Qualification', 'zh-CN': '资格', 'zh-Hant': '資格' },
        'cfg.print.rpt.qualificationEn': { en: 'Qualification (English)', 'zh-CN': '资格（英文）', 'zh-Hant': '資格（英文）' },
        'cfg.print.rpt.qualificationZh': { en: 'Qualification (Traditional Chinese)', 'zh-CN': '资格（繁体中文）', 'zh-Hant': '資格（繁體中文）' },
        'cfg.print.rpt.telephone': { en: 'Telephone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'cfg.print.rpt.email': { en: 'Email', 'zh-CN': '电邮', 'zh-Hant': '電郵' },
        'cfg.print.rpt.calendarColor': { en: 'Calendar Color', 'zh-CN': '日历颜色', 'zh-Hant': '日曆顏色' },
        'cfg.print.rpt.status': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'cfg.print.rpt.clinicCode': { en: 'Clinic Code', 'zh-CN': '诊所代码', 'zh-Hant': '診所代碼' },
        'cfg.print.rpt.address': { en: 'Address (English)', 'zh-CN': '地址（英文）', 'zh-Hant': '地址（英文）' },
        'cfg.print.rpt.addressChinese': { en: 'Address (Traditional Chinese)', 'zh-CN': '地址（繁体中文）', 'zh-Hant': '地址（繁體中文）' },
        'cfg.print.rpt.fax': { en: 'Fax', 'zh-CN': '传真', 'zh-Hant': '傳真' },
        'cfg.print.rpt.openingHours': { en: 'Opening Hours', 'zh-CN': '开门时间', 'zh-Hant': '開門時間' },
        'cfg.print.rpt.apptInterval': { en: 'Appointment Interval', 'zh-CN': '预约间隔', 'zh-Hant': '預約間隔' },
        'cfg.print.rpt.minutes': { en: 'minutes', 'zh-CN': '分钟', 'zh-Hant': '分鐘' },
        'cfg.print.rpt.windowDoctor': { en: 'Doctor Report', 'zh-CN': '医生报告', 'zh-Hant': '醫生報告' },
        'cfg.print.rpt.windowClinic': { en: 'Clinic Information', 'zh-CN': '诊所资料', 'zh-Hant': '診所資料' },

        'cfg.tpl.ph.patientNo': { en: 'Patient No', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'cfg.tpl.ph.patientName': { en: 'Patient Name', 'zh-CN': '患者姓名', 'zh-Hant': '病人姓名' },
        'cfg.tpl.ph.patientChineseName': { en: 'Patient Chinese Name', 'zh-CN': '患者中文名', 'zh-Hant': '病人中文名' },
        'cfg.tpl.ph.patientPhone': { en: 'Patient Phone', 'zh-CN': '患者电话', 'zh-Hant': '病人電話' },
        'cfg.tpl.ph.patientHkid': { en: 'Patient HKID', 'zh-CN': '患者身份证', 'zh-Hant': '病人身份證' },
        'cfg.tpl.ph.patientDob': { en: 'Patient DOB', 'zh-CN': '患者出生日期', 'zh-Hant': '病人出生日期' },
        'cfg.tpl.ph.patientEmail': { en: 'Patient Email', 'zh-CN': '患者电邮', 'zh-Hant': '病人電郵' },
        'cfg.tpl.ph.patientAddress': { en: 'Patient Address', 'zh-CN': '患者地址', 'zh-Hant': '病人地址' },
        'cfg.tpl.ph.patientGender': { en: 'Patient sex (Female / Male)', 'zh-CN': '患者性别（女 / 男）', 'zh-Hant': '病人性別（女 / 男）' },
        'cfg.tpl.ph.patientAge': { en: 'Patient age (e.g. 34Y)', 'zh-CN': '患者年龄（如 34Y）', 'zh-Hant': '病人年齡（如 34Y）' },
        'cfg.tpl.ph.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'cfg.tpl.ph.doctorCode': { en: 'Doctor Code', 'zh-CN': '医生代码', 'zh-Hant': '醫生代碼' },
        'cfg.tpl.ph.doctorEng': { en: 'Doctor (English line)', 'zh-CN': '医生（英文行）', 'zh-Hant': '醫生（英文行）' },
        'cfg.tpl.ph.doctorChi': { en: 'Doctor (Chinese line)', 'zh-CN': '医生（中文行）', 'zh-Hant': '醫生（中文行）' },
        'cfg.tpl.ph.clinic': { en: 'Clinic name (English)', 'zh-CN': '诊所名称（英文）', 'zh-Hant': '診所名稱（英文）' },
        'cfg.tpl.ph.clinicNameChi': { en: 'Clinic name (Traditional Chinese)', 'zh-CN': '诊所名称（繁体中文）', 'zh-Hant': '診所名稱（繁體中文）' },
        'cfg.tpl.ph.clinicAddress': { en: 'Clinic address (English)', 'zh-CN': '诊所地址（英文）', 'zh-Hant': '診所地址（英文）' },
        'cfg.tpl.ph.clinicAddressChi': { en: 'Clinic address (Traditional Chinese)', 'zh-CN': '诊所地址（繁体中文）', 'zh-Hant': '診所地址（繁體中文）' },
        'cfg.tpl.ph.clinicTel': { en: 'Clinic Tel', 'zh-CN': '诊所电话', 'zh-Hant': '診所電話' },
        'cfg.tpl.ph.clinicFax': { en: 'Clinic Fax', 'zh-CN': '诊所传真', 'zh-Hant': '診所傳真' },
        'cfg.tpl.sample.clinicFax': { en: '2345 6788', 'zh-CN': '2345 6788', 'zh-Hant': '2345 6788' },
        'cfg.tpl.ph.date': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'cfg.tpl.ph.dateLong': { en: 'Date (04 June, 2026)', 'zh-CN': '日期（04 June, 2026）', 'zh-Hant': '日期（04 June, 2026）' },
        'cfg.tpl.ph.time': { en: 'Time', 'zh-CN': '时间', 'zh-Hant': '時間' },
        'cfg.tpl.ph.timeOfDayEn': { en: 'Time of day (English)', 'zh-CN': '时段（英文）', 'zh-Hant': '時段（英文）' },
        'cfg.tpl.ph.timeOfDayChi': { en: 'Time of day (Chinese)', 'zh-CN': '时段（中文）', 'zh-Hant': '時段（中文）' },
        'cfg.tpl.ph.patientNameUpper': { en: 'Patient name (UPPERCASE)', 'zh-CN': '患者姓名（大写）', 'zh-Hant': '病人姓名（大寫）' },
        'cfg.tpl.ph.doctorQual': { en: 'Doctor qualification (English)', 'zh-CN': '医生资格（英文）', 'zh-Hant': '醫生資格（英文）' },
        'cfg.tpl.ph.doctorQualChi': { en: 'Doctor qualification (Traditional Chinese)', 'zh-CN': '医生资格（繁体中文）', 'zh-Hant': '醫生資格（繁體中文）' },
        'cfg.tpl.ph.receiptNo': { en: 'Receipt No', 'zh-CN': '收据编号', 'zh-Hant': '收據編號' },
        'cfg.tpl.ph.total': { en: 'Total', 'zh-CN': '合计', 'zh-Hant': '合計' },
        'cfg.tpl.phGroup.patient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'cfg.tpl.phGroup.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'cfg.tpl.phGroup.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'cfg.tpl.phGroup.dateTime': { en: 'Date & time', 'zh-CN': '日期与时间', 'zh-Hant': '日期與時間' },
        'cfg.tpl.phGroup.billing': { en: 'Billing / receipt', 'zh-CN': '账单 / 收据', 'zh-Hant': '帳單 / 收據' },
        'cfg.tpl.phGroup.sickLeave': { en: 'Sick leave (date range)', 'zh-CN': '病假（日期范围）', 'zh-Hant': '病假（日期範圍）' },
        'cfg.tpl.phGroup.sickLeaveNote': {
            en: 'Filled from Consultation → Forms/Letters when the Sick Leave template is selected (From / To date pickers).',
            'zh-CN': '在诊症 → 表格/信件 选择病假模板时，由「由 / 至」日期选择器填入。',
            'zh-Hant': '在診症 → 表格/信件 選擇病假範本時，由「由 / 至」日期選擇器填入。'
        },
        'cfg.tpl.ph.sickLeaveFrom': { en: 'Sick leave from (YYYY-MM-DD)', 'zh-CN': '病假开始', 'zh-Hant': '病假開始' },
        'cfg.tpl.ph.sickLeaveTo': { en: 'Sick leave to (YYYY-MM-DD)', 'zh-CN': '病假结束', 'zh-Hant': '病假結束' },
        'cfg.tpl.ph.sickLeaveFromLong': { en: 'Sick leave from (long)', 'zh-CN': '病假开始（长格式）', 'zh-Hant': '病假開始（長格式）' },
        'cfg.tpl.ph.sickLeaveToLong': { en: 'Sick leave to (long)', 'zh-CN': '病假结束（长格式）', 'zh-Hant': '病假結束（長格式）' },
        'cfg.tpl.ph.sickLeaveDays': { en: 'Sick leave days (inclusive)', 'zh-CN': '病假天数（含首尾）', 'zh-Hant': '病假天數（含首尾）' },
        'cfg.tpl.ph.sickLeavePeriodEn': { en: 'Sick leave period (English)', 'zh-CN': '病假期间（英文）', 'zh-Hant': '病假期間（英文）' },
        'cfg.tpl.ph.sickLeavePeriodChi': { en: 'Sick leave period (Chinese)', 'zh-CN': '病假期间（中文）', 'zh-Hant': '病假期間（中文）' },
        'cfg.tpl.ph.sickLeaveFromDdmm': { en: 'Sick leave from (DD/MM/YYYY)', 'zh-CN': '病假开始（日/月/年）', 'zh-Hant': '病假開始（日/月/年）' },
        'cfg.tpl.ph.sickLeaveToDdmm': { en: 'Sick leave to (DD/MM/YYYY)', 'zh-CN': '病假结束（日/月/年）', 'zh-Hant': '病假結束（日/月/年）' },
        'cfg.tpl.ph.sickLeaveDiagnosis': { en: 'Diagnosis ({diagnosis} in body)', 'zh-CN': '诊断（证书内 {diagnosis}）', 'zh-Hant': '診斷（證書內 {diagnosis}）' },
        'cfg.tpl.ph.patientChineseNameSpaced': { en: 'Patient Chinese name (spaced)', 'zh-CN': '患者中文名（逐字间隔）', 'zh-Hant': '病人中文名（逐字間隔）' },
        'cfg.tpl.phGroup.referral': { en: 'Referral letter (type in document)', 'zh-CN': '转介信（在文档内填写）', 'zh-Hant': '轉介信（在文件內填寫）' },
        'cfg.tpl.phGroup.referralNote': {
            en: 'Edit {referred_to}, {diagnosis}, and {remarks} in the letter body. Doctor signature lines use the letterhead footer ({doctor_eng}, {doctor_chi}, {doctor_qualification}, {doctor_qualification_chi}).',
            'zh-CN': '在信件正文中编辑 {referred_to}、{diagnosis} 和 {remarks}。医生签署栏使用信头页脚（{doctor_eng}、{doctor_chi}、{doctor_qualification}、{doctor_qualification_chi}）。',
            'zh-Hant': '在信件正文中編輯 {referred_to}、{diagnosis} 和 {remarks}。醫生簽署欄使用信頭頁腳（{doctor_eng}、{doctor_chi}、{doctor_qualification}、{doctor_qualification_chi}）。'
        },
        'cfg.tpl.ph.referredTo': { en: 'Referred-to doctor / recipient', 'zh-CN': '转介医生 / 收件人', 'zh-Hant': '轉介醫生 / 收件人' },
        'cfg.tpl.ph.referralDiagnosis': { en: 'Diagnosis ({diagnosis} in body)', 'zh-CN': '诊断（正文 {diagnosis}）', 'zh-Hant': '診斷（正文 {diagnosis}）' },
        'cfg.tpl.ph.referralRemarks': { en: 'Remarks ({remarks} in body)', 'zh-CN': '备注（正文 {remarks}）', 'zh-Hant': '備註（正文 {remarks}）' },
        'cfg.tpl.phGroup.letterhead': { en: 'Letterhead (header/footer)', 'zh-CN': '信头（页眉/页脚）', 'zh-Hant': '信頭（頁首/頁尾）' },
        'cfg.tpl.phGroup.letterheadNote': {
            en: 'Use in Clinic letterhead section below. Same tags can appear in document body.',
            'zh-CN': '用于下方诊所信头。正文也可使用相同标签。',
            'zh-Hant': '用於下方診所信頭。正文亦可使用相同標籤。'
        },
        'cfg.tpl.placeholderRefTitle': { en: 'Available placeholders (by group)', 'zh-CN': '可用占位符（分组）', 'zh-Hant': '可用佔位符（分組）' },
        'cfg.tpl.placeholderRefHint': {
            en: 'Copy tags into templates. When staff generate a document, each tag is replaced with live patient, doctor, and clinic data (English and Traditional Chinese where applicable).',
            'zh-CN': '将标签复制到模板中。员工生成文件时，各标签会替换为患者、医生及诊所的实际资料（适用时含中英文）。',
            'zh-Hant': '將標籤複製到範本中。員工產生文件時，各標籤會替換為病人、醫生及診所的實際資料（適用時含中英文）。'
        },
        'cfg.tpl.placeholderRefFoot': {
            en: 'Click a header/footer or template editor first, then click any tag to insert at the cursor.',
            'zh-CN': '先点击页眉/页脚或模板编辑器，再点击标签即可在光标处插入。',
            'zh-Hant': '先點擊頁首/頁尾或範本編輯器，再點擊標籤即可在游標處插入。'
        },
        'cfg.tpl.letterheadPhHint': {
            en: 'Click inside Header or Footer, then click a tag below (or use the list at the top of this page).',
            'zh-CN': '先点击页眉或页脚编辑区，再点击下方标签（也可使用页面上方的占位符列表）。',
            'zh-Hant': '先點擊頁首或頁尾編輯區，再點擊下方標籤（亦可使用頁面上方的佔位符列表）。'
        },
        'cfg.tpl.openEditorToInsert': {
            en: 'Click inside the letterhead Header/Footer or open Add/Edit Template, then click a placeholder.',
            'zh-CN': '请先点击信头页眉/页脚，或打开新增/编辑模板，再点击占位符插入。',
            'zh-Hant': '請先點擊信頭頁首/頁尾，或開啟新增/編輯範本，再點擊佔位符插入。'
        },
        'cfg.form.qualificationChinese': { en: 'Qualification (Traditional Chinese)', 'zh-CN': '资格（繁体中文）', 'zh-Hant': '資格（繁體中文）' },
        'cfg.form.ph.qualificationZh': { en: 'e.g. 香港大學牙科醫學士', 'zh-CN': '例如 香港大学牙医学士', 'zh-Hant': '例如 香港大學牙科醫學士' },
        'cfg.form.qualRowsHint': {
            en: 'Add one row per qualification line (shown on letters and documents).',
            'zh-CN': '每条资格占一行（用于信件与文件）。',
            'zh-Hant': '每條資格佔一行（用於信件與文件）。'
        },
        'cfg.form.qualAddRow': { en: '+ Add row', 'zh-CN': '+ 添加一行', 'zh-Hant': '+ 新增一行' },
        'cfg.form.qualRemoveRow': { en: 'Remove row', 'zh-CN': '删除此行', 'zh-Hant': '刪除此行' },
        'cfg.msg.doctorQualZhColumn': {
            en: 'Could not save Traditional Chinese qualification. Run supabase/doctors_qualification_chinese.sql in Supabase, then try again.',
            'zh-CN': '无法保存繁体中文资格。请在 Supabase 运行 supabase/doctors_qualification_chinese.sql 后重试。',
            'zh-Hant': '無法儲存繁體中文資格。請在 Supabase 執行 supabase/doctors_qualification_chinese.sql 後再試。'
        },
        'cfg.tpl.seed.simpleReceipt': { en: 'Simple Receipt', 'zh-CN': '简易收据', 'zh-Hant': '簡易收據' },
        'cfg.tpl.seed.letterOfAttendance': { en: 'Letter of Attendance', 'zh-CN': '到诊证明信', 'zh-Hant': '到診證明信' },
        'cfg.tpl.seed.sickLeave': { en: 'Sick Leave Certificate', 'zh-CN': '病假证明书', 'zh-Hant': '病假證明書' },
        'cfg.tpl.seed.referralLetter': { en: 'Referral Letter', 'zh-CN': '转介信', 'zh-Hant': '轉介信' },
        'cfg.tpl.seed.prescriptionHeader': { en: 'Prescription Header', 'zh-CN': '处方页眉', 'zh-Hant': '處方頁首' },
        'cfg.tpl.seed.consentStarter': { en: 'Consent Form Starter', 'zh-CN': '同意书模板', 'zh-Hant': '同意書範本' },
        'cfg.tpl.seed.simpleReceiptHtml': {
            en: '<h3 style="margin:0 0 10px;">Receipt</h3><div>Date: {date}</div><div>Receipt No: {receipt_no}</div><hr style="margin:12px 0;"><div>Patient: {patient_name} ({patient_no})</div><div>Doctor: {doctor_name}</div><div style="margin-top:12px;font-weight:700;">Total: {total_amount}</div>',
            'zh-CN': '<h3 style="margin:0 0 10px;">收据</h3><div>日期：{date}</div><div>收据编号：{receipt_no}</div><hr style="margin:12px 0;"><div>患者：{patient_name}（{patient_no}）</div><div>医生：{doctor_name}</div><div style="margin-top:12px;font-weight:700;">合计：{total_amount}</div>',
            'zh-Hant': '<h3 style="margin:0 0 10px;">收據</h3><div>日期：{date}</div><div>收據編號：{receipt_no}</div><hr style="margin:12px 0;"><div>病人：{patient_name}（{patient_no}）</div><div>醫生：{doctor_name}</div><div style="margin-top:12px;font-weight:700;">合計：{total_amount}</div>'
        },
        'cfg.tpl.seed.prescriptionHeaderHtml': {
            en: '<h3 style="margin:0 0 10px;">Prescription</h3><div>Date: {date}</div><div>Patient: {patient_name} ({patient_no})</div><div>Doctor: {doctor_name}</div><hr style="margin:12px 0;"><div>Rx:</div>',
            'zh-CN': '<h3 style="margin:0 0 10px;">处方</h3><div>日期：{date}</div><div>患者：{patient_name}（{patient_no}）</div><div>医生：{doctor_name}</div><hr style="margin:12px 0;"><div>处方：</div>',
            'zh-Hant': '<h3 style="margin:0 0 10px;">處方</h3><div>日期：{date}</div><div>病人：{patient_name}（{patient_no}）</div><div>醫生：{doctor_name}</div><hr style="margin:12px 0;"><div>處方：</div>'
        },
        'cfg.tpl.seed.consentStarterHtml': {
            en: '<h3 style="margin:0 0 10px;">Consent Form</h3><p>Patient: <strong>{patient_name}</strong> ({patient_no})</p><p>Date: {date}</p><p>Doctor: {doctor_name}</p><hr><p>Consent content...</p>',
            'zh-CN': '<h3 style="margin:0 0 10px;">同意书</h3><p>患者：<strong>{patient_name}</strong>（{patient_no}）</p><p>日期：{date}</p><p>医生：{doctor_name}</p><hr><p>同意书内容…</p>',
            'zh-Hant': '<h3 style="margin:0 0 10px;">同意書</h3><p>病人：<strong>{patient_name}</strong>（{patient_no}）</p><p>日期：{date}</p><p>醫生：{doctor_name}</p><hr><p>同意書內容…</p>'
        },
        'cfg.tpl.seed.letterOfAttendanceHtml': {
            en: '<div data-conforms-skip-footer="1" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;"><div style="text-align:center;margin:20px 0 24px;font-size:15px;">{date_long}</div><p style="margin:0 0 14px;font-size:15px;"><em><strong>To Whom It May Concern</strong></em></p><p style="margin:0 0 10px;line-height:1.6;font-size:15px;">This is to certify that <strong>{patient_name_upper}</strong> attended the clinic today</p><p style="margin:0 0 10px;line-height:1.6;font-size:15px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">茲證明<strong>{patient_chinese_name}</strong>於{time_of_day_chi}到本診所求診。</p><p style="margin:0 0 24px;line-height:1.6;font-size:15px;">during the {time_of_day_en}.</p><div style="margin-top:72px;max-width:400px;"><div style="border-bottom:1.5px solid #334155;height:24px;margin-bottom:10px;"></div><div style="font-size:16px;font-weight:700;line-height:1.3;">{doctor_eng}</div><div style="margin-top:4px;font-size:16px;font-weight:700;line-height:1.3;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_chi}</div><div style="margin-top:8px;font-size:13px;font-weight:700;letter-spacing:.2px;">{doctor_qualification}</div><div style="margin-top:4px;font-size:13px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_qualification_chi}</div></div></div>',
            'zh-CN': '<div data-conforms-skip-footer="1" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;"><div style="text-align:center;margin:20px 0 24px;font-size:15px;">{date_long}</div><p style="margin:0 0 14px;font-size:15px;"><em><strong>To Whom It May Concern</strong></em></p><p style="margin:0 0 10px;line-height:1.6;font-size:15px;">This is to certify that <strong>{patient_name_upper}</strong> attended the clinic today</p><p style="margin:0 0 10px;line-height:1.6;font-size:15px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">茲證明<strong>{patient_chinese_name}</strong>於{time_of_day_chi}到本診所求診。</p><p style="margin:0 0 24px;line-height:1.6;font-size:15px;">during the {time_of_day_en}.</p><div style="margin-top:72px;max-width:400px;"><div style="border-bottom:1.5px solid #334155;height:24px;margin-bottom:10px;"></div><div style="font-size:16px;font-weight:700;line-height:1.3;">{doctor_eng}</div><div style="margin-top:4px;font-size:16px;font-weight:700;line-height:1.3;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_chi}</div><div style="margin-top:8px;font-size:13px;font-weight:700;letter-spacing:.2px;">{doctor_qualification}</div><div style="margin-top:4px;font-size:13px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_qualification_chi}</div></div></div>',
            'zh-Hant': '<div data-conforms-skip-footer="1" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;"><div style="text-align:center;margin:20px 0 24px;font-size:15px;">{date_long}</div><p style="margin:0 0 14px;font-size:15px;"><em><strong>To Whom It May Concern</strong></em></p><p style="margin:0 0 10px;line-height:1.6;font-size:15px;">This is to certify that <strong>{patient_name_upper}</strong> attended the clinic today</p><p style="margin:0 0 10px;line-height:1.6;font-size:15px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">茲證明<strong>{patient_chinese_name}</strong>於{time_of_day_chi}到本診所求診。</p><p style="margin:0 0 24px;line-height:1.6;font-size:15px;">during the {time_of_day_en}.</p><div style="margin-top:72px;max-width:400px;"><div style="border-bottom:1.5px solid #334155;height:24px;margin-bottom:10px;"></div><div style="font-size:16px;font-weight:700;line-height:1.3;">{doctor_eng}</div><div style="margin-top:4px;font-size:16px;font-weight:700;line-height:1.3;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_chi}</div><div style="margin-top:8px;font-size:13px;font-weight:700;letter-spacing:.2px;">{doctor_qualification}</div><div style="margin-top:4px;font-size:13px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_qualification_chi}</div></div></div>'
        },
        'cfg.tpl.seed.sickLeaveHtml': {
            en: '<div data-conforms-sick-leave="1" data-conforms-skip-footer="1" class="con-sick-leave-doc" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;font-size:15px;line-height:1.65;"><div style="text-align:right;margin:16px 0 20px;">{date_long}</div><p style="margin:0 0 14px;"><em><strong>To Whom It May Concern</strong></em></p><p style="margin:0 0 6px;">This is to certify that <strong>{patient_name_upper}</strong> is suffering from</p><p style="margin:0 0 6px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">茲　證　明　{patient_chinese_name_spaced}　因　患　上</p><p data-conforms-sick-dx="1" style="margin:14px 0;text-align:center;font-style:italic;font-size:15px;">{diagnosis}</p><p style="margin:0 0 6px;">is unfit for work and is recommended <strong>{sick_leave_days}</strong> day(s) sick leave</p><p style="margin:0 0 6px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">故　不　宜　工　作　及　需　要　病　假　休　息　<strong>{sick_leave_days}</strong>　天</p><p style="margin:0 0 6px;">from <strong>{sick_leave_from_ddmm}</strong> to <strong>{sick_leave_to_ddmm}</strong> inclusive.</p><p style="margin:0 0 20px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">由　<strong>{sick_leave_from_ddmm}</strong>　至　<strong>{sick_leave_to_ddmm}</strong>　止。</p><div style="margin-top:72px;max-width:400px;"><div style="border-bottom:1.5px solid #334155;height:24px;margin-bottom:10px;"></div><div style="font-size:16px;font-weight:700;line-height:1.3;">{doctor_eng}</div><div style="margin-top:4px;font-size:16px;font-weight:700;line-height:1.3;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_chi}</div><div style="margin-top:8px;font-size:13px;font-weight:700;letter-spacing:.2px;">{doctor_qualification}</div><div style="margin-top:4px;font-size:13px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_qualification_chi}</div></div></div>',
            'zh-CN': '<div data-conforms-sick-leave="1" data-conforms-skip-footer="1" class="con-sick-leave-doc" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;font-size:15px;line-height:1.65;"><div style="text-align:right;margin:16px 0 20px;">{date_long}</div><p style="margin:0 0 14px;"><em><strong>To Whom It May Concern</strong></em></p><p style="margin:0 0 6px;">This is to certify that <strong>{patient_name_upper}</strong> is suffering from</p><p style="margin:0 0 6px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">茲　證　明　{patient_chinese_name_spaced}　因　患　上</p><p data-conforms-sick-dx="1" style="margin:14px 0;text-align:center;font-style:italic;font-size:15px;">{diagnosis}</p><p style="margin:0 0 6px;">is unfit for work and is recommended <strong>{sick_leave_days}</strong> day(s) sick leave</p><p style="margin:0 0 6px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">故　不　宜　工　作　及　需　要　病　假　休　息　<strong>{sick_leave_days}</strong>　天</p><p style="margin:0 0 6px;">from <strong>{sick_leave_from_ddmm}</strong> to <strong>{sick_leave_to_ddmm}</strong> inclusive.</p><p style="margin:0 0 20px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">由　<strong>{sick_leave_from_ddmm}</strong>　至　<strong>{sick_leave_to_ddmm}</strong>　止。</p><div style="margin-top:72px;max-width:400px;"><div style="border-bottom:1.5px solid #334155;height:24px;margin-bottom:10px;"></div><div style="font-size:16px;font-weight:700;line-height:1.3;">{doctor_eng}</div><div style="margin-top:4px;font-size:16px;font-weight:700;line-height:1.3;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_chi}</div><div style="margin-top:8px;font-size:13px;font-weight:700;letter-spacing:.2px;">{doctor_qualification}</div><div style="margin-top:4px;font-size:13px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_qualification_chi}</div></div></div>',
            'zh-Hant': '<div data-conforms-sick-leave="1" data-conforms-skip-footer="1" class="con-sick-leave-doc" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;font-size:15px;line-height:1.65;"><div style="text-align:right;margin:16px 0 20px;">{date_long}</div><p style="margin:0 0 14px;"><em><strong>To Whom It May Concern</strong></em></p><p style="margin:0 0 6px;">This is to certify that <strong>{patient_name_upper}</strong> is suffering from</p><p style="margin:0 0 6px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">茲　證　明　{patient_chinese_name_spaced}　因　患　上</p><p data-conforms-sick-dx="1" style="margin:14px 0;text-align:center;font-style:italic;font-size:15px;">{diagnosis}</p><p style="margin:0 0 6px;">is unfit for work and is recommended <strong>{sick_leave_days}</strong> day(s) sick leave</p><p style="margin:0 0 6px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">故　不　宜　工　作　及　需　要　病　假　休　息　<strong>{sick_leave_days}</strong>　天</p><p style="margin:0 0 6px;">from <strong>{sick_leave_from_ddmm}</strong> to <strong>{sick_leave_to_ddmm}</strong> inclusive.</p><p style="margin:0 0 20px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">由　<strong>{sick_leave_from_ddmm}</strong>　至　<strong>{sick_leave_to_ddmm}</strong>　止。</p><div style="margin-top:72px;max-width:400px;"><div style="border-bottom:1.5px solid #334155;height:24px;margin-bottom:10px;"></div><div style="font-size:16px;font-weight:700;line-height:1.3;">{doctor_eng}</div><div style="margin-top:4px;font-size:16px;font-weight:700;line-height:1.3;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_chi}</div><div style="margin-top:8px;font-size:13px;font-weight:700;letter-spacing:.2px;">{doctor_qualification}</div><div style="margin-top:4px;font-size:13px;font-family:\'Joyful CJK Rare Serif\',\'Joyful CJK Serif\',serif;">{doctor_qualification_chi}</div></div></div>'
        },
        'cfg.tpl.seed.referralLetterHtml': {
            en: '<div data-conforms-referral="1" data-conforms-referral-v="2" class="con-referral-letter-doc" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;font-size:15px;line-height:1.65;"><p style="margin:0 0 24px;text-align:right;">Date: {date_long}</p><p style="margin:0 0 20px;">Dear {referred_to} ,</p><p style="margin:0 0 20px;">Re: {patient_name_upper} ({patient_chinese_name}), {patient_gender} / {patient_age}</p><p style="margin:0 0 20px;">Please kindly see the above named patient who is suffering from {diagnosis} .</p><p style="margin:0 0 28px;">Please kindly give your expert management.</p><p style="margin:0 0 8px;">Remarks:</p><p data-conforms-ref-remarks="1" style="margin:0 0 28px;min-height:72px;white-space:pre-wrap;"><br><br><br>{remarks}</p><p style="margin:0;">Regards,</p></div>',
            'zh-CN': '<div data-conforms-referral="1" data-conforms-referral-v="2" class="con-referral-letter-doc" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;font-size:15px;line-height:1.65;"><p style="margin:0 0 24px;text-align:right;">Date: {date_long}</p><p style="margin:0 0 20px;">Dear {referred_to} ,</p><p style="margin:0 0 20px;">Re: {patient_name_upper} ({patient_chinese_name}), {patient_gender} / {patient_age}</p><p style="margin:0 0 20px;">Please kindly see the above named patient who is suffering from {diagnosis} .</p><p style="margin:0 0 28px;">Please kindly give your expert management.</p><p style="margin:0 0 8px;">Remarks:</p><p data-conforms-ref-remarks="1" style="margin:0 0 28px;min-height:72px;white-space:pre-wrap;"><br><br><br>{remarks}</p><p style="margin:0;">Regards,</p></div>',
            'zh-Hant': '<div data-conforms-referral="1" data-conforms-referral-v="2" class="con-referral-letter-doc" style="font-family:Georgia,\'Times New Roman\',Times,serif;color:#1a1a1a;font-size:15px;line-height:1.65;"><p style="margin:0 0 24px;text-align:right;">Date: {date_long}</p><p style="margin:0 0 20px;">Dear {referred_to} ,</p><p style="margin:0 0 20px;">Re: {patient_name_upper} ({patient_chinese_name}), {patient_gender} / {patient_age}</p><p style="margin:0 0 20px;">Please kindly see the above named patient who is suffering from {diagnosis} .</p><p style="margin:0 0 28px;">Please kindly give your expert management.</p><p style="margin:0 0 8px;">Remarks:</p><p data-conforms-ref-remarks="1" style="margin:0 0 28px;min-height:72px;white-space:pre-wrap;"><br><br><br>{remarks}</p><p style="margin:0;">Regards,</p></div>'
        },
        'cfg.tpl.typeReceipt': { en: 'Receipt', 'zh-CN': '收据', 'zh-Hant': '收據' },
        'cfg.tpl.typePrescription': { en: 'Prescription', 'zh-CN': '处方', 'zh-Hant': '處方' },
        'cfg.tpl.typeConsent': { en: 'Consent form', 'zh-CN': '同意书', 'zh-Hant': '同意書' },
        'cfg.tpl.typeReport': { en: 'Report / letter', 'zh-CN': '报告 / 信件', 'zh-Hant': '報告 / 信件' },

        'appt.today.noToday': { en: 'No appointments today', 'zh-CN': '今天没有预约', 'zh-Hant': '今天沒有預約' },
        'appt.today.noFiltered': { en: 'No appointments for the selected doctors', 'zh-CN': '所选医生没有预约', 'zh-Hant': '所選醫生沒有預約' },
        'appt.today.countOne': { en: '1 appointment', 'zh-CN': '1 个预约', 'zh-Hant': '1 個預約' },
        'appt.today.countN': { en: '{N} appointments', 'zh-CN': '{N} 个预约', 'zh-Hant': '{N} 個預約' },
        'appt.ar.recordCountOne': { en: '1 record', 'zh-CN': '1 条记录', 'zh-Hant': '1 筆紀錄' },
        'appt.ar.recordCountN': { en: '{N} records', 'zh-CN': '{N} 条记录', 'zh-Hant': '{N} 筆紀錄' },
        'appt.ar.sectionUpcoming': { en: '🗓 Upcoming ({N})', 'zh-CN': '🗓 即将到来 ({N})', 'zh-Hant': '🗓 即將到來 ({N})' },
        'appt.ar.sectionPast': { en: '📋 Past Records ({N})', 'zh-CN': '📋 过去记录 ({N})', 'zh-Hant': '📋 過去紀錄 ({N})' },
        'appt.ar.editTitle': { en: 'Book a new visit / edit upcoming', 'zh-CN': '预约新诊 / 编辑即将到来', 'zh-Hant': '預約新診 / 編輯即將到來' },
        'appt.badge.newWalkin': { en: 'NEW', 'zh-CN': '新', 'zh-Hant': '新' },

        'con.rx.addDrugHint': {
            en: 'Type to search the Drug Book — dose, frequency and days fill in automatically.',
            'zh-CN': '输入以搜索药物手册 — 剂量、频次及天数会自动填入。',
            'zh-Hant': '輸入以搜尋藥物手冊 — 劑量、次數及天數會自動填入。'
        },
        'con.rx.btnAddDrugLine': { en: '+ Add drug', 'zh-CN': '+ 添加药品', 'zh-Hant': '+ 新增藥物' },
        'con.rx.savedLists': { en: 'Saved lists', 'zh-CN': '已存清单', 'zh-Hant': '已存清單' },
        'con.rx.savedListsTitle': { en: 'Pick a saved multi-drug list', 'zh-CN': '选择已保存的多药清单', 'zh-Hant': '選擇已儲存的多藥清單' },
        'con.rx.saveAsList': { en: 'Save draft as list…', 'zh-CN': '将草稿存为清单…', 'zh-Hant': '將草稿存為清單…' },
        'con.rx.saveAsListTitle': { en: 'Remember this combination under a name', 'zh-CN': '以名称保存此组合', 'zh-Hant': '以名稱儲存此組合' },
        'con.rx.savePrescription': { en: 'Save prescription', 'zh-CN': '保存处方', 'zh-Hant': '儲存處方' },
        'con.rx.savePrescriptionReplace': {
            en: 'Save changes',
            'zh-CN': '保存修改',
            'zh-Hant': '儲存修改'
        },
        'con.rx.saving': { en: 'Saving…', 'zh-CN': '保存中…', 'zh-Hant': '儲存中…' },
        'con.rx.editingTitle': { en: 'Editing prescription · {DATE}', 'zh-CN': '编辑处方 · {DATE}', 'zh-Hant': '編輯處方 · {DATE}' },
        'con.rx.unsaved': { en: 'Unsaved', 'zh-CN': '未保存', 'zh-Hant': '未儲存' },
        'con.rx.dateTitle': { en: 'Prescription date', 'zh-CN': '处方日期', 'zh-Hant': '處方日期' },
        'con.rx.doctorMissing': { en: 'Select doctor ↑', 'zh-CN': '请选择医生 ↑', 'zh-Hant': '請選擇醫生 ↑' },
        'con.rx.doctorChipTitle': {
            en: 'Prescribing doctor — change it with the consultation doctor picker',
            'zh-CN': '开方医生 — 请用会诊医生选单更改',
            'zh-Hant': '開方醫生 — 請用會診醫生選單更改'
        },
        'con.rx.needDoctor': {
            en: 'Select the prescribing doctor in the consultation doctor picker first.',
            'zh-CN': '请先在会诊医生选单中选择开方医生。',
            'zh-Hant': '請先在會診醫生選單中選擇開方醫生。'
        },
        'con.rx.confirmDiscardDraft': {
            en: 'Discard the unsaved prescription draft?',
            'zh-CN': '放弃未保存的处方草稿？',
            'zh-Hant': '放棄未儲存的處方草稿？'
        },
        'con.rx.confirmReplaceSaved': {
            en: 'Replace the saved prescription of {DATE} ({OLD} drug(s)) with this version ({NEW} drug(s))?',
            'zh-CN': '以此版本（{NEW} 种药品）取代 {DATE} 的已存处方（{OLD} 种药品）？',
            'zh-Hant': '以此版本（{NEW} 種藥物）取代 {DATE} 的已存處方（{OLD} 種藥物）？'
        },
        'con.rx.replaceOldDeleteFailed': {
            en: 'The new version was saved, but the old rows could not be removed ({MSG}). Please delete the older copy from the history list.',
            'zh-CN': '新版本已保存，但未能删除旧记录（{MSG}）。请在记录列表中删除旧的一份。',
            'zh-Hant': '新版本已儲存，但未能刪除舊紀錄（{MSG}）。請在紀錄列表中刪除舊的一份。'
        },
        'con.rx.searchDrugPh': { en: 'Search drug…', 'zh-CN': '搜索药品…', 'zh-Hant': '搜尋藥物…' },
        'con.rx.noDrugMatch': { en: 'No drug in the Drug Book matches.', 'zh-CN': '药物手册中没有相符药品。', 'zh-Hant': '藥物手冊中沒有相符藥物。' },
        'con.rx.daysShort': { en: '{N} d', 'zh-CN': '{N} 天', 'zh-Hant': '{N} 天' },
        'con.rx.removeLine': { en: 'Remove this drug', 'zh-CN': '移除此药品', 'zh-Hant': '移除此藥物' },
        'con.rx.editLineTitle': { en: 'Click to edit this drug', 'zh-CN': '点击编辑此药品', 'zh-Hant': '按一下編輯此藥物' },
        'con.rx.lineDoneTitle': { en: 'Done — collapse this drug', 'zh-CN': '完成 — 收起此药品', 'zh-Hant': '完成 — 收起此藥物' },
        'con.rx.qtyManual': { en: '(set by you)', 'zh-CN': '（手动）', 'zh-Hant': '（手動）' },
        'con.rx.qtyReset': { en: 'auto', 'zh-CN': '自动', 'zh-Hant': '自動' },
        'con.rx.qtyResetTitle': {
            en: 'Recalculate quantity from dose × frequency × days',
            'zh-CN': '按 剂量 × 频次 × 天数 重新计算数量',
            'zh-Hant': '按 劑量 × 次數 × 天數 重新計算數量'
        },
        'con.rx.allergyBadge': { en: '⚠ Allergy', 'zh-CN': '⚠ 过敏', 'zh-Hant': '⚠ 過敏' },
        'con.rx.allergyBadgeTitle': {
            en: 'Patient allergy record mentions “{TERM}”',
            'zh-CN': '病人过敏记录包含「{TERM}」',
            'zh-Hant': '病人過敏紀錄包含「{TERM}」'
        },
        'con.rx.dupBadge': { en: 'Duplicate', 'zh-CN': '重复', 'zh-Hant': '重複' },
        'con.rx.needDaysBadge': { en: 'Days needed', 'zh-CN': '需选天数', 'zh-Hant': '需選天數' },
        'con.rx.offCatalogBadge': { en: 'Not in Drug Book', 'zh-CN': '不在药物手册', 'zh-Hant': '不在藥物手冊' },
        'con.rx.offCatalogTitle': {
            en: 'This name is not an active Drug Book entry. Search and pick a drug to link it.',
            'zh-CN': '此名称不是药物手册中的有效项目。请搜索并选择药品以关联。',
            'zh-Hant': '此名稱不是藥物手冊中的有效項目。請搜尋並選擇藥物以關聯。'
        },
        'con.rx.allergyWarnTitle': { en: '⚠ Drug allergy warning', 'zh-CN': '⚠ 药物过敏警告', 'zh-Hant': '⚠ 藥物過敏警告' },
        'con.rx.allergyWarnLead': { en: 'Recorded allergy:', 'zh-CN': '已记录过敏：', 'zh-Hant': '已記錄過敏：' },
        'con.rx.allergyWarnMatch': { en: 'matches “{TERM}”', 'zh-CN': '与「{TERM}」相符', 'zh-Hant': '與「{TERM}」相符' },
        'con.rx.allergyWarnProceed': { en: 'Prescribe anyway', 'zh-CN': '仍然开方', 'zh-Hant': '仍然開方' },
        'con.rx.dupWarnTitle': { en: 'Duplicate drug', 'zh-CN': '重复药品', 'zh-Hant': '重複藥物' },
        'con.rx.dupWarnLead': { en: 'These drugs appear more than once:', 'zh-CN': '以下药品出现多于一次：', 'zh-Hant': '以下藥物出現多於一次：' },
        'con.rx.dupWarnProceed': { en: 'Save anyway', 'zh-CN': '仍然保存', 'zh-Hant': '仍然儲存' },
        'con.rx.safetyConfirmPlain': {
            en: 'Please check before saving (allergy / duplicate):',
            'zh-CN': '保存前请检查（过敏 / 重复）：',
            'zh-Hant': '儲存前請檢查（過敏 / 重複）：'
        },
        'con.rx.drugCount': { en: '{N} drug(s)', 'zh-CN': '{N} 种药品', 'zh-Hant': '{N} 種藥物' },
        'con.rx.edit': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'con.rx.moreActions': { en: 'More actions', 'zh-CN': '更多操作', 'zh-Hant': '更多操作' },
        'con.rx.printDraftEn': { en: 'Print labels (EN)', 'zh-CN': '打印标签（英文）', 'zh-Hant': '列印標籤（英文）' },
        'con.rx.printDraftZh': { en: 'Print labels (中文)', 'zh-CN': '打印标签（中文）', 'zh-Hant': '列印標籤（中文）' },
        'con.rx.manageListTitle': { en: 'Manage the Drug Book', 'zh-CN': '管理药物手册', 'zh-Hant': '管理藥物手冊' },
        'con.rx.confirmDeleteRx': {
            en: 'Delete this prescription of {DATE} ({N} drug(s))?',
            'zh-CN': '删除 {DATE} 的此处方（{N} 种药品）？',
            'zh-Hant': '刪除 {DATE} 的此處方（{N} 種藥物）？'
        },
        'con.rx.prescriptionReplaced': {
            en: '✅ Prescription updated — {N} drug(s) for {NAME}',
            'zh-CN': '✅ 处方已更新 — {N} 种药品，患者 {NAME}',
            'zh-Hant': '✅ 處方已更新 — {N} 種藥物，病人 {NAME}'
        },
        'con.rx.noHistory': { en: 'No prescription history yet.', 'zh-CN': '尚无处方记录。', 'zh-Hant': '尚無處方紀錄。' },
        'con.rx.refreshTitle': {
            en: 'Reload prescription history from the database',
            'zh-CN': '从数据库重新加载处方记录',
            'zh-Hant': '從資料庫重新載入處方紀錄'
        },
        'con.rx.noDrugsYet': {
            en: 'No drugs added yet. Click "+ Add Drug", pick a drug, then select days.',
            'zh-CN': '尚未添加药品。点击「+ 添加药品」，选择药品后选择天数。',
            'zh-Hant': '尚未新增藥物。按「+ 新增藥物」，選擇藥物後選擇天數。'
        },
        'con.rx.labelDays': { en: 'Days *', 'zh-CN': '天数 *', 'zh-Hant': '天數 *' },
        'con.rx.selectDays': { en: '— Select days —', 'zh-CN': '— 选择天数 —', 'zh-Hant': '— 選擇天數 —' },
        'con.rx.daysCustom': { en: 'Custom days…', 'zh-CN': '自定义天数…', 'zh-Hant': '自訂天數…' },
        'con.rx.daysCustomPh': { en: 'e.g. 8 or 10 days', 'zh-CN': '例如 8 或 10 天', 'zh-Hant': '例如 8 或 10 天' },
        'con.rx.phraseCustomOption': { en: 'Custom (type beside)…', 'zh-CN': '自定义（在旁输入）…', 'zh-Hant': '自訂（在旁輸入）…' },
        'con.rx.promptCustomDays': { en: 'How many days?', 'zh-CN': '多少天？', 'zh-Hant': '多少天？' },
        'con.rx.invalidDays': { en: 'Please enter a valid number of days.', 'zh-CN': '请输入有效天数。', 'zh-Hant': '請輸入有效天數。' },
        'con.rx.autoLoadedTitle': { en: 'Auto:', 'zh-CN': '自动：', 'zh-Hant': '自動：' },
        'con.rx.autoSelectDrug': { en: 'Select a drug — dose, frequency, and cautions load from Drug Book.', 'zh-CN': '请选择药品 — 剂量、次数及备注将从药物手册自动载入。', 'zh-Hant': '請選擇藥物 — 劑量、次數及備註將從藥物手冊自動載入。' },
        'con.rx.autoPickDays': { en: 'Pick days to complete this line.', 'zh-CN': '请选择天数以完成此行。', 'zh-Hant': '請選擇天數以完成此列。' },
        'con.rx.advancedDetails': { en: 'Edit dosage / frequency / quantity', 'zh-CN': '编辑剂量 / 频次 / 数量', 'zh-Hant': '編輯劑量 / 次數 / 數量' },
        'con.rx.lineNumFmt': { en: 'Rx {N}', 'zh-CN': '处方 {N}', 'zh-Hant': '處方 {N}' },
        'con.rx.btnPrintEn': { en: '🖨 EN', 'zh-CN': '🖨 英文', 'zh-Hant': '🖨 英文' },
        'con.rx.btnPrintZh': { en: '🖨 中文', 'zh-CN': '🖨 中文', 'zh-Hant': '🖨 中文' },
        'con.rx.labelDrug': { en: 'Drug', 'zh-CN': '药品', 'zh-Hant': '藥物' },
        'con.rx.selectDrug': { en: '-- Select Drug --', 'zh-CN': '-- 选择药品 --', 'zh-Hant': '-- 選擇藥物 --' },
        'con.rx.labelDosage': { en: 'Dosage (per dose)', 'zh-CN': '剂量（每次）', 'zh-Hant': '劑量（每次）' },
        'con.rx.labelFrequency': { en: 'Frequency', 'zh-CN': '频次', 'zh-Hant': '頻次' },
        'con.rx.labelDuration': { en: 'Duration', 'zh-CN': '疗程', 'zh-Hant': '療程' },
        'con.rx.labelQty': { en: 'Qty', 'zh-CN': '数量', 'zh-Hant': '數量' },
        'con.rx.labelRemarks': { en: 'Caution (general)', 'zh-CN': '备注（一般）', 'zh-Hant': '備註（一般）' },
        'con.rx.labelIntakeRemarks': { en: 'Intake caution', 'zh-CN': '服用备注', 'zh-Hant': '服用備註' },
        'con.rx.remarksPh': { en: 'Optional', 'zh-CN': '选填', 'zh-Hant': '選填' },
        'con.rx.remarksPhZh': { en: '中文选填', 'zh-CN': '中文选填', 'zh-Hant': '中文選填' },
        'con.rx.intakeRemarksPh': { en: 'e.g. Take after meal', 'zh-CN': '例如：饭后服用', 'zh-Hant': '例如：飯後服用' },
        'con.rx.btnAddToList': { en: '✓ Add to list', 'zh-CN': '✓ 加入清单', 'zh-Hant': '✓ 加入清單' },
        'con.rx.stagedListTitle': {
            en: 'Drugs in this prescription',
            'zh-CN': '本处方已加入药品',
            'zh-Hant': '本處方已加入藥物'
        },
        'con.rx.btnAddToListTitle': {
            en: 'Confirm this drug line and add another',
            'zh-CN': '确认本行药物并添加下一项',
            'zh-Hant': '確認本行藥物並新增下一項'
        },
        'con.rx.daysReady': {
            en: 'Ready — dose and quantity filled from catalog defaults.',
            'zh-CN': '已就绪 — 已按药品默认值填入剂量与数量。',
            'zh-Hant': '已就緒 — 已按藥品預設值填入劑量與數量。'
        },
        'con.rx.printLabelEn': { en: 'Print English Label', 'zh-CN': '打印英文标签', 'zh-Hant': '列印英文標籤' },
        'con.rx.printLabelZh': { en: 'Print Chinese Label', 'zh-CN': '打印中文标签', 'zh-Hant': '列印中文標籤' },
        'con.rx.categoryOther': { en: 'Other', 'zh-CN': '其他', 'zh-Hant': '其他' },
        'con.rx.fromSavedRx': { en: 'From saved prescription', 'zh-CN': '来自已存处方', 'zh-Hant': '來自已存處方' },
        'con.rx.pickCatalogLink': { en: ' · (pick catalog to link)', 'zh-CN': ' ·（选择目录以关联）', 'zh-Hant': ' ·（選擇目錄以關聯）' },
        'con.rx.importedPickCatalog': { en: '(imported · pick catalog to link)', 'zh-CN': '（已导入 · 选择目录以关联）', 'zh-Hant': '（已匯入 · 選擇目錄以關聯）' },
        'con.rx.storageWriteFail': { en: 'Could not write saved lists to storage: {MSG}', 'zh-CN': '无法写入已存清单：{MSG}', 'zh-Hant': '無法寫入已存清單：{MSG}' },
        'con.rx.nothingToSaveList': { en: 'Nothing to save as a drug list.', 'zh-CN': '没有可存为药品清单的内容。', 'zh-Hant': '沒有可存為藥物清單的內容。' },
        'con.rx.rowNoDrugName': { en: 'Cannot save this list — row {N} has no drug name.', 'zh-CN': '无法保存此清单 — 第 {N} 行没有药品名称。', 'zh-Hant': '無法儲存此清單 — 第 {N} 行沒有藥物名稱。' },
        'con.rx.promptNameCombo': { en: 'Name this drug combination (e.g. Post-op bundle):', 'zh-CN': '为此药物组合命名（例如：术后套装）：', 'zh-Hant': '為此藥物組合命名（例如：術後套裝）：' },
        'con.rx.promptNameComboFrom': { en: 'Name this drug combination (saved from {CTX}):', 'zh-CN': '为此药物组合命名（来自 {CTX}）：', 'zh-Hant': '為此藥物組合命名（來自 {CTX}）：' },
        'con.rx.confirmReplaceList': { en: 'A list named "{NAME}" already exists. Replace it with these drugs?', 'zh-CN': '名为「{NAME}」的清单已存在。是否用这些药品替换？', 'zh-Hant': '名為「{NAME}」的清單已存在。是否用這些藥物替換？' },
        'con.rx.savedListOk': { en: '✅ Saved list "{NAME}" ({N} drug line(s)).', 'zh-CN': '✅ 已保存清单「{NAME}」（{N} 行药品）。', 'zh-Hant': '✅ 已儲存清單「{NAME}」（{N} 行藥物）。' },
        'con.rx.addLinesFirst': { en: 'Add drug lines first, then save them as a named list.', 'zh-CN': '请先添加药品行，再存为命名清单。', 'zh-Hant': '請先新增藥物行，再存為命名清單。' },
        'con.rx.rowSelectDrug': { en: 'Row {N}: select a drug first (needed before saving this list).', 'zh-CN': '第 {N} 行：请先选择药品（保存清单前需要）。', 'zh-Hant': '第 {N} 行：請先選擇藥物（儲存清單前需要）。' },
        'con.rx.entryNoLines': { en: 'This prescription entry has no drug lines.', 'zh-CN': '此处方条目没有药品行。', 'zh-Hant': '此處方項目沒有藥物行。' },
        'con.rx.historyNoLines': { en: 'This history entry has no drug lines.', 'zh-CN': '此历史条目没有药品行。', 'zh-Hant': '此紀錄項目沒有藥物行。' },
        'con.rx.cannotReapplyRow': { en: 'Cannot re-apply — history row {N} has no drug name.', 'zh-CN': '无法重新应用 — 历史第 {N} 行没有药品名称。', 'zh-Hant': '無法重新套用 — 紀錄第 {N} 行沒有藥物名稱。' },
        'con.rx.listNoDrugs': { en: 'That list has no drugs.', 'zh-CN': '该清单没有药品。', 'zh-Hant': '該清單沒有藥物。' },
        'con.rx.confirmReplaceDraft': { en: 'Replace the current prescription draft ({N} line(s)) with "{NAME}"?', 'zh-CN': '是否用「{NAME}」替换当前处方草稿（{N} 行）？', 'zh-Hant': '是否用「{NAME}」替換目前處方草稿（{N} 行）？' },
        'con.rx.noListMatch': { en: 'No list names match this filter.', 'zh-CN': '没有匹配的清单名称。', 'zh-Hant': '沒有符合的清單名稱。' },
        'con.rx.savedListsModalTitle': { en: '📋 Saved drug lists', 'zh-CN': '📋 已存药品清单', 'zh-Hant': '📋 已存藥物清單' },
        'con.rx.savedListsModalDesc': {
            en: 'Named combinations stored in Supabase for the selected doctor (not tied to a patient). Append adds lines to the current draft; Replace clears it first — Save Prescription still writes to the selected patient’s history.',
            'zh-CN': '命名组合按所选医生保存在 Supabase（不绑定患者）。追加会加入当前草稿；替换会先清空草稿——按保存处方仍会写入当前患者用药记录。',
            'zh-Hant': '命名組合按所選醫生儲存在 Supabase（不綁定病人）。追加會加入目前草稿；替換會先清空草稿——按儲存處方仍會寫入目前病人用藥紀錄。'
        },
        'con.rx.comboNeedDoctor': {
            en: 'Select a doctor in Consultation before saving a drug list.',
            'zh-CN': '请先在会诊中选择医生，再保存药品清单。',
            'zh-Hant': '請先在會診中選擇醫生，再儲存藥物清單。'
        },
        'con.rx.comboTableMissing': {
            en: 'Supabase table rx_saved_combo_lists is missing. Run rx_saved_combo_lists.sql in the SQL Editor, then try again.',
            'zh-CN': '缺少 Supabase 表 rx_saved_combo_lists。请在 SQL Editor 运行 rx_saved_combo_lists.sql 后再试。',
            'zh-Hant': '缺少 Supabase 表 rx_saved_combo_lists。請在 SQL Editor 執行 rx_saved_combo_lists.sql 後再試。'
        },
        'con.rx.comboForDoctor': {
            en: 'Lists for {NAME}',
            'zh-CN': '{NAME} 的清单',
            'zh-Hant': '{NAME} 的清單'
        },
        'con.rx.savedListsFilterPh': { en: '🔍 Filter by name…', 'zh-CN': '🔍 按名称筛选…', 'zh-Hant': '🔍 按名稱篩選…' },
        'con.rx.noListsYetHtml': {
            en: 'No lists yet. Build a prescription and click <strong>Save as list</strong>.',
            'zh-CN': '尚无清单。建立处方后点击<strong>存为清单</strong>。',
            'zh-Hant': '尚無清單。建立處方後按<strong>存為清單</strong>。'
        },
        'con.rx.drugLinesMeta': { en: '{N} drug line(s)', 'zh-CN': '{N} 行药品', 'zh-Hant': '{N} 行藥物' },
        'con.rx.savedAt': { en: ' · saved {WHEN}', 'zh-CN': ' · 保存于 {WHEN}', 'zh-Hant': ' · 儲存于 {WHEN}' },
        'con.rx.untitled': { en: 'Untitled', 'zh-CN': '未命名', 'zh-Hant': '未命名' },
        'con.rx.append': { en: 'Append', 'zh-CN': '追加', 'zh-Hant': '追加' },
        'con.rx.replace': { en: 'Replace', 'zh-CN': '替换', 'zh-Hant': '替換' },
        'con.rx.detail': { en: 'Detail', 'zh-CN': '详情', 'zh-Hant': '詳情' },
        'con.rx.detailTitle': { en: 'View dosage, frequency, days and pill count for each drug', 'zh-CN': '查看每种药品的剂量、频次、天数及药丸数量', 'zh-Hant': '查看每種藥物的劑量、頻次、天數及藥丸數量' },
        'con.rx.addedOn': { en: 'Added on {WHEN}', 'zh-CN': '添加于 {WHEN}', 'zh-Hant': '新增於 {WHEN}' },
        'con.rx.addedBy': { en: 'Added by {NAME}', 'zh-CN': '添加人：{NAME}', 'zh-Hant': '新增人：{NAME}' },
        'con.rx.unknownUser': { en: 'Unknown', 'zh-CN': '未知', 'zh-Hant': '未知' },
        'con.rx.confirmRemoveList': { en: 'Remove saved drug list "{NAME}"?', 'zh-CN': '删除已存药品清单「{NAME}」？', 'zh-Hant': '刪除已存藥物清單「{NAME}」？' },
        'con.rx.addOneDrugLine': { en: 'Add at least one drug line.', 'zh-CN': '请至少添加一行药品。', 'zh-Hant': '請至少新增一行藥物。' },
        'con.rx.rowSelectDrugRx': { en: 'Row {N}: select a drug first.', 'zh-CN': '第 {N} 行：请先选择药品。', 'zh-Hant': '第 {N} 行：請先選擇藥物。' },
        'con.rx.rowSelectDaysRx': { en: 'Row {N}: select how many days.', 'zh-CN': '第 {N} 行：请选择天数。', 'zh-Hant': '第 {N} 行：請選擇天數。' },
        'con.rx.prescriptionSaved': { en: '✅ Prescription saved — {N} drug(s) for {NAME}', 'zh-CN': '✅ 处方已保存 — {N} 种药品，患者 {NAME}', 'zh-Hant': '✅ 處方已儲存 — {N} 種藥物，病人 {NAME}' },
        'con.rx.loadingHistory': { en: 'Loading...', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'con.rx.noRxHistoryShort': { en: 'No prescription history.', 'zh-CN': '无处方记录。', 'zh-Hant': '無處方紀錄。' },
        'con.rx.historyQty': { en: 'Qty:', 'zh-CN': '数量：', 'zh-Hant': '數量：' },
        'con.rx.printAllEn': { en: 'Print all labels (EN)', 'zh-CN': '打印全部标签（英文）', 'zh-Hant': '列印全部標籤（英文）' },
        'con.rx.printAllZh': { en: 'Print all labels (中文)', 'zh-CN': '打印全部标签（中文）', 'zh-Hant': '列印全部標籤（中文）' },
        'con.rx.historyDrPrefix': { en: 'Dr. ', 'zh-CN': 'Dr. ', 'zh-Hant': 'Dr. ' },
        'con.rx.reApply': { en: 'Add to current draft', 'zh-CN': '加入当前草稿', 'zh-Hant': '加入目前草稿' },
        'con.rx.reApplyTitle': { en: 'Add this prescription to the Rx draft below (appends)', 'zh-CN': '将此处方追加至下方草稿', 'zh-Hant': '將此處方追加至下方草稿' },
        'con.rx.editHistClickTitle': {
            en: 'Click to edit this prescription in the Rx form',
            'zh-CN': '点击在处方编辑区修改此处方（含全部药品）',
            'zh-Hant': '按一下在處方編輯區修改此處方（含全部藥物）'
        },
        'con.rx.saveAsListBtn': { en: 'Save as list…', 'zh-CN': '存为清单…', 'zh-Hant': '存為清單…' },
        'con.rx.saveAsListHistTitle': { en: 'Save this prescription bundle as a named reusable list', 'zh-CN': '将此处方组合存为可重用清单', 'zh-Hant': '將此處方組合存為可重用清單' },
        'con.rx.deleteAll': { en: 'Delete prescription', 'zh-CN': '删除此处方', 'zh-Hant': '刪除此處方' },
        'con.rx.deleteRowTitle': {
            en: 'Delete this drug only — keep the rest of the list',
            'zh-CN': '仅删除此药品，保留其余处方',
            'zh-Hant': '只刪除此藥物，保留其餘處方'
        },
        'con.rx.deleteRowAria': {
            en: 'Delete {NAME} from this prescription',
            'zh-CN': '从该处方删除 {NAME}',
            'zh-Hant': '從此處方刪除 {NAME}'
        },
        'con.rx.confirmDeleteRow': {
            en: 'Delete {NAME} from this prescription? The other drugs on this list will be kept.',
            'zh-CN': '从该处方删除 {NAME}？此清单中的其他药品将保留。',
            'zh-Hant': '從此處方刪除 {NAME}？此清單中的其他藥物將保留。'
        },
        'con.rx.deleteRowMissingId': {
            en: 'This drug row cannot be deleted (missing record id).',
            'zh-CN': '无法删除此药品行（缺少记录编号）。',
            'zh-Hant': '無法刪除此藥物列（缺少紀錄編號）。'
        },
        'con.rx.confirmDeleteGroup': { en: 'Delete all prescriptions for this date?', 'zh-CN': '删除此日期的所有处方？', 'zh-Hant': '刪除此日期的所有處方？' },
        'con.rx.historyFrom': { en: 'prescription history', 'zh-CN': '处方历史', 'zh-Hant': '處方紀錄' },
        'con.rx.phrasePick': { en: '— pick —', 'zh-CN': '— 选择 —', 'zh-Hant': '— 選擇 —' },
        'con.rx.phraseCustom': { en: 'Custom…', 'zh-CN': '自定义…', 'zh-Hant': '自訂…' },
        'con.rx.previewEn': { en: 'EN:', 'zh-CN': '英文：', 'zh-Hant': '英文：' },
        'con.rx.previewZh': { en: '中文:', 'zh-CN': '中文：', 'zh-Hant': '中文：' },

        'appt.recall.noApptsOnDate': { en: 'No appointments on this date.', 'zh-CN': '此日期没有预约。', 'zh-Hant': '此日期沒有預約。' },
        'appt.rcal.prevAria': { en: 'Previous month', 'zh-CN': '上个月', 'zh-Hant': '上個月' },
        'appt.rcal.nextAria': { en: 'Next month', 'zh-CN': '下个月', 'zh-Hant': '下個月' },
        'appt.recall.noPhone': { en: 'No phone', 'zh-CN': '无电话', 'zh-Hant': '無電話' },
        'appt.recall.patientCountOne': { en: '1 patient', 'zh-CN': '1 位患者', 'zh-Hant': '1 位病人' },
        'appt.recall.patientCountN': { en: '{N} patients', 'zh-CN': '{N} 位患者', 'zh-Hant': '{N} 位病人' },
        'appt.recall.tmplSavedHeader': { en: '📄 SAVED TEMPLATES — click to apply', 'zh-CN': '📄 已存模板 — 点击应用', 'zh-Hant': '📄 已存範本 — 點擊套用' },
        'appt.recall.deleteTmplTitle': { en: 'Delete template', 'zh-CN': '删除模板', 'zh-Hant': '刪除範本' },
        'appt.recall.alertEnterMsg': { en: 'Please enter a message before saving as template.', 'zh-CN': '保存为模板前请输入消息。', 'zh-Hant': '儲存為範本前請輸入訊息。' },
        'appt.recall.promptTmplName': { en: 'Template name (e.g. "6-month recall"):', 'zh-CN': '模板名称（例如：「6 个月召回」）：', 'zh-Hant': '範本名稱（例如：「6 個月召回」）：' },
        'appt.recall.confirmDeleteTmpl': { en: 'Delete this template?', 'zh-CN': '删除此模板？', 'zh-Hant': '刪除此範本？' },
        'appt.recall.tmplDbMissing': {
            en: 'Recall templates need the Supabase table. Run recall_message_templates.sql in the Supabase SQL Editor, then refresh.',
            'zh-CN': '召回模板需要 Supabase 表。请在 Supabase SQL Editor 中运行 recall_message_templates.sql，然后刷新。',
            'zh-Hant': '召回範本需要 Supabase 資料表。請在 Supabase SQL Editor 執行 recall_message_templates.sql，然後重新整理。'
        },
        'appt.recall.tmplSaveFail': {
            en: 'Could not save template to the clinic database.',
            'zh-CN': '无法将模板保存到诊所数据库。',
            'zh-Hant': '無法將範本儲存到診所資料庫。'
        },
        'appt.recall.alertEnterRecallMsg': { en: 'Please enter a recall message.', 'zh-CN': '请输入召回消息。', 'zh-Hant': '請輸入召回訊息。' },
        'appt.recall.alertSelectPatients': { en: 'Please select at least one patient.', 'zh-CN': '请至少选择一位患者。', 'zh-Hant': '請至少選擇一位病人。' },
        'appt.recall.confirmSkipNoPhone': { en: '{N} patient(s) have no phone number and will be skipped:\n{NAMES}\n\nContinue with the rest?', 'zh-CN': '{N} 位患者没有电话号码，将跳过：\n{NAMES}\n\n是否继续其余？', 'zh-Hant': '{N} 位病人沒有電話號碼，將跳過：\n{NAMES}\n\n是否繼續其餘？' },
        'appt.recall.alertNoValidPhone': { en: 'No patients with a valid phone number to contact.', 'zh-CN': '没有可联系的有效电话号码。', 'zh-Hant': '沒有可聯絡的有效電話號碼。' },
        'appt.recall.alertAllProcessed': { en: '✅ All {N} patient(s) processed!', 'zh-CN': '✅ 已处理全部 {N} 位患者！', 'zh-Hant': '✅ 已處理全部 {N} 位病人！' },
        'appt.recall.nextPatient': { en: 'Next Patient → ({CUR} of {TOTAL})', 'zh-CN': '下一位患者 →（{CUR} / {TOTAL}）', 'zh-Hant': '下一位病人 →（{CUR} / {TOTAL}）' },
        'appt.recall.unknownPatient': { en: 'Unknown', 'zh-CN': '未知', 'zh-Hant': '未知' },
        'appt.recall.sendModalTitle': { en: '📤 Send Recall Message', 'zh-CN': '📤 发送召回消息', 'zh-Hant': '📤 發送召回訊息' },
        'appt.recall.sendModalHintHtml': {
            en: 'Each patient opens in turn — use <strong>Open WhatsApp Web</strong> for a new tab with the message ready (desktop uses web.whatsapp.com). If you see only a QR code, log in at web.whatsapp.com first, then click the button again. Use <strong>Next Patient</strong> to continue through your selected list.',
            'zh-CN': '将依次打开每位患者 — 使用<strong>打开 WhatsApp Web</strong>在新标签页中预填消息（桌面版使用 web.whatsapp.com）。若只看到二维码，请先在 web.whatsapp.com 登录，再点击按钮。使用<strong>下一位患者</strong>继续所选列表。',
            'zh-Hant': '將依次開啟每位病人 — 使用<strong>開啟 WhatsApp Web</strong>在新分頁中預填訊息（桌面版使用 web.whatsapp.com）。若只看到 QR code，請先在 web.whatsapp.com 登入，再按按鈕。使用<strong>下一位病人</strong>繼續所選清單。'
        },
        'appt.recall.sendProgress': { en: '👤 {CUR} of {TOTAL}', 'zh-CN': '👤 {CUR} / {TOTAL}', 'zh-Hant': '👤 {CUR} / {TOTAL}' },
        'appt.recall.openWaWeb': { en: '💬 Open WhatsApp Web', 'zh-CN': '💬 打开 WhatsApp Web', 'zh-Hant': '💬 開啟 WhatsApp Web' },
        'appt.recall.openSms': { en: '📱 Open SMS', 'zh-CN': '📱 打开短信', 'zh-Hant': '📱 開啟短訊' },
        'appt.recall.waWebHintHtml': {
            en: '<strong>WhatsApp Web:</strong> Opens a new browser tab with this patient and message filled in. If you only see a QR code, open <a href="https://web.whatsapp.com/" target="_blank" rel="noopener noreferrer" style="color:#047857;text-decoration:underline;">web.whatsapp.com</a> in another tab, scan to log in, then click <strong>Open WhatsApp Web</strong> again.',
            'zh-CN': '<strong>WhatsApp Web：</strong>在新标签页打开并预填此患者及消息。若只看到二维码，请在另一标签页打开 <a href="https://web.whatsapp.com/" target="_blank" rel="noopener noreferrer" style="color:#047857;text-decoration:underline;">web.whatsapp.com</a> 扫码登录，再点击<strong>打开 WhatsApp Web</strong>。',
            'zh-Hant': '<strong>WhatsApp Web：</strong>在新分頁開啟並預填此病人及訊息。若只看到 QR code，請在另一分頁開啟 <a href="https://web.whatsapp.com/" target="_blank" rel="noopener noreferrer" style="color:#047857;text-decoration:underline;">web.whatsapp.com</a> 掃碼登入，再按<strong>開啟 WhatsApp Web</strong>。'
        },
        'appt.recall.copyWaLink': { en: '📋 Copy WhatsApp Web link', 'zh-CN': '📋 复制 WhatsApp Web 链接', 'zh-Hant': '📋 複製 WhatsApp Web 連結' },
        'appt.recall.skip': { en: 'Skip', 'zh-CN': '跳过', 'zh-Hant': '跳過' },
        'appt.recall.doneAllSent': { en: '✅ Done — All Sent', 'zh-CN': '✅ 完成 — 已全部发送', 'zh-Hant': '✅ 完成 — 已全部發送' },
        'appt.recall.noValidMobile': { en: 'No valid mobile number for this patient.', 'zh-CN': '此患者没有有效的手机号码。', 'zh-Hant': '此病人沒有有效的手機號碼。' },
        'appt.recall.cannotOpenWa': { en: 'Cannot open WhatsApp — this patient needs a valid mobile number.', 'zh-CN': '无法打开 WhatsApp — 此患者需要有效手机号码。', 'zh-Hant': '無法開啟 WhatsApp — 此病人需要有效手機號碼。' },
        'appt.recall.cannotBuildWaLink': { en: 'Cannot build WhatsApp link.', 'zh-CN': '无法生成 WhatsApp 链接。', 'zh-Hant': '無法產生 WhatsApp 連結。' },
        'appt.recall.popupBlockedPrompt': { en: 'Pop-up blocked — copy this URL and paste into the address bar:', 'zh-CN': '弹窗被阻止 — 复制此 URL 并粘贴到地址栏：', 'zh-Hant': '彈出視窗被阻止 — 複製此 URL 並貼到網址列：' },
        'appt.recall.popupBlockedAlert': { en: 'Pop-up blocked. URL:\n{URL}', 'zh-CN': '弹窗被阻止。URL：\n{URL}', 'zh-Hant': '彈出視窗被阻止。URL：\n{URL}' },
        'appt.recall.popupBlockedCopied': { en: 'Your browser blocked the new tab.\n\nThe WhatsApp link was copied — paste into the address bar (Ctrl+V) or allow pop-ups for this site and click again.', 'zh-CN': '浏览器阻止了新标签页。\n\nWhatsApp 链接已复制 — 粘贴到地址栏 (Ctrl+V)，或允许本站点弹窗后重试。', 'zh-Hant': '瀏覽器阻止了新分頁。\n\nWhatsApp 連結已複製 — 貼到網址列 (Ctrl+V)，或允許本網站彈出視窗後重試。' },
        'appt.recall.copyWaLinkOk': { en: 'WhatsApp Web link copied. Paste into Chrome / Edge address bar.', 'zh-CN': 'WhatsApp Web 链接已复制。粘贴到 Chrome / Edge 地址栏。', 'zh-Hant': 'WhatsApp Web 連結已複製。貼到 Chrome / Edge 網址列。' },
        'appt.recall.copyWaLinkPrompt': { en: 'Copy this WhatsApp Web URL:', 'zh-CN': '复制此 WhatsApp Web URL：', 'zh-Hant': '複製此 WhatsApp Web URL：' },

        'appt.modal.newAppt': { en: '📅 New Appointment', 'zh-CN': '📅 新建预约', 'zh-Hant': '📅 新增預約' },
        'appt.modal.editAppt': { en: '✏️ Edit Appointment', 'zh-CN': '✏️ 编辑预约', 'zh-Hant': '✏️ 編輯預約' },
        'appt.modal.newApptSame': { en: '📅 New appointment (same patient)', 'zh-CN': '📅 新建预约（同一患者）', 'zh-Hant': '📅 新增預約（同一病人）' },
        'appt.modal.lockNote': { en: '🔒 Locked on the weekly calendar — date/time cannot be changed and this appointment cannot be deleted until you unlock it from the calendar card.', 'zh-CN': '🔒 已在周历锁定 — 无法更改日期/时间，须先在日历卡片解锁才能删除。', 'zh-Hant': '🔒 已在週曆鎖定 — 無法更改日期/時間，須先在日曆卡片解鎖才能刪除。' },
        'appt.modal.modeExist': { en: '🔍 Existing Patient', 'zh-CN': '🔍 现有患者', 'zh-Hant': '🔍 現有病人' },
        'appt.modal.modeNew': { en: '✨ New / Walk-in', 'zh-CN': '✨ 新患者 / 即场', 'zh-Hant': '✨ 新病人 / 即場' },
        'appt.modal.searchPatient': { en: 'Search Patient *', 'zh-CN': '搜索患者 *', 'zh-Hant': '搜尋病人 *' },
        'appt.modal.searchPatientPh': { en: 'Type name or patient number…', 'zh-CN': '输入姓名或患者编号…', 'zh-Hant': '輸入姓名或病人編號…' },
        'appt.modal.limitClinicTitle': { en: 'Limit search by clinic tag', 'zh-CN': '按诊所标签限制搜索', 'zh-Hant': '按診所標籤限制搜尋' },
        'appt.modal.patientName': { en: 'Patient Name *', 'zh-CN': '患者姓名 *', 'zh-Hant': '病人姓名 *' },
        'appt.modal.patientNamePh': { en: 'Name or alias…', 'zh-CN': '姓名或别名…', 'zh-Hant': '姓名或別名…' },
        'appt.modal.phoneOptional': { en: 'Phone (optional)', 'zh-CN': '电话（选填）', 'zh-Hant': '電話（選填）' },
        'appt.modal.phonePh': { en: 'e.g. 9123 4567', 'zh-CN': '例如：9123 4567', 'zh-Hant': '例如：9123 4567' },
        'appt.modal.walkinNote': { en: 'ℹ️ Appointment saved without a patient record. Staff can link to a full record when the patient arrives.', 'zh-CN': 'ℹ️ 预约将保存但不关联患者档案。患者到达时可关联完整档案。', 'zh-Hant': 'ℹ️ 預約將儲存但不關聯病人檔案。病人到達時可關聯完整檔案。' },
        'appt.modal.date': { en: 'Date *', 'zh-CN': '日期 *', 'zh-Hant': '日期 *' },
        'appt.modal.startTime': { en: 'Start Time *', 'zh-CN': '开始时间 *', 'zh-Hant': '開始時間 *' },
        'appt.modal.duration': { en: 'Duration', 'zh-CN': '时长', 'zh-Hant': '時長' },
        'appt.modal.endTimeAuto': { en: 'End Time (auto)', 'zh-CN': '结束时间（自动）', 'zh-Hant': '結束時間（自動）' },
        'appt.modal.treatmentItems': { en: 'Treatment Items', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'appt.modal.treatmentPh': { en: 'e.g. Scaling, Filling…', 'zh-CN': '例如：洗牙、补牙…', 'zh-Hant': '例如：洗牙、補牙…' },
        'appt.treatInline.saveHint': {
            en: 'Enter for new line. Ctrl+Enter to save.',
            'zh-CN': 'Enter 换行，Ctrl+Enter 保存。',
            'zh-Hant': 'Enter 換行，Ctrl+Enter 儲存。'
        },
        'appt.modal.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'appt.modal.selectDoctor': { en: '— Select doctor —', 'zh-CN': '— 选择医生 —', 'zh-Hant': '— 選擇醫生 —' },
        'appt.modal.calendarColour': { en: 'Calendar colour', 'zh-CN': '日历颜色', 'zh-Hant': '日曆顏色' },
        'appt.modal.selectDoctorLabel': { en: 'Select a doctor', 'zh-CN': '请选择医生', 'zh-Hant': '請選擇醫生' },
        'appt.modal.remarks': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'appt.modal.remarksPh': { en: 'Additional notes…', 'zh-CN': '附加备注…', 'zh-Hant': '附加備註…' },
        'appt.modal.saveAppt': { en: '✅ Save Appointment', 'zh-CN': '✅ 保存预约', 'zh-Hant': '✅ 儲存預約' },
        'appt.modal.deleteAppt': { en: '🗑 Delete Appointment', 'zh-CN': '🗑 删除预约', 'zh-Hant': '🗑 刪除預約' },
        'appt.modal.durMin': { en: '{N} min', 'zh-CN': '{N} 分钟', 'zh-Hant': '{N} 分鐘' },
        'appt.msg.enterDate': { en: 'Please enter a date.', 'zh-CN': '请输入日期。', 'zh-Hant': '請輸入日期。' },
        'appt.msg.pastDate': { en: 'Past dates cannot be used here. Choose today or a future date for this new booking.', 'zh-CN': '不能使用过去日期。请选择今天或之后的日期。', 'zh-Hant': '不能使用過去日期。請選擇今天或之後的日期。' },
        'appt.msg.selectStart': { en: 'Please select a start time.', 'zh-CN': '请选择开始时间。', 'zh-Hant': '請選擇開始時間。' },
        'appt.msg.enterPatientName': { en: 'Please enter the patient name.', 'zh-CN': '请输入患者姓名。', 'zh-Hant': '請輸入病人姓名。' },
        'appt.msg.selectPatient': { en: 'Please select a patient.', 'zh-CN': '请选择患者。', 'zh-Hant': '請選擇病人。' },
        'appt.msg.selectDoctor': { en: 'Please select a doctor for this appointment.', 'zh-CN': '请为此预约选择医生。', 'zh-Hant': '請為此預約選擇醫生。' },
        'appt.msg.lockedDelete': { en: 'This appointment is locked on the weekly calendar. Unlock it from the card (🔒) before deleting.', 'zh-CN': '此预约已在周历锁定。请先在卡片上解锁（🔒）再删除。', 'zh-Hant': '此預約已在週曆鎖定。請先在卡片上解鎖（🔒）再刪除。' },
        'appt.confirm.deleteAppt': { en: 'Delete this appointment? This cannot be undone.', 'zh-CN': '删除此预约？此操作无法撤销。', 'zh-Hant': '刪除此預約？此操作無法復原。' },

        'con.med.title': { en: '🏥 Medical History', 'zh-CN': '🏥 病史', 'zh-Hant': '🏥 病史' },
        'con.med.searchHint': { en: 'Medical History uses the same patient as Treatment Notes.', 'zh-CN': '病史与治疗记录使用同一位患者。', 'zh-Hant': '病史與治療記錄使用同一位病人。' },
        'con.hist.needPatient': { en: 'Pick a patient on Treatment Notes first. Medical History and Dental History always show that same person.', 'zh-CN': '请先在治疗记录中选择患者。病史与牙科病史始终显示同一人。', 'zh-Hant': '請先在治療記錄中選擇病人。病史與牙科病史始終顯示同一人。' },
        'con.hist.samePatient': { en: 'Same patient as Treatment Notes.', 'zh-CN': '与治疗记录为同一患者。', 'zh-Hant': '與治療記錄為同一病人。' },
        'con.hist.pickPatient': { en: 'Pick / change patient on Treatment Notes', 'zh-CN': '到治疗记录选择或更换患者', 'zh-Hant': '到治療記錄選擇或更換病人' },
        'con.hist.unsaved.message': { en: 'History has unsaved changes. Save before leaving?', 'zh-CN': '病史有未保存的更改，是否在离开前保存？', 'zh-Hant': '病史有未儲存的變更，是否在離開前儲存？' },
        'con.hist.unsaved.save': { en: '💾 Save', 'zh-CN': '💾 保存', 'zh-Hant': '💾 儲存' },
        'con.hist.unsaved.discard': { en: 'Discard', 'zh-CN': '放弃', 'zh-Hant': '捨棄' },
        'con.hist.unsaved.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'con.hist.review.never': { en: 'Never reviewed', 'zh-CN': '尚未复核', 'zh-Hant': '尚未覆核' },
        'con.hist.review.stamp': { en: 'Last reviewed by {BY} on {AT}', 'zh-CN': '上次由 {BY} 于 {AT} 复核', 'zh-Hant': '上次由 {BY} 於 {AT} 覆核' },
        'con.hist.review.noChange': { en: 'Reviewed, no change', 'zh-CN': '已复核，无更改', 'zh-Hant': '已覆核，無更改' },
        'con.hist.review.saved': { en: 'Marked as reviewed for {NAME}', 'zh-CN': '已标记 {NAME} 为已复核', 'zh-Hant': '已標記 {NAME} 為已覆核' },
        'con.hist.review.stale': { en: 'Review overdue (over {DAYS} days)', 'zh-CN': '复核已逾期（超过 {DAYS} 天）', 'zh-Hant': '覆核已逾期（超過 {DAYS} 天）' },
        'con.hist.jumpMed': { en: 'Medical History', 'zh-CN': '病史', 'zh-Hant': '病史' },
        'con.hist.jumpNotes': { en: 'Treatment Notes', 'zh-CN': '治疗记录', 'zh-Hant': '治療記錄' },
        'con.hist.summary.meds': { en: 'Medications: {V}', 'zh-CN': '用药：{V}', 'zh-Hant': '用藥：{V}' },
        'con.hist.summary.allergy': { en: 'Allergy: {V}', 'zh-CN': '过敏：{V}', 'zh-Hant': '過敏：{V}' },
        'con.hist.allergy.nkda': { en: 'NKDA — no known drug allergy', 'zh-CN': 'NKDA — 无已知药物过敏', 'zh-Hant': 'NKDA — 無已知藥物過敏' },
        'con.hist.allergy.add': { en: 'Add', 'zh-CN': '添加', 'zh-Hant': '新增' },
        'con.hist.allergy.addPh': { en: 'Add an allergen', 'zh-CN': '添加过敏原', 'zh-Hant': '新增過敏原' },
        'con.hist.meds.addPh': { en: 'Add a medicine (from drug list or free text)', 'zh-CN': '添加药物（药品目录或自由输入）', 'zh-Hant': '新增藥物（藥品目錄或自由輸入）' },
        'con.hist.appt.due': { en: 'MH review due', 'zh-CN': '病史待复核', 'zh-Hant': '病史待覆核' },
        'con.hist.appt.never': { en: 'MH never reviewed', 'zh-CN': '病史尚未复核', 'zh-Hant': '病史尚未覆核' },
        'con.hist.appt.dueCount': { en: 'MH due {N}', 'zh-CN': '病史待复核 {N}', 'zh-Hant': '病史待覆核 {N}' },
        'con.med.formTitle': { en: 'Medical Information', 'zh-CN': '医疗资料', 'zh-Hant': '醫療資料' },
        'con.med.fieldHistory': { en: 'Medical History', 'zh-CN': '病史', 'zh-Hant': '病史' },
        'con.med.phHistory': { en: 'Hypertension, diabetes, heart conditions, previous surgeries…', 'zh-CN': '高血压、糖尿病、心脏病、既往手术…', 'zh-Hant': '高血壓、糖尿病、心臟病、既往手術…' },
        'con.med.fieldMeds': { en: 'Current Medications', 'zh-CN': '现正服用药物', 'zh-Hant': '現正服用藥物' },
        'con.med.phMeds': { en: 'List all current medications with dosage…', 'zh-CN': '列出所有现正服用药物及剂量…', 'zh-Hant': '列出所有現正服用藥物及劑量…' },
        'con.med.fieldAllergy': { en: 'Allergy', 'zh-CN': '过敏', 'zh-Hant': '過敏' },
        'con.med.phAllergy': { en: 'Drug allergies, latex, food allergies…', 'zh-CN': '药物过敏、乳胶、食物过敏…', 'zh-Hant': '藥物過敏、乳膠、食物過敏…' },
        'con.med.saveHint': { en: 'Changes are saved to the patient record', 'zh-CN': '更改将保存至患者档案', 'zh-Hant': '更改將儲存至病人檔案' },
        'con.med.saveBtn': { en: '💾 Save Medical History', 'zh-CN': '💾 保存病史', 'zh-Hant': '💾 儲存病史' },
        'con.med.alertDisplayTitle': { en: 'Show in patient Alert column', 'zh-CN': '显示于患者警示栏', 'zh-Hant': '顯示於病人警示欄' },
        'con.med.alertDisplayHint': {
            en: 'Selected fields appear in the Alert column on appointment rows and the patient directory. Medical Alerts (from patient profile) is always included when set.',
            'zh-CN': '所选字段会显示在预约列表与患者名册的警示栏。患者档案中的「医疗警示」如有内容会始终显示。',
            'zh-Hant': '所選欄位會顯示在預約列表與病人名冊的警示欄。病人檔案中的「醫療警示」如有內容會始終顯示。'
        },
        'con.med.alertShowHistory': { en: 'Medical history', 'zh-CN': '病史', 'zh-Hant': '病史' },
        'con.med.alertShowMeds': { en: 'Current medications', 'zh-CN': '现正服用药物', 'zh-Hant': '現正服用藥物' },
        'con.med.alertShowAllergy': { en: 'Allergies', 'zh-CN': '过敏', 'zh-Hant': '過敏' },
        'con.den.title': { en: '🦷 Dental History', 'zh-CN': '🦷 牙科病史', 'zh-Hant': '🦷 牙科病史' },
        'con.den.searchHint': { en: 'Dental History uses the same patient as Treatment Notes.', 'zh-CN': '牙科病史与治疗记录使用同一位患者。', 'zh-Hant': '牙科病史與治療記錄使用同一位病人。' },
        'con.den.formTitle': { en: 'Dental Information', 'zh-CN': '牙科资料', 'zh-Hant': '牙科資料' },
        'con.den.fieldHistory': { en: 'Previous Dental History', 'zh-CN': '既往牙科病史', 'zh-Hant': '既往牙科病史' },
        'con.den.phHistory': { en: 'Previous extractions, fillings, root canals, orthodontic treatment…', 'zh-CN': '既往拔牙、补牙、根管、正畸…', 'zh-Hant': '既往拔牙、補牙、根管、正畸…' },
        'con.den.fieldPara': { en: 'Parafunctional Habits', 'zh-CN': '副功能习惯', 'zh-Hant': '副功能習慣' },
        'con.den.phPara': { en: 'Bruxism, nail biting, tongue thrusting, mouth breathing…', 'zh-CN': '磨牙、咬甲、吐舌、口呼吸…', 'zh-Hant': '磨牙、咬甲、吐舌、口呼吸…' },
        'con.den.fieldHygiene': { en: 'Oral Hygiene Notes', 'zh-CN': '口腔卫生备注', 'zh-Hant': '口腔衛生備註' },
        'con.den.phHygiene': { en: 'Brushing frequency, flossing habits, mouthwash use…', 'zh-CN': '刷牙频率、使用牙线、漱口水…', 'zh-Hant': '刷牙頻率、使用牙線、漱口水…' },
        'con.den.saveHint': { en: 'Changes are saved to the patient record', 'zh-CN': '更改将保存至患者档案', 'zh-Hant': '更改將儲存至病人檔案' },
        'con.den.saveBtn': { en: '💾 Save Dental History', 'zh-CN': '💾 保存牙科病史', 'zh-Hant': '💾 儲存牙科病史' },
        'con.xray.title': { en: '🔬 X-Ray Images', 'zh-CN': '🔬 X 光片', 'zh-Hant': '🔬 X 光片' },
        'con.xray.searchHint': { en: 'Select a patient to view or manage X-rays', 'zh-CN': '选择患者以查看或管理 X 光', 'zh-Hant': '選擇病人以查看或管理 X 光片' },
        'con.xray.notesHint': { en: 'Review and add treatment notes while comparing X-rays.', 'zh-CN': '查看 X 光时可同时查看及新增治疗记录。', 'zh-Hant': '查看 X 光時可同時查看及新增治療記錄。' },
        'con.xray.hideNotes': { en: 'Hide Treatment Notes', 'zh-CN': '隐藏治疗记录', 'zh-Hant': '隱藏治療記錄' },
        'con.xray.showNotes': { en: 'Show Treatment Notes', 'zh-CN': '显示治疗记录', 'zh-Hant': '顯示治療記錄' },
        'con.xray.viewStrips': { en: 'Strips', 'zh-CN': '分院条', 'zh-Hant': '分院條' },
        'con.xray.clinicScope': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'con.xray.scopeThisChart': { en: 'This chart', 'zh-CN': '本档案', 'zh-Hant': '本檔案' },
        'con.xray.scopeAll': { en: 'ALL', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'con.xray.whenAll': { en: 'Any time', 'zh-CN': '全部日期', 'zh-Hant': '全部日期' },
        'con.xray.whenVisit': { en: 'This visit', 'zh-CN': '今次就诊', 'zh-Hant': '今次就診' },
        'con.xray.when12m': { en: '12 months', 'zh-CN': '近12个月', 'zh-Hant': '近12個月' },
        'con.xray.whenOlder': { en: 'Older', 'zh-CN': '更早', 'zh-Hant': '更早' },
        'con.xray.alsoAt': { en: 'Also {N} at {LIST}', 'zh-CN': '另有 {N} 张 · {LIST}', 'zh-Hant': '另有 {N} 張 · {LIST}' },
        'con.xray.thisChart': { en: 'this chart', 'zh-CN': '本档案', 'zh-Hant': '本檔案' },
        'con.xray.otherClinic': { en: 'other clinic', 'zh-CN': '其他分院', 'zh-Hant': '其他分院' },
        'con.xray.noFilmsHere': { en: 'No films on this chart — other clinics may be listed below.', 'zh-CN': '本档案没有 X 光。其他分院如有片子会列在下方。', 'zh-Hant': '本檔案沒有 X 光。其他分院如有片子會列在下方。' },
        'con.xray.noMatchingFilms': { en: 'No matching films', 'zh-CN': '没有符合筛选的片子', 'zh-Hant': '沒有符合篩選的片子' },
        'con.xray.showAllInRow': { en: 'Show all {N}', 'zh-CN': '显示全部 {N} 张', 'zh-Hant': '顯示全部 {N} 張' },
        'con.xray.hkidPromptLabel': { en: 'Enter HKID to find films at other clinics', 'zh-CN': '输入身份证号码以查找其他分院 X 光', 'zh-Hant': '輸入身份證號碼以查找其他分院 X 光' },
        'con.xray.hkidPromptPh': { en: 'A123456(7)', 'zh-CN': 'A123456(7)', 'zh-Hant': 'A123456(7)' },
        'con.xray.hkidFindBtn': { en: 'Find other clinics', 'zh-CN': '查找其他分院', 'zh-Hant': '查找其他分院' },
        'con.xray.hkidNeedValue': { en: 'Please enter an HKID number.', 'zh-CN': '请输入身份证号码。', 'zh-Hant': '請輸入身份證號碼。' },
        'con.xray.linkedByChartDob': { en: 'Linked by chart number + date of birth (no HKID).', 'zh-CN': '以病历号 + 出生日期关联（无身份证）。', 'zh-Hant': '以病歷號 + 出生日期關聯（無身份證）。' },
        'con.xray.linkedByChartDobShort': { en: 'chart + DOB', 'zh-CN': '病历号+生日', 'zh-Hant': '病歷號+生日' },
        'con.xray.ambiguousId': { en: 'Ambiguous ID at {CLINICS} — those extra charts were not merged.', 'zh-CN': '{CLINICS} 身份证匹配不唯一，未合并那些档案。', 'zh-Hant': '{CLINICS} 身份證匹配不唯一，未合併那些檔案。' },
        'con.xray.detailsDiffer': { en: 'ID match at {CLINIC}, but name or DOB differs.', 'zh-CN': '{CLINIC} 身份证相符，但姓名或生日不同。', 'zh-Hant': '{CLINIC} 身份證相符，但姓名或生日不同。' },
        'con.xray.detailsDifferShort': { en: 'ID match, details differ', 'zh-CN': '身份证相符，资料不同', 'zh-Hant': '身份證相符，資料不同' },
        'con.xray.writeHint': { en: 'Uploads save to {CLINIC} #{NO}. Other-clinic films are Banana copies, not this PC’s Carestream.', 'zh-CN': '上传会保存到 {CLINIC} #{NO}。其他分院片子来自 Banana，不会出现在本机 Carestream。', 'zh-Hant': '上傳會儲存到 {CLINIC} #{NO}。其他分院片子來自 Banana，不會出現在本機 Carestream。' },
        'con.xray.pin': { en: 'Pin', 'zh-CN': '钉选', 'zh-Hant': '釘選' },
        'con.xray.pinHint': { en: 'Pin this film, then click another to compare', 'zh-CN': '钉选此片，再点另一张即可对比', 'zh-Hant': '釘選此片，再點另一張即可對比' },
        'con.xray.compareTitle': { en: 'Compare X-rays', 'zh-CN': '对比 X 光', 'zh-Hant': '對比 X 光' },
        'con.xray.lbViewOnly': { en: '{CLINIC} · view only', 'zh-CN': '{CLINIC} · 只读', 'zh-Hant': '{CLINIC} · 唯讀' },
        'con.xray.readonlyOtherClinic': { en: 'Films from other clinics are view-only. Uploads and edits save to the working-clinic chart, not the opened chart-number prefix.', 'zh-CN': '其他分院片子为只读。上传与修改会写到当前工作诊所档案，而不是病历号前缀所属分院。', 'zh-Hant': '其他分院片子為唯讀。上傳與修改會寫到目前工作診所檔案，而不是病歷號前綴所屬分院。' },
        'con.xray.uploadNeedWorkChart': { en: 'This person has no {WORK} chart. Choose an existing chart or create a global chart when you upload.', 'zh-CN': '此人没有 {WORK} 档案。上传时请选择已有档案，或新建一个全球病历号。', 'zh-Hant': '此人沒有 {WORK} 檔案。上傳時請選擇已有檔案，或新建一個全球病歷號。' },
        'con.xray.chooser.title': { en: 'Where should this X-ray be saved?', 'zh-CN': '这张 X 光要保存到哪里？', 'zh-Hant': '這張 X 光要儲存到哪裏？' },
        'con.xray.chooser.lead': { en: 'You are at {WORK}. Opened chart is {CHART} #{NO}. There is no {WORK} chart.', 'zh-CN': '当前诊所是 {WORK}。打开的档案是 {CHART} #{NO}。没有 {WORK} 档案。', 'zh-Hant': '目前診所是 {WORK}。打開的檔案是 {CHART} #{NO}。沒有 {WORK} 檔案。' },
        'con.xray.chooser.optExisting': { en: 'Save on an existing clinic chart', 'zh-CN': '保存到已有分院档案', 'zh-Hant': '儲存到已有分院檔案' },
        'con.xray.chooser.optGlobal': { en: 'Create a new global chart (no clinic prefix) and save there', 'zh-CN': '新建全球病历号（无分院前缀）并保存到该档案', 'zh-Hant': '新建全球病歷號（無分院前綴）並儲存到該檔案' },
        'con.xray.chooser.hkid': { en: 'HKID (required)', 'zh-CN': '身份证号码（必填）', 'zh-Hant': '身份證號碼（必填）' },
        'con.xray.chooser.hkidNeed': { en: 'Enter an HKID before creating a global chart. The new chart will not join other-clinic films without it.', 'zh-CN': '新建全球档案前请输入身份证号码，否则无法与其他分院片子关联。', 'zh-Hant': '新建全球檔案前請輸入身份證號碼，否則無法與其他分院片子關聯。' },
        'con.xray.chooser.newNo': { en: 'New chart #{NO}', 'zh-CN': '新档案 #{NO}', 'zh-Hant': '新檔案 #{NO}' },
        'con.xray.chooser.newNoWait': { en: 'Allocating a free chart number…', 'zh-CN': '正在分配可用病历号…', 'zh-Hant': '正在分配可用病歷號…' },
        'con.xray.chooser.noBalance': { en: 'Unpaid balances stay on the original clinic chart. They are not copied.', 'zh-CN': '未付余额留在原分院档案，不会带到新档案。', 'zh-Hant': '未付餘額留在原分院檔案，不會帶到新檔案。' },
        'con.xray.chooser.continue': { en: 'Continue upload', 'zh-CN': '继续上传', 'zh-Hant': '繼續上傳' },
        'con.xray.chooser.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'con.xray.chooser.cloneFail': { en: 'Could not create the global chart: {MSG}', 'zh-CN': '无法新建全球档案：{MSG}', 'zh-Hant': '無法新建全球檔案：{MSG}' },
        'con.xray.chooser.needChart': { en: 'Select an existing chart.', 'zh-CN': '请选择一个已有档案。', 'zh-Hant': '請選擇一個已有檔案。' },
        'con.xray.chooser.needNo': { en: 'Could not allocate a free global chart number.', 'zh-CN': '无法分配可用的全球病历号。', 'zh-Hant': '無法分配可用的全球病歷號。' },
        'con.xray.uploadAmbiguousWork': { en: 'More than one {WORK} chart matches this person. Open the correct {WORK} chart before uploading.', 'zh-CN': '{WORK} 有多于一个匹配档案。请先打开正确的 {WORK} 档案再上传。', 'zh-Hant': '{WORK} 有多於一個符合檔案。請先打開正確的 {WORK} 檔案再上傳。' },
        'con.xray.workingNoChart': { en: 'You are at {WORK}. This person has no {WORK} chart. This Banana chart is {CHART} #{NO}.', 'zh-CN': '当前诊所是 {WORK}。此人没有 {WORK} 档案。现正打开 {CHART} #{NO}。', 'zh-Hant': '目前診所是 {WORK}。此人沒有 {WORK} 檔案。現正打開 {CHART} #{NO}。' },
        'con.xray.notWorking': { en: 'not {WORK}', 'zh-CN': '非 {WORK}', 'zh-Hant': '非 {WORK}' },
        'con.xray.dupToWork': { en: 'Duplicate to {WORK}', 'zh-CN': '复制到 {WORK}', 'zh-Hant': '複製到 {WORK}' },
        'con.chart.title': { en: '📊 Charting', 'zh-CN': '📊 图表记录', 'zh-Hant': '📊 圖表記錄' },
        'con.chart.searchHint': { en: 'Select a patient to open the dental / perio chart', 'zh-CN': '选择患者以打开牙科 / 牙周图表', 'zh-Hant': '選擇病人以開啟牙科 / 牙周圖表' },
        'con.photo.title': { en: '📷 Photos & Documents', 'zh-CN': '📷 照片与文件', 'zh-Hant': '📷 相片與文件' },
        'con.photo.searchHint': { en: 'Select a patient to view or manage photos', 'zh-CN': '选择患者以查看或管理照片', 'zh-Hant': '選擇病人以查看或管理相片' },
        'con.forms.title': { en: '📄 Forms / Letters', 'zh-CN': '📄 表格 / 信件', 'zh-Hant': '📄 表格 / 信件' },
        'con.forms.searchHint': { en: 'Select a patient, pick a template, edit the document (placeholders filled in), then save or print.', 'zh-CN': '选择患者、挑选模板，在已填入占位符的文件中编辑，然后保存或打印。', 'zh-Hant': '選擇病人、挑選範本，在已填入佔位符的文件中編輯，然後儲存或列印。' },
        'con.forms.editorHint': {
            en: 'Edit like a word processor. English and Traditional Chinese text from the template are shown with patient and doctor details filled in. Use Export PDF to save an exact formatted copy.',
            'zh-CN': '像 Word 一样编辑。模板中的中英文已填入患者与医生资料。使用「导出 PDF」可保存完整格式的副本。',
            'zh-Hant': '像 Word 一樣編輯。範本中的中英文已填入病人與醫生資料。使用「匯出 PDF」可儲存完整格式的副本。'
        },
        'con.forms.histTagsLabel': { en: 'History fields', 'zh-CN': '病史字段', 'zh-Hant': '病史欄位' },
        'con.forms.editingExisting': { en: 'Editing saved document', 'zh-CN': '正在编辑已保存文件', 'zh-Hant': '正在編輯已儲存文件' },
        'con.forms.btnNewDoc': { en: '＋ New document', 'zh-CN': '＋ 新建文件', 'zh-Hant': '＋ 新增文件' },
        'con.forms.btnExportPdf': { en: 'Export PDF', 'zh-CN': '导出 PDF', 'zh-Hant': '匯出 PDF' },
        'con.forms.exportPdfWorking': { en: 'Exporting PDF…', 'zh-CN': '正在导出 PDF…', 'zh-Hant': '正在匯出 PDF…' },
        'con.forms.exportPdfOk': {
            en: 'PDF exported and saved to patient record.',
            'zh-CN': 'PDF 已导出并保存到患者档案。',
            'zh-Hant': 'PDF 已匯出並儲存到患者檔案。'
        },
        'con.forms.exportPdfFailed': {
            en: 'PDF export failed: {MSG}\n\nIf this mentions row-level security, run patient_documents.sql in Supabase SQL Editor.',
            'zh-CN': 'PDF 导出失败：{MSG}\n\n若提示 row-level security，请在 Supabase SQL 编辑器中运行 patient_documents.sql。',
            'zh-Hant': 'PDF 匯出失敗：{MSG}\n\n若提示 row-level security，請在 Supabase SQL 編輯器中執行 patient_documents.sql。'
        },
        'con.forms.pdfExportUnavailable': {
            en: 'PDF export is not loaded. Refresh the page and try again.',
            'zh-CN': 'PDF 导出模块未加载。请刷新页面后重试。',
            'zh-Hant': 'PDF 匯出模組未載入。請重新整理頁面後再試。'
        },
        'con.forms.btnOpenPdf': { en: 'Open PDF', 'zh-CN': '打开 PDF', 'zh-Hant': '開啟 PDF' },
        'con.forms.pdfOpenMissingPath': {
            en: 'Could not locate the saved PDF file for this document.',
            'zh-CN': '找不到此文件对应的 PDF 文件。',
            'zh-Hant': '找不到此文件對應的 PDF 檔案。'
        },
        'con.forms.pdfEditorUnavailable': {
            en: 'PDF Editor is not loaded. Open Tools → PDF Editor first.',
            'zh-CN': 'PDF 编辑器未加载。请先从工具打开 PDF 编辑器。',
            'zh-Hant': 'PDF 編輯器未載入。請先從工具開啟 PDF 編輯器。'
        },
        'con.forms.updatedOk': { en: 'Document updated.', 'zh-CN': '文件已更新。', 'zh-Hant': '文件已更新。' },
        'con.forms.btnPrintOne': { en: 'Print', 'zh-CN': '打印', 'zh-Hant': '列印' },
        'con.forms.printPdfPreparing': {
            en: 'Preparing the saved PDF…',
            'zh-CN': '正在准备已保存的 PDF…',
            'zh-Hant': '正在準備已儲存的 PDF…'
        },
        'con.forms.patientLabel': { en: '{NAME} (#{NO})', 'zh-CN': '{NAME}（#{NO}）', 'zh-Hant': '{NAME}（#{NO}）' },
        'con.forms.generateTitle': { en: 'Generate Document', 'zh-CN': '生成文件', 'zh-Hant': '產生文件' },
        'con.forms.doctorLine': { en: 'Doctor:', 'zh-CN': '医生：', 'zh-Hant': '醫生：' },
        'con.forms.fieldTemplate': { en: 'Template', 'zh-CN': '模板', 'zh-Hant': '範本' },
        'con.forms.fieldDocName': { en: 'Document Name', 'zh-CN': '文件名称', 'zh-Hant': '文件名稱' },
        'con.forms.sickLeaveFrom': { en: 'Sick leave from', 'zh-CN': '病假由', 'zh-Hant': '病假由' },
        'con.forms.sickLeaveTo': { en: 'Sick leave to', 'zh-CN': '病假至', 'zh-Hant': '病假至' },
        'con.forms.sickLeaveHint': {
            en: 'Sick-leave dates default to today; the preview updates when you change them. Type the diagnosis on the certificate at the centred {diagnosis} line. Clinic letterhead on top; doctor signature at the bottom.',
            'zh-CN': '病假日期默认为今天；更改日期会更新预览。请在证书居中行的 {diagnosis} 处输入诊断。上方为诊所信头；下方为医生签署栏。',
            'zh-Hant': '病假日期預設為今天；更改日期會更新預覽。請在證書置中行的 {diagnosis} 處輸入診斷。上方為診所信頭；下方為醫生簽署欄。'
        },
        'con.forms.referralHint': {
            en: 'Patient, date, and doctor details fill in automatically. Replace {referred_to}, {diagnosis}, and {remarks} in the letter body. Doctor name and qualifications appear in the letterhead footer below (Configuration → Document Templates).',
            'zh-CN': '患者、日期与医生资料会自动填入。请在正文中填写 {referred_to}、{diagnosis} 和 {remarks}。医生姓名与资格显示在下方信头页脚（配置 → 文档模板）。',
            'zh-Hant': '病人、日期與醫生資料會自動填入。請在正文中填寫 {referred_to}、{diagnosis} 和 {remarks}。醫生姓名與資格顯示在下方信頭頁腳（配置 → 文件範本）。'
        },
        'con.forms.sickLeavePendingPh': {
            en: 'Select sick-leave from and to dates above to generate the certificate preview.',
            'zh-CN': '请在上方选择病假起止日期以生成证明预览。',
            'zh-Hant': '請在上方選擇病假起止日期以產生證明預覽。'
        },
        'con.forms.alertSickLeaveDates': {
            en: 'Please enter sick-leave from and to dates before saving or printing.',
            'zh-CN': '请先填写病假起止日期，再储存或列印。',
            'zh-Hant': '請先填寫病假起止日期，再儲存或列印。'
        },
        'con.forms.phDocName': { en: 'e.g. Consent Form (Implant)', 'zh-CN': '例如：植牙同意书', 'zh-Hant': '例如：植牙同意書' },
        'con.forms.selectTemplatePh': { en: 'Select a template…', 'zh-CN': '选择模板…', 'zh-Hant': '選擇範本…' },
        'con.forms.loadingTemplates': { en: 'Loading templates...', 'zh-CN': '加载模板中…', 'zh-Hant': '載入範本中…' },
        'con.forms.errTemplates': { en: 'Error loading templates', 'zh-CN': '加载模板失败', 'zh-Hant': '載入範本失敗' },
        'con.forms.noTemplates': { en: 'No templates available', 'zh-CN': '暂无可用模板', 'zh-Hant': '暫無可用範本' },
        'con.forms.selectTemplateOpt': { en: '-- Select Template --', 'zh-CN': '-- 选择模板 --', 'zh-Hant': '-- 選擇範本 --' },
        'con.forms.fontSizeSmall': { en: 'Small', 'zh-CN': '小', 'zh-Hant': '小' },
        'con.forms.fontSizeNormal': { en: 'Normal', 'zh-CN': '正常', 'zh-Hant': '正常' },
        'con.forms.fontSizeLarge': { en: 'Large', 'zh-CN': '大', 'zh-Hant': '大' },
        'con.forms.fontSizeXLarge': { en: 'X-Large', 'zh-CN': '特大', 'zh-Hant': '特大' },
        'con.forms.toolBoldTitle': { en: 'Bold', 'zh-CN': '粗体', 'zh-Hant': '粗體' },
        'con.forms.toolUnderlineTitle': { en: 'Underline', 'zh-CN': '下划线', 'zh-Hant': '底線' },
        'con.forms.toolItalicTitle': { en: 'Italic', 'zh-CN': '斜体', 'zh-Hant': '斜體' },
        'con.forms.toolAlignLeft': { en: 'Align left', 'zh-CN': '左对齐', 'zh-Hant': '靠左對齊' },
        'con.forms.toolAlignCenter': { en: 'Align centre', 'zh-CN': '居中', 'zh-Hant': '置中' },
        'con.forms.toolAlignRight': { en: 'Align right', 'zh-CN': '右对齐', 'zh-Hant': '靠右對齊' },
        'con.forms.toolBulletList': { en: '• Bullet list', 'zh-CN': '• 项目符号列表', 'zh-Hant': '• 項目符號清單' },
        'con.forms.tagPatientName': { en: 'Patient name', 'zh-CN': '患者姓名', 'zh-Hant': '病人姓名' },
        'con.forms.tagPatientNameHint': { en: 'Insert {patient_name}', 'zh-CN': '插入 {patient_name}', 'zh-Hant': '插入 {patient_name}' },
        'con.forms.tagPatientNo': { en: 'Patient no.', 'zh-CN': '患者编号', 'zh-Hant': '病人編號' },
        'con.forms.tagPatientNoHint': { en: 'Insert {patient_no}', 'zh-CN': '插入 {patient_no}', 'zh-Hant': '插入 {patient_no}' },
        'con.forms.tagDoctorName': { en: 'Doctor name', 'zh-CN': '医生姓名', 'zh-Hant': '醫生姓名' },
        'con.forms.tagDoctorNameHint': { en: 'Insert {doctor_name}', 'zh-CN': '插入 {doctor_name}', 'zh-Hant': '插入 {doctor_name}' },
        'con.forms.tagDate': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'con.forms.tagDateHint': { en: 'Insert {date}', 'zh-CN': '插入 {date}', 'zh-Hant': '插入 {date}' },
        'con.forms.btnSaveOnly': { en: '💾 Save only', 'zh-CN': '💾 仅保存', 'zh-Hant': '💾 僅儲存' },
        'con.forms.btnSavePrint': { en: '🖨️ Save & Print', 'zh-CN': '🖨️ 保存并打印', 'zh-Hant': '🖨️ 儲存並列印' },
        'con.forms.btnSearchExisting': { en: '🔎 Search Existing', 'zh-CN': '🔎 搜索已有', 'zh-Hant': '🔎 搜尋已有' },
        'con.forms.shell.title': { en: 'Header/Footer Format', 'zh-CN': '页眉/页脚格式', 'zh-Hant': '頁首/頁尾格式' },
        'con.forms.shell.saveBtn': { en: 'Save Format', 'zh-CN': '保存格式', 'zh-Hant': '儲存格式' },
        'con.forms.shell.previewBtn': { en: 'Preview Header/Footer', 'zh-CN': '预览页眉/页脚', 'zh-Hant': '預覽頁首/頁尾' },
        'con.forms.shell.previewHideBtn': { en: 'Hide Preview', 'zh-CN': '隐藏预览', 'zh-Hant': '隱藏預覽' },
        'con.forms.shell.previewHeader': { en: 'Header Preview', 'zh-CN': '页眉预览', 'zh-Hant': '頁首預覽' },
        'con.forms.shell.previewFooter': { en: 'Footer Preview', 'zh-CN': '页脚预览', 'zh-Hant': '頁尾預覽' },
        'con.forms.shell.resetBtn': { en: 'Reset Default', 'zh-CN': '恢复默认', 'zh-Hant': '還原預設' },
        'con.forms.shell.headerLabel': { en: 'Header HTML', 'zh-CN': '页眉 HTML', 'zh-Hant': '頁首 HTML' },
        'con.forms.shell.footerLabel': { en: 'Footer HTML', 'zh-CN': '页脚 HTML', 'zh-Hant': '頁尾 HTML' },
        'con.forms.shell.hint': { en: 'Header/footer placeholders include {doctor_qualification}, {doctor_qualification_chi}, {clinic_name}, {clinic_address_chi}, {doctor_eng}, {doctor_chi}, and all patient/date tags.', 'zh-CN': '页眉/页脚占位符含 {doctor_qualification}、{doctor_qualification_chi}、{clinic_name}、{clinic_address_chi}、{doctor_eng}、{doctor_chi} 及所有患者/日期标签。', 'zh-Hant': '頁首/頁尾佔位符含 {doctor_qualification}、{doctor_qualification_chi}、{clinic_name}、{clinic_address_chi}、{doctor_eng}、{doctor_chi} 及所有病人/日期標籤。' },
        'con.forms.shell.saved': { en: '✅ Header/footer format saved.', 'zh-CN': '✅ 页眉/页脚格式已保存。', 'zh-Hant': '✅ 頁首/頁尾格式已儲存。' },
        'con.forms.shell.resetConfirm': { en: 'Reset header/footer format to default?', 'zh-CN': '要将页眉/页脚格式恢复默认吗？', 'zh-Hant': '要將頁首/頁尾格式還原預設嗎？' },
        'con.forms.shell.resetDone': { en: '✅ Header/footer reset to default.', 'zh-CN': '✅ 页眉/页脚已恢复默认。', 'zh-Hant': '✅ 頁首/頁尾已還原預設。' },
        'con.forms.shell.resetDoneLocal': { en: 'Reset to default for this session only (database unavailable).', 'zh-CN': '已恢复默认（仅当前会话，数据库不可用）。', 'zh-Hant': '已還原預設（僅目前會話，資料庫不可用）。' },
        'con.forms.shell.savedLocalOnly': { en: 'Saved for this session only (database unavailable).', 'zh-CN': '仅在当前会话保存（数据库不可用）。', 'zh-Hant': '僅在目前會話儲存（資料庫不可用）。' },
        'con.forms.shell.saveFailed': { en: 'Save failed: {MSG}', 'zh-CN': '保存失败：{MSG}', 'zh-Hant': '儲存失敗：{MSG}' },
        'con.forms.existingTitle': { en: 'Existing Documents', 'zh-CN': '已有文件', 'zh-Hant': '已有文件' },
        'con.forms.selectAll': { en: 'Select all', 'zh-CN': '全选', 'zh-Hant': '全選' },
        'con.forms.btnPrint': { en: '🖨️ Print', 'zh-CN': '🖨️ 打印', 'zh-Hant': '🖨️ 列印' },
        'con.forms.btnDelete': { en: '🗑 Delete', 'zh-CN': '🗑 删除', 'zh-Hant': '🗑 刪除' },
        'con.forms.btnOpen': { en: 'Open', 'zh-CN': '打开', 'zh-Hant': '開啟' },
        'con.forms.printDocTitle': { en: 'Print', 'zh-CN': '打印', 'zh-Hant': '列印' },
        'con.forms.alertSelectPatient': { en: 'Select a patient first.', 'zh-CN': '请先选择患者。', 'zh-Hant': '請先選擇病人。' },
        'con.forms.alertSelectTemplate': { en: 'Please select a template.', 'zh-CN': '请选择模板。', 'zh-Hant': '請選擇範本。' },
        'con.forms.alertDocName': { en: 'Please enter a document name.', 'zh-CN': '请输入文件名称。', 'zh-Hant': '請輸入文件名稱。' },
        'con.forms.alertEmpty': { en: 'Document is empty.', 'zh-CN': '文件内容为空。', 'zh-Hant': '文件內容為空。' },
        'con.forms.savedOk': { en: '✅ Document saved.', 'zh-CN': '✅ 文件已保存。', 'zh-Hant': '✅ 文件已儲存。' },
        'con.forms.loadingDocs': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'con.forms.noDocs': { en: 'No documents found.', 'zh-CN': '未找到文件。', 'zh-Hant': '未找到文件。' },
        'con.forms.deleteConfirm': { en: 'Delete {N} document(s)? This cannot be undone.', 'zh-CN': '删除 {N} 份文件？此操作无法撤销。', 'zh-Hant': '刪除 {N} 份文件？此操作無法復原。' },
        'con.note.alertSelectPatient': { en: 'Select a patient first.', 'zh-CN': '请先选择患者。', 'zh-Hant': '請先選擇病人。' },
        'con.note.alertEnterNote': { en: 'Please enter a note.', 'zh-CN': '请输入记录。', 'zh-Hant': '請輸入記錄。' },
        'con.note.deleteConfirm': { en: 'Delete this note?', 'zh-CN': '删除此记录？', 'zh-Hant': '刪除此記錄？' },
        'con.note.needDoctor': { en: 'Choose the doctor for this note first (Doctor picker at the top).', 'zh-CN': '请先选择此记录的医生（顶部医生选择）。', 'zh-Hant': '請先選擇此記錄的醫生（頂部醫生選擇）。' },
        'con.note.forDoctor': { en: 'For: Dr {NAME}', 'zh-CN': '医生：{NAME}', 'zh-Hant': '醫生：{NAME}' },
        'con.note.chooseDoctor': { en: 'Choose doctor', 'zh-CN': '选择医生', 'zh-Hant': '選擇醫生' },
        'con.note.doctorChipTitle': { en: 'Doctor responsible for this note — change it in the Doctor picker', 'zh-CN': '此记录的负责医生 — 可在医生选择中更改', 'zh-Hant': '此記錄的負責醫生 — 可在醫生選擇中更改' },
        'con.note.writtenBy': { en: 'written by {NAME}', 'zh-CN': '由 {NAME} 输入', 'zh-Hant': '由 {NAME} 輸入' },
        'con.note.ctrlEnterHint': { en: 'Ctrl+Enter to save', 'zh-CN': 'Ctrl+Enter 保存', 'zh-Hant': 'Ctrl+Enter 儲存' },
        'con.note.modeLbl': { en: 'Note layout', 'zh-CN': '记录格式', 'zh-Hant': '記錄格式' },
        'con.note.modeSections': { en: 'Sections', 'zh-CN': '分段', 'zh-Hant': '分段' },
        'con.note.modeFree': { en: 'Free text', 'zh-CN': '自由文字', 'zh-Hant': '自由文字' },
        'con.note.micTitle': { en: 'Dictate into the current field', 'zh-CN': '语音输入到当前栏位', 'zh-Hant': '語音輸入到目前欄位' },
        'con.note.micError': { en: 'Dictation problem: {ERR}', 'zh-CN': '语音输入问题：{ERR}', 'zh-Hant': '語音輸入問題：{ERR}' },
        'con.note.micLangLbl': { en: 'Dictation language (separate from the display language)', 'zh-CN': '语音输入语言（与界面语言分开）', 'zh-Hant': '語音輸入語言（與介面語言分開）' },
        'con.note.micLang.enGB': { en: 'English (UK)', 'zh-CN': '英语（英式）', 'zh-Hant': '英語（英式）' },
        'con.note.micLang.enUS': { en: 'English (US)', 'zh-CN': '英语（美式）', 'zh-Hant': '英語（美式）' },
        'con.note.micLang.yue': { en: 'Cantonese 廣東話', 'zh-CN': '粤语 廣東話', 'zh-Hant': '廣東話' },
        'con.note.micLang.cmn': { en: 'Mandarin 普通话', 'zh-CN': '普通话', 'zh-Hant': '普通話' },
        'con.note.teachAsk': { en: 'Always change “{FROM}” → “{TO}” when dictating?', 'zh-CN': '以后语音输入时总是把“{FROM}”改为“{TO}”？', 'zh-Hant': '以後語音輸入時總是把「{FROM}」改為「{TO}」？' },
        'con.note.altsLbl': { en: 'Did you mean:', 'zh-CN': '您是否想说：', 'zh-Hant': '您是否想說：' },
        'con.note.altsDismiss': { en: 'Dismiss', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'con.note.teachYes': { en: 'Always', 'zh-CN': '总是', 'zh-Hant': '總是' },
        'con.note.teachNo': { en: 'No', 'zh-CN': '不用', 'zh-Hant': '不用' },
        'con.note.teachSaved': { en: 'Saved — “{FROM}” will become “{TO}”.', 'zh-CN': '已保存 —“{FROM}”将改为“{TO}”。', 'zh-Hant': '已儲存 —「{FROM}」將改為「{TO}」。' },
        'con.note.fixesTitle': { en: 'Dictation corrections', 'zh-CN': '语音输入更正', 'zh-Hant': '語音輸入更正' },
        'con.note.fixesEmpty': { en: 'No saved corrections yet. When you fix a dictated word, you will be offered to remember it.', 'zh-CN': '尚未保存更正。修改语音输入的字词后，系统会询问是否记住。', 'zh-Hant': '尚未儲存更正。修改語音輸入的字詞後，系統會詢問是否記住。' },
        'con.note.fixesBuiltin': { en: 'Built-in dental fixes are always on (e.g. ceiling → scaling, plague → plaque, buckle → buccal, “four six” → 46).', 'zh-CN': '内置牙科更正始终启用（例如 ceiling → scaling、plague → plaque、buckle → buccal、“four six” → 46）。', 'zh-Hant': '內置牙科更正一直啟用（例如 ceiling → scaling、plague → plaque、buckle → buccal、「four six」→ 46）。' },
        'con.note.fixesBtn': { en: 'Corrections', 'zh-CN': '更正', 'zh-Hant': '更正' },
        'con.note.fixesFromPh': { en: 'Heard (e.g. ceiling)', 'zh-CN': '听成（例如 ceiling）', 'zh-Hant': '聽成（例如 ceiling）' },
        'con.note.fixesToPh': { en: 'Should be (e.g. scaling)', 'zh-CN': '应为（例如 scaling）', 'zh-Hant': '應為（例如 scaling）' },
        'con.note.fixesAdd': { en: 'Add', 'zh-CN': '添加', 'zh-Hant': '新增' },
        'con.note.fixesSyncOk': { en: '✓ Saved to your login — available on every computer.', 'zh-CN': '✓ 已保存到您的账户 — 每部电脑都可使用。', 'zh-Hant': '✓ 已儲存到您的帳戶 — 每部電腦都可使用。' },
        'con.note.fixesSyncing': { en: 'Syncing with your login…', 'zh-CN': '正在与您的账户同步…', 'zh-Hant': '正在與您的帳戶同步…' },
        'con.note.fixesSyncLocal': { en: 'Saved on this computer only for now (offline or not logged in); will sync later.', 'zh-CN': '暂时只保存在这部电脑（离线或未登录），稍后会同步。', 'zh-Hant': '暫時只儲存在這部電腦（離線或未登入），稍後會同步。' },
        'con.note.fixesDel': { en: 'Remove this correction', 'zh-CN': '删除此更正', 'zh-Hant': '刪除此更正' },
        'con.note.micStop': { en: 'Stop dictation', 'zh-CN': '停止语音输入', 'zh-Hant': '停止語音輸入' },
        'con.note.micStarting': { en: 'Starting microphone… allow it if Chrome asks', 'zh-CN': '正在启动麦克风… 如浏览器询问请允许', 'zh-Hant': '正在啟動咪高峰… 如瀏覽器詢問請允許' },
        'con.note.micListening': { en: 'Listening → {SECTION} — speak now', 'zh-CN': '聆听中 → {SECTION}，请说话', 'zh-Hant': '聆聽中 → {SECTION}，請說話' },
        'con.note.micBlocked': { en: 'Microphone blocked — click the icon at the left of the address bar and allow Microphone, then try again.', 'zh-CN': '麦克风被封锁 — 请点网址栏左边的图示并允许麦克风，然后再试。', 'zh-Hant': '咪高峰被封鎖 — 請點網址列左邊的圖示並允許咪高峰，然後再試。' },
        'con.note.micNoDevice': { en: 'No microphone found — plug one in or check Windows sound settings.', 'zh-CN': '找不到麦克风 — 请接上或检查 Windows 声音设定。', 'zh-Hant': '找不到咪高峰 — 請接上或檢查 Windows 聲音設定。' },
        'con.note.micNetwork': { en: 'Speech service unreachable — Chrome dictation needs an internet connection.', 'zh-CN': '无法连接语音服务 — Chrome 语音输入需要互联网连接。', 'zh-Hant': '無法連接語音服務 — Chrome 語音輸入需要互聯網連線。' },
        'con.note.micInsecure': { en: 'Dictation needs https or localhost / 127.0.0.1.', 'zh-CN': '语音输入需要 https 或 localhost / 127.0.0.1。', 'zh-Hant': '語音輸入需要 https 或 localhost / 127.0.0.1。' },
        'con.note.micUnsupported': { en: 'This browser has no speech recognition — use Chrome or Edge.', 'zh-CN': '此浏览器不支持语音识别 — 请用 Chrome 或 Edge。', 'zh-Hant': '此瀏覽器不支援語音識別 — 請用 Chrome 或 Edge。' },
        'con.note.sec.co': { en: 'Chief complaint', 'zh-CN': '主诉', 'zh-Hant': '主訴' },
        'con.note.sec.mh': { en: 'Medical history', 'zh-CN': '病史', 'zh-Hant': '病史' },
        'con.note.sec.hpc': { en: 'History of presenting complaint', 'zh-CN': '现病史', 'zh-Hant': '現病史' },
        'con.note.sec.eo': { en: 'Extra-oral examination', 'zh-CN': '口外检查', 'zh-Hant': '口外檢查' },
        'con.note.sec.io': { en: 'Intra-oral examination', 'zh-CN': '口内检查', 'zh-Hant': '口內檢查' },
        'con.note.sec.xr': { en: 'X-rays', 'zh-CN': 'X 光', 'zh-Hant': 'X 光' },
        'con.note.sec.si': { en: 'Special investigation', 'zh-CN': '特殊检查', 'zh-Hant': '特殊檢查' },
        'con.note.sec.tx': { en: 'Treatment', 'zh-CN': '治疗', 'zh-Hant': '治療' },
        'con.note.sec.px': { en: 'Prescription', 'zh-CN': '处方', 'zh-Hant': '處方' },
        'con.note.sec.ohi': { en: 'Oral hygiene instruction', 'zh-CN': '口腔卫生指导', 'zh-Hant': '口腔衛生指導' },
        'con.note.sec.next': { en: 'Next visit', 'zh-CN': '下次覆诊', 'zh-Hant': '下次覆診' },
        'con.note.sec.other': { en: 'Other notes', 'zh-CN': '其他', 'zh-Hant': '其他' },
        'con.note.tooth': { en: 'Tooth', 'zh-CN': '牙位', 'zh-Hant': '牙位' },
        'con.note.toothTitle': { en: 'Tooth (FDI)', 'zh-CN': '牙位（FDI）', 'zh-Hant': '牙位（FDI）' },
        'con.note.toothPrimary': { en: 'Primary', 'zh-CN': '乳牙', 'zh-Hant': '乳牙' },
        'con.note.toothHint': { en: 'Pick surfaces first (optional), then a tooth. Click more teeth to add them.', 'zh-CN': '可先选牙面，再点牙位；继续点选可加入更多牙位。', 'zh-Hant': '可先選牙面，再點牙位；繼續點選可加入更多牙位。' },
        'con.note.close': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'con.note.addPhrase': { en: 'Phrase', 'zh-CN': '常用语', 'zh-Hant': '常用語' },
        'con.note.addPhraseTitle': { en: 'Add your own phrase to this section', 'zh-CN': '为此段加入自订常用语', 'zh-Hant': '為此段加入自訂常用語' },
        'con.note.addPhrasePrompt': { en: 'New phrase for {SECTION}:', 'zh-CN': '{SECTION} 的新常用语：', 'zh-Hant': '{SECTION} 的新常用語：' },
        'con.note.removePhrase': { en: 'Remove phrase', 'zh-CN': '移除常用语', 'zh-Hant': '移除常用語' },
        'con.note.replaceWithTemplate': { en: 'Replace the current note with this template?', 'zh-CN': '以此模板取代目前的记录？', 'zh-Hant': '以此範本取代目前的記錄？' },
        'con.note.draftUnsaved': { en: 'Unsaved…', 'zh-CN': '未保存…', 'zh-Hant': '未儲存…' },
        'con.note.draftSaved': { en: 'Draft saved {TIME}', 'zh-CN': '草稿已保存 {TIME}', 'zh-Hant': '草稿已儲存 {TIME}' },
        'con.note.draftRestored': { en: 'Draft restored ({TIME})', 'zh-CN': '已恢复草稿（{TIME}）', 'zh-Hant': '已還原草稿（{TIME}）' },
        'con.note.draftKept': { en: 'Unsaved note kept as a draft — it will be back when you reopen this patient.', 'zh-CN': '未保存的记录已存为草稿，重新打开此患者时会恢复。', 'zh-Hant': '未儲存的記錄已存為草稿，重新打開此病人時會還原。' },
        'con.note.allergyChip': { en: 'Allergy: {TEXT}', 'zh-CN': '过敏：{TEXT}', 'zh-Hant': '過敏：{TEXT}' },
        'con.note.allergyTitle': { en: 'From the patient record', 'zh-CN': '来自患者资料', 'zh-Hant': '來自病人資料' },
        'con.note.todayLbl': { en: 'Today:', 'zh-CN': '今日：', 'zh-Hant': '今日：' },
        'con.note.insertInto': { en: 'Add to {SECTION}', 'zh-CN': '加入{SECTION}', 'zh-Hant': '加入{SECTION}' },
        'con.note.lastPlan': { en: 'Last plan ({WHEN}):', 'zh-CN': '上次计划（{WHEN}）：', 'zh-Hant': '上次計劃（{WHEN}）：' },
        'con.note.carryAdd': { en: 'Add to Tx', 'zh-CN': '加入治疗', 'zh-Hant': '加入治療' },
        'con.note.searchPh': { en: 'Search notes…', 'zh-CN': '搜索记录…', 'zh-Hant': '搜尋記錄…' },
        'con.note.doctorFilterLbl': { en: 'Filter by doctor', 'zh-CN': '按医生筛选', 'zh-Hant': '按醫生篩選' },
        'con.note.allDoctors': { en: 'All doctors', 'zh-CN': '所有医生', 'zh-Hant': '所有醫生' },
        'con.note.showDeleted': { en: 'Show deleted', 'zh-CN': '显示已删除', 'zh-Hant': '顯示已刪除' },
        'con.note.noMatch': { en: 'No notes match the filter.', 'zh-CN': '没有符合筛选的记录。', 'zh-Hant': '沒有符合篩選的記錄。' },
        'con.note.showMore': { en: 'Show more', 'zh-CN': '展开', 'zh-Hant': '展開' },
        'con.note.showLess': { en: 'Show less', 'zh-CN': '收起', 'zh-Hant': '收起' },
        'con.note.printOne': { en: 'Print this note', 'zh-CN': '打印此记录', 'zh-Hant': '列印此記錄' },
        'con.note.editedBy': { en: 'edited {TIME} by {NAME}', 'zh-CN': '{NAME} 于 {TIME} 修改', 'zh-Hant': '{NAME} 於 {TIME} 修改' },
        'con.note.versions': { en: '{N} earlier version(s)', 'zh-CN': '{N} 个旧版本', 'zh-Hant': '{N} 個舊版本' },
        'con.note.versionMeta': { en: 'Version before {WHEN} · {NAME}', 'zh-CN': '{WHEN} 前的版本 · {NAME}', 'zh-Hant': '{WHEN} 前的版本 · {NAME}' },
        'con.note.deletedBy': { en: 'Deleted {WHEN} by {NAME}', 'zh-CN': '{NAME} 于 {WHEN} 删除', 'zh-Hant': '{NAME} 於 {WHEN} 刪除' },
        'con.note.addendum': { en: 'Add addendum', 'zh-CN': '补充记录', 'zh-Hant': '補充記錄' },
        'con.note.addendumTag': { en: 'Addendum', 'zh-CN': '补充', 'zh-Hant': '補充' },
        'con.note.addendumFor': { en: 'Addendum to the note of {WHEN}', 'zh-CN': '补充 {WHEN} 的记录', 'zh-Hant': '補充 {WHEN} 的記錄' },
        'con.note.addendumPh': { en: 'What needs adding or correcting? The original note stays unchanged.', 'zh-CN': '需要补充或更正什么？原记录保持不变。', 'zh-Hant': '需要補充或更正甚麼？原記錄保持不變。' },
        'con.note.addendumSave': { en: 'Save addendum', 'zh-CN': '保存补充', 'zh-Hant': '儲存補充' },
        'con.note.addendumPrefix': { en: '[Addendum to note of {WHEN}]', 'zh-CN': '[补充 {WHEN} 的记录]', 'zh-Hant': '[補充 {WHEN} 的記錄]' },
        'con.alert.loadPatientFail': { en: 'Could not load patient data.', 'zh-CN': '无法加载患者资料。', 'zh-Hant': '無法載入病人資料。' },
        'con.forms.alertSaveFailed': {
            en: 'Save failed: {MSG}\n\nIf this is the first time using Forms/Letters, create the Supabase table "patient_documents".',
            'zh-CN': '保存失败：{MSG}\n\n若首次使用表格/信件，请在 Supabase 创建 "patient_documents" 表。',
            'zh-Hant': '儲存失敗：{MSG}\n\n若首次使用表格/信件，請在 Supabase 建立 "patient_documents" 表。'
        },
        'con.alert.popupBlocked': { en: 'Please allow popups to print.', 'zh-CN': '请允许弹出窗口以便打印。', 'zh-Hant': '請允許彈出視窗以便列印。' },
        'con.alert.deleteFailed': { en: 'Delete failed: {MSG}', 'zh-CN': '删除失败：{MSG}', 'zh-Hant': '刪除失敗：{MSG}' },
        'con.alert.printFailed': { en: 'Print failed: {MSG}', 'zh-CN': '打印失败：{MSG}', 'zh-Hant': '列印失敗：{MSG}' },
        'con.alert.loadDocFail': { en: 'Could not load document.', 'zh-CN': '无法加载文件。', 'zh-Hant': '無法載入文件。' },
        'con.rx.alertLabelNeedPatient': {
            en: 'Please select a patient first (patient no. and name appear on the label).',
            'zh-CN': '请先选择患者（标签须显示患者编号及姓名）。',
            'zh-Hant': '請先選擇病人（標籤須顯示病人編號及姓名）。'
        },
        'con.rx.alertLabelNeedDrug': { en: 'Please select a drug first.', 'zh-CN': '请先选择药品。', 'zh-Hant': '請先選擇藥物。' },
        'con.rx.alertPopupBlocked': {
            en: '⚠️ Please allow popups for this site to print labels.\nLook for the blocked popup icon in your browser address bar.',
            'zh-CN': '⚠️ 请允许此网站弹出窗口以打印标签。\n请查看浏览器地址栏的弹出窗口拦截图标。',
            'zh-Hant': '⚠️ 請允許此網站彈出視窗以列印標籤。\n請查看瀏覽器網址列的彈出視窗攔截圖示。'
        },
        'con.rx.confirmDeleteMaster': { en: 'Delete this drug from the master list?', 'zh-CN': '从主清单删除此药品？', 'zh-Hant': '從主清單刪除此藥物？' },
        'con.rx.drugListLoading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'con.rx.drugListEmpty': { en: 'No drugs in list.', 'zh-CN': '清单中没有药品。', 'zh-Hant': '清單中沒有藥物。' },
        'con.rx.dlFormAddTitle': { en: '➕ Add New Drug', 'zh-CN': '➕ 新建药品', 'zh-Hant': '➕ 新增藥物' },
        'con.rx.dlFormEditTitle': { en: '✏️ Edit Drug', 'zh-CN': '✏️ 编辑药品', 'zh-Hant': '✏️ 編輯藥物' },
        'con.rx.drugListEdit': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'con.rx.drugListDel': { en: 'Del', 'zh-CN': '删', 'zh-Hant': '刪' },
        'con.alert.medLoadFail': { en: 'Error loading medical history: {MSG}', 'zh-CN': '加载病史失败：{MSG}', 'zh-Hant': '載入病史失敗：{MSG}' },
        'con.alert.medReadOnly': { en: 'Medical history is locked by program settings.', 'zh-CN': '病史已被程序设置锁定。', 'zh-Hant': '病史已被程式設定鎖定。' },
        'con.alert.denReadOnly': { en: 'Dental history is locked by program settings.', 'zh-CN': '牙科病史已被程序设置锁定。', 'zh-Hant': '牙科病史已被程式設定鎖定。' },
        'con.note.addTermDisabled': { en: 'Adding or editing note templates is disabled in Program Settings.', 'zh-CN': '程序设置已禁止添加或编辑笔记模板。', 'zh-Hant': '程式設定已禁止新增或編輯筆記範本。' },
        'con.alert.denLoadFail': { en: 'Error loading dental history: {MSG}', 'zh-CN': '加载牙科病史失败：{MSG}', 'zh-Hant': '載入牙科病史失敗：{MSG}' },
        'con.alert.noPatientSelected': { en: 'No patient selected.', 'zh-CN': '未选择患者。', 'zh-Hant': '未選擇病人。' },
        'con.alert.medSaved': { en: '✅ Medical history saved for {NAME}', 'zh-CN': '✅ 病史已保存 — {NAME}', 'zh-Hant': '✅ 病史已儲存 — {NAME}' },
        'con.alert.denSaved': { en: '✅ Dental history saved for {NAME}', 'zh-CN': '✅ 牙科病史已保存 — {NAME}', 'zh-Hant': '✅ 牙科病史已儲存 — {NAME}' },
        'con.banner.noShort': { en: 'No:', 'zh-CN': '编号：', 'zh-Hant': '編號：' },
        'con.banner.dobShort': { en: 'DOB:', 'zh-CN': '出生：', 'zh-Hant': '出生：' },

        'cfg.btn.saveClinic': { en: 'Save Clinic', 'zh-CN': '保存诊所', 'zh-Hant': '儲存診所' },
        'cfg.btn.saveDoctor': { en: 'Save Doctor', 'zh-CN': '保存医生', 'zh-Hant': '儲存醫生' },
        'cfg.btn.saveMethod': { en: 'Save Method', 'zh-CN': '保存方式', 'zh-Hant': '儲存方式' },
        'cfg.btn.saveItem': { en: 'Save Item', 'zh-CN': '保存项目', 'zh-Hant': '儲存項目' },
        'cfg.btn.saveTemplate': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'cfg.btn.close': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'cfg.btn.addTemplate': { en: '+ Add Template', 'zh-CN': '+ 添加模板', 'zh-Hant': '+ 新增範本' },
        'cfg.msg.noTreatmentItems': { en: 'No treatment items found.', 'zh-CN': '未找到治疗项目。', 'zh-Hant': '未找到治療項目。' },
        'cfg.msg.clinicCodeRequired': { en: 'Clinic code is required.', 'zh-CN': '诊所代码为必填。', 'zh-Hant': '診所代碼為必填。' },
        'cfg.msg.doctorCodeRequired': { en: 'Doctor code is required.', 'zh-CN': '医生代码为必填。', 'zh-Hant': '醫生代碼為必填。' },
        'cfg.msg.codeNameRequired': { en: 'Code and Name are required.', 'zh-CN': '代码和名称为必填。', 'zh-Hant': '代碼和名稱為必填。' },
        'cfg.msg.settingsSaved': { en: 'Settings saved.', 'zh-CN': '设置已保存。', 'zh-Hant': '設定已儲存。' },
        'cfg.msg.itemDeleted': { en: 'Item deleted.', 'zh-CN': '项目已删除。', 'zh-Hant': '項目已刪除。' },
        'cfg.msg.clinicDeleted': { en: 'Clinic deleted.', 'zh-CN': '诊所已删除。', 'zh-Hant': '診所已刪除。' },
        'cfg.msg.doctorDeleted': { en: 'Doctor deleted.', 'zh-CN': '医生已删除。', 'zh-Hant': '醫生已刪除。' },
        'cfg.msg.paymentDeleted': { en: 'Payment method deleted.', 'zh-CN': '付款方式已删除。', 'zh-Hant': '付款方式已刪除。' },
        'cfg.msg.templateUpdated': { en: 'Template updated.', 'zh-CN': '模板已更新。', 'zh-Hant': '範本已更新。' },
        'cfg.msg.templateAdded': { en: 'Template added.', 'zh-CN': '模板已添加。', 'zh-Hant': '範本已新增。' },
        'cfg.msg.templateDeleted': { en: 'Template deleted.', 'zh-CN': '模板已删除。', 'zh-Hant': '範本已刪除。' },
        'cfg.msg.seedInserted': { en: 'Seed template inserted.', 'zh-CN': '已插入示例模板。', 'zh-Hant': '已插入示例範本。' },
        'cfg.msg.selectClinicFirst': { en: 'Select a clinic first.', 'zh-CN': '请先选择诊所。', 'zh-Hant': '請先選擇診所。' },
        'cfg.header.templates': { en: 'Document Templates', 'zh-CN': '文档模板', 'zh-Hant': '文件範本' },
        'cfg.tpl.tip': { en: 'Tip: click a row to edit. Use placeholder buttons or Insert custom {tag}. Letter of Attendance seed uses the default header and bilingual body. Preview fills sample data.', 'zh-CN': '提示：点击行编辑。使用占位符按钮或插入自定义 {标签}。「到诊证明信」示例使用默认页眉及双语正文。预览将填入示例数据。', 'zh-Hant': '提示：點擊列編輯。使用佔位符按鈕或插入自訂 {標籤}。「到診證明信」示例使用預設頁首及雙語正文。預覽將填入示例資料。' },
        'cfg.tpl.previewBtn': { en: 'Preview', 'zh-CN': '预览', 'zh-Hant': '預覽' },
        'cfg.tpl.previewHideBtn': { en: 'Hide preview', 'zh-CN': '隐藏预览', 'zh-Hant': '隱藏預覽' },
        'cfg.tpl.previewLabel': { en: 'Preview (sample data)', 'zh-CN': '预览（示例数据）', 'zh-Hant': '預覽（示例資料）' },
        'cfg.tpl.sample.patientNo': { en: 'P-000123', 'zh-CN': 'P-000123', 'zh-Hant': 'P-000123' },
        'cfg.tpl.sample.patientName': { en: 'Jane Chan', 'zh-CN': '陈美玲', 'zh-Hant': '陳美玲' },
        'cfg.tpl.sample.patientChineseName': { en: '陈美玲', 'zh-CN': '陈美玲', 'zh-Hant': '陳美玲' },
        'cfg.tpl.sample.patientPhone': { en: '9123 4567', 'zh-CN': '9123 4567', 'zh-Hant': '9123 4567' },
        'cfg.tpl.sample.patientHkid': { en: 'A123456(7)', 'zh-CN': 'A123456(7)', 'zh-Hant': 'A123456(7)' },
        'cfg.tpl.sample.patientDob': { en: '1990-05-20', 'zh-CN': '1990-05-20', 'zh-Hant': '1990-05-20' },
        'cfg.tpl.sample.patientEmail': { en: 'jane@example.com', 'zh-CN': 'jane@example.com', 'zh-Hant': 'jane@example.com' },
        'cfg.tpl.sample.patientAddress': { en: '123 Sample Road, Hong Kong', 'zh-CN': '香港示例路123号', 'zh-Hant': '香港示例路123號' },
        'cfg.tpl.sample.doctorName': { en: 'Dr Alex Lee', 'zh-CN': '李医生', 'zh-Hant': '李醫生' },
        'cfg.tpl.sample.doctorCode': { en: 'DL01', 'zh-CN': 'DL01', 'zh-Hant': 'DL01' },
        'cfg.tpl.sample.doctorEng': { en: 'Dr Alex Lee', 'zh-CN': 'Dr Alex Lee', 'zh-Hant': 'Dr Alex Lee' },
        'cfg.tpl.sample.doctorChi': { en: '李医生 牙科醫生', 'zh-CN': '李医生 牙科醫生', 'zh-Hant': '李醫生 牙科醫生' },
        'cfg.tpl.sample.clinicName': { en: 'Sample Dental Clinic', 'zh-CN': '示例牙科诊所', 'zh-Hant': '示例牙科診所' },
        'cfg.tpl.sample.clinicNameChi': { en: '示例牙科診所', 'zh-CN': '示例牙科诊所', 'zh-Hant': '示例牙科診所' },
        'cfg.tpl.sample.clinicAddress': { en: '1/F, Sample Building, Central', 'zh-CN': '中环示例大厦1楼', 'zh-Hant': '中環示例大廈1樓' },
        'cfg.tpl.sample.clinicAddressChi': { en: '中環示例大廈1樓', 'zh-CN': '中环示例大厦1楼', 'zh-Hant': '中環示例大廈1樓' },
        'cfg.tpl.sample.clinicTel': { en: '2345 6789', 'zh-CN': '2345 6789', 'zh-Hant': '2345 6789' },
        'cfg.tpl.sample.receiptNo': { en: 'R-2026-0042', 'zh-CN': 'R-2026-0042', 'zh-Hant': 'R-2026-0042' },
        'cfg.tpl.sample.totalAmount': { en: '$1,280.00', 'zh-CN': '$1,280.00', 'zh-Hant': '$1,280.00' },
        'cfg.tpl.sample.dateLong': { en: '04 June, 2026', 'zh-CN': '04 June, 2026', 'zh-Hant': '04 June, 2026' },
        'cfg.tpl.sample.timeOfDayEn': { en: 'afternoon', 'zh-CN': 'afternoon', 'zh-Hant': 'afternoon' },
        'cfg.tpl.sample.timeOfDayChi': { en: '下午', 'zh-CN': '下午', 'zh-Hant': '下午' },
        'cfg.tpl.sample.patientNameUpper': { en: 'HO KWAN YAU', 'zh-CN': 'HO KWAN YAU', 'zh-Hant': 'HO KWAN YAU' },
        'cfg.tpl.sample.doctorQual': { en: 'DENTAL SURGEON BDS(HKU)', 'zh-CN': 'DENTAL SURGEON BDS(HKU)', 'zh-Hant': 'DENTAL SURGEON BDS(HKU)' },
        'cfg.tpl.sample.doctorQualChi': { en: '香港大學牙科醫學士', 'zh-CN': '香港大学牙医学士', 'zh-Hant': '香港大學牙科醫學士' },
        'cfg.tpl.searchPh': { en: 'Search templates…', 'zh-CN': '搜索模板…', 'zh-Hant': '搜尋範本…' },
        'cfg.tpl.noTemplates': { en: 'No templates yet.', 'zh-CN': '尚无模板。', 'zh-Hant': '尚無範本。' },
        'cfg.tpl.thCode': { en: 'Code', 'zh-CN': '代码', 'zh-Hant': '代碼' },
        'cfg.tpl.thName': { en: 'Name', 'zh-CN': '名称', 'zh-Hant': '名稱' },
        'cfg.tpl.thType': { en: 'Type', 'zh-CN': '类型', 'zh-Hant': '類型' },
        'cfg.tpl.yes': { en: 'Yes', 'zh-CN': '是', 'zh-Hant': '是' },
        'cfg.tpl.no': { en: 'No', 'zh-CN': '否', 'zh-Hant': '否' },
        'cfg.tpl.newTemplate': { en: 'New Template', 'zh-CN': '新建模板', 'zh-Hant': '新增範本' },
        'cfg.tpl.editTemplate': { en: 'Edit Template', 'zh-CN': '编辑模板', 'zh-Hant': '編輯範本' },
        'cfg.tpl.editHint': { en: 'Use the word-style editor (no HTML). Insert placeholders for bilingual fields. Staff see filled text when generating documents.', 'zh-CN': '使用 Word 式编辑器（无需 HTML）。插入双语占位符。生成文件时自动填入。', 'zh-Hant': '使用 Word 式編輯器（無需 HTML）。插入雙語佔位符。產生文件時自動填入。' },
        'cfg.tpl.documentBody': { en: 'Document body', 'zh-CN': '正文', 'zh-Hant': '正文' },
        'cfg.tpl.letterheadTitle': { en: 'Clinic letterhead (all documents)', 'zh-CN': '诊所信头（所有文件）', 'zh-Hant': '診所信頭（所有文件）' },
        'cfg.tpl.letterheadHint': { en: 'Header and footer applied automatically to Forms/Letters. Clinic tags include {clinic_name}, {clinic_name_chi}, {clinic_address}, {clinic_address_chi}, {clinic_tel}, {clinic_fax}, {doctor_eng}, {doctor_chi}.', 'zh-CN': '自动应用于表格/信件。诊所标签含 {clinic_name}、{clinic_name_chi}、{clinic_address}、{clinic_address_chi}、{clinic_tel}、{clinic_fax}、{doctor_eng}、{doctor_chi}。', 'zh-Hant': '自動套用於表格/信件。診所標籤含 {clinic_name}、{clinic_name_chi}、{clinic_address}、{clinic_address_chi}、{clinic_tel}、{clinic_fax}、{doctor_eng}、{doctor_chi}。' },
        'cfg.tpl.letterheadHeader': { en: 'Header', 'zh-CN': '页眉', 'zh-Hant': '頁首' },
        'cfg.tpl.letterheadFooter': { en: 'Footer (optional)', 'zh-CN': '页脚（可选）', 'zh-Hant': '頁尾（可選）' },
        'cfg.tpl.letterheadSave': { en: 'Save letterhead', 'zh-CN': '保存信头', 'zh-Hant': '儲存信頭' },
        'cfg.tpl.letterheadSaved': { en: 'Letterhead saved.', 'zh-CN': '信头已保存。', 'zh-Hant': '信頭已儲存。' },
        'cfg.tpl.letterheadPreview': {
            en: 'Preview (filled placeholders)',
            'zh-CN': '预览（已填入占位符）',
            'zh-Hant': '預覽（已填入佔位符）'
        },
        'cfg.tpl.seedLabel': { en: 'Seed templates:', 'zh-CN': '示例模板：', 'zh-Hant': '示例範本：' },
        'cfg.tpl.placeholders': { en: 'Placeholders (click to insert):', 'zh-CN': '占位符（点击插入）：', 'zh-Hant': '佔位符（點擊插入）：' },
        'cfg.tpl.insertCustom': { en: 'Insert custom { }', 'zh-CN': '插入自定义 { }', 'zh-Hant': '插入自訂 { }' },
        'cfg.tpl.documentHtml': { en: 'Document (HTML)', 'zh-CN': '文件 (HTML)', 'zh-Hant': '文件 (HTML)' },
        'cfg.tpl.templateCode': { en: 'Template Code *', 'zh-CN': '模板代码 *', 'zh-Hant': '範本代碼 *' },
        'cfg.tpl.templateName': { en: 'Template Name *', 'zh-CN': '模板名称 *', 'zh-Hant': '範本名稱 *' },
        'cfg.tpl.type': { en: 'Type', 'zh-CN': '类型', 'zh-Hant': '類型' },
        'cfg.confirm.deleteTemplate': { en: 'Delete template "{NAME}"?', 'zh-CN': '删除模板「{NAME}」？', 'zh-Hant': '刪除範本「{NAME}」？' },
        'cfg.label.faxPrefix': { en: 'Fax: {FAX}', 'zh-CN': '传真：{FAX}', 'zh-Hant': '傳真：{FAX}' },
        'cfg.label.intervalPrefix': { en: 'Interval: {N} min', 'zh-CN': '间隔：{N} 分钟', 'zh-Hant': '間隔：{N} 分鐘' },
        'cfg.form.colour': { en: 'Colour', 'zh-CN': '颜色', 'zh-Hant': '顏色' },
        'cfg.form.subCategoryDash': { en: 'Sub-Category', 'zh-CN': '子类别', 'zh-Hant': '子類別' },
        'cfg.form.nameRequired': { en: 'Name *', 'zh-CN': '名称 *', 'zh-Hant': '名稱 *' },
        'cfg.form.sortOrder': { en: 'Sort Order', 'zh-CN': '排序', 'zh-Hant': '排序' },
        'cfg.btn.copy': { en: 'Copy', 'zh-CN': '复制', 'zh-Hant': '複製' },
        'cfg.label.inactiveStatus': { en: 'Inactive', 'zh-CN': '已停用', 'zh-Hant': '已停用' },

        'cfg.panel.editReceptionUser': { en: 'Edit Reception User', 'zh-CN': '编辑接待用户', 'zh-Hant': '編輯接待使用者' },
        'cfg.panel.newReceptionUser': { en: 'New Reception User', 'zh-CN': '新建接待用户', 'zh-Hant': '新增接待使用者' },
        'cfg.panel.editAdminLogin': { en: 'Edit Admin Login', 'zh-CN': '编辑管理员登录', 'zh-Hant': '編輯管理員登入' },
        'cfg.panel.newAdminLogin': { en: 'New Admin Login', 'zh-CN': '新建管理员登录', 'zh-Hant': '新增管理員登入' },

        'cfg.copy.title': { en: 'Copy to another clinic', 'zh-CN': '复制到其他诊所', 'zh-Hant': '複製到其他診所' },
        'cfg.copy.promptDoctor': { en: 'Copy doctor "{NAME}" to:', 'zh-CN': '将医生「{NAME}」复制到：', 'zh-Hant': '將醫生「{NAME}」複製到：' },
        'cfg.copy.promptReception': { en: 'Copy reception user "{NAME}" to:', 'zh-CN': '将接待用户「{NAME}」复制到：', 'zh-Hant': '將接待使用者「{NAME}」複製到：' },
        'cfg.copy.destinationClinic': { en: 'Destination clinic', 'zh-CN': '目标诊所', 'zh-Hant': '目標診所' },
        'cfg.copy.selectClinicPh': { en: '-- Select clinic --', 'zh-CN': '-- 选择诊所 --', 'zh-Hant': '-- 選擇診所 --' },

        'cfg.msg.noOtherClinicCopy': { en: 'No other clinic to copy to. Add another clinic in Clinic Profile first.', 'zh-CN': '没有其他诊所可复制。请先在诊所资料中添加另一个诊所。', 'zh-Hant': '沒有其他診所可複製。請先在診所資料中新增另一間診所。' },
        'cfg.msg.selectDestinationClinic': { en: 'Please select a destination clinic.', 'zh-CN': '请选择目标诊所。', 'zh-Hant': '請選擇目標診所。' },
        'cfg.msg.selectSourceClinicFirst': { en: 'Select a source clinic first.', 'zh-CN': '请先选择来源诊所。', 'zh-Hant': '請先選擇來源診所。' },
        'cfg.msg.couldNotLoadDoctorCopy': { en: 'Could not load doctor to copy.', 'zh-CN': '无法加载要复制的医生。', 'zh-Hant': '無法載入要複製的醫生。' },
        'cfg.msg.couldNotLoadRecepCopy': { en: 'Could not load reception user to copy.', 'zh-CN': '无法加载要复制的接待用户。', 'zh-Hant': '無法載入要複製的接待使用者。' },
        'cfg.msg.doctorCopiedTo': { en: 'Doctor copied to {CLINIC}.', 'zh-CN': '医生已复制到 {CLINIC}。', 'zh-Hant': '醫生已複製到 {CLINIC}。' },
        'cfg.msg.doctorCopiedCodeChange': { en: ' Code: {NEW} (was {OLD}).', 'zh-CN': ' 代码：{NEW}（原为 {OLD}）。', 'zh-Hant': ' 代碼：{NEW}（原為 {OLD}）。' },
        'cfg.msg.recepCopiedTo': { en: 'Reception user copied to {CLINIC} (login: {USER}).', 'zh-CN': '接待用户已复制到 {CLINIC}（登录：{USER}）。', 'zh-Hant': '接待使用者已複製到 {CLINIC}（登入：{USER}）。' },
        'cfg.label.doctorFallback': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'cfg.label.receptionFallback': { en: 'Reception', 'zh-CN': '接待', 'zh-Hant': '接待' },

        'cfg.header.users': { en: 'Users', 'zh-CN': '用户', 'zh-Hant': '使用者' },
        'cfg.users.hint': { en: 'Link each login to one or more doctor identities across clinics. Patients are global. Pick clinic after login. Nurse: nurse / nurse.', 'zh-CN': '每个登录可关联一个或多个跨诊所医生身份。患者资料为全局。登录后选择诊所。护士：nurse / nurse。', 'zh-Hant': '每個登入可關聯一個或多個跨診所醫生身份。病人資料為全局。登入後選擇診所。護士：nurse / nurse。' },
        'cfg.users.adminOnlyLabel': { en: 'Restrict Configuration to Admin users only', 'zh-CN': '仅限管理员访问「设置」模块', 'zh-Hant': '僅限管理員存取「設定」模組' },
        'cfg.users.adminOnlyHint': { en: 'When checked, the Configuration module is hidden and blocked for every non-admin user, regardless of their individual permissions.', 'zh-CN': '勾选后，无论个别权限如何，所有非管理员用户都将无法看到或进入「设置」模块。', 'zh-Hant': '勾選後，無論個別權限如何，所有非管理員使用者都將無法看到或進入「設定」模組。' },
        'cfg.users.adminOnlyOn': { en: 'Configuration is now Admin-only.', 'zh-CN': '「设置」模块现仅限管理员。', 'zh-Hant': '「設定」模組現僅限管理員。' },
        'cfg.users.adminOnlyOff': { en: 'Configuration now follows each user\u2019s permissions.', 'zh-CN': '「设置」模块现按每位用户的权限控制。', 'zh-Hant': '「設定」模組現按每位使用者的權限控制。' },
        'cfg.users.panelHint': { en: 'User ID, password, and linked doctor identities across clinics.', 'zh-CN': '用户 ID、密码及跨诊所关联医生身份。', 'zh-Hant': '使用者 ID、密碼及跨診所關聯醫生身份。' },
        'cfg.loginLog.title': { en: 'Login history', 'zh-CN': '登录记录', 'zh-Hant': '登入記錄' },
        'cfg.loginLog.hint': {
            en: 'All user sign-ins with clinic, role, doctor identity, session duration, and sign-out reason. Admin logins are highlighted.',
            'zh-CN': '全部用户登录记录，含诊所、角色、医生身份、会话时长与登出原因。管理员登录以高亮显示。',
            'zh-Hant': '全部使用者登入記錄，含診所、角色、醫生身份、工作階段時長與登出原因。管理員登入以高亮顯示。'
        },
        'cfg.loginLog.refresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'cfg.loginLog.filterClinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'cfg.loginLog.filterUser': { en: 'User ID', 'zh-CN': '用户 ID', 'zh-Hant': '使用者 ID' },
        'cfg.loginLog.allClinics': { en: 'All clinics', 'zh-CN': '全部诊所', 'zh-Hant': '全部診所' },
        'cfg.loginLog.adminOnly': { en: 'Admin only', 'zh-CN': '仅管理员', 'zh-Hant': '僅管理員' },
        'cfg.loginLog.apply': { en: 'Apply filters', 'zh-CN': '应用筛选', 'zh-Hant': '套用篩選' },
        'cfg.loginLog.empty': { en: 'No login records yet.', 'zh-CN': '暂无登录记录。', 'zh-Hant': '尚無登入記錄。' },
        'cfg.loginLog.tableMissing': {
            en: 'Table user_login_log not found — run user_login_log.sql in Supabase.',
            'zh-CN': '未找到 user_login_log 表 — 请在 Supabase 运行 user_login_log.sql。',
            'zh-Hant': '未找到 user_login_log 表 — 請在 Supabase 執行 user_login_log.sql。'
        },
        'cfg.loginLog.noDb': { en: 'Database not available.', 'zh-CN': '数据库不可用。', 'zh-Hant': '資料庫不可用。' },
        'cfg.loginLog.colLogin': { en: 'Login', 'zh-CN': '登录时间', 'zh-Hant': '登入時間' },
        'cfg.loginLog.colLogout': { en: 'Logout', 'zh-CN': '登出时间', 'zh-Hant': '登出時間' },
        'cfg.loginLog.colDuration': { en: 'Duration', 'zh-CN': '时长', 'zh-Hant': '時長' },
        'cfg.loginLog.colUser': { en: 'User', 'zh-CN': '用户', 'zh-Hant': '使用者' },
        'cfg.loginLog.colRole': { en: 'Role', 'zh-CN': '角色', 'zh-Hant': '角色' },
        'cfg.loginLog.colClinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'cfg.loginLog.colDoctor': { en: 'Doctor identity', 'zh-CN': '医生身份', 'zh-Hant': '醫生身份' },
        'cfg.loginLog.colReason': { en: 'End reason', 'zh-CN': '结束原因', 'zh-Hant': '結束原因' },
        'cfg.loginLog.colStatus': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'cfg.loginLog.adminBadge': { en: 'ADMIN', 'zh-CN': '管理员', 'zh-Hant': '管理員' },
        'cfg.loginLog.active': { en: 'Active', 'zh-CN': '在线', 'zh-Hant': '在線' },
        'cfg.loginLog.statusActive': { en: 'Online', 'zh-CN': '在线', 'zh-Hant': '在線' },
        'cfg.loginLog.statusEnded': { en: 'Ended', 'zh-CN': '已结束', 'zh-Hant': '已結束' },
        'cfg.loginLog.roleAdmin': { en: 'Admin', 'zh-CN': '管理员', 'zh-Hant': '管理員' },
        'cfg.loginLog.roleDoctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'cfg.loginLog.roleNurse': { en: 'Nurse', 'zh-CN': '护士', 'zh-Hant': '護士' },
        'cfg.loginLog.roleReception': { en: 'Reception', 'zh-CN': '接待', 'zh-Hant': '接待' },
        'cfg.loginLog.roleStaff': { en: 'Staff', 'zh-CN': '员工', 'zh-Hant': '員工' },
        'cfg.loginLog.reasonManual': { en: 'Signed out', 'zh-CN': '手动登出', 'zh-Hant': '手動登出' },
        'cfg.loginLog.reasonIdle': { en: 'Idle timeout', 'zh-CN': '空闲超时', 'zh-Hant': '閒置逾時' },
        'cfg.loginLog.reasonExpired': { en: 'Session expired', 'zh-CN': '会话过期', 'zh-Hant': '工作階段過期' },
        'cfg.auth.sectionTitle': { en: 'Authorization', 'zh-CN': '权限', 'zh-Hant': '授權' },
        'cfg.auth.sectionHint': { en: 'Check modules this user may access. Unchecking a parent disables its sub-options.', 'zh-CN': '勾选此用户可使用的模块。取消父项将同时取消其子项。', 'zh-Hant': '勾選此使用者可使用的模組。取消父項將同時取消其子項。' },
        'cfg.auth.appointment': { en: 'Appointment', 'zh-CN': '预约', 'zh-Hant': '預約' },
        'cfg.auth.patient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '患者' },
        'cfg.auth.consultation': { en: 'Consultation', 'zh-CN': '诊疗', 'zh-Hant': '診療' },
        'cfg.auth.consult_modify_prescription': { en: 'Modify Prescription', 'zh-CN': '修改处方', 'zh-Hant': '修改處方' },
        'cfg.auth.consult_modify_image': { en: 'Modify Image', 'zh-CN': '修改影像', 'zh-Hant': '修改影像' },
        'cfg.auth.consult_lock_contact': { en: 'Lock Contact', 'zh-CN': '锁定联络资料', 'zh-Hant': '鎖定聯絡資料' },
        'cfg.auth.consult_modify_medical_notes': { en: 'Modify Medical Notes', 'zh-CN': '修改病历', 'zh-Hant': '修改病歷' },
        'cfg.auth.drug_inventory': { en: 'Drug Inventory', 'zh-CN': '药物库存', 'zh-Hant': '藥物庫存' },
        'cfg.auth.drug_modify_price': { en: 'Modify Drug Price', 'zh-CN': '修改药价', 'zh-Hant': '修改藥價' },
        'cfg.auth.expenses': { en: 'Expenses', 'zh-CN': '费用', 'zh-Hant': '開支' },
        'cfg.auth.inventory': { en: 'Inventory', 'zh-CN': '库存', 'zh-Hant': '庫存' },
        'cfg.auth.inventory_modify': { en: 'Modify Inventory', 'zh-CN': '修改库存', 'zh-Hant': '修改庫存' },
        'cfg.auth.report': { en: 'Report', 'zh-CN': '报表', 'zh-Hant': '報表' },
        'cfg.auth.report_clinic_period': { en: 'Clinic Period Report', 'zh-CN': '诊所周期报表', 'zh-Hant': '診所週期報表' },
        'cfg.auth.report_clinic_monthly': { en: 'Clinic Monthly Report', 'zh-CN': '诊所月报表', 'zh-Hant': '診所月報表' },
        'cfg.auth.report_clinic_daily': { en: 'Clinic Daily Report', 'zh-CN': '诊所日报表', 'zh-Hant': '診所日報表' },
        'cfg.auth.report_doctor_period': { en: 'Doctor Period Report', 'zh-CN': '医生周期报表', 'zh-Hant': '醫生週期報表' },
        'cfg.auth.report_doctor_monthly': { en: 'Doctor Monthly Report', 'zh-CN': '医生月报表', 'zh-Hant': '醫生月報表' },
        'cfg.auth.report_doctor_daily': { en: 'Doctor Daily Report', 'zh-CN': '医生日报表', 'zh-Hant': '醫生日報表' },
        'cfg.auth.config': { en: 'Configuration', 'zh-CN': '设置', 'zh-Hant': '設定' },
        'cfg.auth.config_user_info': { en: 'User Information', 'zh-CN': '用户资料', 'zh-Hant': '使用者資料' },
        'cfg.auth.config_program_setting': { en: 'Program Setting', 'zh-CN': '程序设置', 'zh-Hant': '程式設定' },
        'cfg.auth.void_payment': { en: 'Void Payment', 'zh-CN': '作废付款', 'zh-Hant': '作廢付款' },
        'cfg.auth.modify_bill': { en: 'Modify Bill', 'zh-CN': '修改账单', 'zh-Hant': '修改帳單' },
        'cfg.auth.management_report': { en: 'Management Report', 'zh-CN': '管理报表', 'zh-Hant': '管理報表' },
        'cfg.auth.audit_trail_report': { en: 'Audit Trail Report', 'zh-CN': '审计追踪报表', 'zh-Hant': '審計追蹤報表' },
        'toast.permissionDenied': { en: 'You do not have permission for this module.', 'zh-CN': '您没有此模块的权限。', 'zh-Hant': '您沒有此模組的權限。' },
        'cfg.btn.addAdmin': { en: '+ Add Admin', 'zh-CN': '+ 添加管理员', 'zh-Hant': '+ 新增管理員' },
        'cfg.btn.addUser': { en: '+ Add User', 'zh-CN': '+ 添加用户', 'zh-Hant': '+ 新增使用者' },
        'cfg.btn.addReception': { en: '+ Add Reception', 'zh-CN': '+ 添加接待', 'zh-Hant': '+ 新增接待' },
        'cfg.btn.editLogin': { en: 'Edit login', 'zh-CN': '编辑登录', 'zh-Hant': '編輯登入' },
        'cfg.btn.ensureNurseLogin': { en: 'Create/Update nurse login (nurse/nurse)', 'zh-CN': '创建/更新护士登录 (nurse/nurse)', 'zh-Hant': '建立/更新護士登入 (nurse/nurse)' },
        'cfg.header.receptionUsers': { en: 'Reception users', 'zh-CN': '接待用户', 'zh-Hant': '接待使用者' },
        'cfg.th.userId': { en: 'User ID', 'zh-CN': '用户 ID', 'zh-Hant': '使用者 ID' },
        'cfg.th.password': { en: 'PW', 'zh-CN': '密码', 'zh-Hant': '密碼' },
        'cfg.th.role': { en: 'Role', 'zh-CN': '角色', 'zh-Hant': '角色' },
        'cfg.th.doctorIdentity': { en: 'Doctor identity', 'zh-CN': '医生身份', 'zh-Hant': '醫生身份' },
        'cfg.th.displayName': { en: 'Display Name', 'zh-CN': '显示名称', 'zh-Hant': '顯示名稱' },
        'cfg.th.doctorCode': { en: 'Doctor Code', 'zh-CN': '医生代码', 'zh-Hant': '醫生代碼' },
        'cfg.th.qualification': { en: 'Qualification', 'zh-CN': '资格', 'zh-Hant': '資格' },
        'cfg.th.qualificationEn': { en: 'Qual. (EN)', 'zh-CN': '资格（英）', 'zh-Hant': '資格（英）' },
        'cfg.th.qualificationZh': { en: 'Qual. (繁)', 'zh-CN': '资格（繁）', 'zh-Hant': '資格（繁）' },
        'cfg.th.color': { en: 'Color', 'zh-CN': '颜色', 'zh-Hant': '顏色' },
        'cfg.th.status': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'cfg.msg.noUsersFound': { en: 'No users found.', 'zh-CN': '未找到用户。', 'zh-Hant': '未找到使用者。' },
        'cfg.msg.noAdminLogin': { en: 'No admin login yet. Use Users →', 'zh-CN': '尚无管理员登录。请前往「用户」→', 'zh-Hant': '尚無管理員登入。請前往「使用者」→' },
        'cfg.label.loginUser': { en: 'Login user', 'zh-CN': '登录用户', 'zh-Hant': '登入使用者' },
        'cfg.label.adminFallback': { en: 'Admin', 'zh-CN': '管理员', 'zh-Hant': '管理員' },
        'cfg.form.userIdRequired': { en: 'User ID *', 'zh-CN': '用户 ID *', 'zh-Hant': '使用者 ID *' },
        'cfg.form.passwordRequired': { en: 'Password *', 'zh-CN': '密码 *', 'zh-Hant': '密碼 *' },
        'cfg.form.passwordAdminPh': { en: 'Admin default: 1234', 'zh-CN': '管理员默认：1234', 'zh-Hant': '管理員預設：1234' },
        'cfg.form.displayNameOptionalPh': { en: 'Optional', 'zh-CN': '选填', 'zh-Hant': '選填' },
        'cfg.form.doctorIdentityLogin': { en: 'Doctor identities (login)', 'zh-CN': '医生身份（登录）', 'zh-Hant': '醫生身份（登入）' },
        'cfg.form.doctorIdentityLoginHint': { en: 'Select one or more doctor codes, including ALL where needed. Ctrl/Shift-click to select multiple.', 'zh-CN': '可选择一个或多个医生代码，包括需要的 ALL。按 Ctrl/Shift 点击可多选。', 'zh-Hant': '可選擇一個或多個醫生代碼，包括需要的 ALL。按 Ctrl/Shift 點擊可多選。' },
        'cfg.form.selectPh': { en: '-- Select --', 'zh-CN': '-- 选择 --', 'zh-Hant': '-- 選擇 --' },
        'cfg.role.adminGlobal': { en: 'Admin (global)', 'zh-CN': '管理员（全局）', 'zh-Hant': '管理員（全局）' },
        'cfg.role.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'cfg.role.staff': { en: 'Staff', 'zh-CN': '员工', 'zh-Hant': '員工' },
        'cfg.role.receptionist': { en: 'Receptionist', 'zh-CN': '接待', 'zh-Hant': '接待' },
        'cfg.role.nurse': { en: 'Nurse', 'zh-CN': '护士', 'zh-Hant': '護士' },
        'cfg.title.editPassword': { en: 'Edit password and press Enter or click away', 'zh-CN': '编辑密码后按 Enter 或点击其他地方', 'zh-Hant': '編輯密碼後按 Enter 或點擊其他地方' },
        'cfg.msg.userFormNotReady': { en: 'User form is not ready. Please try again.', 'zh-CN': '用户表单未就绪。请重试。', 'zh-Hant': '使用者表單未就緒。請重試。' },
        'cfg.msg.passwordEmpty': { en: 'Password cannot be empty.', 'zh-CN': '密码不能为空。', 'zh-Hant': '密碼不能為空。' },
        'cfg.msg.passwordSaved': { en: 'Password saved.', 'zh-CN': '密码已保存。', 'zh-Hant': '密碼已儲存。' },
        'cfg.msg.userIdPasswordRequired': { en: 'User ID and password are required.', 'zh-CN': '用户 ID 和密码为必填。', 'zh-Hant': '使用者 ID 和密碼為必填。' },
        'cfg.msg.userDeleted': { en: 'User deleted.', 'zh-CN': '用户已删除。', 'zh-Hant': '使用者已刪除。' },
        'cfg.msg.nurseLoginEnsured': { en: 'Nurse login ensured (nurse/nurse).', 'zh-CN': '护士登录已就绪 (nurse/nurse)。', 'zh-Hant': '護士登入已就緒 (nurse/nurse)。' },

        'media.refresh': { en: '↻ Refresh', 'zh-CN': '↻ 刷新', 'zh-Hant': '↻ 重新整理' },
        'media.uploadXray': { en: '📤 Upload X-Ray', 'zh-CN': '📤 上传 X 光', 'zh-Hant': '📤 上載 X 光片' },
        'media.xcap.launchBtn': { en: '🍌 X-ray Helper', 'zh-CN': '🍌 X 光助手', 'zh-Hant': '🍌 X 光助手' },
        'media.xcap.launchTitle': {
            en: 'Floating yellow bar that stays above the X-ray software: press ✂ Selection, drag over the X-ray, and it uploads to this patient',
            'zh-CN': '浮于 X 光软件上方的黄色小工具栏：按 ✂ 选取，拖选 X 光范围，即上传到此病人',
            'zh-Hant': '浮於 X 光軟件上方的黃色小工具列：按 ✂ 選取，拖選 X 光範圍，即上載到此病人'
        },
        'media.xcap.helperName': { en: 'X-ray Helper', 'zh-CN': 'X 光助手', 'zh-Hant': 'X 光助手' },
        'media.xcap.guideBtn': { en: '📖 How to use', 'zh-CN': '📖 使用说明', 'zh-Hant': '📖 使用說明' },
        'media.xcap.guideTitle': {
            en: 'Open the X-ray Helper manual (English / 繁體中文 / 简体中文 — printable, PDF download)',
            'zh-CN': '打开 X 光助手使用说明（English / 繁體中文 / 简体中文，可打印及下载 PDF）',
            'zh-Hant': '開啟 X 光助手使用說明（English / 繁體中文 / 简体中文，可列印及下載 PDF）'
        },
        'media.xcap.pickWindow': {
            en: 'In Chrome’s box: Window tab → X-ray software → Share (not a Chrome tab)',
            'zh-CN': '在 Chrome 对话框：窗口 → X 光软件 → 共享（不要选 Chrome 标签页）',
            'zh-Hant': '在 Chrome 對話框：視窗 → X 光軟件 → 分享（不要選 Chrome 分頁）'
        },
        'media.xcap.wrongSurface': {
            en: 'A Chrome tab was shared — press Share screen and pick the X-ray software window',
            'zh-CN': '共享了 Chrome 标签页 — 请点「共享屏幕」并选择 X 光软件窗口',
            'zh-Hant': '分享了 Chrome 分頁 — 請按「分享畫面」並選擇 X 光軟件視窗'
        },
        'media.xcap.wrongSurfaceLong': {
            en: 'You shared a Chrome tab, so Banana would capture itself instead of the X-ray.\n\nPlease try again and choose the “Window” tab → the X-ray software window (or “Entire screen”).',
            'zh-CN': '你共享了 Chrome 标签页，Banana 会截到自己而不是 X 光。\n\n请再试一次，选择「窗口」→ X 光软件的窗口（或「整个屏幕」）。',
            'zh-Hant': '你分享了 Chrome 分頁，Banana 會截到自己而不是 X 光。\n\n請再試一次，選擇「視窗」→ X 光軟件的視窗（或「整個畫面」）。'
        },
        'media.xcap.title': { en: 'Crop X-ray', 'zh-CN': '裁剪 X 光', 'zh-Hant': '裁剪 X 光片' },
        'media.xcap.selectionBtn': { en: '✂ Selection', 'zh-CN': '✂ 选取', 'zh-Hant': '✂ 選取' },
        'media.xcap.selectionTitle': {
            en: 'Dim the screen and drag over the X-ray; releasing the mouse crops it',
            'zh-CN': '屏幕变暗后拖选 X 光范围，放开鼠标即裁剪',
            'zh-Hant': '畫面變暗後拖選 X 光範圍，放開滑鼠即裁剪'
        },
        'media.xcap.whole': { en: 'Whole screen', 'zh-CN': '整个画面', 'zh-Hant': '整個畫面' },
        'media.xcap.retake': { en: 'Retake', 'zh-CN': '重新截取', 'zh-Hant': '重新擷取' },
        'media.xcap.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'media.xcap.confirm': { en: 'Crop ✓', 'zh-CN': '裁剪 ✓', 'zh-Hant': '裁剪 ✓' },
        'media.xcap.hint': {
            en: 'Drag to select the X-ray. Drag the box or its handles to adjust; arrow keys nudge; Enter crops, Esc cancels.',
            'zh-CN': '拖动选取 X 光范围；可拖动框或控点调整，方向键微调；Enter 裁剪，Esc 取消。',
            'zh-Hant': '拖動選取 X 光範圍；可拖動框或控點調整，方向鍵微調；Enter 裁剪，Esc 取消。'
        },
        'media.xcap.snipHint': {
            en: 'Drag over the X-ray — releasing the mouse crops it (Esc cancels)',
            'zh-CN': '拖选 X 光范围 — 放开鼠标即裁剪（Esc 取消）',
            'zh-Hant': '拖選 X 光範圍 — 放開滑鼠即裁剪（Esc 取消）'
        },
        'media.xcap.sourceSize': { en: 'Screen {W}×{H}', 'zh-CN': '画面 {W}×{H}', 'zh-Hant': '畫面 {W}×{H}' },
        'media.xcap.preparing': { en: 'Cropping…', 'zh-CN': '裁剪中…', 'zh-Hant': '裁剪中…' },
        'media.xcap.failed': { en: 'X-ray Helper: {MSG}', 'zh-CN': 'X 光助手：{MSG}', 'zh-Hant': 'X 光助手：{MSG}' },
        'media.xcap.unsupported': {
            en: 'Screen capture is not available in this browser. Use Chrome or Edge (latest) on this computer.',
            'zh-CN': '此浏览器不支持屏幕截取，请在本机使用最新版 Chrome 或 Edge。',
            'zh-Hant': '此瀏覽器不支援螢幕擷取，請在本機使用最新版 Chrome 或 Edge。'
        },
        'media.xcap.uploadTo': { en: 'Upload to:', 'zh-CN': '上传到：', 'zh-Hant': '上載到：' },
        'media.xcap.backToCrop': { en: '← Re-select', 'zh-CN': '← 重新选取', 'zh-Hant': '← 重新選取' },
        'media.xcap.noPatient': {
            en: 'Open a patient in Banana first',
            'zh-CN': '请先在 Banana 打开病人',
            'zh-Hant': '請先在 Banana 開啟病人'
        },
        'media.xcap.sharingOn': { en: 'Screen shared', 'zh-CN': '已共享屏幕', 'zh-Hant': '已分享畫面' },
        'media.xcap.sharingOff': { en: 'Screen not shared', 'zh-CN': '未共享屏幕', 'zh-Hant': '未分享畫面' },
        'media.xcap.shareBtn': { en: 'Share screen', 'zh-CN': '共享屏幕', 'zh-Hant': '分享畫面' },
        'media.xcap.stopShare': { en: 'Stop', 'zh-CN': '停止', 'zh-Hant': '停止' },
        'media.xcap.closeHelper': { en: 'Close helper', 'zh-CN': '关闭助手', 'zh-Hant': '關閉助手' },
        'media.xcap.tipCapture': {
            en: 'When the X-ray appears, press ✂ Selection',
            'zh-CN': 'X 光出现后按 ✂ 选取',
            'zh-Hant': 'X 光出現後按 ✂ 選取'
        },
        'media.xcap.tipShare': {
            en: 'Share the X-ray software window (or screen) first',
            'zh-CN': '请先共享 X 光软件窗口（或整个屏幕）',
            'zh-Hant': '請先分享 X 光軟件視窗（或整個畫面）'
        },
        'media.xcap.dragToHeader': {
            en: '↑ Drag me to the X-ray app\'s top bar',
            'zh-CN': '↑ 请把我拖到 X 光软件顶部',
            'zh-Hant': '↑ 請把我拖到 X 光軟件頂部'
        },
        'media.xcap.nowSelect': {
            en: 'Sharing on — press ✂ Selection',
            'zh-CN': '已共享 — 请按 ✂ 选取',
            'zh-Hant': '已分享 — 請按 ✂ 選取'
        },
        'media.xcap.shareCancelled': { en: 'Screen sharing was cancelled', 'zh-CN': '已取消屏幕共享', 'zh-Hant': '已取消畫面分享' },
        'media.xcap.grabbing': { en: 'Capturing…', 'zh-CN': '截取中…', 'zh-Hant': '擷取中…' },
        'media.xcap.continueInBanana': {
            en: 'Finish the upload panel in Banana',
            'zh-CN': '请在 Banana 完成上传面板',
            'zh-Hant': '請在 Banana 完成上載面板'
        },
        'media.xcap.selectInBanana': {
            en: 'Drag over the X-ray in Banana…',
            'zh-CN': '请在 Banana 拖选 X 光范围…',
            'zh-Hant': '請在 Banana 拖選 X 光範圍…'
        },
        'media.xcap.autoBtn': { en: '✨ Auto', 'zh-CN': '✨ 自动', 'zh-Hant': '✨ 自動' },
        'media.xcap.autoTitle': {
            en: 'Find the biggest X-ray on screen and suggest it — press Enter to use it',
            'zh-CN': '自动找出画面上最大的 X 光并预选，按 Enter 确认',
            'zh-Hant': '自動找出畫面上最大的 X 光並預選，按 Enter 確認'
        },
        'media.xcap.autoFound': {
            en: '✨ X-ray found — Use this, Tab = next, or drag to change',
            'zh-CN': '✨ 已找到 X 光：按「使用」，Tab 换下一个，或拖选修改',
            'zh-Hant': '✨ 已找到 X 光：按「使用」，Tab 換下一個，或拖選修改'
        },
        'media.xcap.autoNone': {
            en: 'No X-ray found automatically — drag over the X-ray',
            'zh-CN': '未能自动找到 X 光，请拖选 X 光范围',
            'zh-Hant': '未能自動找到 X 光，請拖選 X 光範圍'
        },
        'media.xcap.autoUse': { en: '✓ Use this', 'zh-CN': '✓ 使用', 'zh-Hant': '✓ 使用' },
        'media.xcap.autoNext': { en: 'Next ⇥', 'zh-CN': '下一个 ⇥', 'zh-Hant': '下一個 ⇥' },
        'media.xcap.sameAreaBtn': { en: '⟲ Same area', 'zh-CN': '⟲ 同一范围', 'zh-Hant': '⟲ 同一範圍' },
        'media.xcap.sameAreaTitle': {
            en: 'Capture the same rectangle as last time — no dragging needed',
            'zh-CN': '截取与上次相同的范围，无需拖选',
            'zh-Hant': '擷取與上次相同的範圍，無需拖選'
        },
        'media.xcap.sameAreaChanged': {
            en: 'Screen size changed — use ✂ Selection',
            'zh-CN': '画面尺寸已改变，请用 ✂ 选取',
            'zh-Hant': '畫面尺寸已改變，請用 ✂ 選取'
        },
        'media.xcap.typeGuessed': {
            en: 'Type guessed from the image shape — please check',
            'zh-CN': '类型按影像形状推测，请核对',
            'zh-Hant': '類型按影像形狀推測，請核對'
        },
        'media.xcap.patientChanged': {
            en: '⚠ Patient changed: this X-ray was captured for {CAPTURED}, but {CURRENT} is open now. Upload blocked — reopen {CAPTURED} or capture again.',
            'zh-CN': '⚠ 病人已更改：此 X 光是为 {CAPTURED} 截取的，但现在打开的是 {CURRENT}。已阻止上传，请重新打开 {CAPTURED} 或重新截取。',
            'zh-Hant': '⚠ 病人已更改：此 X 光是為 {CAPTURED} 擷取的，但現在開啟的是 {CURRENT}。已阻止上載，請重新開啟 {CAPTURED} 或重新擷取。'
        },
        'media.xcap.patientChangedShort': {
            en: '⚠ Patient changed — upload blocked',
            'zh-CN': '⚠ 病人已更改，已阻止上传',
            'zh-Hant': '⚠ 病人已更改，已阻止上載'
        },
        'media.xcap.insecure': {
            en: 'The X-ray Helper needs Banana opened from this PC (http://127.0.0.1…) or the https:// site. Chrome blocks screen capture on {URL}. Open Banana from this PC\'s Banana shortcut and try again.',
            'zh-CN': 'X 光助手需要从本机（http://127.0.0.1…）或 https:// 网址打开 Banana。Chrome 在 {URL} 禁止屏幕截取。请从本机的 Banana 快捷方式打开后再试。',
            'zh-Hant': 'X 光助手需要從本機（http://127.0.0.1…）或 https:// 網址開啟 Banana。Chrome 在 {URL} 禁止螢幕擷取。請從本機的 Banana 捷徑開啟後再試。'
        },
        'media.xcap.greyscale': { en: '8-bit greyscale', 'zh-CN': '8 位灰阶', 'zh-Hant': '8 位元灰階' },
        'media.xcap.saved': { en: '✓ Saved to {NAME}', 'zh-CN': '✓ 已保存到 {NAME}', 'zh-Hant': '✓ 已儲存到 {NAME}' },
        'media.uploadPhoto': { en: '📤 Upload Photo', 'zh-CN': '📤 上传照片', 'zh-Hant': '📤 上載相片' },
        'media.exportSelected': { en: '📥 Export Selected', 'zh-CN': '📥 导出所选', 'zh-Hant': '📥 匯出所選' },
        'media.printSelected': { en: '🖨️ Print Selected', 'zh-CN': '🖨️ 打印所选', 'zh-Hant': '🖨️ 列印所選' },
        'media.exportAll': { en: '📦 Export All', 'zh-CN': '📦 全部导出', 'zh-Hant': '📦 全部匯出' },
        'media.deleteSelected': { en: '🗑 Delete Selected', 'zh-CN': '🗑 删除所选', 'zh-Hant': '🗑 刪除所選' },
        'media.grid': { en: '⊞ Grid', 'zh-CN': '⊞ 网格', 'zh-Hant': '⊞ 網格' },
        'media.slide': { en: '▶ Slide', 'zh-CN': '▶ 幻灯', 'zh-Hant': '▶ 投影片' },
        'media.ortho.btn': { en: 'Ortho board', 'zh-CN': '矫治对照板', 'zh-Hant': '矯治對照板' },
        'media.ortho.title': { en: 'Orthodontic Initial / Final', 'zh-CN': '正畸初诊 / 完成', 'zh-Hant': '牙齒矯正初診 / 完成' },
        'media.ortho.hint': { en: 'Open Initial or Final from the visit list (no clinic date required), or enter a free Progress date for mid-treatment sets. Mark the active 9-frame set Initial, Progress, or Final. Comparison Mode puts any two sets side by side. The chart strip sits under the frames.', 'zh-CN': '访诊列表可直接打开初诊 / 完成（不必先有诊所日期）；治疗中可自填日期。把当前九格标成初诊、治疗中或完成。对比模式把任意两套并排。病历照片条在九格下面。', 'zh-Hant': '就診列表可直接打開初診 / 完成（不必先有診所日期）；治療中可自填日期。把當前九格標成初診、治療中或完成。對比模式把任意兩套並排。病歷相片條在九格下面。' },
        'media.ortho.visitNav': { en: 'Visit / date tag', 'zh-CN': '就诊 / 日期标签', 'zh-Hant': '就診 / 日期標籤' },
        'media.ortho.visitPh': { en: 'In Progress', 'zh-CN': '治疗中', 'zh-Hant': '治療中' },
        'media.ortho.visitPrev': { en: 'Previous visit', 'zh-CN': '上一次就诊', 'zh-Hant': '上一次就診' },
        'media.ortho.visitNext': { en: 'Next visit', 'zh-CN': '下一次就诊', 'zh-Hant': '下一次就診' },
        'media.ortho.records': { en: 'Records', 'zh-CN': '记录', 'zh-Hant': '記錄' },
        'media.ortho.recId': { en: 'Photo-set ID', 'zh-CN': '照片组编号', 'zh-Hant': '相片組編號' },
        'media.ortho.recDate': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'media.ortho.recCat': { en: 'Category', 'zh-CN': '类别', 'zh-Hant': '類別' },
        'media.ortho.recNote': { en: 'Remarks', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'media.ortho.recVisit': { en: 'Wire with clinic visit', 'zh-CN': '关联诊所就诊', 'zh-Hant': '關聯診所就診' },
        'media.ortho.visitNone': { en: 'Not wired', 'zh-CN': '未关联', 'zh-Hant': '未關聯' },
        'media.ortho.catInitial': { en: 'Initial', 'zh-CN': '初诊', 'zh-Hant': '初診' },
        'media.ortho.catProgress': { en: 'In Progress', 'zh-CN': '治疗中', 'zh-Hant': '治療中' },
        'media.ortho.catFinal': { en: 'Final', 'zh-CN': '完成', 'zh-Hant': '完成' },
        'media.ortho.progressAdd': { en: 'New In Progress', 'zh-CN': '新建治疗中', 'zh-Hant': '新建治療中' },
        'media.ortho.progressDated': { en: 'In Progress-({DATE})', 'zh-CN': '治疗中-({DATE})', 'zh-Hant': '治療中-({DATE})' },
        'media.ortho.showPair': { en: 'Initial and Final', 'zh-CN': '初诊和完成', 'zh-Hant': '初診和完成' },
        'media.ortho.compare': { en: 'Comparison Mode', 'zh-CN': '对比模式', 'zh-Hant': '對比模式' },
        'media.ortho.recordsEmpty': { en: 'No filled 9-frame set yet.', 'zh-CN': '还没有已放入照片的九格组。', 'zh-Hant': '還沒有已放入相片的九格組。' },
        'media.ortho.slide': { en: 'Slideshow', 'zh-CN': '对照放映', 'zh-Hant': '對照放映' },
        'media.ortho.meter': { en: '{BEFORE} {BN}/{M} · {AFTER} {AN}/{M}', 'zh-CN': '{BEFORE} {BN}/{M} · {AFTER} {AN}/{M}', 'zh-Hant': '{BEFORE} {BN}/{M} · {AFTER} {AN}/{M}' },
        'media.ortho.placeBefore': { en: 'Place on Initial', 'zh-CN': '放到初诊', 'zh-Hant': '放到初診' },
        'media.ortho.placeAfter': { en: 'Place on Final', 'zh-CN': '放到完成', 'zh-Hant': '放到完成' },
        'media.ortho.placeNone': { en: 'Select photos or add a dated visit first.', 'zh-CN': '请先选择照片，或上传带日期的就诊照片。', 'zh-Hant': '請先選擇相片，或上載帶日期的就診相片。' },
        'media.ortho.placeOk': { en: 'Placed {N} photos on {SET}.', 'zh-CN': '已将 {N} 张照片放到{SET}。', 'zh-Hant': '已將 {N} 張相片放到{SET}。' },
        'media.ortho.copyAfter': { en: 'Copy Initial → Final', 'zh-CN': '初诊复制到完成', 'zh-Hant': '初診複製到完成' },
        'media.ortho.sitPh': { en: 'Visit…', 'zh-CN': '就诊…', 'zh-Hant': '就診…' },
        'media.ortho.copyOk': { en: 'Copied Initial onto Final.', 'zh-CN': '已把初诊布局复制到完成。', 'zh-Hant': '已把初診布局複製到完成。' },
        'media.ortho.folderBefore': { en: 'Folder on Initial', 'zh-CN': '文件夹到初诊', 'zh-Hant': '資料夾到初診' },
        'media.ortho.folderLoad': { en: 'Load folder into frames', 'zh-CN': '文件夹对应入框', 'zh-Hant': '資料夾對應入框' },
        'media.ortho.folderAfter': { en: 'Folder on Final', 'zh-CN': '文件夹到完成', 'zh-Hant': '資料夾到完成' },
        'media.ortho.dropCount': { en: '{N} photos will be placed on {SET} ({M} tiles). Continue?', 'zh-CN': '将把 {N} 张照片放到{SET}（共 {M} 格）。继续？', 'zh-Hant': '將把 {N} 張相片放到{SET}（共 {M} 格）。繼續？' },
        'media.ortho.dropNone': { en: 'No image files in that drop.', 'zh-CN': '这次拖放里没有图片。', 'zh-Hant': '這次拖放裡沒有圖片。' },
        'media.ortho.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'media.ortho.appt': { en: 'Appointment', 'zh-CN': '预约', 'zh-Hant': '預約' },
        'media.ortho.apptPh': { en: 'Choose an appointment…', 'zh-CN': '选择预约…', 'zh-Hant': '選擇預約…' },
        'media.ortho.datasetLead': { en: 'Save {N} photos onto {SET}. Confirm the clinic and the appointment this set belongs to.', 'zh-CN': '将把 {N} 张照片存到{SET}。请确认诊所，以及这组照片所属的预约。', 'zh-Hant': '將把 {N} 張相片存到{SET}。請確認診所，以及這組相片所屬的預約。' },
        'media.ortho.datasetHint': { en: 'These photos upload to the clinic photo library and stay linked to that visit.', 'zh-CN': '这些照片会上传到诊所照片库，并挂在该次就诊上。', 'zh-Hant': '這些相片會上載到診所相片庫，並掛在該次就診上。' },
        'media.ortho.datasetSave': { en: 'Save to chart', 'zh-CN': '存入病历', 'zh-Hant': '存入病歷' },
        'media.ortho.datasetCancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'media.ortho.clinicMissing': { en: 'Choose the working clinic on the top bar first.', 'zh-CN': '请先在顶栏选择当前诊所。', 'zh-Hant': '請先在頂列選擇目前診所。' },
        'media.ortho.apptNone': { en: 'This patient has no appointment at this clinic. Add the visit in Appointments, then drop the photos.', 'zh-CN': '该患者在本院没有预约。请先在预约里建立就诊，再拖入照片。', 'zh-Hant': '這位病人在本院沒有預約。請先在預約裡建立就診，再拖入相片。' },
        'media.ortho.apptNeed': { en: 'Choose the appointment for this photo set.', 'zh-CN': '请选择这组照片所属的预约。', 'zh-Hant': '請選擇這組相片所屬的預約。' },
        'media.ortho.clinicChanged': { en: 'The working clinic changed. Cancel and drop the photos again.', 'zh-CN': '当前诊所已更改。请取消后重新拖入照片。', 'zh-Hant': '目前診所已更改。請取消後重新拖入相片。' },
        'media.ortho.savingN': { en: 'Saving {N} of {M} to the photo library…', 'zh-CN': '正在把第 {N} / {M} 张存入照片库…', 'zh-Hant': '正在把第 {N} / {M} 張存入相片庫…' },
        'media.ortho.reading': { en: 'Reading the photo…', 'zh-CN': '正在读取照片…', 'zh-Hant': '正在讀取相片…' },
        'media.ortho.preparing': { en: 'Preparing the photo…', 'zh-CN': '正在准备照片…', 'zh-Hant': '正在準備相片…' },
        'media.ortho.savedOk': { en: 'Saved {N} photos on {SET} to the chart.', 'zh-CN': '已把 {N} 张照片存入{SET}病历。', 'zh-Hant': '已把 {N} 張相片存入{SET}病歷。' },
        'media.ortho.saveFail': { en: 'Could not save the photos to the chart: {MSG}', 'zh-CN': '无法把照片存入病历：{MSG}', 'zh-Hant': '無法把相片存入病歷：{MSG}' },
        'media.ortho.savingBusy': { en: 'Still saving the previous photo set.', 'zh-CN': '上一组照片仍在保存。', 'zh-Hant': '上一組相片仍在儲存。' },
        'media.ortho.composite': { en: 'Create composite photo', 'zh-CN': '生成拼图', 'zh-Hant': '產生拼圖' },
        'media.ortho.pdf': { en: 'Export PDF', 'zh-CN': '导出 PDF', 'zh-Hant': '匯出 PDF' },
        'media.ortho.exporting': { en: 'Preparing…', 'zh-CN': '正在准备…', 'zh-Hant': '正在準備…' },
        'media.ortho.compositeOk': { en: 'Downloaded {N} lossless PNG composite(s).', 'zh-CN': '已下载 {N} 张无损 PNG 拼图。', 'zh-Hant': '已下載 {N} 張無損 PNG 拼圖。' },
        'media.ortho.compositeReady': { en: 'Composite is ready. Click a file if it did not download.', 'zh-CN': '拼图已生成。如果没有自动下载，请点击文件保存。', 'zh-Hant': '拼圖已產生。如果沒有自動下載，請點選檔案儲存。' },
        'media.ortho.pdfOk': { en: 'Downloaded the Initial / Final PDF.', 'zh-CN': '已下载初诊 / 完成对照 PDF。', 'zh-Hant': '已下載初診 / 完成對照 PDF。' },
        'media.ortho.pdfReady': { en: 'PDF is ready. Click the file if it did not download.', 'zh-CN': 'PDF 已生成。如果没有自动下载，请点击文件保存。', 'zh-Hant': 'PDF 已產生。如果沒有自動下載，請點選檔案儲存。' },
        'media.ortho.exportCancel': { en: 'Save cancelled.', 'zh-CN': '已取消保存。', 'zh-Hant': '已取消儲存。' },
        'media.ortho.exportFail': { en: 'Could not export: {MSG}', 'zh-CN': '无法导出：{MSG}', 'zh-Hant': '無法匯出：{MSG}' },
        'media.ortho.noPins': { en: 'Place at least one photo on the board first.', 'zh-CN': '请先在对照板上放置至少一张照片。', 'zh-Hant': '請先在對照板上放置至少一張照片。' },
        'media.ortho.pdfTitle': { en: 'Orthodontic Initial / Final photos', 'zh-CN': '正畸初诊 / 完成照片', 'zh-Hant': '牙齒矯正初診 / 完成照片' },
        'media.ortho.lblPatient': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'media.ortho.lblNo': { en: 'Chart no.', 'zh-CN': '病历号', 'zh-Hant': '病歷號' },
        'media.ortho.lblDob': { en: 'DOB', 'zh-CN': '出生日期', 'zh-Hant': '出生日期' },
        'media.ortho.lblDate': { en: 'Printed', 'zh-CN': '导出日期', 'zh-Hant': '匯出日期' },
        'media.ortho.lblDr': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'media.ortho.print': { en: 'Print', 'zh-CN': '打印', 'zh-Hant': '列印' },
        'media.ortho.printOk': { en: 'Opened the Initial / Final PDF for printing.', 'zh-CN': '已打开初诊 / 完成对照 PDF 供打印。', 'zh-Hant': '已打開初診 / 完成對照 PDF 供列印。' },
        'media.ortho.saveChart': { en: 'Save composite to Photos', 'zh-CN': '拼图存入照片', 'zh-Hant': '拼圖存入相片' },
        'media.ortho.chartCaption': { en: 'Ortho composite · {SET}', 'zh-CN': '正畸拼图 · {SET}', 'zh-Hant': '矯正拼圖 · {SET}' },
        'media.ortho.chartOk': { en: 'Saved {N} composite(s) into Photos / Docs.', 'zh-CN': '已将 {N} 张拼图存入照片/文档。', 'zh-Hant': '已將 {N} 張拼圖存入相片/文件。' },
        'media.ortho.pngDesc': { en: 'PNG image', 'zh-CN': 'PNG 图片', 'zh-Hant': 'PNG 圖片' },
        'media.ortho.pdfDesc': { en: 'PDF document', 'zh-CN': 'PDF 文档', 'zh-Hant': 'PDF 文件' },
        'media.ortho.slideHint': { en: 'Each step is one view. Slide and Fade play across the two photos, then move to the next view. Speed sets how long that change takes. Pause holds the picture.', 'zh-CN': '每一步一个视角。滑动和淡入淡出会自动播放，然后进入下一视角。速度决定这一变化要多久。暂停会停住画面。', 'zh-Hant': '每一步一個視角。滑動和淡入淡出會自動播放，然後進入下一視角。速度決定這一變化要多久。暫停會停住畫面。' },
        'media.ortho.speed': { en: 'Speed', 'zh-CN': '速度', 'zh-Hant': '速度' },
        'media.ortho.play': { en: 'Play', 'zh-CN': '播放', 'zh-Hant': '播放' },
        'media.ortho.pause': { en: 'Pause', 'zh-CN': '暂停', 'zh-Hant': '暫停' },
        'media.ortho.skipEmpty': { en: 'Skip empty', 'zh-CN': '跳过空格', 'zh-Hant': '跳過空格' },
        'media.ortho.modePair': { en: 'Side by side', 'zh-CN': '并排', 'zh-Hant': '並排' },
        'media.ortho.modeSlider': { en: 'Slide', 'zh-CN': '滑动', 'zh-Hant': '滑動' },
        'media.ortho.modeFade': { en: 'Fade', 'zh-CN': '淡入淡出', 'zh-Hant': '淡入淡出' },
        'media.ortho.before': { en: 'Initial', 'zh-CN': '初诊', 'zh-Hant': '初診' },
        'media.ortho.after': { en: 'Final', 'zh-CN': '完成', 'zh-Hant': '完成' },
        'media.ortho.add': { en: 'Drop a photo here', 'zh-CN': '把照片拖到这里', 'zh-Hant': '把相片拖到這裡' },
        'media.ortho.browse': { en: 'Browse', 'zh-CN': '浏览', 'zh-Hant': '瀏覽' },
        'media.ortho.extraHint': { en: 'Drop a photo here, or use Browse.', 'zh-CN': '把照片拖到这里，或使用浏览。', 'zh-Hant': '把相片拖到這裡，或使用瀏覽。' },
        'media.ortho.noPhoto': { en: 'No photo', 'zh-CN': '尚无照片', 'zh-Hant': '尚無照片' },
        'media.ortho.pick': { en: 'Choose a photo for {SET} · {SLOT}', 'zh-CN': '为{SET} · {SLOT}选择照片', 'zh-Hant': '為{SET} · {SLOT}選擇照片' },
        'media.ortho.remove': { en: 'Remove from this tile', 'zh-CN': '从本格移除', 'zh-Hant': '從本格移除' },
        'media.ortho.none': { en: 'Upload photos first, then place them on the board.', 'zh-CN': '请先上传照片，再放到对照板上。', 'zh-Hant': '請先上載照片，再放到對照板上。' },
        'media.ortho.missing': { en: 'Missing from library', 'zh-CN': '资料库中已无此照片', 'zh-Hant': '資料庫中已無此照片' },
        'media.ortho.attachFail': { en: 'Could not attach that photo. Drag the card from the Photos grid, or it is not in this chart.', 'zh-CN': '无法放到对照板。请从下方照片库拖卡片，或该照片不在本病历中。', 'zh-Hant': '無法放到對照板。請從下方相片庫拖卡片，或該相片不在本病歷中。' },
        'media.ortho.step': { en: '{N} / {M}', 'zh-CN': '{N} / {M}', 'zh-Hant': '{N} / {M}' },
        'media.ortho.profile': { en: 'Profile', 'zh-CN': '侧面', 'zh-Hant': '側面' },
        'media.ortho.face': { en: 'Frontal', 'zh-CN': '正面', 'zh-Hant': '正面' },
        'media.ortho.smile': { en: 'Smile', 'zh-CN': '微笑', 'zh-Hant': '微笑' },
        'media.ortho.upper': { en: 'Upper occlusal', 'zh-CN': '上颌咬合面', 'zh-Hant': '上顎咬合面' },
        'media.ortho.extra': { en: 'Extra', 'zh-CN': '补充', 'zh-Hant': '補充' },
        'media.ortho.lower': { en: 'Lower occlusal', 'zh-CN': '下颌咬合面', 'zh-Hant': '下顎咬合面' },
        'media.ortho.buccalR': { en: 'Right buccal', 'zh-CN': '右侧颊侧', 'zh-Hant': '右側頰側' },
        'media.ortho.intra': { en: 'Frontal teeth', 'zh-CN': '正面牙齿', 'zh-Hant': '正面牙齒' },
        'media.ortho.buccalL': { en: 'Left buccal', 'zh-CN': '左侧颊侧', 'zh-Hant': '左側頰側' },
        'media.ortho.progress': { en: 'Progress', 'zh-CN': '进度', 'zh-Hant': '進度' },
        'media.ortho.modeTiles': { en: '9 photos', 'zh-CN': '九张分格', 'zh-Hant': '九張分格' },
        'media.ortho.modeComp': { en: 'Composite', 'zh-CN': '拼图', 'zh-Hant': '拼圖' },
        'media.ortho.compTile': { en: 'Composite photo', 'zh-CN': '拼图照片', 'zh-Hant': '拼圖相片' },
        'media.ortho.compHint': { en: 'Drop a composite here, or use Browse.', 'zh-CN': '把合成图拖到这里，或使用浏览。', 'zh-Hant': '把合成圖拖到這裡，或使用瀏覽。' },
        'media.ortho.back': { en: '← Back', 'zh-CN': '← 返回', 'zh-Hant': '← 返回' },
        'media.ortho.placeProgress': { en: 'Place on Progress', 'zh-CN': '放到进度', 'zh-Hant': '放到進度' },
        'media.ortho.folderProgress': { en: 'Folder on Progress', 'zh-CN': '文件夹到进度', 'zh-Hant': '資料夾到進度' },
        'media.ortho.edit': { en: 'Edit photo', 'zh-CN': '编辑照片', 'zh-Hant': '編輯相片' },
        'media.ortho.flipV': { en: 'Flip vertical', 'zh-CN': '垂直翻转', 'zh-Hant': '垂直翻轉' },
        'media.ortho.flipH': { en: 'Flip horizontal', 'zh-CN': '水平翻转', 'zh-Hant': '水平翻轉' },
        'media.ortho.rotateL': { en: 'Rotate left', 'zh-CN': '向左旋转', 'zh-Hant': '向左旋轉' },
        'media.ortho.rotateR': { en: 'Rotate right', 'zh-CN': '向右旋转', 'zh-Hant': '向右旋轉' },
        'media.ortho.crop': { en: 'Crop', 'zh-CN': '裁剪', 'zh-Hant': '裁剪' },
        'media.ortho.replace': { en: 'Replace', 'zh-CN': '更换', 'zh-Hant': '更換' },
        'media.ortho.delete': { en: 'Delete', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'media.uploading': { en: 'Uploading…', 'zh-CN': '上传中…', 'zh-Hant': '上載中…' },
        'media.selectAll': { en: 'Select All', 'zh-CN': '全选', 'zh-Hant': '全選' },
        'media.allYears': { en: 'All Years', 'zh-CN': '全部年份', 'zh-Hant': '全部年份' },
        'media.allTypes': { en: 'All Types', 'zh-CN': '全部类型', 'zh-Hant': '全部類型' },
        'media.allCategories': { en: 'All Categories', 'zh-CN': '全部分类', 'zh-Hant': '全部分類' },
        'media.searchNotesPh': { en: '🔍 Search notes…', 'zh-CN': '🔍 搜索备注…', 'zh-Hant': '🔍 搜尋備註…' },
        'media.searchCaptionPh': { en: '🔍 Search caption…', 'zh-CN': '🔍 搜索说明…', 'zh-Hant': '🔍 搜尋說明…' },
        'media.noXraysTitle': { en: 'No X-Rays Yet', 'zh-CN': '尚无 X 光', 'zh-Hant': '尚無 X 光片' },
        'media.noXraysHint': { en: 'Upload images using the button above', 'zh-CN': '使用上方按钮上传图片', 'zh-Hant': '使用上方按鈕上載圖片' },
        'media.noPhotosTitle': { en: 'No Photos Yet', 'zh-CN': '尚无照片', 'zh-Hant': '尚無相片' },
        'media.noPhotosHint': { en: 'Upload images using the button above', 'zh-CN': '使用上方按钮上传图片', 'zh-Hant': '使用上方按鈕上載圖片' },
        'media.openInSystem': { en: '🔗 Open in X-Ray System:', 'zh-CN': '🔗 在 X 光系统中打开：', 'zh-Hant': '🔗 在 X 光系統中開啟：' },
        'media.sys.sirona': { en: 'Sidexis (Sirona)', 'zh-CN': 'Sidexis (Sirona)', 'zh-Hant': 'Sidexis (Sirona)' },
        'media.sys.vatech': { en: 'EzDent-i (Vatech)', 'zh-CN': 'EzDent-i (Vatech)', 'zh-Hant': 'EzDent-i (Vatech)' },
        'media.sys.planmeca': { en: 'Romexis (Planmeca)', 'zh-CN': 'Romexis (Planmeca)', 'zh-Hant': 'Romexis (Planmeca)' },
        'media.sys.carestream': { en: 'CS Imaging (Carestream)', 'zh-CN': 'CS Imaging (Carestream)', 'zh-Hant': 'CS Imaging (Carestream)' },
        'media.sys.trophy': { en: 'Trophy / Kodak', 'zh-CN': 'Trophy / Kodak', 'zh-Hant': 'Trophy / Kodak' },
        'media.sys.sirona.info': {
            en: 'Launches Sidexis 4 desktop application',
            'zh-CN': '启动 Sidexis 4 桌面应用程序',
            'zh-Hant': '啟動 Sidexis 4 桌面應用程式'
        },
        'media.sys.vatech.info': {
            en: 'Launches EzDent-i application',
            'zh-CN': '启动 EzDent-i 应用程序',
            'zh-Hant': '啟動 EzDent-i 應用程式'
        },
        'media.sys.planmeca.info': {
            en: 'Launches Romexis software',
            'zh-CN': '启动 Romexis 软件',
            'zh-Hant': '啟動 Romexis 軟件'
        },
        'media.sys.carestream.info': {
            en: 'Inactive. Use Trophy. CS Imaging Patient Browser does not load these x-rays and it takes over the Trophy window.',
            'zh-CN': '已停用。请用 Trophy。CS Imaging 患者浏览器读不到这些影像，而且会抢走 Trophy 窗口。',
            'zh-Hant': '已停用。請用 Trophy。CS Imaging 患者瀏覽器讀不到這些影像，而且會搶走 Trophy 視窗。'
        },
        'media.sys.carestream.inactive': {
            en: 'CS Imaging (Carestream) is turned off. Use Trophy.',
            'zh-CN': 'CS Imaging（Carestream）已停用。请使用 Trophy。',
            'zh-Hant': 'CS Imaging（Carestream）已停用。請使用 Trophy。'
        },
        'media.sys.carestream.inactiveHint': {
            en: 'Inactive. Use the Trophy button.',
            'zh-CN': '已停用。请按 Trophy。',
            'zh-Hant': '已停用。請按 Trophy。'
        },
        'media.sys.carestream.desktopHint': {
            en: 'CS Imaging Software (Carestream Patient Browser on this PC)',
            'zh-CN': 'CS Imaging Software（本机 Carestream 患者浏览器）',
            'zh-Hant': 'CS Imaging Software（本機 Carestream 患者瀏覽器）'
        },
        'media.sys.nntnewtom': { en: 'NNT / NEWTOM', 'zh-CN': 'NNT / NEWTOM', 'zh-Hant': 'NNT / NEWTOM' },
        'media.sys.nntnewtom.info': {
            en: 'Opens NNT / NEWTOM CBCT imaging software on this PC',
            'zh-CN': '打开本机 NNT / NEWTOM CBCT 影像软件',
            'zh-Hant': '開啟本機 NNT / NEWTOM CBCT 影像軟件'
        },
        'media.sys.nntnewtom.desktopHint': {
            en: 'NNT / NEWTOM CBCT software on this PC',
            'zh-CN': '本机 NNT / NEWTOM CBCT 软件',
            'zh-Hant': '本機 NNT / NEWTOM CBCT 軟件'
        },
        'media.local.nntnewtomOpen': {
            en: 'Open NNT / NEWTOM on this computer?\n\n• Desktop shortcut: "{SHORTCUT}"\n• Program: {EXE}\n• Patient (name + no., copied to clipboard): {PATIENT}\n• Optional local folder: {FOLDER}\n\nNNT/NEWTOM normally opens its own patient database — search by the copied patient name or patient no.',
            'zh-CN': '在本机打开 NNT / NEWTOM？\n\n• 桌面快捷方式：「{SHORTCUT}」\n• 程序：{EXE}\n• 患者（姓名 + 编号，将复制到剪贴板）：{PATIENT}\n• 可选本地文件夹：{FOLDER}\n\nNNT/NEWTOM 通常打开其自身患者数据库 — 请用已复制的患者姓名或编号搜索。',
            'zh-Hant': '在本機開啟 NNT / NEWTOM？\n\n• 桌面捷徑：「{SHORTCUT}」\n• 程式：{EXE}\n• 病人（姓名 + 編號，將複製到剪貼簿）：{PATIENT}\n• 可選本機資料夾：{FOLDER}\n\nNNT/NEWTOM 通常開啟其自身病人資料庫 — 請用已複製的病人姓名或編號搜尋。'
        },
        'media.local.nntnewtomLaunched': {
            en: 'NNT / NEWTOM is starting.\n\nCopied to clipboard: {PATIENT}\nSearch by name or patient no. in "{SHORTCUT}".',
            'zh-CN': '正在启动 NNT / NEWTOM。\n\n已复制到剪贴板：{PATIENT}\n请在「{SHORTCUT}」中按姓名或患者编号搜索。',
            'zh-Hant': '正在啟動 NNT / NEWTOM。\n\n已複製到剪貼簿：{PATIENT}\n請在「{SHORTCUT}」中按姓名或病人編號搜尋。'
        },
        'media.local.nntnewtomLauncherNeeded': {
            en: 'Could not start NNT / NEWTOM from the browser.\n\n1. Run: current work\\{BAT} (leave the launcher window open)\n2. Click NNT / NEWTOM again\n\nOr double-click the desktop shortcut "{SHORTCUT}".\nCopied to clipboard: {PATIENT}\nProgram: {EXE}',
            'zh-CN': '无法从浏览器启动 NNT / NEWTOM。\n\n1. 运行：current work\\{BAT}（保持启动器窗口打开）\n2. 再次点击 NNT / NEWTOM\n\n或双击桌面快捷方式「{SHORTCUT}」。\n已复制到剪贴板：{PATIENT}\n程序：{EXE}',
            'zh-Hant': '無法從瀏覽器啟動 NNT / NEWTOM。\n\n1. 執行：current work\\{BAT}（保持啟動器視窗開啟）\n2. 再次按 NNT / NEWTOM\n\n或按兩下桌面捷徑「{SHORTCUT}」。\n已複製到剪貼簿：{PATIENT}\n程式：{EXE}'
        },
        'media.sys.myray': { en: 'MyRay', 'zh-CN': 'MyRay', 'zh-Hant': 'MyRay' },
        'media.sys.myray.info': {
            en: 'Opens MyRay on this PC. Patient ID, name, DOB and gender are sent directly to MyRay — the matching chart opens, or a new one is pre-filled. MyRay and NewTom share the same CEFLA bridge (NNTBridge / MyRayBridge).',
            'zh-CN': '在本机打开 MyRay。患者编号、姓名、出生日期及性别将直接传送至 MyRay — 相应档案将自动开启，或建立新档案（预填资料）。MyRay 与 NewTom 同属 CEFLA，共用相同桥接工具。',
            'zh-Hant': '在本機開啟 MyRay。病人編號、姓名、出生日期及性別將直接傳送至 MyRay — 相應檔案將自動開啟，或建立新檔案（預填資料）。MyRay 與 NewTom 同屬 CEFLA，共用相同橋接工具。'
        },
        'media.sys.myray.desktopHint': {
            en: 'MyRay CBCT / OPG software on this PC (CEFLA group, same bridge as NNT/NewTom)',
            'zh-CN': '本机 MyRay CBCT / 全景软件（CEFLA 集团，与 NNT/NewTom 共用桥接工具）',
            'zh-Hant': '本機 MyRay CBCT / 全景軟件（CEFLA 集團，與 NNT/NewTom 共用橋接工具）'
        },
        'media.local.myrayOpen': {
            en: 'Open MyRay on this computer?\n\n• Desktop shortcut: "{SHORTCUT}"\n• Program: {EXE}\n• Patient (ID, name, DOB, gender sent directly to MyRay bridge): {PATIENT}\n\nMyRay will search its database by patient no. For existing patients the clinic prefix (e.g. "MK") is automatically stripped so old records match.\n\nUses the shared CEFLA bridge (same as NewTom) on this PC — not a separate rival launcher.',
            'zh-CN': '在本机打开 MyRay？\n\n• 桌面快捷方式：「{SHORTCUT}」\n• 程序：{EXE}\n• 患者（编号、姓名、出生日期、性别将直接传送给 MyRay）：{PATIENT}\n\nMyRay 将按患者编号搜索数据库。旧档会自动去除诊所前缀（如「MK」）以匹配现有记录。\n\n使用与 NewTom 相同的 CEFLA 共享桥接（非独立冲突启动器）。',
            'zh-Hant': '在本機開啟 MyRay？\n\n• 桌面捷徑：「{SHORTCUT}」\n• 程式：{EXE}\n• 病人（編號、姓名、出生日期及性別將直接傳送給 MyRay）：{PATIENT}\n\nMyRay 將按病人編號搜尋資料庫。舊檔會自動去除診所前綴（如「MK」）以匹配現有記錄。\n\n使用與 NewTom 相同的 CEFLA 共用橋接（非獨立衝突啟動器）。'
        },
        'media.local.myrayLaunched': {
            en: 'MyRay is starting.\n\nPatient ID, name, DOB and gender were sent directly to MyRay bridge — no need to re-type: {PATIENT}\nThe matching chart opens in MyRay, or a new one is pre-filled.',
            'zh-CN': '正在启动 MyRay。\n\n患者编号、姓名、出生日期及性别已直接传送给 MyRay，无需重新输入：{PATIENT}\n相应档案将在 MyRay 中打开，或建立新档案（已预填）。',
            'zh-Hant': '正在啟動 MyRay。\n\n病人編號、姓名、出生日期及性別已直接傳送給 MyRay，無需重新輸入：{PATIENT}\n相應檔案將在 MyRay 中開啟，或建立新檔案（已預填）。'
        },
        'media.local.myrayLauncherNeeded': {
            en: 'Could not start MyRay from the browser.\n\n1. Run: {BAT} (leave the launcher window open)\n2. Click MyRay again\n\nOr double-click the desktop shortcut "{SHORTCUT}".\nCopied to clipboard: {PATIENT}\nProgram: {EXE}',
            'zh-CN': '无法从浏览器启动 MyRay。\n\n1. 运行：{BAT}（保持启动器窗口打开）\n2. 再次点击 MyRay\n\n或双击桌面快捷方式「{SHORTCUT}」。\n已复制到剪贴板：{PATIENT}\n程序：{EXE}',
            'zh-Hant': '無法從瀏覽器啟動 MyRay。\n\n1. 執行：{BAT}（保持啟動器視窗開啟）\n2. 再次按 MyRay\n\n或按兩下桌面捷徑「{SHORTCUT}」。\n已複製到剪貼簿：{PATIENT}\n程式：{EXE}'
        },
        'media.sys.digirex': { en: 'Digirex (Apixia)', 'zh-CN': 'Digirex（Apixia 小片）', 'zh-Hant': 'Digirex（Apixia 小片）' },
        'media.sys.digirex.info': {
            en: 'Opens Apixia Digirex for periapical / bitewing films. Chart number is sent without the clinic prefix (e.g. PL001287 → 001287) so existing Digirex records match. New patients are created from name, DOB and gender. Uses the same local bridge as EzDent-i / MyRay (port 17890) — not a second launcher.',
            'zh-CN': '打开 Apixia Digirex（根尖片 / 咬翼片）。病历号会去掉诊所前缀（如 PL001287 → 001287）以匹配 Digirex 旧档；新患者按姓名、出生日期、性别建立。与 EzDent-i / MyRay 共用同一本机桥接（端口 17890），不会另开冲突程序。',
            'zh-Hant': '開啟 Apixia Digirex（根尖片 / 咬翼片）。病歷號會去掉診所前綴（如 PL001287 → 001287）以匹配 Digirex 舊檔；新病人按姓名、出生日期、性別建立。與 EzDent-i / MyRay 共用同一本機橋接（埠 17890），不會另開衝突程式。'
        },
        'media.sys.digirex.desktopHint': {
            en: 'Apixia Digirex small-film (PSP) software on this PC — same bridge as EzDent-i / MyRay',
            'zh-CN': '本机 Apixia Digirex 小片（PSP）软件 — 与 EzDent-i / MyRay 共用桥接',
            'zh-Hant': '本機 Apixia Digirex 小片（PSP）軟件 — 與 EzDent-i / MyRay 共用橋接'
        },
        'media.local.digirexOpen': {
            en: 'Open Digirex (Apixia) on this computer?\n\n• Desktop shortcut: "{SHORTCUT}"\n• Program: {EXE}\n• Patient (chart no. without clinic prefix, name, DOB, gender sent via Switch.ini): {PATIENT}\n\nExisting Digirex charts match on the numeric chart no. (PL / MK / KT prefix ignored). New patients are created from the same fields.\n\nUses the shared X-ray bridge already running for EzDent-i or MyRay — does not start a second port.',
            'zh-CN': '在本机打开 Digirex（Apixia）？\n\n• 桌面快捷方式：「{SHORTCUT}」\n• 程序：{EXE}\n• 患者（去掉诊所前缀的病历号、姓名、出生日期、性别将写入 Switch.ini）：{PATIENT}\n\n旧档按数字病历号匹配（忽略 PL / MK / KT 前缀）；新患者用相同字段建立。\n\n使用已在运行的 EzDent-i / MyRay 共用桥接，不会另开端口。',
            'zh-Hant': '在本機開啟 Digirex（Apixia）？\n\n• 桌面捷徑：「{SHORTCUT}」\n• 程式：{EXE}\n• 病人（去掉診所前綴的病歷號、姓名、出生日期、性別將寫入 Switch.ini）：{PATIENT}\n\n舊檔按數字病歷號匹配（忽略 PL / MK / KT 前綴）；新病人用相同欄位建立。\n\n使用已在執行的 EzDent-i / MyRay 共用橋接，不會另開埠。'
        },
        'media.local.digirexLaunched': {
            en: 'Digirex is starting.\n\nChart no. (prefix stripped), name, DOB and gender were written to Switch.ini — Digirex will open the matching film set or create a new chart: {PATIENT}',
            'zh-CN': '正在启动 Digirex。\n\n已去掉前缀的病历号、姓名、出生日期及性别已写入 Switch.ini — Digirex 将打开对应小片或建立新档：{PATIENT}',
            'zh-Hant': '正在啟動 Digirex。\n\n已去掉前綴的病歷號、姓名、出生日期及性別已寫入 Switch.ini — Digirex 將開啟對應小片或建立新檔：{PATIENT}'
        },
        'media.local.digirexLauncherNeeded': {
            en: 'Could not start Digirex from the browser.\n\n1. If EzDent-i or MyRay bridge is already running on this PC, it will also serve Digirex after an update — just click Digirex again.\n2. Or run: {BAT} (leave the window open) and click Digirex again.\n\nDo NOT install a second bridge if one is already listening on port 17890.\nCopied to clipboard: {PATIENT}\nProgram: {EXE}',
            'zh-CN': '无法从浏览器启动 Digirex。\n\n1. 若本机已在运行 EzDent-i 或 MyRay 桥接，更新后同一程序也会处理 Digirex — 请再点一次 Digirex。\n2. 或运行：{BAT}（保持窗口打开）后再点 Digirex。\n\n若 17890 端口已有桥接在听，请勿再装第二个。\n已复制到剪贴板：{PATIENT}\n程序：{EXE}',
            'zh-Hant': '無法從瀏覽器啟動 Digirex。\n\n1. 若本機已在執行 EzDent-i 或 MyRay 橋接，更新後同一程式也會處理 Digirex — 請再按一次 Digirex。\n2. 或執行：{BAT}（保持視窗開啟）後再按 Digirex。\n\n若 17890 埠已有橋接在聽，請勿再裝第二個。\n已複製到剪貼簿：{PATIENT}\n程式：{EXE}'
        },
        'media.sys.rayscan': { en: 'Rayscan (RAYBridge)', 'zh-CN': 'Rayscan（RAYBridge）', 'zh-Hant': 'Rayscan（RAYBridge）' },
        'media.sys.rayscan.info': {
            en: 'Opens Rayscan RAYBridge for OPG / CT / Lateral Cephalometric via the SMARTDent V3 viewer. Chart no. is sent without the clinic prefix (e.g. MK001287 → 001287) so existing Rayscan records match. Name, DOB and gender are sent directly on the command line — the matching chart opens, or a new one is created.',
            'zh-CN': '打开 Rayscan RAYBridge（经 SMARTDent V3 检视器查看 OPG／CT／头颅测量侧位片）。病历号会去掉诊所前缀（如 MK001287 → 001287）以匹配 Rayscan 旧档；姓名、出生日期及性别会直接传入命令行 — 相应档案将开启，或建立新档案。',
            'zh-Hant': '開啟 Rayscan RAYBridge（經 SMARTDent V3 檢視器查看 OPG／CT／頭顱測量側位片）。病歷號會去掉診所前綴（如 MK001287 → 001287）以匹配 Rayscan 舊檔；姓名、出生日期及性別會直接傳入命令列 — 相應檔案將開啟，或建立新檔案。'
        },
        'media.sys.rayscan.desktopHint': {
            en: 'Rayscan RAYBridge / SMARTDent V3 OPG / CBCT software on this PC',
            'zh-CN': '本机 Rayscan RAYBridge / SMARTDent V3 全景／CBCT 软件',
            'zh-Hant': '本機 Rayscan RAYBridge / SMARTDent V3 全景／CBCT 軟件'
        },
        'media.local.rayscanOpen': {
            en: 'Open Rayscan (RAYBridge) on this computer?\n\n• Desktop shortcut: "{SHORTCUT}"\n• Program: {EXE}\n• Patient (chart no. without clinic prefix, name, DOB, gender sent on the command line): {PATIENT}\n\nExisting Rayscan/SMARTDent records match on the numeric chart no. (clinic prefix, e.g. "MK", is ignored). New patients are created from the same fields.',
            'zh-CN': '在本机打开 Rayscan（RAYBridge）？\n\n• 桌面快捷方式：「{SHORTCUT}」\n• 程序：{EXE}\n• 患者（去掉诊所前缀的病历号、姓名、出生日期、性别将传入命令行）：{PATIENT}\n\n旧档按数字病历号匹配（忽略「MK」等诊所前缀）；新患者用相同字段建立。',
            'zh-Hant': '在本機開啟 Rayscan（RAYBridge）？\n\n• 桌面捷徑：「{SHORTCUT}」\n• 程式：{EXE}\n• 病人（去掉診所前綴的病歷號、姓名、出生日期、性別將傳入命令列）：{PATIENT}\n\n舊檔按數字病歷號匹配（忽略「MK」等診所前綴）；新病人用相同欄位建立。'
        },
        'media.local.rayscanLaunched': {
            en: 'Rayscan (RAYBridge) is starting.\n\nChart no. (prefix stripped), name, DOB and gender were sent to RAYBridge — the matching OPG/CT record opens in SMARTDent V3, or a new chart is created: {PATIENT}',
            'zh-CN': '正在启动 Rayscan（RAYBridge）。\n\n已去掉前缀的病历号、姓名、出生日期及性别已传送给 RAYBridge — 相应 OPG／CT 记录将在 SMARTDent V3 中打开，或建立新档：{PATIENT}',
            'zh-Hant': '正在啟動 Rayscan（RAYBridge）。\n\n已去掉前綴的病歷號、姓名、出生日期及性別已傳送給 RAYBridge — 相應 OPG／CT 記錄將在 SMARTDent V3 中開啟，或建立新檔：{PATIENT}'
        },
        'media.local.rayscanLauncherNeeded': {
            en: 'Could not start Rayscan from the browser.\n\n1. Run: {BAT} (leave the launcher window open)\n2. Click Rayscan again\n\nOr double-click the desktop shortcut "{SHORTCUT}".\nCopied to clipboard: {PATIENT}\nProgram: {EXE}',
            'zh-CN': '无法从浏览器启动 Rayscan。\n\n1. 运行：{BAT}（保持启动器窗口打开）\n2. 再次点击 Rayscan\n\n或双击桌面快捷方式「{SHORTCUT}」。\n已复制到剪贴板：{PATIENT}\n程序：{EXE}',
            'zh-Hant': '無法從瀏覽器啟動 Rayscan。\n\n1. 執行：{BAT}（保持啟動器視窗開啟）\n2. 再次按 Rayscan\n\n或按兩下桌面捷徑「{SHORTCUT}」。\n已複製到剪貼簿：{PATIENT}\n程式：{EXE}'
        },
        'media.local.ezdentiOpen': {
            en: 'Open EzDent-i (Vatech) on this computer?\n\n• Desktop shortcut: "{SHORTCUT}"\n• Program: {EXE}\n• Chart no. (copied to clipboard for paste-search): {PATIENT}\n\nEzDent-i does NOT auto-switch patients from Banana (same as the desktop icon). If another chart is already open (e.g. a previous patient), paste {PATIENT} into EzDent-i search (Ctrl+V).\n\n{FOLDER}',
            'zh-CN': '在本机打开 EzDent-i（Vatech）？\n\n• 桌面快捷方式：「{SHORTCUT}」\n• 程序：{EXE}\n• 病历号（已复制到剪贴板，供粘贴搜索）：{PATIENT}\n\nBanana 不会自动切换 EzDent-i 患者（与桌面图标相同）。若已打开其他病历，请在 EzDent-i 搜索框粘贴 {PATIENT}（Ctrl+V）。\n\n{FOLDER}',
            'zh-Hant': '在本機開啟 EzDent-i（Vatech）？\n\n• 桌面捷徑：「{SHORTCUT}」\n• 程式：{EXE}\n• 病歷號（已複製到剪貼簿，供貼上搜尋）：{PATIENT}\n\nBanana 不會自動切換 EzDent-i 病人（與桌面圖示相同）。若已開啟其他病歷，請在 EzDent-i 搜尋框貼上 {PATIENT}（Ctrl+V）。\n\n{FOLDER}'
        },
        'media.local.ezdentiLaunched': {
            en: 'EzDent-i is starting / focusing.\n\nChart no. on clipboard: {PATIENT}\nIf the wrong patient is showing, paste into EzDent-i search (Ctrl+V).',
            'zh-CN': '正在启动 / 激活 EzDent-i。\n\n剪贴板病历号：{PATIENT}\n若显示的是其他患者，请在 EzDent-i 搜索框粘贴（Ctrl+V）。',
            'zh-Hant': '正在啟動 / 啟用 EzDent-i。\n\n剪貼簿病歷號：{PATIENT}\n若顯示的是其他病人，請在 EzDent-i 搜尋框貼上（Ctrl+V）。'
        },
        'media.local.ezdentiLauncherNeeded': {
            en: 'Could not start EzDent-i from the browser.\n\n1. Run: {BAT} (leave the launcher window open)\n2. Click EzDent-i again\n\nOr double-click desktop "{SHORTCUT}".\nChart no. on clipboard: {PATIENT}\nProgram: {EXE}',
            'zh-CN': '无法从浏览器启动 EzDent-i。\n\n1. 运行：{BAT}（保持启动器窗口打开）\n2. 再次点击 EzDent-i\n\n或双击桌面「{SHORTCUT}」。\n剪贴板病历号：{PATIENT}\n程序：{EXE}',
            'zh-Hant': '無法從瀏覽器啟動 EzDent-i。\n\n1. 執行：{BAT}（保持啟動器視窗開啟）\n2. 再次按 EzDent-i\n\n或按兩下桌面「{SHORTCUT}」。\n剪貼簿病歷號：{PATIENT}\n程式：{EXE}'
        },
        'media.local.carestreamOpen': {
            en: 'Open CS Imaging from the desktop icon and align this patient?\n\n• Desktop icon: "{SHORTCUT}"\n• Program: {EXE}\n• Patient: {PATIENT}\n\nThe name is placed in CS Imaging search. A new chart also prefills Patient Card (name, DOB, chart, HKID, gender).',
            'zh-CN': '从桌面图标打开 CS Imaging，并对齐该患者？\n\n• 桌面图标：「{SHORTCUT}」\n• 程序：{EXE}\n• 患者：{PATIENT}\n\n姓名会填入 CS Imaging 搜索。新病历还会预填患者卡（姓名、出生日期、病历号、身份证、性别）。',
            'zh-Hant': '從桌面圖示開啟 CS Imaging，並對齊該病人？\n\n• 桌面圖示：「{SHORTCUT}」\n• 程式：{EXE}\n• 病人：{PATIENT}\n\n姓名會填入 CS Imaging 搜尋。新病歷還會預填病人卡（姓名、出生日期、病歷號、身份證、性別）。'
        },
        'media.local.carestreamLaunched': {
            en: 'CS Imaging is opening from the desktop icon for {PATIENT}. The patient name is aligned into search.',
            'zh-CN': '正在从桌面图标为 {PATIENT} 打开 CS Imaging。患者姓名会对齐到搜索。',
            'zh-Hant': '正在從桌面圖示為 {PATIENT} 開啟 CS Imaging。病人姓名會對齊到搜尋。'
        },
        'media.local.carestreamLauncherNeeded': {
            en: 'Could not start CS Imaging from the browser.\n\n1. Run: {BAT} (leave the Carestream bridge window open)\n2. Click CS Imaging (Carestream) again\n\nOr double-click desktop "{SHORTCUT}".\nPatient: {PATIENT}\nProgram: {EXE}',
            'zh-CN': '无法从浏览器启动 CS Imaging。\n\n1. 运行：{BAT}（保持 Carestream 桥接窗口打开）\n2. 再次点击 CS Imaging (Carestream)\n\n或双击桌面「{SHORTCUT}」。\n患者：{PATIENT}\n程序：{EXE}',
            'zh-Hant': '無法從瀏覽器啟動 CS Imaging。\n\n1. 執行：{BAT}（保持 Carestream 橋接視窗開啟）\n2. 再次按 CS Imaging (Carestream)\n\n或按兩下桌面「{SHORTCUT}」。\n病人：{PATIENT}\n程式：{EXE}'
        },
        'media.local.trophyOpen': {
            en: 'Open Trophy / CS Imaging (TW.exe) for this patient?\n\n• Program: {EXE}\n• Patient: {PATIENT}\n• SCAN folder: {FOLDER}\n\nSame Clinic Solution handoff: open existing films, or seed a new chart ready for panorama.',
            'zh-CN': '为该患者打开 Trophy / CS Imaging（TW.exe）？\n\n• 程序：{EXE}\n• 患者：{PATIENT}\n• SCAN 文件夹：{FOLDER}\n\n与 Clinic Solution 相同：打开旧片，或为新病历建档准备拍全景。',
            'zh-Hant': '為該病人開啟 Trophy / CS Imaging（TW.exe）？\n\n• 程式：{EXE}\n• 病人：{PATIENT}\n• SCAN 資料夾：{FOLDER}\n\n與 Clinic Solution 相同：開啟舊片，或為新病歷建檔準備拍全景。'
        },
        'media.local.trophyLaunched': {
            en: 'Trophy / TW.exe is starting for {PATIENT}.',
            'zh-CN': '正在为 {PATIENT} 启动 Trophy / TW.exe。',
            'zh-Hant': '正在為 {PATIENT} 啟動 Trophy / TW.exe。'
        },
        'media.local.trophyLauncherNeeded': {
            en: 'Could not start Trophy / TW.exe from the browser.\n\n1. Run: {BAT}\n2. Click Trophy again\n\nPatient: {PATIENT}\nProgram: {EXE}',
            'zh-CN': '无法从浏览器启动 Trophy / TW.exe。\n\n1. 运行：{BAT}\n2. 再次点击 Trophy\n\n患者：{PATIENT}\n程序：{EXE}',
            'zh-Hant': '無法從瀏覽器啟動 Trophy / TW.exe。\n\n1. 執行：{BAT}\n2. 再次按 Trophy\n\n病人：{PATIENT}\n程式：{EXE}'
        },
        'media.local.launcherReady': {
            en: '✓ Local launcher is running — OK to open the program.',
            'zh-CN': '✓ 本机启动器正在运行 — 可以打开程序。',
            'zh-Hant': '✓ 本機啟動器正在運行 — 可以開啟程式。'
        },
        'media.local.launcherNotRunning': {
            en: '✗ Local launcher is NOT running.\nFirst run: current work\\{BAT} and leave that window open.',
            'zh-CN': '✗ 本机启动器未运行。\n请先运行：current work\\{BAT} 并保持窗口打开。',
            'zh-Hant': '✗ 本機啟動器未運行。\n請先執行：current work\\{BAT} 並保持視窗開啟。'
        },
        'media.local.protocolOpened': {
            en: 'Chrome may ask to open CS X-ray. Choose Open. You can tick Always allow.\n\nThe X-ray program then starts on this PC. This path does not use the local-network permission.\n\nIf nothing opens, re-run this PC\'s X-ray bridge installer once, then click the button again.',
            'zh-CN': 'Chrome 可能会询问是否打开 CS X-ray。请选择打开。可以勾选始终允许。\n\n然后 X 光程序会在这台电脑上启动。这条路径不需要本机网络权限。\n\n如果没有任何程序打开，请在这台电脑上重新运行一次 X 光桥接安装程序，然后再点按钮。',
            'zh-Hant': 'Chrome 可能會詢問是否開啟 CS X-ray。請選擇開啟。可以勾選一律允許。\n\n然後 X 光程式會在這台電腦上啟動。這條路徑不需要本機網絡權限。\n\n如果沒有任何程式開啟，請在這台電腦上重新執行一次 X 光橋接安裝程式，然後再按按鈕。'
        },
        'media.local.launcherHttpsBlocked': {
            en: '✗ Cannot reach local launcher from an HTTPS page. Open the app via file:// or http://localhost (Live Server), not https.',
            'zh-CN': '✗ 无法从 HTTPS 页面连接本机启动器。请通过 file:// 或 http://localhost（Live Server）打开应用，不要用 https。',
            'zh-Hant': '✗ 無法從 HTTPS 頁面連接本機啟動器。請透過 file:// 或 http://localhost（Live Server）開啟應用，不要用 https。'
        },
        'media.local.launcherFetchBlocked': {
            en: '✗ Could not connect to the local launcher on this PC.\n\nThe patient info was still copied to the clipboard, so you can paste it manually.\n\nCheck that:\n• Start X-ray Launcher.bat is running (a window titled "X-ray Launcher" should be open/minimized)\n• Antivirus/firewall is not blocking port 17890\n• You are using the same PC where the launcher is installed',
            'zh-CN': '✗ 无法连接到本机启动器。\n\n病人资料已复制到剪贴板，可手动贴上。\n\n请检查：\n• Start X-ray Launcher.bat 是否正在运行（应有一个「X-ray Launcher」窗口开启或已最小化）\n• 防毒软件/防火墙是否阻挡了 17890 端口\n• 是否在已安装启动器的同一台电脑上操作',
            'zh-Hant': '✗ 無法連接到本機啟動器。\n\n病人資料已複製到剪貼簿，可手動貼上。\n\n請檢查：\n• Start X-ray Launcher.bat 是否正在運行（應有一個「X-ray Launcher」視窗開啟或已最小化）\n• 防毒軟件/防火牆是否阻擋了 17890 埠\n• 是否在已安裝啟動器的同一台電腦上操作'
        },
        'media.local.launcherPermissionPrompt': {
            en: '✗ This browser is asking for permission to access the local network/device.\n\nPlease click "Allow" on the browser\'s permission popup, then try again. The patient info was still copied to the clipboard.',
            'zh-CN': '✗ 浏览器正在请求访问本机网络/设备的权限。\n\n请在浏览器的权限弹窗中点击「允许」，然后再试一次。病人资料已复制到剪贴板。',
            'zh-Hant': '✗ 瀏覽器正在請求存取本機網絡/裝置的權限。\n\n請在瀏覽器的權限彈窗中按「允許」，然後再試一次。病人資料已複製到剪貼簿。'
        },
        'media.local.launcherPermissionDenied': {
            en: '✗ This browser previously blocked access to the local launcher.\n\nClick the padlock/site-settings icon in the address bar, allow "Local network access" (or "Insecure content") for this site, then reload the page. The patient info was still copied to the clipboard.',
            'zh-CN': '✗ 浏览器先前已阻止连接本机启动器。\n\n请点击网址列的锁头/网站设定图示，允许此网站的「本机网络存取」，然后重新载入网页。病人资料已复制到剪贴板。',
            'zh-Hant': '✗ 瀏覽器先前已封鎖連接本機啟動器。\n\n請按網址列的鎖頭/網站設定圖示，允許此網站的「本機網絡存取」，然後重新載入網頁。病人資料已複製到剪貼簿。'
        },
        'media.local.carestreamUsePatientBrowser': {
            en: '(Opens Carestream TW.exe on this patient, the same way Clinic Solution does. Films on or before 11 July 2026 and after that date are read from both the chart folder and D:\\CSDB. A new patient opens a file in their name, ready for the next x-ray.)',
            'zh-CN': '（以 Clinic Solution 的方式打开 Carestream TW.exe。2026年7月11日及之前、以及该日之后的影像，都会从病历资料夹和 D:\\CSDB 两边读取。新病人会以姓名开档，准备拍摄新片。）',
            'zh-Hant': '（以 Clinic Solution 的方式開啟 Carestream TW.exe。2026年7月11日及之前、以及該日之後的影像，都會從病歷資料夾和 D:\\CSDB 兩邊讀取。新病人會以姓名開檔，準備拍攝新片。）'
        },
        'media.local.desktopUsePatientSearch': {
            en: '(Open the desktop app, then search by copied patient name or no.)',
            'zh-CN': '（打开桌面程序后，按已复制的患者姓名或编号搜索）',
            'zh-Hant': '（開啟桌面程式後，按已複製的病人姓名或編號搜尋）'
        },
        'media.sys.trophy.info': {
            en: 'Launches Trophy TW.exe on the Clinic Solution SCAN chart (same handoff as Carestream on the x-ray PC)',
            'zh-CN': '在 Clinic Solution SCAN 病历上启动 Trophy TW.exe（与拍片电脑上的 Carestream 相同）',
            'zh-Hant': '在 Clinic Solution SCAN 病歷上啟動 Trophy TW.exe（與拍片電腦上的 Carestream 相同）'
        },
        'media.customLink': { en: 'Custom Link', 'zh-CN': '自定义链接', 'zh-Hant': '自訂連結' },
        'media.local.foldersBtn': { en: 'Local PC folders', 'zh-CN': '本机文件夹', 'zh-Hant': '本機資料夾' },
        'media.local.title': { en: 'X-Ray software — local folders', 'zh-CN': 'X 光软件 — 本机文件夹', 'zh-Hant': 'X 光軟件 — 本機資料夾' },
        'media.local.rootHint': {
            en: 'Clinic image store: {ROOT}  (X-rays → Xrays\\patient no., Photos → Photos\\patient no.)',
            'zh-CN': '诊所影像库：{ROOT}（X 光 → Xrays\\患者编号，照片 → Photos\\患者编号）',
            'zh-Hant': '診所影像庫：{ROOT}（X 光 → Xrays\\病人編號，相片 → Photos\\病人編號）'
        },
        'media.local.introHtml': {
            en: 'Patient images are stored under <strong>C:\\Image</strong> on this PC. Banana local folders use <code>Xrays\\{patient_no}</code>. Clinic Solution SCAN folders use <code>{clinic_no_numbers_only}</code> (chart digits only — MK/TKO/PL prefixes stripped). The launcher auto-detects <code>\\\\RECEPTION*\\IMAGE\\SCAN</code> on this clinic LAN. Use <strong>Import folder</strong> to upload into the cloud gallery. Paths are saved in this browser only.',
            'zh-CN': '患者影像存放在本机 <strong>C:\\Image</strong>。Banana 本机路径：<code>Xrays\\{patient_no}</code>。Clinic Solution SCAN 使用 <code>{clinic_no_numbers_only}</code>（仅数字病历号，去掉 MK/TKO/PL 等诊所前缀）。启动器会自动探测本诊所局域网的 <code>\\\\RECEPTION*\\IMAGE\\SCAN</code>。使用<strong>导入文件夹</strong>可上传到云端库。路径仅保存在本浏览器。',
            'zh-Hant': '患者影像存放在本機 <strong>C:\\Image</strong>。Banana 本機路徑：<code>Xrays\\{patient_no}</code>。Clinic Solution SCAN 使用 <code>{clinic_no_numbers_only}</code>（只取數字病歷號，去掉 MK/TKO/PL 等診所前綴）。啟動器會自動偵測本診所區網的 <code>\\\\RECEPTION*\\IMAGE\\SCAN</code>。使用<strong>匯入資料夾</strong>可上載至雲端庫。路徑僅儲存在本瀏覽器。'
        },
        'media.local.dataFolderPh': { en: 'e.g. C:\\Image', 'zh-CN': '例如 C:\\Image', 'zh-Hant': '例如 C:\\Image' },
        'media.local.general': { en: 'General / other folder', 'zh-CN': '通用 / 其他文件夹', 'zh-Hant': '通用 / 其他資料夾' },
        'media.local.generalInfo': { en: 'Any local folder not tied to a specific vendor', 'zh-CN': '不限品牌的本地文件夹', 'zh-Hant': '不限品牌的本機資料夾' },
        'media.local.dataFolder': { en: 'Patient data folder (on this PC)', 'zh-CN': '患者数据文件夹（本机）', 'zh-Hant': '患者資料資料夾（本機）' },
        'media.local.dataFolderPh': { en: 'e.g. D:\\XRay\\Patients', 'zh-CN': '例如 D:\\XRay\\Patients', 'zh-Hant': '例如 D:\\XRay\\Patients' },
        'media.local.subPattern': { en: 'Patient subfolder pattern', 'zh-CN': '患者子文件夹规则', 'zh-Hant': '患者子資料夾規則' },
        'media.local.appPath': { en: 'Desktop app (.exe) — optional', 'zh-CN': '桌面程序 (.exe) — 可选', 'zh-Hant': '桌面程式 (.exe) — 可選' },
        'media.local.appPathPh': { en: 'Optional — for your records', 'zh-CN': '可选 — 仅供记录', 'zh-Hant': '可選 — 僅供記錄' },
        'media.local.copyFolder': { en: 'Copy patient folder path', 'zh-CN': '复制患者文件夹路径', 'zh-Hant': '複製患者資料夾路徑' },
        'media.local.importFolder': { en: 'Import from folder…', 'zh-CN': '从文件夹导入…', 'zh-Hant': '從資料夾匯入…' },
        'media.local.importAnyBtn': { en: 'Import any folder…', 'zh-CN': '导入任意文件夹…', 'zh-Hant': '匯入任意資料夾…' },
        'media.local.saveBtn': { en: 'Save paths', 'zh-CN': '保存路径', 'zh-Hant': '儲存路徑' },
        'media.local.saved': { en: '✅ Local folder paths saved.', 'zh-CN': '✅ 本机文件夹路径已保存。', 'zh-Hant': '✅ 本機資料夾路徑已儲存。' },
        'media.local.folderPath': { en: 'Patient folder on this PC', 'zh-CN': '本机患者文件夹', 'zh-Hant': '本機患者資料夾' },
        'media.local.noPathConfigured': {
            en: 'No data folder configured. Open “Local PC folders” and set the path for this system.',
            'zh-CN': '尚未配置数据文件夹。请打开「本机文件夹」并设置该系统的路径。',
            'zh-Hant': '尚未設定資料資料夾。請開啟「本機資料夾」並設定該系統的路徑。'
        },
        'media.local.pathCopied': {
            en: 'Path copied to clipboard:\n\n{PATH}\n\nPaste into File Explorer address bar (Win+E), or open your X-ray software and browse to this folder.',
            'zh-CN': '路径已复制到剪贴板：\n\n{PATH}\n\n请粘贴到资源管理器地址栏 (Win+E)，或在 X 光软件中浏览到此文件夹。',
            'zh-Hant': '路徑已複製到剪貼簿：\n\n{PATH}\n\n請貼到檔案總管網址列 (Win+E)，或在 X 光軟件中瀏覽到此資料夾。'
        },
        'media.local.pathCopyFail': {
            en: 'Copy this path manually:\n\n{PATH}',
            'zh-CN': '请手动复制此路径：\n\n{PATH}',
            'zh-Hant': '請手動複製此路徑：\n\n{PATH}'
        },
        'media.local.noMatchingImages': {
            en: 'No matching image files found for this patient in the selected folder. Check the folder path pattern and patient number.',
            'zh-CN': '在所选文件夹中未找到与此患者匹配的图片。请检查文件夹路径规则与患者编号。',
            'zh-Hant': '在所選資料夾中未找到與此病人匹配的圖片。請檢查資料夾路徑規則與病人編號。'
        },
        'media.local.confirmImport': {
            en: 'Import {N} image(s) from the local folder into this patient\'s X-ray gallery?',
            'zh-CN': '将本地文件夹中的 {N} 张图片导入此患者的 X 光库？',
            'zh-Hant': '將本機資料夾中的 {N} 張圖片匯入此病人的 X 光庫？'
        },
        'media.local.importNote': {
            en: 'Imported from local folder ({SYS})',
            'zh-CN': '从本地文件夹导入 ({SYS})',
            'zh-Hant': '從本機資料夾匯入 ({SYS})'
        },
        'media.local.importing': {
            en: 'Importing {N} of {TOTAL}…',
            'zh-CN': '正在导入 {N} / {TOTAL}…',
            'zh-Hant': '正在匯入 {N} / {TOTAL}…'
        },
        'media.noPreview': { en: 'No Preview', 'zh-CN': '无预览', 'zh-Hant': '無預覽' },
        'media.noDate': { en: 'No date', 'zh-CN': '无日期', 'zh-Hant': '無日期' },
        'media.noXrays': { en: 'No X-Rays', 'zh-CN': '无 X 光', 'zh-Hant': '無 X 光片' },
        'media.noPhotos': { en: 'No Photos', 'zh-CN': '无照片', 'zh-Hant': '無相片' },
        'media.lb.view': { en: 'View', 'zh-CN': '视图', 'zh-Hant': '檢視' },
        'media.btn.view': { en: '🔍 View', 'zh-CN': '🔍 查看', 'zh-Hant': '🔍 檢視' },
        'media.lb.transform': { en: 'Transform', 'zh-CN': '变换', 'zh-Hant': '變換' },
        'media.lb.adjust': { en: 'Adjust', 'zh-CN': '调整', 'zh-Hant': '調整' },
        'media.lb.sharp': { en: 'Sharpness', 'zh-CN': '锐化', 'zh-Hant': '銳化' },
        'media.lb.adjustReset': { en: 'Reset tune', 'zh-CN': '重置调图', 'zh-Hant': '重置調圖' },
        'media.lb.video': { en: 'Video', 'zh-CN': '视频', 'zh-Hant': '視訊' },
        'media.lb.draw': { en: 'Draw', 'zh-CN': '绘制', 'zh-Hant': '繪製' },
        'media.alert.error': { en: 'Error: {MSG}', 'zh-CN': '错误：{MSG}', 'zh-Hant': '錯誤：{MSG}' },
        'media.alert.savedDefault': { en: '✅ Saved.', 'zh-CN': '✅ 已保存。', 'zh-Hant': '✅ 已儲存。' },
        'media.unsaved.title':   { en: 'Unsaved Changes', 'zh-CN': '未保存的更改', 'zh-Hant': '未儲存的變更' },
        'media.unsaved.message': { en: 'You have unsaved edits. Save before closing?', 'zh-CN': '您有未保存的编辑。关闭前是否保存？', 'zh-Hant': '您有未儲存的編輯。關閉前是否儲存？' },
        'media.unsaved.save':    { en: '💾 Save & Close', 'zh-CN': '💾 保存并关闭', 'zh-Hant': '💾 儲存並關閉' },
        'media.unsaved.discard': { en: '🗑️ Discard & Close', 'zh-CN': '🗑️ 放弃并关闭', 'zh-Hant': '🗑️ 捨棄並關閉' },
        'media.unsaved.cancel':  { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'con.forms.unsaved.message': { en: 'Document has unsaved changes. Save before leaving?', 'zh-CN': '文档有未保存的更改，是否在离开前保存？', 'zh-Hant': '文件有未儲存的變更，是否在離開前儲存？' },
        'con.forms.unsaved.save':    { en: '💾 Save', 'zh-CN': '💾 保存', 'zh-Hant': '💾 儲存' },
        'con.forms.unsaved.discard': { en: 'Discard', 'zh-CN': '放弃', 'zh-Hant': '捨棄' },
        'con.forms.unsaved.cancel':  { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'media.alert.photoDetailsSaved': { en: '✅ Photo details saved.', 'zh-CN': '✅ 照片详情已保存。', 'zh-Hant': '✅ 相片詳情已儲存。' },
        'media.alert.xrayDetailsSaved': { en: '✅ X-ray details saved.', 'zh-CN': '✅ X 光详情已保存。', 'zh-Hant': '✅ X 光片詳情已儲存。' },
        'media.alert.photoSavedFull': { en: '✅ Photo saved (image + details updated).', 'zh-CN': '✅ 照片已保存（图片与详情已更新）。', 'zh-Hant': '✅ 相片已儲存（圖片與詳情已更新）。' },
        'media.alert.xraySavedFull': { en: '✅ X-ray saved (image + details updated).', 'zh-CN': '✅ X 光已保存（图片与详情已更新）。', 'zh-Hant': '✅ X 光片已儲存（圖片與詳情已更新）。' },
        'media.alert.exportEditFail': {
            en: 'Could not export the edited image (often CORS with hot-linked files). Metadata will still be saved.',
            'zh-CN': '无法导出编辑后的图片（外链文件常有 CORS 限制）。仍将保存元数据。',
            'zh-Hant': '無法匯出編輯後的圖片（外連檔案常有 CORS 限制）。仍將儲存元資料。'
        },
        'media.alert.patientContextMissingNotes': {
            en: 'Patient context missing — cannot upload image. Saving notes only.',
            'zh-CN': '缺少患者上下文 — 无法上传图片。仅保存备注。',
            'zh-Hant': '缺少病人上下文 — 無法上載圖片。僅儲存備註。'
        },
        'media.alert.patientContextMissingDetails': {
            en: 'Patient context missing — cannot upload image. Saving details only.',
            'zh-CN': '缺少患者上下文 — 无法上传图片。仅保存详情。',
            'zh-Hant': '缺少病人上下文 — 無法上載圖片。僅儲存詳情。'
        },
        'media.alert.uploadFailedMetaOnly': { en: 'Upload failed: {MSG}\nSaving metadata only.', 'zh-CN': '上传失败：{MSG}\n仅保存元数据。', 'zh-Hant': '上載失敗：{MSG}\n僅儲存元資料。' },
        'media.alert.publicUrlFail': {
            en: 'Upload OK but could not compute public URL. Check Storage bucket "{BUCKET}" is public.',
            'zh-CN': '上传成功但无法计算公开 URL。请确认 Storage 存储桶「{BUCKET}」为公开。',
            'zh-Hant': '上載成功但無法計算公開 URL。請確認 Storage 儲存桶「{BUCKET}」為公開。'
        },
        'media.alert.dbUpdateFailPhoto': {
            en: 'Database update failed: {MSG}\n\nIf you use Row Level Security, allow UPDATE on file_path and public_url for your role.',
            'zh-CN': '数据库更新失败：{MSG}\n\n若使用行级安全，请允许您的角色 UPDATE file_path 与 public_url。',
            'zh-Hant': '資料庫更新失敗：{MSG}\n\n若使用列級安全，請允許您的角色 UPDATE file_path 與 public_url。'
        },
        'media.alert.dbUpdateFailXray': {
            en: 'Database update failed: {MSG}\n\nIf you use Row Level Security, allow UPDATE on file_path, file_url, file_size, file_name for your role.',
            'zh-CN': '数据库更新失败：{MSG}\n\n若使用行级安全，请允许您的角色 UPDATE file_path、file_url、file_size、file_name。',
            'zh-Hant': '資料庫更新失敗：{MSG}\n\n若使用列級安全，請允許您的角色 UPDATE file_path、file_url、file_size、file_name。'
        },
        'media.alert.confirmDeletePhoto': { en: 'Delete this photo/document? This cannot be undone.', 'zh-CN': '删除此照片/文件？此操作无法撤销。', 'zh-Hant': '刪除此相片/文件？此操作無法復原。' },
        'media.alert.confirmDeleteXray': { en: 'Delete this X-ray? This cannot be undone.', 'zh-CN': '删除此 X 光？此操作无法撤销。', 'zh-Hant': '刪除此 X 光片？此操作無法復原。' },
        'media.alert.cropFail': {
            en: 'Crop failed — image may be cross-origin. Download and re-upload to enable cropping.',
            'zh-CN': '裁剪失败 — 图片可能跨域。请下载后重新上传以启用裁剪。',
            'zh-Hant': '裁剪失敗 — 圖片可能跨域。請下載後重新上載以啟用裁剪。'
        },
        'media.alert.noVideoFrame': { en: 'No video frame available.', 'zh-CN': '无可用视频帧。', 'zh-Hant': '無可用視訊畫面。' },
        'media.alert.popupBlocked': { en: 'Pop-up blocked — please allow pop-ups for this page.', 'zh-CN': '弹出窗口被拦截 — 请允许此页面的弹出窗口。', 'zh-Hant': '彈出視窗被攔截 — 請允許此頁面的彈出視窗。' },
        'media.alert.uploadFailed': { en: 'Upload failed: {MSG}', 'zh-CN': '上传失败：{MSG}', 'zh-Hant': '上載失敗：{MSG}' },
        'media.alert.dbError': { en: 'Database error: {MSG}', 'zh-CN': '数据库错误：{MSG}', 'zh-Hant': '資料庫錯誤：{MSG}' },
        'media.alert.unexpected': { en: 'Unexpected error: {MSG}', 'zh-CN': '意外错误：{MSG}', 'zh-Hant': '意外錯誤：{MSG}' },
        'media.alert.selectPhotoExport': { en: 'Select at least one photo to export.', 'zh-CN': '请至少选择一张照片导出。', 'zh-Hant': '請至少選擇一張相片匯出。' },
        'media.alert.selectXrayExport': { en: 'Select at least one X-ray to export.', 'zh-CN': '请至少选择一张 X 光导出。', 'zh-Hant': '請至少選擇一張 X 光片匯出。' },
        'media.alert.selectXrayPrint': { en: 'Select at least one X-ray to print.', 'zh-CN': '请至少选择一张 X 光打印。', 'zh-Hant': '請至少選擇一張 X 光片列印。' },
        'media.alert.selectXrayDelete': { en: 'Select at least one X-ray to delete.', 'zh-CN': '请至少选择一张 X 光删除。', 'zh-Hant': '請至少選擇一張 X 光片刪除。' },
        'media.alert.confirmBulkDeleteXrays': { en: 'Delete {N} selected X-ray(s)? This cannot be undone.', 'zh-CN': '删除 {N} 张选中的 X 光？此操作无法撤销。', 'zh-Hant': '刪除 {N} 張選中的 X 光片？此操作無法復原。' },
        'media.alert.noPhotosExport': { en: 'No photos to export.', 'zh-CN': '没有可导出的照片。', 'zh-Hant': '沒有可匯出的相片。' },
        'media.alert.noXraysExport': { en: 'No X-rays to export.', 'zh-CN': '没有可导出的 X 光。', 'zh-Hant': '沒有可匯出的 X 光片。' },
        'media.alert.confirmDownloadPhotos': { en: 'Download all {N} photo(s)?', 'zh-CN': '下载全部 {N} 张照片？', 'zh-Hant': '下載全部 {N} 張相片？' },
        'media.alert.confirmDownloadXrays': { en: 'Download all {N} X-ray(s)?', 'zh-CN': '下载全部 {N} 张 X 光？', 'zh-Hant': '下載全部 {N} 張 X 光片？' },
        'media.alert.noFileUrl': { en: 'No file URL available.', 'zh-CN': '无可用文件 URL。', 'zh-Hant': '無可用文件 URL。' },
        'media.alert.downloadFailed': { en: 'Download failed: {MSG}', 'zh-CN': '下载失败：{MSG}', 'zh-Hant': '下載失敗：{MSG}' },
        'media.alert.selectPhotoDelete': { en: 'Select at least one photo to delete.', 'zh-CN': '请至少选择一张照片删除。', 'zh-Hant': '請至少選擇一張相片刪除。' },
        'media.alert.confirmBulkDeletePhotos': { en: 'Delete {N} selected item(s)? This cannot be undone.', 'zh-CN': '删除 {N} 个选中项？此操作无法撤销。', 'zh-Hant': '刪除 {N} 個選中項？此操作無法復原。' },
        'media.alert.bulkDeleteFailed': { en: 'Bulk delete failed: {MSG}', 'zh-CN': '批量删除失败：{MSG}', 'zh-Hant': '批量刪除失敗：{MSG}' },
        'media.alert.openXraySystem': {
            en: '🔗 Opening {NAME}\n\n{INFO}\n\nProtocol: {URL}\n\nMake sure the software is installed on this computer.\nThe system will attempt to launch the application now.',
            'zh-CN': '🔗 正在打开 {NAME}\n\n{INFO}\n\n协议：{URL}\n\n请确认此电脑已安装该软件。\n系统将尝试立即启动应用程序。',
            'zh-Hant': '🔗 正在開啟 {NAME}\n\n{INFO}\n\n協定：{URL}\n\n請確認此電腦已安裝該軟件。\n系統將嘗試立即啟動應用程式。'
        },
        'media.alert.confirmOpenLink': { en: 'Open "{NAME}"?\n{URL}', 'zh-CN': '打开「{NAME}」？\n{URL}', 'zh-Hant': '開啟「{NAME}」？\n{URL}' },
        'media.alert.enterSystemName': { en: 'Please enter a system name.', 'zh-CN': '请输入系统名称。', 'zh-Hant': '請輸入系統名稱。' },
        'media.alert.enterUrl': { en: 'Please enter a URL.', 'zh-CN': '请输入 URL。', 'zh-Hant': '請輸入 URL。' },
        'media.upload.uploadingStorage': { en: 'Uploading to storage…', 'zh-CN': '正在上传到存储…', 'zh-Hant': '正在上載至儲存…' },
        'media.upload.gettingUrl': { en: 'Getting file URL…', 'zh-CN': '正在获取文件 URL…', 'zh-Hant': '正在取得文件 URL…' },
        'media.upload.savingRecord': { en: 'Saving record…', 'zh-CN': '正在保存记录…', 'zh-Hant': '正在儲存紀錄…' },
        'media.upload.done': { en: '✅ Done!', 'zh-CN': '✅ 完成！', 'zh-Hant': '✅ 完成！' },
        'media.upload.fileOf': { en: 'File {N} of {TOTAL}', 'zh-CN': '第 {N} 个，共 {TOTAL} 个文件', 'zh-Hant': '第 {N} 個，共 {TOTAL} 個文件' },
        'media.selectedCount': { en: '{N} selected', 'zh-CN': '已选 {N} 项', 'zh-Hant': '已選 {N} 項' },
        'media.categoryOther': { en: 'Other', 'zh-CN': '其他', 'zh-Hant': '其他' },
        'media.cat.intraoral': { en: 'Intraoral', 'zh-CN': '口内', 'zh-Hant': '口內' },
        'media.cat.extraoral': { en: 'Extraoral', 'zh-CN': '口外', 'zh-Hant': '口外' },
        'media.visit.count': { en: '{N} files', 'zh-CN': '{N} 份', 'zh-Hant': '{N} 份' },
        'media.kind.all': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'media.kind.photos': { en: 'Photos', 'zh-CN': '照片', 'zh-Hant': '相片' },
        'media.kind.docs': { en: 'Docs', 'zh-CN': '文件', 'zh-Hant': '文件' },
        'media.cat.before': { en: 'Initial', 'zh-CN': '初诊', 'zh-Hant': '初診' },
        'media.cat.after': { en: 'Final', 'zh-CN': '完成', 'zh-Hant': '完成' },
        'media.cat.progress': { en: 'Progress', 'zh-CN': '治疗中', 'zh-Hant': '治療中' },
        'media.cat.beforeAfter': { en: 'Initial/Final (old)', 'zh-CN': '初诊/完成（旧）', 'zh-Hant': '初診/完成（舊）' },
        'media.cat.consentForm': { en: 'Consent Form', 'zh-CN': '同意书', 'zh-Hant': '同意書' },
        'media.cat.labReport': { en: 'Lab Report', 'zh-CN': '化验报告', 'zh-Hant': '化驗報告' },
        'media.xrayType.periapical': { en: 'Periapical', 'zh-CN': '根尖', 'zh-Hant': '根尖' },
        'media.xrayType.bitewing': { en: 'Bitewing', 'zh-CN': '咬翼', 'zh-Hant': '咬翼' },
        'media.xrayType.panoramic': { en: 'Panoramic', 'zh-CN': '全景', 'zh-Hant': '全景' },
        'media.xrayType.cbct': { en: 'CBCT', 'zh-CN': 'CBCT', 'zh-Hant': 'CBCT' },
        'media.xrayType.cephalometric': { en: 'Cephalometric', 'zh-CN': '头颅测量', 'zh-Hant': '頭顱測量' },
        'media.xrayType.occlusal': { en: 'Occlusal', 'zh-CN': '咬合', 'zh-Hant': '咬合' },
        'media.upload.xrayTitle': { en: '📤 Upload X-Ray Details', 'zh-CN': '📤 上传 X 光详情', 'zh-Hant': '📤 上載 X 光片詳情' },
        'media.upload.photoTitle': { en: '📤 Upload Photo / Document Details', 'zh-CN': '📤 上传照片/文件详情', 'zh-Hant': '📤 上載相片/文件詳情' },
        'media.upload.xrayType': { en: 'X-Ray Type *', 'zh-CN': 'X 光类型 *', 'zh-Hant': 'X 光片類型 *' },
        'media.upload.dateTaken': { en: 'Date Taken', 'zh-CN': '拍摄日期', 'zh-Hant': '拍攝日期' },
        'media.upload.notesFindings': { en: 'Notes / Findings', 'zh-CN': '备注 / 发现', 'zh-Hant': '備註 / 發現' },
        'media.upload.notesPh': { en: 'Clinical notes…', 'zh-CN': '临床备注…', 'zh-Hant': '臨床備註…' },
        'media.upload.confirmBtn': { en: '✅ Confirm Upload', 'zh-CN': '✅ 确认上传', 'zh-Hant': '✅ 確認上載' },
        'media.upload.category': { en: 'Category *', 'zh-CN': '分类 *', 'zh-Hant': '分類 *' },
        'media.upload.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'media.upload.drPh': { en: 'Dr. Name', 'zh-CN': '医生姓名', 'zh-Hant': '醫生姓名' },
        'media.upload.clinicBranch': { en: 'Clinic / Branch', 'zh-CN': '诊所 / 分店', 'zh-Hant': '診所 / 分店' },
        'media.upload.clinicPh': { en: 'Clinic name', 'zh-CN': '诊所名称', 'zh-Hant': '診所名稱' },
        'media.upload.captionNotes': { en: 'Caption / Notes', 'zh-CN': '说明 / 备注', 'zh-Hant': '說明 / 備註' },
        'media.upload.captionPh': { en: 'Optional caption…', 'zh-CN': '选填说明…', 'zh-Hant': '選填說明…' },
        'con.rx.dlModalTitle': { en: '⚙️ Drug List Manager', 'zh-CN': '⚙️ 药品清单管理', 'zh-Hant': '⚙️ 藥物清單管理' },
        'con.rx.dlThCategory': { en: 'Category', 'zh-CN': '类别', 'zh-Hant': '類別' },
        'con.rx.dlThDrugName': { en: 'Drug Name', 'zh-CN': '药名', 'zh-Hant': '藥名' },
        'con.rx.dlThDosage': { en: 'Dosage', 'zh-CN': '剂量', 'zh-Hant': '劑量' },
        'con.rx.dlThFrequency': { en: 'Frequency', 'zh-CN': '频次', 'zh-Hant': '頻次' },
        'con.rx.dlThDuration': { en: 'Duration', 'zh-CN': '疗程', 'zh-Hant': '療程' },
        'con.rx.dlThRoute': { en: 'Route', 'zh-CN': '途径', 'zh-Hant': '途徑' },
        'con.rx.dlThActions': { en: 'Actions', 'zh-CN': '操作', 'zh-Hant': '操作' },
        'con.rx.dlSaveBtn': { en: '💾 Save', 'zh-CN': '💾 保存', 'zh-Hant': '💾 儲存' },
        'con.rx.dlCancelBtn': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'con.rx.dlPhDosage': { en: 'e.g. 500mg', 'zh-CN': '例如 500mg', 'zh-Hant': '例如 500mg' },
        'con.rx.dlPhFrequency': { en: 'e.g. Every 8 hours', 'zh-CN': '例如每 8 小时', 'zh-Hant': '例如每 8 小時' },
        'con.rx.dlPhDuration': { en: 'e.g. 5 days', 'zh-CN': '例如 5 天', 'zh-Hant': '例如 5 天' },
        'con.rx.dlPhRoute': { en: 'e.g. Oral, Topical', 'zh-CN': '例如口服、外用', 'zh-Hant': '例如口服、外用' },
        'con.rx.dlPhRemarks': { en: 'Notes, warnings…', 'zh-CN': '备注、警示…', 'zh-Hant': '備註、警示…' },
        'media.lb.edit': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'media.alt.xray': { en: 'X-Ray', 'zh-CN': 'X光片', 'zh-Hant': 'X光片' },
        'media.alt.photo': { en: 'Photo', 'zh-CN': '照片', 'zh-Hant': '照片' },
        'media.slide.prevAria': { en: 'Previous image', 'zh-CN': '上一张', 'zh-Hant': '上一張' },
        'media.slide.nextAria': { en: 'Next image', 'zh-CN': '下一张', 'zh-Hant': '下一張' },
        'media.slide.counterFmt': { en: '{CURRENT} / {TOTAL}', 'zh-CN': '{CURRENT} / {TOTAL}', 'zh-Hant': '{CURRENT} / {TOTAL}' },
        'media.lb.zoomIn': { en: 'Zoom In', 'zh-CN': '放大', 'zh-Hant': '放大' },
        'media.lb.zoomOut': { en: 'Zoom Out', 'zh-CN': '缩小', 'zh-Hant': '縮小' },
        'media.lb.loupe': {
            en: '3× magnifier — follows the cursor. Right-click to cancel and resume drag.',
            'zh-CN': '3× 放大镜 — 跟随光标。右键取消并恢复拖动。',
            'zh-Hant': '3× 放大鏡 — 跟隨游標。右鍵取消並恢復拖動。'
        },
        'media.lb.resetBtn': { en: '↺ Reset', 'zh-CN': '↺ 重置', 'zh-Hant': '↺ 重設' },
        'media.lb.resetTitle': { en: 'Reset', 'zh-CN': '重置', 'zh-Hant': '重設' },
        'media.lb.print': { en: 'Print', 'zh-CN': '打印', 'zh-Hant': '列印' },
        'media.lb.download': { en: 'Download', 'zh-CN': '下载', 'zh-Hant': '下載' },
        'media.lb.maximize': { en: 'Maximize preview', 'zh-CN': '最大化预览', 'zh-Hant': '最大化預覽' },
        'media.lb.restore': { en: 'Restore window size', 'zh-CN': '还原窗口大小', 'zh-Hant': '還原視窗大小' },
        'media.lb.hideInfo': { en: 'Hide info panel', 'zh-CN': '隐藏信息面板', 'zh-Hant': '隱藏資訊面板' },
        'media.lb.showInfo': { en: 'Show info panel', 'zh-CN': '显示信息面板', 'zh-Hant': '顯示資訊面板' },
        'media.lb.rotateCW': { en: 'Rotate CW', 'zh-CN': '顺时针旋转', 'zh-Hant': '順時針旋轉' },
        'media.lb.flipH': { en: 'Flip H', 'zh-CN': '水平翻转', 'zh-Hant': '水平翻轉' },
        'media.lb.flipV': { en: 'Flip V', 'zh-CN': '垂直翻转', 'zh-Hant': '垂直翻轉' },
        'media.lb.invert': { en: 'Invert', 'zh-CN': '反相', 'zh-Hant': '反相' },
        'media.lb.brightness': { en: 'Brightness', 'zh-CN': '亮度', 'zh-Hant': '亮度' },
        'media.lb.contrast': { en: 'Contrast', 'zh-CN': '对比度', 'zh-Hant': '對比度' },
        'media.lb.pan': { en: 'Pan / Drag', 'zh-CN': '平移 / 拖动', 'zh-Hant': '平移 / 拖動' },
        'media.lb.freehand': { en: 'Freehand', 'zh-CN': '自由绘制', 'zh-Hant': '自由繪製' },
        'media.lb.line': { en: 'Line', 'zh-CN': '直线', 'zh-Hant': '直線' },
        'media.lb.arrow': { en: 'Arrow', 'zh-CN': '箭头', 'zh-Hant': '箭頭' },
        'media.lb.rectangle': { en: 'Rectangle', 'zh-CN': '矩形', 'zh-Hant': '矩形' },
        'media.lb.ellipse': { en: 'Ellipse / Circle', 'zh-CN': '椭圆 / 圆', 'zh-Hant': '橢圓 / 圓' },
        'media.lb.polygon': { en: 'Polygon — click to add points, double-click to close', 'zh-CN': '多边形 — 点击添加顶点，双击闭合', 'zh-Hant': '多邊形 — 點擊添加頂點，雙擊閉合' },
        'media.lb.strokeColour': { en: 'Stroke colour', 'zh-CN': '描边颜色', 'zh-Hant': '描邊顏色' },
        'media.lb.strokeWidth': { en: 'Stroke width', 'zh-CN': '描边宽度', 'zh-Hant': '描邊寬度' },
        'media.lb.thin': { en: 'Thin', 'zh-CN': '细', 'zh-Hant': '細' },
        'media.lb.medium': { en: 'Medium', 'zh-CN': '中', 'zh-Hant': '中' },
        'media.lb.thick': { en: 'Thick', 'zh-CN': '粗', 'zh-Hant': '粗' },
        'media.lb.bold': { en: 'Bold', 'zh-CN': '加粗', 'zh-Hant': '加粗' },
        'media.lb.cropBtn': { en: '✂️ Crop', 'zh-CN': '✂️ 裁剪', 'zh-Hant': '✂️ 裁剪' },
        'media.lb.undo': { en: '↩ Undo', 'zh-CN': '↩ 撤销', 'zh-Hant': '↩ 復原' },
        'media.lb.clear': { en: '🗑 Clear', 'zh-CN': '🗑 清除', 'zh-Hant': '🗑 清除' },
        'media.xrayAi.group': { en: 'Assist', 'zh-CN': '辅助', 'zh-Hant': '輔助' },
        'media.xrayAi.startServerBtn': { en: '▶ Server', 'zh-CN': '▶ 服务', 'zh-Hant': '▶ 服務' },
        'media.xrayAi.startServerTitle': {
            en: 'Start the local X-ray AI server (start-xray-ai.bat)',
            'zh-CN': '启动本机 X 光 AI 服务（start-xray-ai.bat）',
            'zh-Hant': '啟動本機 X 光 AI 服務（start-xray-ai.bat）'
        },
        'media.xrayAi.prepare.btn': { en: 'Prepare AI', 'zh-CN': '准备 AI', 'zh-Hant': '準備 AI' },
        'media.xrayAi.prepare.title': {
            en: 'Install, register, and start local AI for panoramics, bitewings, and cephalometrics',
            'zh-CN': '安装、注册并启动本机 AI（全景、咬翼片、头影测量）',
            'zh-Hant': '安裝、註冊並啟動本機 AI（全景、咬翼片、頭影測量）'
        },
        'media.xrayAi.prepare.head': { en: 'AI checklist', 'zh-CN': 'AI 检查清单', 'zh-Hant': 'AI 檢查清單' },
        'media.xrayAi.prepare.working': { en: 'working…', 'zh-CN': '进行中…', 'zh-Hant': '進行中…' },
        'media.xrayAi.prepare.launched': {
            en: 'A console should open on this PC. Leave it open. The first run can take a long time.',
            'zh-CN': '本机应弹出控制台。请保持开着。第一次可能要很久。',
            'zh-Hant': '本機應彈出主控台。請保持開著。第一次可能要很久。'
        },
        'media.xrayAi.prepare.install': { en: 'Installer', 'zh-CN': '安装程序', 'zh-Hant': '安裝程式' },
        'media.xrayAi.prepare.protocol': { en: 'Protocol registration', 'zh-CN': '协议注册', 'zh-Hant': '協定註冊' },
        'media.xrayAi.prepare.service': { en: 'AI service', 'zh-CN': 'AI 服务', 'zh-Hant': 'AI 服務' },
        'media.xrayAi.prepare.pano': { en: 'Panoramic teeth', 'zh-CN': '全景牙位', 'zh-Hant': '全景牙位' },
        'media.xrayAi.prepare.findings': { en: 'Panoramic findings', 'zh-CN': '全景所见', 'zh-Hant': '全景所見' },
        'media.xrayAi.prepare.bitewing': { en: 'Bitewing / PA', 'zh-CN': '咬翼片 / 根尖片', 'zh-Hant': '咬翼片 / 根尖片' },
        'media.xrayAi.prepare.ceph': { en: 'Ceph landmarks', 'zh-CN': '头影标志点', 'zh-Hant': '頭影標誌點' },
        'media.xrayAi.prepare.cvm': { en: 'Ceph CVM', 'zh-CN': '头影颈椎成熟度', 'zh-Hant': '頭影頸椎成熟度' },
        'media.xrayAi.prepare.ready': { en: 'ready', 'zh-CN': '就绪', 'zh-Hant': '就緒' },
        'media.xrayAi.prepare.already': { en: 'already running', 'zh-CN': '已在运行', 'zh-Hant': '已在運行' },
        'media.xrayAi.prepare.started': { en: 'started', 'zh-CN': '已启动', 'zh-Hant': '已啟動' },
        'media.xrayAi.prepare.down': { en: 'not answering', 'zh-CN': '无响应', 'zh-Hant': '無回應' },
        'media.xrayAi.prepare.miss': { en: 'missing', 'zh-CN': '缺失', 'zh-Hant': '缺失' },
        'media.xrayAi.prepare.failed': { en: 'failed', 'zh-CN': '失败', 'zh-Hant': '失敗' },
        'media.xrayAi.prepare.classical': {
            en: 'classical screening (trained weights not installed)',
            'zh-CN': '经典筛查（未安装训练权重）',
            'zh-Hant': '經典篩查（未安裝訓練權重）'
        },
        'media.xrayAi.prepare.cvmCrop': {
            en: 'classifier ready; neck detector optional',
            'zh-CN': '分类器就绪；颈椎检测器可选',
            'zh-Hant': '分類器就緒；頸椎檢測器可選'
        },
        'media.xrayAi.prepare.cephMean': {
            en: '1502 mean (UNet weights unavailable)',
            'zh-CN': '1502 均值（UNet 权重未能安装）',
            'zh-Hant': '1502 均值（UNet 權重未能安裝）'
        },
        'media.xrayAi.prepare.cvmManual': {
            en: 'manual staging (CVM classifier unavailable)',
            'zh-CN': '手动分期（CVM 分类器未能安装）',
            'zh-Hant': '手動分期（CVM 分類器未能安裝）'
        },
        'media.xrayAi.prepare.noConsole': {
            en: 'If no console opened, double-click register-xray-ai-protocol.bat once, then press Prepare AI again.',
            'zh-CN': '若没有弹出控制台，请先双击一次 register-xray-ai-protocol.bat，再按准备 AI。',
            'zh-Hant': '若沒有彈出主控台，請先雙擊一次 register-xray-ai-protocol.bat，再按準備 AI。'
        },
        'media.xrayAi.prepare.timeout': {
            en: 'Timed out. The installer may still be running in the console.',
            'zh-CN': '超时。安装程序可能仍在控制台里运行。',
            'zh-Hant': '逾時。安裝程式可能仍在主控台裡運行。'
        },
        'media.xrayAi.prepare.done': {
            en: 'Checklist finished. Use Analyze on a panoramic or bitewing. In Banana Ceph use Auto landmarks and Auto CVM.',
            'zh-CN': '检查完成。全景或咬翼片请按分析。头影测量请用自动标志点和自动 CVM。',
            'zh-Hant': '檢查完成。全景或咬翼片請按分析。頭影測量請用自動標誌點和自動 CVM。'
        },
        'media.xrayAi.prepare.jobFail': {
            en: 'Could not save the checklist. The launcher was still opened.',
            'zh-CN': '无法保存检查清单。启动器仍已打开。',
            'zh-Hant': '無法保存檢查清單。啟動器仍已打開。'
        },
        'media.xrayAi.serverAlreadyUp': {
            en: 'AI server already running.',
            'zh-CN': 'AI 服务已在运行。',
            'zh-Hant': 'AI 服務已在運行。'
        },
        'media.xrayAi.serverStarting': {
            en: 'Starting AI server… leave the console window open.',
            'zh-CN': '正在启动 AI 服务…请保持黑色控制台窗口开着。',
            'zh-Hant': '正在啟動 AI 服務…請保持黑色主控台視窗開著。'
        },
        'media.xrayAi.serverReady': {
            en: 'AI server ready — press Analyze.',
            'zh-CN': 'AI 服务已就绪 — 可按分析。',
            'zh-Hant': 'AI 服務已就緒 — 可按分析。'
        },
        'media.xrayAi.serverStartTimeout': {
            en: 'AI server did not respond in time. If no console opened, run register-xray-ai-protocol.bat once, or double-click start-xray-ai.bat.',
            'zh-CN': 'AI 服务未在时限内响应。若没有弹出控制台，请先运行一次 register-xray-ai-protocol.bat，或直接双击 start-xray-ai.bat。',
            'zh-Hant': 'AI 服務未在時限內回應。若沒有彈出主控台，請先執行一次 register-xray-ai-protocol.bat，或直接雙擊 start-xray-ai.bat。'
        },
        'media.xrayAi.runBtn': { en: '🦷 Analyze', 'zh-CN': '🦷 分析', 'zh-Hant': '🦷 分析' },
        'media.xrayAi.runTitle': {
            en: 'Run CS X-ray Assist (experimental hints — verify clinically)',
            'zh-CN': '运行 CS X 光辅助（实验性提示 — 需临床确认）',
            'zh-Hant': '執行 CS X 光輔助（實驗性提示 — 需臨床確認）'
        },
        'media.xrayAi.clearBtn': { en: 'Clear AI', 'zh-CN': '清除 AI', 'zh-Hant': '清除 AI' },
        'media.xrayAi.clearTitle': { en: 'Clear AI overlays', 'zh-CN': '清除 AI 标记', 'zh-Hant': '清除 AI 標記' },
        'media.xrayAi.panelTitle': { en: 'X-ray Assist', 'zh-CN': 'X 光辅助', 'zh-Hant': 'X 光輔助' },
        'media.xrayAi.panelHint': {
            en: 'Pearl-style colour overlays for review only. Drag the confidence slider to widen or narrow the results. Toggle categories below. Shift+click a finding to hide it.',
            'zh-CN': 'Pearl 风格彩色叠加，仅供审阅。拖动置信度滑块可放宽或收紧结果。可在下方切换类别。Shift+点击可隐藏单项。',
            'zh-Hant': 'Pearl 風格彩色疊加，僅供審閱。拖動置信度滑桿可放寬或收緊結果。可在下方切換類別。Shift+點擊可隱藏單項。'
        },
        'media.xrayAi.confidenceLabel': { en: 'Confidence', 'zh-CN': '置信度', 'zh-Hant': '置信度' },
        'media.xrayAi.confidenceCount': {
            en: 'Showing {N} of {T} — lower the threshold to see more, raise it for higher-certainty findings only.',
            'zh-CN': '显示 {N} / {T} 处 — 降低阈值可看到更多，提高阈值只保留较确定的发现。',
            'zh-Hant': '顯示 {N} / {T} 處 — 降低閾值可看到更多，提高閾值只保留較確定的發現。'
        },
        'media.xrayAi.allBelowThreshold': {
            en: '{N} finding(s) are below the {PCT}% confidence threshold. Lower the slider to review them.',
            'zh-CN': '有 {N} 处发现低于 {PCT}% 置信度阈值。降低滑块即可查看。',
            'zh-Hant': '有 {N} 處發現低於 {PCT}% 置信度閾值。降低滑桿即可查看。'
        },
        'media.xrayAi.fallbackScope': {
            en: 'Offline mode: the analysis service is not running, so this was measured in the browser without any AI model. It marks restorations and bone levels only — it does not look for caries, calculus or periapical lesions. Absence of those markings means nothing here.',
            'zh-CN': '离线模式：分析服务未运行，本次结果由浏览器计算，未使用任何 AI 模型。仅标示修复体与骨水平，不检测蛀牙、牙石或根尖病变。此处没有相关标记并不代表没有病变。',
            'zh-Hant': '離線模式：分析服務未運行，本次結果由瀏覽器計算，未使用任何 AI 模型。僅標示修復體與骨水平，不檢測蛀牙、牙石或根尖病變。此處沒有相關標記並不代表沒有病變。'
        },
        'media.xrayAi.qualityWarning': {
            en: 'Image quality flag: {REASONS}. Caries, calculus, periapical and bone-loss detection were skipped for this run since low-quality input can produce misleadingly "confident" results — restorations and the reference anatomy overlay are unaffected. Consider retaking the film if possible.',
            'zh-CN': '图像质量提示：{REASONS}。由于低质量影像可能产生看似"可信"却不可靠的结果，本次已跳过蛀牙、牙石、根尖病变及骨吸收检测；修复体标示与解剖参考图层不受影响。如可行，建议重新拍片。',
            'zh-Hant': '影像品質提示：{REASONS}。由於低品質影像可能產生看似「可信」卻不可靠的結果，本次已跳過蛀牙、牙石、根尖病變及骨吸收檢測；修復體標示與解剖參考圖層不受影響。如可行，建議重新拍片。'
        },
        'media.xrayAi.connOffline': {
            en: 'Cannot reach the local AI service at http://127.0.0.1:8877 (connection refused or missing files). Double-click start-xray-ai.bat, leave that window open until it says Starting on 8877, then press Analyze again. Until then only browser-level hints are available.',
            'zh-CN': '无法连接本机 AI 服务 http://127.0.0.1:8877（连接失败或模型文件缺失）。请双击 start-xray-ai.bat，等窗口显示 Starting on 8877 后再按分析。在此之前只有浏览器级提示。',
            'zh-Hant': '無法連線本機 AI 服務 http://127.0.0.1:8877（連線失敗或模型檔缺失）。請雙擊 start-xray-ai.bat，等視窗顯示 Starting on 8877 後再按分析。在此之前只有瀏覽器級提示。'
        },
        'media.xrayAi.connLnaMaybe': {
            en: 'Browser blocked access to the local AI service (Local Network Access). When prompted, Allow this site to connect to devices on your local network, keep start-xray-ai.bat running on this PC, then re-run Assist. Until then only the browser fallback is available.',
            'zh-CN': '浏览器拦截了对本机 AI 服务的访问（本地网络权限）。请在提示中允许本站连接本地网络设备，并保持本机 start-xray-ai.bat 运行，然后重新分析。在此之前仅可使用浏览器后备结果。',
            'zh-Hant': '瀏覽器攔截了對本機 AI 服務的存取（本機網路權限）。請在提示中允許本站連線本機網路裝置，並保持本機 start-xray-ai.bat 執行，然後重新分析。在此之前僅可使用瀏覽器後備結果。'
        },
        'media.xrayAi.connLnaDenied': {
            en: 'Local network access was denied for this site, so the AI model on this PC cannot be reached. Open the padlock / site settings for this page, allow Local network / loopback access, then reload and re-run Assist.',
            'zh-CN': '本站的本地网络权限已被拒绝，无法连接本机 AI 模型。请打开此页的站点设置，允许本地网络／回环访问，然后刷新并重新分析。',
            'zh-Hant': '本站的本機網路權限已被拒絕，無法連線本機 AI 模型。請開啟此頁的網站設定，允許本機網路／回環存取，然後重新整理並再分析。'
        },
        'media.xrayAi.qualityReason.low_contrast': { en: 'low contrast / flat exposure', 'zh-CN': '对比度过低／曝光过平', 'zh-Hant': '對比度過低／曝光過平' },
        'media.xrayAi.qualityReason.blurry': { en: 'image appears blurry', 'zh-CN': '影像模糊', 'zh-Hant': '影像模糊' },
        'media.xrayAi.qualityReason.no_teeth_detected': { en: 'no plausible tooth content found', 'zh-CN': '未检测到可信的牙齿结构', 'zh-Hant': '未偵測到可信的牙齒結構' },
        'media.xrayAi.screeningBadge': { en: 'screening', 'zh-CN': '筛查', 'zh-Hant': '篩查' },
        'media.xrayAi.screeningTip': {
            en: 'Screening aid, not a diagnosis. Confidence is capped — verify on the radiograph.',
            'zh-CN': '筛查辅助，非诊断。置信度设有上限 —— 请在片上核实。',
            'zh-Hant': '篩查輔助，非診斷。置信度設有上限 —— 請在片上核實。'
        },
        'media.xrayAi.nearRestoration': { en: 'near filling', 'zh-CN': '邻近修复体', 'zh-Hant': '鄰近修復體' },
        'media.xrayAi.edjCrossing': { en: 'E–D crossing', 'zh-CN': '釉牙本质界穿越', 'zh-Hant': '釉牙本質界穿越' },
        'media.xrayAi.edjCrossingTip': {
            en: 'Lesion involves both enamel and dentin (crosses the EDJ).',
            'zh-CN': '病变同时累及釉质与牙本质（穿越釉牙本质界）。',
            'zh-Hant': '病變同時累及釉質與牙本質（穿越釉牙本質界）。'
        },
        'media.xrayAi.edjLine': { en: 'EDJ lucency', 'zh-CN': '釉牙本质界透射', 'zh-Hant': '釉牙本質界透射' },
        'media.xrayAi.edjLineTip': {
            en: 'Radiolucency change spotted along the enamel–dentin junction (EDJ) line.',
            'zh-CN': '沿釉牙本质界（EDJ）发现透射度变化。',
            'zh-Hant': '沿釉牙本質界（EDJ）發現透射度變化。'
        },
        'media.xrayAi.opacityDisc': { en: 'opacity drop', 'zh-CN': '密度落差', 'zh-Hant': '密度落差' },
        'media.xrayAi.opacityDiscTip': {
            en: 'Darker than neighbouring segmented enamel/dentin on the same tooth.',
            'zh-CN': '较同一颗牙邻近的釉质/牙本质更暗。',
            'zh-Hant': '較同一顆牙鄰近的釉質/牙本質更暗。'
        },
        'media.xrayAi.nearRestorationTip': {
            en: 'Sits against a restoration margin — could be recurrent caries or a peri-restoration artifact. Check carefully.',
            'zh-CN': '紧贴修复体边缘 —— 可能是继发龋，也可能是修复体周围伪影。请仔细检查。',
            'zh-Hant': '緊貼修復體邊緣 —— 可能是繼發齲，也可能是修復體周圍偽影。請仔細檢查。'
        },
        'media.xrayAi.surface.interproximal': { en: 'interproximal', 'zh-CN': '邻面', 'zh-Hant': '鄰面' },
        'media.xrayAi.surface.occlusal': { en: 'occlusal', 'zh-CN': '咬合面', 'zh-Hant': '咬合面' },
        'media.xrayAi.surface.cervical': { en: 'cervical', 'zh-CN': '牙颈部', 'zh-Hant': '牙頸部' },
        'media.xrayAi.surface.root': { en: 'root', 'zh-CN': '牙根', 'zh-Hant': '牙根' },
        'media.xrayAi.surface.smooth': { en: 'smooth surface', 'zh-CN': '平滑面', 'zh-Hant': '平滑面' },
        'media.xrayAi.cariesSourceTrained': { en: 'caries: trained model', 'zh-CN': '蛀牙：训练模型', 'zh-Hant': '蛀牙：訓練模型' },
        'media.xrayAi.cariesSourceClassical': { en: 'caries: classical fallback', 'zh-CN': '蛀牙：传统后备', 'zh-Hant': '蛀牙：傳統後備' },
        'media.xrayAi.cariesSourceUnion': { en: 'caries: model + classical (high recall)', 'zh-CN': '蛀牙：模型+传统（高召回）', 'zh-Hant': '蛀牙：模型+傳統（高召回）' },
        'media.xrayAi.modality.panoramic': { en: 'panoramic', 'zh-CN': '全景片', 'zh-Hant': '全景片' },
        'media.xrayAi.modality.bitewing': { en: 'bitewing', 'zh-CN': '咬翼片', 'zh-Hant': '咬翼片' },
        'media.xrayAi.modality.periapical': { en: 'periapical', 'zh-CN': '根尖片', 'zh-Hant': '根尖片' },
        'media.xrayAi.modality.pabw': { en: 'PA/bitewing', 'zh-CN': '根尖/咬翼片', 'zh-Hant': '根尖/咬翼片' },
        'media.xrayAi.fbConfirmTip': {
            en: 'Confirm this is caries — teaches the model (stored as training data).',
            'zh-CN': '确认这是蛀牙 —— 用于训练模型（将作为训练数据保存）。',
            'zh-Hant': '確認這是蛀牙 —— 用於訓練模型（將作為訓練資料儲存）。'
        },
        'media.xrayAi.fbRejectTip': {
            en: 'Not caries — teaches the model to stop flagging this (stored as training data).',
            'zh-CN': '不是蛀牙 —— 教模型不再标记此处（将作为训练数据保存）。',
            'zh-Hant': '不是蛀牙 —— 教模型不再標記此處（將作為訓練資料儲存）。'
        },
        'media.xrayAi.fbSending': { en: 'Recording feedback…', 'zh-CN': '正在记录反馈…', 'zh-Hant': '正在記錄回饋…' },
        'media.xrayAi.fbThanks': { en: 'Feedback recorded for future training.', 'zh-CN': '反馈已记录，供日后训练。', 'zh-Hant': '回饋已記錄，供日後訓練。' },
        'media.xrayAi.fbRecordedConfirm': { en: '✓ confirmed', 'zh-CN': '✓ 已确认', 'zh-Hant': '✓ 已確認' },
        'media.xrayAi.fbRecordedReject': { en: '✗ dismissed', 'zh-CN': '✗ 已否定', 'zh-Hant': '✗ 已否定' },
        'media.xrayAi.fbDisabled': { en: 'Feedback capture is turned off on the service.', 'zh-CN': '服务端已关闭反馈采集。', 'zh-Hant': '服務端已關閉回饋採集。' },
        'media.xrayAi.fbFailed': { en: 'Could not record feedback ({MSG}).', 'zh-CN': '无法记录反馈（{MSG}）。', 'zh-Hant': '無法記錄回饋（{MSG}）。' },
        'media.xrayAi.train.open': { en: 'Training', 'zh-CN': '训练', 'zh-Hant': '訓練' },
        'media.xrayAi.train.openTip': {
            en: 'Review confirmed/dismissed findings and run a continual training pass.',
            'zh-CN': '查看已确认／已否定的结果，并运行一次持续训练。',
            'zh-Hant': '查看已確認／已否定的結果，並執行一次持續訓練。'
        },
        'media.xrayAi.train.title': { en: 'Caries model — training review', 'zh-CN': '蛀牙模型 —— 训练回顾', 'zh-Hant': '蛀牙模型 —— 訓練回顧' },
        'media.xrayAi.train.hint': {
            en: 'Verdicts recorded from the findings list accumulate here as training data. A continual pass fine-tunes the model on them and only promotes the result if it does not regress on the reference set. The panoramic and PA/bitewing models train independently — pick a tab below.',
            'zh-CN': '在结果列表中记录的判定会在此累积为训练数据。持续训练会用这些数据微调模型，只有在参考集上不退步时才会采用新模型。全景片模型与根尖/咬翼片模型各自独立训练 —— 请在下方选择分页。',
            'zh-Hant': '在結果列表中記錄的判定會在此累積為訓練資料。持續訓練會用這些資料微調模型，只有在參考集上不退步時才會採用新模型。全景片模型與根尖/咬翼片模型各自獨立訓練 —— 請在下方選擇分頁。'
        },
        'media.xrayAi.train.tabPano': { en: 'Panoramic model', 'zh-CN': '全景片模型', 'zh-Hant': '全景片模型' },
        'media.xrayAi.train.tabPabw': { en: 'PA / Bitewing model', 'zh-CN': '根尖/咬翼片模型', 'zh-Hant': '根尖/咬翼片模型' },
        'media.xrayAi.train.loading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'media.xrayAi.train.loadFailed': {
            en: 'Could not reach the AI service ({MSG}).',
            'zh-CN': '无法连接 AI 服务（{MSG}）。',
            'zh-Hant': '無法連接 AI 服務（{MSG}）。'
        },
        'media.xrayAi.train.stats': {
            en: 'Dataset: {CONFIRM} confirmed · {REJECT} dismissed · {IMAGES} image(s)',
            'zh-CN': '数据集：已确认 {CONFIRM} · 已否定 {REJECT} · 图像 {IMAGES} 张',
            'zh-Hant': '資料集：已確認 {CONFIRM} · 已否定 {REJECT} · 圖像 {IMAGES} 張'
        },
        'media.xrayAi.train.recent': { en: 'Recent verdicts', 'zh-CN': '最近判定', 'zh-Hant': '最近判定' },
        'media.xrayAi.train.noVerdicts': {
            en: 'No verdicts yet. Confirm or dismiss caries hints in the findings list to build the dataset.',
            'zh-CN': '尚无判定。请在结果列表中确认或否定蛀牙提示，以累积数据集。',
            'zh-Hant': '尚無判定。請在結果列表中確認或否定蛀牙提示，以累積資料集。'
        },
        'media.xrayAi.train.run': { en: 'Run continual training', 'zh-CN': '运行持续训练', 'zh-Hant': '執行持續訓練' },
        'media.xrayAi.train.starting': { en: 'Starting…', 'zh-CN': '正在启动…', 'zh-Hant': '正在啟動…' },
        'media.xrayAi.train.running': { en: 'Training in progress… this can take a long time.', 'zh-CN': '训练进行中…… 可能需时较长。', 'zh-Hant': '訓練進行中…… 可能需時較長。' },
        'media.xrayAi.train.promoted': {
            en: 'New model promoted — it is already loaded for the next analysis.',
            'zh-CN': '新模型已采用 —— 下一次分析即会使用。',
            'zh-Hant': '新模型已採用 —— 下一次分析即會使用。'
        },
        'media.xrayAi.train.rejected': {
            en: 'Candidate regressed on the reference set — the current model was kept.',
            'zh-CN': '候选模型在参考集上退步 —— 已保留当前模型。',
            'zh-Hant': '候選模型在參考集上退步 —— 已保留目前模型。'
        },
        'media.xrayAi.train.failed': { en: 'Training failed — see the log below.', 'zh-CN': '训练失败 —— 见下方日志。', 'zh-Hant': '訓練失敗 —— 見下方日誌。' },
        'media.xrayAi.train.startFailed': { en: 'Could not start training ({MSG}).', 'zh-CN': '无法启动训练（{MSG}）。', 'zh-Hant': '無法啟動訓練（{MSG}）。' },
        'media.xrayAi.train.disabled': {
            en: 'Training is disabled on the service (ENABLE_CARIES_TRAINING).',
            'zh-CN': '服务端已关闭训练（ENABLE_CARIES_TRAINING）。',
            'zh-Hant': '服務端已關閉訓練（ENABLE_CARIES_TRAINING）。'
        },
        'media.xrayAi.toggleOverlays': { en: 'Toggle all overlays', 'zh-CN': '切换全部叠加', 'zh-Hant': '切換全部疊加' },
        'media.xrayAi.panoToggleCaries': { en: 'Caries', 'zh-CN': '龋坏', 'zh-Hant': '齲壞' },
        'media.xrayAi.panoToggleBone': { en: 'Alveolar bone loss', 'zh-CN': '牙槽骨丧失', 'zh-Hant': '牙槽骨喪失' },
        'media.xrayAi.panoEmptyCaries': {
            en: 'No caries grids in this view. Switch to alveolar bone loss to see the periodontal lines.',
            'zh-CN': '此视图没有龋坏小格。切换到牙槽骨丧失可看牙周线。',
            'zh-Hant': '此檢視沒有齲壞小格。切換到牙槽骨喪失可看牙周線。'
        },
        'media.xrayAi.panoEmptyBone': {
            en: 'No alveolar bone loss in this view. Switch to caries to see the grids.',
            'zh-CN': '此视图没有牙槽骨丧失。切换到龋坏可看小格。',
            'zh-Hant': '此檢視沒有牙槽骨喪失。切換到齲壞可看小格。'
        },
        'media.xrayAi.summaryTitle': { en: 'Summary', 'zh-CN': '汇总', 'zh-Hant': '匯總' },
        'media.xrayAi.summaryTotal': { en: '{N} total', 'zh-CN': '共 {N} 处', 'zh-Hant': '共 {N} 處' },
        'media.xrayAi.boneTitle': { en: 'CEJ–crest perio assessment', 'zh-CN': 'CEJ–牙槽嵴牙周评估', 'zh-Hant': 'CEJ–牙槽嵴牙周評估' },
        'media.xrayAi.boneHint': {
            en: 'Approximate vertical drop (mm) — indicative only, not CEJ–crest.',
            'zh-CN': '近似垂直落差（毫米）— 仅供参考，非 CEJ–牙槽嵴标准测量。',
            'zh-Hant': '近似垂直落差（毫米）— 僅供參考，非 CEJ–牙槽嵴標準測量。'
        },
        'media.xrayAi.boneHintPearl': {
            en: 'Every detected tooth (incisor to molar, both sides) is listed. Use the confidence slider to hide weaker sites: physiologic first, then mild, moderate, severe. CEJ-to-crest millimetres are a heuristic — confirm on the film.',
            'zh-CN': '从切牙到磨牙，每颗牙近远中都会列出。用置信度滑块筛选：先去掉生理距离，再去掉轻、中、重度。CEJ 至牙槽嵴毫米数为启发式估算，请对照片子确认。',
            'zh-Hant': '從門齒到臼齒，每顆牙近遠心都會列出。用信心滑桿篩選：先去掉生理距離，再去掉輕、中、重度。CEJ 至牙槽嵴毫米數為啟發式估算，請對照片子確認。'
        },
        'media.xrayAi.boneGap': { en: 'Contact {N}', 'zh-CN': '邻面 {N}', 'zh-Hant': '鄰面 {N}' },
        'media.xrayAi.bonePhysiologic': { en: 'within gate', 'zh-CN': '未超阈值', 'zh-Hant': '未超門檻' },
        'media.xrayAi.toothClass.incisor': { en: 'incisor', 'zh-CN': '切牙', 'zh-Hant': '門齒' },
        'media.xrayAi.toothClass.canine': { en: 'canine', 'zh-CN': '尖牙', 'zh-Hant': '犬齒' },
        'media.xrayAi.toothClass.premolar': { en: 'premolar', 'zh-CN': '前磨牙', 'zh-Hant': '小臼齒' },
        'media.xrayAi.toothClass.molar': { en: 'molar', 'zh-CN': '磨牙', 'zh-Hant': '大臼齒' },
        'media.xrayAi.surface.mesial': { en: 'mesial', 'zh-CN': '近中', 'zh-Hant': '近心' },
        'media.xrayAi.surface.distal': { en: 'distal', 'zh-CN': '远中', 'zh-Hant': '遠心' },
        'media.xrayAi.surface.left': { en: 'left', 'zh-CN': '左侧', 'zh-Hant': '左側' },
        'media.xrayAi.surface.right': { en: 'right', 'zh-CN': '右侧', 'zh-Hant': '右側' },
        'media.xrayAi.anatomyTitle': { en: 'Tooth layers', 'zh-CN': '牙体分层', 'zh-Hant': '牙體分層' },
        'media.xrayAi.showLayers': { en: 'Show anatomy layers', 'zh-CN': '显示解剖分层', 'zh-Hant': '顯示解剖分層' },
        'media.xrayAi.showBoneLines': { en: 'Show CEJ–crest lines', 'zh-CN': '显示 CEJ–牙槽嵴线', 'zh-Hant': '顯示 CEJ–牙槽嵴線' },
        'media.xrayAi.layer.enamel': { en: 'Enamel', 'zh-CN': '牙釉质', 'zh-Hant': '牙釉質' },
        'media.xrayAi.layer.dentin': { en: 'Dentin', 'zh-CN': '牙本质', 'zh-Hant': '牙本質' },
        'media.xrayAi.layer.pulp': { en: 'Pulp', 'zh-CN': '牙髓', 'zh-Hant': '牙髓' },
        'media.xrayAi.layer.restoration': { en: 'Restoration', 'zh-CN': '修复体', 'zh-Hant': '修復體' },
        'media.xrayAi.tag.caries': { en: 'AI Caries', 'zh-CN': 'AI 龋坏', 'zh-Hant': 'AI 齲壞' },
        'media.xrayAi.tag.calculus': { en: 'AI Calculus', 'zh-CN': 'AI 牙石', 'zh-Hant': 'AI 牙石' },
        'media.xrayAi.tag.enamelDentin': {
            en: 'Enamel: {E}%, Dentin: {D}%',
            'zh-CN': '釉质: {E}%, 本质: {D}%',
            'zh-Hant': '釉質: {E}%, 本質: {D}%'
        },
        'media.xrayAi.disclaimerTitle': { en: 'X-ray Assist — important', 'zh-CN': 'X 光辅助 — 重要说明', 'zh-Hant': 'X 光輔助 — 重要說明' },
        'media.xrayAi.disclaimerBody': {
            en: 'This tool shows experimental computer-generated hints only. It can miss disease or show false positives. You must examine the radiograph yourself and apply your clinical judgment. Do not rely on this tool alone for diagnosis or treatment decisions.\n\nResults are filtered by an adjustable confidence threshold — lowering it reveals weaker, less reliable hints.\n\nCaries hints come from a screening workflow tuned for bitewings: a lesion detector followed by a reasoning layer that checks tooth anatomy and contrast and rejects common look-alikes (restorations, cervical burnout, the pulp chamber). Confidence is deliberately capped — this is a screening aid, not a validated diagnosis, and it has not been checked against your own cases. If no trained model is installed it uses a weaker classical detector, shown at lower confidence. Never read an absence of caries markings as an absence of caries.\n\nBone-loss values are geometric estimates from tooth position, not calibrated measurements, and have not been checked against clinician assessment. Tooth numbering is unreliable and must be verified.',
            'zh-CN': '本工具仅显示实验性计算机提示，可能漏诊或误报。您必须亲自阅片并运用临床判断。请勿单独依据本工具作出诊断或治疗决定。\n\n结果按可调置信度阈值筛选 — 降低阈值会显示较弱、可靠性较低的提示。\n\n蛀牙提示来自针对咬翼片调校的筛查流程：先由病灶检测器找出可疑处，再由推理层核对牙齿解剖与对比度，并排除常见的相似影像（修复体、颈部烧灼伪影、髓腔）。置信度刻意设有上限 —— 这是筛查辅助，并非经过验证的诊断，也未针对贵诊所的病例核对。若未安装训练模型，则改用较弱的传统检测器并以较低置信度显示。切勿将没有蛀牙标记视为没有蛀牙。\n\n骨吸收数值是根据牙齿位置作出的几何估算，并非校准测量值，亦未与医生评估核对。牙位编号不可靠，必须自行核实。',
            'zh-Hant': '本工具僅顯示實驗性電腦提示，可能漏診或誤報。您必須親自閱片並運用臨床判斷。請勿單獨依據本工具作出診斷或治療決定。\n\n結果按可調置信度閾值篩選 — 降低閾值會顯示較弱、可靠性較低的提示。\n\n蛀牙提示來自針對咬翼片調校的篩查流程：先由病灶偵測器找出可疑處，再由推理層核對牙齒解剖與對比度，並排除常見的相似影像（修復體、頸部燒灼偽影、髓腔）。置信度刻意設有上限 —— 這是篩查輔助，並非經過驗證的診斷，亦未針對貴診所的病例核對。若未安裝訓練模型，則改用較弱的傳統偵測器並以較低置信度顯示。切勿將沒有蛀牙標記視為沒有蛀牙。\n\n骨吸收數值是根據牙齒位置作出的幾何估算，並非校準測量值，亦未與醫生評估核對。牙位編號不可靠，必須自行核實。'
        },
        'media.xrayAi.disclaimerDontShow': {
            en: 'Do not show again this session (stored on this device)',
            'zh-CN': '不再显示（保存在本设备）',
            'zh-Hant': '不再顯示（保存在本裝置）'
        },
        'media.xrayAi.understand': { en: 'I understand', 'zh-CN': '我理解', 'zh-Hant': '我理解' },
        'media.xrayAi.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'media.xrayAi.running': { en: 'Analyzing…', 'zh-CN': '分析中…', 'zh-Hant': '分析中…' },
        'media.xrayAi.runningSlow': {
            en: 'Analyzing… (first run may take up to 60s on CPU)',
            'zh-CN': '分析中…（CPU 首次分析最多约 60 秒）',
            'zh-Hant': '分析中…（CPU 首次分析最多約 60 秒）'
        },
        'media.xrayAi.protocolWorking': {
            en: 'Sending this X-ray to the AI service on this PC…',
            'zh-CN': '正在把这张 X 光交给本机 AI 服务…',
            'zh-Hant': '正在把這張 X 光交給本機 AI 服務…'
        },
        'media.xrayAi.protocolStarted': {
            en: 'Asked this PC to start the AI service. Press Analyze when you are ready.',
            'zh-CN': '已要求本机启动 AI 服务。准备好后按分析。',
            'zh-Hant': '已要求本機啟動 AI 服務。準備好後按分析。'
        },
        'media.xrayAi.protocolTimeout': {
            en: 'This PC did not finish the analysis. Run register-xray-ai-protocol.bat once, keep start-xray-ai.bat running, and allow the csxrayai link when Windows asks.',
            'zh-CN': '本机没有完成分析。请先运行一次 register-xray-ai-protocol.bat，保持 start-xray-ai.bat 运行，并在 Windows 询问时允许 csxrayai 链接。',
            'zh-Hant': '本機沒有完成分析。請先執行一次 register-xray-ai-protocol.bat，保持 start-xray-ai.bat 執行，並在 Windows 詢問時允許 csxrayai 連結。'
        },
        'media.xrayAi.protocolFailed': {
            en: 'Local AI protocol failed ({MSG}). Run register-xray-ai-protocol.bat once on this PC, and run xray_ai_jobs.sql in Supabase if you have not.',
            'zh-CN': '本机 AI 协议失败（{MSG}）。请在这台电脑运行一次 register-xray-ai-protocol.bat；若尚未执行，请在 Supabase 运行 xray_ai_jobs.sql。',
            'zh-Hant': '本機 AI 協議失敗（{MSG}）。請在這台電腦執行一次 register-xray-ai-protocol.bat；若尚未執行，請在 Supabase 執行 xray_ai_jobs.sql。'
        },
        'media.xrayAi.fallbackClient': {
            en: 'Server unavailable — using browser analysis…',
            'zh-CN': '服务器不可用 — 改用浏览器分析…',
            'zh-Hant': '伺服器不可用 — 改用瀏覽器分析…'
        },
        'media.xrayAi.errorGeneric': {
            en: 'Analysis failed. Keep start-xray-ai.bat running (http://127.0.0.1:8877/health) and open the clinic app at http://127.0.0.1:5500/index.html or :8123.',
            'zh-CN': '分析失败。请保持 start-xray-ai.bat 运行（http://127.0.0.1:8877/health），并用 http://127.0.0.1:5500/index.html 或 :8123 打开诊所应用。',
            'zh-Hant': '分析失敗。請保持 start-xray-ai.bat 執行（http://127.0.0.1:8877/health），並用 http://127.0.0.1:5500/index.html 或 :8123 打開診所應用。'
        },
        'media.xrayAi.imageNotReady': {
            en: 'X-ray still loading — wait until the image appears, then try again.',
            'zh-CN': 'X 光仍在加载 — 请等图像显示后再试。',
            'zh-Hant': 'X 光仍在載入 — 請等圖像顯示後再試。'
        },
        'media.xrayAi.imageMissing': {
            en: 'The radiograph file is missing or returned 404. Re-open the X-ray from the patient chart, then press Analyze again.',
            'zh-CN': 'X 光文件缺失或返回 404。请从患者病历重新打开该片后再按分析。',
            'zh-Hant': 'X 光檔缺失或回傳 404。請從患者病歷重新打開該片後再按分析。'
        },
        'media.xrayAi.errorApply': {
            en: 'Could not display results: {MSG}',
            'zh-CN': '无法显示结果：{MSG}',
            'zh-Hant': '無法顯示結果：{MSG}'
        },
        'media.xrayAi.apiUnreachable': {
            en: 'Cannot reach http://127.0.0.1:8877 — starting or waiting for start-xray-ai.bat. If Analyze still falls back to browser mode, the service is not running or model files are missing.',
            'zh-CN': '无法连接 http://127.0.0.1:8877 — 正在等待 start-xray-ai.bat。若分析仍落回浏览器模式，表示服务未运行或模型文件缺失。',
            'zh-Hant': '無法連線 http://127.0.0.1:8877 — 正在等待 start-xray-ai.bat。若分析仍落回瀏覽器模式，表示服務未執行或模型檔缺失。'
        },
        'media.xrayAi.done': { en: '{N} finding(s) — use legend to filter', 'zh-CN': '{N} 处发现 — 可用图例筛选', 'zh-Hant': '{N} 處發現 — 可用圖例篩選' },
        'media.xrayAi.noFindings': { en: 'No candidate regions above threshold.', 'zh-CN': '未发现超过阈值的候选区域。', 'zh-Hant': '未發現超過閾值的候選區域。' },
        'media.xrayAi.noFindingsShort': { en: 'No hints found.', 'zh-CN': '未发现提示。', 'zh-Hant': '未發現提示。' },
        'media.xrayAi.runMeta': { en: '{N} hints · {SRC} · {VER}', 'zh-CN': '{N} 处 · {SRC} · {VER}', 'zh-Hant': '{N} 處 · {SRC} · {VER}' },
        'media.xrayAi.sourceApi': { en: 'server', 'zh-CN': '服务器', 'zh-Hant': '伺服器' },
        'media.xrayAi.sourceClient': { en: 'browser', 'zh-CN': '浏览器', 'zh-Hant': '瀏覽器' },
        'media.xrayAi.imagesOnly': { en: 'Assist works on X-ray images only, not video.', 'zh-CN': '辅助仅适用于 X 光图像，不支持视频。', 'zh-Hant': '輔助僅適用於 X 光圖像，不支援視訊。' },
        'media.xrayAi.noImage': { en: 'No image loaded.', 'zh-CN': '未加载图像。', 'zh-Hant': '未載入圖像。' },
        'media.xrayAi.corsError': {
            en: 'Browser analysis blocked (CORS). Start the optional API or use same-origin images.',
            'zh-CN': '浏览器分析被阻止（CORS）。请启动可选 API 或使用同源图像。',
            'zh-Hant': '瀏覽器分析被阻止（CORS）。請啟動可選 API 或使用同源圖像。'
        },
        'media.xrayAi.finding.cariesIncipient': { en: 'Caries — incipient', 'zh-CN': '龋坏 — 初期', 'zh-Hant': '齲壞 — 初期' },
        'media.xrayAi.finding.cariesProgressed': { en: 'Caries — progressed', 'zh-CN': '龋坏 — 进展', 'zh-Hant': '齲壞 — 進展' },
        'media.xrayAi.finding.calculus': { en: 'Calculus', 'zh-CN': '牙石', 'zh-Hant': '牙石' },
        'media.xrayAi.finding.periapical': { en: 'Periapical radiolucency', 'zh-CN': '根尖透射区', 'zh-Hant': '根尖透射區' },
        'media.xrayAi.finding.margin': { en: 'Defective margin', 'zh-CN': '边缘缺陷', 'zh-Hant': '邊緣缺陷' },
        'media.xrayAi.finding.restoration': { en: 'Restoration (dense)', 'zh-CN': '修复体（高密度）', 'zh-Hant': '修復體（高密度）' },
        'media.xrayAi.finding.boneOk': { en: 'CEJ–crest — within gate', 'zh-CN': 'CEJ–牙槽嵴 — 未超阈值', 'zh-Hant': 'CEJ–牙槽嵴 — 未超門檻' },
        'media.xrayAi.finding.boneMild': { en: 'Bone loss — mild', 'zh-CN': '骨吸收 — 轻度', 'zh-Hant': '骨吸收 — 輕度' },
        'media.xrayAi.finding.boneMod': { en: 'Bone loss — moderate', 'zh-CN': '骨吸收 — 中度', 'zh-Hant': '骨吸收 — 中度' },
        'media.xrayAi.finding.boneSev': { en: 'Bone loss — severe', 'zh-CN': '骨吸收 — 重度', 'zh-Hant': '骨吸收 — 重度' },
        'media.xrayAi.finding.caries': { en: 'Decay hint', 'zh-CN': '龋坏提示', 'zh-Hant': '齲壞提示' },
        'media.xrayAi.finding.radiolucency': { en: 'Radiolucency hint', 'zh-CN': '透射区提示', 'zh-Hant': '透射區提示' },
        'media.xrayAi.finding.dense': { en: 'Dense spot hint', 'zh-CN': '高密度提示', 'zh-Hant': '高密度提示' },
        'media.xrayAi.finding.unknown': { en: 'Region hint', 'zh-CN': '区域提示', 'zh-Hant': '區域提示' },
        'media.lb.fromStart': { en: 'From Start', 'zh-CN': '从头', 'zh-Hant': '從頭' },
        'media.lb.back10': { en: 'Back 10 s', 'zh-CN': '后退 10 秒', 'zh-Hant': '後退 10 秒' },
        'media.lb.playPause': { en: 'Play / Pause', 'zh-CN': '播放 / 暂停', 'zh-Hant': '播放 / 暫停' },
        'media.lb.forward10': { en: 'Forward 10 s', 'zh-CN': '前进 10 秒', 'zh-Hant': '前進 10 秒' },
        'media.lb.toEnd': { en: 'To End', 'zh-CN': '到结尾', 'zh-Hant': '到結尾' },
        'media.lb.stop': { en: 'Stop', 'zh-CN': '停止', 'zh-Hant': '停止' },
        'media.lb.applyCrop': { en: '✂️ Apply Crop', 'zh-CN': '✂️ 应用裁剪', 'zh-Hant': '✂️ 套用裁剪' },
        'media.lb.type': { en: 'Type', 'zh-CN': '类型', 'zh-Hant': '類型' },
        'media.lb.date': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'media.lb.notes': { en: 'Notes', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'media.lb.notesPh': { en: 'Clinical notes, findings…', 'zh-CN': '临床备注、发现…', 'zh-Hant': '臨床備註、發現…' },
        'media.lb.textOnImageXray': { en: 'Text box on image', 'zh-CN': '图像文字框', 'zh-Hant': '圖像文字框' },
        'media.lb.textOnImagePhoto': { en: 'Text on image', 'zh-CN': '图像文字', 'zh-Hant': '圖像文字' },
        'media.lb.textLabelPh': { en: 'Type label, then tap the image…', 'zh-CN': '输入标签后点击图像…', 'zh-Hant': '輸入標籤後點擊圖像…' },
        'media.lb.sizePx': { en: 'Size (px)', 'zh-CN': '字号 (px)', 'zh-Hant': '字號 (px)' },
        'media.lb.addTextBox': { en: 'Aa Add text box', 'zh-CN': 'Aa 添加文字框', 'zh-Hant': 'Aa 新增文字框' },
        'media.lb.clickPlaceXray': {
            en: 'Click the image once to place text. Colour follows the toolbar picker.',
            'zh-CN': '在图像上点击一次放置文字。颜色跟随工具栏选色器。',
            'zh-Hant': '在圖像上點擊一次放置文字。顏色跟隨工具列選色器。'
        },
        'media.lb.clickPlacePhoto': {
            en: 'Click once on the photo to place text. Uses toolbar colour picker.',
            'zh-CN': '在照片上点击一次放置文字。使用工具栏选色器。',
            'zh-Hant': '在相片上點擊一次放置文字。使用工具列選色器。'
        },
        'media.lb.save': { en: '💾 Save', 'zh-CN': '💾 保存', 'zh-Hant': '💾 儲存' },
        'media.lb.saving': { en: '💾 Saving…', 'zh-CN': '💾 保存中…', 'zh-Hant': '💾 儲存中…' },
        'media.lb.delete': { en: '🗑 Delete', 'zh-CN': '🗑 删除', 'zh-Hant': '🗑 刪除' },
        'media.lb.category': { en: 'Category', 'zh-CN': '分类', 'zh-Hant': '分類' },
        'media.lb.doctor': { en: 'Doctor', 'zh-CN': '医生', 'zh-Hant': '醫生' },
        'media.lb.clinic': { en: 'Clinic', 'zh-CN': '诊所', 'zh-Hant': '診所' },
        'media.lb.caption': { en: 'Caption', 'zh-CN': '说明', 'zh-Hant': '說明' },
        'media.lb.drPh': { en: 'Doctor name', 'zh-CN': '医生姓名', 'zh-Hant': '醫生姓名' },
        'media.lb.clinicPh': { en: 'Clinic / Branch', 'zh-CN': '诊所 / 分店', 'zh-Hant': '診所 / 分店' },
        'media.lb.captionPh': { en: 'Caption / notes…', 'zh-CN': '说明 / 备注…', 'zh-Hant': '說明 / 備註…' },
        'media.lb.openPdf': { en: 'Open PDF in new tab', 'zh-CN': '在新标签页打开 PDF', 'zh-Hant': '在新分頁開啟 PDF' },
        'media.diy.title': { en: '⚙️ Custom X-Ray System Links', 'zh-CN': '⚙️ 自定义 X 光系统链接', 'zh-Hant': '⚙️ 自訂 X 光系統連結' },
        'media.diy.introHtml': {
            en: 'Define your own links to open external X-ray software. Use placeholders like <code>{patient_no}</code>, <code>{patient_name}</code> in the URL.',
            'zh-CN': '定义打开外部 X 光软件的链接。URL 中可使用占位符如 <code>{patient_no}</code>、<code>{patient_name}</code>。',
            'zh-Hant': '定義開啟外部 X 光軟件的連結。URL 中可使用占位符如 <code>{patient_no}</code>、<code>{patient_name}</code>。'
        },
        'media.diy.addTitle': { en: '➕ Add New Link', 'zh-CN': '➕ 添加新链接', 'zh-Hant': '➕ 新增連結' },
        'media.diy.systemName': { en: 'System Name *', 'zh-CN': '系统名称 *', 'zh-Hant': '系統名稱 *' },
        'media.diy.systemNamePh': { en: 'e.g. My PACS System', 'zh-CN': '例如 My PACS System', 'zh-Hant': '例如 My PACS System' },
        'media.diy.url': { en: 'URL / Protocol *', 'zh-CN': 'URL / 协议 *', 'zh-Hant': 'URL / 協定 *' },
        'media.diy.urlPh': { en: 'e.g. https://pacs.example.com/patient/{patient_no}', 'zh-CN': '例如 https://pacs.example.com/patient/{patient_no}', 'zh-Hant': '例如 https://pacs.example.com/patient/{patient_no}' },
        'media.diy.icon': { en: 'Icon (emoji)', 'zh-CN': '图标 (emoji)', 'zh-Hant': '圖示 (emoji)' },
        'media.diy.iconPh': { en: '🏥', 'zh-CN': '🏥', 'zh-Hant': '🏥' },
        'media.diy.saveLink': { en: '💾 Save Link', 'zh-CN': '💾 保存链接', 'zh-Hant': '💾 儲存連結' },
        'media.diy.phGuide': { en: 'Available placeholders:', 'zh-CN': '可用占位符：', 'zh-Hant': '可用占位符：' },
        'media.diy.noLinks': { en: 'No custom links yet.', 'zh-CN': '尚无自定义链接。', 'zh-Hant': '尚無自訂連結。' },
        'media.diy.openBtn': { en: 'Open', 'zh-CN': '打开', 'zh-Hant': '開啟' },
        'login.errMissingCreds': { en: 'Please enter User ID and Password.', 'zh-CN': '请输入用户 ID 和密码。', 'zh-Hant': '請輸入使用者 ID 和密碼。' },
        'login.loggingIn': { en: 'Logging in…', 'zh-CN': '正在登录…', 'zh-Hant': '正在登入…' },
        'login.errInvalid': {
            en: 'Invalid login. Check User ID, password, and doctor identity.',
            'zh-CN': '登录无效。请检查用户 ID、密码和医生身份。',
            'zh-Hant': '登入無效。請檢查使用者 ID、密碼和醫生身份。'
        },
        'login.errSelectDoctor': { en: 'Please select your doctor identity.', 'zh-CN': '请选择您的医生身份。', 'zh-Hant': '請選擇您的醫生身份。' },
        'login.errDoctorNotSetup': {
            en: 'This doctor is not set up for login. Add a login in Configuration → Users.',
            'zh-CN': '该医生未配置登录。请在设置 → 用户中添加。',
            'zh-Hant': '該醫生未設定登入。請在設定 → 使用者中添加。'
        },
        'login.errDoctorMismatch': {
            en: 'This login is not linked to the selected doctor.',
            'zh-CN': '此登录与所选医生不匹配。',
            'zh-Hant': '此登入與所選醫生不匹配。'
        },
        'login.errDoctorUnlinked': {
            en: 'This doctor login is not linked to a doctor profile. Set it in Configuration → Users.',
            'zh-CN': '此医生登录未关联医生档案。请在设置 → 用户中设置。',
            'zh-Hant': '此醫生登入未關聯醫生檔案。請在設定 → 使用者中設定。'
        },
        'login.errGeneric': { en: 'Login error.', 'zh-CN': '登录错误。', 'zh-Hant': '登入錯誤。' },
        'login.totpStep.title': { en: '2-Step Verification', 'zh-CN': '两步验证', 'zh-Hant': '兩步驗證' },
        'login.adminStep.title': {
            en: 'Admin verification',
            'zh-CN': '管理员验证',
            'zh-Hant': '管理員驗證'
        },
        'login.adminStep.smsTitle': {
            en: 'Step 1: SMS verification',
            'zh-CN': '第 1 步：短信验证',
            'zh-Hant': '第 1 步：短訊驗證'
        },
        'login.adminStep.totpTitle': {
            en: 'Step 2: Authenticator app',
            'zh-CN': '第 2 步：验证器应用',
            'zh-Hant': '第 2 步：驗證器應用程式'
        },
        'login.adminStep.stepBadge': {
            en: 'Step {N} of 2',
            'zh-CN': '第 {N} 步，共 2 步',
            'zh-Hant': '第 {N} 步，共 2 步'
        },
        'login.adminStep.smsSent': {
            en: 'A verification code was sent by SMS to {PHONE}.',
            'zh-CN': '验证码已通过短信发送至 {PHONE}。',
            'zh-Hant': '驗證碼已透過短訊發送至 {PHONE}。'
        },
        'login.adminStep.totpSub': {
            en: 'SMS verified. Now enter the 6-digit code from Google Authenticator / Authy.',
            'zh-CN': '短信已验证。请输入 Google Authenticator / Authy 中的 6 位验证码。',
            'zh-Hant': '短訊已驗證。請輸入 Google Authenticator / Authy 中的 6 位驗證碼。'
        },
        'login.adminStep.smsVerifyBtn': {
            en: 'Verify SMS code',
            'zh-CN': '验证短信验证码',
            'zh-Hant': '驗證短訊驗證碼'
        },
        'login.adminStep.resendSms': {
            en: 'Resend SMS code',
            'zh-CN': '重新发送短信验证码',
            'zh-Hant': '重新發送短訊驗證碼'
        },
        'login.totpStep.sub': {
            en: 'Enter the 6-digit code from your authenticator app (Google Authenticator / Authy).',
            'zh-CN': '请输入验证器应用中的 6 位验证码（Google Authenticator / Authy）。',
            'zh-Hant': '請輸入驗證器應用程式中的 6 位驗證碼（Google Authenticator / Authy）。'
        },
        'login.totpStep.codePh': { en: '000000', 'zh-CN': '000000', 'zh-Hant': '000000' },
        'login.totpStep.verifyBtn': { en: 'Verify', 'zh-CN': '验证', 'zh-Hant': '驗證' },
        'login.totpStep.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'login.totpStep.errInvalid': {
            en: 'Incorrect code. Please try again.',
            'zh-CN': '验证码错误，请重试。',
            'zh-Hant': '驗證碼錯誤，請重試。'
        },
        'login.totpStep.errNoSecret': {
            en: 'No 2FA is configured for this account. Set it up in Configuration → Users.',
            'zh-CN': '此账号未设置两步验证，请在设置 → 用户中配置。',
            'zh-Hant': '此帳號未設定兩步驗證，請在設定 → 使用者中配置。'
        },
        'cfg.totp.setupTitle': { en: 'Set up 2-Step Verification', 'zh-CN': '设置两步验证', 'zh-Hant': '設定兩步驗證' },
        'cfg.totp.scanInstruction': {
            en: 'Scan this QR code with Google Authenticator, Authy, or Microsoft Authenticator.',
            'zh-CN': '使用 Google Authenticator、Authy 或 Microsoft Authenticator 扫描此二维码。',
            'zh-Hant': '使用 Google Authenticator、Authy 或 Microsoft Authenticator 掃描此 QR 碼。'
        },
        'cfg.totp.manualKey': { en: 'Or enter this key manually:', 'zh-CN': '或手动输入此密钥：', 'zh-Hant': '或手動輸入此金鑰：' },
        'cfg.totp.confirmInstruction': {
            en: 'Enter the 6-digit code shown in the app to confirm setup:',
            'zh-CN': '输入应用中显示的 6 位验证码以确认设置：',
            'zh-Hant': '輸入應用程式中顯示的 6 位驗證碼以確認設定：'
        },
        'cfg.totp.confirmBtn': { en: 'Confirm & Save', 'zh-CN': '确认并保存', 'zh-Hant': '確認並儲存' },
        'cfg.totp.removeBtn': { en: 'Remove 2FA', 'zh-CN': '移除两步验证', 'zh-Hant': '移除兩步驗證' },
        'cfg.totp.badge2faActive': { en: '2FA Active', 'zh-CN': '已启用2FA', 'zh-Hant': '已啟用2FA' },
        'cfg.totp.badgeNo2fa': { en: 'No 2FA', 'zh-CN': '未设置2FA', 'zh-Hant': '未設定2FA' },
        'alert.cfgAdminOnly': { en: 'Configuration is admin-only.', 'zh-CN': '设置仅限管理员。', 'zh-Hant': '設定僅限管理員。' },
        'ai.alert.settingsSaved': { en: 'Settings saved locally for this workstation.', 'zh-CN': '设置已保存在本工作站。', 'zh-Hant': '設定已儲存在本工作站。' },
        'ai.alert.storageFail': { en: 'Cannot save browser storage.', 'zh-CN': '无法保存浏览器存储。', 'zh-Hant': '無法儲存瀏覽器儲存。' },
        'ai.alert.birthFiltered': { en: 'Filtered to birthdays inside ~60 days and selected everyone in the list.', 'zh-CN': '已筛选约 60 天内生日并全选列表。', 'zh-Hant': '已篩選約 60 天內生日並全選清單。' },
        'ai.alert.needRosterBirth': { en: 'Use filters → Apply roster filter, tick patients, OR fill guest drafts below.', 'zh-CN': '使用筛选 → 应用名册筛选、勾选患者，或填写下方访客草稿。', 'zh-Hant': '使用篩選 → 套用名冊篩選、勾選病人，或填寫下方訪客草稿。' },
        'ai.alert.needRosterRecall': { en: 'Use filters → Apply roster filter, tick patients, OR guest recall below.', 'zh-CN': '使用筛选 → 应用名册筛选、勾选患者，或填写下方访客复诊。', 'zh-Hant': '使用篩選 → 套用名冊篩選、勾選病人，或填寫下方訪客覆診。' },
        'ai.alert.nothingCopy': { en: 'Nothing to copy yet.', 'zh-CN': '暂无可复制内容。', 'zh-Hant': '暫無可複製內容。' },
        'ai.alert.copied': { en: 'Copied to clipboard.', 'zh-CN': '已复制到剪贴板。', 'zh-Hant': '已複製到剪貼簿。' },
        'ai.alert.choosePatient': { en: 'Choose patient in Send draft dropdown (after Generate).', 'zh-CN': '在发送草稿下拉框中选择患者（生成后）。', 'zh-Hant': '在發送草稿下拉框中選擇病人（產生後）。' },
        'ai.alert.draftMissing': { en: 'Draft body missing.', 'zh-CN': '草稿正文缺失。', 'zh-Hant': '草稿正文缺失。' },
        'ai.alert.unknownChannel': { en: 'Unknown channel.', 'zh-CN': '未知渠道。', 'zh-Hant': '未知渠道。' },
        'ai.alert.noMobile': { en: 'No usable mobile — widen filters or paste manually.', 'zh-CN': '无可用手机 — 放宽筛选或手动粘贴。', 'zh-Hant': '無可用手機 — 放寬篩選或手動貼上。' },
        'ai.alert.emailMissing': { en: 'Email missing — copy text instead.', 'zh-CN': '缺少电邮 — 请改复制文字。', 'zh-Hant': '缺少電郵 — 請改複製文字。' },
        'ai.banner.dataMissing': { en: 'App data layer missing — reload the page.', 'zh-CN': '应用数据层缺失 — 请重新加载页面。', 'zh-Hant': '應用資料層缺失 — 請重新載入頁面。' },
        'ai.banner.rosterUnavailable': { en: 'Roster unavailable — explore guest drafts below.', 'zh-CN': '名册不可用 — 请使用下方访客草稿。', 'zh-Hant': '名冊不可用 — 請使用下方訪客草稿。' },
        'ai.banner.noPatients': { en: 'No patients recorded for this clinic yet.', 'zh-CN': '此诊所尚无患者记录。', 'zh-Hant': '此診所尚無病人紀錄。' },
        'ai.banner.guestPreview': {
            en: 'Guest preview — sign in to unlock filtered lists or use collapsed guest drafts.',
            'zh-CN': '访客预览 — 登录以解锁筛选列表或使用折叠的访客草稿。',
            'zh-Hant': '訪客預覽 — 登入以解鎖篩選清單或使用摺疊的訪客草稿。'
        },
        'ai.template.choose': { en: '— Choose starter template —', 'zh-CN': '— 选择起始模板 —', 'zh-Hant': '— 選擇起始範本 —' },
        'memo.alert.keepOne': { en: 'Keep at least one memo card.', 'zh-CN': '至少保留一张备忘卡片。', 'zh-Hant': '至少保留一張備忘卡片。' },
        'memo.alert.confirmDelete': { en: 'Delete this memo card?', 'zh-CN': '删除此备忘卡片？', 'zh-Hant': '刪除此備忘卡片？' },
        'memo.alert.aiLoading': { en: 'AI helpers are still loading.', 'zh-CN': 'AI 辅助模块仍在加载。', 'zh-Hant': 'AI 輔助模組仍在載入。' },
        'memo.status.aiFail': { en: 'Could not run AI.', 'zh-CN': '无法运行 AI。', 'zh-Hant': '無法執行 AI。' },
        'bill.loadDoctorsFailed': { en: '(Load doctors failed)', 'zh-CN': '（加载医师失败）', 'zh-Hant': '（載入醫師失敗）' },
        'chart.subtab.dental': { en: '🦷 Dental Charting', 'zh-CN': '🦷 牙科图表', 'zh-Hant': '🦷 牙科圖表' },
        'chart.subtab.perio': { en: '📊 Periodontal Charting', 'zh-CN': '📊 牙周图表', 'zh-Hant': '📊 牙周圖表' },
        'chart.date': { en: 'Date', 'zh-CN': '日期', 'zh-Hant': '日期' },
        'chart.load': { en: 'Load', 'zh-CN': '加载', 'zh-Hant': '載入' },
        'chart.save': { en: '💾 Save', 'zh-CN': '💾 保存', 'zh-Hant': '💾 儲存' },
        'chart.history.btn': { en: '📜 History', 'zh-CN': '📜 历史记录', 'zh-Hant': '📜 歷史記錄' },
        'chart.history.btnTitle': {
            en: 'View, load or delete previously saved charts for this patient',
            'zh-CN': '查看、载入或删除此患者之前保存的图表',
            'zh-Hant': '檢視、載入或刪除此病人之前儲存的圖表'
        },
        'chart.history.title': { en: 'Chart History', 'zh-CN': '图表历史记录', 'zh-Hant': '圖表歷史記錄' },
        'chart.history.desc': {
            en: 'All saved chart snapshots for this patient — load an earlier date or remove a duplicate.',
            'zh-CN': '此患者所有已保存的图表快照 — 可载入较早日期或删除重复记录。',
            'zh-Hant': '此病人所有已儲存的圖表快照 — 可載入較早日期或刪除重複記錄。'
        },
        'chart.history.loading': { en: 'Loading…', 'zh-CN': '加载中…', 'zh-Hant': '載入中…' },
        'chart.history.loadError': { en: 'Could not load history: {MSG}', 'zh-CN': '无法加载历史记录：{MSG}', 'zh-Hant': '無法載入歷史記錄：{MSG}' },
        'chart.history.empty': { en: 'No saved charts yet for this patient.', 'zh-CN': '此患者尚无已保存的图表。', 'zh-Hant': '此病人尚無已儲存的圖表。' },
        'chart.history.current': { en: '(currently loaded)', 'zh-CN': '（当前载入）', 'zh-Hant': '（目前載入）' },
        'chart.history.byDoctor': { en: 'By Dr. {NAME}', 'zh-CN': '医生：{NAME}', 'zh-Hant': '醫生：{NAME}' },
        'chart.history.noDoctor': { en: 'Doctor not recorded', 'zh-CN': '未记录医生', 'zh-Hant': '未記錄醫生' },
        'chart.history.load': { en: 'Load', 'zh-CN': '载入', 'zh-Hant': '載入' },
        'chart.history.rowClickHint': {
            en: 'Click to load this chart',
            'zh-CN': '点击载入此图表',
            'zh-Hant': '點擊載入此圖表'
        },
        'chart.history.deleteTitle': { en: 'Delete this saved chart', 'zh-CN': '删除此已保存的图表', 'zh-Hant': '刪除此已儲存的圖表' },
        'chart.history.confirmDelete': {
            en: 'Delete the saved chart for {DATE}? This cannot be undone.',
            'zh-CN': '删除 {DATE} 的已保存图表？此操作无法撤销。',
            'zh-Hant': '刪除 {DATE} 的已儲存圖表？此操作無法復原。'
        },
        'chart.history.deleteError': { en: 'Could not delete: {MSG}', 'zh-CN': '无法删除：{MSG}', 'zh-Hant': '無法刪除：{MSG}' },
        'chart.history.deleted': { en: '🗑 Chart for {DATE} deleted', 'zh-CN': '🗑 {DATE} 的图表已删除', 'zh-Hant': '🗑 {DATE} 的圖表已刪除' },
        'chart.upperArch': { en: '▲ Upper Arch', 'zh-CN': '▲ 上颌', 'zh-Hant': '▲ 上顎' },
        'chart.lowerArch': { en: '▼ Lower Arch', 'zh-CN': '▼ 下颌', 'zh-Hant': '▼ 下顎' },
        'chart.primarySubtitleHtml': {
            en: '👶 <strong style="color:#455;">Primary dentition</strong> · polygon chart · letters <strong style="color:#1d4ed8;">A–E</strong> per quadrant (A = midline)',
            'zh-CN': '👶 <strong style="color:#455;">乳牙列</strong> · 多边形图 · 每象限字母 <strong style="color:#1d4ed8;">A–E</strong>（A = 中线）',
            'zh-Hant': '👶 <strong style="color:#455;">乳牙列</strong> · 多邊形圖 · 每象限字母 <strong style="color:#1d4ed8;">A–E</strong>（A = 中線）'
        },
        'chart.primaryUpper': { en: '▲ UR 55→51 · UL 61→65 (FDI deciduous)', 'zh-CN': '▲ 右上 55→51 · 左上 61→65（FDI 乳牙）', 'zh-Hant': '▲ 右上 55→51 · 左上 61→65（FDI 乳牙）' },
        'chart.primaryLower': { en: '▼ LR 85→81 · LL 71→75', 'zh-CN': '▼ 右下 85→81 · 左下 71→75', 'zh-Hant': '▼ 右下 85→81 · 左下 71→75' },
        'chart.midline': { en: '— Midline —', 'zh-CN': '— 中线 —', 'zh-Hant': '— 中線 —' },
        'chart.primaryMidline': { en: '— Primary midline —', 'zh-CN': '— 乳牙中线 —', 'zh-Hant': '— 乳牙中線 —' },
        'chart.dentalNotes': { en: '📝 Clinical Notes', 'zh-CN': '📝 临床备注', 'zh-Hant': '📝 臨床備註' },
        'chart.dentalNotesPh': { en: 'Enter clinical notes for this date…', 'zh-CN': '输入此日期的临床备注…', 'zh-Hant': '輸入此日期的臨床備註…' },
        'chart.perioNotes': { en: '📝 Periodontal Notes', 'zh-CN': '📝 牙周备注', 'zh-Hant': '📝 牙周備註' },
        'chart.perioNotesPh': { en: 'Enter periodontal notes, diagnosis, treatment plan…', 'zh-CN': '输入牙周备注、诊断、治疗计划…', 'zh-Hant': '輸入牙周備註、診斷、治療計劃…' },
        'chart.upperMaxillary': { en: '▲ Upper Arch (Maxillary)', 'zh-CN': '▲ 上颌（上颚）', 'zh-Hant': '▲ 上顎（上顎骨）' },
        'chart.lowerMandibular': { en: '▼ Lower Arch (Mandibular)', 'zh-CN': '▼ 下颌（下颚）', 'zh-Hant': '▼ 下顎（下顎骨）' },
        'chart.measurement': { en: 'Measurement', 'zh-CN': '测量项', 'zh-Hant': '測量項' },
        'chart.perio.legendHtml': {
            en: '<strong style="margin-right:4px;">Legend:</strong><span>PD = Probing Depth (mm)</span><span>|</span><span>GM = Gingival Margin (mm)</span><span>|</span><span>BOP = Bleeding on Probing</span><span>|</span><span>MOB = Mobility</span><span>|</span><span style="color:#e74c3c;">Red cell = BOP positive</span><span>|</span><span style="color:#e67e22;">Orange = deep pocket ≥4mm</span><span>|</span><span style="color:#27ae60;">Green = shallow ≤2mm</span><span>|</span><span style="background:#e8f0ff;padding:1px 4px;border-radius:3px;">B = Buccal / L = Lingual/Palatal</span>',
            'zh-CN': '<strong style="margin-right:4px;">图例：</strong><span>PD = 探诊深度 (mm)</span><span>|</span><span>GM = 龈缘 (mm)</span><span>|</span><span>BOP = 探诊出血</span><span>|</span><span>MOB = 松动度</span><span>|</span><span style="color:#e74c3c;">红格 = BOP 阳性</span><span>|</span><span style="color:#e67e22;">橙色 = 深袋 ≥4mm</span><span>|</span><span style="color:#27ae60;">绿色 = 浅袋 ≤2mm</span><span>|</span><span style="background:#e8f0ff;padding:1px 4px;border-radius:3px;">B = 颊侧 / L = 舌侧·腭侧</span>',
            'zh-Hant': '<strong style="margin-right:4px;">圖例：</strong><span>PD = 探診深度 (mm)</span><span>|</span><span>GM = 齦緣 (mm)</span><span>|</span><span>BOP = 探診出血</span><span>|</span><span>MOB = 鬆動度</span><span>|</span><span style="color:#e74c3c;">紅格 = BOP 陽性</span><span>|</span><span style="color:#e67e22;">橙色 = 深袋 ≥4mm</span><span>|</span><span style="color:#27ae60;">綠色 = 淺袋 ≤2mm</span><span>|</span><span style="background:#e8f0ff;padding:1px 4px;border-radius:3px;">B = 頰側 / L = 舌側·腭側</span>'
        },
        'chart.perio.summaryHtml': {
            en: '<strong style="color:var(--primary);align-self:center;">📊 Summary</strong><span>BOP sites: <strong id="summBOP">0</strong></span><span>Deep pockets (≥4mm): <strong id="summDeep">0</strong></span><span>Avg. Probing Depth: <strong id="summAvgPD">—</strong> mm</span><span>Max PD: <strong id="summMaxPD">—</strong> mm</span><span>Avg. Attachment Level: <strong id="summAvgCAL">—</strong> mm</span><span>BOP: <strong id="summBopPct">0</strong>%</span><span>PI: <strong id="summPiPct">0</strong>%</span>',
            'zh-CN': '<strong style="color:var(--primary);align-self:center;">📊 摘要</strong><span>BOP 位点：<strong id="summBOP">0</strong></span><span>深袋 (≥4mm)：<strong id="summDeep">0</strong></span><span>平均探诊深度：<strong id="summAvgPD">—</strong> mm</span><span>最大 PD：<strong id="summMaxPD">—</strong> mm</span><span>平均附着水平：<strong id="summAvgCAL">—</strong> mm</span><span>BOP：<strong id="summBopPct">0</strong>%</span><span>PI：<strong id="summPiPct">0</strong>%</span>',
            'zh-Hant': '<strong style="color:var(--primary);align-self:center;">📊 摘要</strong><span>BOP 位點：<strong id="summBOP">0</strong></span><span>深袋 (≥4mm)：<strong id="summDeep">0</strong></span><span>平均探診深度：<strong id="summAvgPD">—</strong> mm</span><span>最大 PD：<strong id="summMaxPD">—</strong> mm</span><span>平均附著水平：<strong id="summAvgCAL">—</strong> mm</span><span>BOP：<strong id="summBopPct">0</strong>%</span><span>PI：<strong id="summPiPct">0</strong>%</span>'
        },
        'chart.perio.mobility': { en: 'Mobility', 'zh-CN': '松动度', 'zh-Hant': '鬆動度' },
        'chart.perio.furcation': { en: 'Furcation', 'zh-CN': '根分叉', 'zh-Hant': '根分叉' },
        'chart.perio.note': { en: 'Note', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'chart.confirm.yes': { en: 'Yes, Delete', 'zh-CN': '是，删除', 'zh-Hant': '是，刪除' },
        'chart.confirm.no': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'chart.perio.bopB': { en: 'BOP', 'zh-CN': 'BOP', 'zh-Hant': 'BOP' },
        'chart.perio.pdBuccal': { en: 'PD (mm)', 'zh-CN': 'PD (mm)', 'zh-Hant': 'PD (mm)' },
        'chart.perio.gmBuccal': { en: 'GM (mm)', 'zh-CN': 'GM (mm)', 'zh-Hant': 'GM (mm)' },
        'chart.perio.calBuccal': { en: 'CAL', 'zh-CN': 'CAL', 'zh-Hant': 'CAL' },
        'chart.perio.calLingual': { en: 'CAL', 'zh-CN': 'CAL', 'zh-Hant': 'CAL' },
        'chart.perio.gmLingual': { en: 'GM (mm)', 'zh-CN': 'GM (mm)', 'zh-Hant': 'GM (mm)' },
        'chart.perio.pdLingual': { en: 'PD (mm)', 'zh-CN': 'PD (mm)', 'zh-Hant': 'PD (mm)' },
        'chart.perio.bopL': { en: 'BOP', 'zh-CN': 'BOP', 'zh-Hant': 'BOP' },
        'chart.perio.viewTable': { en: '📋 Enter Data', 'zh-CN': '📋 数据输入', 'zh-Hant': '📋 數據輸入' },
        'chart.perio.viewDiagram': { en: '📈 Chart View', 'zh-CN': '📈 图表视图', 'zh-Hant': '📈 圖表視圖' },
        'chart.perio.printBtn': { en: '🖨️ Print Chart', 'zh-CN': '🖨️ 打印图表', 'zh-Hant': '🖨️ 列印圖表' },
        'chart.perio.diagramBuccal': { en: 'Buccal', 'zh-CN': '颊侧', 'zh-Hant': '頰側' },
        'chart.perio.diagramLingual': { en: 'Lingual', 'zh-CN': '舌侧', 'zh-Hant': '舌側' },
        'chart.perio.diagramPalatal': { en: 'Palatal', 'zh-CN': '腭侧', 'zh-Hant': '齶側' },
        'chart.perio.printTitle': { en: 'Periodontal Pocket Chart', 'zh-CN': '牙周袋深度图表', 'zh-Hant': '牙周袋深度圖表' },
        'chart.perio.alertPopupBlocked': {
            en: '⚠️ Please allow popups for this site to print the perio chart.\nLook for the blocked popup icon in your browser address bar.',
            'zh-CN': '⚠️ 请允许此网站弹出窗口以打印牙周图表。\n请查看浏览器地址栏的弹出窗口拦截图标。',
            'zh-Hant': '⚠️ 請允許此網站彈出視窗以列印牙周圖表。\n請查看瀏覽器網址列的彈出視窗攔截圖示。'
        },
        'chart.perio.diagramLegendHtml': {
            en: '<span style="color:#dc2626;">━ Red line = Gingival Margin (GM)</span><span>|</span><span style="color:#2563eb;">━ Blue line = Attachment Level (GM + PD)</span><span>|</span><span style="background:#94a3b8;opacity:.7;padding:1px 6px;border-radius:3px;color:#fff;">Shaded = Pocket depth</span><span>|</span><span style="color:#374151;">┅ Dashed grey = Bone level (if recorded)</span><span>|</span><span style="color:#e11d48;">● = Bleeding on Probing (BOP)</span><span>|</span><span style="color:#7c3aed;">Purple numeral = Mobility</span><span>|</span><span style="color:#b45309;">○ ◐ ● = Furcation Grade I / II / III</span>',
            'zh-CN': '<span style="color:#dc2626;">━ 红线 = 龈缘 (GM)</span><span>|</span><span style="color:#2563eb;">━ 蓝线 = 附着水平 (GM + PD)</span><span>|</span><span style="background:#94a3b8;opacity:.7;padding:1px 6px;border-radius:3px;color:#fff;">阴影 = 牙周袋深度</span><span>|</span><span style="color:#374151;">┅ 灰色虚线 = 骨水平（如有记录）</span><span>|</span><span style="color:#e11d48;">● = 探诊出血 (BOP)</span><span>|</span><span style="color:#7c3aed;">紫色数字 = 松动度</span><span>|</span><span style="color:#b45309;">○ ◐ ● = 根分叉 I / II / III 级</span>',
            'zh-Hant': '<span style="color:#dc2626;">━ 紅線 = 齦緣 (GM)</span><span>|</span><span style="color:#2563eb;">━ 藍線 = 附著水平 (GM + PD)</span><span>|</span><span style="background:#94a3b8;opacity:.7;padding:1px 6px;border-radius:3px;color:#fff;">陰影 = 牙周袋深度</span><span>|</span><span style="color:#374151;">┅ 灰色虛線 = 骨水平（如有記錄）</span><span>|</span><span style="color:#e11d48;">● = 探診出血 (BOP)</span><span>|</span><span style="color:#7c3aed;">紫色數字 = 鬆動度</span><span>|</span><span style="color:#b45309;">○ ◐ ● = 根分叉 I / II / III 級</span>'
        },
        'chart.perio.livePreviewTitle': {
            en: '📈 Live Pocket Diagram Preview (updates as you type)',
            'zh-CN': '📈 牙周袋图表实时预览（随输入即时更新）',
            'zh-Hant': '📈 牙周袋圖表即時預覽（隨輸入即時更新）'
        },
        'chart.perio.implant': { en: 'Implant', 'zh-CN': '种植体', 'zh-Hant': '植體' },
        'chart.perio.plaqueB': { en: 'Plaque', 'zh-CN': '菌斑', 'zh-Hant': '菌斑' },
        'chart.perio.plaqueL': { en: 'Plaque', 'zh-CN': '菌斑', 'zh-Hant': '菌斑' },
        'chart.perio.clickMissingTitle': {
            en: 'Click to toggle this tooth as missing',
            'zh-CN': '点击切换此牙齿为缺失状态',
            'zh-Hant': '點擊切換此牙齒為缺失狀態'
        },
        'chart.perio.rowFillTitle': {
            en: 'Click to fill entire row · Shift+Click to clear entire row',
            'zh-CN': '点击填满整行 · Shift+点击清空整行',
            'zh-Hant': '點擊填滿整行 · Shift+點擊清空整行'
        },
        'chart.perio.implantState0': { en: 'No implant — click to mark implant present', 'zh-CN': '无种植体 — 点击标记为已植入', 'zh-Hant': '無植體 — 點擊標記為已植入' },
        'chart.perio.implantState1': { en: 'Implant present — click to mark peri-implantitis (red)', 'zh-CN': '种植体存在 — 点击标记种植体周围炎（红）', 'zh-Hant': '植體存在 — 點擊標記植體周圍炎（紅）' },
        'chart.perio.implantState2': { en: 'Peri-implantitis — click to mark successfully treated (green)', 'zh-CN': '种植体周围炎 — 点击标记已成功治疗（绿）', 'zh-Hant': '植體周圍炎 — 點擊標記已成功治療（綠）' },
        'chart.perio.implantState3': { en: 'Successfully treated — click to remove implant, return to natural tooth', 'zh-CN': '已成功治疗 — 点击移除种植体，恢复为天然牙', 'zh-Hant': '已成功治療 — 點擊移除植體，恢復為天然牙' },
        'chart.perio.pdBopLabel': { en: 'PD/BOP', 'zh-CN': 'PD/BOP', 'zh-Hant': 'PD/BOP' },
        'chart.perio.statusLabel': { en: 'Status', 'zh-CN': '状态', 'zh-Hant': '狀態' },
        'chart.perio.pdBopTitle': {
            en: 'Switch between the full chart and the reduced recall view (PD, BOP, Plaque only)',
            'zh-CN': '在完整图表与简化复诊视图（仅 PD、BOP、菌斑）之间切换',
            'zh-Hant': '在完整圖表與簡化複診視圖（僅 PD、BOP、菌斑）之間切換'
        },
        'chart.perio.pdFilterLabel': { en: 'PD', 'zh-CN': '探诊深度', 'zh-Hant': '探診深度' },
        'chart.perio.pdFilterTitle': {
            en: 'Highlight pocket depths (PD) matching the chosen criterion — click again to clear',
            'zh-CN': '高亮符合所选条件的牙周袋深度（PD）——再次点击可取消',
            'zh-Hant': '標示符合所選條件的牙周袋深度（PD）——再次點擊可取消'
        },
        'chart.perio.pdFilterCountTitle': {
            en: 'Number of teeth with at least one PD site meeting the criterion',
            'zh-CN': '至少有一个 PD 位点符合条件的牙齿数',
            'zh-Hant': '至少有一個 PD 位點符合條件的牙齒數'
        },
        'chart.perio.pdFilterUnit': { en: 'teeth', 'zh-CN': '颗牙', 'zh-Hant': '顆牙' },
        'chart.perio.settingsBtn': { en: '⚙️ Settings', 'zh-CN': '⚙️ 设置', 'zh-Hant': '⚙️ 設定' },
        'chart.perio.settingsTitle': { en: 'Periodontal Chart Settings', 'zh-CN': '牙周图表设置', 'zh-Hant': '牙周圖表設定' },
        'chart.perio.settingsClose': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'chart.perio.settingsSave': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'chart.perio.settingsSaving': { en: 'Saving…', 'zh-CN': '保存中…', 'zh-Hant': '儲存中…' },
        'chart.perio.settingsSaved': {
            en: '✅ Settings saved (clinic-wide, synced via Supabase)',
            'zh-CN': '✅ 设置已保存（全诊所共用，透过 Supabase 同步）',
            'zh-Hant': '✅ 設定已儲存（全診所共用，透過 Supabase 同步）'
        },
        'chart.perio.settingsSaveError': {
            en: '⚠️ Could not save settings to Supabase: {MSG}',
            'zh-CN': '⚠️ 无法将设置保存到 Supabase：{MSG}',
            'zh-Hant': '⚠️ 無法將設定儲存到 Supabase：{MSG}'
        },
        'chart.perio.setInvertGm': { en: 'Invert Gingival Margin sign', 'zh-CN': '反转龈缘数值正负号', 'zh-Hant': '反轉齦緣數值正負號' },
        'chart.perio.gmSignNote': {
            en: 'GM (mm): type a MINUS sign for recession (margin apical to the CEJ, root exposed) — e.g. -2. Type a plain positive number for gum overgrowth (margin coronal to the CEJ) — e.g. 2. 0 = right at the CEJ.',
            'zh-CN': '龈缘 GM (mm)：牙龈退缩（根面暴露，龈缘位于牙骨质釉质界根方）请输入负号，例如 -2；牙龈增生（龈缘位于牙骨质釉质界冠方）请输入正数，例如 2；0 = 恰好位于牙骨质釉质界。',
            'zh-Hant': '齦緣 GM (mm)：牙齦退縮（根面暴露，齦緣位於牙骨質釉質界根方）請輸入負號，例如 -2；牙齦增生（齦緣位於牙骨質釉質界冠方）請輸入正數，例如 2；0 = 恰好位於牙骨質釉質界。'
        },
        'chart.perio.setMirrorViews': {
            en: 'Mirror Views (maxilla roots up, mandible roots down)',
            'zh-CN': '镜像视图（上颌牙根向上，下颌牙根向下）',
            'zh-Hant': '鏡像視圖（上顎牙根向上，下顎牙根向下）'
        },
        'chart.perio.setNumbering': { en: 'Tooth Numbering System', 'zh-CN': '牙位编号系统', 'zh-Hant': '牙位編號系統' },
        'chart.perio.numberingFdi': { en: 'FDI (11–48)', 'zh-CN': 'FDI（11–48）', 'zh-Hant': 'FDI（11–48）' },
        'chart.perio.numberingUniversal': { en: 'Universal (1–32)', 'zh-CN': '通用编号（1–32）', 'zh-Hant': '通用編號（1–32）' },
        'chart.perio.setProbingSequence': { en: 'Probing Sequence', 'zh-CN': '探诊顺序', 'zh-Hant': '探診順序' },
        'chart.perio.seqBern': {
            en: 'Probe walk: 18B→28B, 28L→18L, 38B→48B, 48L→38L',
            'zh-CN': '探诊行走：18颊→28颊，28舌→18舌，38颊→48颊，48舌→38舌',
            'zh-Hant': '探診行走：18頰→28頰，28舌→18舌，38頰→48頰，48舌→38舌'
        },
        'chart.perio.seqRightToLeft': { en: 'Upper and lower jaw from right to left', 'zh-CN': '上下颌从右到左', 'zh-Hant': '上下顎從右到左' },
        'chart.perio.seqPaperTable': { en: 'Ideal for data entry from a paper table', 'zh-CN': '适合从纸质表格录入数据', 'zh-Hant': '適合從紙本表格輸入資料' },
        'chart.perio.blBuccal': { en: 'Bone Level (mm)', 'zh-CN': '骨水平 (mm)', 'zh-Hant': '骨水平 (mm)' },
        'chart.perio.blLingual': { en: 'Bone Level (mm)', 'zh-CN': '骨水平 (mm)', 'zh-Hant': '骨水平 (mm)' },
        'chart.perio.archiveBtn': { en: '📁 Save to Record', 'zh-CN': '📁 存入病历', 'zh-Hant': '📁 存入病歷' },
        'chart.perio.archiving': { en: '📁 Saving…', 'zh-CN': '📁 保存中…', 'zh-Hant': '📁 儲存中…' },
        'chart.perio.archiveSaved': { en: '✅ Periodontal chart saved to patient record', 'zh-CN': '✅ 牙周图表已存入患者病历', 'zh-Hant': '✅ 牙周圖表已存入患者病歷' },
        'chart.perio.archiveError': { en: '⚠️ Could not save to patient record: {MSG}', 'zh-CN': '⚠️ 无法存入患者病历：{MSG}', 'zh-Hant': '⚠️ 無法存入患者病歷：{MSG}' },
        'chart.perio.archiveDocName': { en: 'Periodontal Chart - {DATE}', 'zh-CN': '牙周图表 - {DATE}', 'zh-Hant': '牙周圖表 - {DATE}' },
        'chart.perio.archiveUnavailable': { en: 'PDF export is not available right now — please try again after the page finishes loading.', 'zh-CN': 'PDF 导出功能暂时不可用，请等待页面加载完成后重试。', 'zh-Hant': 'PDF 匯出功能暫時不可用，請等待頁面載入完成後重試。' },
        'chart.perio.resetBtn': { en: '↺ Reset', 'zh-CN': '↺ 清空', 'zh-Hant': '↺ 清空' },
        'chart.perio.resetTitle': {
            en: 'Clear all periodontal chart values',
            'zh-CN': '清空全部牙周图表数据',
            'zh-Hant': '清空全部牙周圖表資料'
        },
        'chart.perio.resetConfirm': {
            en: 'Clear all periodontal chart data (PD, GM, BOP, PI, implants, notes)? This cannot be undone.',
            'zh-CN': '清空全部牙周图表数据（袋深、龈缘、出血、菌斑、种植体、备注）？此操作无法撤销。',
            'zh-Hant': '清空全部牙周圖表資料（袋深、齦緣、出血、菌斑、植體、備註）？此操作無法復原。'
        },
        'chart.perio.resetConfirmYes': { en: 'Yes, Reset', 'zh-CN': '确认清空', 'zh-Hant': '確認清空' },
        'chart.perio.resetDone': { en: '✅ Periodontal chart cleared', 'zh-CN': '✅ 牙周图表已清空', 'zh-Hant': '✅ 牙周圖表已清空' },
        'chart.perio.dictate.mic': { en: 'Dictate', 'zh-CN': '语音录入', 'zh-Hant': '語音輸入' },
        'chart.perio.dictate.stop': { en: 'Stop dictation', 'zh-CN': '停止语音录入', 'zh-Hant': '停止語音輸入' },
        'chart.perio.dictate.stopTitle': {
            en: 'Stop the sound widget now — use before typing values by hand so the mic does not interfere',
            'zh-CN': '立即关闭语音控件 — 手动录入前请先停止，以免麦克风干扰',
            'zh-Hant': '立即關閉語音控件 — 手動輸入前請先停止，以免麥克風干擾'
        },
        'chart.perio.dictate.micTitle': {
            en: 'Start dictation (turns green). Click ■ to stop. While green, click a chart cell to set the start site. Say “undo” / “back” to wipe the last box.',
            'zh-CN': '开始语音录入（按钮变绿）。点 ■ 停止。变绿后点击图表位点设置起点。说 “undo” / “back” 清除上一格。',
            'zh-Hant': '開始語音輸入（按鈕變綠）。點 ■ 停止。變綠後點擊圖表位點設定起點。說 “undo” / “back” 清除上一格。'
        },
        'chart.perio.dictate.listening': { en: 'Listening…', 'zh-CN': '正在听…', 'zh-Hant': '正在聽…' },
        'chart.perio.dictate.live': { en: 'Live', 'zh-CN': '即时', 'zh-Hant': '即時' },
        'chart.perio.dictate.batch': { en: 'Batch', 'zh-CN': '批量', 'zh-Hant': '批次' },
        'chart.perio.dictate.modeTitle': {
            en: 'Switch Live (apply each phrase now) and Batch (apply after a ~0.5s pause)',
            'zh-CN': '切换即时（立即写入）与批量（停顿约 0.5 秒后再写入）',
            'zh-Hant': '切換即時（立即寫入）與批次（停頓約 0.5 秒後再寫入）'
        },
        'chart.perio.dictate.needChrome': {
            en: 'Dictation uses the browser speech engine — available in Chrome and Edge only.',
            'zh-CN': '语音录入使用浏览器引擎，仅支持 Chrome 与 Edge。',
            'zh-Hant': '語音輸入使用瀏覽器引擎，僅支援 Chrome 與 Edge。'
        },
        'chart.perio.dictate.micDenied': {
            en: 'Microphone blocked. Allow the mic for this site, then click 🎙 again.',
            'zh-CN': '麦克风被阻止。请允许此网站使用麦克风，然后再次点击 🎙。',
            'zh-Hant': '麥克風被阻止。請允許此網站使用麥克風，然後再次點擊 🎙。'
        },
        'chart.perio.dictate.needSecure': {
            en: 'Microphone needs a secure page — open http://127.0.0.1 or localhost in Chrome/Edge (not a LAN IP).',
            'zh-CN': '麦克风需要安全页面 — 请在 Chrome/Edge 使用 http://127.0.0.1 或 localhost（不要用局域网 IP）。',
            'zh-Hant': '麥克風需要安全頁面 — 請在 Chrome/Edge 使用 http://127.0.0.1 或 localhost（不要用區域網 IP）。'
        },
        'chart.perio.dictate.requestingMic': {
            en: 'Allow microphone…',
            'zh-CN': '请允许麦克风…',
            'zh-Hant': '請允許麥克風…'
        },
        'chart.perio.dictate.micHelp': {
            en: 'If the mic is blocked: (1) Use Chrome or Edge on http://127.0.0.1 or localhost. (2) Click the lock / tune icon in the address bar → Microphone → Allow. (3) Close other apps using the mic (Zoom, Teams). (4) Click 🎙 once and choose Allow. You can still type commands below without the mic.',
            'zh-CN': '若麦克风被阻止：(1) 用 Chrome/Edge 打开 http://127.0.0.1 或 localhost。(2) 地址栏锁图标 → 麦克风 → 允许。(3) 关闭占用麦克风的程序（Zoom、Teams）。(4) 再点 🎙 并允许。也可在下方输入指令，无需麦克风。',
            'zh-Hant': '若麥克風被阻止：(1) 用 Chrome/Edge 開啟 http://127.0.0.1 或 localhost。(2) 網址列鎖圖示 → 麥克風 → 允許。(3) 關閉占用麥克風的程式（Zoom、Teams）。(4) 再點 🎙 並允許。也可在下方輸入指令，無需麥克風。'
        },
        'chart.perio.dictate.commands': { en: 'Voice commands (English)', 'zh-CN': '语音指令（英文）', 'zh-Hant': '語音指令（英文）' },
        'chart.perio.dictate.tipsLabel': { en: '🎙 Tips', 'zh-CN': '🎙 提示', 'zh-Hant': '🎙 提示' },
        'chart.perio.dictate.tipsTitle': {
            en: 'Quick voice-control notes for the sound widget',
            'zh-CN': '语音录入控件速查',
            'zh-Hant': '語音輸入控件速查'
        },
        'chart.perio.dictate.tipStart': {
            en: 'Start: click 🎙 to turn it green. Optionally click a chart site first (or while green) to choose where to begin.',
            'zh-CN': '开始：点击 🎙 变绿开麦。可先点选图表位点（或变绿后再点）作为起点。',
            'zh-Hant': '開始：點擊 🎙 變綠開麥。可先點選圖表位點（或變綠後再點）作為起點。'
        },
        'chart.perio.dictate.tipBopPi': {
            en: 'Plaque / bleeding: click a BOP or PI box (green frame), then 🎙. plus / one / 1 = mark · minus / zero / 0 = blank · or say “bleeding” / “plaque”.',
            'zh-CN': '菌斑 / 出血：先点选 BOP 或 PI 格（绿框），再点 🎙。plus / one / 1 = 标记 · minus / zero / 0 = 空白 · 也可说 “bleeding” / “plaque”。',
            'zh-Hant': '菌斑 / 出血：先點選 BOP 或 PI 格（綠框），再點 🎙。plus / one / 1 = 標記 · minus / zero / 0 = 空白 · 也可說 “bleeding” / “plaque”。'
        },
        'chart.perio.dictate.tipUndo': {
            en: 'Go back / undo: undo · back · wipe · oops · go back · delete last (clears last box).',
            'zh-CN': '回退 / 撤销：undo · back · wipe · oops · go back · delete last（清除上一格）。',
            'zh-Hant': '回退 / 撤銷：undo · back · wipe · oops · go back · delete last（清除上一格）。'
        },
        'chart.perio.dictate.tipMissing': {
            en: 'Missing: “missing 18” · “tooth 18 is missing” · “present 21” to restore.',
            'zh-CN': '缺失：“missing 18” · “tooth 18 is missing” · “present 21” 恢复。',
            'zh-Hant': '缺失：“missing 18” · “tooth 18 is missing” · “present 21” 恢復。'
        },
        'chart.perio.dictate.tipImplant': {
            en: 'Implant: “implant 14” / “dental implant 36” · “implant 14 remove” to clear.',
            'zh-CN': '种植体：“implant 14” / “dental implant 36” · “implant 14 remove” 清除。',
            'zh-Hant': '植體：“implant 14” / “dental implant 36” · “implant 14 remove” 清除。'
        },
        'chart.perio.dictate.tipNumbers': {
            en: 'PD / GM: say each millimetre as a single digit (“one two one” → 1, 2, 1). Two-digit pockets only as “ten”…“fifteen” (“eleven”, “twelve”). Chrome may glue “121” or “12 1” — that still fills 1, 2, 1. Do not say “plus” between PD values (plus is BOP/PI).',
            'zh-CN': '袋深 / 龈缘：每位点说一位数字（“one two one” → 1、2、1）。两位数袋深只用 “ten”…“fifteen”（如 “eleven”“twelve”）。Chrome 可能粘成 “121” 或 “12 1”，仍会填 1、2、1。袋深之间不要说 plus（plus 是出血/菌斑标记）。',
            'zh-Hant': '袋深 / 齦緣：每位點說一位數字（“one two one” → 1、2、1）。兩位數袋深只用 “ten”…“fifteen”（如 “eleven”“twelve”）。Chrome 可能黏成 “121” 或 “12 1”，仍會填 1、2、1。袋深之間不要說 plus（plus 是出血/菌斑標記）。'
        },
        'chart.perio.dictate.tipStop': {
            en: 'Stop anytime: tap the black ■ next to 🎙 (or say “stop”) before typing by hand.',
            'zh-CN': '随时停止：点麦克风旁的黑色 ■（或说 “stop”），手动录入前请先关掉。',
            'zh-Hant': '隨時停止：點麥克風旁的黑色 ■（或說 “stop”），手動輸入前請先關掉。'
        },
        'chart.perio.dictate.tipsMore': {
            en: 'Need training or the full command list? Open ▾ on the mic widget.',
            'zh-CN': '需要纠错训练或完整指令表？打开麦克风旁的 ▾。',
            'zh-Hant': '需要糾錯訓練或完整指令表？打開麥克風旁的 ▾。'
        },
        'chart.perio.dictate.langNote': {
            en: 'Recognition language is English (en-US). Type a command below to try without the microphone.',
            'zh-CN': '识别语言为英语（en-US）。也可在下方输入指令、无需麦克风。',
            'zh-Hant': '辨識語言為英語（en-US）。也可在下方輸入指令、無需麥克風。'
        },
        'chart.perio.dictate.stutterTip': {
            en: 'If Chrome drops repeats such as “plus plus plus”, say “next” between them. Wrong value? Say “undo” (or “back” / “wipe”) to clear the last box and re-enter. BOP/PI: say “1” = marked, “zero” = blank.',
            'zh-CN': '若 Chrome 把重复的 “plus plus plus” 当成口吃丢掉，请在中间加说 “next”。录错了？说 “undo”（或 “back” / “wipe”）清除上一格并重录。BOP/PI：说 “1” = 阳性标记，“zero” = 空白。',
            'zh-Hant': '若 Chrome 把重複的 “plus plus plus” 當成口吃丟掉，請在中間加說 “next”。錄錯了？說 “undo”（或 “back” / “wipe”）清除上一格並重錄。BOP/PI：說 “1” = 陽性標記，“zero” = 空白。'
        },
        'chart.perio.dictate.training': { en: 'Personalized speech training', 'zh-CN': '个性化语音纠错', 'zh-Hant': '個人化語音糾錯' },
        'chart.perio.dictate.heardAs': { en: 'Misheard as (e.g. disco)', 'zh-CN': '被听成（例如 disco）', 'zh-Hant': '被聽成（例如 disco）' },
        'chart.perio.dictate.expected': { en: 'Expected command (e.g. plus)', 'zh-CN': '期望指令（例如 plus）', 'zh-Hant': '期望指令（例如 plus）' },
        'chart.perio.dictate.learn': { en: 'Learn', 'zh-CN': '学习', 'zh-Hant': '學習' },
        'chart.perio.dictate.noneLearned': { en: 'No words learned yet.', 'zh-CN': '尚未学习任何词。', 'zh-Hant': '尚未學習任何詞。' },
        'chart.perio.dictate.export': { en: 'Export', 'zh-CN': '导出', 'zh-Hant': '匯出' },
        'chart.perio.dictate.import': { en: 'Import', 'zh-CN': '导入', 'zh-Hant': '匯入' },
        'chart.perio.dictate.typePh': {
            en: 'Type a command or mm — uses clicked site, else 18 PD distobuccal',
            'zh-CN': '输入指令或毫米数 — 使用已点选位点，否则从 18 颊侧远中 PD',
            'zh-Hant': '輸入指令或毫米數 — 使用已點選位點，否則從 18 頰側遠心 PD'
        },
        'chart.perio.dictate.apply': { en: 'Apply', 'zh-CN': '应用', 'zh-Hant': '套用' },
        'chart.perio.dictate.noCursor': {
            en: 'No site selected — click 🎙 to start (default PD 18 distobuccal), or click a chart cell first to choose the site.',
            'zh-CN': '未选择位点 — 点击 🎙 开始（默认 18 颊侧远中 PD），或先点击图表位点再开麦。',
            'zh-Hant': '未選擇位點 — 點擊 🎙 開始（預設 18 頰側遠心 PD），或先點擊圖表位點再開麥。'
        },
        'chart.perio.dictate.endOfSeq': {
            en: 'End of probing sequence.',
            'zh-CN': '已到探诊顺序末尾。',
            'zh-Hant': '已到探診順序末尾。'
        },
        'chart.perio.dictate.noMobImplant': {
            en: 'Mobility is hidden while an implant is set.',
            'zh-CN': '已标记种植体时不记录松动度。',
            'zh-Hant': '已標記植體時不記錄鬆動度。'
        },
        'chart.perio.dictate.needNumber': {
            en: 'Say a millimetre value for PD/GM, or on BOP/PI say “1” (positive) / “zero” (blank).',
            'zh-CN': '请说出 PD/GM 的毫米数；若在 BOP/PI 位点，说 “1”（阳性）或 “zero”（空白）。',
            'zh-Hant': '請說出 PD/GM 的毫米數；若在 BOP/PI 位點，說 “1”（陽性）或 “zero”（空白）。'
        },
        'chart.perio.dictate.unknown': {
            en: 'Not a recognized command.',
            'zh-CN': '无法识别该指令。',
            'zh-Hant': '無法識別該指令。'
        },
        'chart.perio.dictate.stopped': { en: 'Dictation stopped.', 'zh-CN': '语音录入已停止。', 'zh-Hant': '語音輸入已停止。' },
        'chart.perio.dictate.undid': {
            en: 'Cleared previous box',
            'zh-CN': '已清除上一格',
            'zh-Hant': '已清除上一格'
        },
        'chart.perio.dictate.nothingToUndo': {
            en: 'Nothing to undo.',
            'zh-CN': '没有可撤销的上一格。',
            'zh-Hant': '沒有可撤銷的上一格。'
        },
        'chart.tonetti.title': { en: '🧬 Periodontal Staging & Grading (Tonetti 2018)', 'zh-CN': '🧬 牙周分期与分级（Tonetti 2018）', 'zh-Hant': '🧬 牙周分期與分級（Tonetti 2018）' },
        'chart.tonetti.disclaimer': { en: 'Decision-support estimate only — not a diagnosis. Please confirm clinically.', 'zh-CN': '仅为辅助决策的估算，并非诊断，请以临床判断为准。', 'zh-Hant': '僅為輔助決策的估算，並非診斷，請以臨床判斷為準。' },
        'chart.tonetti.maxCal': { en: 'Max CAL', 'zh-CN': '最大 CAL', 'zh-Hant': '最大 CAL' },
        'chart.tonetti.maxBoneLoss': { en: 'Max Bone Loss', 'zh-CN': '最大骨流失', 'zh-Hant': '最大骨流失' },
        'chart.tonetti.teethLost': { en: 'Teeth lost to periodontitis', 'zh-CN': '因牙周病缺失牙齿数', 'zh-Hant': '因牙周病缺失牙齒數' },
        'chart.tonetti.age': { en: 'Age', 'zh-CN': '年龄', 'zh-Hant': '年齡' },
        'chart.tonetti.ageUnknownPh': { en: 'age', 'zh-CN': '年龄', 'zh-Hant': '年齡' },
        'chart.tonetti.fromRecord': { en: 'from patient record', 'zh-CN': '来自患者档案', 'zh-Hant': '來自患者檔案' },
        'chart.tonetti.stage': { en: 'Stage', 'zh-CN': '分期', 'zh-Hant': '分期' },
        'chart.tonetti.grade': { en: 'Grade', 'zh-CN': '分级', 'zh-Hant': '分級' },
        'chart.tonetti.auto': { en: 'Auto', 'zh-CN': '自动', 'zh-Hant': '自動' },
        'chart.tonetti.result': { en: 'Recorded Stage / Grade', 'zh-CN': '记录的分期 / 分级', 'zh-Hant': '記錄的分期 / 分級' },
        'chart.missingReason.title': { en: 'Tooth {TN} marked missing — reason? (optional)', 'zh-CN': '牙齿 {TN} 已标记为缺失 — 原因？（可选）', 'zh-Hant': '牙齒 {TN} 已標記為缺失 — 原因？（可選）' },
        'chart.missingReason.periodontal': { en: 'Periodontal', 'zh-CN': '牙周病', 'zh-Hant': '牙周病' },
        'chart.missingReason.caries': { en: 'Caries', 'zh-CN': '龋坏', 'zh-Hant': '齲壞' },
        'chart.missingReason.trauma': { en: 'Trauma', 'zh-CN': '外伤', 'zh-Hant': '外傷' },
        'chart.missingReason.other': { en: 'Other', 'zh-CN': '其他', 'zh-Hant': '其他' },
        'chart.missingReason.skip': { en: 'Skip', 'zh-CN': '跳过', 'zh-Hant': '跳過' },
        'chart.tool.missing': { en: '✕ Missing', 'zh-CN': '✕ 缺失', 'zh-Hant': '✕ 缺失' },
        'chart.tool.caries': { en: '● Caries', 'zh-CN': '● 龋坏', 'zh-Hant': '● 齲壞' },
        'chart.tool.filled': { en: '◼ Filled', 'zh-CN': '◼ 充填', 'zh-Hant': '◼ 充填' },
        'chart.tool.crown': { en: '◯ Crown', 'zh-CN': '◯ 牙冠', 'zh-Hant': '◯ 牙冠' },
        'chart.tool.rct': { en: '⊕ RCT', 'zh-CN': '⊕ 根管', 'zh-Hant': '⊕ 根管' },
        'chart.tool.implant': { en: '⬡ Implant', 'zh-CN': '⬡ 植体', 'zh-Hant': '⬡ 植體' },
        'chart.symbol.rct': { en: 'R', 'zh-CN': 'R', 'zh-Hant': 'R' },
        'chart.symbol.implant': { en: 'I', 'zh-CN': 'I', 'zh-Hant': 'I' },
        'chart.tool.bridge': { en: '⌒ Bridge', 'zh-CN': '⌒ 牙桥', 'zh-Hant': '⌒ 牙橋' },
        'chart.tool.fractured': { en: '⚡ Fractured', 'zh-CN': '⚡ 折裂', 'zh-Hant': '⚡ 折裂' },
        'chart.tool.watch': { en: '◎ Watch', 'zh-CN': '◎ 观察', 'zh-Hant': '◎ 觀察' },
        'chart.tool.veneer': { en: '▣ Veneer', 'zh-CN': '▣ 贴面', 'zh-Hant': '▣ 貼面' },
        'chart.tool.sealant': { en: '◈ Sealant', 'zh-CN': '◈ 窝沟封闭', 'zh-Hant': '◈ 窩溝封閉' },
        'chart.tool.eraser': { en: '⌫ Eraser', 'zh-CN': '⌫ 橡皮擦', 'zh-Hant': '⌫ 橡皮擦' },
        'chart.toolLegend.missing': { en: 'Missing', 'zh-CN': '缺失', 'zh-Hant': '缺失' },
        'chart.toolLegend.caries': { en: 'Caries', 'zh-CN': '龋坏', 'zh-Hant': '齲壞' },
        'chart.toolLegend.filled': { en: 'Filled', 'zh-CN': '充填', 'zh-Hant': '充填' },
        'chart.toolLegend.crown': { en: 'Crown', 'zh-CN': '牙冠', 'zh-Hant': '牙冠' },
        'chart.toolLegend.rct': { en: 'RCT', 'zh-CN': '根管', 'zh-Hant': '根管' },
        'chart.toolLegend.implant': { en: 'Implant', 'zh-CN': '植体', 'zh-Hant': '植體' },
        'chart.toolLegend.bridge': { en: 'Bridge', 'zh-CN': '牙桥', 'zh-Hant': '牙橋' },
        'chart.toolLegend.fractured': { en: 'Fractured', 'zh-CN': '折裂', 'zh-Hant': '折裂' },
        'chart.toolLegend.watch': { en: 'Watch', 'zh-CN': '观察', 'zh-Hant': '觀察' },
        'chart.toolLegend.veneer': { en: 'Veneer', 'zh-CN': '贴面', 'zh-Hant': '貼面' },
        'chart.toolLegend.sealant': { en: 'Sealant', 'zh-CN': '窝沟封闭', 'zh-Hant': '窩溝封閉' },
        'chart.alert.noPatient': { en: 'No patient loaded.', 'zh-CN': '未加载患者。', 'zh-Hant': '未載入病人。' },
        'chart.alert.saveError': { en: 'Save error: {MSG}', 'zh-CN': '保存错误：{MSG}', 'zh-Hant': '儲存錯誤：{MSG}' },
        'chart.toast.saved': { en: '✅ Chart saved for {DATE}', 'zh-CN': '✅ 图表已保存 ({DATE})', 'zh-Hant': '✅ 圖表已儲存 ({DATE})' },
        'chart.toast.noRecord': { en: 'ℹ️ No chart for {DATE} — blank canvas', 'zh-CN': 'ℹ️ {DATE} 无图表 — 空白画布', 'zh-Hant': 'ℹ️ {DATE} 無圖表 — 空白畫布' },
        'chart.toast.loaded': { en: '📂 Chart loaded for {DATE}', 'zh-CN': '📂 已加载 {DATE} 图表', 'zh-Hant': '📂 已載入 {DATE} 圖表' },
        'chart.tooltip.tooth': { en: 'Tooth {N}', 'zh-CN': '牙位 {N}', 'zh-Hant': '牙位 {N}' },
        'chart.tooltip.toothPrimary': { en: 'Tooth {N} (primary {L})', 'zh-CN': '牙位 {N}（乳牙 {L}）', 'zh-Hant': '牙位 {N}（乳牙 {L}）' },
        'media.upload.preparing': { en: 'Preparing upload…', 'zh-CN': '准备上传…', 'zh-Hant': '準備上載…' },
        'media.err.unknown': { en: 'Unknown error', 'zh-CN': '未知错误', 'zh-Hant': '未知錯誤' },
        'media.err.bucketProbeTitle': { en: '⚠️ Storage bucket missing', 'zh-CN': '⚠️ 存储桶缺失', 'zh-Hant': '⚠️ 儲存桶缺失' },
        'media.err.bucketProbeHtml': {
            en: 'The bucket <strong>"{BUCKET}"</strong> does not exist in your Supabase project.<br><br>1. Open <strong>Supabase → Storage</strong><br>2. Click <strong>New Bucket</strong><br>3. Name it exactly: <code>{BUCKET}</code><br>4. Enable <strong>Public</strong> access<br>5. Reload and try again.',
            'zh-CN': '存储桶 <strong>「{BUCKET}」</strong> 在您的 Supabase 项目中不存在。<br><br>1. 打开 <strong>Supabase → Storage</strong><br>2. 点击 <strong>New Bucket</strong><br>3. 名称必须为：<code>{BUCKET}</code><br>4. 启用 <strong>Public</strong> 访问<br>5. 重新加载并重试。',
            'zh-Hant': '儲存桶 <strong>「{BUCKET}」</strong> 在您的 Supabase 專案中不存在。<br><br>1. 開啟 <strong>Supabase → Storage</strong><br>2. 點擊 <strong>New Bucket</strong><br>3. 名稱必須為：<code>{BUCKET}</code><br>4. 啟用 <strong>Public</strong> 存取<br>5. 重新載入並重試。'
        },
        'media.err.bucketNotFoundTitle': { en: '❌ Bucket not found', 'zh-CN': '❌ 找不到存储桶', 'zh-Hant': '❌ 找不到儲存桶' },
        'media.err.bucketNotFoundHtml': {
            en: 'The storage bucket <strong>"{BUCKET}"</strong> does not exist.<br><br>1. Supabase → Storage → <strong>New Bucket</strong><br>2. Name it exactly: <code>{BUCKET}</code><br>3. Enable <strong>Public</strong> access → Create<br>4. Reload this page.',
            'zh-CN': '存储桶 <strong>「{BUCKET}」</strong> 不存在。<br><br>1. Supabase → Storage → <strong>New Bucket</strong><br>2. 名称必须为：<code>{BUCKET}</code><br>3. 启用 <strong>Public</strong> 访问 → Create<br>4. 重新加载此页面。',
            'zh-Hant': '儲存桶 <strong>「{BUCKET}」</strong> 不存在。<br><br>1. Supabase → Storage → <strong>New Bucket</strong><br>2. 名稱必須為：<code>{BUCKET}</code><br>3. 啟用 <strong>Public</strong> 存取 → Create<br>4. 重新載入此頁面。'
        },
        'media.err.permissionTitle': { en: '❌ Permission denied', 'zh-CN': '❌ 权限被拒绝', 'zh-Hant': '❌ 權限被拒絕' },
        'media.err.permissionHtml': {
            en: 'A storage policy is blocking the upload.<br><br>Run in <strong>Supabase SQL Editor</strong>:<br><code>CREATE POLICY "xrays_upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = \'{BUCKET}\');</code>',
            'zh-CN': '存储策略阻止上传。<br><br>在 <strong>Supabase SQL Editor</strong> 中运行：<br><code>CREATE POLICY "xrays_upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = \'{BUCKET}\');</code>',
            'zh-Hant': '儲存策略阻止上載。<br><br>在 <strong>Supabase SQL Editor</strong> 中執行：<br><code>CREATE POLICY "xrays_upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = \'{BUCKET}\');</code>'
        },
        'media.err.uploadFailedTitle': { en: '❌ Upload failed', 'zh-CN': '❌ 上传失败', 'zh-Hant': '❌ 上載失敗' },
        'media.err.dbTitle': { en: '❌ Database error', 'zh-CN': '❌ 数据库错误', 'zh-Hant': '❌ 資料庫錯誤' },
        'media.err.dbHtml': {
            en: 'File uploaded but record save failed:<br>{MSG}<br><br>Make sure the <code>xrays</code> table exists.',
            'zh-CN': '文件已上传但记录保存失败：<br>{MSG}<br><br>请确认 <code>xrays</code> 表已存在。',
            'zh-Hant': '文件已上載但紀錄儲存失敗：<br>{MSG}<br><br>請確認 <code>xrays</code> 表已存在。'
        },
        'media.err.unexpectedTitle': { en: '❌ Unexpected error', 'zh-CN': '❌ 意外错误', 'zh-Hant': '❌ 意外錯誤' },
        'con.forms.errLoadDocs': { en: 'Error: {MSG}', 'zh-CN': '错误：{MSG}', 'zh-Hant': '錯誤：{MSG}' },
        'con.forms.errLoadDocsHint': {
            en: 'Make sure Supabase table "patient_documents" exists.',
            'zh-CN': '请确认 Supabase 表 "patient_documents" 已存在。',
            'zh-Hant': '請確認 Supabase 表 "patient_documents" 已存在。'
        },
        'ai.district.any': { en: 'Any district', 'zh-CN': '任何地区', 'zh-Hant': '任何地區' },
        'ai.district.centralWestern': { en: 'Central & Western', 'zh-CN': '中西区', 'zh-Hant': '中西區' },
        'ai.district.wanchai': { en: 'Wan Chai', 'zh-CN': '湾仔', 'zh-Hant': '灣仔' },
        'ai.district.eastern': { en: 'Eastern', 'zh-CN': '东区', 'zh-Hant': '東區' },
        'ai.district.southern': { en: 'Southern', 'zh-CN': '南区', 'zh-Hant': '南區' },
        'ai.district.yauTsimMong': { en: 'Yau Tsim Mong', 'zh-CN': '油尖旺', 'zh-Hant': '油尖旺' },
        'ai.district.shamShuiPo': { en: 'Sham Shui Po', 'zh-CN': '深水埗', 'zh-Hant': '深水埗' },
        'ai.district.kowloonCity': { en: 'Kowloon City', 'zh-CN': '九龙城', 'zh-Hant': '九龍城' },
        'ai.district.wongTaiSin': { en: 'Wong Tai Sin', 'zh-CN': '黄大仙', 'zh-Hant': '黃大仙' },
        'ai.district.kwunTong': { en: 'Kwun Tong', 'zh-CN': '观塘', 'zh-Hant': '觀塘' },
        'ai.district.tuenMun': { en: 'Tuen Mun', 'zh-CN': '屯门', 'zh-Hant': '屯門' },
        'ai.district.yuenLong': { en: 'Yuen Long', 'zh-CN': '元朗', 'zh-Hant': '元朗' },
        'ai.district.tsuenWan': { en: 'Tsuen Wan', 'zh-CN': '荃湾', 'zh-Hant': '荃灣' },
        'ai.district.kwaiTsing': { en: 'Kwai Tsing', 'zh-CN': '葵青', 'zh-Hant': '葵青' },
        'ai.district.northNt': { en: 'North NT', 'zh-CN': '北区', 'zh-Hant': '北區' },
        'ai.district.taiPo': { en: 'Tai Po', 'zh-CN': '大埔', 'zh-Hant': '大埔' },
        'ai.district.shaTin': { en: 'Sha Tin', 'zh-CN': '沙田', 'zh-Hant': '沙田' },
        'ai.district.saiKung': { en: 'Sai Kung', 'zh-CN': '西贡', 'zh-Hant': '西貢' },
        'ai.district.islands': { en: 'Islands', 'zh-CN': '离岛', 'zh-Hant': '離島' },
        'ai.settings.deployStepsHtml': {
            en: '<li>Install CLI, then <code>supabase login</code> and <code>supabase link</code> to your project.</li><li>Add secret: Dashboard → Functions → Secrets → <code>OPENAI_API_KEY</code> (optional <code>OPENAI_MODEL</code>).</li><li>Deploy: <code>supabase functions deploy ai-patient-draft</code></li><li>Use the same anon key/project URL already in Joyful Smile (no key change needed).</li>',
            'zh-CN': '<li>安装 CLI，然后 <code>supabase login</code> 和 <code>supabase link</code> 连接到您的项目。</li><li>添加密钥：Dashboard → Functions → Secrets → <code>OPENAI_API_KEY</code>（可选 <code>OPENAI_MODEL</code>）。</li><li>部署：<code>supabase functions deploy ai-patient-draft</code></li><li>使用乐意中已有的 anon key / 项目 URL（无需更改密钥）。</li>',
            'zh-Hant': '<li>安裝 CLI，然後 <code>supabase login</code> 和 <code>supabase link</code> 連接到您的專案。</li><li>添加密鑰：Dashboard → Functions → Secrets → <code>OPENAI_API_KEY</code>（可選 <code>OPENAI_MODEL</code>）。</li><li>部署：<code>supabase functions deploy ai-patient-draft</code></li><li>使用樂意中已有的 anon key / 專案 URL（無需更改金鑰）。</li>'
        },
        'ai.settings.loginTightenHtml': {
            en: 'Drafting works for anyone by default (<strong>no login check</strong>). Opt-in tightening: add secret <code>AI_REQUIRE_LOGIN=true</code> so only active <code>app_users</code> can call OpenAI via this route.',
            'zh-CN': '默认任何人可使用草稿功能（<strong>不检查登录</strong>）。可选收紧：添加密钥 <code>AI_REQUIRE_LOGIN=true</code>，仅活跃 <code>app_users</code> 可通过此路由调用 OpenAI。',
            'zh-Hant': '預設任何人可使用草稿功能（<strong>不檢查登入</strong>）。可選收緊：添加密鑰 <code>AI_REQUIRE_LOGIN=true</code>，僅活躍 <code>app_users</code> 可透過此路由呼叫 OpenAI。'
        },
        'common.psNoPatients': { en: 'No patients found', 'zh-CN': '未找到患者', 'zh-Hant': '未找到病人' },
        'common.psSearchError': { en: 'Search error — try a shorter term', 'zh-CN': '搜索出错 — 请尝试更短的关键词', 'zh-Hant': '搜尋出錯 — 請嘗試更短的關鍵詞' },
        'common.patientFallback': { en: 'Patient', 'zh-CN': '患者', 'zh-Hant': '病人' },
        'patient.alertNoFreeRange': {
            en: 'No free patient numbers in range 010000–999999 (shared across all clinics).',
            'zh-CN': '010000–999999 范围内已无可用患者编号（全诊所共用）。',
            'zh-Hant': '010000–999999 範圍內已無可用病人編號（全診所共用）。'
        },
        'ai.pitchHide': { en: 'Hide ↑', 'zh-CN': '收起 ↑', 'zh-Hant': '收起 ↑' },
        'ai.pitchDetailHtml': {
            en: 'Front-desk teams save hours drafting messages while keeping a premium, consistent tone. This module is framed as an add-on: pair it with your subscription tier for differentiation in demos and tenders.',
            'zh-CN': '前台团队可节省大量起草时间，同时保持高端一致的语气。本模块定位为增值组件：与订阅套餐搭配，便于演示和投标差异化。',
            'zh-Hant': '前台團隊可節省大量起草時間，同時保持高端一致的語氣。本模組定位為增值組件：與訂閱套餐搭配，便於演示和投標差異化。'
        },
        'ai.settings.leadHtml': {
            en: '<strong>Default:</strong> the app calls your Supabase project\'s Edge Function <code>ai-patient-draft</code>, which validates the logged-in clinic user server-side and calls OpenAI there (never from the browser). Set <code>OPENAI_API_KEY</code> only in Supabase secrets. If the function is missing or errors, Joyful Smile falls back to the optional HTTPS proxy below, then offline demo templates.',
            'zh-CN': '<strong>默认：</strong>应用调用您 Supabase 项目的 Edge 函数 <code>ai-patient-draft</code>，在服务端校验已登录诊所用户并在该处调用 OpenAI（绝不会在浏览器中）。<code>OPENAI_API_KEY</code> 仅设置在 Supabase 密钥中。若函数缺失或出错，乐意会回退到下方可选 HTTPS 代理，再回退到离线演示模板。',
            'zh-Hant': '<strong>預設：</strong>應用程式呼叫您 Supabase 專案的 Edge 函式 <code>ai-patient-draft</code>，在伺服器端校驗已登入診所使用者並於該處呼叫 OpenAI（絕不會在瀏覽器中）。<code>OPENAI_API_KEY</code> 僅設定在 Supabase 秘密中。若函式缺失或出錯，樂意會回退到下方可選 HTTPS 代理，再回退到離線示範範本。'
        },
        'ai.emptyFilter': { en: 'No patients match these filters.', 'zh-CN': '没有患者符合这些筛选条件。', 'zh-Hant': '沒有病人符合這些篩選條件。' },
        'ai.status.drafting': { en: 'Drafting…', 'zh-CN': '正在生成…', 'zh-Hant': '正在產生…' },
        'ai.status.draftingBulk': { en: 'Drafting bulk ({N})…', 'zh-CN': '正在批量生成 ({N})…', 'zh-Hant': '正在批量產生 ({N})…' },
        'ai.status.draftingRecallBulk': { en: 'Drafting recalls ({N})…', 'zh-CN': '正在生成复诊 ({N})…', 'zh-Hant': '正在產生覆診 ({N})…' },
        'ai.status.patientsSuffix': { en: ' · {N} patients.', 'zh-CN': ' · {N} 位患者。', 'zh-Hant': ' · {N} 位病人。' },
        'ai.origin.edge': { en: 'Drafted via Supabase Edge (ai-patient-draft).', 'zh-CN': '已通过 Supabase Edge (ai-patient-draft) 生成。', 'zh-Hant': '已透過 Supabase Edge (ai-patient-draft) 產生。' },
        'ai.origin.proxy': { en: 'Drafted via your custom HTTPS proxy.', 'zh-CN': '已通过您的自定义 HTTPS 代理生成。', 'zh-Hant': '已透過您的自訂 HTTPS 代理產生。' },
        'ai.origin.demoProxy': { en: 'Demo — Edge or proxy unreachable.', 'zh-CN': '演示 — Edge 或代理不可达。', 'zh-Hant': '示範 — Edge 或代理不可達。' },
        'ai.origin.demo': { en: 'Demo templates — deploy ai-patient-draft (AI module) or add a HTTPS proxy.', 'zh-CN': '演示模板 — 请部署 ai-patient-draft（AI 模块）或添加 HTTPS 代理。', 'zh-Hant': '示範範本 — 請部署 ai-patient-draft（AI 模組）或添加 HTTPS 代理。' },
        'ai.err.edgeOnly': {
            en: 'Edge function failed (see dash). Deploy ai-patient-draft or run tools/ai-local-proxy.mjs and set Proxy URL.',
            'zh-CN': 'Edge 函数失败。请部署 ai-patient-draft，或运行 tools/ai-local-proxy.mjs 并在设置中填写代理 URL。',
            'zh-Hant': 'Edge 函式失敗。請部署 ai-patient-draft，或執行 tools/ai-local-proxy.mjs 並在設定填寫代理 URL。'
        },
        'ai.draft.patientHeader': { en: '\n===== PATIENT #{NO} — {NAME} =====\n', 'zh-CN': '\n===== 患者 #{NO} — {NAME} =====\n', 'zh-Hant': '\n===== 病人 #{NO} — {NAME} =====\n' },
        'ai.send.guestDemo': { en: '🌐 Guest demo · {NAME}', 'zh-CN': '🌐 访客演示 · {NAME}', 'zh-Hant': '🌐 訪客示範 · {NAME}' },
        'memo.untitled': { en: 'Untitled memo', 'zh-CN': '未命名备忘', 'zh-Hant': '未命名備忘' },
        'memo.untitledShort': { en: '(untitled)', 'zh-CN': '（未命名）', 'zh-Hant': '（未命名）' },
        'memo.copyLabel': { en: 'Copy', 'zh-CN': '复制', 'zh-Hant': '複製' },
        'memo.copyPrefix': { en: 'Copy · {TITLE}', 'zh-CN': '复制 · {TITLE}', 'zh-Hant': '複製 · {TITLE}' },
        'media.uploadFormatsXray': { en: 'JPG, PNG, BMP, TIFF, DCM / DICOM', 'zh-CN': 'JPG, PNG, BMP, TIFF, DCM / DICOM', 'zh-Hant': 'JPG, PNG, BMP, TIFF, DCM / DICOM' },
        'media.uploadFormatsPhoto': { en: 'JPG, PNG, WEBP, HEIC, PDF', 'zh-CN': 'JPG, PNG, WEBP, HEIC, PDF', 'zh-Hant': 'JPG, PNG, WEBP, HEIC, PDF' },
        'guard.sdkTitle': { en: 'Cannot load Supabase SDK', 'zh-CN': '无法加载 Supabase SDK', 'zh-Hant': '無法載入 Supabase SDK' },
        'guard.sdkHint': { en: 'Check your internet connection and refresh.', 'zh-CN': '请检查网络连接后刷新。', 'zh-Hant': '請檢查網路連線後重新整理。' },
        'guard.sdkRefresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'memo.updatedLabel': { en: 'Updated {TIME}', 'zh-CN': '更新于 {TIME}', 'zh-Hant': '更新於 {TIME}' },
        'memo.emptySticky': { en: '(empty memo)', 'zh-CN': '（空备忘）', 'zh-Hant': '（空備忘）' },
        'memo.emptyList': { en: '(empty)', 'zh-CN': '（空）', 'zh-Hant': '（空）' },
        'memo.demo.noBody': { en: '(Demo) Nothing to reshape yet — jot a memo first.', 'zh-CN': '（演示）尚无内容可调整 — 请先写备忘。', 'zh-Hant': '（示範）尚無內容可調整 — 請先寫備忘。' },
        'memo.demo.customSuffix': { en: '[Tweak — demo] {TEXT}', 'zh-CN': '[调整 — 演示] {TEXT}', 'zh-Hant': '[調整 — 示範] {TEXT}' },
        'memo.demo.polishSuffix': { en: '[Demo polish] Link Supabase ai-patient-draft for full AI rewrite.', 'zh-CN': '[演示润色] 连接 Supabase ai-patient-draft 以启用完整 AI 改写。', 'zh-Hant': '[示範潤色] 連接 Supabase ai-patient-draft 以啟用完整 AI 改寫。' },
        'memo.starter1.title': { en: 'End-of-shift checklist', 'zh-CN': '交班清单', 'zh-Hant': '交班清單' },
        'memo.starter1.body': { en: '- Restock pamphlets.\n- Check tomorrow’s first-chair setup.\n- Log handpiece steriliser cycle.', 'zh-CN': '- 补充宣传册。\n- 检查明日首诊椅位准备。\n- 记录手机消毒循环。', 'zh-Hant': '- 補充宣傳冊。\n- 檢查明日首診椅位準備。\n- 記錄手機消毒循環。' },
        'memo.starter2.title': { en: 'Insurance wording (gentle)', 'zh-CN': '保险说明（温和版）', 'zh-Hant': '保險說明（溫和版）' },
        'memo.starter2.body': { en: 'We’re happy to help with claim forms — please bring both your HKID copy and insurer card snapshot so we fill the payer box correctly.', 'zh-CN': '我们乐意协助填写索偿表格 — 请带备香港身份证副本及保险卡照片，以便正确填写付款方资料。', 'zh-Hant': '我們樂意協助填寫索償表格 — 請帶備香港身份證副本及保險卡照片，以便正確填寫付款方資料。' },
        'memo.starter3.title': { en: 'Patient running late?', 'zh-CN': '患者迟到？', 'zh-Hant': '病人遲到？' },
        'memo.starter3.body': { en: 'Hi team — ring once, offer reschedule after 15 minutes, note reason in diary comment.', 'zh-CN': '各位 — 致电一次，15 分钟后可建议改期，并于日程备注记录原因。', 'zh-Hant': '各位 — 致電一次，15 分鐘後可建議改期，並於日程備註記錄原因。' },
        'appt.modal.noDoctorsForClinic': { en: '(No doctors for this clinic)', 'zh-CN': '（此诊所暂无医生）', 'zh-Hant': '（此診所暫無醫生）' },
        'con.note.edit': { en: 'Edit', 'zh-CN': '编辑', 'zh-Hant': '編輯' },
        'con.rx.deleteListTitle': { en: 'Delete this saved list', 'zh-CN': '删除此已保存清单', 'zh-Hant': '刪除此已儲存清單' },
        'con.rx.printLbl.title.en': { en: 'Drug Label', 'zh-CN': 'Drug Label', 'zh-Hant': 'Drug Label' },
        'con.rx.printLbl.title.zh': { en: '藥物標籤', 'zh-CN': '藥物標籤', 'zh-Hant': '藥物標籤' },
        'con.rx.printLbl.patNo.en': { en: 'No. ', 'zh-CN': 'No. ', 'zh-Hant': 'No. ' },
        'con.rx.printLbl.patNo.zh': { en: '病人編號：', 'zh-CN': '病人编号：', 'zh-Hant': '病人編號：' },
        'con.rx.printLbl.name.en': { en: 'Name: ', 'zh-CN': 'Name: ', 'zh-Hant': 'Name: ' },
        'con.rx.printLbl.name.zh': { en: '姓名：', 'zh-CN': '姓名：', 'zh-Hant': '姓名：' },
        'con.rx.printLbl.date.en': { en: 'Date: ', 'zh-CN': 'Date: ', 'zh-Hant': 'Date: ' },
        'con.rx.printLbl.date.zh': { en: '日期：', 'zh-CN': '日期：', 'zh-Hant': '日期：' },
        'con.rx.printLbl.intake.en': { en: 'Intake: ', 'zh-CN': 'Intake: ', 'zh-Hant': 'Intake: ' },
        'con.rx.printLbl.intake.zh': { en: '服用備註：', 'zh-CN': '服用备注：', 'zh-Hant': '服用備註：' },
        'con.rx.printLbl.remarks.en': { en: 'Caution: ', 'zh-CN': 'Caution: ', 'zh-Hant': 'Caution: ' },
        'con.rx.printLbl.remarks.zh': { en: '備註：', 'zh-CN': '备注：', 'zh-Hant': '備註：' },
        'con.rx.printLbl.freq.en': { en: 'Freq: ', 'zh-CN': 'Freq: ', 'zh-Hant': 'Freq: ' },
        'con.rx.printLbl.freq.zh': { en: '服用頻率：', 'zh-CN': '服用频率：', 'zh-Hant': '服用頻率：' },
        'con.rx.printLbl.duration.en': { en: 'Duration: ', 'zh-CN': 'Duration: ', 'zh-Hant': 'Duration: ' },
        'con.rx.printLbl.duration.zh': { en: '療程：', 'zh-CN': '疗程：', 'zh-Hant': '療程：' },
        'con.rx.printLbl.qty.en': { en: 'Qty: ', 'zh-CN': 'Qty: ', 'zh-Hant': 'Qty: ' },
        'con.rx.printLbl.qty.zh': { en: '數量：', 'zh-CN': '数量：', 'zh-Hant': '數量：' },
        'con.rx.printLbl.doctor.en': { en: 'Dr. ', 'zh-CN': 'Dr. ', 'zh-Hant': 'Dr. ' },
        'con.rx.printLbl.doctor.zh': { en: '醫生：', 'zh-CN': '医生：', 'zh-Hant': '醫生：' },
        'con.rx.printLbl.tel.en': { en: 'Tel: ', 'zh-CN': 'Tel: ', 'zh-Hant': 'Tel: ' },
        'con.rx.printLbl.tel.zh': { en: '電話：', 'zh-CN': '电话：', 'zh-Hant': '電話：' },
        'ai.sex.male': { en: 'Male', 'zh-CN': '男', 'zh-Hant': '男' },
        'ai.sex.female': { en: 'Female', 'zh-CN': '女', 'zh-Hant': '女' },
        'ai.name.there': { en: 'there', 'zh-CN': '您', 'zh-Hant': '您' },
        'ai.clinicFallback': { en: 'Joyful Smile Clinic', 'zh-CN': '乐意牙科', 'zh-Hant': '樂意牙科' },
        'appt.walkinRemarksPhone': { en: 'Ph: {PHONE}', 'zh-CN': '电话：{PHONE}', 'zh-Hant': '電話：{PHONE}' },
        'appt.walkinRemarksAppend': { en: ' | Ph: {PHONE}', 'zh-CN': ' | 电话：{PHONE}', 'zh-Hant': ' | 電話：{PHONE}' },
        'ai.template.birth.festive_offerspot.label': { en: 'Festive offer spot', 'zh-CN': '节庆促销位', 'zh-Hant': '節慶促銷位' },
        'ai.template.birth.festive_offerspot.body': {
            en: '[Staff note] Occasion warm birthday greeting with space for promo.\nAdd at end: Mention March hygiene weekday slots if booked before month-end.\nTone: Celebrate patient loyalty; HK English.\nPatient first name: {{first}}',
            'zh-CN': '[员工提示] 温馨生日问候，留空位可加优惠。\n结尾可加：若于月底前预约可享三月洗牙平日时段。\n语气：庆祝患者忠诚；港式英语风格。\n患者名字：{{first}}',
            'zh-Hant': '[員工提示] 溫馨生日問候，留空位可加優惠。\n結尾可加：若於月底前預約可享三月洗牙平日時段。\n語氣：慶祝病人忠誠；港式英語風格。\n病人名字：{{first}}'
        },
        'ai.template.birth.sms_short_sweet.label': { en: 'SMS short & sweet', 'zh-CN': '短信简短温馨', 'zh-Hant': '短訊簡短溫馨' },
        'ai.template.birth.sms_short_sweet.body': {
            en: '[Format] Two short paragraphs max (~320 chars).\nHappy birthday {{first}} from {{clinic}}—thank you for trusting us.\nTiny invite to ping us for preventive care scheduling.\n',
            'zh-CN': '[格式] 最多两段短段落（约 320 字）。\n{{first}}，{{clinic}} 祝您生日快乐——感谢信任。\n轻轻邀请联络我们安排预防护理。\n',
            'zh-Hant': '[格式] 最多兩段短段落（約 320 字）。\n{{first}}，{{clinic}} 祝您生日快樂——感謝信任。\n輕輕邀請聯絡我們安排預防護理。\n'
        },
        'ai.template.birth.bilingual_hint.label': { en: 'Bilingual hint', 'zh-CN': '双语提示', 'zh-Hant': '雙語提示' },
        'ai.template.birth.bilingual_hint.body': {
            en: '{{first}}, warm birthday wishes.\n(Optional second line zh-HK cue if bilingual)\nWarmly,\n{{clinic}} Team',
            'zh-CN': '{{first}}，温馨生日祝福。\n（如需双语可加第二行繁体提示）\n此致\n{{clinic}} 团队',
            'zh-Hant': '{{first}}，溫馨生日祝福。\n（如需雙語可加第二行繁體提示）\n此致\n{{clinic}} 團隊'
        },
        'ai.template.birth.long_email.label': { en: 'Long email', 'zh-CN': '长邮件', 'zh-Hant': '長郵件' },
        'ai.template.birth.long_email.body': {
            en: '{{first}},\nWe hope your special day overflows with smiles and comfort.\nWe appreciate your loyalty to {{clinic}}.\nIf you\'d ever like weekday hygiene timings, reception can quietly suggest options.\n\nKind regards,\n{{clinic}}',
            'zh-CN': '{{first}}，\n愿您今天充满笑容与舒适。\n感谢您对 {{clinic}} 的信任。\n如需平日洗牙时段，前台可悄悄为您建议。\n\n此致\n{{clinic}}',
            'zh-Hant': '{{first}}，\n願您今天充滿笑容與舒適。\n感謝您對 {{clinic}} 的信任。\n如需平日洗牙時段，前台可悄悄為您建議。\n\n此致\n{{clinic}}'
        },
        'ai.template.recall.hygiene_standard.label': { en: 'Hygiene standard', 'zh-CN': '洁牙标准', 'zh-Hant': '潔牙標準' },
        'ai.template.recall.hygiene_standard.body': {
            en: '{{first}}, gentle reminder preventive hygiene helps protect gums enamel long term {{clinic}} happy reserve calm slot Tuesdays Thursdays afternoons if helpful.\nTone: reassuring no pressure HK English.',
            'zh-CN': '{{first}}，温馨提醒：预防性洁牙有助长期保护牙龈牙釉质。{{clinic}} 乐意为您预留周二、周四下午较安静时段。\n语气：安心、不施压、港式英语。',
            'zh-Hant': '{{first}}，溫馨提醒：預防性潔牙有助長期保護牙齦牙釉質。{{clinic}} 樂意為您預留周二、周四下午較安靜時段。\n語氣：安心、不施壓、港式英語。'
        },
        'ai.template.recall.treatment_followup.label': { en: 'Treatment follow-up', 'zh-CN': '治疗跟进', 'zh-Hant': '治療跟進' },
        'ai.template.recall.treatment_followup.body': {
            en: '{{first}}, checking kindly if ready continue planned treatment steps—we move at pace comfortable explain anything unclear anytime {{clinic}}.',
            'zh-CN': '{{first}}，温馨查询是否准备继续计划中的治疗步骤——我们按您舒适的节奏进行，随时解释不清楚之处 {{clinic}}。',
            'zh-Hant': '{{first}}，溫馨查詢是否準備繼續計劃中的治療步驟——我們按您舒適的節奏進行，隨時解釋不清楚之處 {{clinic}}。'
        },
        'ai.template.recall.sms_nudge_narrow.label': { en: 'SMS narrow nudge', 'zh-CN': '短信简短提醒', 'zh-Hant': '短訊簡短提醒' },
        'ai.template.recall.sms_nudge_narrow.body': {
            en: '{{first}}, quick polite nudge hygienist visit overdue friendly reply reschedule {{clinic}} thanks.',
            'zh-CN': '{{first}}，简短礼貌提醒洗牙已逾期，欢迎回复改期 {{clinic}}，谢谢。',
            'zh-Hant': '{{first}}，簡短禮貌提醒洗牙已逾期，歡迎回覆改期 {{clinic}}，謝謝。'
        },
        'ai.template.recall.postop_comfort.label': { en: 'Post-op comfort', 'zh-CN': '术后关怀', 'zh-Hant': '術後關懷' },
        'ai.template.recall.postop_comfort.body': {
            en: '{{first}}, wellbeing check recent visit—tell us settles comfortably—we stand by anytime {{clinic}}.',
            'zh-CN': '{{first}}，关心您最近就诊后的状况——请告知是否舒适——我们随时在您身边 {{clinic}}。',
            'zh-Hant': '{{first}}，關心您最近就診後的狀況——請告知是否舒適——我們隨時在您身邊 {{clinic}}。'
        },
        'ai.demo.letter.dear': { en: 'Dear {NAME},', 'zh-CN': '亲爱的 {NAME}：', 'zh-Hant': '親愛的 {NAME}：' },
        'ai.demo.letter.happyBirth': { en: 'Happy Birthday from {CLINIC}!', 'zh-CN': '{CLINIC} 祝您生日快乐！', 'zh-Hant': '{CLINIC} 祝您生日快樂！' },
        'ai.demo.letter.withCare': { en: 'With care,', 'zh-CN': '此致', 'zh-Hant': '此致' },
        'ai.demo.letter.kindRegards': { en: 'Kind regards,', 'zh-CN': '敬祝', 'zh-Hant': '敬祝' },
        'ai.demo.email.subjectBirth': { en: 'Birthday greetings', 'zh-CN': '生日问候', 'zh-Hant': '生日問候' },
        'ai.demo.email.subjectRecall': { en: 'Dental recall reminder', 'zh-CN': '牙科复诊提醒', 'zh-Hant': '牙科覆診提醒' },
        'ai.demo.birth.warmProf.0': { en: 'Wishing you a wonderful birthday filled with smiles.', 'zh-CN': '祝您生日快乐，笑容满面。', 'zh-Hant': '祝您生日快樂，笑容滿面。' },
        'ai.demo.birth.warmProf.1': { en: 'We hope this year keeps you confident and comfortable every day.', 'zh-CN': '愿新的一年每天都自信舒适。', 'zh-Hant': '願新的一年每天都自信舒適。' },
        'ai.demo.birth.warmProf.2': { en: 'Thank you for trusting us with your dental health — warm regards from everyone here.', 'zh-CN': '感谢您信任我们的牙科护理——全体同仁致意。', 'zh-Hant': '感謝您信任我們的牙科護理——全體同仁致意。' },
        'ai.demo.birth.festive.0': { en: '🎉 Happy Birthday! Celebrate with laughter and treats.', 'zh-CN': '🎉 生日快乐！愿欢笑与甜蜜相伴。', 'zh-Hant': '🎉 生日快樂！願歡笑與甜蜜相伴。' },
        'ai.demo.birth.festive.1': { en: 'We’re cheering for your healthiest, happiest smile year yet.', 'zh-CN': '我们为您最健康、最灿烂的笑容加油。', 'zh-Hant': '我們為您最健康、最燦爛的笑容加油。' },
        'ai.demo.birth.minimal.0': { en: 'Happy birthday from all of us.', 'zh-CN': '我们全体祝您生日快乐。', 'zh-Hant': '我們全體祝您生日快樂。' },
        'ai.demo.birth.minimal.1': { en: 'Warm wishes — here anytime for preventive care bookings.', 'zh-CN': '温馨祝福——随时欢迎预约预防护理。', 'zh-Hant': '溫馨祝福——隨時歡迎預約預防護理。' },
        'ai.demo.recall.checkup.warmProf.0': { en: 'Preventive hygiene helps protect enamel long term.', 'zh-CN': '预防性洁牙有助长期保护牙釉质。', 'zh-Hant': '預防性潔牙有助長期保護牙釉質。' },
        'ai.demo.recall.checkup.warmProf.1': { en: 'We can whisper-book a calm hygienist slot.', 'zh-CN': '我们可为您悄悄预留较安静的洁牙时段。', 'zh-Hant': '我們可為您悄悄預留較安靜的潔牙時段。' },
        'ai.demo.recall.checkup.gentle.0': { en: 'Friendly nudge for upcoming preventive timing.', 'zh-CN': '温馨提醒即将到来的预防护理时间。', 'zh-Hant': '溫馨提醒即將到來的預防護理時間。' },
        'ai.demo.recall.checkup.gentle.1': { en: 'No pressure — reply anytime.', 'zh-CN': '不设压力——随时回复即可。', 'zh-Hant': '不設壓力——隨時回覆即可。' },
        'ai.demo.recall.checkup.concise.0': { en: 'Time for preventive care.', 'zh-CN': '是时候做预防护理了。', 'zh-Hant': '是時候做預防護理了。' },
        'ai.demo.recall.checkup.concise.1': { en: 'SMS us for quick booking.', 'zh-CN': '短信我们快速预约。', 'zh-Hant': '短訊我們快速預約。' },
        'ai.demo.recall.incompleteTx.warmProf.0': { en: 'Thoughtful update on unfinished treatment—we’ll finish steps patiently.', 'zh-CN': '关于未完成治疗的贴心跟进——我们将耐心完成每一步。', 'zh-Hant': '關於未完成治療的貼心跟進——我們將耐心完成每一步。' },
        'ai.demo.recall.incompleteTx.warmProf.1': { en: 'Whenever ready.', 'zh-CN': '您准备好时随时联系。', 'zh-Hant': '您準備好時隨時聯絡。' },
        'ai.demo.recall.incompleteTx.gentle.0': { en: 'Continuing care avoids small issues layering—no hurry.', 'zh-CN': '持续护理可避免小问题累积——不必着急。', 'zh-Hant': '持續護理可避免小問題累積——不必著急。' },
        'ai.demo.recall.incompleteTx.gentle.1': { en: 'Ask questions anytime.', 'zh-CN': '随时欢迎提问。', 'zh-Hant': '隨時歡迎提問。' },
        'ai.demo.recall.incompleteTx.concise.0': { en: 'Plan reminder concise.', 'zh-CN': '简短治疗计划提醒。', 'zh-Hant': '簡短治療計劃提醒。' },
        'ai.demo.recall.incompleteTx.concise.1': { en: 'Text when ready.', 'zh-CN': '准备好时短信我们。', 'zh-Hant': '準備好時短訊我們。' },
        'ai.demo.recall.reviewFollowup.warmProf.0': { en: 'Checking comfort after recent visit.', 'zh-CN': '关心您最近就诊后的舒适度。', 'zh-Hant': '關心您最近就診後的舒適度。' },
        'ai.demo.recall.reviewFollowup.warmProf.1': { en: 'Tell us if anything unfamiliar.', 'zh-CN': '如有任何异常请告知。', 'zh-Hant': '如有任何異常請告知。' },
        'ai.demo.recall.reviewFollowup.gentle.0': { en: 'Comfort check—reply if sensations odd.', 'zh-CN': '舒适度跟进——如有异样请回复。', 'zh-Hant': '舒適度跟進——如有異樣請回覆。' },
        'ai.demo.recall.reviewFollowup.gentle.1': { en: 'We’re reachable.', 'zh-CN': '我们随时可联系。', 'zh-Hant': '我們隨時可聯絡。' },
        'ai.demo.recall.reviewFollowup.concise.0': { en: 'Post-op check quick.', 'zh-CN': '术后快速跟进。', 'zh-Hant': '術後快速跟進。' },
        'ai.demo.recall.reviewFollowup.concise.1': { en: 'Reply if concern.', 'zh-CN': '如有顾虑请回复。', 'zh-Hant': '如有顧慮請回覆。' },
        'ai.demo.recall.custom.warmProf.0': { en: 'Courteous reminder outreach from ', 'zh-CN': '来自 ', 'zh-Hant': '來自 ' },
        'ai.demo.recall.custom.warmProf.1': { en: '', 'zh-CN': '', 'zh-Hant': '' },
        'ai.demo.recall.custom.gentle.0': { en: 'Gentle follow-up ', 'zh-CN': '温和跟进 ', 'zh-Hant': '溫和跟進 ' },
        'ai.demo.recall.custom.gentle.1': { en: '', 'zh-CN': '', 'zh-Hant': '' },
        'ai.demo.recall.custom.concise.0': { en: 'Note from ', 'zh-CN': '提醒来自 ', 'zh-Hant': '提醒來自 ' },
        'ai.demo.recall.custom.concise.1': { en: '', 'zh-CN': '', 'zh-Hant': '' },
        'cfg.print.paperCustom': { en: 'Custom', 'zh-CN': '自定义', 'zh-Hant': '自訂' },

        // ── Quick-Launch Dock ──────────────────────────────────
        'ql.toggle':        { en: 'Quick Launch',        'zh-CN': '快速启动',    'zh-Hant': '快速啟動' },
        'ql.patients':      { en: 'Patients',            'zh-CN': '患者',        'zh-Hant': '病人' },
        'ql.newAppt':       { en: 'New Appointment',     'zh-CN': '新预约',      'zh-Hant': '新預約' },
        'ql.currentQueue':  { en: 'Current Queue',       'zh-CN': '当前队列',    'zh-Hant': '目前隊列' },
        'ql.queueActions':  { en: 'Queue Actions',       'zh-CN': '队列操作',    'zh-Hant': '隊列操作' },
        'ql.xrays':         { en: 'X-Rays',              'zh-CN': 'X光',         'zh-Hant': 'X光' },
        'ql.needQueueSelection': {
            en: 'Select a row in the Appointment queue first.',
            'zh-CN': '请先在预约模块的队列中选择一行。',
            'zh-Hant': '請先在預約模組的隊列中選擇一行。'
        },
        'ql.checkIn':       { en: 'Check In',            'zh-CN': '签到',        'zh-Hant': '簽到' },
        'ql.apptRecords':   { en: 'Appt Records',        'zh-CN': '预约记录',    'zh-Hant': '預約紀錄' },
        'ql.consultation':  { en: 'Consultation',        'zh-CN': '诊症',        'zh-Hant': '診症' },
        'ql.prescriptions': { en: 'Prescriptions',       'zh-CN': '处方',        'zh-Hant': '處方' },
        'ql.addPayment':    { en: 'Add Payment',         'zh-CN': '付款',        'zh-Hant': '付款' },
        'ql.broadcast':     { en: 'Broadcast Chat',   'zh-CN': '广播聊天',  'zh-Hant': '廣播聊天' },
        'ql.needPatient':   {
            en: 'Please select a patient in Consultation first.',
            'zh-CN': '请先在诊症页面选择患者。',
            'zh-Hant': '請先在診症頁面選擇病人。'
        },
        'login.softwareName': {
            en: '<span class="banana-brand">🍌 Banana Clinic Manager</span>',
            'zh-CN': '<span class="banana-brand">🍌 香蕉診所管理系統</span>',
            'zh-Hant': '<span class="banana-brand">🍌 香蕉診所管理系統</span>'
        },

        // ── File Transfer (clinic Fast Pass) ───────────────────
        'filexfer.intro': {
            en: 'Send a file to another Banana clinic. Fast Pass leaves a 3-day code (up to 5 GB). Direct needs both sides online and stores nothing. For zips: use Fast Pass at any size, or Direct only under 500 MB — a larger Direct zip on Windows can look valid but fail to unzip.',
            'zh-CN': '向另一间香蕉诊所发送文件。Fast Pass 留下 3 天代码（最大 5 GB）。直传需双方在线且不落地存储。压缩包请用 Fast Pass（不限大小），或仅对 500 MB 以下用直传 — Windows 上更大的直传压缩包可能看起来像 zip 但解压失败。',
            'zh-Hant': '向另一間香蕉診所發送檔案。Fast Pass 留下 3 天代碼（最大 5 GB）。直傳需雙方在線且不落地儲存。壓縮檔請用 Fast Pass（不限大小），或僅對 500 MB 以下用直傳 — Windows 上更大的直傳壓縮檔可能看起來像 zip 但解壓失敗。'
        },
        'filexfer.modePass': { en: 'Fast Pass (3 days)', 'zh-CN': 'Fast Pass（3 天）', 'zh-Hant': 'Fast Pass（3 天）' },
        'filexfer.modeDirect': { en: 'Direct (live)', 'zh-CN': '直传（实时）', 'zh-Hant': '直傳（即時）' },
        'filexfer.modePassSub': {
            en: 'Stored in the clinic bucket. Download any time within 3 days.',
            'zh-CN': '存入诊所云盘，3 天内随时下载。',
            'zh-Hant': '存入診所雲端，3 天內隨時下載。'
        },
        'filexfer.modeDirectSub': {
            en: 'Both clinics stay on this page. Nothing is stored.',
            'zh-CN': '双方保持此页打开。文件不落地。',
            'zh-Hant': '雙方保持此頁開啟。檔案不落地。'
        },
        'filexfer.dropTitle': {
            en: 'Drop a file here, or click to choose',
            'zh-CN': '拖放文件到此处，或点击选择',
            'zh-Hant': '拖放檔案到此處，或點擊選擇'
        },
        'filexfer.modePassHint': {
            en: 'Uploads to the clinic bucket in 6 MB pieces, up to 5 GB. The other clinic streams it from the bucket onto disk — nothing is kept in the browser.',
            'zh-CN': '按 6 MB 分片上传到诊所云盘，最大 5 GB。对方从云盘直接写入磁盘，浏览器不缓存整份文件。',
            'zh-Hant': '按 6 MB 分片上傳到診所雲端，最大 5 GB。對方從雲端直接寫入磁碟，瀏覽器不快取整份檔案。'
        },
        'filexfer.modeDirectHint': {
            en: 'Nothing is stored. Both clinics must keep this page open until it finishes. Direct zips under 500 MB unzip normally. Over 500 MB, Windows saves via the folder picker and the zip can look valid but fail to unzip — use Fast Pass instead.',
            'zh-CN': '文件不落地。双方必须保持此页打开直到传完。500 MB 以下的直传压缩包可正常解压。超过 500 MB 时 Windows 会用文件夹选择器保存，压缩包可能看起来像 zip 但解压失败 — 请改用 Fast Pass。',
            'zh-Hant': '檔案不落地。雙方必須保持此頁開啟直到傳完。500 MB 以下的直傳壓縮檔可正常解壓。超過 500 MB 時 Windows 會用資料夾選擇器儲存，壓縮檔可能看起來像 zip 但解壓失敗 — 請改用 Fast Pass。'
        },
        'filexfer.sendDirectBtn': { en: 'Start live transfer', 'zh-CN': '开始直传', 'zh-Hant': '開始直傳' },
        'filexfer.liveWait': {
            en: 'Waiting for the other clinic. Keep this page open and give them this code.',
            'zh-CN': '正在等待对方。请保持此页打开，并把此代码告知对方。',
            'zh-Hant': '正在等待對方。請保持此頁開啟，並把此代碼告知對方。'
        },
        'filexfer.liveCancel': { en: 'Cancel live transfer', 'zh-CN': '取消直传', 'zh-Hant': '取消直傳' },
        'filexfer.liveConnecting': { en: 'Connecting…', 'zh-CN': '正在连接…', 'zh-Hant': '正在連線…' },
        'filexfer.liveSending': { en: 'Sending directly… {PCT}%', 'zh-CN': '正在直传… {PCT}%', 'zh-Hant': '正在直傳… {PCT}%' },
        'filexfer.liveReceiving': { en: 'Receiving directly… {PCT}%', 'zh-CN': '正在接收直传… {PCT}%', 'zh-Hant': '正在接收直傳… {PCT}%' },
        'filexfer.liveDone': { en: 'Direct transfer finished. The file was not stored on the server.', 'zh-CN': '直传完成。文件未保存在服务器。', 'zh-Hant': '直傳完成。檔案未保存在伺服器。' },
        'filexfer.liveRecvDone': { en: 'File received. It was not stored on the server.', 'zh-CN': '已收到文件。未保存在服务器。', 'zh-Hant': '已收到檔案。未保存在伺服器。' },
        'filexfer.liveFail': {
            en: 'Could not open a direct path (clinic network). Use Fast Pass instead.',
            'zh-CN': '无法建立直传（诊所网络限制）。请改用 Fast Pass。',
            'zh-Hant': '無法建立直傳（診所網路限制）。請改用 Fast Pass。'
        },
        'filexfer.liveFailUpload': {
            en: 'Direct path blocked by the clinic network. Uploading as Fast Pass with the same code…',
            'zh-CN': '直传被诊所网络拦住。正在用同一代码改传 Fast Pass…',
            'zh-Hant': '直傳被診所網路攔住。正在用同一代碼改傳 Fast Pass…'
        },
        'filexfer.liveFailSaved': {
            en: 'Direct path was blocked. File saved as Fast Pass — same code, valid 3 days.',
            'zh-CN': '直传未通。文件已改存为 Fast Pass，代码不变，有效 3 天。',
            'zh-Hant': '直傳未通。檔案已改存為 Fast Pass，代碼不變，有效 3 天。'
        },
        'filexfer.liveFailNoPass': {
            en: 'Direct transfer stopped. This file is over 5 GB, so it was not saved as a Fast Pass. Keep both pages open and try Direct again.',
            'zh-CN': '直传已中断。文件超过 5 GB，无法改存为 Fast Pass。请双方保持页面打开后重新直传。',
            'zh-Hant': '直傳已中斷。檔案超過 5 GB，無法改存為 Fast Pass。請雙方保持頁面開啟後重新直傳。'
        },
        'filexfer.liveSave': {
            en: 'Choose where to save',
            'zh-CN': '选择保存位置',
            'zh-Hant': '選擇儲存位置'
        },
        'filexfer.liveSaveHint': {
            en: 'This file is over 500 MB. Choose where to save it, then keep this page open until the transfer finishes.',
            'zh-CN': '此文件超过 500 MB。请选择保存位置，并保持此页打开直到传完。',
            'zh-Hant': '此檔案超過 500 MB。請選擇儲存位置，並保持此頁開啟直到傳完。'
        },
        'filexfer.needDisk': {
            en: 'Files over 500 MB need Chrome or Edge so they can be written to disk while both clinics stay online.',
            'zh-CN': '超过 500 MB 的文件需要 Chrome 或 Edge，才能在双方在线时直接写入磁盘。',
            'zh-Hant': '超過 500 MB 的檔案需要 Chrome 或 Edge，才能在雙方在線時直接寫入磁碟。'
        },
        'filexfer.needDiskSave': {
            en: 'Fast Pass saves from the clinic bucket to a file you choose. Open Banana in Chrome or Edge, then pick a folder in the save window.',
            'zh-CN': 'Fast Pass 从诊所云盘直接存到你选择的文件。请用 Chrome 或 Edge 打开香蕉系统，并在保存窗口中选择位置。',
            'zh-Hant': 'Fast Pass 從診所雲端直接存到你選擇的檔案。請用 Chrome 或 Edge 開啟香蕉系統，並在儲存視窗中選擇位置。'
        },
        'filexfer.liveFailLookup': {
            en: 'Direct path failed. Checking for a Fast Pass…',
            'zh-CN': '直传失败。正在查找 Fast Pass…',
            'zh-Hant': '直傳失敗。正在查找 Fast Pass…'
        },
        'filexfer.liveNeedRt': {
            en: 'Live transfer needs the same realtime connection as clinic sync. Check the network and try again, or use Fast Pass.',
            'zh-CN': '直传需要与诊所同步相同的实时连接。请检查网络后重试，或改用 Fast Pass。',
            'zh-Hant': '直傳需要與診所同步相同的即時連線。請檢查網路後重試，或改用 Fast Pass。'
        },
        'filexfer.liveLooking': { en: 'Looking for a live sender…', 'zh-CN': '正在查找在线发送方…', 'zh-Hant': '正在查找在線發送方…' },
        'filexfer.recvHint': {
            en: 'Same code for live transfer or a 3-day Fast Pass. Live connects first if the sender is waiting.',
            'zh-CN': '直传与 Fast Pass 使用同一格式代码。若发送方正在等待，会先尝试直传。',
            'zh-Hant': '直傳與 Fast Pass 使用同一格式代碼。若發送方正在等待，會先嘗試直傳。'
        },
        'filexfer.needWebrtc': {
            en: 'This browser cannot do a direct transfer. Use Fast Pass, or open Banana in Chrome/Edge.',
            'zh-CN': '此浏览器无法直传。请改用 Fast Pass，或用 Chrome/Edge 打开香蕉系统。',
            'zh-Hant': '此瀏覽器無法直傳。請改用 Fast Pass，或用 Chrome/Edge 打開香蕉系統。'
        },
        'filexfer.tabSend': { en: 'Send', 'zh-CN': '发送', 'zh-Hant': '發送' },
        'filexfer.tabReceive': { en: 'Receive', 'zh-CN': '接收', 'zh-Hant': '接收' },
        'filexfer.tabMine': { en: 'My passes', 'zh-CN': '我的传送', 'zh-Hant': '我的傳送' },
        'filexfer.file': { en: 'File', 'zh-CN': '文件', 'zh-Hant': '檔案' },
        'filexfer.fileHint': {
            en: 'One file, up to 5 GB. It is stored in the clinic bucket, not in this browser.',
            'zh-CN': '单个文件，最大 5 GB。存入诊所云盘，不占用本机浏览器缓存。',
            'zh-Hant': '單個檔案，最大 5 GB。存入診所雲端，不佔用本機瀏覽器快取。'
        },
        'filexfer.fileHintDirect': {
            en: 'One file, no size limit. Both clinics must stay on this page until it finishes.',
            'zh-CN': '单个文件，不限大小。双方必须保持此页打开直到传完。',
            'zh-Hant': '單個檔案，不限大小。雙方必須保持此頁開啟直到傳完。'
        },
        'filexfer.dest': { en: 'Destination clinic', 'zh-CN': '目标诊所', 'zh-Hant': '目標診所' },
        'filexfer.destAny': { en: 'Any Banana clinic', 'zh-CN': '任一香蕉诊所', 'zh-Hant': '任一香蕉診所' },
        'filexfer.note': { en: 'Note (optional)', 'zh-CN': '备注（可选）', 'zh-Hant': '備註（可選）' },
        'filexfer.notePh': { en: 'e.g. CBCT for tomorrow AM', 'zh-CN': '例如：明天上午的 CBCT', 'zh-Hant': '例如：明天上午的 CBCT' },
        'filexfer.sendBtn': { en: 'Create Fast Pass', 'zh-CN': '建立 Fast Pass', 'zh-Hant': '建立 Fast Pass' },
        'filexfer.sending': { en: 'Uploading… {PCT}%', 'zh-CN': '上传中… {PCT}%', 'zh-Hant': '上傳中… {PCT}%' },
        'filexfer.waitOtherTab': {
            en: 'You can open another Banana page and keep working. Leave this tab running until the bar finishes.',
            'zh-CN': '可以另开一个香蕉页面继续工作。请让此页保持运行直到进度条走完。',
            'zh-Hant': '可以另開一個香蕉頁面繼續工作。請讓此頁保持運行直到進度條走完。'
        },
        'filexfer.waitChromeSave': {
            en: 'You can open another Banana page and keep working. Leave this tab running. Unzip the file from Chrome’s download bar (usually Downloads) — not an older copy from a previous Save-as dialog.',
            'zh-CN': '可以另开一个香蕉页面继续工作。请让此页保持运行。请解压 Chrome 下载条里的那个文件（通常在“下载”文件夹），不要解压以前“另存为”留下的旧文件。',
            'zh-Hant': '可以另開一個香蕉頁面繼續工作。請讓此頁保持運行。請解壓 Chrome 下載列裡的那個檔案（通常在「下載」資料夾），不要解壓以前「另存為」留下的舊檔。'
        },
        'filexfer.chromeSaving': {
            en: 'Chrome is saving the file with its download bar. Wait until that bar finishes, then unzip that file.',
            'zh-CN': 'Chrome 正在用下载条保存文件。请等下载条走完，再解压那个文件。',
            'zh-Hant': 'Chrome 正在用下載列儲存檔案。請等下載列走完，再解壓那個檔案。'
        },
        'filexfer.finalizing': {
            en: 'Confirming the last chunk with the server…',
            'zh-CN': '正在向服务器确认最后一块…',
            'zh-Hant': '正在向伺服器確認最後一塊…'
        },
        'filexfer.savingCode': { en: 'Creating Fast Pass code…', 'zh-CN': '正在建立 Fast Pass 代码…', 'zh-Hant': '正在建立 Fast Pass 代碼…' },
        'filexfer.sendOk': { en: 'Fast Pass created. Tell the other clinic this code.', 'zh-CN': 'Fast Pass 已建立。请把此代码告知对方诊所。', 'zh-Hant': 'Fast Pass 已建立。請把此代碼告知對方診所。' },
        'filexfer.copy': { en: 'Copy code', 'zh-CN': '复制代码', 'zh-Hant': '複製代碼' },
        'filexfer.copied': { en: 'Copied', 'zh-CN': '已复制', 'zh-Hant': '已複製' },
        'filexfer.expires': { en: 'Expires {WHEN}', 'zh-CN': '于 {WHEN} 失效', 'zh-Hant': '於 {WHEN} 失效' },
        'filexfer.needFile': { en: 'Please choose a file.', 'zh-CN': '请选择文件。', 'zh-Hant': '請選擇檔案。' },
        'filexfer.tooBig': {
            en: 'Fast Pass allows up to 5 GB. For a larger file, choose Direct and keep both clinics on this page.',
            'zh-CN': 'Fast Pass 最大 5 GB。更大的文件请改用直传，并让双方保持此页打开。',
            'zh-Hant': 'Fast Pass 最大 5 GB。更大的檔案請改用直傳，並讓雙方保持此頁開啟。'
        },
        'filexfer.needLogin': { en: 'Please log in before sending or receiving files.', 'zh-CN': '请先登录再传送或接收文件。', 'zh-Hant': '請先登入再傳送或接收檔案。' },
        'filexfer.code': { en: 'Fast Pass code', 'zh-CN': 'Fast Pass 代码', 'zh-Hant': 'Fast Pass 代碼' },
        'filexfer.codePh': { en: 'XXXX', 'zh-CN': 'XXXX', 'zh-Hant': 'XXXX' },
        'filexfer.lookup': { en: 'Look up', 'zh-CN': '查找', 'zh-Hant': '查找' },
        'filexfer.download': { en: 'Download', 'zh-CN': '下载', 'zh-Hant': '下載' },
        'filexfer.downloading': { en: 'Downloading… {PCT}%', 'zh-CN': '下载中… {PCT}%', 'zh-Hant': '下載中… {PCT}%' },
        'filexfer.downloadingBusy': {
            en: 'Downloading… please keep this page open.',
            'zh-CN': '下载中… 请保持此页打开。',
            'zh-Hant': '下載中… 請保持此頁開啟。'
        },
        'filexfer.downloadOk': { en: 'Download completed.', 'zh-CN': '下载完成。', 'zh-Hant': '下載完成。' },
        'filexfer.notFound': { en: 'No matching Fast Pass, or it has expired.', 'zh-CN': '没有对应的 Fast Pass，或已失效。', 'zh-Hant': '沒有對應的 Fast Pass，或已失效。' },
        'filexfer.wrongClinic': {
            en: 'This pass is locked to {CLINIC}. Switch working clinic, or ask the sender for a new pass.',
            'zh-CN': '此传送仅限 {CLINIC}。请切换工作诊所，或请发送方重发。',
            'zh-Hant': '此傳送僅限 {CLINIC}。請切換工作診所，或請發送方重發。'
        },
        'filexfer.expired': { en: 'This Fast Pass has expired.', 'zh-CN': '此 Fast Pass 已失效。', 'zh-Hant': '此 Fast Pass 已失效。' },
        'filexfer.from': { en: 'From {CLINIC}', 'zh-CN': '来自 {CLINIC}', 'zh-Hant': '來自 {CLINIC}' },
        'filexfer.size': { en: '{SIZE}', 'zh-CN': '{SIZE}', 'zh-Hant': '{SIZE}' },
        'filexfer.mineEmpty': { en: 'No active Fast Passes from this clinic.', 'zh-CN': '此诊所暂无有效 Fast Pass。', 'zh-Hant': '此診所暫無有效 Fast Pass。' },
        'filexfer.delete': { en: 'Delete now', 'zh-CN': '立即删除', 'zh-Hant': '立即刪除' },
        'filexfer.deleted': { en: 'Deleted.', 'zh-CN': '已删除。', 'zh-Hant': '已刪除。' },
        'filexfer.fail': { en: 'Could not complete: {MSG}', 'zh-CN': '无法完成：{MSG}', 'zh-Hant': '無法完成：{MSG}' },
        'filexfer.setup': {
            en: 'File Transfer needs a one-time Supabase setup. Run clinic_file_passes.sql in the SQL Editor, then try again.',
            'zh-CN': '文件传送需在 Supabase 执行一次设置。请在 SQL 编辑器运行 clinic_file_passes.sql 后再试。',
            'zh-Hant': '檔案傳送需在 Supabase 執行一次設定。請在 SQL 編輯器執行 clinic_file_passes.sql 後再試。'
        },
        'filexfer.refresh': { en: 'Refresh', 'zh-CN': '刷新', 'zh-Hant': '重新整理' },
        'filexfer.sendAnother': { en: 'Send another', 'zh-CN': '再发一份', 'zh-Hant': '再發一份' },
        'dashboard.card.quotation': { en: 'Price Quotation', 'zh-CN': '报价单', 'zh-Hant': '報價單' },
        'cfg.export.quotations': { en: 'Quotations', 'zh-CN': '报价单', 'zh-Hant': '報價單' },
        'quote.btn': { en: '🧾 Quote', 'zh-CN': '🧾 报价', 'zh-Hant': '🧾 報價' },
        'quote.slotTitle': { en: 'Price quotation for this patient', 'zh-CN': '为此病人报价', 'zh-Hant': '為此病人報價' },
        'quote.title': { en: 'Quotation', 'zh-CN': '报价单', 'zh-Hant': '報價單' },
        'quote.heading': { en: 'Price Quotations', 'zh-CN': '报价单', 'zh-Hant': '報價單' },
        'quote.tagline': { en: 'Quote treatments, compare options, and send accepted work straight to the bill.', 'zh-CN': '报价、比较方案，病人同意后一键转到账单。', 'zh-Hant': '報價、比較方案，病人同意後一鍵轉到賬單。' },
        'quote.forPatient': { en: 'Quotations for {NAME}', 'zh-CN': '{NAME} 的报价单', 'zh-Hant': '{NAME} 的報價單' },
        'quote.back': { en: 'Back', 'zh-CN': '返回', 'zh-Hant': '返回' },
        'quote.allQuotes': { en: 'All quotations', 'zh-CN': '所有报价单', 'zh-Hant': '所有報價單' },
        'quote.new': { en: 'New quotation', 'zh-CN': '新报价单', 'zh-Hant': '新報價單' },
        'quote.newQuote': { en: 'New quotation', 'zh-CN': '新报价单', 'zh-Hant': '新報價單' },
        'quote.newNo': { en: '(new)', 'zh-CN': '（新）', 'zh-Hant': '（新）' },
        'quote.kpiWaiting': { en: 'Awaiting patient’s answer', 'zh-CN': '等待病人回复', 'zh-Hant': '等待病人回覆' },
        'quote.kpiTodo': { en: 'Accepted, not yet billed', 'zh-CN': '已同意、未入账', 'zh-Hant': '已同意、未入賬' },
        'quote.kpiExpiring': { en: 'Expiring within 7 days', 'zh-CN': '7 天内到期', 'zh-Hant': '7 日內到期' },
        'quote.kpiRate': { en: 'Acceptance rate', 'zh-CN': '接受率', 'zh-Hant': '接受率' },
        'quote.kpiCount': { en: '{N} quotation(s)', 'zh-CN': '{N} 张报价单', 'zh-Hant': '{N} 張報價單' },
        'quote.kpiRateSub': { en: '{A} of {B} decided', 'zh-CN': '{B} 张有结果中 {A} 张同意', 'zh-Hant': '{B} 張有結果中 {A} 張同意' },
        'quote.searchPh': { en: 'Search name, number, phone, treatment…', 'zh-CN': '搜索姓名、编号、电话、治疗…', 'zh-Hant': '搜尋姓名、編號、電話、治療…' },
        'quote.all': { en: 'All', 'zh-CN': '全部', 'zh-Hant': '全部' },
        'quote.allPatients': { en: 'Show all patients', 'zh-CN': '显示所有病人', 'zh-Hant': '顯示所有病人' },
        'quote.status.draft': { en: 'Draft', 'zh-CN': '草稿', 'zh-Hant': '草稿' },
        'quote.status.presented': { en: 'Presented', 'zh-CN': '已交病人', 'zh-Hant': '已交病人' },
        'quote.status.accepted': { en: 'Accepted', 'zh-CN': '已同意', 'zh-Hant': '已同意' },
        'quote.status.partly': { en: 'Partly billed', 'zh-CN': '部分入账', 'zh-Hant': '部分入賬' },
        'quote.status.billed': { en: 'Billed', 'zh-CN': '已入账', 'zh-Hant': '已入賬' },
        'quote.status.declined': { en: 'Declined', 'zh-CN': '不接受', 'zh-Hant': '不接受' },
        'quote.status.expired': { en: 'Expired', 'zh-CN': '已过期', 'zh-Hant': '已過期' },
        'quote.emptyTitle': { en: 'No quotations yet', 'zh-CN': '还没有报价单', 'zh-Hant': '還沒有報價單' },
        'quote.emptyBody': { en: 'Create one for a patient or a phone enquiry. Nothing reaches the accounts until you send it to the bill.', 'zh-CN': '可为病人或电话查询报价。转到账单前不会影响账目。', 'zh-Hant': '可為病人或電話查詢報價。轉到賬單前不會影響賬目。' },
        'quote.noMatch': { en: 'Nothing matches', 'zh-CN': '没有符合的结果', 'zh-Hant': '沒有符合的結果' },
        'quote.noMatchBody': { en: 'Try another word or status.', 'zh-CN': '请换个关键字或状态。', 'zh-Hant': '請換個關鍵字或狀態。' },
        'quote.optionCount': { en: '{N} options', 'zh-CN': '{N} 个方案', 'zh-Hant': '{N} 個方案' },
        'quote.setupTitle': { en: 'One-time setup needed to save quotations', 'zh-CN': '保存报价单前需做一次设置', 'zh-Hant': '儲存報價單前需做一次設定' },
        'quote.setupBody': { en: 'Run quotations.sql once in the Supabase SQL Editor. You can already compose, preview, print and download; saving and sending to the bill start after that.', 'zh-CN': '请在 Supabase SQL Editor 运行一次 quotations.sql。现在已可编写、预览、打印和下载；运行后才可保存及转账单。', 'zh-Hant': '請在 Supabase SQL Editor 執行一次 quotations.sql。現在已可編寫、預覽、列印和下載；執行後才可儲存及轉賬單。' },
        'quote.copySql': { en: 'Copy setup SQL', 'zh-CN': '复制设置 SQL', 'zh-Hant': '複製設定 SQL' },
        'quote.checkAgain': { en: 'Check again', 'zh-CN': '重新检查', 'zh-Hant': '重新檢查' },
        'quote.sqlCopied': { en: 'SQL copied. Paste it into the Supabase SQL Editor and press Run.', 'zh-CN': '已复制。请贴到 Supabase SQL Editor 并运行。', 'zh-Hant': '已複製。請貼到 Supabase SQL Editor 並執行。' },
        'quote.sqlManual': { en: 'Could not copy. Open quotations.sql in the app folder and copy it.', 'zh-CN': '无法复制。请打开程序文件夹中的 quotations.sql。', 'zh-Hant': '無法複製。請開啟程式資料夾中的 quotations.sql。' },
        'quote.unsaved': { en: 'Unsaved', 'zh-CN': '未保存', 'zh-Hant': '未儲存' },
        'quote.lockedAccepted': { en: 'Accepted by the patient, so fees are locked. Use Reopen to change them.', 'zh-CN': '病人已同意，费用已锁定。如需更改请按“重新开启”。', 'zh-Hant': '病人已同意，費用已鎖定。如需更改請按「重新開啟」。' },
        'quote.lockedDeclined': { en: 'Declined', 'zh-CN': '病人不接受', 'zh-Hant': '病人不接受' },
        'quote.expiredNote': { en: 'This quotation expired on {DATE}. Extend “Valid until” if the fees still apply.', 'zh-CN': '此报价单已于 {DATE} 过期。如费用仍适用，请延长有效期。', 'zh-Hant': '此報價單已於 {DATE} 過期。如費用仍適用，請延長有效期。' },
        'quote.findPatient': { en: 'Patient', 'zh-CN': '病人', 'zh-Hant': '病人' },
        'quote.findPatientPh': { en: 'Search name, patient no. or phone…', 'zh-CN': '搜索姓名、编号或电话…', 'zh-Hant': '搜尋姓名、編號或電話…' },
        'quote.noPatient': { en: 'No patient found', 'zh-CN': '找不到病人', 'zh-Hant': '找不到病人' },
        'quote.or': { en: 'or', 'zh-CN': '或', 'zh-Hant': '或' },
        'quote.enquiryName': { en: 'Enquiry without a record', 'zh-CN': '未开档案的查询', 'zh-Hant': '未開檔案的查詢' },
        'quote.namePh': { en: 'Name', 'zh-CN': '姓名', 'zh-Hant': '姓名' },
        'quote.phonePh': { en: 'Phone', 'zh-CN': '电话', 'zh-Hant': '電話' },
        'quote.changePatient': { en: 'Change', 'zh-CN': '更换', 'zh-Hant': '更換' },
        'quote.dob': { en: 'Born', 'zh-CN': '出生', 'zh-Hant': '出生' },
        'quote.dentist': { en: 'Dentist', 'zh-CN': '牙医', 'zh-Hant': '牙醫' },
        'quote.pickDentist': { en: '— choose dentist —', 'zh-CN': '— 选择牙医 —', 'zh-Hant': '— 選擇牙醫 —' },
        'quote.date': { en: 'Quote date', 'zh-CN': '报价日期', 'zh-Hant': '報價日期' },
        'quote.validUntil': { en: 'Valid until', 'zh-CN': '有效期至', 'zh-Hant': '有效期至' },
        'quote.days': { en: '{N} days', 'zh-CN': '{N} 天', 'zh-Hant': '{N} 天' },
        'quote.option': { en: 'Option', 'zh-CN': '方案', 'zh-Hant': '方案' },
        'quote.addOption': { en: 'Add option', 'zh-CN': '加方案', 'zh-Hant': '加方案' },
        'quote.optionNamePh': { en: 'Name this option, e.g. Implant / Bridge', 'zh-CN': '方案名称，例如：种植牙／牙桥', 'zh-Hant': '方案名稱，例如：植牙／牙橋' },
        'quote.recommend': { en: 'Recommend', 'zh-CN': '建议方案', 'zh-Hant': '建議方案' },
        'quote.copyOption': { en: 'Copy option', 'zh-CN': '复制方案', 'zh-Hant': '複製方案' },
        'quote.removeOption': { en: 'Remove', 'zh-CN': '删除方案', 'zh-Hant': '刪除方案' },
        'quote.confirmRemoveOption': { en: 'Remove this option and its treatments?', 'zh-CN': '删除此方案及其项目？', 'zh-Hant': '刪除此方案及其項目？' },
        'quote.visit': { en: 'Visit {N}', 'zh-CN': '第 {N} 次就诊', 'zh-Hant': '第 {N} 次就診' },
        'quote.layout': { en: 'Layout', 'zh-CN': '排列方式', 'zh-Hant': '排列方式' },
        'quote.layout.list': { en: 'Overall list', 'zh-CN': '总清单', 'zh-Hant': '總清單' },
        'quote.layout.stage': { en: 'Treatment stages', 'zh-CN': '治疗阶段', 'zh-Hant': '治療階段' },
        'quote.layout.visit': { en: 'Visits', 'zh-CN': '按就诊', 'zh-Hant': '按就診' },
        'quote.stage': { en: 'Stage {N}', 'zh-CN': '第 {N} 阶段', 'zh-Hant': '第 {N} 階段' },
        'quote.stageTitlePh': { en: 'What this stage covers, and when (optional)', 'zh-CN': '这阶段做什么、大约何时（可不填）', 'zh-Hant': '這階段做甚麼、大約何時（可不填）' },
        'quote.removeStage': { en: 'Remove this stage', 'zh-CN': '删除此阶段', 'zh-Hant': '刪除此階段' },
        'quote.confirmRemoveStage': { en: 'Remove this stage and its treatments?', 'zh-CN': '删除此阶段及其项目？', 'zh-Hant': '刪除此階段及其項目？' },
        'quote.addStage': { en: 'Add another stage', 'zh-CN': '加一个阶段', 'zh-Hant': '加一個階段' },
        'quote.addToQuote': { en: 'Add to quote', 'zh-CN': '加到报价', 'zh-Hant': '加到報價' },
        'quote.addToStage': { en: 'Add to stage', 'zh-CN': '加到阶段', 'zh-Hant': '加到階段' },
        'quote.listLabelStage': { en: 'Quote {NO} · Stage {N}', 'zh-CN': '报价 {NO} · 第 {N} 阶段', 'zh-Hant': '報價 {NO} · 第 {N} 階段' },
        'quote.listLabelPlain': { en: 'Quote {NO}', 'zh-CN': '报价 {NO}', 'zh-Hant': '報價 {NO}' },
        'quote.tickAll': { en: 'Tick all', 'zh-CN': '全选', 'zh-Hant': '全選' },
        'quote.tickNone': { en: 'Clear all', 'zh-CN': '全部取消', 'zh-Hant': '全部取消' },
        'quote.visitTitlePh': { en: 'What happens at this visit (optional)', 'zh-CN': '这次做什么（可不填）', 'zh-Hant': '這次做甚麼（可不填）' },
        'quote.removeVisit': { en: 'Remove this visit', 'zh-CN': '删除此次就诊', 'zh-Hant': '刪除此次就診' },
        'quote.confirmRemoveVisit': { en: 'Remove this visit and its treatments?', 'zh-CN': '删除此次就诊及其项目？', 'zh-Hant': '刪除此次就診及其項目？' },
        'quote.addVisit': { en: 'Add another visit', 'zh-CN': '加一次就诊', 'zh-Hant': '加一次就診' },
        'quote.emptyVisit': { en: 'Add treatments below, or drag lines here.', 'zh-CN': '在下方加入项目，或把项目拖到这里。', 'zh-Hant': '在下方加入項目，或把項目拖到這裡。' },
        'quote.fromList': { en: 'Price list', 'zh-CN': '价目表', 'zh-Hant': '價目表' },
        'quote.ownItem': { en: 'Own item', 'zh-CN': '自定项目', 'zh-Hant': '自訂項目' },
        'quote.textRow': { en: 'Text row', 'zh-CN': '文字行', 'zh-Hant': '文字行' },
        'quote.packagePlan': { en: 'Package plan', 'zh-CN': '套餐计划', 'zh-Hant': '套餐計劃' },
        'quote.textPh': { en: 'Explanation or heading…', 'zh-CN': '说明或小标题…', 'zh-Hant': '說明或小標題…' },
        'quote.treatment': { en: 'Treatment', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'quote.treatmentPh': { en: 'Type to search the price list…', 'zh-CN': '输入以搜索价目表…', 'zh-Hant': '輸入以搜尋價目表…' },
        'quote.showList': { en: 'Show price list', 'zh-CN': '显示价目表', 'zh-Hant': '顯示價目表' },
        'quote.keepOwn': { en: 'Not in the price list. It will be kept as your own wording.', 'zh-CN': '价目表中没有，将保留你的文字。', 'zh-Hant': '價目表中沒有，將保留你的文字。' },
        'quote.addNote': { en: 'note', 'zh-CN': '备注', 'zh-Hant': '備註' },
        'quote.notePh': { en: 'Note printed under this treatment', 'zh-CN': '印在项目下方的备注', 'zh-Hant': '印在項目下方的備註' },
        'quote.tooth': { en: 'Tooth', 'zh-CN': '牙位', 'zh-Hant': '牙位' },
        'quote.qty': { en: 'Qty', 'zh-CN': '数量', 'zh-Hant': '數量' },
        'quote.fee': { en: 'Unit fee', 'zh-CN': '单价', 'zh-Hant': '單價' },
        'quote.discPct': { en: 'Disc %', 'zh-CN': '折扣 %', 'zh-Hant': '折扣 %' },
        'quote.amount': { en: 'Amount', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'quote.tbc': { en: 'TBC', 'zh-CN': '待定', 'zh-Hant': '待定' },
        'quote.drag': { en: 'Drag to move', 'zh-CN': '拖动排序', 'zh-Hant': '拖動排序' },
        'quote.moveUp': { en: 'Move up', 'zh-CN': '上移', 'zh-Hant': '上移' },
        'quote.moveDown': { en: 'Move down', 'zh-CN': '下移', 'zh-Hant': '下移' },
        'quote.remove': { en: 'Remove', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'quote.lineRemoved': { en: 'Removed {NAME}', 'zh-CN': '已删除 {NAME}', 'zh-Hant': '已刪除 {NAME}' },
        'quote.undo': { en: 'Undo', 'zh-CN': '撤销', 'zh-Hant': '復原' },
        'quote.lapsed': { en: 'Sent {DATE}, no bill found', 'zh-CN': '{DATE} 已发送，找不到账单', 'zh-Hant': '{DATE} 已傳送，找不到賬單' },
        'quote.lineSent': { en: 'Sent to bill {N}/{OF} · {DATE}', 'zh-CN': '已转账单 {N}/{OF} · {DATE}', 'zh-Hant': '已轉賬單 {N}/{OF} · {DATE}' },
        'quote.lineBilled': { en: 'Billed {N}/{OF} · {DATE}', 'zh-CN': '已入账 {N}/{OF} · {DATE}', 'zh-Hant': '已入賬 {N}/{OF} · {DATE}' },
        'quote.notesPatient': { en: 'Notes to patient (printed)', 'zh-CN': '给病人的备注（会打印）', 'zh-Hant': '給病人的備註（會列印）' },
        'quote.notesPh': { en: 'Payment arrangement, what is included, after-care…', 'zh-CN': '付款安排、包括内容、术后护理…', 'zh-Hant': '付款安排、包括內容、術後護理…' },
        'quote.internal': { en: 'Internal note', 'zh-CN': '内部备注', 'zh-Hant': '內部備註' },
        'quote.internalHint': { en: 'never printed', 'zh-CN': '不会打印', 'zh-Hant': '不會列印' },
        'quote.internalPh': { en: 'e.g. will ask insurer first', 'zh-CN': '例如：先问保险公司', 'zh-Hant': '例如：先問保險公司' },
        'quote.total': { en: 'Estimated total', 'zh-CN': '预计总额', 'zh-Hant': '預計總額' },
        'quote.totalFor': { en: 'Option {L} total', 'zh-CN': '方案 {L} 总额', 'zh-Hant': '方案 {L} 總額' },
        'quote.items': { en: '{N} item(s)', 'zh-CN': '{N} 项', 'zh-Hant': '{N} 項' },
        'quote.discount': { en: 'Discount', 'zh-CN': '折扣', 'zh-Hant': '折扣' },
        'quote.tbcCount': { en: '{N} item(s) still to be priced', 'zh-CN': '{N} 项费用待定', 'zh-Hant': '{N} 項費用待定' },
        'quote.discountAll': { en: 'Discount all lines', 'zh-CN': '全部项目折扣', 'zh-Hant': '全部項目折扣' },
        'quote.apply': { en: 'Apply', 'zh-CN': '套用', 'zh-Hant': '套用' },
        'quote.discountApplied': { en: '{PCT}% applied to this option', 'zh-CN': '此方案已套用 {PCT}%', 'zh-Hant': '此方案已套用 {PCT}%' },
        'quote.sentToBill': { en: 'Sent to billing', 'zh-CN': '已转账单', 'zh-Hant': '已轉賬單' },
        'quote.progress': { en: '{A} sent · {B} to go', 'zh-CN': '已转 {A} · 尚余 {B}', 'zh-Hant': '已轉 {A} · 尚餘 {B}' },
        'quote.sendToBill': { en: 'Send to Bill', 'zh-CN': '转到账单', 'zh-Hant': '轉到賬單' },
        'quote.sendHint': { en: 'Pick what is being done today', 'zh-CN': '选择今天进行的项目', 'zh-Hant': '選擇今天進行的項目' },
        'quote.save': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'quote.saved': { en: 'Saved as {NO}', 'zh-CN': '已保存为 {NO}', 'zh-Hant': '已儲存為 {NO}' },
        'quote.preview': { en: 'Preview', 'zh-CN': '预览', 'zh-Hant': '預覽' },
        'quote.print': { en: 'Print', 'zh-CN': '打印', 'zh-Hant': '列印' },
        'quote.pdf': { en: 'Download PDF', 'zh-CN': '下载 PDF', 'zh-Hant': '下載 PDF' },
        'quote.pdfWorking': { en: 'Making PDF…', 'zh-CN': '正在生成 PDF…', 'zh-Hant': '正在產生 PDF…' },
        'quote.reopen': { en: 'Reopen to edit', 'zh-CN': '重新开启编辑', 'zh-Hant': '重新開啟編輯' },
        'quote.accept': { en: 'Accepted', 'zh-CN': '病人同意', 'zh-Hant': '病人同意' },
        'quote.decline': { en: 'Declined', 'zh-CN': '不接受', 'zh-Hant': '不接受' },
        'quote.duplicate': { en: 'Duplicate', 'zh-CN': '复制报价单', 'zh-Hant': '複製報價單' },
        'quote.duplicated': { en: 'Copied to a new quotation. Save to keep it.', 'zh-CN': '已复制为新报价单，请保存。', 'zh-Hant': '已複製為新報價單，請儲存。' },
        'quote.delete': { en: 'Delete', 'zh-CN': '删除', 'zh-Hant': '刪除' },
        'quote.deleted': { en: 'Quotation deleted', 'zh-CN': '报价单已删除', 'zh-Hant': '報價單已刪除' },
        'quote.confirmDelete': { en: 'Delete quotation {NO} ({NAME}) permanently?', 'zh-CN': '永久删除报价单 {NO}（{NAME}）？', 'zh-Hant': '永久刪除報價單 {NO}（{NAME}）？' },
        'quote.sentNoDelete': { en: 'Sent to bill, so it cannot be deleted', 'zh-CN': '已送账单，不能删除', 'zh-Hant': '已送賬單，不能刪除' },
        'quote.errStale': { en: 'This quotation was changed on another computer, so nothing was deleted. The list has been refreshed.', 'zh-CN': '这张报价单在另一台电脑上已被更改，因此没有删除。列表已更新。', 'zh-Hant': '這張報價單在另一部電腦上已被更改，因此沒有刪除。列表已更新。' },
        'quote.acceptedEditable': { en: 'Accepted. Items already sent to the bill are locked; you can still change the others or add more.', 'zh-CN': '病人已同意。已送账单的项目不能更改；其他项目仍可修改或新增。', 'zh-Hant': '病人已同意。已送賬單的項目不能更改；其他項目仍可修改或新增。' },
        'quote.undoAccept': { en: 'Undo accepted', 'zh-CN': '撤销“已同意”', 'zh-Hant': '撤銷「已同意」' },
        'quote.hiddenTitle': { en: 'Patient names are hidden', 'zh-CN': '病人姓名已隐藏', 'zh-Hant': '病人姓名已隱藏' },
        'quote.hiddenBody': { en: 'Search by name, number or treatment, or tap a count above to show a list.', 'zh-CN': '按姓名、编号或治疗项目搜索，或点上方的数字显示列表。', 'zh-Hant': '按姓名、編號或治療項目搜尋，或點上方的數字顯示列表。' },
        'quote.tabNoPatient': { en: 'Select a patient on the treatment tab first.', 'zh-CN': '请先在治疗页选择病人。', 'zh-Hant': '請先在治療頁選擇病人。' },
        'quote.tabEmpty': { en: 'No quotations for this patient yet.', 'zh-CN': '此病人还没有报价单。', 'zh-Hant': '此病人還沒有報價單。' },
        'con.tab.quotes': { en: '🧾 Quotations', 'zh-CN': '🧾 报价单', 'zh-Hant': '🧾 報價單' },
        'quote.close': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'quote.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'quote.priceList': { en: 'Price list', 'zh-CN': '价目表', 'zh-Hant': '價目表' },
        'quote.searchList': { en: 'Search treatments…', 'zh-CN': '搜索治疗项目…', 'zh-Hant': '搜尋治療項目…' },
        'quote.noTreatment': { en: 'No treatment found', 'zh-CN': '找不到项目', 'zh-Hant': '找不到項目' },
        'quote.picked': { en: '{N} selected', 'zh-CN': '已选 {N} 项', 'zh-Hant': '已選 {N} 項' },
        'quote.addToVisit': { en: 'Add to visit', 'zh-CN': '加到就诊', 'zh-Hant': '加到就診' },
        'quote.added': { en: '{N} treatment(s) added', 'zh-CN': '已加入 {N} 项', 'zh-Hant': '已加入 {N} 項' },
        'quote.pickTeeth': { en: 'Choose teeth (FDI)', 'zh-CN': '选择牙位 (FDI)', 'zh-Hant': '選擇牙位 (FDI)' },
        'quote.childTeeth': { en: 'Child teeth', 'zh-CN': '乳牙', 'zh-Hant': '乳齒' },
        'quote.noTeeth': { en: 'No tooth chosen', 'zh-CN': '未选牙位', 'zh-Hant': '未選牙位' },
        'quote.clear': { en: 'Clear', 'zh-CN': '清除', 'zh-Hant': '清除' },
        'quote.done': { en: 'Done', 'zh-CN': '完成', 'zh-Hant': '完成' },
        'quote.arch.Upper': { en: 'Upper arch', 'zh-CN': '上颌', 'zh-Hant': '上顎' },
        'quote.arch.Lower': { en: 'Lower arch', 'zh-CN': '下颌', 'zh-Hant': '下顎' },
        'quote.arch.Fullmouth': { en: 'Full mouth', 'zh-CN': '全口', 'zh-Hant': '全口' },
        'quote.noPlans': { en: 'No package plans yet', 'zh-CN': '还没有套餐计划', 'zh-Hant': '還沒有套餐計劃' },
        'quote.whichOption': { en: 'Which option did the patient accept?', 'zh-CN': '病人同意哪个方案？', 'zh-Hant': '病人同意哪個方案？' },
        'quote.declineReason': { en: 'Reason (optional, internal)', 'zh-CN': '原因（可不填，内部用）', 'zh-Hant': '原因（可不填，內部用）' },
        'quote.declinePh': { en: 'Why not?', 'zh-CN': '为什么？', 'zh-Hant': '為甚麼？' },
        'quote.reason.fee': { en: 'Fee too high', 'zh-CN': '费用太高', 'zh-Hant': '費用太高' },
        'quote.reason.later': { en: 'Will do later', 'zh-CN': '以后再做', 'zh-Hant': '以後再做' },
        'quote.reason.elsewhere': { en: 'Treating elsewhere', 'zh-CN': '到别处治疗', 'zh-Hant': '到別處治療' },
        'quote.reason.other': { en: 'Chose no treatment', 'zh-CN': '决定不做', 'zh-Hant': '決定不做' },
        'quote.listLabel': { en: 'Quote {NO} · Visit {N}', 'zh-CN': '报价 {NO} · 第 {N} 次', 'zh-Hant': '報價 {NO} · 第 {N} 次' },
        'quote.sendExplain': { en: 'Tick only the work being billed today. It opens in the bill panel as a pending list; check it and press Create bill as usual. Pending lists clear at the end of the day.', 'zh-CN': '只勾选今天要收费的项目。会在账单面板成为待结清单，核对后照常开单。待结清单当天结束即清除。', 'zh-Hant': '只勾選今天要收費的項目。會在賬單面板成為待結清單，核對後照常開單。待結清單當天結束即清除。' },
        'quote.listName': { en: 'List name', 'zh-CN': '清单名称', 'zh-Hant': '清單名稱' },
        'quote.needFee': { en: 'Fee to be confirmed: enter a fee first', 'zh-CN': '费用待定：请先填写费用', 'zh-Hant': '費用待定：請先填寫費用' },
        'quote.alreadySent': { en: 'Already sent to billing', 'zh-CN': '已转账单', 'zh-Hant': '已轉賬單' },
        'quote.checkBills': { en: 'Sent {DATE} but no bill found. Check bill history before sending again.', 'zh-CN': '{DATE} 已发送但找不到账单。重发前请查账单记录。', 'zh-Hant': '{DATE} 已傳送但找不到賬單。重發前請查賬單記錄。' },
        'quote.todayTotal': { en: 'Today', 'zh-CN': '本次', 'zh-Hant': '本次' },
        'quote.sendN': { en: 'Send {N} item(s) to Bill', 'zh-CN': '转 {N} 项到账单', 'zh-Hant': '轉 {N} 項到賬單' },
        'quote.sent': { en: '{AMT} sent to the bill panel', 'zh-CN': '{AMT} 已转到账单面板', 'zh-Hant': '{AMT} 已轉到賬單面板' },
        'quote.patientCopy': { en: 'Patient copy', 'zh-CN': '病人版', 'zh-Hant': '病人版' },
        'quote.insuranceCopy': { en: 'Insurance copy', 'zh-CN': '保险版', 'zh-Hant': '保險版' },
        'quote.allOptions': { en: 'All options', 'zh-CN': '所有方案', 'zh-Hant': '所有方案' },
        'quote.showFees': { en: 'Show each fee', 'zh-CN': '列出单项费用', 'zh-Hant': '列出單項費用' },
        'quote.confirmDiscard': { en: 'Discard the unsaved changes to this quotation?', 'zh-CN': '放弃此报价单未保存的更改？', 'zh-Hant': '放棄此報價單未儲存的更改？' },
        'quote.confirmLeaveBill': { en: 'The bill panel has unsaved items that will be lost. Continue?', 'zh-CN': '账单面板有未保存的项目，离开会丢失。继续？', 'zh-Hant': '賬單面板有未儲存的項目，離開會遺失。繼續？' },
        'quote.errNoPatient': { en: 'Choose a patient or type a name first.', 'zh-CN': '请先选择病人或输入姓名。', 'zh-Hant': '請先選擇病人或輸入姓名。' },
        'quote.errNoLines': { en: 'Add at least one treatment or text row.', 'zh-CN': '请至少加入一个项目或文字行。', 'zh-Hant': '請至少加入一個項目或文字行。' },
        'quote.errNoDesc': { en: 'A line has a fee, tooth or note but no treatment name.', 'zh-CN': '有项目填了费用、牙位或备注，但没有名称。', 'zh-Hant': '有項目填了費用、牙位或備註，但沒有名稱。' },
        'quote.errNotSetUp': { en: 'Saving is not set up yet. Run quotations.sql in Supabase first.', 'zh-CN': '尚未设置保存功能，请先在 Supabase 运行 quotations.sql。', 'zh-Hant': '尚未設定儲存功能，請先在 Supabase 執行 quotations.sql。' },
        'quote.errSave': { en: 'Could not save:', 'zh-CN': '无法保存：', 'zh-Hant': '無法儲存：' },
        'quote.errConflict': { en: 'This quotation was changed on another computer. Your edits are still on screen; press Save again to keep yours.', 'zh-CN': '此报价单已在另一部电脑更改。你的内容仍在画面上，再按保存即以你的版本为准。', 'zh-Hant': '此報價單已在另一部電腦更改。你的內容仍在畫面上，再按儲存即以你的版本為準。' },
        'quote.errLinkPatient': { en: 'Billing needs a patient record. Choose the patient (or register them) first.', 'zh-CN': '入账需要病人档案，请先选择或登记病人。', 'zh-Hant': '入賬需要病人檔案，請先選擇或登記病人。' },
        'quote.errNothingToSend': { en: 'Nothing left to send. Items are either already sent or still need a fee.', 'zh-CN': '没有可发送的项目（已发送或费用待定）。', 'zh-Hant': '沒有可傳送的項目（已傳送或費用待定）。' },
        'quote.errNoDoctor': { en: 'Choose the dentist first.', 'zh-CN': '请先选择牙医。', 'zh-Hant': '請先選擇牙醫。' },
        'quote.errSend': { en: 'Could not send to the bill panel.', 'zh-CN': '无法转到账单。', 'zh-Hant': '無法轉到賬單。' },
        'quote.errPickPatient': { en: 'Choose a patient first.', 'zh-CN': '请先选择病人。', 'zh-Hant': '請先選擇病人。' },
        'quote.errPopup': { en: 'The print window was blocked. Allow pop-ups for this site and try again.', 'zh-CN': '打印窗口被拦截，请允许弹出窗口后重试。', 'zh-Hant': '列印視窗被攔截，請允許彈出視窗後重試。' },
        'quote.errPdf': { en: 'Could not make the PDF.', 'zh-CN': '无法生成 PDF。', 'zh-Hant': '無法產生 PDF。' },
        'dashboard.card.packagePlans': { en: 'Package Plans', 'zh-CN': '套餐计划', 'zh-Hant': '套餐計劃' },
        'pkg.title': { en: 'Dental Package Plans', 'zh-CN': '牙科套餐计划', 'zh-Hant': '牙科套餐計劃' },
        'pkg.planTitle': { en: 'Plan {CODE}', 'zh-CN': '套餐 {CODE}', 'zh-Hant': '套餐 {CODE}' },
        'pkg.newPlan': { en: '+ New plan', 'zh-CN': '+ 新增套餐', 'zh-Hant': '+ 新增套餐' },
        'pkg.showArchived': { en: 'Show archived', 'zh-CN': '显示已封存', 'zh-Hant': '顯示已封存' },
        'pkg.archivedTag': { en: 'Archived', 'zh-CN': '已封存', 'zh-Hant': '已封存' },
        'pkg.unsavedNew': { en: 'Not saved yet', 'zh-CN': '尚未保存', 'zh-Hant': '尚未儲存' },
        'pkg.noPlans': { en: 'No plans yet.', 'zh-CN': '尚无套餐。', 'zh-Hant': '尚無套餐。' },
        'pkg.emptyAdmin': { en: 'Click “+ New plan” to compose the first package.', 'zh-CN': '点击“+ 新增套餐”编写第一个套餐。', 'zh-Hant': '按「+ 新增套餐」編寫第一個套餐。' },
        'pkg.emptyStaff': { en: 'No plans have been created yet. An administrator can add them.', 'zh-CN': '尚未建立套餐，请管理员新增。', 'zh-Hant': '尚未建立套餐，請管理員新增。' },
        'pkg.readOnly': { en: 'View and print only. Administrators can edit plans.', 'zh-CN': '仅可查看和打印；只有管理员可编辑套餐。', 'zh-Hant': '僅可查看及列印；只有管理員可編輯套餐。' },
        'pkg.code': { en: 'Plan', 'zh-CN': '代号', 'zh-Hant': '代號' },
        'pkg.name': { en: 'Plan name', 'zh-CN': '套餐名称', 'zh-Hant': '套餐名稱' },
        'pkg.phName': { en: 'e.g. Whitening package', 'zh-CN': '例如：美白套餐', 'zh-Hant': '例如：美白套餐' },
        'pkg.phItem': { en: 'Treatment — pick from the price list or type your own', 'zh-CN': '治疗项目 — 从价目表选择或自行输入', 'zh-Hant': '治療項目 — 從價目表選擇或自行輸入' },
        'pkg.phRemark': { en: 'Remark (optional)', 'zh-CN': '备注（选填）', 'zh-Hant': '備註（選填）' },
        'pkg.colItem': { en: 'Treatment', 'zh-CN': '治疗项目', 'zh-Hant': '治療項目' },
        'pkg.colQty': { en: 'Qty', 'zh-CN': '数量', 'zh-Hant': '數量' },
        'pkg.colPrice': { en: 'Unit price', 'zh-CN': '单价', 'zh-Hant': '單價' },
        'pkg.colAmount': { en: 'Amount', 'zh-CN': '金额', 'zh-Hant': '金額' },
        'pkg.addLine': { en: '+ Own item', 'zh-CN': '+ 自订项目', 'zh-Hant': '+ 自訂項目' },
        'pkg.fromList': { en: '+ From price list', 'zh-CN': '+ 从价目表选', 'zh-Hant': '+ 從價目表選' },
        'pkg.addText': { en: '+ Text row', 'zh-CN': '+ 文字行', 'zh-Hant': '+ 文字行' },
        'pkg.searchList': { en: 'Search the price list', 'zh-CN': '搜索价目表', 'zh-Hant': '搜尋價目表' },
        'pkg.addSelected': { en: 'Add {N} selected', 'zh-CN': '加入所选（{N}）', 'zh-Hant': '加入所選（{N}）' },
        'pkg.close': { en: 'Close', 'zh-CN': '关闭', 'zh-Hant': '關閉' },
        'pkg.noResults': { en: 'No treatment matches.', 'zh-CN': '找不到符合的项目。', 'zh-Hant': '找不到符合的項目。' },
        'pkg.showList': { en: 'Show price list', 'zh-CN': '显示价目表', 'zh-Hant': '顯示價目表' },
        'pkg.phText': { en: 'Free text, e.g. a section title or a short explanation', 'zh-CN': '自由文字，例如分段标题或简短说明', 'zh-Hant': '自由文字，例如分段標題或簡短說明' },
        'pkg.font': { en: 'Font', 'zh-CN': '字体', 'zh-Hant': '字型' },
        'pkg.size': { en: 'Size', 'zh-CN': '字号', 'zh-Hant': '大小' },
        'pkg.removeLine': { en: 'Remove line', 'zh-CN': '删除此行', 'zh-Hant': '刪除此行' },
        'pkg.moveUp': { en: 'Move up', 'zh-CN': '上移', 'zh-Hant': '上移' },
        'pkg.moveDown': { en: 'Move down', 'zh-CN': '下移', 'zh-Hant': '下移' },
        'pkg.total': { en: 'Total', 'zh-CN': '总额', 'zh-Hant': '總額' },
        'pkg.listTotal': { en: 'List total', 'zh-CN': '原价合计', 'zh-Hant': '原價合計' },
        'pkg.unpriced': { en: '{N} line(s) without price', 'zh-CN': '{N} 项未定价', 'zh-Hant': '{N} 項未定價' },
        'pkg.packagePrice': { en: 'Package price', 'zh-CN': '套餐价', 'zh-Hant': '套餐價' },
        'pkg.phPackagePrice': { en: 'Leave blank to use list total', 'zh-CN': '留空则按原价合计', 'zh-Hant': '留空則按原價合計' },
        'pkg.notes': { en: 'Notes / terms', 'zh-CN': '备注 / 条款', 'zh-Hant': '備註 / 條款' },
        'pkg.phNotes': { en: 'Printed under the plan, e.g. validity and payment terms', 'zh-CN': '打印在套餐下方，例如有效期与付款条款', 'zh-Hant': '列印於套餐下方，例如有效期及付款條款' },
        'pkg.save': { en: 'Save', 'zh-CN': '保存', 'zh-Hant': '儲存' },
        'pkg.duplicate': { en: 'Duplicate', 'zh-CN': '复制', 'zh-Hant': '複製' },
        'pkg.archive': { en: 'Archive', 'zh-CN': '封存', 'zh-Hant': '封存' },
        'pkg.restore': { en: 'Restore', 'zh-CN': '恢复', 'zh-Hant': '還原' },
        'pkg.cancel': { en: 'Cancel', 'zh-CN': '取消', 'zh-Hant': '取消' },
        'pkg.print': { en: '🖨 Print', 'zh-CN': '🖨 打印', 'zh-Hant': '🖨 列印' },
        'pkg.pdf': { en: '⬇ Download PDF', 'zh-CN': '⬇ 下载 PDF', 'zh-Hant': '⬇ 下載 PDF' },
        'pkg.pdfWorking': { en: 'Making PDF…', 'zh-CN': '正在生成 PDF…', 'zh-Hant': '正在產生 PDF…' },
        'pkg.errPdf': { en: 'Could not make the PDF. Check the internet connection and try again.', 'zh-CN': '无法生成 PDF。请检查网络后重试。', 'zh-Hant': '無法產生 PDF。請檢查網絡後重試。' },
        'pkg.showItemPrices': { en: 'Show item prices on printout', 'zh-CN': '打印时显示各项价格', 'zh-Hant': '列印時顯示各項價格' },
        'pkg.printDate': { en: 'Date:', 'zh-CN': '日期：', 'zh-Hant': '日期：' },
        'pkg.printTel': { en: 'Tel:', 'zh-CN': '电话：', 'zh-Hant': '電話：' },
        'pkg.unsaved': { en: 'Unsaved changes', 'zh-CN': '有未保存的修改', 'zh-Hant': '有未儲存的修改' },
        'pkg.saved': { en: 'Plan {CODE} saved', 'zh-CN': '套餐 {CODE} 已保存', 'zh-Hant': '套餐 {CODE} 已儲存' },
        'pkg.archived': { en: 'Plan {CODE} archived', 'zh-CN': '套餐 {CODE} 已封存', 'zh-Hant': '套餐 {CODE} 已封存' },
        'pkg.restored': { en: 'Plan {CODE} restored', 'zh-CN': '套餐 {CODE} 已恢复', 'zh-Hant': '套餐 {CODE} 已還原' },
        'pkg.confirmDiscard': { en: 'Discard your unsaved changes?', 'zh-CN': '放弃未保存的修改？', 'zh-Hant': '放棄未儲存的修改？' },
        'pkg.confirmArchive': { en: 'Archive Plan {CODE}? It will be hidden from the list.', 'zh-CN': '封存套餐 {CODE}？它将从列表中隐藏。', 'zh-Hant': '封存套餐 {CODE}？它將從清單中隱藏。' },
        'pkg.retry': { en: 'Retry', 'zh-CN': '重试', 'zh-Hant': '重試' },
        'pkg.errSave': { en: 'The plan was not saved.', 'zh-CN': '套餐未能保存。', 'zh-Hant': '套餐未能儲存。' },
        'pkg.errNoCode': { en: 'Enter a plan letter.', 'zh-CN': '请输入套餐代号。', 'zh-Hant': '請輸入套餐代號。' },
        'pkg.errCodeTaken': { en: 'Another active plan already uses this letter.', 'zh-CN': '该代号已被另一个套餐使用。', 'zh-Hant': '此代號已被另一個套餐使用。' },
        'pkg.errNoLines': { en: 'Add at least one line.', 'zh-CN': '请至少添加一行内容。', 'zh-Hant': '請至少新增一行內容。' },
        'pkg.errNoDesc': { en: 'Every line needs a treatment description.', 'zh-CN': '每一行都需要填写治疗项目。', 'zh-Hant': '每一行都需要填寫治療項目。' },
        'pkg.errConflict': { en: 'Plan {CODE} was changed or removed on another computer. Your edits are still on screen: press Save again to keep yours.', 'zh-CN': '套餐 {CODE} 已在另一台电脑上被修改或删除。您的修改仍在画面上：再次按“保存”以保留您的版本。', 'zh-Hant': '套餐 {CODE} 已在另一部電腦上被修改或刪除。您的修改仍在畫面上：再次按「儲存」以保留您的版本。' },
        'pkg.errGone': { en: 'This plan no longer exists.', 'zh-CN': '该套餐已不存在。', 'zh-Hant': '此套餐已不存在。' },
        'pkg.heading': { en: 'Heading (printed above the treatments)', 'zh-CN': '标题（打印在项目上方）', 'zh-Hant': '標題（列印於項目上方）' },
        'pkg.phHeading': { en: 'e.g. A year of dental care, budgeted up front', 'zh-CN': '例如：全年牙科护理', 'zh-Hant': '例如：全年牙科護理' },
        'pkg.headingMissing': { en: 'To add a heading field, run dental_package_plans.sql again in the Supabase SQL Editor.', 'zh-CN': '如需标题栏，请在 Supabase SQL Editor 重新运行 dental_package_plans.sql。', 'zh-Hant': '如需標題欄，請在 Supabase SQL Editor 重新執行 dental_package_plans.sql。' },
        'pkg.preview': { en: 'Preview', 'zh-CN': '预览', 'zh-Hant': '預覽' },
        'pkg.backToEdit': { en: 'Back to editing', 'zh-CN': '返回编辑', 'zh-Hant': '返回編輯' },
        'pkg.noMatch': { en: 'Not in the price list. Your text is used as typed.', 'zh-CN': '价目表中没有此项目，将按输入的文字保存。', 'zh-Hant': '價目表中沒有此項目，將按輸入的文字儲存。' },
        'pkg.lineRemoved': { en: 'Removed “{NAME}”', 'zh-CN': '已删除“{NAME}”', 'zh-Hant': '已刪除「{NAME}」' },
        'pkg.undo': { en: 'Undo', 'zh-CN': '撤销', 'zh-Hant': '復原' },
        'pkg.keys': { en: 'Enter: next line · Ctrl+S: save', 'zh-CN': 'Enter：下一行 · Ctrl+S：保存', 'zh-Hant': 'Enter：下一行 · Ctrl+S：儲存' },
        'pkg.errPopup': { en: 'The print window was blocked. Allow pop-ups for this site and try again.', 'zh-CN': '打印窗口被拦截。请允许本网站弹出窗口后重试。', 'zh-Hant': '列印視窗被封鎖。請允許本網站彈出視窗後再試。' },
        'pkg.errTableMissing': { en: 'Supabase table dental_package_plans is missing. Run dental_package_plans.sql in the SQL Editor, then try again.', 'zh-CN': '缺少 Supabase 表 dental_package_plans。请在 SQL Editor 运行 dental_package_plans.sql 后再试。', 'zh-Hant': '缺少 Supabase 表 dental_package_plans。請在 SQL Editor 執行 dental_package_plans.sql 後再試。' }
    };

    var k;
    for (k in MORE) {
        if (Object.prototype.hasOwnProperty.call(MORE, k)) {
            I18N_STRINGS[k] = MORE[k];
        }
    }
})();
