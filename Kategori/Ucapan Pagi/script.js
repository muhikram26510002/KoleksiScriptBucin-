import { loadConfig, hydratePersonalization, spawnBurst } from "../../shared/personalize.js";

const cfg = loadConfig();
hydratePersonalization(cfg);

const MESSAGES = [
  "Semoga harimu jalan pelan dan baik-baik saja. Kalau ada yang bikin kesal, ingat di sini ada orang yang selalu di pihakmu.",
  "Bangun dulu, minum air putih, lalu mulai dari hal paling kecil. Kamu nggak harus menyelesaikan semuanya sebelum siang.",
  "Jangan lupa sarapan ya. Aku tidak suka kalau kamu terlalu sibuk sampai lupa menjaga diri sendiri.",
  "Hari ini kamu cuma perlu berusaha secukupnya. Apa pun hasilnya nanti, aku tetap bangga padamu.",
  "Kalau nanti capek di tengah hari, berhenti sebentar dan tarik napas. Kirim pesan saja kalau butuh teman cerita.",
  "Semoga banyak hal kecil yang bikin kamu tersenyum hari ini, termasuk pesan singkat yang baru kamu buka ini."
];

const TODOS = [
  "Minum segelas air putih setelah bangun",
  "Sarapan atau makan teratur hari ini",
  "Istirahat sebentar dari layar HP",
  "Jangan menumpuk pikiran sendirian",
  "Kabari aku kalau sudah sampai di rumah"
];

const TODO_KEY = "bucin_ucapan_pagi_todo_v1";
let checked = [];
try {
  checked = JSON.parse(localStorage.getItem(TODO_KEY) || "[]");
} catch {
  checked = [];
}

const clockEl = document.getElementById("liveClock");
const iconEl = document.getElementById("timeIcon");
const titleEl = document.getElementById("greetingTitle");
const msgEl = document.getElementById("dailyMessage");
const todoList = document.getElementById("todoList");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

function updateClockAndGreeting() {
  const now = new Date();
  const h = now.getHours();
  clockEl.textContent = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

  let label = "Selamat pagi";
  let icon = "☀️";
  if (h >= 11 && h < 15) { label = "Selamat siang"; icon = "🌤️"; }
  else if (h >= 15 && h < 18) { label = "Selamat sore"; icon = "🌇"; }
  else if (h >= 18 || h < 4) { label = "Selamat malam"; icon = "🌙"; }

  iconEl.textContent = icon;
  titleEl.textContent = `${label}, ${cfg.partnerName}`;
}

let msgIndex = 0;
function showMessage() {
  msgEl.textContent = MESSAGES[msgIndex % MESSAGES.length];
  msgIndex++;
}

function updateProgress() {
  const count = checked.length;
  const pct = Math.round((count / TODOS.length) * 100);
  progressFill.style.width = `${pct}%`;
  progressText.textContent = count === TODOS.length
    ? "Lengkap semua! Terima kasih sudah menjaga dirimu hari ini."
    : `${count} dari ${TODOS.length} selesai`;
}

function renderTodos() {
  todoList.innerHTML = "";
  TODOS.forEach((item, idx) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = checked.includes(idx);
    if (input.checked) label.classList.add("done");

    input.addEventListener("change", () => {
      if (input.checked && !checked.includes(idx)) checked.push(idx);
      if (!input.checked) checked = checked.filter((x) => x !== idx);
      label.classList.toggle("done", input.checked);
      try { localStorage.setItem(TODO_KEY, JSON.stringify(checked)); } catch {}
      updateProgress();
      if (input.checked) spawnBurst(label, ["☀️", "✨", "💛"], 6);
    });

    const span = document.createElement("span");
    span.textContent = item;
    label.append(input, span);
    li.appendChild(label);
    todoList.appendChild(li);
  });
  updateProgress();
}

document.getElementById("shuffleMsgBtn").addEventListener("click", (e) => {
  showMessage();
  spawnBurst(e.currentTarget, ["☀️", "🌼", "✨"], 8);
});

updateClockAndGreeting();
setInterval(updateClockAndGreeting, 15000);
showMessage();
renderTodos();
