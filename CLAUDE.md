# Aman Khurana Fitness — Design Rules

## Brand Identity
- Coach: Aman Khurana
- Niche: Premium fitness coaching
- Vibe: Dark, luxurious, premium, high-performance, masculine elegance

## Color Palette
- `--bg-primary: #0a0a0a` — Pure black (main background)
- `--bg-secondary: #111111` — Soft black (section backgrounds)
- `--bg-card: rgba(255,255,255,0.03)` — Glassmorphism card base
- `--gold: #C9A84C` — Primary gold accent
- `--gold-light: #F0C040` — Light gold (glows, highlights)
- `--gold-dark: #8B6914` — Dark gold (depth, gradients)
- `--white: #FFFFFF` — Text primary
- `--gray: #888888` — Text secondary
- `--border: rgba(201,168,76,0.2)` — Gold-tinted borders
- `--glow: rgba(201,168,76,0.15)` — Gold glow effect

## Typography
- Headings: `'Bebas Neue', sans-serif` — All caps, tight tracking
- Body: `'Barlow', sans-serif` — Weights 300, 400, 600, 700
- Import: Google Fonts

## Design Tokens
- `--radius: 12px` — Border radius for cards/buttons
- `--transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)` — Easing

## Components
- **Buttons**: `.btn-primary` (gold gradient), `.btn-outline` (gold border)
- **Cards**: `.glass` class — transparent card with backdrop blur + gold border
- **Section labels**: `.section-tag` — Bebas Neue uppercase gold label
- **Grids**: `.grid-2` (2-col), `.grid-3` (3-col), collapse to 1-col at 768px

## Animation
- Intersection Observer for scroll reveals (`[data-aos]` classes)
- GSAP with ScrollTrigger for premium motion
- Split text hero titles on desktop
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
1. **index.html** — Hero + Services preview + Stats + Testimonials + CTA
2. **services.html** — 1-on-1 Coaching, Nutrition, Online Coaching cards
3. **about.html** — Coach story, credentials, philosophy
4. **ebooks.html** — Book catalog with cover cards
5. **transformations.html** — Before/after gallery grid
6. **contact.html** — Form + social links + map
