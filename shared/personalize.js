/**
 * =====================================================================
 * HELPER PERSONALISASI & UTILITAS (Vanilla JS ES2022)
 * =====================================================================
 * Membaca pengaturan dari:
 * 1. Parameter URL (?to=Rina&from=Ikram&wa=62812...&date=2025-02-14)
 * 2. Penyimpanan browser (localStorage) dari halaman utama
 * 3. Nilai bawaan di shared/config.js
 */

import { DEFAULT_CONFIG } from "./config.js";

const STORAGE_KEY = "koleksi_website_bucin_config_v1";

export function loadConfig() {
  let saved = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch {
    saved = {};
  }

  const params = new URLSearchParams(window.location.search);
  const fromUrl = {};
  if (params.get("to")) fromUrl.partnerName = params.get("to").trim();
  if (params.get("from")) fromUrl.senderName = params.get("from").trim();
  if (params.get("wa")) fromUrl.whatsappNumber = params.get("wa").replace(/\D/g, "");
  if (params.get("date")) fromUrl.anniversaryDate = params.get("date").trim();

  return {
    ...DEFAULT_CONFIG,
    ...saved,
    ...fromUrl,
    photos: Array.isArray(saved.photos) && saved.photos.length > 0 ? saved.photos : DEFAULT_CONFIG.photos
  };
}

export function saveConfig(partial) {
  const next = { ...loadConfig(), ...partial };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Abaikan jika browser membatasi penyimpanan lokal (mis. mode privat ketat)
  }
  return next;
}

export function resetConfig() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Tidak ada aksi tambahan
  }
  return { ...DEFAULT_CONFIG };
}

export function buildWhatsAppUrl(number, message) {
  const cleanNumber = String(number || DEFAULT_CONFIG.whatsappNumber).replace(/\D/g, "");
  const encodedMsg = encodeURIComponent(message || DEFAULT_CONFIG.whatsappMessage);
  return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
}

export function applyPlaceholders(text, cfg) {
  return String(text)
    .replaceAll("{{partner}}", cfg.partnerName)
    .replaceAll("{{sender}}", cfg.senderName);
}

/**
 * Menyuntikkan data personalisasi ke elemen yang memakai atribut data-*:
 * - data-partner
 * - data-sender
 * - data-wa-link (opsional: data-wa-msg="...")
 */
export function hydratePersonalization(cfg = loadConfig()) {
  document.querySelectorAll("[data-partner]").forEach((el) => {
    el.textContent = cfg.partnerName;
  });
  document.querySelectorAll("[data-sender]").forEach((el) => {
    el.textContent = cfg.senderName;
  });
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const customMsg = el.getAttribute("data-wa-msg");
    const msg = customMsg ? applyPlaceholders(customMsg, cfg) : cfg.whatsappMessage;
    el.setAttribute("href", buildWhatsAppUrl(cfg.whatsappNumber, msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

/**
 * Membuat efek percikan hati kecil saat tombol penting diklik.
 */
export function spawnBurst(originEl, symbols = ["❤️", "💕", "✨"], count = 12) {
  if (!originEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < count; i++) {
    const node = document.createElement("span");
    node.textContent = symbols[i % symbols.length];
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 48 + Math.random() * 68;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 14;
    Object.assign(node.style, {
      position: "fixed",
      left: `${cx}px`,
      top: `${cy}px`,
      fontSize: `${15 + Math.round(Math.random() * 9)}px`,
      pointerEvents: "none",
      zIndex: "9999",
      transform: "translate(-50%, -50%) scale(0.6)",
      opacity: "1",
      transition: "transform 780ms cubic-bezier(0.16, 0.84, 0.44, 1), opacity 780ms ease"
    });
    document.body.appendChild(node);
    requestAnimationFrame(() => {
      node.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1.15)`;
      node.style.opacity = "0";
    });
    setTimeout(() => node.remove(), 820);
  }
}

export function formatIndonesianDate(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(parsed);
}
