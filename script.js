// DOM Elements
const clockDisplay = document.getElementById('clock');
const dateDisplay = document.getElementById('date');
const stopwatchDisplay = document.getElementById('stopwatch');
const startStopBtn = document.getElementById('startStopBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

// Stopwatch state variables
let stopwatchInterval = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;
let lapCount = 0;

// --- Live Clock Logic ---
function updateClock() {
    const now = new Date();
    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockDisplay.textContent = `${hours}:${minutes}:${seconds}`;

    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    dateDisplay.textContent = now.toLocaleDateString('en-US', options);
}

setInterval(updateClock, 1000);
updateClock(); // Run immediately so it doesn't flash empty text

// --- Stopwatch Logic ---
function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((ms % 1000) / 10);

    return (
        String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0') + '.' +
        String(centiseconds).padStart(2, '0')
    );
}

function startStopwatch() {
    startTime = Date.now() - elapsedTime;
    stopwatchInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        stopwatchDisplay.textContent = formatTime(elapsedTime);
    }, 10); // Update roughly every 10ms for centiseconds accuracy

    startStopBtn.textContent = 'Stop';
    startStopBtn.className = 'btn stop';
    lapBtn.disabled = false;
    isRunning = true;
}

function stopStopwatch() {
    clearInterval(stopwatchInterval);
    startStopBtn.textContent = 'Start';
    startStopBtn.className = 'btn start';
    lapBtn.disabled = true;
    isRunning = false;
}

// --- Event Listeners ---
startStopBtn.addEventListener('click', () => {
    if (isRunning) {
        stopStopwatch();
    } else {
        startStopwatch();
    }
});

lapBtn.addEventListener('click', () => {
    if (!isRunning) return;

    lapCount++;
    const li = document.createElement('li');
    li.innerHTML = `<span>Lap ${lapCount}</span> ${formatTime(elapsedTime)}`;
    lapsList.appendChild(li);
    
    // Auto scroll to the bottom of the lap list
    lapsList.scrollTop = lapsList.scrollHeight;
});

resetBtn.addEventListener('click', () => {
    stopStopwatch();
    elapsedTime = 0;
    lapCount = 0;
    stopwatchDisplay.textContent = '00:00:00.00';
    lapsList.innerHTML = '';
    lapBtn.disabled = true;
});
