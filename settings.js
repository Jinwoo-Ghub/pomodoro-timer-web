const MIN_MINUTES = 1;
const MAX_MINUTES = 60;
const STORAGE_KEY = "pomodoroMinutes";

const input = document.getElementById("timer-minutes");
const saveBtn = document.getElementById("save-btn");

function isValid() {
  if (input.value.trim() === "") return false;
  const n = Number(input.value);
  return Number.isInteger(n) && n >= MIN_MINUTES && n <= MAX_MINUTES;
}

function updateSaveState() {
  saveBtn.disabled = !isValid();
}

function saveSettings() {
  if (!isValid()) return;
  localStorage.setItem(STORAGE_KEY, String(Number(input.value)));
  alert("저장되었습니다.");
}

const saved = localStorage.getItem(STORAGE_KEY);
if (saved !== null) input.value = saved;

input.oninput = updateSaveState;
saveBtn.onclick = saveSettings;
updateSaveState();
