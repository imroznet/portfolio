/**
 * ============================================================
 * MAIN.JS — Interactions, Theme, Animations, Scroll
 * ============================================================
 *
 * Handles ALL user interactions and visual behaviors.
 * No rendering logic. No content data.
 *
 * Table of Contents:
 * 1. DOM References
 * 2. Theme Toggle
 * 3. Mobile Menu
 * 4. Navbar Scroll Behavior
 * 5. Active Navigation Highlighting
 * 6. Smooth Scroll
 * 7. Scroll Reveal (IntersectionObserver)
 * 8. Counter Animation
 * 9. Project Filters
 * 10. Certificate Modal
 * 11. Back to Top
 * 12. Contact Form
 * 13. Loading Screen
 * 14. Initialization
 *
 * ============================================================
 */

const App = (() => {
  'use strict';

  /* --------------------------------------------------------
   * 1. DOM REFERENCES
   * ------------------------------------------------------ */

  const DOM = {
    navbar: document.getElementById('navbar'),
    navMenu: document.getElementById('nav-menu'),
    menuToggle: document.getElementById('menu-toggle'),
    themeToggle: document.getElementById('theme-toggle'),
    backToTop: document.getElementById('back-to-top'),
    loader: document.getElementById('loader'),
    certModal: document.getElementById('cert-modal'),
    body: document.body,
    html: document.documentElement,
  };

  /** Cached section elements for scroll spy */
  let sections = [];
  /** Cached nav links for active state */
  let navLinks = [];
  /** Flag to prevent duplicate observer setup */
  let observerInitialized = false;
  /** Counter animation flag */
  let countersAnimated = false;

  /* --------------------------------------------------------
   * 2. THEME TOGGLE
   * ------------------------------------------------------ */

  const THEME_KEY = 'portfolio-theme';

  const getStoredTheme = () => localStorage.getItem(THEME_KEY);

  const setTheme = (theme) => {
    DOM.html.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    updateThemeIcon(theme);
  };

  const updateThemeIcon = (theme) => {
    if (!DOM.themeToggle) return;
    const icon = DOM.themeToggle.querySelector('i');
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    DOM.themeToggle.setAttribute('aria-label',
      theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
  };

  const toggleTheme = () => {
    const current = DOM.html.getAttribute('data-theme') || 'dark';
    setTheme(current === 'dark' ? 'light' : 'dark');
  };

  const initTheme = () => {
    const stored = getStoredTheme();
    const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    setTheme(stored || preferred);

    if (DOM.themeToggle) {
      DOM.themeToggle.addEventListener('click', toggleTheme);
    }
  };

  /* --------------------------------------------------------
   * 3. MOBILE MENU
   * ------------------------------------------------------ */

  const openMenu = () => {
    if (!DOM.navMenu || !DOM.menuToggle) return;
    DOM.navMenu.classList.add('open');
    DOM.menuToggle.setAttribute('aria-expanded', 'true');
    DOM.body.classList.add('menu-open');
  };

  const closeMenu = () => {
    if (!DOM.navMenu || !DOM.menuToggle) return;
    DOM.navMenu.classList.remove('open');
    DOM.menuToggle.setAttribute('aria-expanded', 'false');
    DOM.body.classList.remove('menu-open');
  };

  const toggleMenu = () => {
    const isOpen = DOM.menuToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  };

  const initMobileMenu = () => {
    if (DOM.menuToggle) {
      DOM.menuToggle.addEventListener('click', toggleMenu);
    }

    /* Close menu when clicking a nav link */
    document.addEventListener('click', (e) => {
      const link = e.target.closest('.navbar__link');
      if (link) closeMenu();
    });

    /* Close menu on Escape key */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    /* Close menu when clicking outside */
    document.addEventListener('click', (e) => {
      if (!DOM.navMenu || !DOM.menuToggle) return;
      const isMenuOpen = DOM.navMenu.classList.contains('open');
      if (isMenuOpen && !DOM.navMenu.contains(e.target) && !DOM.menuToggle.contains(e.target)) {
        closeMenu();
      }
    });
  };

  /* --------------------------------------------------------
   * 4. NAVBAR SCROLL BEHAVIOR
   * ------------------------------------------------------ */

  const SCROLL_THRESHOLD = 50;

  const handleNavbarScroll = () => {
    if (!DOM.navbar) return;
    if (window.scrollY > SCROLL_THRESHOLD) {
      DOM.navbar.classList.add('scrolled');
    } else {
      DOM.navbar.classList.remove('scrolled');
    }
  };

  /* --------------------------------------------------------
   * 5. ACTIVE NAVIGATION HIGHLIGHTING
   * ------------------------------------------------------ */

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;

    let currentSection = '';
    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  };

  /* --------------------------------------------------------
   * 6. SMOOTH SCROLL
   * ------------------------------------------------------ */

  const initSmoothScroll = () => {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;

      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  /* --------------------------------------------------------
   * 7. SCROLL REVEAL (IntersectionObserver)
   * ------------------------------------------------------ */

  const initScrollReveal = () => {
    if (observerInitialized) return;
    observerInitialized = true;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
      revealObserver.observe(el);
    });
  };

  /* --------------------------------------------------------
   * 8. COUNTER ANIMATION
   * ------------------------------------------------------ */

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();

    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const currentValue = Math.round(easedProgress * target);

      el.textContent = currentValue + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  };

  const initCounterAnimation = () => {
    if (countersAnimated) return;

    const statsSection = document.getElementById('stats');
    if (!statsSection) return;

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            document.querySelectorAll('.stat-card__value').forEach(animateCounter);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counterObserver.observe(statsSection);
  };

  /* --------------------------------------------------------
   * 9. PROJECT FILTERS
   * ------------------------------------------------------ */

  const initProjectFilters = () => {
    const filtersWrap = document.getElementById('project-filters');
    if (!filtersWrap) return;

    filtersWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      /* Update active state */
      filtersWrap.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      /* Filter cards */
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-card').forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = filter === 'All' || category === filter;

        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        if (shouldShow) {
          card.style.display = '';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  };

  /* --------------------------------------------------------
   * 10. CERTIFICATE MODAL
   * ------------------------------------------------------ */

  const openCertModal = (index) => {
    const cert = PROFILE.certificates.items[index];
    if (!cert || !DOM.certModal) return;

    const modalImg = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalIssuer = document.getElementById('modal-issuer');

    if (modalImg) {
      modalImg.src = cert.image || '';
      modalImg.alt = cert.title;
      modalImg.onerror = function () {
        this.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='700' height='400' viewBox='0 0 700 400'%3E%3Crect fill='%23112240' width='700' height='400'/%3E%3Ctext fill='%23233554' font-family='sans-serif' font-size='36' text-anchor='middle' x='350' y='210'%3ECertificate%3C/text%3E%3C/svg%3E`;
      };
    }
    if (modalTitle) modalTitle.textContent = cert.title;
    if (modalIssuer) modalIssuer.textContent = `${cert.issuer} \u2022 ${cert.date}`;

    DOM.certModal.removeAttribute('hidden');
    requestAnimationFrame(() => {
      DOM.certModal.classList.add('active');
    });
    DOM.body.classList.add('menu-open');

    /* Trap focus */
    const closeBtn = DOM.certModal.querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  };

  const closeCertModal = () => {
    if (!DOM.certModal) return;
    DOM.certModal.classList.remove('active');
    DOM.body.classList.remove('menu-open');
    setTimeout(() => {
      DOM.certModal.setAttribute('hidden', '');
    }, 300);
  };

  const initCertModal = () => {
    /* Open on click */
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.certificate-card');
      if (card) {
        openCertModal(parseInt(card.dataset.index, 10));
      }
    });

    /* Open on Enter key */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const card = e.target.closest('.certificate-card');
        if (card) {
          openCertModal(parseInt(card.dataset.index, 10));
        }
      }
    });

    if (DOM.certModal) {
      /* Close button */
      const closeBtn = DOM.certModal.querySelector('.modal__close');
      if (closeBtn) {
        closeBtn.addEventListener('click', closeCertModal);
      }

      /* Close on overlay click */
      const overlay = DOM.certModal.querySelector('.modal__overlay');
      if (overlay) {
        overlay.addEventListener('click', closeCertModal);
      }

      /* Close on Escape */
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && DOM.certModal.classList.contains('active')) {
          closeCertModal();
        }
      });
    }
  };

  /* --------------------------------------------------------
   * 11. BACK TO TOP
   * ------------------------------------------------------ */

  const BACK_TO_TOP_THRESHOLD = 400;

  const handleBackToTop = () => {
    if (!DOM.backToTop) return;
    if (window.scrollY > BACK_TO_TOP_THRESHOLD) {
      DOM.backToTop.classList.add('visible');
    } else {
      DOM.backToTop.classList.remove('visible');
    }
  };

  const initBackToTop = () => {
    if (!DOM.backToTop) return;
    DOM.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  /* --------------------------------------------------------
   * 12. CONTACT FORM
   * ------------------------------------------------------ */

  /** Validation rules matching server-side constraints */
  const VALIDATION_RULES = {
    name: {
      required: true,
      minLength: 2,
      maxLength: 100,
      message: {
        required: 'Name is required.',
        minLength: 'Name must be at least 2 characters.',
        maxLength: 'Name must not exceed 100 characters.',
      },
    },
    email: {
      required: true,
      maxLength: 254,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: {
        required: 'Email is required.',
        pattern: 'Please enter a valid email address.',
        maxLength: 'Email address is too long.',
      },
    },
    subject: {
      required: true,
      maxLength: 200,
      message: {
        required: 'Subject is required.',
        maxLength: 'Subject must not exceed 200 characters.',
      },
    },
    message: {
      required: true,
      minLength: 10,
      maxLength: 5000,
      message: {
        required: 'Message is required.',
        minLength: 'Message must be at least 10 characters.',
        maxLength: 'Message must not exceed 5000 characters.',
      },
    },
  };

  /**
   * Validate a single field against its rules.
   * @param {string} fieldName
   * @param {string} value
   * @returns {string} Error message or empty string
   */
  const validateField = (fieldName, value) => {
    const rules = VALIDATION_RULES[fieldName];
    if (!rules) return '';

    const trimmed = value.trim();

    if (rules.required && !trimmed) {
      return rules.message.required;
    }
    if (rules.minLength && trimmed.length < rules.minLength) {
      return rules.message.minLength;
    }
    if (rules.maxLength && trimmed.length > rules.maxLength) {
      return rules.message.maxLength;
    }
    if (rules.pattern && !rules.pattern.test(trimmed)) {
      return rules.message.pattern;
    }
    return '';
  };

  /**
   * Show or clear a field-level error.
   * @param {string} fieldName
   * @param {string} errorMsg
   */
  const setFieldError = (fieldName, errorMsg) => {
    const errorEl = document.getElementById(`error-${fieldName}`);
    const inputEl = document.getElementById(`form-${fieldName}`);
    if (errorEl) {
      errorEl.textContent = errorMsg;
      errorEl.className = errorMsg
        ? 'form-group__error form-group__error--visible'
        : 'form-group__error';
    }
    if (inputEl) {
      if (errorMsg) {
        inputEl.classList.add('form-group__input--error');
        inputEl.setAttribute('aria-invalid', 'true');
      } else {
        inputEl.classList.remove('form-group__input--error');
        inputEl.removeAttribute('aria-invalid');
      }
    }
  };

  /**
   * Validate all form fields. Returns true if valid.
   * @param {Object} data - { name, email, subject, message }
   * @returns {boolean}
   */
  const validateAllFields = (data) => {
    let firstErrorField = null;
    let isValid = true;

    Object.keys(VALIDATION_RULES).forEach((fieldName) => {
      const error = validateField(fieldName, data[fieldName] || '');
      setFieldError(fieldName, error);
      if (error && !firstErrorField) {
        firstErrorField = fieldName;
        isValid = false;
      } else if (error) {
        isValid = false;
      }
    });

    /* Scroll to and focus first error field */
    if (firstErrorField) {
      const el = document.getElementById(`form-${firstErrorField}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => el.focus(), 400);
      }
    }

    return isValid;
  };

  /**
   * Show a toast notification.
   * @param {string} message
   * @param {'success'|'error'} type
   */
  const showToast = (message, type = 'success') => {
    /* Remove existing toast */
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');

    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    toast.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span>${message}</span>`;

    document.body.appendChild(toast);

    /* Trigger animation */
    requestAnimationFrame(() => {
      toast.classList.add('toast--visible');
    });

    /* Auto-dismiss */
    setTimeout(() => {
      toast.classList.remove('toast--visible');
      setTimeout(() => toast.remove(), 300);
    }, 5000);
  };

  /**
   * Update submit button state.
   * @param {HTMLButtonElement} btn
   * @param {'idle'|'sending'|'success'|'error'} state
   */
  const setButtonState = (btn, state) => {
    if (!btn) return;
    const textEl = btn.querySelector('.contact-form__submit-text');
    const iconEl = btn.querySelector('i');

    switch (state) {
      case 'sending':
        btn.disabled = true;
        btn.classList.add('contact-form__submit--sending');
        if (textEl) textEl.textContent = 'Sending...';
        if (iconEl) iconEl.className = 'fa-solid fa-spinner fa-spin';
        break;
      case 'success':
        btn.disabled = true;
        btn.classList.remove('contact-form__submit--sending');
        btn.classList.add('contact-form__submit--success');
        if (textEl) textEl.textContent = 'Message Sent \u2713';
        if (iconEl) iconEl.className = 'fa-solid fa-check';
        break;
      case 'error':
        btn.disabled = false;
        btn.classList.remove('contact-form__submit--sending');
        btn.classList.add('contact-form__submit--error');
        if (textEl) textEl.textContent = 'Try Again';
        if (iconEl) iconEl.className = 'fa-solid fa-arrow-rotate-right';
        break;
      default: /* idle */
        btn.disabled = false;
        btn.classList.remove(
          'contact-form__submit--sending',
          'contact-form__submit--success',
          'contact-form__submit--error'
        );
        if (textEl) textEl.textContent = PROFILE.contact.form.submitLabel;
        if (iconEl) iconEl.className = PROFILE.contact.form.submitIcon;
    }
  };

  /** CSRF token cache */
  let csrfToken = '';

  /**
   * Fetch a CSRF token from the server.
   * @returns {Promise<string>}
   */
  const fetchCsrfToken = async () => {
    try {
      const res = await fetch('contact.php', {
        method: 'GET',
        credentials: 'same-origin',
        headers: { 'Accept': 'application/json' },
      });
      if (!res.ok) return '';
      const data = await res.json();
      return data.csrf_token || '';
    } catch {
      return '';
    }
  };

  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn = document.getElementById('contact-submit-btn');
    const statusEl = document.getElementById('form-status');

    /* Pre-fetch CSRF token */
    fetchCsrfToken().then((token) => {
      csrfToken = token;
      const csrfInput = document.getElementById('csrf-token');
      if (csrfInput) csrfInput.value = token;
    });

    /* Real-time field validation on blur */
    Object.keys(VALIDATION_RULES).forEach((fieldName) => {
      const input = document.getElementById(`form-${fieldName}`);
      if (!input) return;
      input.addEventListener('blur', () => {
        const error = validateField(fieldName, input.value);
        setFieldError(fieldName, error);
      });
      /* Clear error on input */
      input.addEventListener('input', () => {
        if (input.classList.contains('form-group__input--error')) {
          setFieldError(fieldName, '');
        }
      });
    });

    /* Form submission */
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      /* Gather form data */
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      /* Client-side validation */
      if (!validateAllFields(data)) return;

      /* Prevent double submission */
      if (submitBtn && submitBtn.disabled) return;

      setButtonState(submitBtn, 'sending');

      /* Clear previous status */
      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }

      try {
        const response = await fetch('contact.php', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify(data),
        });

        const result = await response.json();

        if (result.success) {
          setButtonState(submitBtn, 'success');
          showToast(result.message, 'success');

          /* Clear all field errors */
          Object.keys(VALIDATION_RULES).forEach((f) => setFieldError(f, ''));

          form.reset();

          /* Fetch new CSRF token for next submission */
          fetchCsrfToken().then((token) => {
            csrfToken = token;
            const csrfInput = document.getElementById('csrf-token');
            if (csrfInput) csrfInput.value = token;
          });

          /* Reset button after delay */
          setTimeout(() => setButtonState(submitBtn, 'idle'), 3000);

        } else {
          /* Handle server-side validation errors */
          if (result.errors) {
            Object.entries(result.errors).forEach(([field, msg]) => {
              setFieldError(field, msg);
            });
            /* Scroll to first error */
            const firstErrorKey = Object.keys(result.errors)[0];
            if (firstErrorKey) {
              const el = document.getElementById(`form-${firstErrorKey}`);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                setTimeout(() => el.focus(), 400);
              }
            }
          }

          setButtonState(submitBtn, 'error');
          showToast(result.message || 'Unable to send message.', 'error');

          /* Refresh CSRF token on failure */
          fetchCsrfToken().then((token) => {
            csrfToken = token;
            const csrfInput = document.getElementById('csrf-token');
            if (csrfInput) csrfInput.value = token;
          });
        }

      } catch (networkError) {
        setButtonState(submitBtn, 'error');
        showToast('Network error. Please check your connection and try again.', 'error');

        /* Refresh CSRF token */
        fetchCsrfToken().then((token) => {
          csrfToken = token;
          const csrfInput = document.getElementById('csrf-token');
          if (csrfInput) csrfInput.value = token;
        });
      }
    });
  };

  /* --------------------------------------------------------
   * 13. LOADING SCREEN
   * ------------------------------------------------------ */

  const dismissLoader = () => {
    DOM.body.classList.add('loaded');
  };

  /* --------------------------------------------------------
   * 14. INITIALIZATION
   * ------------------------------------------------------ */

  /** Throttle utility for scroll events */
  const throttle = (fn, delay) => {
    let lastCall = 0;
    return (...args) => {
      const now = performance.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        fn(...args);
      }
    };
  };

  const init = () => {
    /* Render all content first */
    Render.init();

    /* Cache sections and nav links after rendering */
    sections = Array.from(document.querySelectorAll('section[id]'));
    navLinks = Array.from(document.querySelectorAll('.navbar__link'));

    /* Initialize all modules */
    initTheme();
    initMobileMenu();
    initSmoothScroll();
    initBackToTop();
    initProjectFilters();
    initCertModal();
    initContactForm();

    /* Scroll event handler (throttled) */
    const onScroll = throttle(() => {
      handleNavbarScroll();
      handleBackToTop();
      updateActiveNav();
    }, 16);

    window.addEventListener('scroll', onScroll, { passive: true });

    /* Initialize scroll reveal and counters after a tick */
    requestAnimationFrame(() => {
      initScrollReveal();
      initCounterAnimation();
    });

    /* Dismiss loader */
    window.addEventListener('load', () => {
      setTimeout(dismissLoader, 600);
    });

    /* If already loaded */
    if (document.readyState === 'complete') {
      setTimeout(dismissLoader, 600);
    }
  };

  return { init };
})();

/* ============================================================
 * Bootstrap the application
 * ============================================================ */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', App.init);
} else {
  App.init();
}
