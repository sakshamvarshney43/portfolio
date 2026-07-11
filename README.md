# Saksham Varshney — Portfolio

A personal portfolio built with React and Vite, showcasing projects, skills, and GitHub activity. Fully static — no backend, no serverless functions, no database — so it deploys to Vercel as a plain frontend build.

## Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- React Router
- next-themes

## What It Includes

- Home page with hero, skills, featured projects, GitHub activity, and a quote section
- Dedicated pages for `projects` and `contact`
- Detail routes for individual projects
- Theme switching with system, light, and dark support
- Smooth scrolling and motion-driven section reveals

## Routes

- `/` home
- `/projects` all projects
- `/projects/:slug` project detail
- `/contact` contact page

## Local Development

### Prerequisites

- [Bun](https://bun.sh) (or Node.js + npm)

### Setup

```bash
bun install
bun run dev
```

Or with npm:

```bash
npm install
npm run dev
```

### Build for production

```bash
bun run build
```

The production build is a static `dist/` folder — deploy it as-is to Vercel, Netlify, or any static host.

## Project Structure

- `src/components/` reusable UI and section components
- `src/pages/` route-level pages
- `src/data/` portfolio content — projects, socials, tech, quotes
- `src/lib/` shared utilities
- `public/` static assets (images, icons, resume PDF, music)

## Notes

- Most of the page content is data-driven — updating `src/data/*` changes the public portfolio content without touching layout code.
- Update `src/data/projects.ts` with real live-demo links as projects get deployed; placeholders currently point to the GitHub profile.
