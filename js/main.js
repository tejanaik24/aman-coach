let header, hamburger, navMenu, navLinks;

function initApp() {
  header = document.querySelector('.header');
  hamburger = document.querySelector('.hamburger');
  navMenu = document.querySelector('.nav-menu');
  navLinks = document.querySelectorAll('.nav-link');

  if (!header) return;

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('is-active');
    navMenu.classList.toggle('is-open');
    document.body.classList.toggle('no-scroll');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('is-active');
      navMenu.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    });
  });

  setActiveNav();
  initScrollEffects();
  initAOS();
}

function setActiveNav() {
  const page = document.body.dataset.page;
  if (!page) return;
  navLinks.forEach(link => {
    if (link.dataset.page === page) {
      link.classList.add('active');
    }
  });
}

function initScrollEffects() {
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (currentScroll > lastScroll && currentScroll > 200) {
      header.classList.add('hide');
    } else {
      header.classList.remove('hide');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

function initAOS() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

document.addEventListener('partials-loaded', initApp);

if (document.querySelector('.header')) {
  initApp();
}
