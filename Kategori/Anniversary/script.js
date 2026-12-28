import { loadConfig, saveConfig, hydratePersonalization, formatIndonesianDate, spawnBurst } from "../../shared/personalize.js";

let cfg = loadConfig();
hydratePersonalization(cfg);

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const startDateLabel = document.getElementById("startDateLabel");
const milestoneTitle = document.getElementById("milestoneTitle");
const milestoneDesc = document.getElementById("milestoneDesc");
const annivInput = document.getElementById("annivInput");

annivInput.value = cfg.anniversaryDate;

function pad(n) { return String(n).padStart(2, "0"); }

function tick() {
  const start = new Date(`${cfg.anniversaryDate}T00:00:00`);
  const now = new Date();
  startDateLabel.textContent = formatIndonesianDate(cfg.anniversaryDate);

  const diffMs = now.getTime() - start.getTime();
  if (Number.isNaN(start.getTime())) return;

  if (diffMs < 0) {
    const absSec = Math.floor(Math.abs(diffMs) / 1000);
    daysEl.textContent = Math.floor(absSec / 86400);
    hoursEl.textContent = pad(Math.floor((absSec % 86400) / 3600));
    minutesEl.textContent = pad(Math.floor((absSec % 3600) / 60));
    secondsEl.textContent = pad(absSec % 60);
    milestoneTitle.textContent = "Menunggu Tanggal Spesial";
    milestoneDesc.textContent = "Tanggal yang kamu pilih masih di masa depan; hitungan mundur sedang berjalan.";
    return;
  }

  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  daysEl.textContent = days;
  hoursEl.textContent = pad(Math.floor((totalSec % 86400) / 3600));
  minutesEl.textContent = pad(Math.floor((totalSec % 3600) / 60));
  secondsEl.textContent = pad(totalSec % 60);

  const nextAnniv = new Date(start);
  nextAnniv.setFullYear(now.getFullYear());
  if (nextAnniv <= now) nextAnniv.setFullYear(now.getFullYear() + 1);
  const daysLeft = Math.ceil((nextAnniv - now) / 86400000);

  milestoneTitle.textContent = `${daysLeft} Hari Menuju Anniversary Berikutnya`;
  milestoneDesc.textContent = `Tepat pada ${formatIndonesianDate(nextAnniv.toISOString().slice(0, 10))}. Siapkan waktu buat merayakannya.`;
}

document.getElementById("saveDateBtn").addEventListener("click", (e) => {
  if (!annivInput.value) return;
  cfg = saveConfig({ anniversaryDate: annivInput.value });
  tick();
  spawnBurst(e.currentTarget, ["✨", "❤️", "🥂"], 10);
});

tick();
setInterval(tick, 1000);
