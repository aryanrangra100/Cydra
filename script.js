// Cydra Landing Page Interactions

document.addEventListener('DOMContentLoaded', () => {
  // 1. Desktop UI vs Big Picture Mode toggle
  const appWindow = document.getElementById('appWindow');
  const modeTabs = document.querySelectorAll('.mode-tab');

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      modeTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      if (tab.dataset.mode === 'bigpicture') {
        appWindow.classList.add('big-picture');
      } else {
        appWindow.classList.remove('big-picture');
      }
    });
  });

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-panel').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // 3. Copy button
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        // Fallback ignored if clipboard unavailable
      }
    });
  });

  // 4. Scroll-spy for header nav
  const navLinks = document.querySelectorAll('.site-nav a');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const updateActiveNav = () => {
    const scrollY = window.scrollY + 120;
    let currentId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollY) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
});
