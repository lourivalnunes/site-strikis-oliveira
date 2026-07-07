// ==============================
// Strikis & Oliveira - main.js
// ==============================

// Navegação mobile
const navToggle = document.querySelector('[data-nav-toggle]');
const navList = document.querySelector('[data-nav-list]');
const header = document.querySelector('[data-header]');
const navBackdrop = document.querySelector('[data-nav-backdrop]');

function closeNav() {
  if (!navToggle || !navList) return;

  navToggle.classList.remove('is-open');
  navList.classList.remove('is-open');
  document.body.classList.remove('nav-open');
  navToggle.setAttribute('aria-expanded', 'false');

  if (navBackdrop) navBackdrop.classList.remove('is-visible');
}

function openNav() {
  if (!navToggle || !navList) return;

  navToggle.classList.add('is-open');
  navList.classList.add('is-open');
  document.body.classList.add('nav-open');
  navToggle.setAttribute('aria-expanded', 'true');

  if (navBackdrop) navBackdrop.classList.add('is-visible');
}

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const willOpen = !navToggle.classList.contains('is-open');
    if (willOpen) openNav();
    else closeNav();
  });

  navList.addEventListener('click', (event) => {
    if (event.target && event.target.tagName === 'A') closeNav();
  });

  if (navBackdrop) navBackdrop.addEventListener('click', closeNav);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav();
  });
}

// Header menor ao rolar
window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 10);
});

// Scroll suave com compensação do header
const internalLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');

internalLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href) return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();

    const headerOffset = header ? header.offsetHeight : 64;
    const elementPosition = target.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset - 16;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  });
});

// Reveal on scroll
const revealElements = document.querySelectorAll('.reveal');

document.querySelectorAll('.hero .reveal').forEach((el) => el.classList.add('is-visible'));

if ('IntersectionObserver' in window && revealElements.length) {
  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => io.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// Ano automático no rodapé
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Modal de atendimento
const contactModal = document.getElementById('contactModal');
const openContactModalButtons = document.querySelectorAll('[data-open-contact-modal]');
const closeContactModal = document.getElementById('closeContactModal');

if (contactModal && openContactModalButtons.length && closeContactModal) {
  const openModal = () => {
    contactModal.classList.add('active');
    document.body.classList.add('modal-open');
    closeContactModal.focus();
  };

  const closeModal = () => {
    contactModal.classList.remove('active');
    document.body.classList.remove('modal-open');
  };

  openContactModalButtons.forEach((button) => {
    button.addEventListener('click', openModal);
  });

  closeContactModal.addEventListener('click', closeModal);

  contactModal.addEventListener('click', (event) => {
    if (event.target === contactModal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && contactModal.classList.contains('active')) {
      closeModal();
    }
  });
}