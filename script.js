const savedMinutes = Number(localStorage.getItem("pomodoroMinutes"));
const minutes =
  Number.isInteger(savedMinutes) && savedMinutes >= 1 && savedMinutes <= 60
    ? savedMinutes
    : 25;
const DEFAULT_SECONDS = minutes * 60;

let remainingSeconds = DEFAULT_SECONDS;
let intervalId = null;

const timerEl = document.getElementById("timer");

function render() {
  const m = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const s = String(remainingSeconds % 60).padStart(2, "0");
  timerEl.textContent = `${m}:${s}`;
}

render();

function startTimer() {
  if (intervalId !== null || remainingSeconds <= 0) return;
  intervalId = setInterval(() => {
    remainingSeconds--;
    render();
    if (remainingSeconds <= 0) stopTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function resetTimer() {
  stopTimer();
  remainingSeconds = DEFAULT_SECONDS;
  render();
}
