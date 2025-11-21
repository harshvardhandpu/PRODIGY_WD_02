const playButton = document.getElementsByClassName("play")[0]
const lapButton = document.getElementsByClassName("lap")[0]
const resetButton = document.getElementsByClassName("reset")[0]
const minuteEl = document.getElementsByClassName("minute")[0]
const secondEl = document.getElementsByClassName("sec")[0]
const centiEl = document.getElementsByClassName("msec")[0]
const lapsList = document.getElementsByClassName("laps")[0]
const clearAllBtn = document.getElementsByClassName("lap-clear-button")[0]

let intervalId = null
let centiCounter = 0
let secCounter = 0
let minCounter = 0
let lapCount = 0

const showControls = (show) => {
    if (!lapButton || !resetButton || !clearAllBtn) return
    if (show) {
        lapButton.classList.remove("hidden")
        resetButton.classList.remove("hidden")
        clearAllBtn.classList.remove("hidden")
    } else {
        lapButton.classList.add("hidden")
        resetButton.classList.add("hidden")
        clearAllBtn.classList.add("hidden")
    }
}

const updateDisplay = () => {
    minuteEl.textContent = String(minCounter)
    secondEl.textContent = secCounter < 10 ? "0" + secCounter : String(secCounter)
    centiEl.textContent = centiCounter < 10 ? "0" + centiCounter : String(centiCounter)
}

const start = () => {
    if (intervalId) return
    intervalId = setInterval(() => {
        centiCounter++
        if (centiCounter >= 100) {
            centiCounter = 0
            secCounter++
            if (secCounter >= 60) {
                secCounter = 0
                minCounter++
            }
        }
        updateDisplay()
    }, 10)
}

const stop = () => {
    if (!intervalId) return
    clearInterval(intervalId)
    intervalId = null
}

const play = () => {
    if (!playButton) return
    if (!intervalId) {
        playButton.textContent = "pause"
        start()
        showControls(true)
    } else {
        playButton.textContent = "play"
        stop()
    }
}

const reset = () => {
    stop()
    centiCounter = 0
    secCounter = 0
    minCounter = 0
    lapCount = 0
    updateDisplay()
    playButton.textContent = "play"
    showControls(false)
    while (lapsList.firstChild) {
        lapsList.removeChild(lapsList.firstChild)
    }
    clearAllBtn.classList.add("hidden")
}

const formatTime = (m, s, c) => {
    const mm = String(m)
    const ss = s < 10 ? "0" + s : String(s)
    const cc = c < 10 ? "0" + c : String(c)
    return `${mm} : ${ss} : ${cc}`
}

const lap = () => {
    if (!intervalId) return
    lapCount++
    const li = document.createElement("li")
    li.className = "lap-item"
    const spanNum = document.createElement("span")
    spanNum.className = "number"
    spanNum.textContent = `#${lapCount}`
    const spanTime = document.createElement("span")
    spanTime.className = "time-stamp"
    spanTime.textContent = formatTime(minCounter, secCounter, centiCounter)
    li.appendChild(spanNum)
    li.appendChild(spanTime)
    lapsList.insertBefore(li, lapsList.firstChild)
    clearAllBtn.classList.remove("hidden")
}

const clearAll = () => {
    while (lapsList.firstChild) {
        lapsList.removeChild(lapsList.firstChild)
    }
    lapCount = 0
    clearAllBtn.classList.add("hidden")
}

if (playButton) playButton.addEventListener("click", play)
if (resetButton) resetButton.addEventListener("click", reset)
if (lapButton) lapButton.addEventListener("click", lap)
if (clearAllBtn) clearAllBtn.addEventListener("click", clearAll)

updateDisplay()
