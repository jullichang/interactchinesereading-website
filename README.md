# 華語互動閱讀教學平台 (Interactive Chinese Reading Platform)

一個專為繁體華語學習者與教師設計的互動式閱讀教學平台。支援**國語注音符號 (Bopomofo)** 與**漢語拼音 (Hanyu Pinyin)** 即時切換、點選詞語聽發音、雙語字典釋義、翻轉單字卡生詞本、全文語音朗讀，以及基於 **Google Gemini AI** 的智慧分詞與閱讀理解測驗。

---

## ✨ 核心特色與功能

- 🀄 **注音·拼音·雙模式**：三段式切換（國語注音 / 漢語拼音 / 隱藏標音），自動將聲調拼音轉為標準注音符號。
- 🔊 **全文與單詞語音朗讀 (TTS)**：支援朗讀全文、自訂語速調整、即時單字/例句發音試聽。
- 📇 **我的生詞本與翻轉單字卡 (Flashcards)**：閱讀時一鍵加入收藏 ★，隨時切換 3D 翻轉卡片進行記憶複習。
- 📝 **AI 課文閱讀理解測驗**：Gemini AI 依據課文即時命題選擇題，附選項解析與即時得分。
- ✍️ **教師教學管理後台**：
  - ✨ 一鍵全文自動分詞與雙語字典生成
  - ⚡ 批量詞庫補全與造句生成
  - 視覺化分詞標籤微調（合併後詞、拆為單字、刪除）
  - 詞庫條列式表格即時編輯

---

## 🚀 GitHub Pages 部署指南

本專案已配置 **GitHub Actions 自動化部署**（`.github/workflows/deploy.yml`）。只要將程式碼推送到 GitHub，即可自動發布為可供大眾訪問的線上網頁！

### 步驟 1：啟用 GitHub Pages 設定
1. 開啟您的 GitHub 倉庫頁面：[https://github.com/jullichang/interact-chinesereading-G6](https://github.com/jullichang/interact-chinesereading-G6)
2. 點擊頂部 **Settings**（設定）分頁。
3. 在左側選單點擊 **Pages**。
4. 在 **Build and deployment** 下方的 **Source**，將選項切換為 **GitHub Actions**。

### 步驟 2：推送程式碼到 GitHub
在本地將修改推送到 `main` 分支：
```bash
git add .
git commit -m "feat: 全面架構重構、注音拼音雙模式與 GitHub Pages 自動部署配置"
git push origin main
```

推送後，GitHub Actions 會自動執行編譯與部署！
大約 1~2 分鐘後，您的網站將可在以下網址上線訪問：
👉 **`https://jullichang.github.io/interact-chinesereading-G6/`**

---

## 🔑 在 GitHub Pages 上使用 AI 功能 (Gemini API)

在 GitHub Pages 靜態託管環境下，若需使用「AI 自動分詞」、「AI 批量補全詞庫」或「AI 閱讀理解測驗」：
1. 開啟線上網頁。
2. 點擊右上角 **⚙️ API 設定** 按鈕。
3. 貼上您的免費 [Google Gemini API Key](https://aistudio.google.com/app/apikey) 並點擊儲存即可。
*(金鑰僅保存在您個人的瀏覽器 LocalStorage，安全無虞)*

---

## 💻 本地端開發 (Local Development)

```bash
# 安裝依賴
npm install

# 啟動開發伺服器（含 Express 後端）
npm run dev

# 或純前端靜態建置
npm run build:static
```

---

## 🛠️ 技術棧
- **Frontend**: React 19, TypeScript, Vite, TailwindCSS 4, Lucide-React, Motion
- **Backend & AI**: Node.js Express, Google GenAI SDK (`gemini-2.5-flash`)
- **CI/CD**: GitHub Actions (`actions/deploy-pages`)
