/**
 * DAHBI Abderrahmane — Portfolio Scripts
 * Smooth scrolling, mobile menu, animations, filtering, lightbox, counters, form validation
 */

(function () {
  'use strict';

  /* ---------- DOM References ---------- */
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');
  const backToTop = document.getElementById('back-to-top');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const statNumbers = document.querySelectorAll('.stat-item__number');
  const revealElements = document.querySelectorAll('.reveal');
  const testimonialTrack = document.getElementById('testimonials-track');
  const testimonialPrev = document.getElementById('testimonial-prev');
  const testimonialNext = document.getElementById('testimonial-next');
  const testimonialsDots = document.getElementById('testimonials-dots');

  const sections = document.querySelectorAll('section[id]');

  /* ---------- Mobile Navigation ---------- */
  function toggleMobileMenu() {
    const isOpen = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  /* ---------- Smooth Scrolling ---------- */
  function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (!element) return;

    closeMobileMenu();
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      smoothScrollTo(href);
    });
  });

  /* ---------- Header Scroll Effect ---------- */
  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* ---------- Active Navbar Highlighting ---------- */
  function setActiveNavLink() {
    const scrollPos = window.scrollY + header.offsetHeight + 100;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ---------- Back to Top Button ---------- */
  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ---------- Animated Counters ---------- */
  let countersStarted = false;

  function animateCounter(element, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          statNumbers.forEach(function (stat) {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            animateCounter(stat, target);
          });
          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  /* ---------- Portfolio Filtering ---------- */
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = this.getAttribute('data-filter');

      filterBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');

      portfolioItems.forEach(function (item) {
        const category = item.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'none';
          item.offsetHeight;
          item.style.animation = '';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ---------- Image Lightbox ---------- */
  function openLightbox(src, caption) {
    lightboxImage.src = src;
    lightboxImage.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.removeAttribute('hidden');
    requestAnimationFrame(function () {
      lightbox.classList.add('active');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(function () {
      lightbox.setAttribute('hidden', '');
      lightboxImage.src = '';
    }, 300);
  }

  document.querySelectorAll('.portfolio-item__media--image').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const img = this.querySelector('img');
      const caption = this.getAttribute('data-lightbox') || img.alt;
      openLightbox(img.src, caption);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  /* ---------- Testimonials Slider ---------- */
  let currentSlide = 0;
  let slideCount = 0;
  let autoplayInterval = null;

  function initTestimonialsSlider() {
    if (!testimonialTrack) return;

    const slides = testimonialTrack.querySelectorAll('.testimonial-card');
    slideCount = slides.length;

    if (slideCount === 0) return;

    testimonialsDots.innerHTML = '';
    for (let i = 0; i < slideCount; i++) {
      const dot = document.createElement('button');
      dot.classList.add('testimonials__dot');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', function () {
        goToSlide(i);
        resetAutoplay();
      });
      testimonialsDots.appendChild(dot);
    }

    updateSlider();
    startAutoplay();
  }

  function updateSlider() {
    testimonialTrack.style.transform = 'translateX(-' + currentSlide * 100 + '%)';

    const dots = testimonialsDots.querySelectorAll('.testimonials__dot');
    dots.forEach(function (dot, index) {
      dot.classList.toggle('active', index === currentSlide);
    });
  }

  function goToSlide(index) {
    currentSlide = index;
    if (currentSlide >= slideCount) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slideCount - 1;
    updateSlider();
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  if (testimonialPrev) {
    testimonialPrev.addEventListener('click', function () {
      prevSlide();
      resetAutoplay();
    });
  }

  if (testimonialNext) {
    testimonialNext.addEventListener('click', function () {
      nextSlide();
      resetAutoplay();
    });
  }

  initTestimonialsSlider();

  /* ---------- Contact Form Validation ---------- */
  const validators = {
    name: function (value) {
      if (!value.trim()) return 'Name is required.';
      if (value.trim().length < 2) return 'Name must be at least 2 characters.';
      return '';
    },
    email: function (value) {
      if (!value.trim()) return 'Email is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email.';
      return '';
    },
    subject: function (value) {
      if (!value.trim()) return 'Subject is required.';
      return '';
    },
    message: function (value) {
      if (!value.trim()) return 'Message is required.';
      if (value.trim().length < 10) return 'Message must be at least 10 characters.';
      return '';
    }
  };

  function validateField(field) {
    const name = field.name;
    const errorEl = document.getElementById(name + '-error');
    const error = validators[name] ? validators[name](field.value) : '';

    if (errorEl) errorEl.textContent = error;
    field.classList.toggle('error', !!error);

    return !error;
  }

  if (contactForm) {
    contactForm.querySelectorAll('input, textarea').forEach(function (field) {
      field.addEventListener('blur', function () {
        validateField(field);
      });

      field.addEventListener('input', function () {
        if (field.classList.contains('error')) {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const fields = contactForm.querySelectorAll('input, textarea');
      let isValid = true;

      fields.forEach(function (field) {
        if (!validateField(field)) isValid = false;
      });

      if (isValid) {
        formSuccess.classList.add('show');
        contactForm.reset();
        fields.forEach(function (field) {
          field.classList.remove('error');
        });

        setTimeout(function () {
          formSuccess.classList.remove('show');
        }, 5000);
      }
    });
  }

  /* ---------- Combined Scroll Handler ---------- */
  function onScroll() {
    handleHeaderScroll();
    setActiveNavLink();
    handleBackToTop();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
