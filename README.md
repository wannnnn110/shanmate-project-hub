# ShanMate 專案管理中心

這份私人儲存庫保留 ShanMate 第 6 版的網站原始碼、歷次變更與內建投件資料。專案總覽、行事曆、甘特圖和投件管理共用同一份案件清單。產品與服務、文件及工作對話可用來追溯投件依據。

## 在自己的電腦執行

使用 Node.js 22 以上版本與 npm。建置與測試只用 Node.js 內建模組，不需要安裝套件。請在專案根目錄執行以下指令。

```sh
npm test
npm run dev
```

開啟 <http://127.0.0.1:5173/>。預覽伺服器以記憶體模擬檔案儲存，關閉後會清除本次預覽的修改和上傳檔案。若連接埠已被使用，可執行 `npm run dev -- --port 5174`。

只需離線瀏覽時，執行 `npm run build`，直接用瀏覽器開啟 `dist/ShanMate.html`。離線版透過瀏覽器的 localStorage 保存編輯，不支援上傳檔案，也不會同步到線上網站。

## 維護指南

| 檔案 | 內容 |
| --- | --- |
| `index.html`、`*.css`、`app.js`、`hub.js` | 導覽、畫面樣式、資料讀寫與總覽 |
| `opportunities.txt`、`strategy.js`、`planView.js`、`forms.js` | 投件資料、資格清單、狀態與編輯介面 |
| `timeline.js` | 甘特圖及行事曆 |
| `seed.js`、`docs.json`、`sources.json`、`master.json` | 初始資料、文件摘要與工作對話索引 |
| `build.mjs`、`server.mjs`、`preview.mjs` | 建置、線上 API 及本機預覽 |
| `test.mjs` | 資料遷移、關聯、排程、投件篩選與勾選狀態測試 |

## 資料與部署

- 這個儲存庫已公開，並以 GitHub Pages 提供靜態版：<https://wannnnn110.github.io/shanmate-project-hub/>。Pages 讀取 `main` 分支的 `docs/`，推送到 `main` 後會自動更新。
- 靜態版不連伺服器、沒有儲存空間。編輯只保存在各自瀏覽器的 localStorage，不會同步給其他人，也不支援上傳檔案。
- 修改內容後先執行 `node build.mjs` 重新產生 `docs/index.html`，再連同原始檔一起提交，否則網站內容不會改變。
- 儲存庫內容與歷史版本任何人都能讀取。新增資料前請確認不含私人對話、聯絡方式或不宜公開的文件連結。
- Git 追蹤程式及內建資料。正式網站後續編輯的資料和上傳附件由網站的 BUCKET 儲存，未包含在 Git 歷史中。推送到 GitHub 不會自動更新正式網站。
- 正式站使用代管平台的存取控制。`dist/server/index.js` 需要綁定相容 R2 的 BUCKET。若另行部署，須先為頁面、API 與附件路徑配置身分驗證。請勿將金鑰或正式資料匯出檔加入 Git。
