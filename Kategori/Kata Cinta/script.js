import { loadConfig, hydratePersonalization, spawnBurst } from "../../shared/personalize.js";

const QUOTES = [
  { mood: "tenang", text: "Di antara hari yang bising, bicara lima menit denganmu sering cukup buat membuat kepalaku pelan lagi." },
  { mood: "tenang", text: "Aku tidak mencari cinta yang selalu ramai. Aku suka hubungan yang terasa seperti pulang setelah perjalanan panjang." },
  { mood: "tenang", text: "Kalau hari ini berat, kamu tidak perlu pura-pura kuat di depanku. Cerita saja seadanya." },
  { mood: "kangen", text: "Malam selalu punya cara aneh membuat jarak terasa dua kali lebih jauh dari siang tadi." },
  { mood: "kangen", text: "Tadi ada hal lucu di jalan dan refleks pertamaku tetap ingin langsung cerita ke kamu." },
  { mood: "kangen", text: "Sudah berapa jam kita tidak ketemu? Anehnya, rasaku masih sama seperti waktu baru berpisah." },
  { mood: "receh", text: "Kalau rindu bisa dihitung dengan meteran listrik, token rumahku pasti berbunyi sejak sore." },
  { mood: "receh", text: "Jujur aku sering pura-pura sibuk membuka aplikasi lain, padahal cuma menunggu notifikasi darimu." },
  { mood: "receh", text: "Pencapaian paling konsisten tahun ini adalah gagal marah lebih dari sepuluh menit saat kamu senyum." },
  { mood: "tenang", text: "Terima kasih sudah hadir dengan cara yang sederhana tetapi menetap paling lama di ingatanku." },
  { mood: "kangen", text: "Kadang aku tidak butuh topik panjang; cukup dengar suaramu bilang kamu baik-baik saja." },
  { mood: "receh", text: "Hati-hati kalau terlalu menggemaskan, nanti aku tidak bisa fokus mengerjakan hal penting." }
];

const FAV_KEY = "bucin_kata_cinta_favs_v1";
const cfg = loadConfig();
hydratePersonalization(cfg);

let activeMood = "semua";
let current = QUOTES[0];
let pointer = 0;
let favs = [];

try {
  favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
} catch {
  favs = [];
}

const quoteText = document.getElementById("quoteText");
const moodBadge = document.getElementById("moodBadge");
const feedback = document.getElementById("feedback");
const favList = document.getElementById("favList");
const favCount = document.getElementById("favCount");
const favEmpty = document.getElementById("favEmpty");

function getPool() {
  return activeMood === "semua" ? QUOTES : QUOTES.filter((q) => q.mood === activeMood);
}

function renderQuote(item) {
  current = item;
  quoteText.textContent = `"${item.text}"`;
  moodBadge.textContent = item.mood;
}

function renderFavs() {
  favList.innerHTML = "";
  favCount.textContent = String(favs.length);
  favEmpty.style.display = favs.length ? "none" : "block";
  favs.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = `"${text}"`;
    favList.appendChild(li);
  });
}

function notify(msg) {
  feedback.textContent = msg;
  setTimeout(() => {
    if (feedback.textContent === msg) feedback.textContent = "";
  }, 2200);
}

document.querySelectorAll(".mood-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mood-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeMood = btn.dataset.mood;
    pointer = 0;
    const pool = getPool();
    renderQuote(pool[0]);
  });
});

document.getElementById("nextBtn").addEventListener("click", (e) => {
  const pool = getPool();
  pointer = (pointer + 1) % pool.length;
  renderQuote(pool[pointer]);
  spawnBurst(e.currentTarget, ["✨", "💛", "🍷"], 8);
});

document.getElementById("favBtn").addEventListener("click", (e) => {
  if (!favs.includes(current.text)) {
    favs.unshift(current.text);
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch {}
    renderFavs();
    notify("Disimpan ke daftar favoritmu.");
    spawnBurst(e.currentTarget, ["❤️", "✨"], 8);
  } else {
    notify("Kalimat ini sudah ada di favorit.");
  }
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(current.text);
    notify("Kalimat berhasil disalin.");
  } catch {
    notify("Tekan tahan teks di atas untuk menyalin.");
  }
});

document.getElementById("clearFavBtn").addEventListener("click", () => {
  favs = [];
  try { localStorage.removeItem(FAV_KEY); } catch {}
  renderFavs();
  notify("Daftar favorit dibersihkan.");
});

renderQuote(QUOTES[0]);
renderFavs();
