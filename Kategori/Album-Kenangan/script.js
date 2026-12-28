import { loadConfig, saveConfig, hydratePersonalization } from "../../shared/personalize.js";

let cfg = loadConfig();
hydratePersonalization(cfg);

const grid = document.getElementById("polaroidGrid");
const form = document.getElementById("photoForm");
const fileInput = document.getElementById("photoFile");
const titleInput = document.getElementById("photoTitle");
const captionInput = document.getElementById("photoCaption");
const lightbox = document.getElementById("lightbox");
const lbVisual = document.getElementById("lbVisual");
const lbTitle = document.getElementById("lbTitle");
const lbCaption = document.getElementById("lbCaption");

const tilts = [-2, 1.6, -1.2, 2.2, -1.8, 1.1];

function createVisual(photo) {
  const frame = document.createElement("div");
  frame.className = "photo-frame";
  if (photo.src) {
    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.title;
    img.loading = "lazy";
    frame.appendChild(img);
  } else {
    const ph = document.createElement("div");
    ph.className = "photo-placeholder";
    ph.innerHTML = "<span>📷</span>Slot foto siap diisi";
    frame.appendChild(ph);
  }
  return frame;
}

function renderPhotos() {
  grid.innerHTML = "";
  const photos = cfg.photos || [];
  photos.forEach((photo, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid";
    card.style.setProperty("--tilt", `${tilts[idx % tilts.length]}deg`);

    const title = document.createElement("h3");
    title.textContent = photo.title;
    const date = document.createElement("small");
    date.textContent = photo.date || "Kenangan";
    const cap = document.createElement("p");
    cap.textContent = photo.caption || "";

    card.append(createVisual(photo), title, date, cap);
    card.addEventListener("click", () => {
      lbVisual.innerHTML = "";
      lbVisual.appendChild(createVisual(photo));
      lbTitle.textContent = photo.title;
      lbCaption.textContent = photo.caption || "";
      lightbox.hidden = false;
    });
    grid.appendChild(card);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const file = fileInput.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const newPhoto = {
      title: titleInput.value.trim() || "Momen Baru",
      date: new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(new Date()),
      caption: captionInput.value.trim() || "Ditambahkan langsung dari galeri HP.",
      src: String(reader.result)
    };
    const nextPhotos = [newPhoto, ...(cfg.photos || [])];
    cfg = saveConfig({ photos: nextPhotos });
    renderPhotos();
    form.reset();
  };
  reader.readAsDataURL(file);
});

document.getElementById("closeLightbox").addEventListener("click", () => {
  lightbox.hidden = true;
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.hidden = true;
});

renderPhotos();
