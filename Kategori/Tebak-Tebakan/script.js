import { loadConfig, hydratePersonalization, buildWhatsAppUrl, spawnBurst } from "../../shared/personalize.js";

const cfg = loadConfig();
hydratePersonalization(cfg);

const QUESTIONS = [
  {
    q: "Apa bedanya sinyal WiFi sama rasa kangenku ke kamu?",
    options: ["WiFi bisa habis, kangenku nggak", "Sama-sama bikin lemot", "Keduanya butuh password"],
    answer: 0,
    reply: "Benar! Bahkan saat sinyal hilang, kangennya tetap jalan terus."
  },
  {
    q: "Kalau aku lagi diam sambil pegang HP, biasanya lagi ngapain?",
    options: ["Cek cuaca besok", "Menunggu chat darimu", "Menghitung ubin"],
    answer: 1,
    reply: "Ketebak banget ya. Sok sibuk padahal nunggu notifikasi."
  },
  {
    q: "Hal paling efektif buat membatalkan rencanaku ngambek adalah?",
    options: ["Diberi kuis matematika", "Lihat senyummu", "Tidur tiga hari"],
    answer: 1,
    reply: "Akurat seratus persen. Pertahananku langsung runtuh."
  },
  {
    q: "Kenapa malam hari sering terasa lebih panjang?",
    options: ["Karena jam rusak", "Karena waktu mikirin kamu lebih banyak", "Karena belum makan"],
    answer: 1,
    reply: "Iya, malam selalu jadi jadwal lembur buat kangen."
  },
  {
    q: "Siapa manusia paling nyebelin tapi tetap paling disayang?",
    options: ["Tetangga sebelah", "Kamu sendiri", "Tukang parkir"],
    answer: 1,
    reply: "Selamat, kamu menang tanpa saingan!"
  },
  {
    q: "Kalau disuruh pilih satu tempat paling nyaman buat cerita panjang, di mana?",
    options: ["Di dekatmu", "Di ruang tunggu bank", "Di kolom komentar"],
    answer: 0,
    reply: "Tidak perlu tempat mewah, yang penting lawan bicaranya kamu."
  },
  {
    q: "Seberapa besar rasa sayangku ke kamu?",
    options: ["Lumayan", "Banyak banget", "Tidak terhingga"],
    answer: 2,
    reply: "Nah, itu baru lulus ujian matematika cinta."
  }
];

let idx = 0;
let score = 0;

const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const qStep = document.getElementById("qStep");
const qScore = document.getElementById("qScore");
const barFill = document.getElementById("barFill");
const qText = document.getElementById("qText");
const optionsWrap = document.getElementById("optionsWrap");
const commentBox = document.getElementById("commentBox");
const nextQBtn = document.getElementById("nextQBtn");
const resultHeading = document.getElementById("resultHeading");
const resultText = document.getElementById("resultText");
const waScoreBtn = document.getElementById("waScoreBtn");

function renderQuestion() {
  const item = QUESTIONS[idx];
  qStep.textContent = `Pertanyaan ${idx + 1} / ${QUESTIONS.length}`;
  qScore.textContent = `Skor: ${score}`;
  barFill.style.width = `${Math.round((idx / QUESTIONS.length) * 100)}%`;
  qText.textContent = item.q;
  commentBox.textContent = "";
  nextQBtn.hidden = true;
  optionsWrap.innerHTML = "";

  item.options.forEach((optText, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => handleAnswer(btn, i, item));
    optionsWrap.appendChild(btn);
  });
}

function handleAnswer(btn, choice, item) {
  const all = optionsWrap.querySelectorAll(".opt-btn");
  all.forEach((b) => { b.disabled = true; });

  if (choice === item.answer) {
    score++;
    btn.classList.add("correct");
    commentBox.textContent = item.reply;
    spawnBurst(btn, ["🎉", "💜", "✨"], 10);
  } else {
    btn.classList.add("wrong");
    all[item.answer].classList.add("correct");
    commentBox.textContent = `Hampir tepat! ${item.reply}`;
  }
  qScore.textContent = `Skor: ${score}`;
  nextQBtn.textContent = idx === QUESTIONS.length - 1 ? "Lihat Skor Akhir" : "Lanjut";
  nextQBtn.hidden = false;
}

nextQBtn.addEventListener("click", () => {
  idx++;
  if (idx < QUESTIONS.length) {
    renderQuestion();
  } else {
    quizCard.hidden = true;
    resultCard.hidden = false;
    resultHeading.textContent = `Skormu: ${score} dari ${QUESTIONS.length}`;
    resultText.textContent = score >= 6
      ? `Luar biasa, ${cfg.partnerName}. Kayaknya kamu memang hafal betul isi kepalaku.`
      : `Tidak apa-apa, ${cfg.partnerName}. Yang penting di sini kamu tetap jadi pemenangnya.`;
    waScoreBtn.href = buildWhatsAppUrl(
      cfg.whatsappNumber,
      `Aku dapat skor ${score}/${QUESTIONS.length} di Tebak-Tebakan Bucin buatanmu!`
    );
  }
});

document.getElementById("retryBtn").addEventListener("click", () => {
  idx = 0;
  score = 0;
  resultCard.hidden = true;
  quizCard.hidden = false;
  renderQuestion();
});

renderQuestion();
