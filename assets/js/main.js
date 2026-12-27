// Nav scroll state
const nav = document.querySelector('.nav');
const isHome = document.body.dataset.page === 'home';

// Page-hero pages get transparent nav at top, solid on scroll (just like home)
const hasPageHero = !!document.querySelector('.page-hero, .hero, .svc-hero');
function updateNav() {
  if (!nav) return;
  if (hasPageHero) {
    nav.classList.toggle('solid', window.scrollY > 60);
  } else {
    nav.classList.add('solid');
  }
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// Mobile menu
const toggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });
  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Scroll reveal with IntersectionObserver
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-up').forEach(el => io.observe(el));

// Copyright year
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();

// Contact form → WhatsApp. The visitor still presses send inside WhatsApp.
const WHATSAPP_NUMBER = '201000897762';
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const value = (name) => (d.get(name) || '').toString().trim();
    const lines = [
      'Coaching enquiry',
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      value('phone') && `Phone: ${value('phone')}`,
      value('goal') && `Programme: ${value('goal')}`,
      value('message') && `\n${value('message')}`,
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    const status = document.getElementById('form-status');
    const dict = I18N[document.documentElement.lang] || I18N.en;
    if (status) status.textContent = dict['contact.fStatus'];
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = url;
  });
}
