# microbit-mediapipe｜L7 AR 手勢畫畫教材

以 **MediaPipe Hands** 追蹤食指指尖作畫；沒有 webcam 時可用 **Pointer Mode（滑鼠／觸控／觸控筆）**，亦可配合新 **micro:bit tilt 控制器**以加速度計傾斜控制游標。透過 **micro:bit 藍牙 UART** 切換 `draw` / `erase` / `float` 及 `undo` / `clear`，示範支援 5 色墨水、6px／12px 筆觸、AR 鏡頭背景、Undo、PNG 匯出等。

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
├── index.html                          # 手勢／Pointer 畫畫示範（GitHub Pages 首頁，零 build 單一檔案）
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
3. 把對應的 `.hex` 檔拖放到 **`MICROBIT`** 磁碟：
   - 新 tilt 控制器（推薦無 webcam／想用傾斜控制）→ `microbit/microbit-tilt-controller.hex`
   - 舊版課堂藍牙控制器（只有 `draw` / `erase` / `float`）→ `share/L7_mediapipe-pen-controller(bluetooth).hex`
   - USB Serial 版主專案 → `share/microbit-mediapipe-pen-controller(Serial).hex`
4. micro:bit 上的黃色指示燈會閃爍，燒錄完成後會自動重新啟動。
5. 成功燒錄後，重新插電或按重置鍵即可使用；燒錄期間請勿拔除 USB 線。

> 提示：如果拖放後沒有反應，請確認 USB 線支援資料傳輸（不是純充電線），並檢查 `MICROBIT` 磁碟是否已掛載。

---

## 🕹️ micro:bit tilt 控制器（新 firmware，可選）

用 micro:bit 的加速度計（左右／前後傾斜）當 joystick 控制畫布游標，特別適合沒有 webcam 的電腦。`microbit/` 內有完整 MakeCode 專案及已編譯 `.hex`：

- 韌體檔：`microbit/microbit-tilt-controller.hex`
- 原始碼：`microbit/main.ts`、`microbit/pxt.json`
- 詳細操作／protocol／MakeCode 重編步驟：`microbit/README.md`
- 下載連結：<https://github.com/HarryW00/microbit-mediapipe/raw/main/microbit/microbit-tilt-controller.hex>

### 操作方式

1. 把 `microbit/microbit-tilt-controller.hex` 拖到 `MICROBIT` USB 磁碟燒錄。
2. 在網頁按左上角的藍牙掣「連接 micro:bit」；沒有 webcam 時頁面會自動進入 **Pointer Mode**，tilt 游標同樣可用。
3. 把 micro:bit **平放**（LED 矩陣面向自己／向上）作基準：**左右傾斜 = X 軸**（+X 向右）、**前後傾斜 = Y 軸**（-Y 向上）；傾斜越大游標移動越快，停手／回平即停。
4. 按鈕操作：
   - **Button A**：循環切換模式 `float → draw → erase → float`（初始為 `float`，避免一連接就亂畫）；LED icon：Square = Float、Diamond = Draw、SmallDiamond = Erase
   - **Button B**：Undo（復原上一筆）
   - **Shake**：Clear（清空畫布，內建 1.5 秒防誤觸冷卻）
   - **Touch logo**：顯示 micro:bit 裝置名稱，方便藍牙配對辨認
5. 連接／斷線時 LED 會顯示 Yes／No icon。

### BLE UART Protocol（新 firmware）

新 firmware 以 **newline-delimited** 字串傳送（約 18Hz）：

- `move <x> <y>\n`：`x`、`y` 為 `-100..100` 整數（tilt 方向／力度）
- `draw\n`、`erase\n`、`float\n`：切換模式
- `undo\n`：復原上一筆
- `clear\n`：清空畫布（空白畫布會安全 no-op）

網頁 `index.html` 的 parser 會處理 BLE chunk 拆包／黏包，並保留舊 firmware 無換行、連續 `draw` / `erase` / `float` 的解析，所以原本 `share/L7_mediapipe-pen-controller(bluetooth).hex` 仍可照舊使用。

> 備註：tilt 虛擬游標只會在無相機的 **Pointer Mode** 啟用，避免與 webcam MediaPipe hand tracking 衝突；有相機時以手勢追蹤為主，`move` 不會移動游標，但 micro:bit 的 `draw` / `erase` / `float` / `undo` / `clear` 指令仍可控制模式／Undo／Clear。

---

## 🎮 示範網站使用方式

示範網址：<https://harryw00.github.io/microbit-mediapipe/>

### HUD 版面與工具列

- **左上 Brand & Hardware Island**：顯示標題、面板收起／展開按鈕、藍牙連線 pill（含狀態 LED dot：連線時 pulsing green、待機 neutral slate、warning amber、error red）及狀態訊息 drawer；另有「教材下載（ZIP）」及「GitHub」兩個 icon links。
- **右上 Webcam PIP 卡**：顯示鏡像 webcam 原始影像及 `LIVE` badge；在 AR Mirror Mode 及 Pointer Mode 會隱藏。
- **底部置中 Floating Creative Dock**：
  - **模式切換**：Draw 畫畫（`D`）、Erase 擦除（`E`）、Float 懸浮（`F`）三個 pill，active 狀態以 `aria-pressed` 及高亮呈現。
  - **墨色與粗細**：5 個 curated 圓形 swatches — `#2563eb` Royal Blue、`#e11d48` Rose、`#059669` Emerald、`#d97706` Amber、`#0f172a` Ink Slate（active 有 ring indicator）；另可切換 `6px` fine 及 `12px` bold 筆觸。
  - **畫布操作**：清除（`C`）、AR 鏡頭（`V`）、復原（`Z`）、下載 PNG（`S`），以及 `?` help 按鈕；按 `?` 會於 Dock 上方打開快捷鍵說明卡片，再按 `?` 或 `Esc` 關閉。
- **Whiteboard 畫布**：暖 off-white 底色 `#f8fafc`，配 24px subtle dot-grid 及柔和 peripheral vignette。

### 1. 開啟相機（或沒有相機時的 Pointer Mode）

1. 建議使用 **電腦版 Google Chrome 或 Microsoft Edge**（只有這兩個瀏覽器支援 Web Bluetooth）。
2. 開啟網址後，瀏覽器會詢問相機權限，請按 **「允許」**；畫面會顯示全螢幕鏡像畫布，右上角顯示縮小的鏡像 webcam PIP 卡。
3. 舉起一隻手，MediaPipe 會顯示低調半透明的 **slate／indigo 手部骨架**，並以食指指尖圓點作畫。
4. 指尖 cursor 為白色 core ring ＋ **當前 ink swatch 顏色**的外圈 halo；Erase 模式改用 coral 虛線擦除邊界（半徑 30px）；Float 模式只移動 cursor、不留痕。
5. 若**沒有 webcam、相機權限被拒、相機無法啟動或 MediaPipe CDN 載入失敗**，頁面會自動切換到 **Pointer Mode**：
   - 可用滑鼠、觸控或觸控筆直接畫畫／擦除（`touch-action: none`）；如已連接新 tilt firmware，亦可用傾斜控制虛擬游標。
   - 顯示可關閉的繁中通知，loading 會隱藏；右上 preview 隱藏、AR 鏡頭按鈕停用（無法開啟 AR）；MediaPipe 手部骨架不會啟動。
   - micro:bit 藍牙仍可控制模式／Undo／Clear。

### 2. 連接 micro:bit（藍牙）

1. 先把韌體 `.hex` 燒錄到 micro:bit（見上面「micro:bit `.hex` 韌體燒錄方法」），並開啟 micro:bit 電源。
2. 在網頁左上角 Brand & Hardware Island 點擊藍牙 pill **「連接 micro:bit」**。
3. 在瀏覽器彈出的裝置清單中選擇 **`BBC micro:bit`**，按「配對」。
4. 狀態顯示「✅ 藍牙已連接（等待 micro:bit 指令）」後，狀態 LED 會轉為 pulsing green，micro:bit 指令即時控制：
   - `draw` → **Draw（畫畫）**：用**當前選中的 swatch 顏色與 6px／12px 粗細**畫連續線條
   - `erase` → **Erase（擦除）**：以半徑 30px 的 `destination-out` 擦除
   - `float` → **Float（懸浮）**：只移動 cursor，不在底層畫布留痕
   - 新 tilt firmware 另支援 `move <x> <y>`（Pointer Mode 下的虛擬游標）、`undo`、`clear`
5. 面板收合時，如藍牙出現 warning／error（連線失敗、斷線等），面板會**自動展開**顯示狀態訊息；狀態 LED 會轉為 amber／red。面板右上角按鈕可隨時收起／展開。

### 3. 沒有 micro:bit 也可以玩（Fallback）

未連接 micro:bit、配對失敗或沒有硬件時，可用以下方式操作同一套模式：

- **底部 Creative Dock 按鈕**：Draw / Erase / Float 三個 mode pills，以及 5 色 swatches、6px／12px 粗細、清除、AR 鏡頭、復原、下載。
- **鍵盤快捷**：見下表。初始模式為 **Float（懸浮）**，切換後 Dock 的 active pill、`aria-pressed` 及螢幕報讀 `aria-live` 會即時更新。
- 空白畫布按清除（`C`）或 `clear` 指令是安全 no-op，不會推入重複空白 Undo 快照。

### 4. 快捷鍵一覽

| 快捷鍵 | 功能 |
| --- | --- |
| `D` | Draw 畫畫模式 |
| `E` | Erase 擦除模式 |
| `F` | Float 懸浮模式 |
| `V` | AR 鏡頭背景 toggle（Pointer Mode 下不可開啟） |
| `Z` | Undo 復原（最多保留最近 10 步） |
| `C` | 清除畫布（空白畫布 no-op） |
| `S` | 下載 PNG（水平鏡像合成） |
| `?`（或 `Shift`+`/`） | 開關快捷鍵說明 popover |
| `Esc` | 關閉快捷鍵說明 popover |

### 5. 畫布視覺與操作小貼士

- **手部骨架與 cursor**：骨架為 subtle 半透明 slate connectors／indigo landmarks，不再使用刺眼 primary RGB 顏色；指尖 cursor 為白芯 ring ＋ 當前 ink swatch 色 halo，Erase 用 coral 虛線擦除圈。
- **5 色墨水＋2 種粗細**：切換 swatch／6px／12px 後，canvas 筆觸、cursor（MediaPipe 指尖、Pointer 游標、tilt 虛擬游標）及 CSS variables 會同步更新；micro:bit `draw` 指令亦使用當前選擇。
- **AR Mirror Mode（`V`）**：以全螢幕鏡像 live webcam 作背景（溫和 dimming），開啟時自動隱藏角落 webcam preview；再按 `V` 會以 0.2s fade-out 返回 Whiteboard，Whiteboard 為暖白點陣背景。
- **PNG 匯出（`S`／下載按鈕）**：會水平鏡像合成當前畫作至 Whiteboard 暖白底（`#f8fafc`）或 AR 的鏡像 video frame，**不包含** `#ui-canvas` 的 skeleton／cursor overlay。
- **Pointer Mode 與 tilt**：Pointer Mode 使用 Pointer Events（滑鼠／觸控／觸控筆），視窗 resize 後座標仍正確；tilt 虛擬游標有 12% deadzone、平滑速度及 32px 邊界 margin，停手即停；`<768px` 時 Dock 會 wrap 成兩行 compact rows，左上 island 與右上 preview 不重疊。
- 手離開鏡頭後再重新出現，不會拉出長直線；想重新開始按 `C` 清除畫布即可。

---

## ⚠️ 技術備註與限制

- **Web Bluetooth 只可在 HTTPS 或 localhost 使用**：GitHub Pages 本身已是 HTTPS，可直接使用；若自行用 `http://` 區網 IP（例如 `http://192.168.x.x`）開啟，Chrome 會停用藍牙功能。本機測試可用 `http://localhost:8000`（例如 `python3 -m http.server 8000`）。
- **瀏覽器支援**：Web Bluetooth 僅支援電腦版 Chrome / Edge（Android Chrome 亦支援部分型號）；Firefox、Safari 不支援藍牙，但仍可使用相機或 Pointer Mode 與按鈕／鍵盤遊玩。AR 鏡頭與 MediaPipe 手勢需要瀏覽器支援相機及 WebGL。
- **MediaPipe CDN 動態載入**：只有相機可用時才動態載入 MediaPipe Hands／Camera／Drawing utils（約 2.5 秒 timeout）；沒有相機或 CDN 載入失敗／超時會自動 fallback 至 Pointer Mode，不會白屏或卡住。示範沿用原版 MediaPipe CDN 依賴，毋須 build。
- **相機權限**：若不小心按了「封鎖」，相機無法使用時會進入 Pointer Mode；想恢復手勢畫畫，請點擊網址列左側的相機圖示 → 允許 → 重新載入頁面。
- **Pointer Mode 與流動版面**：`<768px` 時底部 Dock 會變兩行 compact rows、保留足夠 touch targets（swatches 30px；tool／help／collapse／links 34px）；Pointer Mode 下 Whiteboard 支援滑鼠／觸控／觸控筆輸入；`prefers-reduced-motion` 會減少動態效果，並保留 `aria-pressed`、`aria-expanded`、`aria-live` 及 `:focus-visible`。
- **舊 `.hex` 與新 firmware 兼容**：Web Bluetooth 沿用原版 UART Service `6e400001-b5a3-f393-e0a9-e50e24dcca9e` 及 `6e400002-...`／`6e400003-...` 通知；舊 `share/L7_mediapipe-pen-controller(bluetooth).hex` 無換行連續 `draw` / `erase` / `float` 仍可照舊使用；新 tilt firmware 使用 newline-delimited 指令（見上）。
- **硬件實測**：首次使用時請在課堂環境實際配對 micro:bit 與測試鏡頭效果；`share/` 內檔案為原始教材，示範網站的新功能集中於 `index.html` 及 `microbit/` 專案。

---

## 📝 備註

- 本 repo 的 `share/` 資料夾保留原始 L7 課堂教材，內容原封不動，僅按指示整理上載供學生下載；原創教材版權屬於原作者／課程。
- `index.html` 是零 build 單一檔案示範，整合 MediaPipe Hands 手勢畫畫、Pointer Mode（滑鼠／觸控／觸控筆）、micro:bit tilt／藍牙控制、5 色墨水、6px／12px 粗細、AR 鏡頭背景、Undo、Clear、PNG 匯出、可收合面板、快捷鍵 help popover 與友善錯誤提示。
- GitHub Pages 不需要 Jekyll：repo root 已加入 `.nojekyll`，確保 `share/` 內的中文與括號檔名（例如 `L7_drawing(Serial).html`、`L7_提示詞.docx`）原樣提供下載。
