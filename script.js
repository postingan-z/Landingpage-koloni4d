// ==========================================================
// PLATFORM — LANDING PAGE SCRIPT
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('is-open');
      navToggle.classList.toggle('is-active');
    });
  }

  /* ---------- FAQ accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-item__q');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((el) => el.classList.remove('is-open'));
      if (!isOpen) item.classList.add('is-open');
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));

  /* ---------- Header shadow on scroll ---------- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 8px 30px rgba(0,0,0,0.35)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  /* ---------- CTA button placeholders ---------- */
  const registerButtons = document.querySelectorAll('#registerBtnHero, #registerBtnCta');
  const loginButtons = document.querySelectorAll('#loginBtnHeader, #loginBtnHero, #loginBtnCta');
  const promoBtn = document.getElementById('promoBtn');

  registerButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      // Ganti dengan redirect ke halaman pendaftaran
      console.log('Navigasi ke halaman Daftar');
    })
  );

  loginButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      // Ganti dengan redirect ke halaman login
      console.log('Navigasi ke halaman Login');
    })
  );

  if (promoBtn) {
    promoBtn.addEventListener('click', () => {
      // Ganti dengan redirect ke halaman promo
      console.log('Navigasi ke halaman Promo');
    });
  }

});
