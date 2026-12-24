'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'quick-quote.language';
const stateStorageKey = 'quick-quote.state';
const language = el('language');
const helpDialog = document.querySelector('dialog');

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

// Centralized UI copy (Stage A: zh-TW primary + clean en fallback, ready for Stage B 18-lang expansion)
const UI_COPY = {
  'zh-TW': {
    appTitle: '報價請款單',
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
    printPdf: '存成 PDF / 列印',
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
    emptyHistory: '尚未留存任何底稿',
    viewBtn: '預覽',
    toInvoiceBtn: '轉請款單',
    dupBtn: '複製重開',
    delBtn: '刪除',
    confirmDeleteHistory: '確定要刪除這筆底稿嗎？',
    confirmDeletePreset: '確定要刪除這個常用項目嗎？',
    defaultUnit: '式',
    defaultBiz: '報價／請款單'
  },
  en: {
    appTitle: 'Quick Quote',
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
    printPdf: 'Save PDF / Print',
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
    emptyHistory: 'No saved slips yet',
    viewBtn: 'View',
    toInvoiceBtn: 'To Invoice',
    dupBtn: 'Duplicate',
    delBtn: 'Delete',
    confirmDeleteHistory: 'Delete this saved slip?',
    confirmDeletePreset: 'Delete this saved item?',
    defaultUnit: 'ea',
    defaultBiz: 'Quote / Invoice'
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
const fmtMoney = n => 'NT$ ' + Math.round(Number(n) || 0).toLocaleString('en-US');
const fmtNum = n => Math.round(Number(n) || 0).toLocaleString('en-US');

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
  return [
    { id: uid(), name: '基本出勤檢修', unit: '次', price: 800, useCount: 4 },
    { id: uid(), name: '更換牆面雙插座', unit: '組', price: 600, useCount: 3 },
    { id: uid(), name: '更換水龍頭軟管', unit: '條', price: 450, useCount: 2 },
    { id: uid(), name: '場勘與報價諮詢', unit: '趟', price: 500, useCount: 1 }
  ];
}

function createInitialState() {
  const date = todayStr();
  const seq = {};
  return {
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

function loadState() {
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const base = createInitialState();
    const merged = {
      profile: { ...base.profile, ...(parsed.profile || {}) },
      prefs: { ...base.prefs, ...(parsed.prefs || {}) },
      presets: Array.isArray(parsed.presets) ? parsed.presets : base.presets,
      draft: { ...base.draft, ...(parsed.draft || {}), items: Array.isArray(parsed.draft?.items) ? parsed.draft.items : [] },
      history: Array.isArray(parsed.history) ? parsed.history : [],
      seq: parsed.seq && typeof parsed.seq === 'object' ? parsed.seq : {}
    };
    if (!merged.draft.date) merged.draft.date = todayStr();
    if (!merged.draft.number) merged.draft.number = makeSlipNumber(merged.draft.type, merged.draft.date, merged.seq);
    return merged;
  } catch {
    return createInitialState();
  }
}

let state = loadState();
let activePreviewSlip = null; // null = current draft, or a history record object
let itemFormContext = null;   // { mode: 'add-preset' | 'edit-preset' | 'add-custom' | 'edit-slip-item', id? }
let toastTimer = null;
let undoHandler = null;

function saveState() {
  globalThis.__quickQuoteBusy = state.draft.items.length > 0;
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(state));
  } catch {}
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

function showToast(text, onUndo = null) {
  const toast = el('toast');
  el('toastText').textContent = text;
  const btn = el('toastUndo');
  undoHandler = onUndo;
  if (onUndo) {
    btn.textContent = ui().undo;
    btn.hidden = false;
  } else {
    btn.hidden = true;
  }
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
    undoHandler = null;
  }, onUndo ? 5000 : 2400);
}

el('toastUndo').onclick = () => {
  if (undoHandler) undoHandler();
  el('toast').hidden = true;
  clearTimeout(toastTimer);
  undoHandler = null;
};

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
    nameBtn.textContent = item.name;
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
    minus.onclick = () => updateItemQty(item.id, item.qty - 1);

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
  const sorted = [...state.presets].sort((a, b) => (b.useCount || 0) - (a.useCount || 0)).slice(0, 6);
  for (const preset of sorted) {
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
  const filtered = [...state.presets]
    .sort((a, b) => (b.useCount || 0) - (a.useCount || 0))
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
function openModal(id) {
  el(id).hidden = false;
}

function closeModal(id) {
  el(id).hidden = true;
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
    state.presets.unshift({ id: uid(), name, unit, price, useCount: 1 });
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

el('deleteItemFormBtn').onclick = () => {
  if (!itemFormContext) return;
  if (itemFormContext.mode === 'edit-preset') {
    if (!confirm(ui().confirmDeletePreset)) return;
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
    <div class="slip-doc-total-row"><span>${t.subtotal}</span><span>NT$ ${fmtNum(slip.subtotal)}</span></div>
    <div class="slip-doc-total-row"><span>${slip.taxMode === 'included' ? t.taxIncl : t.taxExcl}</span><span>NT$ ${fmtNum(slip.tax)}</span></div>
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
        <span>${t.dateLabel}：<strong class="mono-text">${escapeHtml(slip.date.replaceAll('-', '/'))}</strong></span>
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
          <span>NT$ ${fmtNum(slip.total)}</span>
        </div>
      </div>
      ${footerItems.length ? `<div class="slip-doc-footer">${footerItems.join('')}</div>` : ''}
    </div>
  `;
}

function openPreview(historySlip = null) {
  if (!historySlip && !state.draft.items.length) {
    showToast(ui().needItemsToast);
    return;
  }
  activePreviewSlip = buildSlipSnapshot(historySlip);
  el('saveAndNew').hidden = Boolean(historySlip);
  renderPrintableSlip(activePreviewSlip);
  openModal('previewModal');
}

function saveDraftToHistoryAndReset() {
  if (!state.draft.items.length) return;
  const snap = buildSlipSnapshot(null);
  state.history.unshift(snap);

  // Increment daily sequence
  const prefix = state.draft.type === 'invoice' ? 'I' : 'Q';
  const seqKey = `${compactDate(state.draft.date)}-${prefix}`;
  state.seq[seqKey] = (state.seq[seqKey] || 0) + 1;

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
  const footerH = (noteLines.length ? noteLines.length * 30 + 18 : 0) + (bankLines.length ? bankLines.length * 30 + 36 : 0);
  const H = 290 + itemsH + taxH + 110 + (footerH ? footerH + 34 : 0) + 44;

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

  // Header: Business & Stamp
  const biz = p.businessName || t.defaultBiz;
  ctx.fillStyle = '#272623';
  ctx.font = `700 34px ${fontBase}`;
  ctx.textBaseline = 'top';
  ctx.fillText(biz, padX, 46);

  const contact = [p.phone, p.lineId ? 'LINE: ' + p.lineId : ''].filter(Boolean).join('  ·  ');
  if (contact) {
    ctx.fillStyle = '#6e695f';
    ctx.font = `400 21px ${fontBase}`;
    ctx.fillText(contact, padX, 92);
  }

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
  const metaLeft = `${t.slipNoLabel}：${slip.number}    ${t.dateLabel}：${slip.date.replaceAll('-', '/')}`;
  ctx.fillText(metaLeft, padX, y);
  if (slip.customer) {
    ctx.textAlign = 'right';
    ctx.fillText(`${t.customer}：${slip.customer}`, W - padX, y);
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
    ctx.fillText(`${t.subtotal}   NT$ ${fmtNum(slip.subtotal)}`, W - padX, y);
    y += 34;
    const taxLbl = slip.taxMode === 'included' ? t.taxIncl : t.taxExcl;
    ctx.fillText(`${taxLbl}   NT$ ${fmtNum(slip.tax)}`, W - padX, y);
    y += 38;
  }

  ctx.fillStyle = '#272623';
  ctx.font = `700 32px ${fontBase}`;
  ctx.fillText(`${t.total}   NT$ ${fmtNum(slip.total)}`, W - padX, y);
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
    delBtn.onclick = () => {
      if (!confirm(t.confirmDeleteHistory)) return;
      state.history = state.history.filter(x => x.id !== slip.id);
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
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      const data = parsed?.app === 'quick-quote' && parsed.data ? parsed.data : parsed;
      if (!data || !Array.isArray(data.presets) || !Array.isArray(data.history)) {
        throw new Error('bad format');
      }
      const base = createInitialState();
      state = {
        profile: { ...base.profile, ...(data.profile || {}) },
        prefs: { ...base.prefs, ...(data.prefs || {}) },
        presets: data.presets,
        draft: data.draft ? { ...base.draft, ...data.draft } : base.draft,
        history: data.history,
        seq: data.seq && typeof data.seq === 'object' ? data.seq : {}
      };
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
  el('shareImageBtn').textContent = u.shareImage;
  el('printPdfBtn').textContent = u.printPdf;
  el('emptyHistoryText').textContent = u.emptyHistory;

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
el('shareImageBtn').onclick = shareOrDownloadImage;
el('printPdfBtn').onclick = () => window.print();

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

// Backdrop & Escape close
for (const modalId of ['previewModal', 'presetModal', 'itemFormModal', 'profileModal', 'historyModal']) {
  const backdrop = el(modalId);
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeModal(modalId);
  });
}

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  for (const modalId of ['itemFormModal', 'previewModal', 'presetModal', 'profileModal', 'historyModal']) {
    if (!el(modalId).hidden) {
      closeModal(modalId);
      break;
    }
  }
});

// Init
translate();
