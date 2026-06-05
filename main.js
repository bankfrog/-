/* ===== GNB: hero-mode / solid ===== */
const gnb = document.querySelector('.gnb');
const hero = document.querySelector('.block-hero');

function updateGnb() {
  const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
  if (heroBottom > 64) {
    gnb.classList.add('hero-mode');
    gnb.classList.remove('solid');
  } else {
    gnb.classList.remove('hero-mode');
    gnb.classList.add('solid');
  }
}

window.addEventListener('scroll', updateGnb, { passive: true });
updateGnb();

/* ===== Mobile nav toggle ===== */
const gnbToggle = document.getElementById('gnbToggle');
const gnbMobile = document.getElementById('gnbMobile');

gnbToggle?.addEventListener('click', () => {
  const isOpen = gnbMobile.classList.toggle('open');
  gnbToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

gnbMobile?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => gnbMobile.classList.remove('open'));
});

/* ===== Scroll reveal ===== */
const revealEls = [
  { selector: '.eyebrow',        delay: 0 },
  { selector: '.hero-h1',        delay: 0.08 },
  { selector: '.hero-sub',       delay: 0.16 },
  { selector: '.cta-btn',        delay: 0.24 },
  { selector: '.stat',           delay: 0,    stagger: 0.08 },
  { selector: '.label-tag',      delay: 0 },
  { selector: 'h2',              delay: 0.06 },
  { selector: '.body-txt',       delay: 0.12 },
  { selector: '.tag-list',       delay: 0.18 },
  { selector: '.info-dl',        delay: 0.12 },
  { selector: '.split-visual',   delay: 0.1 },
  { selector: '.strength-item',  delay: 0,    stagger: 0.1 },
  { selector: '.contact-item',   delay: 0,    stagger: 0.08 },
  { selector: '.cta-outline',    delay: 0.1 },
];

function applyReveal() {
  revealEls.forEach(({ selector, delay, stagger }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      if (stagger !== undefined) {
        el.style.transitionDelay = `${delay + i * stagger}s`;
      } else if (delay) {
        el.style.transitionDelay = `${delay}s`;
      }
    });
  });
}

function onScroll() {
  document.querySelectorAll('.reveal:not(.in)').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      el.classList.add('in');
    }
  });
}

applyReveal();
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
