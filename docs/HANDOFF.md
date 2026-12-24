# 專案交接（quick-quote）

## 目標與使用情境
- 產品名稱：`quick-quote`（英文 `Quick Quote`、繁中 `報價請款單`）
- 目標族群：接案者、小店老闆、水電／維修師傅現場 30 秒快速開立報價單或請款單。
- 實體隱喻：實體二聯估價單本（暖白紙感、等寬數字、虛線撕裂口、朱紅／墨綠印章感，撕下交付、底稿留本機）。

## 使用者已確認的偏好、專案例外及原因
- 本版（v001）依使用者授權「先完全依你的判斷做一版，我之後再檢查」採用提案推薦方案（1A `報價請款單`、2A PNG 圖卡＋列印 PDF、3A 5% 營業稅預設關閉可於 `?` 開啟、4A 手機下方高頻晶片＋全部抽屜，並提供底稿 JSON 匯出／匯入備份）。
- 依 `EFFICIENCY.md` 階段 A，目前 UI 主文案先以繁體中文為主＋英文備援集中於 `app.js` 的 `UI_COPY`，待介面定案後於階段 B 一次補齊 18 語系與公開清單名稱（`tools/directory-names.json`）。
- 隱私考量：不提供帶客戶／金額／匯款資訊的 URL 參數與 Siri 捷徑。

## 檔案分工、資料保存、版本與快取機制
- `index.html`：主頁面、單據紙卡、五組彈層（預覽撕下、常用管理、項目表單、我的資料、底稿）與標準 `?` 說明對話框。
- `style.css`：無印極簡樣式、手機直向與平板／桌機雙欄響應式配置、`@media print` A4/A5 乾淨列印。
- `app.js`：狀態管理、單據計算（含 5% 含稅／未稅）、高解析 Canvas PNG 圖卡繪製、Web Share API 分享／下載、底稿與報價轉請款、JSON 備份還原。
- 資料保存：`localStorage` 鍵名 `quick-quote.language`、`quick-quote.state`（全本機保存）。
- 版本與快取：`version.js`（目前 `v001`）、`sw.js`（瀏覽器與安裝版快取隔離）、`site.js`（`canApplyUpdate()` 保護未清空單據）。

## 單檔離線版產生與驗收、授權和素材來源
- 使用 `node tools/icons.mjs` 產生純程式繪製紙本圖示 PNG（無第三方圖檔），`node tools/offline.mjs` 產生 `offline.html`。
- 授權：MIT © 2026 TaiOne。

## 本次更新的通用偏好與範本同步狀態
- 由最新 `webapp-kit` 範本建立，保留 `.webapp-kit` 與 `docs/WEBAPP-RULES.md` 快照。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 尚未提交 Git，尚未發布 GitHub Pages，尚未登記於公開目錄（等待使用者檢查與另行確認 `git & gh`）。

## 本機預覽、測試、建置及發布指令
```powershell
cd C:\projects\webApp\quick-quote
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 尚未初始化 Git（遵守未獲 `git & gh` 授權前不建庫、不提交原則）。

## 如何查核線上版本與本機待發布內容
- 尚未發布線上版；目前全部檔案位於本機 `C:\projects\webApp\quick-quote`。

## 統計、搜尋驗證及索引狀態
- `site.js` 已預留 `quick-quote` 公開線上頁面瀏覽統計（本機與離線不觸發）。

## 已測項目與結果、實機待測項目
- `node --check app.js` / `site.js`：PASS
- 靜態 HTML/JS 掃描：129 個 `id`、0 重複、0 遺漏參考：PASS
- `node --test tools/verify.mjs`：17/17 PASS（1 項 `directory-names.json` 為階段 B 發布前待填項目，依範本自動略過）
- 無頭 Edge 煙霧測試：桌面 `1280×800` 與手機 `390×844` 無水平溢位、主按鍵可見、0 錯誤，走完加入常用／調數量／預覽撕下／PNG 圖卡產生（118 KB）／留底開新單／底稿轉請款單／5% 稅金／重整還原／清空復原全流程：PASS
- 實機待測：iPhone Safari / Android Chrome 原生分享 PNG 到 LINE、實機螢幕鍵盤捲動與加入主畫面多份安裝。

## 已知限制與下一步
- 階段 B（待使用者確認 UI 後）：補齊 18 語系翻譯、`tools/directory-names.json`、說明底部 R042 清單連結檢查，以及確認 `git & gh` 存檔發布。
