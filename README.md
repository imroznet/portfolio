# Imroz Ahmad — Engineering Portfolio

Professional portfolio website for **Imroz Ahmad**, an Electrical Engineer from Bangladesh specializing in Industrial Automation, Embedded Systems, and Engineering Software Development.

## Quick Start

1. Clone the repository
2. Open `index.html` in any modern browser
3. No build tools, no npm, no dependencies required

## Tech Stack

- **HTML5** — Semantic markup with full SEO (Open Graph, Twitter Card, JSON-LD)
- **CSS3** — Custom properties, glassmorphism, responsive 8px grid system
- **Vanilla JavaScript (ES6+)** — No frameworks, no libraries

## Architecture

```
portfolio/
├── index.html              # Semantic structure only
├── assets/
│   ├── css/
│   │   └── style.css       # All styling, CSS variables, responsive
│   ├── js/
│   │   ├── profile.js     # Single source of truth (all content)
│   │   ├── render.js      # Component factories & DOM rendering
│   │   └── main.js        # Interactions, theme, animations
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── projects/
│   │   ├── certificates/
│   │   └── icons/
│   └── files/
│       └── resume.pdf
└── README.md
```

## Customization

Edit **`assets/js/profile.js`** to update all content:

- Personal information & social links
- Skills, education, projects, certificates
- Engineering journey timeline
- Professional vision statement
- Contact details & SEO metadata
- Navigation items & statistics

## Features

- Dark/Light theme with system preference detection
- Fully responsive (desktop, tablet, mobile)
- Scroll reveal animations with IntersectionObserver
- Project filtering by category
- Certificate modal preview
- Counter animations for statistics
- Accessible (ARIA labels, keyboard navigation, focus states)
- SEO optimized (meta tags, structured data, Open Graph)
- Graceful image fallbacks for missing assets
- Print-friendly styles
- Reduced motion support

## License

© 2024 Imroz Ahmad. All rights reserved.
