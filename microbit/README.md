# micro:bit Tilt Controller（體感 tilt 控制畫布）

配合 repo 根目錄的 [`index.html`](../index.html) 使用：沒有 webcam 時，用 micro:bit 的加速度計（左右／前後傾斜）當 joystick 控制畫布游標，再用按鈕切換畫畫、擦除、懸浮模式。Tilt 虛擬游標只在無相機的 Pointer Mode 啟用；有相機時以 MediaPipe 手勢追蹤為主，`move` 不會移動游標，但 Button A／B／Shake 的 `draw`／`erase`／`float`／`undo`／`clear` 仍會控制網頁。

> 原有 `share/L7_mediapipe-pen-controller(bluetooth).hex` 完全沒有改動，仍然可以向後相容使用（只發送無換行的 `draw` / `erase` / `float`）。

## 檔案

| 檔案 | 用途 |
| --- | --- |
| `main.ts` | MakeCode（TypeScript / JavaScript）原始程式碼 |
| `pxt.json` | MakeCode / PXT 專案描述（target `microbit`） |
| `microbit-tilt-controller.hex` | 已編譯韌體，可直接拖到 `MICROBIT` USB 磁碟（如下載不到或想修改，可用 MakeCode 開啟本專案重新下載） |

## 操作方式

先把 micro:bit **平放**（LED 矩陣面向自己／向上），作為水平基準。

| 動作 | 功能 |
| --- | --- |
| 左右傾斜（X 軸） | 控制游標左右移動（`+X` 視覺向右，速度與傾斜幅度成正比） |
| 前後傾斜（Y 軸） | 控制游標上下移動（`-Y` 視覺向上；如實際握持方向相反可改 `X_SIGN`／`Y_SIGN`） |
| Button A | 循環切換模式：`float`（懸浮）→ `draw`（畫畫）→ `erase`（擦除）→ `float`；LED icon：Square = Float、Diamond = Draw、SmallDiamond = Erase |
| Button B | Undo（復原上一筆） |
| Shake | Clear（清空畫布，內建 1.5 秒防誤觸冷卻） |
| Touch logo | 顯示 micro:bit 裝置名稱（方便藍牙清單辨認） |

- 開機預設模式為 `float`，連接後不會立即亂畫；按一下 Button A 切到 `draw` 就可以開始用 tilt 畫畫。
- 網頁端有 deadzone（|tilt| ≤ 12% 視為 0）及速度平滑；停手／回平 micro:bit 就會停止游標。
- 如果覺得左右或前後方向相反，開 `main.ts` 調整 `X_SIGN` / `Y_SIGN` 為 `-1` 後重新下載韌體。
- 如想調整 tilt 靈敏度，可改 `TILT_FULL_SCALE_MG`（數值越細越快到達最大速度）。

## BLE UART Protocol

Service：`6e400001-b5a3-f393-e0a9-e50e24dcca9e`（Nordic UART，沿用網頁原有 UUID）
Characteristic：`6e400002-...`（原版監聽）／`6e400003-...`（Nordic TX fallback）

新 firmware 以 **newline-delimited** 字串傳送（UTF-8，約 18Hz）：

| 指令 | 說明 |
| --- | --- |
| `move <x> <y>\n` | `x`, `y` 為 `-100..100` 整數；`+x` = 視覺向右，`-y` = 視覺向上 |
| `draw\n` | 切換到畫畫模式（`draw`） |
| `erase\n` | 切換到擦除模式（`erase`） |
| `float\n` | 切換到懸浮模式（`float`） |
| `undo\n` | 復原上一筆（等同 Z 鍵／復原按鈕） |
| `clear\n` | 清空畫布（等同 C 鍵／清除按鈕；空白畫布會安全 no-op） |

所有 UART 寫入都由 `basic.forever` 的單一 queue flush 處理，避免按鈕／shake 事件與 `move` 字串同時寫入造成交錯；網頁端 parser 亦會處理 BLE chunk 拆包／黏包。

### 舊 firmware 兼容

網頁 `index.html` 仍然保留舊有無換行、連續 `draw` / `erase` / `float` 字串解析（例如 `floatfloatdrawdraw`、`drawdrawdraw`、`eraseerase`），所以原本 `share/L7_mediapipe-pen-controller(bluetooth).hex` 照舊可用。

## 用 MakeCode 開啟／修改

1. 打開 <https://makecode.microbit.org>，新增專案。
2. 按左上角 **專案名稱 → Import / 匯入**，選擇 `microbit/` 這個資料夾（或直接把 `main.ts` 內容貼到 JavaScript 編輯器），確認 `pxt.json` 一併匯入。
3. 按 **下載 / Download** 取得新的 `.hex`。
4. 把 `.hex` 拖到電腦上的 **`MICROBIT`** USB 磁碟即可燒錄（詳見 root README「micro:bit `.hex` 韌體燒錄方法」）。

## 燒錄已編譯 `.hex`

1. USB 線連接 micro:bit，電腦出現 **`MICROBIT`** 磁碟。
2. 把 `microbit/microbit-tilt-controller.hex` 拖到 `MICROBIT` 磁碟。
3. 黃色指示燈閃爍完成後會自動重啟，即可在網頁按「連接 micro:bit（藍牙）」使用。

> Repo 已附已編譯的 `microbit/microbit-tilt-controller.hex`；如想修改 firmware，可用上述 MakeCode 步驟重新下載 `.hex`。
