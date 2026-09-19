# Osamede Ehonwa — Frontend Developer Portfolio

A high-performance, pixel-perfect, and modern static portfolio website designed with a custom aesthetic featuring rich typography, fluid spacing scales, smooth animations, and dual theme support (light and dark mode).

## Features

- **Responsive Grid**: Fluid layout support for desktop (12-column), tablet, and mobile.
- **Theme Toggling**: Dark mode (default) and Light mode switching with native persistence in `localStorage` and zero flash of unstyled content (FOUC).
- **Smooth Animations**: High-performance keyframe animations (including floating background Aurora gradients) and IntersectionObserver-triggered scroll reveals.
- **Lucide Icons**: Consistent, lightweight SVG iconography served via CDN.
- **Semantic HTML5**: Full accessibility structure using semantic tags for search engine crawling and screen readers.
- **Interactive Contact Form**: In-browser feedback loop with email formatting check and live Formspree endpoint support.

---

## File Structure

```
portfolio/
├── index.html               ← Core semantic HTML structure
├── favicon.ico              ← Custom emblem site icon
├── robots.txt               ← SEO search engine crawler permissions
├── sitemap.xml              ← Indexable site map
├── css/
│   ├── variables.css        ← Design system color, typography, and spacing tokens
│   ├── reset.css            ← Browser base reset normalization
│   ├── typography.css       ← Google Fonts scale and heading configurations
│   ├── layout.css           ← Flexbox/Grid structures and container paddings
│   ├── components.css       ← Navbars, buttons, cards, timelines, forms
│   ├── animations.css       ← CSS keyframe rules and transition utility bindings
│   └── responsive.css       ← Tablet and mobile layout media query breakpoints
├── js/
│   ├── main.js              ← Application initializers
│   ├── animations.js        ← Intersection Observer module for scrolling visibility
│   ├── nav.js               ← Header behavior, navigation spy, and mobile drawer
│   ├── contact.js           ← Contact form validators and submissions
│   └── theme.js             ← System checks and toggle state transitions
└── assets/
    ├── images/
    │   ├── avatar.png       ← Profile headshot sprite grid
    │   ├── og-image.png     ← Open Graph social sharing visual
    │   └── projects/        ← Graphical mockups for projects
    │       ├── project-1.png
    │       ├── project-2.png
    │       └── project-3.png
    └── resume/
        └── resume.pdf       ← PDF format downloadable CV
```

---

## Getting Started

### Run Locally

Since this is a fully static website built with pure HTML, CSS, and Vanilla JavaScript, it can be viewed directly in any browser.

To serve it on a local HTTP port (recommended for animations and script module features):

#### Option A: Python (if installed)
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000`.

#### Option B: Node.js (if installed)
Install `serve` or `live-server` globally:
```bash
npm install -g serve
serve .
```
Then navigate to `http://localhost:3000`.

---

## Customization

### 1. Avatar Sprite Positioning
The profile image uses a custom position offset of the headshot sprite sheet located at `assets/images/avatar.png`. You can select which avatar is visible by editing the `--avatar-position` property inside [css/variables.css](file:///c:/Users/hp/OneDrive/Desktop/my%20portfolio/css/variables.css):

```css
:root {
  /* Options from the 4x2 avatar sprite layout:
     - Navy Shirt:    0% 0%
     - White Shirt:   33.33% 0%
     - Black Shirt:   66.66% 0%
     - Light Blue:    100% 0%
     - Olive Green:   0% 100%
     - Maroon Shirt:  33.33% 100%
     - Beige Shirt:   66.66% 100%
     - Pink Shirt:    100% 100% (Default - matches the pink/mauve scheme)
  */
  --avatar-position: 100% 100%;
}
```

### 2. Contact Form Submission (Formspree)
The contact form is currently configured in **Sandbox Mode** (simulated sending with success banner). To direct messages to your own inbox:

1. Create a free form at [Formspree](https://formspree.io).
2. Copy your form ID (e.g. `https://formspree.io/f/xoq...`).
3. Replace the placeholder endpoint value inside [js/contact.js](file:///c:/Users/hp/OneDrive/Desktop/my%20portfolio/js/contact.js#L32):

```javascript
// Replace 'YOUR_FORMSPREE_ENDPOINT' with your actual endpoint URL
const endpoint = 'https://formspree.io/f/YOUR_FORM_ID';
```

---

## Deployment

### Vercel / Netlify / GitHub Pages
- This repository is ready to be linked directly to visual hosting providers. 
- Because there is no build step required, simply connect your GitHub repository and set the build directory to the root (`./`) with blank build commands.
- Verify that custom assets like `favicon.ico`, `robots.txt`, and `sitemap.xml` are correctly loaded in the base root directory.
