// ===== Альбомы портфолио: замените ссылки на свои фото (например "photos/anna/1.jpg") =====
// Первое фото альбома — обложка.
const ALBUMS = [
  {
    title: "Арчи",
    photos: ["photos/garden/2.jpg?v=1796910791", "photos/garden/1.jpg?v=1796910791", "photos/garden/3.jpg?v=1796910791",
             "photos/garden/4.jpg?v=1796910791", "photos/garden/5.jpg?v=1796910791", "photos/garden/6.jpg?v=1796910791"],
  },
  {
    title: "Тимофей",
    photos: ["photos/newborn/1.jpg?v=1796910791", "photos/newborn/2.jpg?v=1796910791", "photos/newborn/3.jpg?v=1796910791",
             "photos/newborn/4.jpg?v=1796910791", "photos/newborn/5.jpg?v=1796910791"],
  },
  {
    title: "Семья",
    photos: ["photos/summer/1.jpg?v=1796912434", "photos/summer/2.jpg?v=1796912434", "photos/summer/3.jpg?v=1796912434", "photos/summer/5.jpg?v=1796912434", "photos/summer/4.jpg?v=1796913281", "photos/summer/7.jpg?v=1796913281"],
  },
  // Новый альбом добавляется так же:
  // { title: "Название", photos: ["photos/папка/1.jpg", "photos/папка/2.jpg"] },
];

// ===== Почта, куда приходят заявки =====
const BOOKING_EMAIL = "nina.yshapovalova@gmail.com";


// Все фото в альбоме одного размера (квадрат). Здесь можно сдвинуть кадрирование:
// "по горизонтали по вертикали" — 0% лево/верх, 100% право/низ.
const CROP = {
  "photos/garden/1.jpg": "50% 72%", "photos/garden/3.jpg": "50% 50%", "photos/garden/5.jpg": "50% 75%",
  "photos/garden/2.jpg": "45% 50%", "photos/garden/4.jpg": "52% 50%", "photos/garden/6.jpg": "60% 50%",
  "photos/newborn/2.jpg": "20% 50%", "photos/newborn/3.jpg": "25% 50%", "photos/newborn/4.jpg": "52% 50%", "photos/newborn/5.jpg": "68% 50%",
  "photos/summer/1.jpg": "70% 50%", "photos/summer/2.jpg": "55% 50%", "photos/summer/3.jpg": "50% 50%",
  "photos/summer/4.jpg": "50% 50%", "photos/summer/5.jpg": "60% 50%", "photos/summer/7.jpg": "50% 50%",
};
// Альбомы: открываются отдельной страницей, фото идут сверху вниз
const albumsEl = document.getElementById("albums");
const av = document.getElementById("albumView");
const avPhotos = av.querySelector(".av-photos");
function openAlbum(a, push = true) {
  av.querySelector(".av-title h2").textContent = a.title;
  av.querySelector(".av-title span").textContent = `${a.photos.length} фото`;
  avPhotos.innerHTML = a.photos.map((p, i) => `<img src="${p}" alt="${a.title} — фото ${i + 1}" style="object-position:${CROP[p.split("?")[0]] || "50% 50%"}" ${i > 1 ? 'loading="lazy"' : ""}>`).join("");
  av.classList.add("open"); av.setAttribute("aria-hidden", "false"); av.scrollTop = 0;
  document.body.style.overflow = "hidden";
  if (push) history.pushState({ album: a.title }, "");
}
function closeAlbum(fromHistory = false) {
  if (!av.classList.contains("open")) return;
  av.classList.remove("open"); av.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (!fromHistory && history.state && history.state.album) history.back();
}
ALBUMS.forEach(a => {
  const el = document.createElement("div");
  el.className = "album";
  el.innerHTML = `<img src="${a.photos[0]}" alt="${a.title}" loading="lazy">
    <div class="album-info"><h3>${a.title}</h3><span>${a.photos.length} фото</span></div>`;
  el.onclick = () => openAlbum(a);
  albumsEl.appendChild(el);
});
av.querySelectorAll(".av-back, .av-close, .av-back2").forEach(b => b.onclick = () => closeAlbum());
window.addEventListener("popstate", () => closeAlbum(true)); // кнопка «назад» в браузере / свайп на телефоне
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAlbum(); });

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
