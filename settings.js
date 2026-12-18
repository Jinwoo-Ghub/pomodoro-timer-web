const MIN_MINUTES = 1;
const MAX_MINUTES = 60;
const STORAGE_KEY = "pomodoroMinutes";

const input = document.getElementById("timer-minutes");
const saveBtn = document.getElementById("save-btn");
const decBtn = document.getElementById("dec-btn");
const incBtn = document.getElementById("inc-btn");
const errorEl = document.getElementById("error");
const valueBox = input.closest(".value");
const chips = document.querySelectorAll(".chip");
const toast = document.getElementById("toast");
let toastTimer = null;

function isValid() {
  if (input.value.trim() === "") return false;
  const n = Number(input.value);
  return Number.isInteger(n) && n >= MIN_MINUTES && n <= MAX_MINUTES;
}

function updateSaveState() {
  const valid = isValid();
  const n = Number(input.value);
  saveBtn.disabled = !valid;
  errorEl.classList.toggle("show", !valid);
  valueBox.classList.toggle("invalid", !valid);
  decBtn.disabled = valid && n <= MIN_MINUTES;
  incBtn.disabled = valid && n >= MAX_MINUTES;
  chips.forEach((chip) => {
    chip.classList.toggle("active", valid && Number(chip.dataset.minutes) === n);
  });
}

function setMinutes(n) {
  input.value = Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, n));
  updateSaveState();
}

function step(delta) {
  const n = isValid() ? Number(input.value) : 25;
  setMinutes(n + delta);
}

function showToast() {
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function saveSettings() {
  if (!isValid()) return;
  localStorage.setItem(STORAGE_KEY, String(Number(input.value)));
  showToast();
}

const saved = localStorage.getItem(STORAGE_KEY);
if (saved !== null) input.value = saved;

input.oninput = updateSaveState;
saveBtn.onclick = saveSettings;
decBtn.onclick = () => step(-1);
incBtn.onclick = () => step(1);
chips.forEach((chip) => {
  chip.onclick = () => setMinutes(Number(chip.dataset.minutes));
});
updateSaveState();
