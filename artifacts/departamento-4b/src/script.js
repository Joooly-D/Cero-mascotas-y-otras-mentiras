/* ═══════════════════════════════════════════════
   DEPARTAMENTO 4B — script.js
   ═══════════════════════════════════════════════ */

/* ─── Smooth scroll helper ─── */
window.scrollTo = function (sectionId) {
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

/* ─── Scroll Reveal ─── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings slightly
          const siblings = Array.from(
            entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')
          );
          const delay = siblings.indexOf(entry.target) * 120;

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ─── Carousel ─── */
const CARDS_VISIBLE = 3;
let carouselOffset = 0;
let totalCards = 0;

function initCarousel() {
  const track = document.getElementById('carouselTrack');
  if (!track) return;

  totalCards = track.children.length;
  const maxOffset = Math.max(0, totalCards - CARDS_VISIBLE);

  // Build dots
  const dotsContainer = document.getElementById('carouselDots');
  dotsContainer.innerHTML = '';
  for (let i = 0; i <= maxOffset; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Ir a diapositiva ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  updateCarousel();
}

function updateCarousel() {
  const track = document.getElementById('carouselTrack');
  const cards = track.children;
  const maxOffset = Math.max(0, totalCards - CARDS_VISIBLE);

  if (!cards.length) return;

  // Card width + gap
  const cardWidth = cards[0].getBoundingClientRect().width;
  const gap = 20;
  const shift = carouselOffset * (cardWidth + gap);

  track.style.transform = `translateX(-${shift}px)`;

  // Update dots
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === carouselOffset);
  });

  // Update buttons
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (prevBtn) prevBtn.disabled = carouselOffset === 0;
  if (nextBtn) nextBtn.disabled = carouselOffset >= maxOffset;
}

window.carouselPrev = function () {
  carouselOffset = Math.max(0, carouselOffset - 1);
  updateCarousel();
};

window.carouselNext = function () {
  const maxOffset = Math.max(0, totalCards - CARDS_VISIBLE);
  carouselOffset = Math.min(maxOffset, carouselOffset + 1);
  updateCarousel();
};

function goToSlide(index) {
  const maxOffset = Math.max(0, totalCards - CARDS_VISIBLE);
  carouselOffset = Math.min(index, maxOffset);
  updateCarousel();
}

/* ─── Responsive carousel: recalculate on resize ─── */
function handleResize() {
  const isMobile = window.innerWidth <= 768;
  const track = document.getElementById('carouselTrack');
  if (!track) return;

  // On mobile show 1 card, desktop 3
  const visibleCount = isMobile ? 1 : 3;
  const maxOffset = Math.max(0, totalCards - visibleCount);

  // Reset if out of bounds
  if (carouselOffset > maxOffset) {
    carouselOffset = maxOffset;
  }

  updateCarousel();
}

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initCarousel();

  window.addEventListener('resize', handleResize);
});
