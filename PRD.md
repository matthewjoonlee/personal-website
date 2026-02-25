# Product Requirements Document (PRD)

## Product Positioning
Matthew Lee personal website positioned as a **Hybrid Builder-Investor**. The site should communicate operator depth across products, capital, and market structure rather than a generic student portfolio.

## Visual Direction
- Institutional, intentional, and typography-led.
- Whitespace-heavy layout with restrained accents.
- Midnight blue system as the core identity.
- Minimal chrome with no loud UI patterns.

## Color System (Midnight Blue)
- Primary background: Midnight blue family.
- Secondary background: Slightly lifted midnight blue tone.
- Accent: Reserved blue used sparingly for interactive emphasis.
- Text: High-contrast primary and muted secondary tones.
- All values defined centrally in `styles/theme.ts`.
- No component-level hardcoded hex values.

## Typography System
- Hero/headings: Serif (`Playfair Display`).
- Body/UI text: Sans (`Inter`).
- Hierarchy must prioritize editorial readability and cadence.

## Core Architecture
- Stack: Next.js App Router + TypeScript + Tailwind + Framer Motion + next-themes.
- Content architecture must be data-driven from `data/projects.ts` and `data/reading.ts`.
- Component-driven folder structure with modular sections.
- Theme and motion values centralized in `styles/theme.ts` and `styles/motion.ts`.

## Navigation and Pages
- Routes: `/`, `/projects`, `/about`, `/reading`.
- Floating minimalist navbar with right-side theme toggle.
- Page transitions enabled between routes with subtle motion.

## Home Requirements
- Hero with headline "MATTHEW LEE" and positioning subheading.
- CTA buttons:
  - View Projects
  - Schedule 30-Min Conversation
- Calendar integration link: `https://calendar.app.google/38YmyFTWSh4t4CvbA`
- "Currently" section with specified four editorial bullet points.

## Projects Requirements
- Projects page order:
  1. SIBC grouped section (single parent header)
  2. Vensoc
  3. Ford
  4. NDVC
  5. Consulting Connect
- SIBC header and metadata:
  - "Student International Business Council (SIBC)"
  - "Tech Division Director | 2023-Present"
- SIBC child projects shown in chronological sequence with expandable cards:
  - Palantir (Fall 2025)
  - Deloitte AR (Spring 2025)
  - Amazon (Fall 2024)
  - Microsoft (Spring 2024)
  - Deloitte Retail AI (Fall 2023)
- Each project card includes:
  - Preview
  - Expand/collapse behavior
  - Structured sections: context, problem, insight, execution, outcome
  - Deck download CTA when `deckLink` exists

## About Requirements
- Short hybrid builder-investor bio.
- Interest areas list including stablecoins, fintech, prediction markets, market inefficiencies, arbitrage, deep-value, and Dodgers.
- Resume download from `/public/Lee-Matthew_Resume.pdf`.
- Contact links plus scheduling CTA.

## Reading Requirements
- Section groups:
  - Books
  - Essays & Websites
  - Podcasts
  - Markets & Tools
- Data source: `data/reading.ts`.
- Minimal grid with no images/logos.
- Non-expandable entries.

## Theme and Mode Requirements
- `next-themes` implementation with dark mode default.
- Light/dark toggle in navbar.
- Smooth mode transitions.
- All components inherit from centralized variables.

## Motion Requirements
- Motion source of truth: `styles/motion.ts`.
- Interaction style: subtle fade + slight translate only.
- Timing: 300-400ms.
- No bounce or flashy easing.

## File Upload Structure
- Resume: `public/Lee-Matthew_Resume.pdf`.
- Decks: `public/decks/sibc/*`.
- Deck links referenced from `data/projects.ts`.

## Non-Negotiables
- No gradients.
- No heavy cards.
- No flashy UI.
- No excessive drop shadows.
- Generous whitespace.
- Accent blue used sparingly.
- Typography-led layout.

## Living Documentation
- `PRD.md` and `progress.md` are living documents and must be updated as implementation evolves.
