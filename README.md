# Pixelcraft Studio — Portfolio

A bold, animation-heavy portfolio website for **Pixelcraft Studio**, a web design & development studio. Built with React, Vite, GSAP, Framer Motion, and Lenis smooth scrolling.

## Features

- Jitter-inspired motion design: character text reveals, morphing shapes, scroll-triggered staggers, film grain, and a looping laptop "builds a website" animation
- Smooth scrolling via Lenis
- Scroll progress indicator (top bar + circular percentage)
- Fully responsive (mobile-first)
- Contact form with pre-filled email/WhatsApp links
- SEO-ready: Open Graph, Twitter cards, `robots.txt`, `sitemap.xml`
- Accessibility: reduced-motion support and visible focus states

## Tech Stack

- **React 19** + **Vite 8**
- **GSAP** (ScrollTrigger) + **Framer Motion**
- **Lenis** smooth scroll
- **lucide-react** icons

## Getting Started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build
npm run lint      # run oxlint
```

## Project Structure

```
src/
  components/       # Hero, Services, Projects, About, Contact, Footer, Navbar, LaptopAnimation, ScrollProgress
  utils/scroll.js   # shared smooth-scroll helper
  App.jsx           # layout + Lenis setup
  index.css         # design tokens (CSS variables), fonts, keyframes
public/
  projects/         # project logos
  robots.txt
  sitemap.xml
  og-image.png
```

## Deployment

The site builds to static files with relative asset paths (`base: './'`), so `dist/` can be deployed anywhere — Vercel, Netlify, or any static host.

## Contact

- Email: rootashfaq@gmail.com
- WhatsApp: +94 778 457 655
