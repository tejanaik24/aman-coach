gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add('(min-width: 769px)', () => {

  gsap.from('.nav-link', {
    y: -20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.08,
    ease: 'power3.out',
    delay: 0.2,
  });

  gsap.from('.btn-nav', {
    y: -20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: 'power3.out',
    delay: 0.6,
  });

  gsap.from('.hero-title .char', {
    y: 120,
    opacity: 0,
    stagger: 0.04,
    duration: 0.8,
    ease: 'power4.out',
    delay: 0.3,
  });

  gsap.from('.hero-subtitle', {
    y: 40,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    delay: 0.8,
  });

  gsap.from('.hero-cta', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 1.2,
  });

  gsap.from('.page-hero h1', {
    y: 60,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.3,
  });

  gsap.from('.page-hero .section-tag', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.out',
    delay: 0.1,
  });

  document.querySelectorAll('.reveal-section').forEach((section) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.from(section.querySelectorAll('.reveal-item'), {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out',
    });
  });

  document.querySelectorAll('.counter').forEach((counter) => {
    const target = parseInt(counter.dataset.target);
    if (!target) return;

    gsap.from(counter, {
      innerText: 0,
      duration: 2,
      ease: 'power2.out',
      snap: { innerText: 1 },
      scrollTrigger: {
        trigger: counter,
        start: 'top 90%',
      },
      onUpdate: function () {
        counter.innerText = Math.round(this.targets()[0].innerText);
      },
    });
  });

  document.querySelectorAll('.gold-line').forEach((line) => {
    gsap.from(line, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: line,
        start: 'top 95%',
      },
    });
  });

  gsap.from('.footer-brand', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 90%',
    },
  });

  gsap.from('.footer-links', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.15,
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 90%',
    },
  });

  gsap.from('.footer-contact', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.3,
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 90%',
    },
  });

  gsap.from('.footer-bottom', {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.out',
    delay: 0.4,
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 85%',
    },
  });
});

mm.add('(max-width: 768px)', () => {
  gsap.from('.hero-title', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
  });

  gsap.from('.hero-subtitle', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.3,
  });

  gsap.from('.hero-cta', {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out',
    delay: 0.5,
  });
});

function initNavAnimations() {
  mm.add('(min-width: 769px)', () => {
    gsap.from('.nav-link', {
      y: -20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.2,
    });

    gsap.from('.btn-nav', {
      y: -20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.6,
    });
  });
}

document.addEventListener('partials-loaded', () => {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.refresh();
});
