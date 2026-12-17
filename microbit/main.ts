/**
 * micro:bit tilt controller for microbit-mediapipe（MakeCode / TypeScript）
 *
 * 用途：冇 webcam 時用 micro:bit 加速度計（tilt）當 joystick 控制網頁畫布 cursor。
 * 操作：
 *   - 平放 micro:bit（LED 面向自己／向上）作基準，左右傾斜 = X、前後傾斜 = Y
 *   - Button A：循環切換模式（初始 float → draw → erase → float），並用 LED icon 提示
 *   - Button B：Undo（復原上一筆）
 *   - Shake：Clear（清空畫布，有 1.5 秒防誤觸冷卻）
 *   - Touch logo：顯示 micro:bit 裝置名稱（方便藍牙配對時辨認）
 *
 * BLE UART protocol（newline-delimited，UTF-8）：
 *   move <x> <y>\n   x, y 為 -100..100 整數（tilt 方向／力度）
 *   draw\n / erase\n / float\n
 *   undo\n / clear\n
 *
 * 所有 UART 寫入都由 basic.forever 同一個地方 flush queue，
 * 避免按鈕／shake event 與 move 字串同時寫入而交錯。
 */

// 1g 量程（約 ±1024 mg），方便把 X/Y 正規化成 -100..100
input.setAccelerometerRange(AcceleratorRange.OneG)

const TILT_FULL_SCALE_MG = 512 // 約一半量程已達最高速度（可按需要調整靈敏度）
const LOOP_INTERVAL_MS = 55 // 約 18Hz，順暢又唔會塞爆 BLE
const SHAKE_COOLDOWN_MS = 1500 // Shake 防誤觸冷卻

// 如實際握持方向令左右／前後相反，把對應 sign 改為 -1
const X_SIGN = 1
const Y_SIGN = 1

// 初始 float 避免一連接就亂畫
let currentMode = "float"
let commandQueue: string[] = []
let lastClearAt = 0

function queueCommand(command: string) {
    commandQueue.push(command)
}

function normalizeAxis(raw: number, sign: number): number {
    return Math.constrain(Math.round((raw * sign * 100) / TILT_FULL_SCALE_MG), -100, 100)
}

// 保留原有連接／斷線／logo 提示行為
bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
})

bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})

input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showString(control.deviceName())
})

bluetooth.startUartService()

// Button A：循環切換模式（float → draw → erase → float）
input.onButtonPressed(Button.A, function () {
    if (currentMode === "float") {
        currentMode = "draw"
        basic.showIcon(IconNames.Diamond)
    } else if (currentMode === "draw") {
        currentMode = "erase"
        basic.showIcon(IconNames.SmallDiamond)
    } else {
        currentMode = "float"
        basic.showIcon(IconNames.Square)
    }
    queueCommand(currentMode + "\n")
})

// Button B：Undo
input.onButtonPressed(Button.B, function () {
    queueCommand("undo\n")
})

// Shake：Clear（加 cooldown 避免連續震動重複清空）
input.onGesture(Gesture.Shake, function () {
    const now = input.runningTime()
    if (now - lastClearAt < SHAKE_COOLDOWN_MS) {
        return
    }
    lastClearAt = now
    queueCommand("clear\n")
})

basic.forever(function () {
    // 統一在 forever loop flush 受控指令，避免事件與 move 寫入交錯
    while (commandQueue.length > 0) {
        const queued = commandQueue.shift()
        if (queued) {
            bluetooth.uartWriteString(queued)
        }
    }

    const x = normalizeAxis(input.acceleration(Dimension.X), X_SIGN)
    const y = normalizeAxis(input.acceleration(Dimension.Y), Y_SIGN)
    bluetooth.uartWriteString("move " + x + " " + y + "\n")

    basic.pause(LOOP_INTERVAL_MS)
})
