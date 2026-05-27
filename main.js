/* Princesse — interactions principales */

(function () {
  'use strict';

  /* ---------- Header scrolled state ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu toggle ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.classList.remove('open');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
    };
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* ---------- Reveal on scroll ----------
     Strategy: content is visible by default in CSS. JS adds .reveal-hidden
     synchronously (before first paint) and removes it / adds .in-view as
     elements scroll into view. If JS fails, content stays visible. */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach((el) => el.classList.add('reveal-hidden'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.remove('reveal-hidden');
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
    // Safety net — flush any remaining hidden after 3s (broken IO, fonts blocking, etc.)
    setTimeout(() => {
      document.querySelectorAll('.reveal-hidden').forEach((el) => {
        el.classList.remove('reveal-hidden');
        el.classList.add('in-view');
      });
    }, 3000);
  }

  /* ---------- FAQ : seul un item ouvert à la fois ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------- Waitlist form ---------- */
  const form = document.getElementById('waitlist-form');
  const success = document.getElementById('waitlist-success');
  if (form && success) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value.trim();
      if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        const input = form.querySelector('input[type="email"]');
        input.style.borderColor = '#ff6b9d';
        input.focus();
        setTimeout(() => { input.style.borderColor = ''; }, 1800);
        return;
      }
      success.hidden = false;
      form.querySelector('.waitlist-input-row').style.opacity = '0.5';
      form.querySelector('.waitlist-input-row').style.pointerEvents = 'none';
    });
  }
})();
