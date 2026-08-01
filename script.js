/**
 * Academic Portfolio Interactivity Script
 * Hafijul Hoque Chowdhury
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      mainNav.classList.toggle('is-open');
    });

    const navLinks = mainNav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Publication Abstract Toggle
  const abstractToggles = document.querySelectorAll('.btn-toggle-abstract');

  abstractToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const targetId = toggle.getAttribute('data-target');
      const abstractBox = document.getElementById(targetId);

      if (abstractBox) {
        const isHidden = abstractBox.hidden;
        abstractBox.hidden = !isHidden;
        toggle.setAttribute('aria-expanded', isHidden);
        toggle.textContent = isHidden ? '[Hide Abstract]' : '[Abstract]';
      }
    });
  });

  // 3. Active Nav Highlighting via IntersectionObserver (Only for section links on current page)
  const sections = document.querySelectorAll('section[id]');
  const pageNavLinks = document.querySelectorAll('.nav-link[href^="#"]');

  if (sections.length > 0 && pageNavLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          pageNavLinks.forEach(link => {
            if (link.getAttribute('href') === `#${currentId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }
});
