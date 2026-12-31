function registerSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (event) {
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', targetId);
    });
  });
}

const appMotionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.18 });

function setupMotionEffects() {
  const motionElements = document.querySelectorAll('section, .dish, .feature, .info, .stat, .gallery-card, .section-header, .hero-content');

  motionElements.forEach(element => {
    if (!element.dataset.motionBound) {
      element.dataset.motionBound = 'true';
      appMotionObserver.observe(element);
    }
  });
}

function initTestimonials() {
  const testimonials = document.querySelectorAll('.testimonial');
  if (!testimonials.length) return;

  let currentTestimonial = 0;
  const showTestimonial = (index) => {
    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    testimonials[index].classList.add('active');
  };

  showTestimonial(0);
  const testimonialTimer = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }, 5500);

  window.addEventListener('beforeunload', () => clearInterval(testimonialTimer));
}

function initWhatsAppButtons() {
  document.querySelectorAll('.whatsapp').forEach(button => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const message = 'Hola, quiero pedir un combo de mariscos en Santo Sabor Restaurant 🦞🔥';
      const number = '18090000000';
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
  });
}

function initFastNavigation() {
  let ticking = false;
  const nav = document.querySelector('nav.topbar');

  const updateNav = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateNav();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  updateNav();
}

function initGreeting() {
  const hora = new Date().getHours();
  let saludo = '';

  if (hora < 12) saludo = 'Buenos días ☀️';
  else if (hora < 19) saludo = 'Buenas tardes 🌤️';
  else saludo = 'Buenas noches 🌙';

  console.log(`${saludo} Bienvenido a Santo Sabor Restaurant`);
}

window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

registerSmoothScroll();
setupMotionEffects();
initTestimonials();
initWhatsAppButtons();
initFastNavigation();
initGreeting();