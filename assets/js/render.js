/**
 * ============================================================
 * RENDER.JS — Component Factory & DOM Rendering
 * ============================================================
 *
 * Responsible ONLY for creating DOM elements and rendering
 * content from PROFILE data. No interactions, no event
 * listeners, no animations.
 *
 * Table of Contents:
 * 1. Utility Helpers
 * 2. Component Factories
 * 3. Section Renderers
 * 4. Initialization
 *
 * ============================================================
 */

const Render = (() => {
  'use strict';

  /* --------------------------------------------------------
   * 1. UTILITY HELPERS
   * ------------------------------------------------------ */

  /**
   * Safely query a single DOM element.
   * @param {string} selector - CSS selector
   * @returns {Element|null}
   */
  const qs = (selector) => document.querySelector(selector);

  /**
   * Create an HTML element with attributes and children.
   * @param {string} tag - HTML tag name
   * @param {Object} attrs - Attributes to set
   * @param  {...(string|Element)} children - Text or child elements
   * @returns {Element}
   */
  const createElement = (tag, attrs = {}, ...children) => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (key === 'className') {
        el.className = value;
      } else if (key === 'dataset') {
        Object.entries(value).forEach(([dk, dv]) => { el.dataset[dk] = dv; });
      } else if (key === 'innerHTML') {
        el.innerHTML = value;
      } else if (key.startsWith('aria')) {
        el.setAttribute(key.replace(/([A-Z])/g, '-$1').toLowerCase(), value);
      } else {
        el.setAttribute(key, value);
      }
    });
    children.forEach((child) => {
      if (typeof child === 'string') {
        el.appendChild(document.createTextNode(child));
      } else if (child instanceof Element) {
        el.appendChild(child);
      }
    });
    return el;
  };

  /** Placeholder SVG for missing images */
  const FALLBACK_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect fill='%23112240' width='400' height='400'/%3E%3Ctext fill='%23233554' font-family='sans-serif' font-size='48' font-weight='bold' text-anchor='middle' x='200' y='210'%3EIA%3C/text%3E%3C/svg%3E`;

  /**
   * Handle image load errors by replacing with fallback.
   * @param {HTMLImageElement} img
   */
  const handleImageError = (img) => {
    img.onerror = null;
    img.src = FALLBACK_SVG;
    img.alt = 'Image placeholder';
  };

  /**
   * Create an image element with fallback handling.
   * @param {string} src
   * @param {string} alt
   * @param {string} [className]
   * @param {string} [loading]
   * @returns {HTMLImageElement}
   */
  const createImage = (src, alt, className = '', loading = 'lazy') => {
    const img = createElement('img', {
      src: src || FALLBACK_SVG,
      alt,
      loading,
      ...(className && { className }),
    });
    img.onerror = () => handleImageError(img);
    return img;
  };

  /* --------------------------------------------------------
   * 2. COMPONENT FACTORIES
   * ------------------------------------------------------ */

  /**
   * Create a navigation link.
   * @param {Object} item - { label, href, icon }
   * @returns {Element}
   */
  const createNavLink = ({ label, href, icon }) => {
    const li = createElement('li', { role: 'none' });
    const a = createElement('a', {
      href,
      className: 'navbar__link',
      role: 'menuitem',
      ariaLabel: label,
    });
    if (icon) {
      a.appendChild(createElement('i', { className: `${icon} navbar__link-icon`, ariaHidden: 'true' }));
    }
    a.appendChild(document.createTextNode(label));
    li.appendChild(a);
    return li;
  };

  /**
   * Create a social link icon.
   * @param {Object} item - { url, icon, ariaLabel, platform }
   * @param {string} [className] - Additional CSS class
   * @returns {Element}
   */
  const createSocialLink = ({ url, icon, ariaLabel }, className = 'hero__social-link') => {
    const a = createElement('a', {
      href: url,
      className,
      target: '_blank',
      rel: 'noopener noreferrer',
      ariaLabel: ariaLabel || 'Social link',
    });
    a.appendChild(createElement('i', { className: icon, ariaHidden: 'true' }));
    return a;
  };

  /**
   * Create a button or link styled as button.
   * @param {Object} config - { label, href, icon, variant }
   * @returns {Element}
   */
  const createButton = ({ label, href, icon, variant = 'primary', download = false }) => {
    const attrs = {
      href,
      className: `btn btn--${variant}`,
      ariaLabel: label,
    };
    if (download) attrs.download = '';
    if (href && href.startsWith('http')) {
      attrs.target = '_blank';
      attrs.rel = 'noopener noreferrer';
    }
    const a = createElement('a', attrs);
    a.appendChild(document.createTextNode(label));
    if (icon) {
      a.appendChild(createElement('i', { className: icon, ariaHidden: 'true' }));
    }
    return a;
  };

  /**
   * Create a statistic card.
   * @param {Object} stat - { value, suffix, label, icon }
   * @returns {Element}
   */
  const createStatCard = ({ value, suffix, label, icon }) => {
    const card = createElement('div', { className: 'stat-card reveal' });
    card.appendChild(createElement('div', { className: 'stat-card__icon' },
      createElement('i', { className: icon, ariaHidden: 'true' })
    ));
    const valueEl = createElement('div', {
      className: 'stat-card__value',
      dataset: { target: String(value), suffix: suffix || '' },
    }, '0');
    card.appendChild(valueEl);
    card.appendChild(createElement('div', { className: 'stat-card__label' }, label));
    return card;
  };

  /**
   * Create a skill category card.
   * @param {Object} category - { title, icon, color, skills }
   * @returns {Element}
   */
  const createSkillCard = ({ title, icon, color, skills }) => {
    const card = createElement('div', { className: 'skill-card reveal' });
    card.style.setProperty('--skill-color', color);

    const header = createElement('div', { className: 'skill-card__header' });
    const iconWrap = createElement('div', { className: 'skill-card__icon' });
    iconWrap.appendChild(createElement('i', { className: icon, ariaHidden: 'true' }));
    header.appendChild(iconWrap);
    header.appendChild(createElement('h3', { className: 'skill-card__title' }, title));
    card.appendChild(header);

    const chips = createElement('div', { className: 'skill-card__chips' });
    skills.forEach((skill) => {
      chips.appendChild(createElement('span', { className: 'skill-chip' }, skill));
    });
    card.appendChild(chips);
    return card;
  };

  /**
   * Create a timeline item.
   * @param {Object} item - { year, title, organization, description, icon, type }
   * @returns {Element}
   */
  const createTimelineItem = ({ year, title, organization, description }) => {
    const item = createElement('div', { className: 'timeline-item reveal' });
    item.appendChild(createElement('div', { className: 'timeline-item__dot' }));
    item.appendChild(createElement('span', { className: 'timeline-item__year' }, year));

    const card = createElement('div', { className: 'timeline-item__card' });
    card.appendChild(createElement('h3', { className: 'timeline-item__title' }, title));
    card.appendChild(createElement('p', { className: 'timeline-item__org' }, organization));
    card.appendChild(createElement('p', { className: 'timeline-item__desc' }, description));
    item.appendChild(card);
    return item;
  };

  /**
   * Create a project card.
   * @param {Object} project
   * @returns {Element}
   */
  const createProjectCard = (project) => {
    const card = createElement('div', {
      className: 'project-card reveal',
      dataset: { category: project.category },
    });

    /* Image */
    const imageWrap = createElement('div', { className: 'project-card__image' });
    const img = createImage(project.image, project.title);
    img.onerror = function () {
      this.style.display = 'none';
      const placeholder = createElement('div', { className: 'project-card__placeholder' });
      placeholder.appendChild(createElement('i', { className: 'fa-solid fa-diagram-project', ariaHidden: 'true' }));
      imageWrap.appendChild(placeholder);
    };
    imageWrap.appendChild(img);

    /* Status badge */
    const statusClass = project.status === 'Completed' ? 'completed' : 'in-progress';
    imageWrap.appendChild(createElement('span', {
      className: `project-card__status project-card__status--${statusClass}`,
    }, project.status));
    card.appendChild(imageWrap);

    /* Body */
    const body = createElement('div', { className: 'project-card__body' });
    body.appendChild(createElement('h3', { className: 'project-card__title' }, project.title));
    body.appendChild(createElement('p', { className: 'project-card__desc' }, project.description));

    /* Tags */
    const tags = createElement('div', { className: 'project-card__tags' });
    project.technologies.forEach((tech) => {
      tags.appendChild(createElement('span', { className: 'project-tag' }, tech));
    });
    body.appendChild(tags);

    /* Links */
    const links = createElement('div', { className: 'project-card__links' });
    if (project.github) {
      const ghLink = createElement('a', {
        href: project.github,
        className: 'project-link',
        target: '_blank',
        rel: 'noopener noreferrer',
        ariaLabel: `View ${project.title} on GitHub`,
      });
      ghLink.appendChild(createElement('i', { className: 'fa-brands fa-github', ariaHidden: 'true' }));
      ghLink.appendChild(document.createTextNode('Code'));
      links.appendChild(ghLink);
    }
    if (project.liveDemo) {
      const demoLink = createElement('a', {
        href: project.liveDemo,
        className: 'project-link',
        target: '_blank',
        rel: 'noopener noreferrer',
        ariaLabel: `View ${project.title} live demo`,
      });
      demoLink.appendChild(createElement('i', { className: 'fa-solid fa-arrow-up-right-from-square', ariaHidden: 'true' }));
      demoLink.appendChild(document.createTextNode('Live Demo'));
      links.appendChild(demoLink);
    }
    body.appendChild(links);
    card.appendChild(body);
    return card;
  };

  /**
   * Create an education card.
   * @param {Object} edu
   * @returns {Element}
   */
  const createEducationCard = (edu) => {
    const card = createElement('div', { className: 'education-card reveal' });

    const iconWrap = createElement('div', { className: 'education-card__icon' });
    iconWrap.appendChild(createElement('i', { className: edu.icon, ariaHidden: 'true' }));
    card.appendChild(iconWrap);

    const content = createElement('div', { className: 'education-card__content' });
    content.appendChild(createElement('h3', { className: 'education-card__degree' }, edu.degree));
    content.appendChild(createElement('p', { className: 'education-card__institute' }, edu.institute));

    const meta = createElement('div', { className: 'education-card__meta' });
    if (edu.board) {
      const boardItem = createElement('span', { className: 'education-card__meta-item' });
      boardItem.appendChild(createElement('i', { className: 'fa-solid fa-building-columns', ariaHidden: 'true' }));
      boardItem.appendChild(document.createTextNode(` ${edu.board}`));
      meta.appendChild(boardItem);
    }
    const sessionItem = createElement('span', { className: 'education-card__meta-item' });
    sessionItem.appendChild(createElement('i', { className: 'fa-solid fa-calendar', ariaHidden: 'true' }));
    sessionItem.appendChild(document.createTextNode(` ${edu.session}`));
    meta.appendChild(sessionItem);

    if (edu.cgpa) {
      const cgpaItem = createElement('span', { className: 'education-card__meta-item' });
      cgpaItem.appendChild(createElement('i', { className: 'fa-solid fa-chart-line', ariaHidden: 'true' }));
      cgpaItem.appendChild(document.createTextNode(` ${edu.cgpa}`));
      meta.appendChild(cgpaItem);
    }
    content.appendChild(meta);
    content.appendChild(createElement('p', { className: 'education-card__desc' }, edu.description));
    card.appendChild(content);

    if (edu.current) {
      card.appendChild(createElement('span', { className: 'education-card__badge' }, 'Current'));
    }
    return card;
  };

  /**
   * Create a certificate card.
   * @param {Object} cert
   * @param {number} index
   * @returns {Element}
   */
  const createCertificateCard = (cert, index) => {
    const card = createElement('div', {
      className: 'certificate-card reveal',
      dataset: { index: String(index) },
      role: 'button',
      tabindex: '0',
      ariaLabel: `View certificate: ${cert.title}`,
    });

    const imageWrap = createElement('div', { className: 'certificate-card__image' });
    const img = createImage(cert.image, cert.title);
    img.onerror = function () {
      this.style.display = 'none';
      const placeholder = createElement('div', { className: 'certificate-card__placeholder' });
      placeholder.appendChild(createElement('i', { className: 'fa-solid fa-certificate', ariaHidden: 'true' }));
      imageWrap.appendChild(placeholder);
    };
    imageWrap.appendChild(img);
    card.appendChild(imageWrap);

    const body = createElement('div', { className: 'certificate-card__body' });
    body.appendChild(createElement('h3', { className: 'certificate-card__title' }, cert.title));
    body.appendChild(createElement('p', { className: 'certificate-card__issuer' }, cert.issuer));
    body.appendChild(createElement('p', { className: 'certificate-card__date' }, cert.date));
    card.appendChild(body);
    return card;
  };

  /**
   * Create a contact info card.
   * @param {Object} card
   * @returns {Element}
   */
  const createContactCard = ({ icon, title, value, href, ariaLabel }) => {
    const a = createElement('a', {
      href,
      className: 'contact-card',
      ariaLabel: ariaLabel || title,
      ...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' }),
    });

    const iconWrap = createElement('div', { className: 'contact-card__icon' });
    iconWrap.appendChild(createElement('i', { className: icon, ariaHidden: 'true' }));
    a.appendChild(iconWrap);

    const info = createElement('div', { className: 'contact-card__info' });
    info.appendChild(createElement('p', { className: 'contact-card__title' }, title));
    info.appendChild(createElement('p', { className: 'contact-card__value' }, value));
    a.appendChild(info);
    return a;
  };

  /**
   * Create the contact form.
   * @param {Object} formConfig
   * @returns {Element}
   */
  const createContactForm = (formConfig) => {
    const form = createElement('form', {
      className: 'contact-form',
      id: 'contact-form',
      ariaLabel: 'Contact form',
      novalidate: '',
    });

    formConfig.fields.forEach(({ name, type, label, placeholder, required }) => {
      const group = createElement('div', { className: 'form-group' });
      group.appendChild(createElement('label', {
        className: 'form-group__label',
        for: `form-${name}`,
      }, label));

      if (type === 'textarea') {
        group.appendChild(createElement('textarea', {
          className: 'form-group__textarea',
          id: `form-${name}`,
          name,
          placeholder,
          ...(required && { required: '' }),
          ariaLabel: label,
          ariaDescribedby: `error-${name}`,
        }));
      } else {
        group.appendChild(createElement('input', {
          className: 'form-group__input',
          type,
          id: `form-${name}`,
          name,
          placeholder,
          ...(required && { required: '' }),
          ariaLabel: label,
          ariaDescribedby: `error-${name}`,
        }));
      }

      /* Per-field error container */
      group.appendChild(createElement('span', {
        className: 'form-group__error',
        id: `error-${name}`,
        role: 'alert',
        ariaLive: 'polite',
      }));

      form.appendChild(group);
    });

    /* Honeypot field (hidden from real users, traps bots) */
    const honeypotGroup = createElement('div', {
      className: 'form-group form-group--hp',
      ariaHidden: 'true',
    });
    honeypotGroup.appendChild(createElement('label', {
      className: 'form-group__label',
      for: 'form-website',
    }, 'Website'));
    honeypotGroup.appendChild(createElement('input', {
      className: 'form-group__input',
      type: 'text',
      id: 'form-website',
      name: 'website',
      tabindex: '-1',
      autocomplete: 'off',
    }));
    form.appendChild(honeypotGroup);

    /* Hidden CSRF token field */
    form.appendChild(createElement('input', {
      type: 'hidden',
      name: 'csrf_token',
      id: 'csrf-token',
      value: '',
    }));

    const submitBtn = createElement('button', {
      type: 'submit',
      className: 'contact-form__submit',
      id: 'contact-submit-btn',
      ariaLabel: formConfig.submitLabel,
    });
    submitBtn.appendChild(createElement('span', {
      className: 'contact-form__submit-text',
    }, formConfig.submitLabel));
    submitBtn.appendChild(createElement('i', { className: formConfig.submitIcon, ariaHidden: 'true' }));
    form.appendChild(submitBtn);

    /* ARIA live region for form status */
    form.appendChild(createElement('div', {
      className: 'form-status',
      id: 'form-status',
      role: 'status',
      ariaLive: 'polite',
    }));

    return form;
  };

  /**
   * Create a vision highlight item.
   * @param {Object} highlight - { icon, text }
   * @returns {Element}
   */
  const createVisionHighlight = ({ icon, text }) => {
    const item = createElement('div', { className: 'vision__highlight' });
    item.appendChild(createElement('i', { className: `${icon} vision__highlight-icon`, ariaHidden: 'true' }));
    item.appendChild(createElement('span', { className: 'vision__highlight-text' }, text));
    return item;
  };

  /**
   * Create an about detail item.
   * @param {Object} detail - { icon, label, value }
   * @returns {Element}
   */
  const createDetailItem = ({ icon, label, value }) => {
    const item = createElement('div', { className: 'about__detail-item' });
    item.appendChild(createElement('i', { className: `${icon} about__detail-icon`, ariaHidden: 'true' }));
    const textWrap = createElement('div');
    textWrap.appendChild(createElement('p', { className: 'about__detail-label' }, label));
    textWrap.appendChild(createElement('p', { className: 'about__detail-value' }, value));
    item.appendChild(textWrap);
    return item;
  };

  /**
   * Create a core value card.
   * @param {Object} val - { icon, title, description }
   * @returns {Element}
   */
  const createValueCard = ({ icon, title, description }) => {
    const card = createElement('div', { className: 'about__value-card' });
    card.appendChild(createElement('i', { className: `${icon} about__value-icon`, ariaHidden: 'true' }));
    const textWrap = createElement('div');
    textWrap.appendChild(createElement('p', { className: 'about__value-title' }, title));
    textWrap.appendChild(createElement('p', { className: 'about__value-desc' }, description));
    card.appendChild(textWrap);
    return card;
  };

  /**
   * Create a project filter button.
   * @param {string} category
   * @param {boolean} isActive
   * @returns {Element}
   */
  const createFilterButton = (category, isActive = false) => {
    return createElement('button', {
      type: 'button',
      className: `filter-btn${isActive ? ' active' : ''}`,
      dataset: { filter: category },
      role: 'tab',
      ariaSelected: isActive ? 'true' : 'false',
      ariaLabel: `Filter by ${category}`,
    }, category);
  };

  /* --------------------------------------------------------
   * 3. SECTION RENDERERS
   * ------------------------------------------------------ */

  const renderNavigation = () => {
    const menu = qs('#nav-menu');
    if (!menu) return;
    const fragment = document.createDocumentFragment();
    PROFILE.navigation.forEach((item) => fragment.appendChild(createNavLink(item)));
    menu.appendChild(fragment);
  };

  const renderHero = () => {
    const { personal, hero } = PROFILE;

    const greeting = qs('.hero__greeting');
    const name = qs('.hero__name');
    const title = qs('.hero__title');
    const tagline = qs('.hero__tagline');
    const motto = qs('.hero__motto');
    const ctaWrap = qs('#hero-cta');
    const socialWrap = qs('#hero-social');
    const profileImg = qs('#hero-profile-img');

    if (greeting) greeting.textContent = hero.greeting;
    if (name) name.textContent = personal.fullName;
    if (title) title.textContent = personal.title;
    if (tagline) tagline.textContent = personal.tagline;
    if (motto) motto.textContent = personal.motto;

    if (profileImg) {
      profileImg.src = personal.profileImage;
      profileImg.alt = `${personal.fullName} - ${personal.title}`;
      profileImg.onerror = () => handleImageError(profileImg);
    }

    if (ctaWrap) {
      ctaWrap.appendChild(createButton({
        label: hero.ctaPrimary.label,
        href: hero.ctaPrimary.href,
        icon: hero.ctaPrimary.icon,
        variant: 'primary',
      }));
      ctaWrap.appendChild(createButton({
        label: hero.ctaSecondary.label,
        href: hero.ctaSecondary.href,
        icon: hero.ctaSecondary.icon,
        variant: 'secondary',
        download: true,
      }));
    }

    if (socialWrap) {
      hero.socialLinks.forEach((link) => {
        socialWrap.appendChild(createSocialLink(link));
      });
    }
  };

  const renderStats = () => {
    const grid = qs('#stats-grid');
    if (!grid) return;
    const fragment = document.createDocumentFragment();
    PROFILE.statistics.forEach((stat) => fragment.appendChild(createStatCard(stat)));
    grid.appendChild(fragment);
  };

  const renderAbout = () => {
    const { about, personal } = PROFILE;

    const titleEl = qs('#about .section__title');
    const subtitleEl = qs('#about .section__subtitle');
    const summaryEl = qs('#about-summary');
    const objectiveEl = qs('#about-objective');
    const detailsWrap = qs('#about-details');
    const valuesWrap = qs('#about-values');
    const aboutImg = qs('#about-profile-img');

    if (titleEl) titleEl.textContent = about.sectionTitle;
    if (subtitleEl) subtitleEl.textContent = about.sectionSubtitle;
    if (summaryEl) summaryEl.textContent = about.summary;
    if (objectiveEl) objectiveEl.textContent = about.careerObjective;

    if (aboutImg) {
      aboutImg.src = about.profileImage || personal.profileImage;
      aboutImg.alt = `${personal.fullName} - About`;
      aboutImg.onerror = () => handleImageError(aboutImg);
    }

    if (detailsWrap) {
      about.details.forEach((detail) => detailsWrap.appendChild(createDetailItem(detail)));
    }

    if (valuesWrap) {
      about.coreValues.forEach((val) => valuesWrap.appendChild(createValueCard(val)));
    }
  };

  const renderSkills = () => {
    const { skills } = PROFILE;
    const titleEl = qs('#skills .section__title');
    const subtitleEl = qs('#skills .section__subtitle');
    const grid = qs('#skills-grid');

    if (titleEl) titleEl.textContent = skills.sectionTitle;
    if (subtitleEl) subtitleEl.textContent = skills.sectionSubtitle;

    if (grid) {
      const fragment = document.createDocumentFragment();
      skills.categories.forEach((cat) => fragment.appendChild(createSkillCard(cat)));
      grid.appendChild(fragment);
    }
  };

  const renderJourney = () => {
    const { journey } = PROFILE;
    const titleEl = qs('#journey .section__title');
    const subtitleEl = qs('#journey .section__subtitle');
    const timeline = qs('#journey-timeline');

    if (titleEl) titleEl.textContent = journey.sectionTitle;
    if (subtitleEl) subtitleEl.textContent = journey.sectionSubtitle;

    if (timeline) {
      const fragment = document.createDocumentFragment();
      journey.timeline.forEach((item) => fragment.appendChild(createTimelineItem(item)));
      timeline.appendChild(fragment);
    }
  };

  const renderProjects = () => {
    const { projects } = PROFILE;
    const titleEl = qs('#projects .section__title');
    const subtitleEl = qs('#projects .section__subtitle');
    const filtersWrap = qs('#project-filters');
    const grid = qs('#projects-grid');

    if (titleEl) titleEl.textContent = projects.sectionTitle;
    if (subtitleEl) subtitleEl.textContent = projects.sectionSubtitle;

    if (filtersWrap) {
      projects.filterCategories.forEach((cat, i) => {
        filtersWrap.appendChild(createFilterButton(cat, i === 0));
      });
    }

    if (grid) {
      const fragment = document.createDocumentFragment();
      projects.items.forEach((project) => fragment.appendChild(createProjectCard(project)));
      grid.appendChild(fragment);
    }
  };

  const renderEducation = () => {
    const { education } = PROFILE;
    const titleEl = qs('#education .section__title');
    const subtitleEl = qs('#education .section__subtitle');
    const grid = qs('#education-grid');

    if (titleEl) titleEl.textContent = education.sectionTitle;
    if (subtitleEl) subtitleEl.textContent = education.sectionSubtitle;

    if (grid) {
      const fragment = document.createDocumentFragment();
      education.items.forEach((edu) => fragment.appendChild(createEducationCard(edu)));
      grid.appendChild(fragment);
    }
  };

  const renderCertificates = () => {
    const { certificates } = PROFILE;
    const titleEl = qs('#certificates .section__title');
    const subtitleEl = qs('#certificates .section__subtitle');
    const grid = qs('#certificates-grid');

    if (titleEl) titleEl.textContent = certificates.sectionTitle;
    if (subtitleEl) subtitleEl.textContent = certificates.sectionSubtitle;

    if (grid) {
      const fragment = document.createDocumentFragment();
      certificates.items.forEach((cert, i) => fragment.appendChild(createCertificateCard(cert, i)));
      grid.appendChild(fragment);
    }
  };

  const renderVision = () => {
    const { vision } = PROFILE;
    const titleEl = qs('#vision-title');
    const statementEl = qs('#vision-statement');
    const highlightsWrap = qs('#vision-highlights');

    if (titleEl) titleEl.textContent = vision.sectionTitle;
    if (statementEl) statementEl.textContent = vision.statement;

    if (highlightsWrap) {
      vision.highlights.forEach((h) => highlightsWrap.appendChild(createVisionHighlight(h)));
    }
  };

  const renderContact = () => {
    const { contact } = PROFILE;
    const titleEl = qs('#contact .section__title');
    const subtitleEl = qs('#contact .section__subtitle');
    const descEl = qs('#contact-description');
    const cardsWrap = qs('#contact-cards');
    const formWrap = qs('#contact-form-wrapper');

    if (titleEl) titleEl.textContent = contact.sectionTitle;
    if (subtitleEl) subtitleEl.textContent = contact.sectionSubtitle;
    if (descEl) descEl.textContent = contact.description;

    if (cardsWrap) {
      contact.cards.forEach((card) => cardsWrap.appendChild(createContactCard(card)));
    }

    if (formWrap && contact.form.enabled) {
      formWrap.appendChild(createContactForm(contact.form));
    }
  };

  const renderFooter = () => {
    const { footer } = PROFILE;
    const copyrightEl = qs('#footer-copyright');
    const taglineEl = qs('#footer-tagline');
    const socialWrap = qs('#footer-social');

    if (copyrightEl) copyrightEl.textContent = footer.copyright;
    if (taglineEl) taglineEl.textContent = footer.tagline;

    if (socialWrap) {
      footer.socialLinks.forEach((link) => {
        socialWrap.appendChild(createSocialLink(link, 'footer__social-link'));
      });
    }
  };

  /* --------------------------------------------------------
   * 4. INITIALIZATION
   * ------------------------------------------------------ */

  const init = () => {
    renderNavigation();
    renderHero();
    renderStats();
    renderAbout();
    renderSkills();
    renderJourney();
    renderProjects();
    renderEducation();
    renderCertificates();
    renderVision();
    renderContact();
    renderFooter();
  };

  return { init };
})();
