# Muhammad Hamza Khan — Portfolio

Personal portfolio website of **Muhammad Hamza Khan**, a Full-Stack Developer
(Frontend-Focused) working with React.js, Next.js and WordPress — 50+ web
projects across real estate, SaaS and e-commerce.

## Features

- Single-page portfolio: hero, about/what I do, experience, skills,
  selected projects and contact
- Featured Next.js applications with live demo and source-code links
- SEO metadata with Open Graph and Twitter cards, a canonical URL,
  generated `/sitemap.xml` and `/robots.txt`, and schema.org Person
  JSON-LD linking the GitHub and LinkedIn profiles (`lib/site.js`)
- Accessible by default: skip link, semantic landmarks, labelled navigation,
  visible focus states and reduced-motion support
- Fully responsive, hand-written CSS (no UI framework)
- 3D-feel animations with zero animation libraries: scroll-reveal
  entrances (IntersectionObserver, staggered cards), 3D tilt + glare on
  project cards, layered hero depth with floating gradient orbs, a
  perspective grid floor and subtle mouse parallax, an animated skills
  marquee and gradient accents — all disabled under
  `prefers-reduced-motion`, and content stays visible if JS fails
- Optimized hero photo via `next/image`

## Tech stack

- **Next.js 15** (App Router) and **React 19**, plain JavaScript
- Hand-written CSS in `app/globals.css`
- Content centralized in `lib/data.js` — update copy, skills and projects
  in one place

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # unit tests (node:test, no extra dependencies)
npm run build   # production build
npm start       # serve the production build
```

Requires Node.js 20+.

## Project structure

```text
hamza-khan-portfolio/
├── app/
│   ├── layout.js       # metadata, header/footer shell
│   ├── page.js         # hero, about, experience, skills, projects, contact
│   ├── globals.css     # all styling
│   ├── sitemap.js      # generated /sitemap.xml
│   ├── robots.js       # generated /robots.txt
│   └── not-found.js
├── components/
│   ├── Header.js       # sticky nav
│   ├── Footer.js
│   └── ProjectCard.js
├── lib/
│   ├── data.js         # profile, services, experience, skills, projects
│   └── site.js         # canonical URL, sitemap/robots/JSON-LD builders
├── tests/
│   └── seo.test.js     # SEO helper unit tests
└── public/
    └── images/hero.jpg
```

## Author

- GitHub: [github.com/hamza31202](https://github.com/hamza31202)
- LinkedIn: [Muhammad Hamza Khan](https://www.linkedin.com/in/hamza-khan-fullstack-developer/)
- Email: hamza.yousaf8871@gmail.com
