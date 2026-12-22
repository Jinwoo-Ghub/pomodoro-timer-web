const savedMinutes = Number(localStorage.getItem("pomodoroMinutes"));
const minutes =
  Number.isInteger(savedMinutes) && savedMinutes >= 1 && savedMinutes <= 60
    ? savedMinutes
    : 25;
const DEFAULT_SECONDS = minutes * 60;

let remainingSeconds = DEFAULT_SECONDS;
let intervalId = null;

const appEl = document.getElementById("app");
const timerEl = document.getElementById("timer");
const statusEl = document.getElementById("status");
const ringEl = document.getElementById("ring-progress");
const clockEl = document.getElementById("clock");
const CIRCUMFERENCE = 2 * Math.PI * ringEl.r.baseVal.value;

const STATUS_TEXT = {
  idle: "집중할 준비 완료",
  running: "집중하는 중",
  paused: "일시정지됨",
  done: "완료! 잠시 쉬어가세요",
};

ringEl.style.strokeDasharray = CIRCUMFERENCE;
document.getElementById("session-minutes").textContent = minutes;

function setState(state) {
  appEl.dataset.state = state;
  statusEl.textContent = STATUS_TEXT[state];
}

function render() {
  const m = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const s = String(remainingSeconds % 60).padStart(2, "0");
  timerEl.textContent = `${m}:${s}`;
  ringEl.style.strokeDashoffset =
    CIRCUMFERENCE * (1 - remainingSeconds / DEFAULT_SECONDS);
  document.title =
    intervalId !== null ? `${m}:${s} · Pomodoro` : "Pomodoro";
}

render();

function renderClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString("ko-KR");
  clockEl.dateTime = now.toTimeString().slice(0, 8);
  // 다음 초가 시작되는 시점에 맞춰 갱신해 밀림과 건너뜀을 방지
  setTimeout(renderClock, 1000 - now.getMilliseconds());
}

renderClock();

function startTimer() {
  if (intervalId !== null || remainingSeconds <= 0) return;
  intervalId = setInterval(() => {
    remainingSeconds--;
    render();
    if (remainingSeconds <= 0) {
      stopTimer();
      setState("done");
    }
  }, 1000);
  setState("running");
  render();
}

function stopTimer() {
  if (intervalId === null) return;
  clearInterval(intervalId);
  intervalId = null;
  setState(remainingSeconds > 0 ? "paused" : "done");
  render();
}

function resetTimer() {
  clearInterval(intervalId);
  intervalId = null;
  remainingSeconds = DEFAULT_SECONDS;
  setState("idle");
  render();
}
