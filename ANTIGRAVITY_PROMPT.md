# Antigravity Build Prompt — Portfolio Website

---

## Your Mission

You are building a **complete, production-ready personal portfolio website** for me using **HTML, CSS, and vanilla JavaScript only** — no frameworks, no libraries except Google Fonts and Lucide Icons.

Before you write a single line of code, read my PDF résumé (included in this project folder) and extract all real information about me. Every word on this website must come from that document — no placeholders, no Lorem ipsum, no invented content.

---

## Step 1 — Read the PDF First

There is a PDF file in this project folder. Open it and extract:

- My full name
- My professional title / what I do
- My location
- My email address and social links (LinkedIn, GitHub, etc.)
- My professional summary or bio
- All work experience (company, role, dates, key responsibilities)
- All education (institution, degree, graduation year)
- All skills and technologies I know
- All projects I have worked on (name, description, technologies used, links)
- Any certifications, awards, or achievements
- Any interests or hobbies mentioned

List everything you extracted before starting to code. Confirm you have enough to build all sections.

---

## Step 2 — Design System (Follow Exactly)

Use this design system — do not deviate from it.

### Colors
```css
--color-bg:          #0D0D12;    /* Page background */
--color-surface:     #1A1025;    /* Cards, nav, sections */
--color-accent:      #C084A8;    /* Primary: CTA buttons, active links, highlights */
--color-accent-soft: #E8A5C0;    /* Hover states, secondary accents */
--color-border:      rgba(192, 132, 168, 0.15);   /* Subtle borders */
--color-text:        #F7F3F5;    /* All headings and primary text */
--color-text-muted:  #9B8BAA;    /* Body copy, captions, labels */
```

All colors must be defined as CSS custom properties in `css/variables.css`. Never hardcode hex values anywhere else in the codebase.

### Fonts
- **Display:** `Playfair Display` (Google Fonts) — hero name, section headings
- **Body:** `Inter` (Google Fonts) — all body copy, descriptions, nav
- **Mono:** `JetBrains Mono` (Google Fonts) — tech skill tags, code labels

### Type Scale
```
Hero name:      clamp(3rem, 8vw, 6rem) — Playfair Display 700
Section title:  clamp(2rem, 4vw, 3rem) — Playfair Display 700
Subheading:     1.25rem — Inter 500
Body:           1rem / line-height 1.75 — Inter 400
Tag/Caption:    0.8125rem — JetBrains Mono 400
```

### Spacing & Radius
```
Spacing scale: 0.25, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12 rem
Card radius:   16px
Pill radius:   100px
Button radius: 8px
```

---

## Step 3 — File Structure

Create this exact folder structure:

```
portfolio/
├── index.html
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── typography.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── animations.js
│   ├── nav.js
│   └── contact.js
├── assets/
│   ├── images/
│   │   ├── avatar.jpg       ← placeholder if I haven't provided a photo
│   │   └── projects/
│   └── resume/
│       └── resume.pdf
├── favicon.ico
└── README.md
```

---

## Step 4 — Page Sections

Build all of these sections inside a single `index.html` page:

### Navigation (sticky)
- Logo: my first name or initials, left-aligned
- Links: About · Skills · Projects · Experience · Contact
- Sticky with `backdrop-filter: blur(12px)` and a faint bottom border
- On scroll > 50px, add a `.scrolled` class that darkens the background slightly
- Mobile: hamburger icon that opens a full-width slide-in menu

### Hero Section
- My full name in large Playfair Display
- My professional title beneath it
- A 1–2 sentence hook about what I do (written in my voice, first person)
- Two buttons: "View My Work" (scrolls to projects) + "Download Resume" (links to PDF)
- **Signature element — Aurora Glow:** A large blurred radial gradient orb in mauve/rose that floats with a slow CSS animation. Place it behind the text, positioned absolutely. Use this CSS:

```css
.aurora {
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(ellipse at center,
    rgba(192, 132, 168, 0.25) 0%,
    rgba(232, 165, 192, 0.1) 40%,
    transparent 70%
  );
  filter: blur(60px);
  animation: float 8s ease-in-out infinite;
  pointer-events: none;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%       { transform: translate(30px, -20px) scale(1.05); }
  66%       { transform: translate(-20px, 10px) scale(0.95); }
}
```

### About Section
- My photo (left on desktop, top on mobile) — use a placeholder circle with my initials if no photo is available
- Section heading: "About Me"
- 2–3 paragraphs written from the extracted bio/summary, first person, warm and human
- 3–4 trait cards (small rounded cards with an icon and a label like "Detail-Oriented", "Problem Solver")

### Skills Section
- Section heading: "What I Work With"
- Organize skills into logical groups (Frontend, Backend, Tools, etc.)
- Each skill is a pill-shaped tag using JetBrains Mono, styled like:
```css
.tag {
  background: rgba(192, 132, 168, 0.12);
  color: #C084A8;
  border: 1px solid rgba(192, 132, 168, 0.25);
  border-radius: 100px;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  padding: 0.3rem 0.85rem;
}
```

### Projects Section
- Section heading: "Work I'm Proud Of"
- Grid of project cards (2 columns on desktop, 1 on mobile)
- Each card: project name, 1–2 line description, tech tags, a "View Project →" link
- Card style:
  - Background: `var(--color-surface)`
  - Border: `1px solid var(--color-border)`
  - Hover: border brightens to `rgba(192, 132, 168, 0.4)` + `transform: translateY(-4px)`
  - Transition: `0.2s ease`

### Experience Section
- Section heading: "Experience"
- Vertical timeline layout
- Most recent first
- Each entry: date range, job title, company, 2–3 bullet points
- If there's limited work experience, include education in the same timeline
- Timeline line: a 1px vertical line in `var(--color-accent)` at 30% opacity

### Contact Section
- Section heading: "Let's Work Together"
- Short 1–2 sentence invitation
- Contact form with fields: Name, Email, Message, and a Send button
- Below the form: social links (GitHub, LinkedIn, email) as icon + label pairs
- Form submits via `fetch()` to Formspree — leave the endpoint URL as `YOUR_FORMSPREE_ENDPOINT` for me to fill in
- Show inline success/error feedback without page reload

### Footer
- My name + role
- "Built with purpose © [current year]"
- Quick navigation links

---

## Step 5 — JavaScript Behavior

### Scroll Animations
Use `IntersectionObserver` to trigger `.visible` class on elements with `data-animate="true"` as they enter the viewport. Elements start with `opacity: 0; transform: translateY(24px)` and transition to `opacity: 1; transform: translateY(0)` over 0.6s. Support stagger via `data-delay="0.1"` (in seconds).

### Active Nav Link
As the user scrolls, highlight the nav link whose corresponding section is currently in view.

### Mobile Navigation
Hamburger button toggles a class on the nav that shows/hides the mobile menu. Clicking any nav link closes the menu.

---

## Step 6 — Quality Rules

You must follow every one of these rules without exception:

1. **Real content only** — every word extracted from my PDF, no invented text
2. **All CSS tokens from `variables.css`** — no hardcoded hex values elsewhere
3. **Semantic HTML** — use `<nav>`, `<main>`, `<section>`, `<article>`, `<time>` correctly
4. **All images** have descriptive `alt` attributes
5. **All animations** respect `prefers-reduced-motion`:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
   }
   ```
6. **Focus styles** — all interactive elements have `outline: 2px solid var(--color-accent); outline-offset: 3px;` on focus
7. **No Lorem ipsum, no placeholder text**
8. **Mobile-first CSS** — base styles for mobile, `min-width` media queries for larger screens
9. **Google Fonts** with `preconnect` and `font-display: swap`
10. **Images below the fold** have `loading="lazy"`

---

## Step 7 — Final Checklist Before Done

Before calling this complete, confirm:

- [ ] PDF was read and all content extracted
- [ ] All 7 sections are built with real content
- [ ] Aurora glow animation is working in the hero
- [ ] Nav is sticky and highlights active section on scroll
- [ ] Mobile menu opens and closes correctly
- [ ] Scroll-reveal animations trigger correctly
- [ ] Contact form validates and submits with feedback
- [ ] No hardcoded hex values outside `variables.css`
- [ ] No horizontal scroll on mobile (375px)
- [ ] All images have alt text
- [ ] `prefers-reduced-motion` is respected
- [ ] Resume PDF links correctly
- [ ] README.md has deployment instructions

---

## Important Notes

- My résumé PDF is in the project folder — read it first, before anything else
- If something in the PDF is unclear, make a reasonable professional assumption and note it
- This is my professional face to the world — make it beautiful, fast, and true to who I am
- The design is dark, elegant, and feminine — mauve and rose on near-black. Stick to it.
- When in doubt: simpler is better. Clean execution beats overengineered complexity.

**Now begin. Start by reading the PDF.**
