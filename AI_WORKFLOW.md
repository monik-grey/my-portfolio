# AI Build Workflow — Portfolio Website

This document describes the order of operations for the AI agent (Antigravity) to build the portfolio systematically and correctly.

---

## Phase 0 — Read & Extract (Start Here)

Before writing a single line of code, the agent must:

1. **Read `resume.pdf`** in the project folder — extract:
   - Full name
   - Professional title / tagline
   - Work experience (companies, roles, dates, descriptions)
   - Education (institutions, degrees, years)
   - Skills & technologies
   - Projects (names, descriptions, links if any)
   - Contact info (email, LinkedIn, GitHub)
   - Any personal bio or summary text

2. **Read `DESIGN.md`** — internalize the full design system (colors, fonts, spacing, components, motion)

3. **Read `ARCHITECTURE.md`** — understand file structure and code conventions

4. **Read `CONTENT.md`** — use the content guide to structure copy

5. **Confirm understanding** — list what was extracted before building

---

## Phase 1 — Foundation

**Step 1.1 — Project Scaffolding**
Create the full folder structure as defined in `ARCHITECTURE.md`. Create all files as empty placeholders first.

**Step 1.2 — CSS Variables**
Write `css/variables.css` — all custom properties exactly as specified in the design system. This is the single source of truth for all design tokens.

**Step 1.3 — Reset & Base**
Write `css/reset.css` — normalize, box-sizing, scroll behavior, base font.

**Step 1.4 — Typography**
Write `css/typography.css` — Google Fonts imports, type scale classes, heading styles.

---

## Phase 2 — HTML Structure

**Step 2.1 — index.html shell**
Build the full semantic HTML for all sections (nav, hero, about, skills, projects, experience, contact, footer). Use real content extracted from the PDF. No placeholder text like "Lorem ipsum" — every word is real.

**Step 2.2 — Data attributes**
Add `data-animate` and `data-delay` attributes to all elements that will animate in on scroll.

---

## Phase 3 — Styling (CSS)

Build CSS files in this order:

**Step 3.1 — `layout.css`** — container widths, grid system, section padding
**Step 3.2 — `components.css`** — nav, cards, buttons, tags, timeline, form
**Step 3.3 — `animations.css`** — keyframes (aurora float, fade-up), transition utilities
**Step 3.4 — `responsive.css`** — tablet (max-width: 768px) and mobile (max-width: 480px) breakpoints

### CSS Rules
- Never use inline styles
- Never hardcode hex values — always use CSS custom properties (e.g., `var(--color-accent)`)
- Check for specificity conflicts after writing each component
- Test padding/margin consistency between sections

---

## Phase 4 — JavaScript

**Step 4.1 — `animations.js`**
IntersectionObserver for scroll-triggered reveals. Elements with `data-animate` get class `.visible` when entering viewport.

**Step 4.2 — `nav.js`**
- Sticky header scroll behavior (`.scrolled` class toggle)
- Active link highlighting based on scroll position
- Mobile hamburger menu toggle

**Step 4.3 — `contact.js`**
Form validation + Formspree fetch submission + inline success/error feedback.

**Step 4.4 — `main.js`**
Initialize all modules. Export nothing to global scope except what's strictly necessary.

---

## Phase 5 — Content Population

Using data extracted from the PDF in Phase 0:

- Populate hero section with real name and title
- Write about section bio in first person, warm and professional
- List all skills with correct tech stack icons
- Build project cards with real project names, descriptions, tech tags
- Build experience timeline with real companies, roles, and dates
- Add real contact email and social links

---

## Phase 6 — Polish & QA

**Step 6.1 — Visual Review**
- Verify color consistency (no raw hex values in HTML/CSS outside variables.css)
- Verify font usage matches the type scale
- Check spacing rhythm between sections

**Step 6.2 — Responsive Check**
- Test layout at 1440px, 1024px, 768px, 375px
- Ensure no horizontal scroll on mobile
- Verify nav collapses correctly on mobile

**Step 6.3 — Accessibility**
- All images have `alt` text
- All interactive elements have visible focus states
- Animations respect `prefers-reduced-motion`
- Color contrast passes WCAG AA

**Step 6.4 — Performance**
- All images have `loading="lazy"` except hero avatar
- Fonts use `font-display: swap`
- No unused CSS

**Step 6.5 — SEO**
- `<title>`, `<meta description>`, Open Graph tags populated with real content
- `robots.txt` and `sitemap.xml` in place

---

## Phase 7 — Final Delivery

- All files saved and organized per the architecture
- `README.md` updated with deployment instructions
- Confirm: no Lorem ipsum, no placeholder colors, no broken links
- Build complete ✓

---

## Key Constraints for the Agent

| Rule | Detail |
|------|--------|
| **Real content only** | Extract everything from the PDF — no placeholder text |
| **Design system is law** | Every color, font, and spacing decision must reference the design tokens |
| **Vanilla only** | No React, Vue, Angular, Tailwind, Bootstrap — plain HTML/CSS/JS |
| **One CSS variable file** | All tokens in `variables.css`, referenced everywhere else |
| **Semantic HTML** | Use correct elements (`<nav>`, `<main>`, `<section>`, `<article>`, `<time>`) |
| **Mobile-first** | Write base styles for mobile, use `min-width` media queries |
| **No JS frameworks** | Vanilla ES6+ only |
