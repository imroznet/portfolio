/**
 * ============================================================
 * PROFILE.JS — Single Source of Truth
 * ============================================================
 *
 * All portfolio content is defined here.
 * Edit this file to update any section of the website.
 * No other file contains hardcoded content.
 *
 * Table of Contents:
 * 1. Personal Information
 * 2. SEO & Meta
 * 3. Navigation
 * 4. Hero Section
 * 5. Statistics
 * 6. About Me
 * 7. Technical Skills
 * 8. Engineering Journey (Timeline)
 * 9. Projects
 * 10. Education
 * 11. Certificates
 * 12. Professional Vision
 * 13. Contact
 * 14. Footer
 * ============================================================
 */

const PROFILE = Object.freeze({

  /* --------------------------------------------------------
   * 1. PERSONAL INFORMATION
   * ------------------------------------------------------ */
  personal: {
    firstName: 'Imroz',
    lastName: 'Ahmad',
    fullName: 'Imroz Ahmad',
    title: 'Electrical Enthusiast',
    tagline: 'Powering Innovation Through Electrical Engineering & Industrial Automation',
    motto: 'Engineering solutions that bridge the gap between hardware and software.',
    email: 'imroz.net@gmail.com',
    phone: '+880 1864477711',
    location: 'Bangladesh',
    locationFull: 'Dhaka, Bangladesh',
    availability: 'Open to opportunities',
    profileImage: 'assets/images/profile.png',
    resumeFile: 'assets/files/resume.pdf',
    logoText: 'IA',
    logoFullText: 'Imroz Ahmad',
  },

  /* --------------------------------------------------------
   * 2. SEO & META
   * ------------------------------------------------------ */
  seo: {
    siteTitle: 'Imroz Ahmad — Electrical Engineer | Industrial Automation | Embedded Systems',
    siteDescription: 'Portfolio of Imroz Ahmad, an Electrical Engineer from Bangladesh specializing in Industrial Automation, Embedded Systems, and Engineering Software Development.',
    siteUrl: 'https://imroz.ahmad.bd',
    siteImage: 'assets/images/profile.png',
    locale: 'en_US',
    twitterHandle: '@imrozahmad',
    keywords: 'Electrical Engineer, Industrial Automation, Embedded Systems, PLC, SCADA, MATLAB, Bangladesh, Engineering Portfolio',
    themeColor: '#0a192f',
    author: 'Imroz Ahmad',
  },

  /* --------------------------------------------------------
   * 3. NAVIGATION
   * ------------------------------------------------------ */
  navigation: [
    { label: 'Home', href: '#hero', icon: 'fa-solid fa-house' },
    { label: 'About', href: '#about', icon: 'fa-solid fa-user' },
    { label: 'Skills', href: '#skills', icon: 'fa-solid fa-microchip' },
    { label: 'Journey', href: '#journey', icon: 'fa-solid fa-road' },
    { label: 'Projects', href: '#projects', icon: 'fa-solid fa-diagram-project' },
    { label: 'Education', href: '#education', icon: 'fa-solid fa-graduation-cap' },
    { label: 'Contact', href: '#contact', icon: 'fa-solid fa-envelope' },
  ],

  /* --------------------------------------------------------
   * 4. HERO SECTION
   * ------------------------------------------------------ */
  hero: {
    greeting: 'Hello, I\'m',
    subtitle: 'Electrical Engineer | Industrial Automation | Embedded Systems',
    ctaPrimary: { label: 'View Projects', href: '#projects', icon: 'fa-solid fa-arrow-right' },
    ctaSecondary: { label: 'Download CV', href: 'assets/files/resume.pdf', icon: 'fa-solid fa-download' },
    socialLinks: [
      { platform: 'GitHub', url: 'https://github.com/imroznet', icon: 'fa-brands fa-github', ariaLabel: 'Visit GitHub profile' },
      { platform: 'LinkedIn', url: 'https://linkedin.com/in/imrozahmadbd', icon: 'fa-brands fa-linkedin-in', ariaLabel: 'Visit LinkedIn profile' },
      { platform: 'Email', url: 'mailto:imroz.net@gmail.com', icon: 'fa-solid fa-envelope', ariaLabel: 'Send email' },
    ],
  },

  /* --------------------------------------------------------
   * 5. STATISTICS
   * ------------------------------------------------------ */
  statistics: [
    { value: 4, suffix: '+', label: 'Years Engineering Education', icon: 'fa-solid fa-graduation-cap' },
    { value: 12, suffix: ' Weeks', label: 'Industrial Training', icon: 'fa-solid fa-industry' },
    { value: 5, suffix: '+', label: 'Projects Completed', icon: 'fa-solid fa-diagram-project' },
    { value: 10, suffix: '+', label: 'Technical Skills', icon: 'fa-solid fa-microchip' },
  ],

  /* --------------------------------------------------------
   * 6. ABOUT ME
   * ------------------------------------------------------ */
  about: {
    sectionTitle: 'About Me',
    sectionSubtitle: 'Electrical Engineer from Bangladesh',
    profileImage: 'assets/images/profile.png',
    summary: 'I am an Electrical Engineer from Bangladesh with a strong foundation in power systems, industrial automation, and embedded systems. My engineering education has equipped me with hands-on experience in PLC programming, SCADA systems, circuit design, and control systems. I combine traditional electrical engineering expertise with modern software development skills to build engineering solutions.',
    careerObjective: 'To contribute to the advancement of industrial automation and power systems by applying my electrical engineering knowledge and problem-solving skills at a leading engineering firm.',
    currentFocus: 'Industrial Automation, Embedded Systems, and Engineering Software Development',
    coreValues: [
      { icon: 'fa-solid fa-bolt', title: 'Precision', description: 'Engineering demands accuracy in every calculation and design.' },
      { icon: 'fa-solid fa-gears', title: 'Innovation', description: 'Finding smarter solutions to complex engineering challenges.' },
      { icon: 'fa-solid fa-shield-halved', title: 'Safety', description: 'Prioritizing safety standards in every engineering project.' },
      { icon: 'fa-solid fa-arrows-rotate', title: 'Continuous Learning', description: 'Staying current with evolving engineering technologies.' },
    ],
    details: [
      { icon: 'fa-solid fa-location-dot', label: 'Location', value: 'Bangladesh' },
      { icon: 'fa-solid fa-briefcase', label: 'Availability', value: 'Open to opportunities' },
      { icon: 'fa-solid fa-crosshairs', label: 'Focus', value: 'Industrial Automation & Embedded Systems' },
      { icon: 'fa-solid fa-language', label: 'Languages', value: 'Bengali (Native), English (Professional)' },
    ],
  },

  /* --------------------------------------------------------
   * 7. TECHNICAL SKILLS
   * ------------------------------------------------------ */
  skills: {
    sectionTitle: 'Technical Expertise',
    sectionSubtitle: 'Engineering skills and competencies',
    categories: [
      {
        title: 'Electrical Engineering',
        icon: 'fa-solid fa-bolt',
        color: '#64ffda',
        skills: [
          'Power Systems Analysis',
          'Circuit Design & Analysis',
          'Electrical Machines',
          'Power Electronics',
          'Control Systems',
          'Transmission & Distribution',
        ],
      },
      {
        title: 'Industrial Automation',
        icon: 'fa-solid fa-industry',
        color: '#ffd700',
        skills: [
          'PLC Programming',
          'SCADA Systems',
          'HMI Design',
          'Ladder Logic',
          'Industrial Networking',
          'Process Control',
        ],
      },
      {
        title: 'Embedded Systems',
        icon: 'fa-solid fa-microchip',
        color: '#ff6b6b',
        skills: [
          'Arduino',
          'Microcontroller Programming',
          'Sensor Integration',
          'PCB Design Basics',
          'IoT Prototyping',
          'Serial Communication',
        ],
      },
      {
        title: 'Programming',
        icon: 'fa-solid fa-code',
        color: '#a78bfa',
        skills: [
          'C / C++',
          'Python',
          'MATLAB Scripting',
          'HTML / CSS / JavaScript',
          'SQL Basics',
          'Git & Version Control',
        ],
      },
      {
        title: 'Engineering Software',
        icon: 'fa-solid fa-desktop',
        color: '#38bdf8',
        skills: [
          'MATLAB / Simulink',
          'AutoCAD Electrical',
          'Proteus',
          'ETAP',
          'PSpice',
          'LabVIEW',
        ],
      },
      {
        title: 'Engineering Tools',
        icon: 'fa-solid fa-screwdriver-wrench',
        color: '#fb923c',
        skills: [
          'Multimeter & Oscilloscope',
          'Soldering & Wiring',
          'Technical Report Writing',
          'Engineering Drawing',
          'MS Office Suite',
          'Project Documentation',
        ],
      },
    ],
  },

  /* --------------------------------------------------------
   * 8. ENGINEERING JOURNEY (TIMELINE)
   * ------------------------------------------------------ */
  journey: {
    sectionTitle: 'Engineering Journey',
    sectionSubtitle: 'My path through engineering',
    timeline: [
      {
        year: '2024',
        title: 'B.Sc. in Electrical & Electronic Engineering',
        organization: 'University',
        description: 'Completing Bachelor\'s degree with focus on Power Systems, Control Systems, and Industrial Automation. Final year project on automation systems.',
        icon: 'fa-solid fa-graduation-cap',
        type: 'education',
      },
      {
        year: '2023',
        title: 'Industrial Training — Automation & Control',
        organization: 'Industrial Facility',
        description: '12-week intensive industrial training covering PLC programming, SCADA operations, HMI design, and industrial safety protocols.',
        icon: 'fa-solid fa-industry',
        type: 'training',
      },
      {
        year: '2023',
        title: 'Embedded Systems Project',
        organization: 'University Lab',
        description: 'Developed IoT-based monitoring system using Arduino and sensors for real-time data acquisition and control.',
        icon: 'fa-solid fa-microchip',
        type: 'project',
      },
      {
        year: '2022',
        title: 'Engineering Software Development',
        organization: 'Self-Directed Learning',
        description: 'Started developing engineering tools and simulations using Python and MATLAB to solve complex electrical engineering problems.',
        icon: 'fa-solid fa-code',
        type: 'skill',
      },
      {
        year: '2021',
        title: 'Started B.Sc. in EEE',
        organization: 'University',
        description: 'Began undergraduate studies in Electrical & Electronic Engineering, building strong foundations in circuit theory, electronics, and mathematics.',
        icon: 'fa-solid fa-bolt',
        type: 'education',
      },
    ],
  },

  /* --------------------------------------------------------
   * 9. PROJECTS
   * ------------------------------------------------------ */
  projects: {
    sectionTitle: 'Projects',
    sectionSubtitle: 'Engineering and software projects',
    filterCategories: ['All', 'Engineering', 'Software'],
    items: [
      {
        title: 'Automated Industrial Conveyor System',
        description: 'Designed and programmed a PLC-based conveyor belt control system with sensor integration for automated sorting and packaging in an industrial setting.',
        image: 'assets/images/projects/conveyor-system.jpg',
        category: 'Engineering',
        technologies: ['PLC', 'Ladder Logic', 'SCADA', 'HMI', 'Sensors'],
        github: '#',
        liveDemo: '',
        status: 'Completed',
        featured: true,
      },
      {
        title: 'Smart Home Energy Monitoring System',
        description: 'Built an IoT-based energy monitoring system using Arduino and current sensors to track real-time power consumption with a web dashboard.',
        image: 'assets/images/projects/energy-monitor.jpg',
        category: 'Engineering',
        technologies: ['Arduino', 'IoT', 'Sensors', 'C++', 'Web Dashboard'],
        github: '#',
        liveDemo: '',
        status: 'Completed',
        featured: true,
      },
      {
        title: 'Power System Fault Analysis Tool',
        description: 'Developed a MATLAB-based simulation tool for analyzing symmetrical and unsymmetrical faults in power transmission systems.',
        image: 'assets/images/projects/fault-analysis.jpg',
        category: 'Engineering',
        technologies: ['MATLAB', 'Simulink', 'Power Systems', 'Simulation'],
        github: '#',
        liveDemo: '',
        status: 'Completed',
        featured: false,
      },
      {
        title: 'PID Controller Simulation',
        description: 'Implemented a PID controller simulation in MATLAB/Simulink for motor speed control with real-time parameter tuning and response analysis.',
        image: 'assets/images/projects/pid-controller.jpg',
        category: 'Engineering',
        technologies: ['MATLAB', 'Simulink', 'Control Systems', 'PID'],
        github: '#',
        liveDemo: '',
        status: 'Completed',
        featured: false,
      },
      {
        title: 'Engineering Portfolio Website',
        description: 'Designed and developed a professional engineering portfolio website using vanilla HTML, CSS, and JavaScript with a focus on performance and accessibility.',
        image: 'assets/images/projects/portfolio.jpg',
        category: 'Software',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
        github: '#',
        liveDemo: '#',
        status: 'Completed',
        featured: true,
      },
      {
        title: 'Electrical Load Calculator',
        description: 'A web-based tool for calculating electrical load requirements for residential and commercial buildings following standard codes.',
        image: 'assets/images/projects/load-calculator.jpg',
        category: 'Software',
        technologies: ['Python', 'HTML', 'CSS', 'JavaScript'],
        github: '#',
        liveDemo: '',
        status: 'In Progress',
        featured: false,
      },
    ],
  },

  /* --------------------------------------------------------
   * 10. EDUCATION
   * ------------------------------------------------------ */
  education: {
    sectionTitle: 'Education',
    sectionSubtitle: 'Academic background and qualifications',
    items: [
      {
        degree: 'B.Sc. in Electrical & Electronic Engineering',
        institute: 'University Name',
        board: '',
        session: '2021 — 2025',
        cgpa: '3.XX / 4.00',
        description: 'Specialized in Power Systems, Control Systems, and Industrial Automation. Completed coursework in Electrical Machines, Power Electronics, Digital Signal Processing, and Microprocessor Systems.',
        icon: 'fa-solid fa-graduation-cap',
        current: true,
      },
      {
        degree: 'Higher Secondary Certificate (HSC) — Science',
        institute: 'College Name',
        board: 'Dhaka Board',
        session: '2018 — 2020',
        cgpa: 'GPA 5.00 / 5.00',
        description: 'Completed higher secondary education with focus on Physics, Chemistry, Mathematics, and Higher Mathematics.',
        icon: 'fa-solid fa-school',
        current: false,
      },
      {
        degree: 'Secondary School Certificate (SSC) — Science',
        institute: 'School Name',
        board: 'Dhaka Board',
        session: '2016 — 2018',
        cgpa: 'GPA 5.00 / 5.00',
        description: 'Completed secondary education with distinction in Science group.',
        icon: 'fa-solid fa-book',
        current: false,
      },
    ],
  },

  /* --------------------------------------------------------
   * 11. CERTIFICATES
   * ------------------------------------------------------ */
  certificates: {
    sectionTitle: 'Certificates',
    sectionSubtitle: 'Professional certifications and training',
    items: [
      {
        title: 'Industrial Automation & PLC Programming',
        issuer: 'Training Institute',
        date: '2023',
        image: 'assets/images/certificates/plc-cert.jpg',
        credentialUrl: '#',
        description: 'Comprehensive training in PLC programming, SCADA systems, and industrial automation protocols.',
      },
      {
        title: 'MATLAB for Engineers',
        issuer: 'Online Platform',
        date: '2023',
        image: 'assets/images/certificates/matlab-cert.jpg',
        credentialUrl: '#',
        description: 'Advanced MATLAB programming for engineering simulations and data analysis.',
      },
      {
        title: 'Electrical Safety & Standards',
        issuer: 'Professional Body',
        date: '2022',
        image: 'assets/images/certificates/safety-cert.jpg',
        credentialUrl: '#',
        description: 'Training in electrical safety standards, codes, and best practices for industrial environments.',
      },
    ],
  },

  /* --------------------------------------------------------
   * 12. PROFESSIONAL VISION
   * ------------------------------------------------------ */
  vision: {
    sectionTitle: 'Professional Vision',
    statement: 'I envision a future where intelligent automation and sustainable energy systems transform industries across Bangladesh and beyond. My goal is to contribute to this transformation by combining strong electrical engineering fundamentals with modern technology — designing systems that are efficient, safe, and innovative.',
    highlights: [
      { icon: 'fa-solid fa-bolt', text: 'Advancing industrial automation in emerging economies' },
      { icon: 'fa-solid fa-leaf', text: 'Contributing to sustainable energy solutions' },
      { icon: 'fa-solid fa-microchip', text: 'Bridging hardware and software in engineering systems' },
      { icon: 'fa-solid fa-globe', text: 'Building engineering solutions with global impact' },
    ],
  },

  /* --------------------------------------------------------
   * 13. CONTACT
   * ------------------------------------------------------ */
  contact: {
    sectionTitle: 'Get In Touch',
    sectionSubtitle: 'Let\'s discuss engineering opportunities',
    description: 'I am actively seeking opportunities in Electrical Engineering, Industrial Automation, and Embedded Systems. Whether you have a project, a position, or just want to connect — I\'d love to hear from you.',
    cards: [
      { icon: 'fa-solid fa-envelope', title: 'Email', value: 'imroz@example.com', href: 'mailto:imroz@example.com', ariaLabel: 'Send email' },
      { icon: 'fa-solid fa-phone', title: 'Phone', value: '+880 1XXX-XXXXXX', href: 'tel:+8801XXXXXXXXX', ariaLabel: 'Call phone' },
      { icon: 'fa-solid fa-location-dot', title: 'Location', value: 'Dhaka, Bangladesh', href: '#', ariaLabel: 'View location' },
      { icon: 'fa-brands fa-github', title: 'GitHub', value: 'github.com/imrozahmad', href: 'https://github.com/imrozahmad', ariaLabel: 'Visit GitHub' },
      { icon: 'fa-brands fa-linkedin-in', title: 'LinkedIn', value: 'linkedin.com/in/imrozahmad', href: 'https://linkedin.com/in/imrozahmad', ariaLabel: 'Visit LinkedIn' },
    ],
    form: {
      enabled: true,
      fields: [
        { name: 'name', type: 'text', label: 'Full Name', placeholder: 'Your full name', required: true },
        { name: 'email', type: 'email', label: 'Email Address', placeholder: 'your@email.com', required: true },
        { name: 'subject', type: 'text', label: 'Subject', placeholder: 'How can I help?', required: true },
        { name: 'message', type: 'textarea', label: 'Message', placeholder: 'Your message...', required: true },
      ],
      submitLabel: 'Send Message',
      submitIcon: 'fa-solid fa-paper-plane',
    },
  },

  /* --------------------------------------------------------
   * 14. FOOTER
   * ------------------------------------------------------ */
  footer: {
    copyright: '© 2026 Imroz Ahmad. All rights reserved.',
    tagline: 'Engineered with precision.',
    socialLinks: [
      { platform: 'GitHub', url: 'https://github.com/imrozahmad', icon: 'fa-brands fa-github', ariaLabel: 'GitHub' },
      { platform: 'LinkedIn', url: 'https://linkedin.com/in/imrozahmad', icon: 'fa-brands fa-linkedin-in', ariaLabel: 'LinkedIn' },
      { platform: 'Email', url: 'mailto:imroz@example.com', icon: 'fa-solid fa-envelope', ariaLabel: 'Email' },
    ],
  },
});
