# Aman Khurana Fitness Website Brief

## Project Overview
Premium fitness coaching website for Aman Khurana, targeting high-end clients seeking transformation through fitness and nutrition coaching.

## Brand Identity
- Coach: Aman Khurana
- Niche: Premium fitness coaching
- Vibe: Dark, luxurious, premium, high-performance, masculine elegance

## Target Audience
- Individuals seeking premium fitness transformation
- Competitive athletes (bodybuilding, contest prep)
- High-net-worth clients valuing exclusive coaching
- Both online and local (Chandigarh) clientele

## Core Services
1. Online Coaching - Global training & nutrition plans
2. Contest Prep - Stage preparation for competitions
3. Diet & Nutrition - Science-backed meal planning
4. Specialized programs: Fat Loss, Muscle Building, Antenatal/Postnatal, On-Call Consultation

## Design Requirements (from CLAUDE.md)
### Color Palette
- Primary black: #0a0a0a
- Secondary black: #111111
- Glassmorphism: rgba(255,255,255,0.03)
- Gold accents: #C9A84C (primary), #F0C040 (light), #8B6914 (dark)
- Text: #FFFFFF (primary), #888888 (secondary)
- Borders: rgba(201,168,76,0.2)
- Glow: rgba(201,168,76,0.15)

### Typography
- Headings: 'Bebas Neue', sans-serif (all caps, tight tracking)
- Body: 'Barlow', sans-serif (weights 300, 400, 600, 700)
- Import: Google Fonts

### Design Tokens
- Border radius: 12px
- Transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)

### Key Components
- Buttons: .btn-primary (gold gradient), .btn-outline (gold border)
- Cards: .glass class (transparent with backdrop blur + gold border)
- Section labels: .section-tag (Bebas Neue uppercase gold label)
- Grids: .grid-2 (2-col), .grid-3 (3-col), responsive to 1-col at 768px

### Animation Requirements
- Intersection Observer for scroll reveals ([data-aos] classes)
- GSAP with ScrollTrigger for premium motion
- Split text hero titles on desktop
- Counter animations for stats
- Gold line reveal animations
- Mobile: simpler fade transitions

### Layout Specifications
- Container max-width: 1200px, padding 0 1.5rem
- Section vertical padding: 6rem (desktop), 4rem (mobile)
- Sticky header with scroll hide/show
- Full-bleed hero sections with overlay

## Pages to Implement
1. index.html - Home page with hero, stats, services preview, transformations teaser, testimonials, final CTA
2. services.html - Detailed service offerings
3. about.html - Coach story, certifications, memberships
4. ebooks.html - Book catalog
5. transformations.html - Before/after gallery
6. contact.html - Form, social links, map

## Technical Structure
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

## Success Criteria
- Luxurious, premium aesthetic matching brand guidelines
- Smooth animations and micro-interactions
- Responsive design across all device sizes
- Fast loading performance
- Clear conversion paths (consultation booking, WhatsApp contact)
- Accessibility compliance
- SEO-friendly structure