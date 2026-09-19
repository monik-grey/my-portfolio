# Content Guide — Portfolio Website

This document defines the copy strategy and content structure for each section. The AI agent must extract real data from `resume.pdf` and fit it into these templates.

---

## Voice & Tone

- **Confident, not arrogant** — state skills and achievements plainly; let the work speak
- **Warm, not casual** — professional but human; avoid stiff corporate language
- **Precise, not verbose** — every sentence earns its place; cut filler
- **First person** — "I build", "I designed", "I led" — never passive voice

---

## Section-by-Section Guide

### 1. Hero Section

```
[First Name]                          ← Large display, Playfair Display
[Professional Title / Tagline]        ← Subtitle, Inter 500
[2-line bio hook]                     ← One punchy sentence about what you do + for whom
[CTA Button: "View My Work"]          ← Scrolls to #projects
[CTA Ghost: "Download Resume"]        ← Links to assets/resume/resume.pdf
```

**Example tagline patterns:**
- "Full-Stack Developer · Building digital products that matter."
- "UI/UX Designer · Crafting interfaces people actually enjoy using."
- "Data Analyst · Turning numbers into decisions."

The tagline should come directly from the person's professional identity in the PDF.

---

### 2. About Section

Structure:
- **Photo** (left or top on mobile)
- **Heading:** "About Me" or "[First Name]'s Story"
- **2–3 paragraphs** of bio extracted and refined from the PDF summary/objective
- **3–4 trait cards** (short labels like "Problem Solver", "Detail-Oriented", "Team Player", "Lifelong Learner")

Bio paragraph structure:
1. Who you are + your professional focus
2. What drives you / your working style or values
3. Fun/human line — hobby, interest, or aspiration (makes the portfolio memorable)

---

### 3. Skills Section

**Heading:** "What I Work With" or "Tech & Tools"

Group skills into categories extracted from the PDF:

```
Frontend:  [list technologies]
Backend:   [list technologies]
Tools:     [list tools — Git, Figma, VS Code, etc.]
Other:     [any domain-specific skills]
```

Each skill renders as a pill tag (JetBrains Mono, mauve accent style).

---

### 4. Projects Section

**Heading:** "Work I'm Proud Of"

For each project (extract from PDF, aim for 3–6 projects):

```
Project Card:
├── [Project Name]                    ← Bold, Playfair Display
├── [1–2 line description]            ← What it does, who it's for
├── [Tech tags]                       ← Pill tags, e.g. React · Node.js · MongoDB
├── [View Project →]                  ← External link or GitHub
└── [Screenshot / placeholder image]
```

If the PDF doesn't have enough projects, include academic or personal projects.

**Descriptions should answer:** What problem did this solve? What did you specifically build?

---

### 5. Experience Section

**Heading:** "Experience" or "My Journey"

Timeline format (most recent first):

```
[Year Range]  |  [Job Title]
               [Company Name]
               [2–3 bullet points: key responsibilities + achievements]
               Achievements use numbers where possible: "Reduced load time by 40%"
```

If experience is limited, combine with **Education** in the same timeline:

```
[Year]  |  [Degree/Certification]
           [Institution]
           [Notable achievement or specialization]
```

---

### 6. Contact Section

**Heading:** "Let's Work Together" or "Get In Touch"

- Short 1–2 sentence invitation: "Whether you have a project in mind or just want to connect — my inbox is always open."
- **Contact form:** Name, Email, Message, Send button
- **Social links:** GitHub · LinkedIn · Twitter/X · Email (icons + text labels)

---

## SEO Copy

```
Page Title:     [Name] | [Role] — Portfolio
Meta Desc:      [Name] is a [Role] based in [Location] specializing in [top 2–3 skills].
                Explore projects, experience, and get in touch.
OG Title:       [Name] | Portfolio
OG Description: Same as meta description
```

---

## Content Extraction Checklist

When reading the PDF, extract and note:

- [ ] Full name
- [ ] Current job title or desired title
- [ ] Location (city, country)
- [ ] Email address
- [ ] LinkedIn URL
- [ ] GitHub URL
- [ ] Professional summary / objective paragraph
- [ ] Work experience entries (company, role, dates, bullets)
- [ ] Education entries (institution, degree, year)
- [ ] Skills list (all technologies and tools)
- [ ] Projects (name, description, tech used, link)
- [ ] Any certifications or awards
- [ ] Any personal interests/hobbies (for About section personality)
