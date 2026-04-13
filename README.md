# Apex Institute Landing Page

A modern, responsive landing page for a private institute/college.

## Tech Stack
- **React.js** (v18)
- **Tailwind CSS** (v3)
- **Lucide React** (icons)

## Project Structure
```
src/
├── App.jsx                        # Root component
├── index.js                       # Entry point
├── index.css                      # Global styles + Tailwind
├── data/
│   └── siteData.js                # All site content/data
└── components/
    ├── sections/                  # Page sections
    │   ├── Hero.jsx
    │   ├── About.jsx
    │   ├── Courses.jsx
    │   ├── Faculty.jsx
    │   ├── WhyChooseUs.jsx
    │   ├── Placements.jsx
    │   ├── Testimonials.jsx
    │   ├── Gallery.jsx
    │   └── AdmissionForm.jsx
    └── ui/                        # Reusable UI components
        ├── Navbar.jsx
        ├── Footer.jsx
        ├── SectionTitle.jsx
        ├── ScrollToTop.jsx
        └── useScrollAnimation.js
```

## Getting Started
```bash
npm install
npm start
```

## Responsive Breakpoints
- Mobile: 375px
- Tablet: 1024px
- Desktop: 1440px

## Sections Included
1. Hero — Full-screen with CTA and floating card
2. About Us — Story, achievements, count-up stats
3. Courses — 6 programs with details
4. Faculty — 4 expert faculty cards
5. Why Choose Us — 6 key differentiators
6. Placement Stats — Charts, recruiters, highlights
7. Testimonials — Slider with alumni quotes
8. Gallery — 6 campus photos with lightbox
9. Admission Form — Validated form with success state
10. Footer — Links, contact, social media
