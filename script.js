// Cafe Hub - interactions
document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a nav link is clicked
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('open')) return;
      if (toggle.contains(e.target) || nav.contains(e.target)) return;
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  // Menu category filtering
  const tabs = document.querySelectorAll('.tab[data-tab]');
  const cards = document.querySelectorAll('.menu-card[data-category]');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.tab;

      tabs.forEach(t => t.classList.toggle('active', t === tab));

      cards.forEach(card => {
        const match = category === 'all' || card.dataset.category === category;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Contact form (demo feedback)
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (formNote) {
        formNote.textContent = 'Thank you! Your message has been received. We will get back to you soon.';
      }
      contactForm.reset();
      setTimeout(() => { if (formNote) formNote.textContent = ''; }, 5000);
    });
  }

  // Newsletter (demo feedback)
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const original = input ? input.placeholder : '';
      if (input) {
        input.value = '';
        input.placeholder = 'Subscribed! Thank you.';
        setTimeout(() => { input.placeholder = original; }, 3000);
      }
    });
  }

  // Header shadow on scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 10 ? '0 6px 20px rgba(44,37,32,0.06)' : 'none';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});
