// ===== Альбомы портфолио: замените ссылки на свои фото (например "photos/anna/1.jpg") =====
// Первое фото альбома — обложка.
const ALBUMS = [
  {
    title: "В саду",
    photos: ["photos/garden/2.jpg?v=1796910791", "photos/garden/1.jpg?v=1796910791", "photos/garden/3.jpg?v=1796910791",
             "photos/garden/4.jpg?v=1796910791", "photos/garden/5.jpg?v=1796910791", "photos/garden/6.jpg?v=1796910791"],
  },
  {
    title: "Ньюборн",
    photos: ["photos/newborn/1.jpg?v=1796910791", "photos/newborn/2.jpg?v=1796910791", "photos/newborn/3.jpg?v=1796910791",
             "photos/newborn/4.jpg?v=1796910791", "photos/newborn/5.jpg?v=1796910791"],
  },
  {
    title: "Детство",
    photos: ["photos/summer/1.jpg?v=1796911918", "photos/summer/2.jpg?v=1796911918", "photos/summer/3.jpg?v=1796911918", "photos/summer/4.jpg?v=1796911918", "photos/summer/5.jpg?v=1796912218", "photos/summer/6.jpg?v=1796912218"],
  },
  // Новый альбом добавляется так же:
  // { title: "Название", photos: ["photos/папка/1.jpg", "photos/папка/2.jpg"] },
];

// ===== Почта, куда приходят заявки =====
const BOOKING_EMAIL = "nina.yshapovalova@gmail.com";


// Albums + lightbox
const albumsEl = document.getElementById("albums");
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
let cur = [], idx = 0;
function show(i) {
  idx = (i + cur.length) % cur.length;
  lbImg.src = cur[idx];
  lb.querySelector(".lb-count").textContent = `${idx + 1} / ${cur.length}`;
}
function openAlbum(a) { cur = a.photos; show(0); lb.classList.add("open"); document.body.style.overflow = "hidden"; }
function closeLb() { lb.classList.remove("open"); document.body.style.overflow = ""; }
ALBUMS.forEach(a => {
  const el = document.createElement("div");
  el.className = "album";
  el.innerHTML = `<img src="${a.photos[0]}" alt="${a.title}" loading="lazy">
    <div class="album-info"><h3>${a.title}</h3><span>${a.photos.length} фото</span></div>`;
  el.onclick = () => openAlbum(a);
  albumsEl.appendChild(el);
});
lb.querySelector(".lb-close").onclick = closeLb;
lb.querySelector(".lb-prev").onclick = e => { e.stopPropagation(); show(idx - 1); };
lb.querySelector(".lb-next").onclick = e => { e.stopPropagation(); show(idx + 1); };
lb.onclick = e => { if (e.target === lb) closeLb(); };
lbImg.onclick = e => { e.stopPropagation(); show(idx + 1); };
document.addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowRight") show(idx + 1);
  if (e.key === "ArrowLeft") show(idx - 1);
});
let tx = 0;
lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
lb.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
});

// Mobile menu
const nav = document.getElementById("nav");
document.getElementById("burger").onclick = () => nav.classList.toggle("open");
nav.querySelectorAll("a").forEach(a => a.onclick = () => nav.classList.remove("open"));

// Booking form -> opens email app with the request filled in
document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const body = `Имя: ${d.name}\nКонтакт: ${d.contact}\nПакет: ${d.package}\nДата: ${d.date}\n\n${d.message}`;
  location.href = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent("Заявка на съёмку — " + d.name)}&body=${encodeURIComponent(body)}`;
};

document.getElementById("year").textContent = new Date().getFullYear();


// Слайд-шоу на главной: кадры меняются каждые 5 секунд
(function () {
  const box = document.getElementById("slideshow");
  if (!box) return;
  const slides = [...box.querySelectorAll("img")];
  const dots = box.querySelector(".dots");
  let cur = 0, timer;
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Фото " + (i + 1));
    b.onclick = () => { go(i); restart(); };
    dots.appendChild(b);
  });
  function go(i) {
    slides.forEach(s => s.classList.remove("prev"));
    if (i !== cur) slides[cur].classList.add("prev"); // старый кадр остаётся под новым, пока тот проявляется
    slides[cur].classList.remove("active"); dots.children[cur].classList.remove("on");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("active"); dots.children[cur].classList.add("on");
  }
  function restart() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5000); }
  go(0); restart();
})();
