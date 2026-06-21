# AI & Data Solutions Engineer — Portfolio

A modern, premium portfolio for a freelance **AI & Data Solutions Engineer**, built to attract startups, e-commerce brands and SMBs looking for machine learning, analytics and BI solutions.

## Tech Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** (custom theme, glassmorphism, gradients)
- **Framer Motion** (scroll reveals, page loader, micro-interactions)
- **next-themes** (dark / light mode)
- **lucide-react** (icons)

## Features

- SaaS-style premium design, mobile-first responsive
- Smooth scrolling navigation + scroll progress bar
- Animated hero with floating dashboard visual
- Dark / light mode with system preference
- SEO optimized: metadata, Open Graph, JSON-LD, sitemap & robots
- Reusable component architecture

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm start        # serve production build
```

## Project Structure

```
app/                  # App Router: layout, page, globals, sitemap, robots
components/
  layout/             # Navbar, Footer
  providers/          # ThemeProvider
  sections/           # Hero, About, Services, Projects, Skills, WhyMe, Contact
  ui/                 # Section, Button, Reveal, ThemeToggle, AnimatedBackground, ...
lib/                  # site config, content data, utils
```

## Customizing

- **Brand / contact / socials:** `lib/site.ts`
- **Services, projects, skills, copy:** `lib/content.ts`
- **Theme colors & animations:** `tailwind.config.ts`

> The contact form opens a prefilled draft in the visitor's email client. Wire it to an API route or form service (e.g. Resend, Formspree) for direct delivery.
