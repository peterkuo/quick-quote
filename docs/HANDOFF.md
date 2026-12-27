# 專案交接（quick-quote）

## 目標與使用情境
- 產品名稱：`quick-quote`（英文 `Quick Quote`、繁中 `報價請款單`）
- 目標族群：接案者、小店老闆、水電／維修師傅現場 30 秒快速開立報價單或請款單。
- 實體隱喻：實體二聯估價單本（暖白紙感、等寬數字、虛線打孔撕裂口、墨綠報價／朱紅請款印章感，撕下交付、底稿留本機）。

## 使用者已確認的偏好、專案例外及原因
- 本版（`v004`）依 Wave 3 完成底線修繕（前版 `v003` 依 `docs/REVIEW.md` 完成 Top 3 高槓桿修繕）：
  1. **鎖定點擊當下常用項目順序**：改以單張單據期間固定排序（`presetOrderIds`），僅於初始化、留底開新單、匯入備份時依 `useCount` 刷新，解決連點常用晶片／清單邊點邊換位誤觸。
  2. **打通「傳送圖卡／列印 PDF → 留底開新單」閉環**：預覽交付後自動顯示 `#postDeliverBar` 高對比引導條與一鍵「✓ 留底並開新單」並同步高亮頂部 `#saveAndNew`；依 `navigator.canShare({ files })` 區分手機分享與桌機下載 PNG 文案。
  3. **補齊 4 座彈層完整多語翻譯與頁首瘦身**：將 `<select id="language">` 收進 `?` 偏好設定，手機頂欄縮回單列並減少 `--top-gap`；補齊 `#presetModal`、`#itemFormModal`、`#profileModal`、`#historyModal` 全部欄位與按鈕翻譯，並依語系提供對應預設品項與幣別符號（`NT$` / `$`）。
  4. **清理手機紙卡邊界與防誤觸**：將 `.mobile-quick-zone` 移出 `#paperCard` 成為獨立快選盤；`#clearSlip` 移離常用快選高頻區且空白時自動隱藏；明細 `−` 按鈕在數量為 `1` 時停用（與輸入框行為一致，刪除改由右側 `✕` 搭配 5 秒 Undo）；品名按鈕加上 `✎` 編輯提示。
  5. **Canvas PNG 精準高度與 R098 Top Layer Toast**：修正無備註／匯款資訊時 PNG 底部多餘留白；`#toast` 升級為 `popover="manual"`（Top Layer，避免被 `<dialog>` 遮蔽）。
- R053 分享按鈕歸類：`main`（成果／互動型），置於主頁右上角與 `?` 並排之 44×44px 圖示按鈕；優先呼叫 `navigator.share`，退回複製乾淨正式網址 `https://peterkuo.github.io/quick-quote/`（不含客戶／金額／語系／本機路徑）並顯示 1.8s 不擠動版面的 Toast。
- 隱私考量：不提供帶客戶／金額／匯款資訊的 URL 參數與 Siri 捷徑。
- R042 說明底部外部連結：現行 `tools/verify.mjs` 與 `tools/history.mjs` 強制 `offline.html` 不含 `href=`，故保留頂部純文字 `v003 by TaiOne`，外部清單連結留待後續討論。

## 檔案分工、資料保存、版本與快取機制
- `index.html`：主頁面（含 OG meta、2 列手機／單列桌機頁首、R053 分享鍵、全域錯誤逃生出口 `#errorBanner`）、紙本單據、五組彈層與標準 `?` 說明對話框。
- `style.css`：Design Tokens（`--bg`、`--surface`、`--ink`、`--accent`、`--line`、`--radius`、`--tap-min: 44px`）、WCAG AA 對比修正、打孔虛線撕裂口、無抖動 Toast、行動底層抽屜把手、`@media (prefers-reduced-motion: reduce)`、`@media print` A4 乾淨列印。
- `app.js`：`schemaVersion: 2` 與 `normalizeState()` 防禦性遷移／淨化、全域 `error` / `unhandledrejection` 逃生出口、R053 分享與 Toast（1.8s / Undo 5s）、`?`／`Esc` 快捷鍵與焦點還原、Canvas PNG 圖卡（含 `maxWidth` 防壓印章）、底稿轉請款單、JSON 備份還原。
- `locales.js`：18 語系系統文案＋新增 R053 分享與錯誤自救 7 鍵（`shareApp`、`shareText`、`linkCopied`、`errorNotice`、`reloadApp`、`resetApp`、`resetConfirm`）。
- `.github/workflows/verify.yml`＋`tools/smoke.mjs`：GitHub Actions 自動跑 `verify.mjs`、無頭 Chromium 桌面＋手機煙霧測試與 Pages 線上健檢。
- `history/v001.html`＋`history/index.json`：已封存前次正式版 `v001`（`9843841`）。
- 資料保存：`localStorage` 鍵名 `quick-quote.language`、`quick-quote.state`（全本機保存，全 `try/catch` 包裝）。
- 版本與快取：`version.js`（目前 `v004`）、`sw.js`（瀏覽器與安裝版快取隔離）、`site.js`（`canApplyUpdate()` 保護未清空單據）。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/offline.mjs` 產生 `offline.html`（已實測與 `index.html` 同步 `v003`）。
- 圖示由 `node tools/icons.mjs` 產生純程式繪製 PNG（無第三方圖檔），零外部執行期 CDN。
- 授權：MIT © 2026 TaiOne。

## 本次更新的通用偏好與範本同步狀態
- 對齊 `webapp-kit` `d6540e5`：四層 `docs/KNOWLEDGE.md`、更新 `AGENTS.md` SOP、`localStorage` `schemaVersion: 2`＋損毀 JSON 安全降級、全域錯誤逃生出口、Zero CDN Drift、Design Tokens＋`--tap-min: 44px`＋`prefers-reduced-motion`＋WCAG AA、OG meta、1.8s 無抖動 Toast、`?` 快捷鍵、R053 分享鍵、GitHub Actions CI 與 `tools/smoke.mjs`。
- 本輪未修改 `webApps` 公開清單（交由協調者統一同步）。

## 本機預覽、測試、建置及發布指令
```powershell
cd C:\projects\webApp\quick-quote
node tools/prepare-preview.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/quick-quote.git`（分支 `main`）
- 正式網址：`https://peterkuo.github.io/quick-quote/`
- 公開目錄：`https://peterkuo.github.io/webApps/`（清單版號待協調者統一批次同步）

## 統計、搜尋驗證及索引狀態
- `site.js` 已啟用 `quick-quote` 公開線上頁面瀏覽統計（GoatCounter，本機與離線單檔不觸發）。

## 已測項目與結果、實機待測項目
- `v004` 驗收結果（2026-12-27 Wave 3 底線修繕）：
  - 3 處原生 `confirm()` 改為內嵌 `<dialog id="confirmDialog">`（置於 `#helpDialog` 之後，保留 `#helpDialog` 為首位 `<dialog>`，複用 `UI_COPY`/`messages` 文案）；升版 `v004`、重建 `offline.html` 並封存 `history/v003.html`。
  - `verify.mjs` 18/18 PASS、`stability-lint` 0 error（1 warn）、`stability-smoke` 8/8 PASS。
- `v003` 驗收結果（2026-12-26）：
  - `node --check app.js`：PASS
  - `node tools/offline.mjs`：重建 `offline.html`（`v003`）成功
  - `node --test tools/verify.mjs`：18/18 PASS
  - `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs quick-quote`：PASS（0 error, 0 warn，R098 Top Layer Toast 通過）
  - `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs quick-quote`：PASS（5/5 gates）
- 實機待測：iPhone Safari / Android Chrome 原生分享 PNG 到 LINE、主頁分享鍵呼叫系統分享面板、實機螢幕鍵盤捲動與加入主畫面多份安裝。

## 已知限制與下一步
- `UI_COPY` 內文目前為繁中＋完整英文備援，未來如需 18 語系全 UI 翻譯可再擴充。
- R042 說明底部外部清單連結待與 `offline.html` 零 `href=` 規則協調後決定。
- 本 App 尚未收錄進公開清單 `webApps`，維持未上架狀態（僅推送本倉 `origin`）。
