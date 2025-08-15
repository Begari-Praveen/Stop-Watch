let startTime = 0;
let updatedTime = 0;
let difference = 0;
let tInterval;
let running = false;
let lapCount = 1;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("startBtn").onclick = function () {
    if (!running) {
        startTime = new Date().getTime() - difference;
        tInterval = setInterval(updateTime, 10);
        running = true;
    }
};

document.getElementById("pauseBtn").onclick = function () {
    if (running) {
        clearInterval(tInterval);
        running = false;
    }
};

document.getElementById("resetBtn").onclick = function () {
    clearInterval(tInterval);
    running = false;
    difference = 0;
    display.innerHTML = "00:00:00";
    laps.innerHTML = "";
    lapCount = 1;
};

document.getElementById("lapBtn").onclick = function () {
    if (running) {
        let lapTime = display.innerHTML;
        let li = document.createElement("li");
        li.textContent = "Lap " + lapCount + ": " + lapTime;
        laps.appendChild(li);
        lapCount++;
    }
};

function updateTime() {
    updatedTime = new Date().getTime();
    difference = updatedTime - startTime;

    let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((difference % (1000 * 60)) / 1000);
    let milliseconds = Math.floor((difference % 1000) / 10);

    display.innerHTML =
        (minutes < 10 ? "0" : "") + minutes + ":" +
        (seconds < 10 ? "0" : "") + seconds + ":" +
        (milliseconds < 10 ? "0" : "") + milliseconds;
}
