# Aman Khurana Fitness — Design Rules

## Brand Identity
- Coach: Aman Khurana
- Niche: Premium fitness coaching
- Vibe: Dark, luxurious, premium, high-performance, masculine elegance

## Color Palette
- `--accent: #E8501A` — Orange-red accent (buttons, glass card borders, lifts from black)
- `--bg-primary: #0a0a0a` — Pure black (main background)
- `--bg-secondary: #111111` — Soft black (section backgrounds)
- `--bg-card: rgba(255,184,0,0.05)` — Glassmorphism card base
- `--gold: #FFB800` — Primary gold accent (bright, vibrant)
- `--gold-light: #FFD200` — Light gold (glows, highlights)
- `--gold-dark: #B28000` — Dark gold (depth, gradients)
- `--white: #FFFFFF` — Text primary
- `--gray: #999999` — Text secondary
- `--gray-light: #CCCCCC` — Text muted white
- `--border: rgba(255,184,0,0.25)` — Gold-tinted borders
- `--glow: rgba(255,184,0,0.15)` — Gold glow effect

## Typography
- Headings: `'Bebas Neue', sans-serif` — All caps, tight tracking
- Body: `'Barlow', sans-serif` — Weights 300, 400, 600, 700
- Import: Google Fonts

## Design Tokens
- `--radius: 12px` — Border radius for cards/buttons
- `--transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)` — Easing

## Components
- **Buttons**: `.btn-primary` (gold bg), `.btn-outline` (gold border)
- **Cards**: `.glass` class — transparent card with backdrop blur + gold border
- **Section labels**: `.section-tag` — Bebas Neue uppercase gold label
- **Grids**: `.grid-2` (2-col), `.grid-3` (3-col), collapse to 1-col at 768px
- **Hero Split**: `.hero-split-grid` (7fr/5fr), `.hero-heading`, `.hero-gradient-text` (#D4AF37→#A0812E), `.glass-stats-card`, `.hero-trust-badge`
- **Stats Card**: `.glass-stats-card` — glass card with orange-red accent (#E8501A) border + shadow (elevates it from black), `.stats-card-header` (icon + big number + label), `.stats-results` (3-column grid of `.stats-result-item` with orange-red `.result-num` / label)

## Animation
- Intersection Observer for scroll reveals (`[data-aos]` classes)
- GSAP with ScrollTrigger for premium motion
- Timeline-based hero entrance: heading → description → buttons → trust badges (staggered left col), stats card slides in from right, result items stagger up
- Counter animations for stats
- Gold line reveal animations
- Mobile: simpler fade transitions

## Layout
- `.container` max-width: 1200px, padding 0 1.5rem
- `.section` vertical padding: 6rem (desktop), 4rem (mobile)
- Sticky header with scroll hide/show
- Full-bleed hero sections with overlay

## File Structure
```
aman-coach/
├── index.html
├── services.html
├── about.html
├── ebooks.html
├── transformations.html
├── contact.html
├── css/
│   ├── style.css
│   └── animations.css
├── js/
│   ├── main.js
│   └── animations.js
├── images/
│   └── placeholders/
└── CLAUDE.md
```

## Page Plan
1. **index.html** — Split hero (7/5 grid, heading + short description + 2 CTAs + trust badges left, glass stats card right) + Diagnostic tools + Instagram feed + Final CTA
2. **services.html** — Page hero (gold underline, GSAP text reveal) + 6 alternating service sections (01 Online Training, 02 Fat Loss, 03 Muscle Building, 04 Contest Prep, 05 Antenatal/Postnatal, 06 On-Call Consultation) — each with large number, bullets, CTA — GSAP alternating slide-in + number count-up
3. **about.html** — Page hero (gold line, GSAP) + 3 story sections (alternating text/photo: "Almost 2 Decades", "Journey Born From Personal Transformation", "Education Never Stops") + 14 cert badge cards grid (gold badge icons, stagger pop-in) + 4 membership cards (IHFA, IAOTH, Victor Black, Stanford)
4. **ebooks.html** — Book catalog with cover cards
5. **transformations.html** — Before/after gallery grid
6. **contact.html** — Form + social links + map
