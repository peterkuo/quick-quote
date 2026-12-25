# 專案交接（quick-quote）

## 目標與使用情境
- 產品名稱：`quick-quote`（英文 `Quick Quote`、繁中 `報價請款單`）
- 目標族群：接案者、小店老闆、水電／維修師傅現場 30 秒快速開立報價單或請款單。
- 實體隱喻：實體二聯估價單本（暖白紙感、等寬數字、虛線打孔撕裂口、墨綠報價／朱紅請款印章感，撕下交付、底稿留本機）。

## 使用者已確認的偏好、專案例外及原因
- 本版（`v002`）依使用者明確全權授權，完成最新 `webapp-kit` 規範升級（含 `d6540e5`）、R053 分享按鈕實作、UI 打磨、封存 `v001`、補齊 GitHub Actions CI 與 `git & gh` 發布。
- R053 分享按鈕歸類：`main`（成果／互動型），置於主頁右上角與 `?` 並排之 44×44px 圖示按鈕；優先呼叫 `navigator.share`，退回複製乾淨正式網址 `https://peterkuo.github.io/quick-quote/`（不含客戶／金額／語系／本機路徑）並顯示 1.8s 不擠動版面的 Toast。
- 隱私考量：不提供帶客戶／金額／匯款資訊的 URL 參數與 Siri 捷徑。
- R042 說明底部外部連結：現行 `tools/verify.mjs` 與 `tools/history.mjs` 強制 `offline.html` 不含 `href=`，故保留頂部純文字 `v002 by TaiOne`，外部清單連結留待後續討論。

## 檔案分工、資料保存、版本與快取機制
- `index.html`：主頁面（含 OG meta、2 列手機／單列桌機頁首、R053 分享鍵、全域錯誤逃生出口 `#errorBanner`）、紙本單據、五組彈層與標準 `?` 說明對話框。
- `style.css`：Design Tokens（`--bg`、`--surface`、`--ink`、`--accent`、`--line`、`--radius`、`--tap-min: 44px`）、WCAG AA 對比修正、打孔虛線撕裂口、無抖動 Toast、行動底層抽屜把手、`@media (prefers-reduced-motion: reduce)`、`@media print` A4 乾淨列印。
- `app.js`：`schemaVersion: 2` 與 `normalizeState()` 防禦性遷移／淨化、全域 `error` / `unhandledrejection` 逃生出口、R053 分享與 Toast（1.8s / Undo 5s）、`?`／`Esc` 快捷鍵與焦點還原、Canvas PNG 圖卡（含 `maxWidth` 防壓印章）、底稿轉請款單、JSON 備份還原。
- `locales.js`：18 語系系統文案＋新增 R053 分享與錯誤自救 7 鍵（`shareApp`、`shareText`、`linkCopied`、`errorNotice`、`reloadApp`、`resetApp`、`resetConfirm`）。
- `.github/workflows/verify.yml`＋`tools/smoke.mjs`：GitHub Actions 自動跑 `verify.mjs`、無頭 Chromium 桌面＋手機煙霧測試與 Pages 線上健檢。
- `history/v001.html`＋`history/index.json`：已封存前次正式版 `v001`（`9843841`）。
- 資料保存：`localStorage` 鍵名 `quick-quote.language`、`quick-quote.state`（全本機保存，全 `try/catch` 包裝）。
- 版本與快取：`version.js`（目前 `v002`）、`sw.js`（瀏覽器與安裝版快取隔離）、`site.js`（`canApplyUpdate()` 保護未清空單據）。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/offline.mjs` 產生 `offline.html`（已實測 `file://` 開啟零錯誤，且與 `index.html` 同步 `v002`）。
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
- `node --check app.js` / `locales.js` / `tools/smoke.mjs`：PASS
- `node --test tools/verify.mjs`：18/18 PASS（含 18 語系完整鍵值、單檔同步、18 國目錄名稱、`history/v001.html` 封存隔離驗證）
- 無頭 Edge CDP 煙霧測試（暫存腳本測畢已刪）：
  - 桌面 `1280×800` 與手機 `390×844`：0 `console.error`、0 `pageerror`、0 `HTTP>=400`、0 水平溢位、頁首零重疊、主要按鍵與晶片 ≥ 44×44px。
  - 走完 R053 分享複製＋1.8s 無位移 Toast、加入常用／調數量／切換請款單／Canvas PNG 產生（117 KB）／留底開新單／5% 稅金／`schemaVersion: 2` 重整還原、損毀與畸形 JSON 安全恢復、全域錯誤逃生出口、`?`／`Esc` 快捷鍵不誤關底層彈層、中英切換、`versions` 顯示 `v001`。
  - `file://` 直接開啟 `offline.html`（`v002`）與 `history/v001.html`（`v001`）：0 錯誤、無溢位、核心互動正常。
- 實機待測：iPhone Safari / Android Chrome 原生分享 PNG 到 LINE、主頁分享鍵呼叫系統分享面板、實機螢幕鍵盤捲動與加入主畫面多份安裝。

## 已知限制與下一步
- `UI_COPY` 內文（單據項目與表單）目前為繁中＋英文備援，未來如需 18 語系全 UI 翻譯可再擴充。
- R042 說明底部外部清單連結待與 `offline.html` 零 `href=` 規則協調後決定。
- 公開清單 `webApps` 版號由協調者統一批次更新為 `v002`。
