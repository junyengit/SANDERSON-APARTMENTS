// Nav
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');
hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
document.querySelectorAll('.mobile-link').forEach(l =>
  l.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

// Collect all photos from thumbnails
const thumbs   = Array.from(document.querySelectorAll('.thumb'));
const srcs     = thumbs.map(t => t.src);
const total    = srcs.length;
const heroImg  = document.getElementById('heroMain');
const counter  = document.getElementById('heroCounter');
let current = 0;

function goTo(idx) {
  current = (idx + total) % total;
  heroImg.src = srcs[current];
  counter.textContent = `${current + 1} / ${total}`;
  thumbs.forEach((t, i) => t.classList.toggle('active', i === current));
  thumbs[current].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

document.getElementById('heroPrev').addEventListener('click', () => goTo(current - 1));
document.getElementById('heroNext').addEventListener('click', () => goTo(current + 1));
thumbs.forEach((t, i) => t.addEventListener('click', () => goTo(i)));

// Swipe on hero
let tx = 0;
heroImg.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
heroImg.addEventListener('touchend', e => {
  const diff = tx - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
});

// Keyboard
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft')  goTo(current - 1);
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'Enter' || e.key === ' ') openLightbox(current);
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbCnt    = document.getElementById('lbCounter');

function openLightbox(idx) {
  current = idx;
  lbImg.src = srcs[current];
  lbCnt.textContent = `${current + 1} / ${total}`;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function lbGoTo(idx) {
  current = (idx + total) % total;
  lbImg.src = srcs[current];
  lbCnt.textContent = `${current + 1} / ${total}`;
  goTo(current);
}

heroImg.addEventListener('click', () => openLightbox(current));
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => lbGoTo(current - 1));
document.getElementById('lbNext').addEventListener('click', () => lbGoTo(current + 1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
