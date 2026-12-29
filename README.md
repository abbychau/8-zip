# 8-Zip — 官方網站

[8-Zip](https://abbychau.github.io/8-zip/) 的官方介紹網頁，以 **daisyUI 5 + Tailwind CSS 4** 設計，發佈於 GitHub Pages。

- **網站**：<https://abbychau.github.io/8-zip/>
- **下載（Windows 10／11 x64，免安裝單一執行檔）**：[8zip.exe](https://github.com/abbychau/8-zip/releases/latest/download/8zip.exe)
- **版本**：1.0（建置時間 2026-12-30 04:35:23 UTC+09:00）
- **檔案大小**：6,998,528 bytes（約 6.67 MB）
- **SHA-256**：`744f7c4b5ec01c2e41bad8e48ac485a7fa330e3566badb69b0642a58e7d6b0aa`

## 8-Zip 是什麼？

8-Zip 是一套以 Rust 與 [`windows`](https://crates.io/crates/windows) crate 從零打造的 Windows 原生萬用壓縮／解壓縮軟體。主介面完全採用原生 Win32 控制項（ToolbarWindow32、ComboBox、Edit、SysListView32、StatusBar、原生選單與對話框），沒有 WebView、Electron 或任何跨平台 GUI 框架。

- 介面語言：繁體中文、English、简体中文、日本語（即時切換）
- 瀏覽與解壓縮：ZIP（含 ZIPX、APK、JAR、EPUB、CBZ、XPI、IPA、CRX）、7Z、RAR（含多卷）、TAR／TAR.GZ／TAR.BZ2／TAR.XZ／TAR.ZST、GZ、BZ2、XZ、ZST、LZMA、LZ4、Brotli、LHA／LZH、CAB、CPIO、ISO，以及 `.001` 位元組分割多卷
- 建立：ZIP（AES-256／舊字碼頁）、7Z（AES-256，含標頭加密）、TAR、TAR.GZ、TAR.BZ2、TAR.XZ、TAR.ZST，以及單檔 GZ／BZ2／XZ／ZST
- 舊字碼頁 ZIP：Big5／GBK／Shift-JIS／EUC-KR 等自動偵測與手動切換，建立 ZIP 時可實際以舊字碼頁寫入檔名
- 檔案關聯：6 大分類、28 種副檔名，自算有效 `UserChoice` 雜湊，一鍵套用並可整合檔案總管右鍵選單
- 拖放：把壓縮檔拖進視窗即解壓縮、拖入檔案或資料夾即開啟建立壓縮檔；也可以把清單中選取的檔案（包含壓縮檔內的項目）拖出到檔案總管或桌面
- 其他：解壓縮完成對話框（「打開資料夾」）、效能測試、路徑穿越（Zip Slip）防護、Per-Monitor V2 高 DPI、關於視窗顯示建置時間

## 網站檔案

| 檔案 | 說明 |
|---|---|
| `index.html` | 單頁網站（繁體中文） |
| `app.css` | Tailwind CSS 4 + daisyUI 5 編譯後的樣式（使用 daisyUI 內建 light／dark 原配色，無自訂主題或自訂元件） |
| `app.js` | 主題切換、截圖燈箱、SHA-256 複製 |
| `assets/shots/` | 8-Zip 實際執行畫面截圖（Windows 11、150% DPI） |
| `assets/brand/` | 應用程式圖示、favicon、Apple Touch Icon 與 Open Graph 分享圖 |
| `.nojekyll` | 停用 GitHub Pages 的 Jekyll 處理 |

頁面採樸素的排版式設計，不使用卡片（card）與徽章／標籤（badge、pills）；樣式只來自 daisyUI 元件（navbar、menu、dropdown、btn、swap、table、collapse、modal）與 Tailwind 工具類，顏色為 daisyUI 內建 light／dark 原配色，沒有自訂 CSS 元件。所有資源皆使用相對路徑，可直接以 `index.html` 開啟，或部署到任何子路徑。

## 授權

MIT License，詳見 [LICENSE](LICENSE)。
