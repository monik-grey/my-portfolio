# Design System — Portfolio Website

## Visual Identity

### Concept
**Refined Warmth meets Technical Precision.**
The palette draws from dusty rose and deep mauve — tones that feel confident and feminine without being loud. Against a near-black canvas, they read with quiet authority. The typography pairs a graceful serif display face with a geometric sans-serif for body text, signaling that this person is both creative and systematic.

The signature element: a **soft gradient aurora** — a blurred, ambient glow in mauve/rose that drifts behind the hero section. It feels alive without being distracting. Think: the glow of a screen late at night, focused, purposeful.

---

## Color Palette

| Name | Hex | Role |
|------|-----|------|
| **Midnight** | `#0D0D12` | Page background |
| **Deep Plum** | `#1A1025` | Card / section backgrounds |
| **Mauve Glow** | `#C084A8` | Primary accent, CTAs, highlights |
| **Dusty Rose** | `#E8A5C0` | Secondary accent, hover states |
| **Blush Mist** | `#F2D4E3` | Subtle borders, dividers |
| **Soft White** | `#F7F3F5` | Body text |
| **Muted Lavender** | `#9B8BAA` | Secondary text, captions |

### Usage Rules
- Background: always `#0D0D12` or `#1A1025`
- Primary accent (`#C084A8`) used sparingly — links, active states, key labels
- Text hierarchy: `#F7F3F5` (headings) → `#9B8BAA` (body/captions)
- Never use pure white `#FFFFFF` — always warm-tinted whites

---

## Typography

| Role | Typeface | Weight | Usage |
|------|----------|--------|-------|
| **Display** | `Playfair Display` | 700 | Hero name, section titles |
| **Body** | `Inter` | 400 / 500 | All body copy, descriptions |
| **Mono** | `JetBrains Mono` | 400 | Code snippets, tech tags, labels |

### Type Scale
```
Hero Name:     clamp(3rem, 8vw, 6rem)  — Playfair Display 700
Section Title: clamp(2rem, 4vw, 3rem)  — Playfair Display 700
Subheading:    1.25rem                 — Inter 500
Body:          1rem / 1.75            — Inter 400
Caption/Tag:   0.8125rem               — JetBrains Mono 400
```

---

## Layout System

### Grid
- Desktop: 12-column, `max-width: 1200px`, `gap: 2rem`
- Tablet: 8-column
- Mobile: 4-column, single stack

### Spacing Scale (rem)
`0.25 → 0.5 → 1 → 1.5 → 2 → 3 → 4 → 6 → 8 → 12`

### Border Radius
- Cards: `16px`
- Tags/Badges: `100px` (pill)
- Buttons: `8px`

---

## Sections (Page Structure)

```
┌─────────────────────────────────────────┐
│  NAV  — sticky, blur backdrop            │
├─────────────────────────────────────────┤
│  HERO — name, title, aurora glow, CTA   │
├─────────────────────────────────────────┤
│  ABOUT — short bio, photo, values       │
├─────────────────────────────────────────┤
│  SKILLS — tech stack icons + tags       │
├─────────────────────────────────────────┤
│  PROJECTS — card grid, case studies     │
├─────────────────────────────────────────┤
│  EXPERIENCE — timeline                  │
├─────────────────────────────────────────┤
│  CONTACT — form + social links          │
├─────────────────────────────────────────┤
│  FOOTER                                 │
└─────────────────────────────────────────┘
```

---

## Component Library

### Navigation
- Sticky, `backdrop-filter: blur(12px)`, subtle bottom border
- Logo left, links right
- Active link: mauve underline animation
- Mobile: hamburger → slide-in drawer

### Buttons
```css
Primary:   bg #C084A8, text #0D0D12, hover: bg #E8A5C0
Ghost:     border 1px #C084A8, text #C084A8, hover: fill
```

### Cards (Projects)
- Background `#1A1025`
- `border: 1px solid rgba(192, 132, 168, 0.15)`
- Hover: border brightens + subtle Y-lift (`translateY(-4px)`)
- Tech tags: pill shape, mono font, muted lavender

### Tags / Badges
```
background: rgba(192, 132, 168, 0.12)
color: #C084A8
border: 1px solid rgba(192, 132, 168, 0.25)
font: JetBrains Mono 0.8rem
padding: 0.25rem 0.75rem
border-radius: 100px
```

---

## Motion & Animation

| Element | Animation | Duration |
|---------|-----------|----------|
| Hero aurora | CSS keyframe float | 8s infinite ease-in-out |
| Section reveal | Fade up on scroll (IntersectionObserver) | 0.6s ease-out |
| Card hover | translateY(-4px) + border brighten | 0.2s ease |
| Nav links | Underline scale from left | 0.25s ease |
| Page load | Staggered fade-in for hero elements | 0.8s stagger 0.15s |

### Accessibility
- All animations respect `prefers-reduced-motion`
- Focus rings: `2px solid #C084A8`, `outline-offset: 3px`

---

## Signature Element — Aurora Glow

The hero section contains a blurred radial gradient orb that slowly shifts:

```css
.aurora {
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(
    ellipse at center,
    rgba(192, 132, 168, 0.25) 0%,
    rgba(232, 165, 192, 0.1) 40%,
    transparent 70%
  );
  filter: blur(60px);
  animation: float 8s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%       { transform: translate(30px, -20px) scale(1.05); }
  66%       { transform: translate(-20px, 10px) scale(0.95); }
}
```
