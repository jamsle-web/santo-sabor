
/* ==========================================================
   SANTO SABOR RESTAURANT
   Main Application Script
   Vanilla JavaScript · Smooth UX · Motion Effects
   ========================================================== */

(() => {
  'use strict';

  /* ==========================================================
     CONFIGURATION
     ========================================================== */

  const CONFIG = {
    whatsappNumber: '18090000000', // Sustituir por el número real
    testimonialInterval: 5500,
    scrollThreshold: 50,
    motionThreshold: 0.18
  };

  /* ==========================================================
     UTILITIES
     ========================================================== */

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const safeQuery = (selector, parent = document) => {
    try {
      return parent.querySelector(selector);
    } catch {
      return null;
    }
  };

  const safeQueryAll = (selector, parent = document) => {
    try {
      return Array.from(parent.querySelectorAll(selector));
    } catch {
      return [];
    }
  };

  /* ==========================================================
     1. SMOOTH SCROLL
     ========================================================== */

  function registerSmoothScroll() {
    const anchors = safeQueryAll('a[href^="#"]');

    anchors.forEach(anchor => {
      if (anchor.dataset.scrollBound === 'true') return;

      anchor.dataset.scrollBound = 'true';

      anchor.addEventListener('click', event => {
        const targetId = anchor.getAttribute('href');

        if (!targetId || targetId === '#') return;

        const target = safeQuery(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
          behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
          block: 'start'
        });

        if (history.pushState) {
          history.pushState(null, '', targetId);
        }
      });
    });
  }

  /* ==========================================================
     2. SCROLL REVEAL ANIMATIONS
     ========================================================== */

  let appMotionObserver = null;

  function setupMotionEffects() {
    const motionElements = safeQueryAll(
      [
        'section',
        '.dish',
        '.feature',
        '.info',
        '.stat',
        '.gallery-card',
        '.section-header',
        '.hero-content'
      ].join(', ')
    );

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      motionElements.forEach(element => {
        element.classList.add('show');
      });

      return;
    }

    if (!appMotionObserver) {
      appMotionObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('show');

            // Deja de observar el elemento una vez revelado.
            appMotionObserver.unobserve(entry.target);
          });
        },
        {
          threshold: CONFIG.motionThreshold,
          rootMargin: '0px 0px -40px 0px'
        }
      );
    }

    motionElements.forEach(element => {
      if (element.dataset.motionBound === 'true') return;

      element.dataset.motionBound = 'true';
      appMotionObserver.observe(element);
    });
  }

  /* ==========================================================
     3. TESTIMONIAL SLIDER
     ========================================================== */

  function initTestimonials() {
    const testimonials = safeQueryAll('.testimonial');

    if (!testimonials.length) return;

    let currentTestimonial = 0;
    let testimonialTimer = null;

    const showTestimonial = index => {
      currentTestimonial =
        (index + testimonials.length) % testimonials.length;

      testimonials.forEach((testimonial, i) => {
        const isActive = i === currentTestimonial;

        testimonial.classList.toggle('active', isActive);
        testimonial.setAttribute('aria-hidden', String(!isActive));
      });
    };

    const stopAutoplay = () => {
      if (!testimonialTimer) return;

      clearInterval(testimonialTimer);
      testimonialTimer = null;
    };

    const startAutoplay = () => {
      stopAutoplay();

      if (testimonials.length < 2 || prefersReducedMotion.matches) return;

      testimonialTimer = window.setInterval(() => {
        currentTestimonial =
          (currentTestimonial + 1) % testimonials.length;

        showTestimonial(currentTestimonial);
      }, CONFIG.testimonialInterval);
    };

    showTestimonial(0);
    startAutoplay();

    const slider = safeQuery('.testimonial-slider');

    if (slider) {
      slider.addEventListener('mouseenter', stopAutoplay);
      slider.addEventListener('mouseleave', startAutoplay);
      slider.addEventListener('focusin', stopAutoplay);
      slider.addEventListener('focusout', event => {
        if (!slider.contains(event.relatedTarget)) {
          startAutoplay();
        }
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    prefersReducedMotion.addEventListener?.('change', event => {
      if (event.matches) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });
  }

  /* ==========================================================
     4. WHATSAPP BUTTONS
     ========================================================== */

  function initWhatsAppButtons() {
    const whatsappButtons = safeQueryAll('.whatsapp');

    whatsappButtons.forEach(button => {
      if (button.dataset.whatsappBound === 'true') return;

      button.dataset.whatsappBound = 'true';

      button.addEventListener('click', event => {
        const number = CONFIG.whatsappNumber;

        // Evita abrir enlaces con números provisionales.
        if (!number || number === '18090000000') {
          const existingHref = button.getAttribute('href');

          if (
            existingHref &&
            existingHref.includes('wa.me/') &&
            !existingHref.includes('18090000000')
          ) {
            return;
          }

          event.preventDefault();

          console.warn(
            'Santo Sabor: configura el número real de WhatsApp.'
          );

          return;
        }

        event.preventDefault();

        const message =
          'Hola, quiero pedir un combo de mariscos en Santo Sabor Restaurant.';

        const whatsappURL =
          `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

        window.open(
          whatsappURL,
          '_blank',
          'noopener,noreferrer'
        );
      });
    });
  }

  /* ==========================================================
     5. FAST NAVIGATION
     ========================================================== */

  function initFastNavigation() {
    const nav = safeQuery('nav.topbar');

    if (!nav) return;

    let ticking = false;

    const updateNav = () => {
      nav.classList.toggle(
        'scrolled',
        window.scrollY > CONFIG.scrollThreshold
      );

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;

        ticking = true;
        window.requestAnimationFrame(updateNav);
      },
      { passive: true }
    );

    updateNav();
  }

  /* ==========================================================
     6. CURRENT YEAR
     ========================================================== */

  function initCurrentYear() {
    const yearElement = safeQuery('#current-year');

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  /* ==========================================================
     7. PAGE LOAD
     ========================================================== */

  function initPageLoad() {
    const revealPage = () => {
      document.body.classList.add('page-loaded');
      document.body.style.opacity = '1';
    };

    if (document.readyState === 'complete') {
      revealPage();
    } else {
      window.addEventListener('load', revealPage, { once: true });
    }
  }

  /* ==========================================================
     8. INITIALIZATION
     ========================================================== */

  function initApp() {
    registerSmoothScroll();
    setupMotionEffects();
    initTestimonials();
    initWhatsAppButtons();
    initFastNavigation();
    initCurrentYear();
    initPageLoad();
  }

  // Ejecutar cuando el DOM esté disponible.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp, {
      once: true
    });
  } else {
    initApp();
  }

})();
