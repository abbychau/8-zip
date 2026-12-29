# 8-Zip — 官方網站

[8-Zip](https://abbychau.github.io/8-zip/) 的官方介紹網頁，以 **daisyUI 5 + Tailwind CSS 4** 設計，發佈於 GitHub Pages。

- **網站**：<https://abbychau.github.io/8-zip/>
- **下載（Windows 10／11 x64，免安裝單一執行檔）**：[8zip.exe](https://github.com/abbychau/8-zip/releases/latest/download/8zip.exe)
- **版本**：1.0（建置時間 2026-12-30 03:26:56 UTC+09:00）
- **檔案大小**：6,982,656 bytes（約 6.66 MB）
- **SHA-256**：`770eab39ba82c33cc858b164cb4d2d4add8573b11255ac9c8a8a5ca6b0b70c0d`

## 8-Zip 是什麼？

8-Zip 是一套以 Rust 與 [`windows`](https://crates.io/crates/windows) crate 從零打造的 Windows 原生萬用壓縮／解壓縮軟體。主介面完全採用原生 Win32 控制項（ToolbarWindow32、ComboBox、Edit、SysListView32、StatusBar、原生選單與對話框），沒有 WebView、Electron 或任何跨平台 GUI 框架。

- 介面語言：繁體中文、English、简体中文、日本語（即時切換）
- 瀏覽與解壓縮：ZIP（含 ZIPX、APK、JAR、EPUB、CBZ、XPI、IPA、CRX）、7Z、RAR（含多卷）、TAR／TAR.GZ／TAR.BZ2／TAR.XZ／TAR.ZST、GZ、BZ2、XZ、ZST、LZMA、LZ4、Brotli、LHA／LZH、CAB、CPIO、ISO，以及 `.001` 位元組分割多卷
- 建立：ZIP（AES-256／舊字碼頁）、7Z（AES-256，含標頭加密）、TAR、TAR.GZ、TAR.BZ2、TAR.XZ、TAR.ZST，以及單檔 GZ／BZ2／XZ／ZST
- 舊字碼頁 ZIP：Big5／GBK／Shift-JIS／EUC-KR 等自動偵測與手動切換，建立 ZIP 時可實際以舊字碼頁寫入檔名
- 檔案關聯：6 大分類、28 種副檔名，自算有效 `UserChoice` 雜湊，一鍵套用並可整合檔案總管右鍵選單
- 其他：拖放壓縮／解壓縮、解壓縮完成對話框（「打開資料夾」）、效能測試、路徑穿越（Zip Slip）防護、Per-Monitor V2 高 DPI

## 網站檔案

| 檔案 | 說明 |
|---|---|
| `index.html` | 單頁網站（繁體中文） |
| `app.css` | Tailwind CSS 4 + daisyUI 5 編譯後的樣式（自訂 light／dark 主題） |
| `app.js` | 主題切換、捲動淡入、截圖篩選與燈箱、SHA-256 複製 |
| `assets/shots/` | 8-Zip 實際執行畫面截圖（Windows 11、150% DPI） |
| `assets/brand/` | 應用程式圖示、favicon、Apple Touch Icon 與 Open Graph 分享圖 |
| `.nojekyll` | 停用 GitHub Pages 的 Jekyll 處理 |

所有資源皆使用相對路徑，可直接以 `index.html` 開啟，或部署到任何子路徑。

## 授權

MIT License，詳見 [LICENSE](LICENSE)。
