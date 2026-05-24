// ─── AOS INIT ───────────────────────────────────────────────
AOS.init({
  duration: 900,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
  delay: 0,
});

// ─── NAVBAR SCROLL ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// ─── MOBILE DRAWER ──────────────────────────────────────────
const menuOpen = document.getElementById('menuOpen');
const drawerCloseBtn = document.getElementById('drawerClose');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');

function openDrawer() {
  if (!mobileDrawer) return;
  mobileDrawer.classList.add('is-open');
  if (drawerBackdrop) drawerBackdrop.classList.add('is-visible');
  if (menuOpen) menuOpen.classList.add('is-active');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  if (!mobileDrawer) return;
  mobileDrawer.classList.remove('is-open');
  if (drawerBackdrop) drawerBackdrop.classList.remove('is-visible');
  if (menuOpen) menuOpen.classList.remove('is-active');
  document.body.style.overflow = '';
}

if (menuOpen) menuOpen.addEventListener('click', openDrawer);
if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

// Close drawer on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeDrawer();
});

// ─── TABS ───────────────────────────────────────────────────
function switchTab(idx) {
  document.querySelectorAll('.tab-panel').forEach((p, i) => {
    p.classList.toggle('active', i === idx);
  });
  document.querySelectorAll('.tab-btn').forEach((b, i) => {
    b.classList.toggle('active', i === idx);
  });
}

// ─── FAQ ────────────────────────────────────────────────────
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ─── SWIPER ─────────────────────────────────────────────────
new Swiper('.mySwiper', {
  slidesPerView: 'auto',
  spaceBetween: 20,
  loop: true,
  autoplay: { delay: 4000, disableOnInteraction: false },
  pagination: { el: '.swiper-pagination', clickable: true },
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

// ─── COUNTER ANIMATION ──────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.counter-val').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString() + '+';
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

const trustBar = document.querySelector('.trust-bar');
if (trustBar) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounters(); obs.disconnect(); }
    });
  }, { threshold: 0.5 });
  obs.observe(trustBar);
}

// ─── IMAGE SCALE-IN ON SCROLL ───────────────────────────────
// Images start slightly scaled up (handled via CSS) and
// transition to normal scale as they enter the viewport.
const splitImages = document.querySelectorAll('.split-image img');
const imgObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      const isLeft = img.closest('.split-image--left') !== null;
      // Animate from scaled + offset to final transform
      img.style.transition = 'transform 1.2s cubic-bezier(0.16,1,0.3,1), opacity 0.8s ease';
      img.style.opacity = '1';
      img.style.transform = isLeft ? 'translateX(-10%) scale(1)' : 'translateX(10%) scale(1)';
      imgObserver.unobserve(img);
    }
  });
}, { threshold: 0.15 });

splitImages.forEach(img => {
  const isLeft = img.closest('.split-image--left') !== null;
  // Start from scaled up + offset
  img.style.opacity = '0';
  img.style.transform = isLeft
    ? 'translateX(-10%) scale(1.1)'
    : 'translateX(10%) scale(1.1)';
  imgObserver.observe(img);
});

// ─── SMOOTH ANCHOR SCROLL ───────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    // Close mobile drawer if open
    closeDrawer();
    const target = document.querySelector(href);
    if (target) {
      const navEl = document.getElementById('navbar');
      const navH = navEl ? navEl.offsetHeight : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── INGREDIENT CARD HOVER LIFT ─────────────────────────────
// Already handled in CSS via transform: translateY(-8px)
// Additional JS: stagger on page load for ingredient cards
document.querySelectorAll('.ingredient-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.05}s`;
});

// ─── SECTION HEADING PARALLAX SETUP ─────────────────────────
function registerSectionHeadingParallax() {
  const headingGroups = document.querySelectorAll('.section-header, .testimonials-header');

  headingGroups.forEach((group) => {
    // Prevent the wrapper from moving along with the individual text layers.
    group.removeAttribute('data-parallax');
    group.removeAttribute('data-parallax-y');

    const isTestimonialsHeader = group.classList.contains('testimonials-header');
    const parallaxLayers = isTestimonialsHeader
      ? [
        { selector: '.section-label', y: -28 },
        { selector: '.section-title', y: -38 },
        { selector: '.section-subtitle', y: -32 },
      ]
      : [
        { selector: '.section-label', y: -70 },
        { selector: '.section-title', y: -85 },
        { selector: '.section-subtitle', y: -75 },
      ];

    parallaxLayers.forEach(({ selector, y }) => {
      const element = group.querySelector(selector);
      if (!element) return;

      element.dataset.parallax = 'true';
      element.dataset.parallaxY = y;
    });
  });
}

// ─── HOW IT WORKS PHASE TYPEWRITER ─────────────────────────
function initHowStepPhaseAnimation() {
  const phases = document.querySelectorAll('.how-step-phase');
  if (!phases.length) return;

  phases.forEach((phase) => {
    if (phase.dataset.fullText) return;
    phase.dataset.fullText = phase.textContent.trim();
    phase.textContent = '';
  });

  const phaseObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const phase = entry.target.querySelector('.how-step-phase');
      if (!phase || phase.dataset.typed === 'true') return;

      const fullText = phase.dataset.fullText || '';
      let index = 0;

      phase.classList.add('is-typing');

      const typeNextChar = () => {
        phase.textContent = fullText.slice(0, index + 1);
        index += 1;

        if (index < fullText.length) {
          window.setTimeout(typeNextChar, 85);
          return;
        }

        phase.dataset.typed = 'true';
        phase.classList.remove('is-typing');
        phase.classList.add('is-complete');
      };

      window.setTimeout(typeNextChar, 120);

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.45 });

  document.querySelectorAll('.how-step-copy').forEach((step) => {
    phaseObserver.observe(step);
  });
}

// ─── GSAP SMOOTH PARALLAX ──────────────────────────────────
function initParallax() {
  // Respect prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    let mm = gsap.matchMedia();

    // Desktop & Tablet Setup
    mm.add("(min-width: 768px)", () => {
      // Generic Parallax Elements
      document.querySelectorAll('[data-parallax="true"]').forEach((elem) => {
        const yVal = parseFloat(elem.dataset.parallaxY) || -80;
        const prominentY = yVal * 2; // Increased for more prominence
        gsap.fromTo(elem,
          { y: prominentY * -1 },
          {
            y: prominentY,
            ease: "none",
            scrollTrigger: {
              trigger: elem,
              start: "top bottom", // Trigger earlier
              end: "bottom top",
              scrub: 3 // Higher value = smoother, less jerk
            }
          }
        );
      });

      // Background Image Parallax (For Section containers)
      document.querySelectorAll('[data-parallax-bg="true"]').forEach((elem) => {
        const fromY = elem.dataset.parallaxBgFrom || "0%";
        const toY = elem.dataset.parallaxBgTo || "100%";
        gsap.fromTo(elem,
          { backgroundPositionY: fromY },
          {
            backgroundPositionY: toY,
            ease: "none",
            scrollTrigger: {
              trigger: elem,
              start: "top bottom",
              end: "bottom top",
              scrub: 3
            }
          }
        );
      });

      // Product Display: Left & Right Cards
      const panels = document.querySelectorAll('.card-panel-left, .card-panel-right');
      if (panels.length > 0) {
        gsap.fromTo(panels,
          { y: 150 }, // Increased from 80
          {
            y: -150, // Increased from -80
            ease: "none",
            scrollTrigger: {
              trigger: ".product-display-wrap",
              start: "top bottom",
              end: "bottom top",
              scrub: 3
            }
          }
        );
      }

      // Product Display: Bottle
      const bottle = document.querySelector('.center-bottle');
      if (bottle) {
        gsap.fromTo(bottle,
          { y: 300 },
          {
            y: -350,
            ease: "none",
            scrollTrigger: {
              trigger: ".product-display-wrap",
              start: "top bottom",
              end: "bottom top",
              scrub: 3
            }
          }
        );
      }

      const featureBottle = document.querySelector('.feature_product_holder');
      if (featureBottle) {
        gsap.fromTo(featureBottle,
          { y: 350 },
          {
            y: -140,
            ease: "none",
            scrollTrigger: {
              trigger: "#features",
              start: "top bottom",
              end: "bottom top",
              scrub: 3
            }
          }
        );
      }
    });

    // Mobile Setup (Smoother Parallax)
    mm.add("(max-width: 767px)", () => {
      document.querySelectorAll('[data-parallax="true"]').forEach((elem) => {
        const yVal = parseFloat(elem.dataset.parallaxY) || -30;
        gsap.fromTo(elem,
          { y: yVal * -1 },
          {
            y: yVal, // More prominent than previous yVal / 2
            ease: "none",
            scrollTrigger: {
              trigger: elem,
              start: "top bottom",
              end: "bottom top",
              scrub: 2.5
            }
          }
        );
      });

      // Cards stack on mobile, so we avoid parallaxing them to prevent overlap.
      const bottle = document.querySelector('.center-bottle');
      if (bottle) {
        gsap.fromTo(bottle,
          { y: 80 },
          {
            y: -80,
            ease: "none",
            scrollTrigger: {
              trigger: ".product-display-wrap",
              start: "top bottom",
              end: "bottom top",
              scrub: 2.5
            }
          }
        );
      }

      const featureBottle = document.querySelector('.feature_product_holder');
      if (featureBottle) {
        gsap.fromTo(featureBottle,
          { y: 50 },
          {
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: "#features",
              start: "top bottom",
              end: "bottom top",
              scrub: 2.5
            }
          }
        );
      }
    });
  }
}
// ─── TESTIMONIALS SWIPER (CODEPEN STYLE) ─────────────────────
document.addEventListener('DOMContentLoaded', function () {
  registerSectionHeadingParallax();
  initHowStepPhaseAnimation();

  // Initialize Parallax globally for the page
  if (typeof initParallax === 'function') {
    initParallax();
  }
});






// ─── TESTIMONIALS HORIZONTAL GSAP SCROLL ────────────────────
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  let mm = gsap.matchMedia();

  // Desktop Animation
  mm.add("(min-width: 768px)", () => {
    const pinSection = document.querySelector('.testimonials-pin-section');
    const track = document.querySelector('.testimonials-scroll-track');
    const cards = gsap.utils.toArray('.testimonial-card');

    if (pinSection && track) {
      // 1. Pin the section and scroll the track to the left
      let scrollTween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 100), 
        ease: "none",
        scrollTrigger: {
          trigger: pinSection,
          pin: true,
          scrub: 1,
          start: "center center",
          end: () => "+=" + track.scrollWidth,
          invalidateOnRefresh: true
        }
      });

      // 2. Parallax: Give cards different -y values as they scroll left
      cards.forEach((card, index) => {
        // Odds move up further than evens, creating a dynamic visual wave
        const yMove = index % 2 === 0 ? -120 : -180; 
        
        gsap.to(card, {
          y: yMove,
          ease: "none",
          scrollTrigger: {
            trigger: pinSection,
            scrub: 1,
            start: "center center",
            end: () => "+=" + track.scrollWidth,
          }
        });
      });
    }
  });
}







// ─── NAV SCROLLSPY ──────────────────────────────────────────
function initNavScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll(
    '.desktop-nav .nav-link[href^="#"], .drawer-nav .drawer-link[href^="#"]'
  ));

  const targets = navLinks
    .map(link => {
      const id = link.getAttribute('href');
      return {
        id,
        section: document.querySelector(id),
      };
    })
    .filter((target, index, list) =>
      target.section && list.findIndex(item => item.id === target.id) === index
    );

  if (!targets.length) return;

  let ticking = false;

  const setActiveLink = (activeId) => {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === activeId);
    });
  };

  const updateActiveSection = () => {
    const navH = navbar ? navbar.offsetHeight : 0;
    const markerY = navH + Math.min(window.innerHeight * 0.28, 180);
    let activeId = '';

    targets.forEach(({ id, section }) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= markerY && rect.bottom > markerY) {
        activeId = id;
      }
    });

    if (!activeId) {
      const firstRect = targets[0].section.getBoundingClientRect();
      if (firstRect.top > markerY) {
        setActiveLink('');
        ticking = false;
        return;
      }

      const closest = targets.reduce((best, target) => {
        const distance = Math.abs(target.section.getBoundingClientRect().top - markerY);
        return !best || distance < best.distance ? { id: target.id, distance } : best;
      }, null);
      activeId = closest ? closest.id : '';
    }

    setActiveLink(activeId);
    ticking = false;
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateActiveSection);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('load', requestUpdate);
  requestUpdate();
}

initNavScrollSpy();
