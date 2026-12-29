# English Learning Library

簡潔的英文課後複習網站，使用純 HTML、CSS、JavaScript，可直接部署到 GitHub Pages。

## 功能
- 單字與中文解釋
- 英文例句與中文翻譯
- 「播放」：使用瀏覽器 SpeechSynthesis 語音
- 「Google」：開啟 Google 翻譯頁面，使用 Google 的喇叭播放
- 關鍵字搜尋與程度篩選（A1 / A2 / B1）
- 響應式版面，適合手機與電腦

## 快速部署到 GitHub Pages

1. 在 GitHub 建立一個新的 **Public** repository，例如 `english-learning-library`。
2. 將本資料夾內所有檔案上傳到 repository 根目錄，保留 `lessons/` 與 `assets/` 資料夾。
3. 開啟 repository 的 **Settings → Pages**。
4. 在 **Build and deployment** 選擇 **Deploy from a branch**。
5. Branch 選 `main`，資料夾選 `/ (root)`，按 Save。
6. 等待部署完成，網址通常會是：
   `https://你的GitHub帳號.github.io/english-learning-library/`

## 如何新增教材

打開 `lessons.js`，在 `lessons` 陣列中複製一個單元物件，修改 `id`、`level`、`title`、`topic`、`vocabulary` 和 `sentences`。

範例：

```js
{
  id: "A1-03",
  level: "A1",
  title: "My Family",
  topic: "People · 家人",
  vocabulary: [
    { word: "mother", meaning: "媽媽" },
    { word: "brother", meaning: "兄弟" }
  ],
  sentences: [
    { english: "I have one brother.", chinese: "我有一個兄弟。" }
  ]
}
```

注意：
- 每個單元的 `id` 請保持唯一。
- `level` 建議使用 `A1`、`A2` 或 `B1`，才能正確篩選。
- Google 按鈕會開啟 Google 翻譯頁面，不會在你的網站內嵌 Google 音檔。
- 瀏覽器播放使用裝置／瀏覽器提供的語音；不同裝置、語音設定與瀏覽器可能有差異。
- 若要統一口音或使用老師自己的聲音，之後可加入自錄 MP3 音檔。

## 本機預覽

直接用瀏覽器開啟 `index.html` 即可預覽。若瀏覽器限制本機語音功能，部署到 GitHub Pages 後再測試。
