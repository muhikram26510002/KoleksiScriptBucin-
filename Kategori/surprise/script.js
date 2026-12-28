import { loadConfig, hydratePersonalization, buildWhatsAppUrl, spawnBurst } from "../../shared/personalize.js";

const cfg = loadConfig();
hydratePersonalization(cfg);

const GIFTS = [
  {
    id: 1,
    boxName: "Kotak Pertama",
    icon: "🎁",
    openIcon: "🍜",
    title: "Voucher Makan Favorit",
    desc: "Kamu bebas pilih mau makan apa berikutnya. Tidak ada jawaban 'terserah' yang dihitung."
  },
  {
    id: 2,
    boxName: "Kotak Kedua",
    icon: "🎀",
    openIcon: "🤗",
    title: "Voucher Peluk Tanpa Batas",
    desc: "Berlaku saat lagi capek, kangen mendadak, atau habis menghadapi hari yang menyebalkan."
  },
  {
    id: 3,
    boxName: "Kotak Ketiga",
    icon: "💝",
    openIcon: "🌙",
    title: "Voucher Cerita Sampai Larut",
    desc: "Aku siap jadi pendengar penuh tanpa memotong ceritamu, mau itu gosip kecil atau keluh kesah panjang."
  },
  {
    id: 4,
    boxName: "Kotak Keempat",
    icon: "✨",
    openIcon: "🎟️",
    title: "Voucher Bebas Ngambek 1x",
    desc: "Kalau kamu kesal karena aku menyebalkan, tunjukkan voucher ini dan aku langsung minta maaf duluan."
  }
];

const grid = document.getElementById("giftGrid");
const panel = document.getElementById("voucherPanel");
const vTitle = document.getElementById("voucherTitle");
const vDesc = document.getElementById("voucherDesc");
const claimBtn = document.getElementById("claimBtn");

function renderGifts() {
  grid.innerHTML = "";
  GIFTS.forEach((gift) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gift-box";
    btn.innerHTML = `<span class="emoji">${gift.icon}</span><span class="label">${gift.boxName}</span>`;

    btn.addEventListener("click", () => {
      btn.classList.add("opened");
      btn.querySelector(".emoji").textContent = gift.openIcon;
      btn.querySelector(".label").textContent = gift.title;

      vTitle.textContent = gift.title;
      vDesc.textContent = gift.desc;
      claimBtn.href = buildWhatsAppUrl(
        cfg.whatsappNumber,
        `Aku baru buka "${gift.title}" di website Surprise Box! Kapan mau ditepati nih?`
      );
      panel.hidden = false;
      spawnBurst(btn, ["🎉", "✨", "❤️", "💛"], 16);
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    grid.appendChild(btn);
  });
}

document.getElementById("resetGiftsBtn").addEventListener("click", () => {
  panel.hidden = true;
  renderGifts();
});

renderGifts();
