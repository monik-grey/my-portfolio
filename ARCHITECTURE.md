# Architecture — Portfolio Website

## Tech Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Structure | HTML5 (semantic) | Accessibility, SEO |
| Styling | CSS3 (custom properties, Grid, Flexbox) | No framework needed for a portfolio |
| Interactivity | Vanilla JavaScript (ES6+) | Zero dependencies, fast load |
| Icons | Lucide Icons (CDN) | Consistent, lightweight SVG icons |
| Fonts | Google Fonts (Playfair Display + Inter) | Design system fonts |
| Mono Font | JetBrains Mono (Google Fonts) | Code/tech labels |
| Animations | CSS keyframes + IntersectionObserver API | Scroll-triggered reveals |
| Contact Form | Formspree or EmailJS | No backend needed |
| Hosting | GitHub Pages / Netlify / Vercel | Free, fast, HTTPS |

---

## File Structure

```
portfolio/
├── index.html               ← Single page (all sections)
├── css/
│   ├── reset.css            ← Normalize / box-sizing baseline
│   ├── variables.css        ← CSS custom properties (colors, type, spacing)
│   ├── typography.css       ← Font imports + type scale
│   ├── layout.css           ← Grid system, containers, section spacing
│   ├── components.css       ← Nav, buttons, cards, tags, timeline
│   ├── animations.css       ← Keyframes, transitions, motion classes
│   └── responsive.css       ← Breakpoints: tablet (768px), mobile (480px)
├── js/
│   ├── main.js              ← Init: nav scroll, section reveals
│   ├── animations.js        ← IntersectionObserver scroll reveals
│   ├── nav.js               ← Sticky nav, mobile hamburger, active link
│   ├── contact.js           ← Form validation + submission
│   └── theme.js             ← (Optional) Dark/light toggle
├── assets/
│   ├── images/
│   │   ├── avatar.jpg       ← Profile photo
│   │   ├── og-image.png     ← Open Graph social preview
│   │   └── projects/        ← Project screenshots
│   │       ├── project-1.png
│   │       ├── project-2.png
│   │       └── project-3.png
│   └── resume/
│       └── resume.pdf       ← Downloadable CV
├── favicon.ico
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## HTML Page Sections

```html
<body>
  <header>          <!-- Sticky navigation -->
  <main>
    <section id="hero">        <!-- Name, title, CTA, aurora -->
    <section id="about">       <!-- Bio, photo, values/traits -->
    <section id="skills">      <!-- Tech stack tags + icons -->
    <section id="projects">    <!-- Card grid with project details -->
    <section id="experience">  <!-- Work/education timeline -->
    <section id="contact">     <!-- Form + social links -->
  </main>
  <footer>          <!-- Copyright, quick links -->
</body>
```

---

## CSS Architecture (Custom Properties)

All design tokens live in `:root` inside `variables.css`:

```css
:root {
  /* Colors */
  --color-bg:          #0D0D12;
  --color-surface:     #1A1025;
  --color-accent:      #C084A8;
  --color-accent-soft: #E8A5C0;
  --color-border:      rgba(192, 132, 168, 0.15);
  --color-text:        #F7F3F5;
  --color-text-muted:  #9B8BAA;

  /* Typography */
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body:    'Inter', system-ui, sans-serif;
  --font-mono:    'JetBrains Mono', monospace;

  /* Spacing */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 2rem;
  --space-xl: 4rem;
  --space-2xl: 8rem;

  /* Radius */
  --radius-sm:   8px;
  --radius-md:   16px;
  --radius-pill: 100px;

  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-base: 0.4s ease;
}
```

---

## JavaScript Modules

### `main.js`
Entry point. Imports and initializes all modules on `DOMContentLoaded`.

### `animations.js`
Uses `IntersectionObserver` to add `.visible` class to elements with `data-animate` attribute as they enter the viewport. Handles stagger delays via `data-delay` attribute.

### `nav.js`
- Adds `.scrolled` class to `<header>` on scroll > 50px (triggers blur backdrop)
- Highlights active nav link based on current scroll position
- Toggles mobile menu open/close

### `contact.js`
- Validates name, email, message fields
- Submits to Formspree endpoint via `fetch()`
- Shows success/error feedback inline (no page reload)

---

## Performance Considerations

- **No JavaScript framework** — vanilla JS keeps bundle size near zero
- **Fonts** — preconnect to Google Fonts, use `font-display: swap`
- **Images** — use `loading="lazy"` on all below-fold images, WebP format
- **CSS** — single cascade, no utility framework bloat
- **Animations** — GPU-accelerated (`transform`, `opacity` only)
- **Target Lighthouse score:** 95+ across all metrics

---

## SEO & Meta

```html
<meta name="description" content="[Name] — [Role]. Portfolio showcasing [specialty].">
<meta property="og:title" content="[Name] | Portfolio">
<meta property="og:image" content="/assets/images/og-image.png">
<meta property="og:type" content="website">
<link rel="canonical" href="https://[your-domain].com">
```

---

## Deployment

### Recommended: Vercel
1. Push code to GitHub
2. Connect repo to Vercel
3. Auto-deploys on every push to `main`
4. Custom domain: add in Vercel dashboard

### Alternative: GitHub Pages
1. Push to `gh-pages` branch or `/docs` folder
2. Enable GitHub Pages in repo settings
3. Custom domain via `CNAME` file
