# microbit-mediapipe｜L7 AR 手勢畫畫教材

以 **MediaPipe Hands** 追蹤食指指尖作畫，配合 **micro:bit 藍牙**發送 `draw` / `erase` / `float` 指令切換繪圖模式。

- 🌐 **可玩的 AR 手勢畫畫示範（GitHub Pages）**：<https://harryw00.github.io/microbit-mediapipe/>
- 💻 **GitHub Repo**：<https://github.com/HarryW00/microbit-mediapipe>

> 示範網站只需要瀏覽器開啟，毋須安裝任何軟件，亦毋須 build。
> 想下載課堂原始教材（HTML 檔、`.hex` 韌體、提示詞 docx 與自由專案範例），請看下面「教材下載」步驟。

---

## 📥 教材下載（唔使識 git，用 GitHub Code → Download ZIP）

1. 用瀏覽器打開 <https://github.com/HarryW00/microbit-mediapipe>。
2. 在頁面右上方找到綠色的 **`<> Code`** 按鈕並點擊。
3. 在彈出的選單中，點擊 **`Download ZIP`**。
4. 下載完成後，解壓縮個 `.zip` 檔（Mac：雙擊；Windows：右鍵 → 解壓縮全部）。
5. 解壓縮後，所有課堂教材都放在 **`share/`** 資料夾內，直接開啟對應的 `.html` 檔即可。

> 整個過程不需要懂 git、不需要安裝任何工具，也不需要 GitHub 帳號。

直接下載連結（等同 `Code → Download ZIP`）：
<https://github.com/HarryW00/microbit-mediapipe/archive/refs/heads/main.zip>

---

## 📂 Repo 內容

```
microbit-mediapipe/
├── index.html                          # AR 手勢畫畫示範（GitHub Pages 首頁，零 build 單一檔案）
├── README.md                           # 本說明文件
├── .nojekyll                           # 告訴 GitHub Pages 不經 Jekyll 處理，中文／括號檔名原樣提供
├── microbit/                           # 新 micro:bit 體感 tilt 控制器（MakeCode 專案＋已編譯 .hex）
│   ├── main.ts                         # MakeCode 原始程式碼（tilt / Button A/B / Shake）
│   ├── pxt.json                        # MakeCode / PXT 專案描述
│   ├── README.md                       # 操作、protocol 與燒錄說明
│   └── microbit-tilt-controller.hex    # 已編譯韌體（可直接拖到 MICROBIT USB 磁碟）
└── share/                              # 原始 L7 課堂教材（原封不動，供下載使用）
    ├── L7_drawing.html                 # 主專案：AR 手勢畫畫（藍牙版）
    ├── L7_drawing(Serial).html         # 主專案：AR 手勢畫畫（藍牙 + USB Serial 版）
    ├── L7_mediapipe-pen-controller(bluetooth).hex   # micro:bit 藍牙控制韌體
    ├── microbit-mediapipe-pen-controller(Serial).hex # micro:bit USB Serial 控制韌體
    ├── L7_microbit藍牙_template.html    # micro:bit Web Bluetooth 連線模板
    ├── L7_提示詞.docx                  # 原版專案提示詞（規格說明）
    └── L7_自由專案範例/                # 6 個 MediaPipe 自由專案範例
        ├── mediapipe_hand_pose_lamp.html
        ├── mediapipe_hands_template.html
        ├── mediapipe_nose.html
        ├── mediapipe_pose_game.html
        ├── mediapipe_pose_template.html
        └── mediapipe_squat_counter.html
```

### `share/` 檔案用途一覽

| 檔案 | 用途 |
| --- | --- |
| `L7_drawing.html` | 課堂主專案：MediaPipe Hands 追蹤食指指尖畫畫，透過 Web Bluetooth 接收 micro:bit 指令（`draw` / `erase` / `float`）。 |
| `L7_drawing(Serial).html` | 進階版主專案：除藍牙外，亦可用 USB 線經 Web Serial 接收 micro:bit 指令。 |
| `L7_mediapipe-pen-controller(bluetooth).hex` | 燒錄到 micro:bit 的藍牙控制韌體（配合藍牙版主專案／示範網站）。 |
| `microbit-mediapipe-pen-controller(Serial).hex` | 燒錄到 micro:bit 的 USB Serial 控制韌體（配合 `L7_drawing(Serial).html`）。 |
| `L7_microbit藍牙_template.html` | micro:bit Web Bluetooth 連線模板：示範 requestDevice、UART Service、通知接收與發送的寫法。 |
| `L7_提示詞.docx` | 原版專案提示詞，列明 AR 手勢畫畫網站的完整規格（版面、骨架、模式、鏡像等）。 |
| `L7_自由專案範例/*.html` | 6 個自由專案範例（手勢、姿勢、鼻子追蹤、深蹲計數、小遊戲、模板），供同學延伸創作。 |

---

## 🔌 micro:bit `.hex` 韌體燒錄方法

1. 用 USB 線把 micro:bit 連接到電腦。
2. 電腦會出現一個名為 **`MICROBIT`** 的 USB 磁碟（Windows：「本機」；macOS：「Finder」側邊欄）。
3. 把 `share/` 內對應的 `.hex` 檔拖放到 **`MICROBIT`** 磁碟：
   - 藍牙版主專案 → `L7_mediapipe-pen-controller(bluetooth).hex`
   - USB Serial 版主專案 → `microbit-mediapipe-pen-controller(Serial).hex`
4. micro:bit 上的黃色指示燈會閃爍，燒錄完成後會自動重新啟動。
5. 成功燒錄後，重新插電或按重置鍵即可使用；燒錄期間請勿拔除 USB 線。

> 提示：如果拖放後沒有反應，請確認 USB 線支援資料傳輸（不是純充電線），並檢查 `MICROBIT` 磁碟是否已掛載。

---

## 🕹️ 新 micro:bit 體感 tilt 控制器（可選，無 webcam 啱用）

想用 micro:bit 的加速度計（左右／前後傾斜）直接控制畫布游標，可以用 `microbit/` 內的新 MakeCode 專案與已編譯 `.hex`：

- 韌體檔：`microbit/microbit-tilt-controller.hex`
- 原始碼：`microbit/main.ts`、`microbit/pxt.json`
- 詳細操作／protocol：`microbit/README.md`
- 下載連結：<https://github.com/HarryW00/microbit-mediapipe/raw/main/microbit/microbit-tilt-controller.hex>

### 操作方式

1. 把 `microbit/microbit-tilt-controller.hex` 拖到 `MICROBIT` USB 磁碟燒錄。
2. 在網頁按「連接 micro:bit（藍牙）」；即使沒有 webcam，頁面會自動進入 **Pointer Mode（滑鼠／觸控畫畫）**，tilt 游標仍可使用。
3. 把 micro:bit 平放作基準：**左右傾斜 = X 軸**、**前後傾斜 = Y 軸**，傾斜越大游標移動越快；停手／回平即停。
4. 按鈕操作：
   - **Button A**：循環切換模式 `float → draw → erase → float`（LED icon 提示）
   - **Button B**：Undo（復原上一筆）
   - **Shake**：Clear（清空畫布，有防誤觸冷卻）
   - **Touch logo**：顯示裝置名稱
5. 初始模式為 `float`，連接後按一下 Button A 切到 `draw` 即可用 tilt 畫畫。

### BLE UART Protocol（新 firmware）

新 firmware 以 newline-delimited 字串傳送：`move <x> <y>\n`（x, y 為 -100..100）、`draw\n`、`erase\n`、`float\n`、`undo\n`、`clear\n`。網頁 `index.html` 的 parser 會同時處理 chunk 拆包／黏包，並保留舊 firmware 無換行、連續 `draw` / `erase` / `float` 的解析，所以原本 `share/L7_mediapipe-pen-controller(bluetooth).hex` 仍可照舊使用。

> 備註：tilt 虛擬游標只在無相機的 Pointer Mode 啟用，避免與 webcam MediaPipe hand tracking 衝突；有相機時手勢追蹤照常運作，micro:bit 按鈕的 `draw` / `erase` / `float` / `undo` / `clear` 指令仍可使用。

---

## 🎮 示範網站使用方式

示範網址：<https://harryw00.github.io/microbit-mediapipe/>

### 1. 開啟相機（或沒有相機時的 Pointer Mode）

1. 建議使用 **電腦版 Google Chrome 或 Microsoft Edge**（只有這兩個瀏覽器支援 Web Bluetooth）。
2. 開啟網址後，瀏覽器會詢問相機權限，請按 **「允許」**。
3. 畫面會顯示全螢幕鏡像畫布，右上角會顯示縮小的 webcam 原始影像。
4. 舉起一隻手，MediaPipe 會顯示半透明手部骨架，並以食指指尖的圓點作為畫筆。
5. 如果沒有 webcam、相機權限被拒或相機無法啟動，頁面會自動切換到 **Pointer Mode**：可用滑鼠／觸控／觸控筆直接畫畫，或配合上面的新 micro:bit tilt firmware 用傾斜控制游標；micro:bit 藍牙控制仍可使用。

### 2. 連接 micro:bit（藍牙）

1. 先把藍牙 `.hex` 韌體燒錄到 micro:bit（見上一節），並開啟 micro:bit 電源。
2. 在網頁左上角控制面板點擊 **「連接 micro:bit（藍牙）」**。
3. 在瀏覽器彈出的裝置清單中選擇 **`BBC micro:bit`**，按「配對」。
4. 狀態顯示「✅ 藍牙已連接」後，micro:bit 送出的指令會即時控制繪圖模式：
   - `draw` → **Draw（畫畫）**：畫出藍色連續線條
   - `erase` → **Erase（擦除）**：擦除半徑 30px 範圍
   - `float` → **Float（懸浮）**：移動時不在底層畫布留下痕跡

### 3. 沒有 micro:bit 也可以玩（Fallback）

未連接 micro:bit、配對失敗或沒有硬件時，可以用以下兩種方式切換同一套模式：

- **畫面按鈕**：左上角控制面板的 **Draw / Erase / Float** 三個按鈕。
- **鍵盤快捷**：按 **`D`**（Draw）、**`E`**（Erase）、**`F`**（Float）。
- 按 **`C`** 或點擊 **「清除畫布」** 按鈕可清空畫布。

模式提示會即時更新（例如「當前模式：DRAW（畫畫）」），藍牙指令與按鈕／鍵盤走同一套邏輯。初始模式為 Float（懸浮）。

### 4. 操作小貼士

- 手部骨架與指尖提示點的顏色會隨模式改變：Draw（藍點）、Erase（紅點＋虛線擦除範圍）、Float（灰點）。
- 手離開鏡頭後再重新出現，不會拉出長直線。
- 想重新開始，按 `C` 清除畫布即可。

---

## ⚠️ 技術備註與限制

- **Web Bluetooth 只可在 HTTPS 或 localhost 使用**：GitHub Pages 本身已是 HTTPS，可直接使用；若自行用 `http://` 區網 IP（例如 `http://192.168.x.x`）開啟，Chrome 會停用藍牙功能。本機測試可用 `http://localhost:8000`（例如 `python3 -m http.server 8000`）。
- **相機權限**：若不小心按了「封鎖」，請點擊網址列左側的相機圖示 → 允許 → 重新載入頁面。
- **瀏覽器支援**：Web Bluetooth 僅支援電腦版 Chrome / Edge（Android Chrome 亦支援部分型號）；Firefox、Safari 不支援藍牙，但仍可使用相機與按鈕／鍵盤模式玩手勢畫畫。
- **硬件實測**：示範網頁沿用原版 `L7_drawing.html` 的 MediaPipe CDN 與 Web Bluetooth UUID 設定（UART Service `6e400001-b5a3-f393-e0a9-e50e24dcca9e`，接收 micro:bit 通知）；首次使用時請在課堂環境實際配對 micro:bit 與測試鏡頭效果。
- 只有使用 webcam 手勢追蹤時，示範網頁才會動態載入 MediaPipe CDN；如 CDN 無法連線或沒有相機，會自動 fallback 至 Pointer Mode（滑鼠／觸控或 micro:bit tilt 游標），不會白屏。

---

## 📝 備註

- 本 repo 的 `share/` 資料夾保留原始 L7 課堂教材，內容原封不動，僅按指示整理上載供學生下載；原創教材版權屬於原作者／課程。
- `index.html` 是根據 `share/` 內的 `L7_drawing.html`、`L7_microbit藍牙_template.html`、`L7_drawing(Serial).html` 與 `L7_提示詞.docx` 規格整理而成的課堂示範版本，新增了畫面模式按鈕、鍵盤快捷與友善錯誤提示。
- GitHub Pages 不需要 Jekyll：repo root 已加入 `.nojekyll`，確保 `share/` 內的中文與括號檔名（例如 `L7_drawing(Serial).html`、`L7_提示詞.docx`）原樣提供下載。
