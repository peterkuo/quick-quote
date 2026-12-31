'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'quick-quote.language';
const stateStorageKey = 'quick-quote.state';
const STATE_SCHEMA_VERSION = 2;
const SHARE_URL = 'https://peterkuo.github.io/quick-quote/';
const language = el('language');
const helpDialog = document.querySelector('dialog');
let lastFocusedBeforeModal = null;

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

// Centralized UI copy (zh-TW primary + complete en fallback)
const UI_COPY = {
  'zh-TW': {
    appTitle: '報價請款單',
    currency: 'NT$ ',
    currencyLabel: 'NT$',
    quote: '報價單',
    invoice: '請款單',
    quoteStamp: '報 價 單',
    invoiceStamp: '請 款 單',
    history: '底稿',
    profile: '我的資料',
    catalogTitle: '常用項目',
    addPreset: '+ 新增常用',
    addCustom: '+ 臨時項目',
    searchPreset: '搜尋項目名稱…',
    customer: '客戶',
    customerPh: '選填（例：王先生、大安咖啡）',
    note: '備註',
    notePh: '選填（例：完工驗收後七日內匯款、保固三個月）',
    emptyTitle: '尚未加入項目',
    emptySub: '點選下方常用項目，或新增一筆臨時項目',
    quickPresets: '常用項目（點一下加入）',
    allManage: '全部／管理',
    clearSlip: '清空單據',
    clearShort: '清空',
    total: '合計',
    subtotal: '小計',
    taxExcl: '營業稅 5%',
    taxIncl: '含 5% 營業稅',
    previewTear: '預覽撕下',
    edit: '編輯',
    setup: '設定',
    senderEmpty: '尚未填寫聯絡與匯款資訊（選填）',
    backEdit: '← 返回修改',
    saveAndNew: '留底並開新單',
    shareImage: '傳送 / 存圖卡 (LINE)',
    downloadImage: '下載圖卡 PNG',
    printPdf: '存成 PDF / 列印',
    postDeliverImageText: '已產生圖卡！記得留底，日後才能一鍵轉請款單',
    postDeliverPrintText: '已送出列印！記得留底，日後才能一鍵轉請款單',
    postDeliverSaveBtn: '✓ 留底並開新單',
    itemCol: '項目',
    qtyCol: '數量',
    unitPriceCol: '單價',
    amountCol: '金額',
    slipNoLabel: '單號',
    dateLabel: '日期',
    bankLabel: '匯款資訊',
    undo: '復原',
    addedToast: name => `已加入「${name}」`,
    removedToast: name => `已移除「${name}」`,
    clearedToast: '已清空目前單據',
    savedHistoryToast: '已留存底稿，開啟新單據',
    historyConflict: '底稿或單號已變動。請核對最新底稿再試。',
    historyUnavailable: '未能儲存。請檢查瀏覽器的儲存權限與空間。',
    singleTab: '此瀏覽器無法協調多頁留底。請只使用一個分頁。',
    needItemsToast: '請先加入至少一個項目',
    imageDownloadedToast: '已儲存圖卡 PNG',
    profileSavedToast: '已儲存我的資料',
    convertedToast: '已轉為請款單，請核對後撕下交付',
    duplicatedToast: '已複製項目到新單據',
    backupExportedToast: '已匯出備份檔',
    backupImportedToast: '已還原備份資料',
    backupInvalidToast: '備份檔格式不正確',
    addPresetTitle: '新增常用項目',
    editPresetTitle: '編輯常用項目',
    addCustomTitle: '新增臨時項目',
    editSlipItemTitle: '編輯單據項目',
    presetSavedToast: '已儲存常用項目',
    presetDeletedToast: '已刪除常用項目',
    presetModalTitle: '常用項目',
    modalAddPreset: '+ 新增',
    labelItemName: '項目名稱',
    itemNamePh: '例：更換牆面雙插座',
    labelItemPrice: '單價 (NT$)',
    itemPricePh: '600',
    labelItemUnit: '單位',
    itemUnitPh: '式 / 組 / 次',
    labelItemQty: '數量',
    labelSaveAsPreset: '同時存成常用項目',
    deleteItemFormBtn: '刪除此項目',
    cancelBtn: '取消',
    saveBtn: '儲存',
    profileModalTitle: '我的聯絡與匯款資訊',
    profilePrivacyNote: '所有資料僅保存在你的裝置本機，不會上傳至任何伺服器。',
    labelBizName: '店名 / 工作室 / 姓名',
    bizNamePh: '例：順手水電工作室',
    labelPhone: '聯絡電話',
    phonePh: '0912-345-678',
    labelLineId: 'LINE ID（選填）',
    lineIdPh: '@handyfix',
    labelBankCode: '銀行代碼',
    bankCodePh: '例：812',
    labelBankName: '銀行名稱',
    bankNamePh: '例：台新銀行',
    labelBankAccount: '匯款帳號',
    bankAccountPh: '例：2012-10-0001234-5',
    labelDefaultNote: '預設備註（新開單自動帶入）',
    defaultNotePh: '例：完工驗收後七日內匯款',
    saveProfileBtn: '儲存資訊',
    historyModalTitle: '已留底單據',
    backupHint: '換手機或清快取前可匯出備份',
    exportBackupBtn: '匯出備份',
    importBackupBtn: '匯入還原',
    emptyHistory: '尚未留存任何底稿',
    viewBtn: '預覽',
    toInvoiceBtn: '轉請款單',
    dupBtn: '複製重開',
    delBtn: '刪除',
    confirmDeleteHistory: '確定要刪除這筆底稿嗎？',
    confirmDeletePreset: '確定要刪除這個常用項目嗎？',
    defaultUnit: '式',
    defaultBiz: '報價／請款單',
    helpPrefsTitle: '偏好設定',
    labelPrefLanguage: '顯示語言',
    helpTaxLabel: '啟用 5% 營業稅計算',
    helpTaxExcl: '外加 5%（未稅）',
    helpTaxIncl: '內含 5%（含稅）',
    helpUsageTitle: '使用方式',
    helpUsageP1: '先點<strong>我的資料</strong>填寫聯絡方式與匯款帳號，所有資料只保存在你的手機本機。',
    helpUsageP2: '點選下方<strong>常用項目</strong>或新增臨時項目，調整數量後按<strong>預覽撕下</strong>，即可直接分享圖卡到 LINE 或列印存成 PDF。',
    helpUsageP3: '按<strong>留底並開新單</strong>可保存紀錄；在<strong>底稿</strong>中可將已開出的報價單一鍵<strong>轉為請款單</strong>，也能匯出備份檔以防更換裝置時遺失。',
    helpMultiInstall: '提示：在 iPhone／iPad 上透過 Safari 多次「加入主畫面」，可為不同身分（如個人接案與公司行號）各自獨立保存資料；Android 同瀏覽器設定檔通常共用資料。'
  },
  en: {
    appTitle: 'Quick Quote',
    currency: '$',
    currencyLabel: '$',
    quote: 'Quote',
    invoice: 'Invoice',
    quoteStamp: 'QUOTE',
    invoiceStamp: 'INVOICE',
    history: 'History',
    profile: 'My Info',
    catalogTitle: 'Saved Items',
    addPreset: '+ New Item',
    addCustom: '+ One-Off',
    searchPreset: 'Search items…',
    customer: 'Client',
    customerPh: 'Optional (e.g. Alex Chen)',
    note: 'Note',
    notePh: 'Optional (e.g. Due within 7 days)',
    emptyTitle: 'No items yet',
    emptySub: 'Tap a saved item below or add a one-off item',
    quickPresets: 'Saved items (tap to add)',
    allManage: 'All / Manage',
    clearSlip: 'Clear slip',
    clearShort: 'Clear',
    total: 'Total',
    subtotal: 'Subtotal',
    taxExcl: 'Tax 5%',
    taxIncl: 'Incl. 5% tax',
    previewTear: 'Preview & Tear',
    edit: 'Edit',
    setup: 'Set up',
    senderEmpty: 'Add your contact & payment info (optional)',
    backEdit: '← Edit',
    saveAndNew: 'Save & New',
    shareImage: 'Share / Save Image',
    downloadImage: 'Download PNG Card',
    printPdf: 'Save PDF / Print',
    postDeliverImageText: 'Card ready! Archive it so you can convert it to an invoice later.',
    postDeliverPrintText: 'Sent to print! Archive it so you can convert it to an invoice later.',
    postDeliverSaveBtn: '✓ Save & New',
    itemCol: 'Item',
    qtyCol: 'Qty',
    unitPriceCol: 'Rate',
    amountCol: 'Amount',
    slipNoLabel: 'No.',
    dateLabel: 'Date',
    bankLabel: 'Payment Info',
    undo: 'Undo',
    addedToast: name => `Added "${name}"`,
    removedToast: name => `Removed "${name}"`,
    clearedToast: 'Cleared current slip',
    savedHistoryToast: 'Saved to history · New slip ready',
    historyConflict: 'Saved slips or numbers changed. Check the latest slips and retry.',
    historyUnavailable: 'Not saved. Check browser storage and available space.',
    singleTab: 'This browser cannot coordinate saves. Use only one tab.',
    needItemsToast: 'Add at least one item first',
    imageDownloadedToast: 'Saved PNG card',
    profileSavedToast: 'Saved your info',
    convertedToast: 'Converted to Invoice',
    duplicatedToast: 'Copied items to a new slip',
    backupExportedToast: 'Backup exported',
    backupImportedToast: 'Backup restored',
    backupInvalidToast: 'Invalid backup file',
    addPresetTitle: 'New Saved Item',
    editPresetTitle: 'Edit Saved Item',
    addCustomTitle: 'Add One-Off Item',
    editSlipItemTitle: 'Edit Slip Item',
    presetSavedToast: 'Saved item updated',
    presetDeletedToast: 'Saved item deleted',
    presetModalTitle: 'Saved Items',
    modalAddPreset: '+ Add',
    labelItemName: 'Item Name',
    itemNamePh: 'e.g. Replace Wall Outlet',
    labelItemPrice: 'Unit Price ($)',
    itemPricePh: '60',
    labelItemUnit: 'Unit',
    itemUnitPh: 'ea / hr / job',
    labelItemQty: 'Quantity',
    labelSaveAsPreset: 'Also save to Saved Items',
    deleteItemFormBtn: 'Delete this item',
    cancelBtn: 'Cancel',
    saveBtn: 'Save',
    profileModalTitle: 'Contact & Payment Info',
    profilePrivacyNote: 'All details stay locally on this device and are never uploaded.',
    labelBizName: 'Business / Studio / Name',
    bizNamePh: 'e.g. HandyFix Studio',
    labelPhone: 'Phone',
    phonePh: '+1 555-0123',
    labelLineId: 'Messaging ID (optional)',
    lineIdPh: '@handyfix',
    labelBankCode: 'Bank / Routing Code',
    bankCodePh: 'e.g. 021000021',
    labelBankName: 'Bank Name',
    bankNamePh: 'e.g. Chase Bank',
    labelBankAccount: 'Account Number',
    bankAccountPh: 'e.g. 1234-5678-9012',
    labelDefaultNote: 'Default Note (auto-filled on new slips)',
    defaultNotePh: 'e.g. Due within 7 days of completion',
    saveProfileBtn: 'Save Info',
    historyModalTitle: 'Saved Slips',
    backupHint: 'Export a backup before switching devices',
    exportBackupBtn: 'Export Backup',
    importBackupBtn: 'Restore Backup',
    emptyHistory: 'No saved slips yet',
    viewBtn: 'View',
    toInvoiceBtn: 'To Invoice',
    dupBtn: 'Duplicate',
    delBtn: 'Delete',
    confirmDeleteHistory: 'Delete this saved slip?',
    confirmDeletePreset: 'Delete this saved item?',
    defaultUnit: 'ea',
    defaultBiz: 'Quote / Invoice',
    helpPrefsTitle: 'Preferences',
    labelPrefLanguage: 'Language',
    helpTaxLabel: 'Enable 5% tax calculation',
    helpTaxExcl: 'Add 5% (tax excluded)',
    helpTaxIncl: 'Incl. 5% (tax included)',
    helpUsageTitle: 'How to use',
    helpUsageP1: 'Open <strong>My Info</strong> to add your contact and payment details. Everything stays privately on this device.',
    helpUsageP2: 'Tap <strong>Saved Items</strong> or add a one-off item, adjust quantities, then tap <strong>Preview & Tear</strong> to share a PNG card or print to PDF.',
    helpUsageP3: 'Tap <strong>Save & New</strong> to archive a slip. Open <strong>History</strong> to convert any quote into an invoice in one tap, or export a backup file.',
    helpMultiInstall: 'Tip: On iPhone/iPad, adding multiple copies from Safari isolates each icon’s storage (e.g. personal vs. business). On Android, shortcuts in the same Chrome profile usually share data.'
  }
};

const LOCAL_TITLES = {
  en: 'Quick Quote', 'zh-TW': '報價請款單', 'zh-CN': '报价请款单',
  ja: 'かんたん見積書', ko: '간편 견적서', es: 'Presupuesto Rápido',
  pt: 'Orçamento Rápido', fr: 'Devis Rapide', de: 'Schnell-Angebot',
  it: 'Preventivo Rapido', ru: 'Быстрая смета', tr: 'Hızlı Teklif',
  ar: 'عرض سعر سريع', hi: 'त्वरित कोटेशन', bn: 'দ্রুত কোটেশন',
  id: 'Penawaran Cepat', vi: 'Báo giá nhanh', th: 'ใบเสนอราคาด่วน'
};

function currentLangCode() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function ui() {
  const code = currentLangCode();
  return code === 'zh-TW' || code === 'zh-CN' ? UI_COPY['zh-TW'] : UI_COPY.en;
}

// Helpers
const uid = () => Math.random().toString(36).slice(2, 10);
const fmtMoney = n => ui().currency + Math.round(Number(n) || 0).toLocaleString('en-US');
const fmtNum = n => Math.round(Number(n) || 0).toLocaleString('en-US');

function canNativeShareFiles() {
  try {
    if (typeof navigator.canShare !== 'function' || typeof File !== 'function') return false;
    return Boolean(navigator.canShare({ files: [new File([''], 'quote.png', { type: 'image/png' })] }));
  } catch {
    return false;
  }
}

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function compactDate(dateStr) {
  return (dateStr || todayStr()).replaceAll('-', '');
}

function makeSlipNumber(type, dateStr, seqMap) {
  const prefix = type === 'invoice' ? 'I' : 'Q';
  const key = `${compactDate(dateStr)}-${prefix}`;
  const num = (seqMap[key] || 0) + 1;
  return `${prefix}-${compactDate(dateStr)}-${String(num).padStart(2, '0')}`;
}

function defaultPresets() {
  const code = currentLangCode();
  if (code === 'zh-TW' || code === 'zh-CN') {
    return [
      { id: uid(), name: '基本出勤檢修', unit: '次', price: 800, useCount: 4 },
      { id: uid(), name: '更換牆面雙插座', unit: '組', price: 600, useCount: 3 },
      { id: uid(), name: '更換水龍頭軟管', unit: '條', price: 450, useCount: 2 },
      { id: uid(), name: '場勘與報價諮詢', unit: '趟', price: 500, useCount: 1 }
    ];
  }
  return [
    { id: uid(), name: 'Standard Service Call', unit: 'visit', price: 80, useCount: 4 },
    { id: uid(), name: 'Replace Wall Outlet', unit: 'ea', price: 60, useCount: 3 },
    { id: uid(), name: 'Replace Faucet Hose', unit: 'ea', price: 45, useCount: 2 },
    { id: uid(), name: 'On-Site Inspection', unit: 'visit', price: 50, useCount: 1 }
  ];
}

function createInitialState() {
  const date = todayStr();
  const seq = {};
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    profile: {
      businessName: '',
      phone: '',
      lineId: '',
      bankCode: '',
      bankName: '',
      bankAccount: '',
      defaultNote: ''
    },
    prefs: {
      taxEnabled: false,
      taxMode: 'excluded'
    },
    presets: defaultPresets(),
    draft: {
      type: 'quote',
      number: makeSlipNumber('quote', date, seq),
      date,
      customer: '',
      note: '',
      items: []
    },
    history: [],
    seq
  };
}

function sanitizeAmount(val, fallback = 0) {
  const n = Number(val);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : fallback;
}

function sanitizeLineItem(it, fallbackUnit) {
  if (!it || typeof it !== 'object') return null;
  const name = typeof it.name === 'string' ? it.name.trim() : '';
  if (!name) return null;
  return {
    id: typeof it.id === 'string' && it.id ? it.id : uid(),
    presetId: typeof it.presetId === 'string' ? it.presetId : undefined,
    name,
    unit: typeof it.unit === 'string' && it.unit.trim() ? it.unit.trim() : fallbackUnit,
    price: sanitizeAmount(it.price, 0),
    qty: Math.max(1, sanitizeAmount(it.qty, 1))
  };
}

function sanitizePreset(p, fallbackUnit) {
  if (!p || typeof p !== 'object') return null;
  const name = typeof p.name === 'string' ? p.name.trim() : '';
  if (!name) return null;
  return {
    id: typeof p.id === 'string' && p.id ? p.id : uid(),
    name,
    unit: typeof p.unit === 'string' && p.unit.trim() ? p.unit.trim() : fallbackUnit,
    price: sanitizeAmount(p.price, 0),
    useCount: sanitizeAmount(p.useCount, 0)
  };
}

function sanitizeHistorySlip(slip, fallbackUnit) {
  if (!slip || typeof slip !== 'object') return null;
  const items = Array.isArray(slip.items)
    ? slip.items.map(it => sanitizeLineItem(it, fallbackUnit)).filter(Boolean)
    : [];
  const type = slip.type === 'invoice' ? 'invoice' : 'quote';
  const date = typeof slip.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(slip.date) ? slip.date : todayStr();
  const taxEnabled = Boolean(slip.taxEnabled);
  const taxMode = slip.taxMode === 'included' ? 'included' : 'excluded';
  const computed = calcTotals(items, taxEnabled, taxMode);
  return {
    id: typeof slip.id === 'string' && slip.id ? slip.id : uid(),
    type,
    number: typeof slip.number === 'string' && slip.number ? slip.number : makeSlipNumber(type, date, {}),
    date,
    customer: typeof slip.customer === 'string' ? slip.customer : '',
    note: typeof slip.note === 'string' ? slip.note : '',
    items,
    taxEnabled,
    taxMode,
    subtotal: Number.isFinite(Number(slip.subtotal)) ? Math.round(Number(slip.subtotal)) : computed.subtotal,
    tax: Number.isFinite(Number(slip.tax)) ? Math.round(Number(slip.tax)) : computed.tax,
    total: Number.isFinite(Number(slip.total)) ? Math.round(Number(slip.total)) : computed.total,
    profile: slip.profile && typeof slip.profile === 'object' ? { ...slip.profile } : undefined,
    createdAt: typeof slip.createdAt === 'string' ? slip.createdAt : new Date().toISOString()
  };
}

function normalizeState(parsed) {
  const base = createInitialState();
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return base;
  const fallbackUnit = ui().defaultUnit;
  const rawProfile = parsed.profile && typeof parsed.profile === 'object' && !Array.isArray(parsed.profile) ? parsed.profile : {};
  const rawPrefs = parsed.prefs && typeof parsed.prefs === 'object' && !Array.isArray(parsed.prefs) ? parsed.prefs : {};
  const rawDraft = parsed.draft && typeof parsed.draft === 'object' && !Array.isArray(parsed.draft) ? parsed.draft : {};
  const rawSeq = parsed.seq && typeof parsed.seq === 'object' && !Array.isArray(parsed.seq) ? parsed.seq : {};
  const seq = {};
  for (const [k, v] of Object.entries(rawSeq)) {
    if (Number.isFinite(Number(v)) && Number(v) >= 0) seq[k] = Math.round(Number(v));
  }
  const type = rawDraft.type === 'invoice' ? 'invoice' : 'quote';
  const date = typeof rawDraft.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(rawDraft.date) ? rawDraft.date : todayStr();
  const rawPresets = Array.isArray(parsed.presets)
    ? parsed.presets.map(p => sanitizePreset(p, fallbackUnit)).filter(Boolean)
    : base.presets;
  const presets = Array.isArray(parsed.presets) && parsed.presets.length > 0 && rawPresets.length === 0
    ? base.presets
    : rawPresets;
  const draftItems = Array.isArray(rawDraft.items)
    ? rawDraft.items.map(it => sanitizeLineItem(it, fallbackUnit)).filter(Boolean)
    : [];
  const history = Array.isArray(parsed.history)
    ? parsed.history.map(s => sanitizeHistorySlip(s, fallbackUnit)).filter(Boolean)
    : [];
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    profile: {
      businessName: typeof rawProfile.businessName === 'string' ? rawProfile.businessName : '',
      phone: typeof rawProfile.phone === 'string' ? rawProfile.phone : '',
      lineId: typeof rawProfile.lineId === 'string' ? rawProfile.lineId : '',
      bankCode: typeof rawProfile.bankCode === 'string' ? rawProfile.bankCode : '',
      bankName: typeof rawProfile.bankName === 'string' ? rawProfile.bankName : '',
      bankAccount: typeof rawProfile.bankAccount === 'string' ? rawProfile.bankAccount : '',
      defaultNote: typeof rawProfile.defaultNote === 'string' ? rawProfile.defaultNote : ''
    },
    prefs: {
      taxEnabled: Boolean(rawPrefs.taxEnabled),
      taxMode: rawPrefs.taxMode === 'included' ? 'included' : 'excluded'
    },
    presets,
    draft: {
      type,
      number: typeof rawDraft.number === 'string' && rawDraft.number ? rawDraft.number : makeSlipNumber(type, date, seq),
      date,
      customer: typeof rawDraft.customer === 'string' ? rawDraft.customer : '',
      note: typeof rawDraft.note === 'string' ? rawDraft.note : '',
      items: draftItems
    },
    history,
    seq
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (!raw) return createInitialState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

let state = loadState();
let presetOrderIds = [];
let activePreviewSlip = null; // null = current draft, or a history record object
let isViewingHistorySlip = false;
let itemFormContext = null;   // { mode: 'add-preset' | 'edit-preset' | 'add-custom' | 'edit-slip-item', id? }
let toastTimer = null;
let toastHideTimer = null;
let undoHandler = null;

function refreshPresetOrder() {
  presetOrderIds = [...state.presets]
    .sort((a, b) => (b.useCount || 0) - (a.useCount || 0))
    .map(p => p.id);
}

function getOrderedPresets() {
  const rank = new Map(presetOrderIds.map((id, idx) => [id, idx]));
  return [...state.presets].sort((a, b) => {
    const ra = rank.has(a.id) ? rank.get(a.id) : -1;
    const rb = rank.has(b.id) ? rank.get(b.id) : -1;
    if (ra !== rb) return ra - rb;
    return (b.useCount || 0) - (a.useCount || 0);
  });
}

refreshPresetOrder();

// The open draft belongs to this tab. Only explicit history commands may
// change saved slips. A stale render must never write its history snapshot.
let reservedDraft = null;
let savingSlip = false;
let openingPreview = false;
const sameRecord = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const localFields = () => ({
  draft: state.draft, prefs: state.prefs, profile: state.profile, presets: state.presets
});
let previousFields = structuredClone(localFields());

function readLatest() {
  const raw = localStorage.getItem(stateStorageKey);
  let latest;
  try {
    latest = raw ? normalizeState(JSON.parse(raw)) : createInitialState();
  } catch {
    throw new Error('Cannot safely update unreadable history');
  }
  for (const slip of latest.history) {
    const match = /^([QI])-(\d{8})-(\d+)$/.exec(slip.number);
    if (!match || !Number.isSafeInteger(Number(match[3]))) continue;
    const key = match[2] + '-' + match[1];
    latest.seq[key] = Math.max(latest.seq[key] || 0, Number(match[3]));
  }
  return latest;
}

function syncHistory(latest) {
  state.history = latest.history;
  state.seq = latest.seq;
  renderHeaderBadges();
  if (!el('historyModal').hidden) renderHistoryModal();
}

async function writeLedger(change) {
  const write = async () => {
    const latest = readLatest();
    if (!change(latest)) {
      syncHistory(readLatest());
      showToast(ui().historyConflict);
      return false;
    }
    try {
      localStorage.setItem(stateStorageKey, JSON.stringify(latest));
    } catch {
      showToast(ui().historyUnavailable);
      return false;
    }
    syncHistory(latest);
    // Let the browser dispatch pending storage updates before releasing the lock.
    await new Promise(resolve => setTimeout(resolve, 25));
    return true;
  };
  try {
    return navigator.locks ? await navigator.locks.request(stateStorageKey, write) : await write();
  } catch {
    showToast(ui().historyUnavailable);
    return false;
  }
}

window.addEventListener('storage', event => {
  if (event.key !== stateStorageKey && event.key !== null) return;
  try { syncHistory(readLatest()); } catch { showToast(ui().historyUnavailable); }
});

function saveState() {
  globalThis.__quickQuoteBusy = state.draft.items.length > 0;
  if (sameRecord(previousFields, localFields())) return;
  const old = previousFields;
  const fields = structuredClone(localFields());
  previousFields = fields;
  writeLedger(latest => {
    for (const [key, value] of Object.entries(fields)) {
      if (!sameRecord(old[key], value)) latest[key] = value;
    }
    return true;
  });
}

function calcTotals(items, taxEnabled, taxMode) {
  const raw = items.reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.qty) || 0), 0);
  if (!taxEnabled) {
    return { subtotal: raw, tax: 0, total: raw };
  }
  if (taxMode === 'included') {
    const subtotal = Math.round(raw / 1.05);
    const tax = raw - subtotal;
    return { subtotal, tax, total: raw };
  }
  const tax = Math.round(raw * 0.05);
  return { subtotal: raw, tax, total: raw + tax };
}

function hideToast() {
  const toast = el('toast');
  toast.classList.remove('is-open');
  toast.setAttribute('aria-hidden', 'true');
  undoHandler = null;
  clearTimeout(toastHideTimer);
  toastHideTimer = setTimeout(() => {
    if (!toast.classList.contains('is-open') && typeof toast.hidePopover === 'function') {
      try { toast.hidePopover(); } catch {}
    }
  }, 220);
}

function showToast(text, onUndo = null) {
  const toast = el('toast');
  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  el('toastText').textContent = text;
  const btn = el('toastUndo');
  undoHandler = onUndo;
  if (onUndo) {
    btn.textContent = ui().undo;
    btn.hidden = false;
  } else {
    btn.hidden = true;
  }
  if (typeof toast.showPopover === 'function') {
    try {
      if (!toast.matches(':popover-open')) toast.showPopover();
    } catch {}
  }
  toast.setAttribute('aria-hidden', 'false');
  toast.classList.add('is-open');
  toastTimer = setTimeout(hideToast, onUndo ? 5000 : 1800);
}

el('toastUndo').onclick = () => {
  if (undoHandler) undoHandler();
  clearTimeout(toastTimer);
  hideToast();
};

async function copyTextFallback(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

async function shareAppLink() {
  const code = currentLangCode();
  const t = messages[code] || messages.en;
  const title = LOCAL_TITLES[code] || ui().appTitle;
  const shareText = t.shareText || title;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text: shareText, url: SHARE_URL });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  const copied = await copyTextFallback(SHARE_URL);
  if (copied) {
    showToast(t.linkCopied || 'Link copied');
  } else {
    showToast(SHARE_URL);
  }
}

// Rendering
function renderAll() {
  saveState();
  renderHeaderBadges();
  renderPaperSlip();
  renderQuickChips();
  renderPresetList(el('deskPresetList'), el('presetSearch').value);
  if (!el('presetModal').hidden) {
    renderPresetList(el('modalPresetList'), el('modalPresetSearch').value);
  }
  renderPrefs();
}

function renderHeaderBadges() {
  const badge = el('historyBadge');
  badge.textContent = String(state.history.length);
  badge.hidden = state.history.length === 0;

  const p = state.profile;
  const hasProfile = Boolean(p.businessName || p.phone || p.bankAccount);
  el('profileDot').hidden = hasProfile;
}

function renderPaperSlip() {
  const d = state.draft;
  const t = ui();
  const card = el('paperCard');
  card.classList.toggle('is-quote', d.type === 'quote');
  card.classList.toggle('is-invoice', d.type === 'invoice');

  el('typeQuote').classList.toggle('active', d.type === 'quote');
  el('typeQuote').setAttribute('aria-selected', String(d.type === 'quote'));
  el('typeInvoice').classList.toggle('active', d.type === 'invoice');
  el('typeInvoice').setAttribute('aria-selected', String(d.type === 'invoice'));

  el('slipNumber').textContent = d.number;
  if (el('slipDate').value !== d.date) el('slipDate').value = d.date;
  if (el('customerInput').value !== d.customer) el('customerInput').value = d.customer;
  if (el('noteInput').value !== d.note) el('noteInput').value = d.note;

  // Items
  const list = el('slipItems');
  const empty = el('emptyItems');
  empty.hidden = d.items.length > 0;
  list.innerHTML = '';

  for (const item of d.items) {
    const li = document.createElement('li');
    li.className = 'slip-item';

    const main = document.createElement('div');
    main.className = 'item-main';
    const nameBtn = document.createElement('button');
    nameBtn.type = 'button';
    nameBtn.className = 'item-name-btn';
    nameBtn.title = t.editSlipItemTitle;
    const nameText = document.createElement('span');
    nameText.textContent = item.name;
    const editHint = document.createElement('span');
    editHint.className = 'item-edit-hint';
    editHint.setAttribute('aria-hidden', 'true');
    editHint.textContent = '✎';
    nameBtn.append(nameText, editHint);
    nameBtn.onclick = () => openItemForm({ mode: 'edit-slip-item', id: item.id });

    const unitMeta = document.createElement('div');
    unitMeta.className = 'item-unit-price';
    unitMeta.textContent = `${fmtMoney(item.price)} / ${item.unit || t.defaultUnit}`;
    main.append(nameBtn, unitMeta);

    const sub = document.createElement('div');
    sub.className = 'item-subtotal';
    sub.textContent = fmtMoney(item.price * item.qty);

    const controls = document.createElement('div');
    controls.className = 'item-controls';

    const stepper = document.createElement('div');
    stepper.className = 'qty-stepper';

    const minus = document.createElement('button');
    minus.type = 'button';
    minus.className = 'qty-btn';
    minus.setAttribute('aria-label', '−1');
    minus.textContent = '−';
    minus.disabled = item.qty <= 1;
    minus.onclick = () => updateItemQty(item.id, Math.max(1, item.qty - 1));

    const qtyInput = document.createElement('input');
    qtyInput.type = 'number';
    qtyInput.inputMode = 'numeric';
    qtyInput.min = '1';
    qtyInput.className = 'qty-input';
    qtyInput.value = String(item.qty);
    qtyInput.setAttribute('aria-label', t.qtyCol);
    qtyInput.onchange = () => {
      const val = Math.max(1, Math.round(Number(qtyInput.value) || 1));
      updateItemQty(item.id, val);
    };

    const plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'qty-btn';
    plus.setAttribute('aria-label', '+1');
    plus.textContent = '+';
    plus.onclick = () => updateItemQty(item.id, item.qty + 1);

    const unitSpan = document.createElement('span');
    unitSpan.className = 'qty-unit';
    unitSpan.textContent = item.unit || t.defaultUnit;

    stepper.append(minus, qtyInput, plus, unitSpan);

    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'remove-btn';
    rm.textContent = '✕';
    rm.setAttribute('aria-label', t.delBtn);
    rm.onclick = () => removeItem(item.id);

    controls.append(stepper, rm);
    li.append(main, sub, controls);
    list.append(li);
  }

  // Sender summary
  const p = state.profile;
  const parts = [];
  if (p.businessName) parts.push(p.businessName);
  if (p.phone) parts.push(p.phone);
  if (p.bankAccount) {
    const bankHead = [p.bankCode, p.bankName].filter(Boolean).join(' ');
    parts.push(`${bankHead ? bankHead + ' ' : ''}${p.bankAccount}`);
  }
  el('senderSummary').textContent = parts.length ? parts.join(' · ') : t.senderEmpty;
  el('editSenderInline').textContent = parts.length ? t.edit : t.setup;

  const hasDraftContent = d.items.length > 0 || Boolean(d.customer) || Boolean(d.note && d.note !== (state.profile.defaultNote || ''));
  if (el('slipUtilityRow')) el('slipUtilityRow').hidden = !hasDraftContent;
  if (el('deskClearSlip')) el('deskClearSlip').disabled = !hasDraftContent;

  // Totals
  const totals = calcTotals(d.items, state.prefs.taxEnabled, state.prefs.taxMode);
  const taxBox = el('taxBreakdown');
  if (state.prefs.taxEnabled) {
    taxBox.hidden = false;
    taxBox.textContent = state.prefs.taxMode === 'included'
      ? `${t.subtotal} ${fmtNum(totals.subtotal)} · ${t.taxIncl} ${fmtNum(totals.tax)}`
      : `${t.subtotal} ${fmtNum(totals.subtotal)} + ${t.taxExcl} ${fmtNum(totals.tax)}`;
  } else {
    taxBox.hidden = true;
  }
  el('grandTotal').textContent = fmtMoney(totals.total);
}

function renderQuickChips() {
  const box = el('quickChips');
  box.innerHTML = '';
  const ordered = getOrderedPresets().slice(0, 6);
  for (const preset of ordered) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    const nameSpan = document.createElement('span');
    nameSpan.textContent = '+ ' + preset.name;
    const priceSpan = document.createElement('span');
    priceSpan.className = 'chip-price';
    priceSpan.textContent = '$' + fmtNum(preset.price);
    btn.append(nameSpan, priceSpan);
    btn.onclick = () => addPresetToSlip(preset);
    box.append(btn);
  }
}

function renderPresetList(targetUl, query) {
  const q = (query || '').trim().toLowerCase();
  const t = ui();
  targetUl.innerHTML = '';
  const filtered = getOrderedPresets()
    .filter(p => !q || p.name.toLowerCase().includes(q));

  for (const preset of filtered) {
    const li = document.createElement('li');
    li.className = 'preset-row';

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'preset-add-btn';
    const name = document.createElement('span');
    name.className = 'preset-name';
    name.textContent = preset.name;
    const price = document.createElement('span');
    price.className = 'preset-price';
    price.textContent = `${fmtMoney(preset.price)} / ${preset.unit || t.defaultUnit}`;
    addBtn.append(name, price);
    addBtn.onclick = () => {
      addPresetToSlip(preset);
      if (!el('presetModal').hidden) closeModal('presetModal');
    };

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'preset-edit-btn';
    editBtn.textContent = t.edit;
    editBtn.onclick = () => openItemForm({ mode: 'edit-preset', id: preset.id });

    li.append(addBtn, editBtn);
    targetUl.append(li);
  }
}

function renderPrefs() {
  el('prefTaxEnabled').checked = Boolean(state.prefs.taxEnabled);
  el('prefTaxModeWrap').hidden = !state.prefs.taxEnabled;
  for (const radio of document.querySelectorAll('input[name="taxMode"]')) {
    radio.checked = radio.value === state.prefs.taxMode;
  }
}

// Draft Operations
function addPresetToSlip(preset) {
  preset.useCount = (preset.useCount || 0) + 1;
  const existing = state.draft.items.find(it => it.presetId === preset.id && it.price === preset.price && it.name === preset.name);
  if (existing) {
    existing.qty += 1;
  } else {
    state.draft.items.push({
      id: uid(),
      presetId: preset.id,
      name: preset.name,
      unit: preset.unit || ui().defaultUnit,
      price: Number(preset.price) || 0,
      qty: 1
    });
  }
  renderAll();
  showToast(ui().addedToast(preset.name));
}

function updateItemQty(id, nextQty) {
  if (nextQty <= 0) {
    removeItem(id);
    return;
  }
  const item = state.draft.items.find(it => it.id === id);
  if (!item) return;
  item.qty = nextQty;
  renderAll();
}

function removeItem(id) {
  const idx = state.draft.items.findIndex(it => it.id === id);
  if (idx === -1) return;
  const removed = state.draft.items[idx];
  state.draft.items.splice(idx, 1);
  renderAll();
  showToast(ui().removedToast(removed.name), () => {
    state.draft.items.splice(idx, 0, removed);
    renderAll();
  });
}

function clearDraftSlip() {
  if (!state.draft.items.length && !state.draft.customer && !state.draft.note) return;
  const snapshot = JSON.parse(JSON.stringify(state.draft));
  state.draft.items = [];
  state.draft.customer = '';
  state.draft.note = state.profile.defaultNote || '';
  renderAll();
  showToast(ui().clearedToast, () => {
    state.draft = snapshot;
    renderAll();
  });
}

function switchSlipType(nextType) {
  if (state.draft.type === nextType) return;
  state.draft.type = nextType;
  state.draft.number = makeSlipNumber(nextType, state.draft.date, state.seq);
  renderAll();
}

// Modal helpers
const MODAL_IDS = ['previewModal', 'presetModal', 'itemFormModal', 'profileModal', 'historyModal'];

function anyModalOpen() {
  return MODAL_IDS.some(id => !el(id).hidden);
}

function openModal(id) {
  if (!anyModalOpen() && document.activeElement instanceof HTMLElement) {
    lastFocusedBeforeModal = document.activeElement;
  }
  el(id).hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  el(id).hidden = true;
  if (!anyModalOpen()) {
    document.body.style.overflow = '';
    if (lastFocusedBeforeModal && lastFocusedBeforeModal.isConnected) {
      lastFocusedBeforeModal.focus({ preventScroll: true });
    }
    lastFocusedBeforeModal = null;
  }
}

// Item Form (Add/Edit Preset, Add One-Off, Edit Slip Item)
function openItemForm(ctx) {
  itemFormContext = ctx;
  const t = ui();
  const title = el('itemFormTitle');
  const nameIn = el('itemNameInput');
  const priceIn = el('itemPriceInput');
  const unitIn = el('itemUnitInput');
  const qtyField = el('itemQtyField');
  const qtyIn = el('itemQtyInput');
  const savePresetWrap = el('saveAsPresetWrap');
  const savePresetCheck = el('saveAsPresetCheck');
  const delBtn = el('deleteItemFormBtn');

  qtyField.hidden = true;
  savePresetWrap.hidden = true;
  savePresetCheck.checked = false;
  delBtn.hidden = true;

  if (ctx.mode === 'add-preset') {
    title.textContent = t.addPresetTitle;
    nameIn.value = '';
    priceIn.value = '';
    unitIn.value = t.defaultUnit;
  } else if (ctx.mode === 'edit-preset') {
    const p = state.presets.find(x => x.id === ctx.id);
    if (!p) return;
    title.textContent = t.editPresetTitle;
    nameIn.value = p.name;
    priceIn.value = String(p.price);
    unitIn.value = p.unit || t.defaultUnit;
    delBtn.hidden = false;
  } else if (ctx.mode === 'add-custom') {
    title.textContent = t.addCustomTitle;
    nameIn.value = '';
    priceIn.value = '';
    unitIn.value = t.defaultUnit;
    qtyField.hidden = false;
    qtyIn.value = '1';
    savePresetWrap.hidden = false;
  } else if (ctx.mode === 'edit-slip-item') {
    const it = state.draft.items.find(x => x.id === ctx.id);
    if (!it) return;
    title.textContent = t.editSlipItemTitle;
    nameIn.value = it.name;
    priceIn.value = String(it.price);
    unitIn.value = it.unit || t.defaultUnit;
    qtyField.hidden = false;
    qtyIn.value = String(it.qty);
    delBtn.hidden = false;
  }

  openModal('itemFormModal');
  setTimeout(() => nameIn.focus(), 40);
}

el('itemForm').onsubmit = e => {
  e.preventDefault();
  if (!itemFormContext) return;
  const name = el('itemNameInput').value.trim();
  const price = Math.max(0, Math.round(Number(el('itemPriceInput').value) || 0));
  const unit = el('itemUnitInput').value.trim() || ui().defaultUnit;
  const qty = Math.max(1, Math.round(Number(el('itemQtyInput').value) || 1));
  if (!name) return;

  if (itemFormContext.mode === 'add-preset') {
    const newId = uid();
    state.presets.unshift({ id: newId, name, unit, price, useCount: 1 });
    presetOrderIds.unshift(newId);
    showToast(ui().presetSavedToast);
  } else if (itemFormContext.mode === 'edit-preset') {
    const p = state.presets.find(x => x.id === itemFormContext.id);
    if (p) { p.name = name; p.price = price; p.unit = unit; }
    showToast(ui().presetSavedToast);
  } else if (itemFormContext.mode === 'add-custom') {
    let presetId;
    if (el('saveAsPresetCheck').checked) {
      presetId = uid();
      state.presets.unshift({ id: presetId, name, unit, price, useCount: 1 });
      presetOrderIds.unshift(presetId);
    }
    state.draft.items.push({ id: uid(), presetId, name, unit, price, qty });
    showToast(ui().addedToast(name));
  } else if (itemFormContext.mode === 'edit-slip-item') {
    const it = state.draft.items.find(x => x.id === itemFormContext.id);
    if (it) { it.name = name; it.price = price; it.unit = unit; it.qty = qty; }
  }

  closeModal('itemFormModal');
  renderAll();
};

let confirmDialogResolve = null;
function askConfirm(message, opts = {}) {
  const dlg = el('confirmDialog');
  if (!dlg || typeof dlg.showModal !== 'function') return Promise.resolve(false);
  if (confirmDialogResolve) {
    const prev = confirmDialogResolve;
    confirmDialogResolve = null;
    prev(false);
  }
  const u = ui();
  el('confirmTitle').textContent = opts.title || u.delBtn;
  el('confirmMessage').textContent = String(message || '');
  el('confirmCancelBtn').textContent = opts.cancelText || u.cancelBtn;
  el('confirmOkBtn').textContent = opts.okText || u.delBtn;
  return new Promise(resolve => {
    confirmDialogResolve = resolve;
    dlg.onclose = () => {
      const done = confirmDialogResolve;
      confirmDialogResolve = null;
      if (done) done(dlg.returnValue === 'ok');
    };
    dlg.returnValue = 'cancel';
    dlg.showModal();
    el('confirmCancelBtn')?.focus();
  });
}

el('deleteItemFormBtn').onclick = async () => {
  if (!itemFormContext) return;
  if (itemFormContext.mode === 'edit-preset') {
    if (!(await askConfirm(ui().confirmDeletePreset))) return;
    state.presets = state.presets.filter(x => x.id !== itemFormContext.id);
    closeModal('itemFormModal');
    renderAll();
    showToast(ui().presetDeletedToast);
  } else if (itemFormContext.mode === 'edit-slip-item') {
    const id = itemFormContext.id;
    closeModal('itemFormModal');
    removeItem(id);
  }
};

// Profile Modal
function openProfileModal() {
  const p = state.profile;
  el('bizNameInput').value = p.businessName || '';
  el('phoneInput').value = p.phone || '';
  el('lineIdInput').value = p.lineId || '';
  el('bankCodeInput').value = p.bankCode || '';
  el('bankNameInput').value = p.bankName || '';
  el('bankAccountInput').value = p.bankAccount || '';
  el('defaultNoteInput').value = p.defaultNote || '';
  openModal('profileModal');
}

el('profileForm').onsubmit = e => {
  e.preventDefault();
  const prevDefault = state.profile.defaultNote || '';
  state.profile = {
    businessName: el('bizNameInput').value.trim(),
    phone: el('phoneInput').value.trim(),
    lineId: el('lineIdInput').value.trim(),
    bankCode: el('bankCodeInput').value.trim(),
    bankName: el('bankNameInput').value.trim(),
    bankAccount: el('bankAccountInput').value.trim(),
    defaultNote: el('defaultNoteInput').value.trim()
  };
  if (!state.draft.note || state.draft.note === prevDefault) {
    state.draft.note = state.profile.defaultNote;
  }
  closeModal('profileModal');
  renderAll();
  showToast(ui().profileSavedToast);
};

// Delivery Preview & Slip Rendering
function buildSlipSnapshot(fromHistory = null) {
  if (fromHistory) return fromHistory;
  const totals = calcTotals(state.draft.items, state.prefs.taxEnabled, state.prefs.taxMode);
  return {
    id: uid(),
    type: state.draft.type,
    number: state.draft.number,
    date: state.draft.date,
    customer: state.draft.customer.trim(),
    note: state.draft.note.trim(),
    items: state.draft.items.map(x => ({ ...x })),
    taxEnabled: state.prefs.taxEnabled,
    taxMode: state.prefs.taxMode,
    ...totals,
    profile: { ...state.profile },
    createdAt: new Date().toISOString()
  };
}

function escapeHtml(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderPrintableSlip(slip) {
  const t = ui();
  const box = el('printableSlip');
  box.className = 'printable-slip ' + (slip.type === 'invoice' ? 'is-invoice' : 'is-quote');

  const p = slip.profile || state.profile;
  const biz = p.businessName || t.defaultBiz;
  const contactParts = [];
  if (p.phone) contactParts.push(p.phone);
  if (p.lineId) contactParts.push('LINE: ' + p.lineId);

  const bankParts = [p.bankCode, p.bankName, p.bankAccount].filter(Boolean);
  const rowsHtml = slip.items.map(it => `
    <tr>
      <td>${escapeHtml(it.name)}</td>
      <td class="num">${fmtNum(it.qty)} ${escapeHtml(it.unit || t.defaultUnit)}</td>
      <td class="num">${fmtNum(it.price)}</td>
      <td class="num">${fmtNum(it.price * it.qty)}</td>
    </tr>
  `).join('');

  const taxRows = slip.taxEnabled ? `
    <div class="slip-doc-total-row"><span>${t.subtotal}</span><span>${fmtMoney(slip.subtotal)}</span></div>
    <div class="slip-doc-total-row"><span>${slip.taxMode === 'included' ? t.taxIncl : t.taxExcl}</span><span>${fmtMoney(slip.tax)}</span></div>
  ` : '';

  const footerItems = [];
  if (slip.note) footerItems.push(`<div><strong>${t.note}：</strong>${escapeHtml(slip.note)}</div>`);
  if (bankParts.length) footerItems.push(`<div class="slip-doc-bank"><strong>${t.bankLabel}：</strong>${escapeHtml(bankParts.join(' '))}</div>`);

  box.innerHTML = `
    <div class="slip-doc-spine"></div>
    <div class="slip-doc-inner">
      <div class="slip-doc-top">
        <div>
          <h3 class="slip-doc-biz">${escapeHtml(biz)}</h3>
          ${contactParts.length ? `<p class="slip-doc-contact">${escapeHtml(contactParts.join(' · '))}</p>` : ''}
        </div>
        <div class="slip-stamp">${slip.type === 'invoice' ? t.invoiceStamp : t.quoteStamp}</div>
      </div>
      <div class="slip-doc-meta">
        <span>${t.slipNoLabel}：<strong class="mono-text">${escapeHtml(slip.number)}</strong></span>
        <span>${t.dateLabel}：<strong class="mono-text">${escapeHtml(String(slip.date || '').replaceAll('-', '/'))}</strong></span>
        ${slip.customer ? `<span>${t.customer}：<strong>${escapeHtml(slip.customer)}</strong></span>` : ''}
      </div>
      <table class="slip-doc-table">
        <thead>
          <tr>
            <th>${t.itemCol}</th>
            <th class="num">${t.qtyCol}</th>
            <th class="num">${t.unitPriceCol}</th>
            <th class="num">${t.amountCol}</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="slip-doc-totals">
        ${taxRows}
        <div class="slip-doc-total-row slip-doc-grand">
          <span>${t.total}</span>
          <span>${fmtMoney(slip.total)}</span>
        </div>
      </div>
      ${footerItems.length ? `<div class="slip-doc-footer">${footerItems.join('')}</div>` : ''}
    </div>
  `;
}

function markPreviewDelivered(mode) {
  if (isViewingHistorySlip) return;
  const t = ui();
  el('postDeliverText').textContent = mode === 'print' ? t.postDeliverPrintText : t.postDeliverImageText;
  el('postDeliverSaveBtn').textContent = t.postDeliverSaveBtn;
  el('postDeliverBar').hidden = false;
  el('saveAndNew').classList.add('is-highlighted');
}

async function openPreview(historySlip = null) {
  if (!historySlip && !state.draft.items.length) {
    showToast(ui().needItemsToast);
    return;
  }
  if (!historySlip) {
    if (openingPreview) return;
    const draft = state.draft;
    const key = compactDate(draft.date) + '-' + (draft.type === 'invoice' ? 'I' : 'Q');
    if (reservedDraft?.draft !== draft || reservedDraft.key !== key || reservedDraft.number !== draft.number) {
      openingPreview = true;
      let number;
      const ok = await writeLedger(latest => {
        number = makeSlipNumber(draft.type, draft.date, latest.seq);
        latest.seq[key] = (latest.seq[key] || 0) + 1;
        return true;
      });
      openingPreview = false;
      if (!ok || state.draft !== draft || !draft.items.length) return;
      if (key !== compactDate(draft.date) + '-' + (draft.type === 'invoice' ? 'I' : 'Q')) return;
      draft.number = number;
      reservedDraft = { draft, key, number };
    }
  }
  isViewingHistorySlip = Boolean(historySlip);
  activePreviewSlip = buildSlipSnapshot(historySlip);
  el('saveAndNew').hidden = isViewingHistorySlip;
  el('saveAndNew').classList.remove('is-highlighted');
  el('postDeliverBar').hidden = true;
  renderPrintableSlip(activePreviewSlip);
  openModal('previewModal');
}

async function saveDraftToHistoryAndReset() {
  if (savingSlip || isViewingHistorySlip || !activePreviewSlip || !state.draft.items.length) return;
  const snap = activePreviewSlip;
  savingSlip = true;
  const saved = await writeLedger(latest => {
    if (latest.history.some(row => row.id === snap.id || row.number === snap.number)) return false;
    latest.history.unshift(snap);
    return true;
  });
  savingSlip = false;
  reservedDraft = null;
  if (!saved) return;
  activePreviewSlip = null;

  // Fresh draft
  const nextDate = todayStr();
  state.draft = {
    type: state.draft.type,
    number: makeSlipNumber(state.draft.type, nextDate, state.seq),
    date: nextDate,
    customer: '',
    note: state.profile.defaultNote || '',
    items: []
  };

  refreshPresetOrder();
  closeModal('previewModal');
  renderAll();
  showToast(ui().savedHistoryToast);
}

// High-DPI Canvas PNG Card Generator (Zero external deps, crisp system CJK fonts)
function wrapTextLines(ctx, text, maxWidth) {
  const chars = [...String(text || '')];
  const lines = [];
  let line = '';
  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

function renderSlipToPngBlob(slip) {
  const t = ui();
  const W = 900;
  const scale = 2;
  const padX = 56;
  const innerW = W - padX * 2;
  const fontBase = 'system-ui, -apple-system, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif';

  // Measure height dynamically
  const probe = document.createElement('canvas').getContext('2d');
  probe.font = `500 24px ${fontBase}`;

  const itemLayouts = slip.items.map(it => {
    const nameLines = wrapTextLines(probe, it.name, 420);
    return { item: it, nameLines, rowH: Math.max(54, nameLines.length * 32 + 24) };
  });

  const p = slip.profile || state.profile;
  const bankText = [p.bankCode, p.bankName, p.bankAccount].filter(Boolean).join(' ');
  const noteLines = slip.note ? wrapTextLines(probe, `${t.note}：${slip.note}`, innerW - 24) : [];
  const bankLines = bankText ? wrapTextLines(probe, `${t.bankLabel}：${bankText}`, innerW - 36) : [];

  const itemsH = itemLayouts.reduce((s, r) => s + r.rowH, 0);
  const taxH = slip.taxEnabled ? 72 : 0;
  const hasFooter = noteLines.length > 0 || bankLines.length > 0;
  const footerH = hasFooter
    ? 22 + (noteLines.length ? noteLines.length * 30 + 10 : 0) + (bankLines.length ? bankLines.length * 30 + 26 : 0) + 28
    : 0;
  // Exact layout height: header+tableTop (252) + items + totals gap (22) + tax + grandTotal (44) + footer or bottom margin (36)
  const H = 252 + itemsH + 22 + taxH + (hasFooter ? 58 + footerH : 44 + 36);

  const canvas = document.createElement('canvas');
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  const isInv = slip.type === 'invoice';
  const accent = isInv ? '#a84232' : '#355446';

  // Outer warm paper background
  ctx.fillStyle = '#fbfaf6';
  ctx.fillRect(0, 0, W, H);

  // Top spine
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, W, 14);

  // Subtle paper border
  ctx.strokeStyle = '#dfd9cd';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, W - 2, H - 2);

  // Stamp box
  const stampText = isInv ? t.invoiceStamp : t.quoteStamp;
  ctx.font = `700 26px ${fontBase}`;
  const stampW = ctx.measureText(stampText).width + 38;
  const stampX = W - padX - stampW;
  const stampY = 44;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.strokeRect(stampX, stampY, stampW, 50);
  ctx.fillStyle = accent;
  ctx.textAlign = 'center';
  ctx.fillText(stampText, stampX + stampW / 2, stampY + 12);
  ctx.textAlign = 'left';

  // Header text bounded away from stamp box
  const headerMaxW = Math.max(200, stampX - padX - 24);
  const biz = p.businessName || t.defaultBiz;
  ctx.fillStyle = '#272623';
  ctx.font = `700 34px ${fontBase}`;
  ctx.textBaseline = 'top';
  ctx.fillText(biz, padX, 46, headerMaxW);

  const contact = [p.phone, p.lineId ? 'LINE: ' + p.lineId : ''].filter(Boolean).join('  ·  ');
  if (contact) {
    ctx.fillStyle = '#666057';
    ctx.font = `400 21px ${fontBase}`;
    ctx.fillText(contact, padX, 92, headerMaxW);
  }

  // Meta band
  let y = 142;
  ctx.strokeStyle = '#e2dcd0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(W - padX, y);
  ctx.stroke();

  y += 16;
  ctx.fillStyle = '#272623';
  ctx.font = `500 21px ${fontBase}`;
  const metaLeft = `${t.slipNoLabel}：${slip.number}    ${t.dateLabel}：${String(slip.date || '').replaceAll('-', '/')}`;
  ctx.fillText(metaLeft, padX, y, innerW * 0.62);
  if (slip.customer) {
    ctx.textAlign = 'right';
    ctx.fillText(`${t.customer}：${slip.customer}`, W - padX, y, innerW * 0.36);
    ctx.textAlign = 'left';
  }

  y += 42;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(W - padX, y);
  ctx.stroke();

  // Table header
  y += 18;
  ctx.fillStyle = '#6e695f';
  ctx.font = `600 20px ${fontBase}`;
  ctx.fillText(t.itemCol, padX, y);
  ctx.textAlign = 'right';
  ctx.fillText(t.qtyCol, W - padX - 245, y);
  ctx.fillText(t.unitPriceCol, W - padX - 125, y);
  ctx.fillText(t.amountCol, W - padX, y);
  ctx.textAlign = 'left';

  y += 34;
  ctx.strokeStyle = '#cfc7b8';
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(W - padX, y);
  ctx.stroke();

  // Table rows
  for (const row of itemLayouts) {
    const it = row.item;
    const rowTop = y + 14;
    ctx.fillStyle = '#272623';
    ctx.font = `500 23px ${fontBase}`;
    row.nameLines.forEach((ln, idx) => {
      ctx.fillText(ln, padX, rowTop + idx * 32);
    });
    ctx.textAlign = 'right';
    ctx.fillStyle = '#4a4740';
    ctx.fillText(`${fmtNum(it.qty)} ${it.unit || t.defaultUnit}`, W - padX - 245, rowTop);
    ctx.fillText(fmtNum(it.price), W - padX - 125, rowTop);
    ctx.fillStyle = '#272623';
    ctx.font = `600 23px ${fontBase}`;
    ctx.fillText(fmtNum(it.price * it.qty), W - padX, rowTop);
    ctx.textAlign = 'left';

    y += row.rowH;
    ctx.strokeStyle = '#ece6db';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(W - padX, y);
    ctx.stroke();
  }

  // Totals
  y += 22;
  ctx.textAlign = 'right';
  if (slip.taxEnabled) {
    ctx.fillStyle = '#6e695f';
    ctx.font = `400 22px ${fontBase}`;
    ctx.fillText(`${t.subtotal}   ${fmtMoney(slip.subtotal)}`, W - padX, y);
    y += 34;
    const taxLbl = slip.taxMode === 'included' ? t.taxIncl : t.taxExcl;
    ctx.fillText(`${taxLbl}   ${fmtMoney(slip.tax)}`, W - padX, y);
    y += 38;
  }

  ctx.fillStyle = '#272623';
  ctx.font = `700 32px ${fontBase}`;
  ctx.fillText(`${t.total}   ${fmtMoney(slip.total)}`, W - padX, y);
  ctx.textAlign = 'left';
  y += 58;

  // Footer (Note + Bank info)
  if (noteLines.length || bankLines.length) {
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = '#cfc7b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(W - padX, y);
    ctx.stroke();
    ctx.setLineDash([]);
    y += 22;

    if (noteLines.length) {
      ctx.fillStyle = '#5c574f';
      ctx.font = `400 21px ${fontBase}`;
      for (const ln of noteLines) {
        ctx.fillText(ln, padX, y);
        y += 30;
      }
      y += 10;
    }

    if (bankLines.length) {
      const boxH = bankLines.length * 30 + 26;
      ctx.fillStyle = '#f2efe8';
      ctx.fillRect(padX, y, innerW, boxH);
      ctx.fillStyle = '#272623';
      ctx.font = `600 21px ${fontBase}`;
      let by = y + 14;
      for (const ln of bankLines) {
        ctx.fillText(ln, padX + 16, by);
        by += 30;
      }
    }
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('PNG export failed'))), 'image/png');
  });
}

async function shareOrDownloadImage() {
  if (!activePreviewSlip) return;
  const slip = activePreviewSlip;
  const t = ui();
  const label = slip.type === 'invoice' ? t.invoice : t.quote;
  const filename = `${label}_${slip.number}.png`;

  try {
    const blob = await renderSlipToPngBlob(slip);
    const file = new File([blob], filename, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: `${label} ${slip.number}` });
      markPreviewDelivered('image');
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast(t.imageDownloadedToast);
    markPreviewDelivered('image');
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    showToast(String(err.message || err));
  }
}

// History Modal
function renderHistoryModal() {
  const t = ui();
  const list = el('historyList');
  const empty = el('emptyHistory');
  list.innerHTML = '';
  empty.hidden = state.history.length > 0;

  for (const slip of state.history) {
    const li = document.createElement('li');
    li.className = 'history-card';

    const top = document.createElement('div');
    top.className = 'history-top';

    const meta = document.createElement('div');
    meta.className = 'history-meta';
    const pill = document.createElement('span');
    pill.className = 'type-pill ' + slip.type;
    pill.textContent = slip.type === 'invoice' ? t.invoice : t.quote;
    const info = document.createElement('span');
    info.className = 'mono-text';
    info.textContent = `${slip.number} · ${slip.date}${slip.customer ? ' · ' + slip.customer : ''}`;
    meta.append(pill, info);

    const total = document.createElement('div');
    total.className = 'history-total';
    total.textContent = fmtMoney(slip.total);
    top.append(meta, total);

    const actions = document.createElement('div');
    actions.className = 'history-actions';

    const viewBtn = document.createElement('button');
    viewBtn.type = 'button';
    viewBtn.className = 'mini-btn';
    viewBtn.textContent = t.viewBtn;
    viewBtn.onclick = () => {
      closeModal('historyModal');
      openPreview(slip);
    };
    actions.append(viewBtn);

    if (slip.type === 'quote') {
      const toInv = document.createElement('button');
      toInv.type = 'button';
      toInv.className = 'mini-btn accent-text';
      toInv.textContent = t.toInvoiceBtn;
      toInv.onclick = () => {
        const d = todayStr();
        state.draft = {
          type: 'invoice',
          number: makeSlipNumber('invoice', d, state.seq),
          date: d,
          customer: slip.customer || '',
          note: slip.note || state.profile.defaultNote || '',
          items: slip.items.map(x => ({ ...x, id: uid() }))
        };
        closeModal('historyModal');
        renderAll();
        showToast(t.convertedToast);
      };
      actions.append(toInv);
    }

    const dupBtn = document.createElement('button');
    dupBtn.type = 'button';
    dupBtn.className = 'mini-btn';
    dupBtn.textContent = t.dupBtn;
    dupBtn.onclick = () => {
      const d = todayStr();
      state.draft = {
        type: slip.type,
        number: makeSlipNumber(slip.type, d, state.seq),
        date: d,
        customer: slip.customer || '',
        note: slip.note || '',
        items: slip.items.map(x => ({ ...x, id: uid() }))
      };
      closeModal('historyModal');
      renderAll();
      showToast(t.duplicatedToast);
    };
    actions.append(dupBtn);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'danger-link';
    delBtn.textContent = t.delBtn;
    delBtn.onclick = async () => {
      if (!(await askConfirm(t.confirmDeleteHistory, { title: t.delBtn, cancelText: t.cancelBtn, okText: t.delBtn }))) return;
      if (!await writeLedger(latest => {
        if (!sameRecord(latest.history.find(x => x.id === slip.id), slip)) return false;
        latest.history = latest.history.filter(x => x.id !== slip.id);
        return true;
      })) return;
      renderAll();
      renderHistoryModal();
    };
    actions.append(delBtn);

    li.append(top, actions);
    list.append(li);
  }
}

// JSON Backup Export / Import
function exportBackup() {
  const payload = {
    app: 'quick-quote',
    exportedAt: new Date().toISOString(),
    data: state
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.download = `quick-quote-backup-${compactDate(todayStr())}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  showToast(ui().backupExportedToast);
}

function importBackupFile(file) {
  if (!file) return;
  const reader = new FileReader();
  const previousHistory = state.history;
  reader.onload = async () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      const data = parsed?.app === 'quick-quote' && parsed.data ? parsed.data : parsed;
      if (!data || typeof data !== 'object' || Array.isArray(data) ||
          !Array.isArray(data.presets) || !Array.isArray(data.history)) {
        throw new Error('bad format');
      }
      const incoming = normalizeState(data);
      if (!await writeLedger(latest => {
        if (!sameRecord(latest.history, previousHistory)) return false;
        for (const [key, value] of Object.entries(latest.seq)) {
          incoming.seq[key] = Math.max(incoming.seq[key] || 0, value);
        }
        Object.assign(latest, incoming);
        return true;
      })) return;
      state = incoming;
      previousFields = structuredClone(localFields());
      reservedDraft = null;
      refreshPresetOrder();
      renderAll();
      renderHistoryModal();
      showToast(ui().backupImportedToast);
    } catch {
      showToast(ui().backupInvalidToast);
    }
  };
  reader.readAsText(file);
}

// Language Translation
function translate() {
  const code = currentLangCode();
  const t = messages[code];
  const u = ui();
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  const localTitle = LOCAL_TITLES[code] || u.appTitle;
  document.title = localTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  el('shareAppBtn').setAttribute('aria-label', t.shareApp);
  el('shareAppBtn').setAttribute('title', t.shareApp);
  el('errorBannerText').textContent = t.errorNotice;
  el('errorReloadBtn').textContent = t.reloadApp;
  el('errorResetBtn').textContent = t.resetApp;
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];

  // App UI labels
  el('appTitle').textContent = localTitle;
  el('labelHistory').textContent = u.history;
  el('labelProfile').textContent = u.profile;
  el('catalogTitle').textContent = u.catalogTitle;
  el('deskAddPreset').textContent = u.addPreset;
  el('deskAddCustom').textContent = u.addCustom;
  el('presetSearch').placeholder = u.searchPreset;
  el('modalPresetSearch').placeholder = u.searchPreset;
  el('typeQuote').textContent = u.quote;
  el('typeInvoice').textContent = u.invoice;
  el('labelCustomer').textContent = u.customer;
  el('customerInput').placeholder = u.customerPh;
  el('labelNote').textContent = u.note;
  el('noteInput').placeholder = u.notePh;
  el('emptyTitle').textContent = u.emptyTitle;
  el('emptySub').textContent = u.emptySub;
  el('labelQuickPresets').textContent = u.quickPresets;
  el('openPresetDrawer').textContent = u.allManage;
  el('mobileAddCustom').textContent = u.addCustom;
  el('clearSlip').textContent = u.clearSlip;
  el('deskClearSlip').textContent = u.clearShort;
  el('labelTotal').textContent = u.total;
  el('previewTear').textContent = u.previewTear;
  el('closePreview').textContent = u.backEdit;
  el('saveAndNew').textContent = u.saveAndNew;
  el('shareImageBtn').textContent = canNativeShareFiles() ? u.shareImage : u.downloadImage;
  el('printPdfBtn').textContent = u.printPdf;
  el('postDeliverText').textContent = u.postDeliverImageText;
  el('postDeliverSaveBtn').textContent = u.postDeliverSaveBtn;

  // Modals: Preset, Item Form, Profile, History
  el('presetModalTitle').textContent = u.presetModalTitle;
  el('modalAddPreset').textContent = u.modalAddPreset;
  el('labelItemName').textContent = u.labelItemName;
  el('itemNameInput').placeholder = u.itemNamePh;
  el('labelItemPrice').textContent = u.labelItemPrice;
  el('itemPriceInput').placeholder = u.itemPricePh;
  el('labelItemUnit').textContent = u.labelItemUnit;
  el('itemUnitInput').placeholder = u.itemUnitPh;
  el('labelItemQty').textContent = u.labelItemQty;
  el('labelSaveAsPreset').textContent = u.labelSaveAsPreset;
  el('deleteItemFormBtn').textContent = u.deleteItemFormBtn;
  el('cancelItemForm').textContent = u.cancelBtn;
  el('submitItemForm').textContent = u.saveBtn;

  el('profileModalTitle').textContent = u.profileModalTitle;
  el('profilePrivacyNote').textContent = u.profilePrivacyNote;
  el('labelBizName').textContent = u.labelBizName;
  el('bizNameInput').placeholder = u.bizNamePh;
  el('labelPhone').textContent = u.labelPhone;
  el('phoneInput').placeholder = u.phonePh;
  el('labelLineId').textContent = u.labelLineId;
  el('lineIdInput').placeholder = u.lineIdPh;
  el('labelBankCode').textContent = u.labelBankCode;
  el('bankCodeInput').placeholder = u.bankCodePh;
  el('labelBankName').textContent = u.labelBankName;
  el('bankNameInput').placeholder = u.bankNamePh;
  el('labelBankAccount').textContent = u.labelBankAccount;
  el('bankAccountInput').placeholder = u.bankAccountPh;
  el('labelDefaultNote').textContent = u.labelDefaultNote;
  el('defaultNoteInput').placeholder = u.defaultNotePh;
  el('cancelProfile').textContent = u.cancelBtn;
  el('saveProfile').textContent = u.saveProfileBtn;

  el('historyModalTitle').textContent = u.historyModalTitle;
  el('backupHint').textContent = u.backupHint;
  el('exportBackupBtn').textContent = u.exportBackupBtn;
  el('importBackupBtn').textContent = u.importBackupBtn;
  el('emptyHistoryText').textContent = u.emptyHistory;

  for (const closeId of ['closePresetModal', 'closeItemForm', 'closeProfileModal', 'closeHistoryModal']) {
    if (el(closeId)) el(closeId).setAttribute('aria-label', t.close);
  }

  el('helpPrefsTitle').textContent = u.helpPrefsTitle;
  el('labelPrefLanguage').textContent = u.labelPrefLanguage;
  el('labelPrefTax').textContent = u.helpTaxLabel;
  el('labelTaxExcl').textContent = u.helpTaxExcl;
  el('labelTaxIncl').textContent = u.helpTaxIncl;
  el('helpUsageTitle').textContent = u.helpUsageTitle;
  el('helpUsageP1').innerHTML = u.helpUsageP1;
  el('helpUsageP2').innerHTML = u.helpUsageP2;
  el('helpUsageP3').innerHTML = u.helpUsageP3;
  if (el('helpMultiInstall')) el('helpMultiInstall').textContent = u.helpMultiInstall;

  renderAll();
}

// Event Bindings
language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => helpDialog.showModal();
el('shareAppBtn').onclick = shareAppLink;

// Global error escape hatch
function showErrorEscapeHatch() {
  const banner = el('errorBanner');
  if (!banner) return;
  const code = currentLangCode();
  const t = messages[code] || messages.en;
  el('errorBannerText').textContent = t.errorNotice;
  el('errorReloadBtn').textContent = t.reloadApp;
  el('errorResetBtn').textContent = t.resetApp;
  banner.hidden = false;
}

function reloadPage() {
  const fn = location['reload'];
  if (typeof fn === 'function') fn.call(location);
  else location.assign(location.href);
}

el('errorReloadBtn').onclick = reloadPage;
el('errorResetBtn').onclick = async () => {
  const code = currentLangCode();
  const t = messages[code] || messages.en;
  let original;
  try { original = localStorage.getItem(stateStorageKey); } catch { return showToast(ui().historyUnavailable); }
  if (!(await askConfirm(t.resetConfirm, { title: t.resetApp, cancelText: ui().cancelBtn, okText: t.resetApp }))) return;
  const reset = () => {
    if (localStorage.getItem(stateStorageKey) !== original) return false;
    localStorage.removeItem(stateStorageKey);
    return true;
  };
  try {
    if (!(navigator.locks ? await navigator.locks.request(stateStorageKey, reset) : reset())) return showToast(ui().historyConflict);
  } catch { return showToast(ui().historyUnavailable); }
  try { localStorage.removeItem(langStorageKey); } catch {}
  reloadPage();
};
el('confirmCancelBtn').onclick = () => el('confirmDialog').close('cancel');
el('confirmOkBtn').onclick = () => el('confirmDialog').close('ok');
el('confirmDialog').addEventListener('click', ev => {
  if (ev.target === el('confirmDialog')) el('confirmDialog').close('cancel');
});

window.addEventListener('error', event => {
  if (event && event.message && /ResizeObserver loop/i.test(event.message)) return;
  showErrorEscapeHatch();
});

window.addEventListener('unhandledrejection', event => {
  const reason = event && event.reason;
  if (reason && reason.name === 'AbortError') return;
  showErrorEscapeHatch();
});

el('typeQuote').onclick = () => switchSlipType('quote');
el('typeInvoice').onclick = () => switchSlipType('invoice');
el('slipDate').onchange = e => {
  state.draft.date = e.target.value || todayStr();
  state.draft.number = makeSlipNumber(state.draft.type, state.draft.date, state.seq);
  renderAll();
};
el('customerInput').oninput = e => { state.draft.customer = e.target.value; saveState(); };
el('noteInput').oninput = e => { state.draft.note = e.target.value; saveState(); };

el('deskAddPreset').onclick = () => openItemForm({ mode: 'add-preset' });
el('deskAddCustom').onclick = () => openItemForm({ mode: 'add-custom' });
el('mobileAddCustom').onclick = () => openItemForm({ mode: 'add-custom' });
el('modalAddPreset').onclick = () => openItemForm({ mode: 'add-preset' });

el('presetSearch').oninput = e => renderPresetList(el('deskPresetList'), e.target.value);
el('modalPresetSearch').oninput = e => renderPresetList(el('modalPresetList'), e.target.value);

el('openPresetDrawer').onclick = () => {
  el('modalPresetSearch').value = '';
  renderPresetList(el('modalPresetList'), '');
  openModal('presetModal');
};
el('closePresetModal').onclick = () => closeModal('presetModal');

el('closeItemForm').onclick = () => closeModal('itemFormModal');
el('cancelItemForm').onclick = () => closeModal('itemFormModal');

el('openProfile').onclick = openProfileModal;
el('editSenderInline').onclick = openProfileModal;
el('closeProfileModal').onclick = () => closeModal('profileModal');
el('cancelProfile').onclick = () => closeModal('profileModal');

el('openHistory').onclick = () => {
  renderHistoryModal();
  openModal('historyModal');
};
el('closeHistoryModal').onclick = () => closeModal('historyModal');

el('clearSlip').onclick = clearDraftSlip;
el('deskClearSlip').onclick = clearDraftSlip;

el('previewTear').onclick = () => openPreview(null);
el('closePreview').onclick = () => closeModal('previewModal');
el('saveAndNew').onclick = saveDraftToHistoryAndReset;
el('postDeliverSaveBtn').onclick = saveDraftToHistoryAndReset;
el('shareImageBtn').onclick = shareOrDownloadImage;
el('printPdfBtn').onclick = () => {
  window.print();
  markPreviewDelivered('print');
};

el('exportBackupBtn').onclick = exportBackup;
el('importBackupBtn').onclick = () => el('importBackupFile').click();
el('importBackupFile').onchange = e => {
  importBackupFile(e.target.files?.[0]);
  e.target.value = '';
};

// Preferences in Help Dialog
el('prefTaxEnabled').onchange = e => {
  state.prefs.taxEnabled = e.target.checked;
  renderAll();
};
for (const radio of document.querySelectorAll('input[name="taxMode"]')) {
  radio.onchange = e => {
    if (e.target.checked) {
      state.prefs.taxMode = e.target.value;
      renderAll();
    }
  };
}

// Backdrop, Escape & ? shortcut
for (const modalId of MODAL_IDS) {
  const backdrop = el(modalId);
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeModal(modalId);
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (helpDialog?.open) return;
    for (const modalId of ['itemFormModal', 'previewModal', 'presetModal', 'profileModal', 'historyModal']) {
      if (!el(modalId).hidden) {
        closeModal(modalId);
        break;
      }
    }
    return;
  }
  if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
    if (!helpDialog.open) {
      e.preventDefault();
      helpDialog.showModal();
    }
  }
});

// Init
translate();
if (!navigator.locks) showToast(ui().singleTab);

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
