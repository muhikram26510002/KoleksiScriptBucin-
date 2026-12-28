import { loadConfig, hydratePersonalization, spawnBurst } from "../../shared/personalize.js";

const cfg = loadConfig();
hydratePersonalization(cfg);

const fullLetter = [
  "Aku menulis surat ini pelan-pelan supaya tidak ada kata yang terasa terburu-buru.",
  "",
  "Mungkin aku sering bercanda saat kita mengobrol, atau malah terdengar menyebalkan waktu aku sedang salah tingkah. Tapi di balik semua itu, ada rasa syukur yang cukup besar karena kamu masih ada di sini.",
  "",
  "Aku menyukai hal-hal kecil tentangmu yang bahkan jarang kamu sadari: cara kamu bercerita saat antusias, kebiasaanmu menanyakan hal sederhana, dan bagaimana keberadaanmu sering bikin hari yang berat terasa lebih ringan.",
  "",
  "Aku tidak berani menjanjikan hari-hari kita selalu mulus. Pasti ada waktu kita salah paham atau sama-sama lelah. Tapi selama kamu masih mau bicara dan berjalan pelan bersamaku, aku ingin terus belajar menjagamu dengan baik.",
  "",
  "Jangan lupa beristirahat hari ini ya. Kamu sudah melakukan banyak hal dengan baik.",
  "",
  `Dengan penuh sayang,\n${cfg.senderName}`
].join("\n");

const sealedView = document.getElementById("sealedView");
const letterSheet = document.getElementById("letterSheet");
const letterBody = document.getElementById("letterBody");
const letterDate = document.getElementById("letterDate");
const skipTypeBtn = document.getElementById("skipTypeBtn");

let timer = null;
let charIdx = 0;

letterDate.textContent = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric"
}).format(new Date());

function stopTyping() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

function startTyping() {
  stopTyping();
  charIdx = 0;
  letterBody.textContent = "";
  skipTypeBtn.hidden = false;

  timer = setInterval(() => {
    charIdx++;
    letterBody.textContent = fullLetter.slice(0, charIdx);
    if (charIdx >= fullLetter.length) {
      stopTyping();
      skipTypeBtn.hidden = true;
    }
  }, 24);
}

document.getElementById("openSealBtn").addEventListener("click", (e) => {
  spawnBurst(e.currentTarget, ["❤️", "✉️", "✨"], 14);
  sealedView.hidden = true;
  letterSheet.hidden = false;
  startTyping();
});

skipTypeBtn.addEventListener("click", () => {
  stopTyping();
  letterBody.textContent = fullLetter;
  skipTypeBtn.hidden = true;
});

document.getElementById("resealBtn").addEventListener("click", () => {
  stopTyping();
  letterSheet.hidden = true;
  sealedView.hidden = false;
});
