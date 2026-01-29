# CLAUDE.md - AI Assistant Guide

This document provides essential information for AI assistants working with this codebase.

## Project Overview

**Name:** ChallengeFunnelPro Agency Landing Page
**Purpose:** High-converting marketing landing page for a coaching funnel agency that helps coaches sell one-to-many through challenge funnels.
**Type:** Static marketing/landing page website

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.6 | React framework with App Router |
| React | 19.2.3 | UI library |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^4 | Utility-first styling |
| ESLint | ^9 | Code linting |

## Directory Structure

```
Lucas-/
├── src/
│   └── app/                    # Next.js App Router
│       ├── page.tsx            # Main landing page component
│       ├── layout.tsx          # Root layout with metadata
│       ├── globals.css         # Global styles & CSS variables
│       └── favicon.ico         # Site favicon
├── public/                     # Static assets (SVG icons)
├── package.json                # Dependencies and scripts
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── eslint.config.mjs           # ESLint flat config
├── postcss.config.mjs          # PostCSS configuration
└── .gitignore                  # Git ignore rules
```

## Quick Commands

```bash
# Development
npm run dev          # Start dev server (localhost:3000)

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## Code Conventions

### TypeScript
- **Strict mode enabled** - All TypeScript strict checks are enforced
- Use `@/*` path alias for imports from `./src/*`
- Prefer explicit types over `any`
- Target: ES2017

### Component Patterns
- **Client components** use `"use client"` directive at file top
- SVG icons defined as inline functional components
- Use functional components with TypeScript props interfaces
- Keep components in single files unless they grow large

### Styling Guidelines
- **Tailwind CSS 4** with utility classes
- Custom CSS variables defined in `globals.css`:
  - `--primary`: #f97316 (orange)
  - `--primary-dark`: #ea580c
  - `--secondary`: #1e293b (slate)
  - `--accent`: #fbbf24 (yellow)
- Custom utility classes:
  - `.gradient-text` - Orange-to-yellow gradient text
  - `.cta-button` - Primary CTA button with hover effects
  - `.card-hover` - Card lift animation on hover
  - `.pulse-glow` - Pulsing glow animation
  - `.animate-float` - Floating animation

### React Patterns
- Use `useState` for local component state (e.g., FAQ accordion)
- Inline SVG components for icons (no external icon libraries)
- Map over arrays for repetitive UI elements
- Destructure props in function parameters

## File-Specific Notes

### `src/app/page.tsx`
- Main landing page (~612 lines)
- Client component with interactive FAQ accordion
- Sections: Navigation, Hero, Problem, Solution, Results, How It Works, Testimonials, Target Audience, FAQ, Final CTA, Footer
- Placeholder booking URL: `#book-call` and `https://calendly.com`

### `src/app/layout.tsx`
- Root layout with SEO metadata
- Open Graph tags configured
- Uses system font stack

### `src/app/globals.css`
- Imports Tailwind CSS v4 via `@import "tailwindcss"`
- Uses `@theme inline` for CSS variable mapping
- Custom animations: `float` and `pulse-glow`

## ESLint Configuration
- Uses Next.js recommended rules
- Core Web Vitals rules enabled
- TypeScript rules enabled
- Ignores: `.next/**`, `out/**`, `build/**`, `next-env.d.ts`

## Development Guidelines

### When Adding New Sections
1. Follow existing section structure with consistent padding (`py-20 px-4 sm:px-6 lg:px-8`)
2. Use `max-w-7xl mx-auto` for content container
3. Include section label badge (`<p className="text-orange-500 font-semibold mb-4 uppercase tracking-wide">`)
4. Follow responsive patterns: mobile-first with `sm:`, `md:`, `lg:` breakpoints

### When Creating Components
1. Extract to separate file only if reused or exceeds ~100 lines
2. Add `"use client"` if using React hooks
3. Define inline SVG icons within the file
4. Use TypeScript interfaces for props

### Important Placeholders to Update
- Booking URL in `page.tsx`: Replace `#book-call` and `https://calendly.com` with actual booking link
- Testimonial data: Update with real client testimonials
- Statistics: Verify and update metrics

## Git Workflow

- Main development happens on feature branches prefixed with `claude/`
- Commit messages follow conventional format: `feat:`, `fix:`, `refactor:`, etc.
- Keep commits atomic and focused

## Environment Variables

No environment variables are currently required. If added:
- Store in `.env.local` (gitignored)
- Never commit secrets

## Performance Considerations

- Images should be optimized before adding to `/public`
- Use Next.js `Image` component for any future images
- Keep client-side JavaScript minimal (currently only FAQ accordion state)
- Leverage Tailwind's purging for minimal CSS bundle

## Deployment

The project is configured for Vercel deployment (standard Next.js deployment target). The `.vercel` directory is gitignored.

Build output:
- `.next/` - Development build cache
- `out/` - Static export (if used)
- `build/` - Production build
