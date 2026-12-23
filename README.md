<div align="center">

<img src="public/alluri-akshay-sapphire.jpg" alt="Alluri Akshay — Software Developer Portfolio in Midnight Sapphire" width="840" />

<h1>Alluri Akshay — Portfolio</h1>

<p>
  Personal software developer portfolio showcasing responsive React applications, browser automation work, experience, skills, education, and certifications.
</p>

<p>
  <a href="https://alluri-akshay.vercel.app/"><img src="https://img.shields.io/badge/Live-Portfolio-4056a7?style=flat-square" alt="Live Portfolio" /></a>
  <img src="https://img.shields.io/badge/React-19-202a3d?style=flat-square&logo=react&logoColor=61dafb" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-202a3d?style=flat-square&logo=typescript&logoColor=3178c6" alt="TypeScript 5.9" />
  <img src="https://img.shields.io/badge/Vite-8-202a3d?style=flat-square&logo=vite&logoColor=646cff" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-202a3d?style=flat-square&logo=tailwindcss&logoColor=06b6d4" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A522.13-202a3d?style=flat-square&logo=node.js&logoColor=5fa04e" alt="Node.js 22.13 or later" />
</p>

<p>
  <a href="https://alluri-akshay.vercel.app/"><strong>Live Site</strong></a> ·
  <a href="https://alluri-akshay.vercel.app/Alluri_Sri_Akshay_Satya_Srinivas_Resume.pdf">Resume</a> ·
  <a href="https://github.com/alluri-akshay">GitHub</a> ·
  <a href="https://www.linkedin.com/in/sri-akshay-satya-srinivas-alluri">LinkedIn</a> ·
  <a href="mailto:alluriakshay878@gmail.com">Email</a>
</p>

</div>

---

## Overview

Built with the **Midnight Sapphire** design system, this portfolio brings together selected frontend projects, internship experience at **SuperCommands**, technical skills, academic background, certifications, and direct contact actions in a single server-rendered web application.

It is powered by **React 19**, **TypeScript**, and **Vinext** (Next.js-compatible App Router running on Vite 8), with deployment adapters for **Vercel** and **Cloudflare Workers**, plus an optional static export script.

## Key Features

- **Midnight Sapphire Theme System** — Light and dark modes with pre-paint initialization (`localStorage`), saved preferences, and system color-scheme detection to prevent flash of unstyled content.
- **Interactive AA Vector Robot** — Lightweight, inline SVG character with pointer tracking, animated waving greeting, and replay control — zero WebGL or external model downloads required.
- **Responsive Navigation & Layout** — Adapts smoothly across mobile, tablet, and desktop viewports with a floating section navigation bar and dedicated mobile menu.
- **Complete Portfolio Content** — Featured project previews with technology stacks and links, SuperCommands internship highlights, grouped technical skills, education timeline, and certifications.
- **Direct Contact & Resume Access** — One-click email copy, `mailto:` link, and downloadable PDF resume served directly from `public/`.
- **SEO & Social Sharing** — Canonical URLs, dynamic Open Graph / X Card metadata, `robots.txt`, `sitemap.xml`, and JSON-LD structured data (`Person`, `ProfilePage`, `WebSite`).
- **Accessibility & Motion** — Semantic landmarks, skip-to-content link, keyboard-friendly focus handling, and `prefers-reduced-motion` support across page reveals and transitions.

## Featured Projects

<table>
  <thead>
    <tr>
      <th width="250">Preview</th>
      <th>Project</th>
      <th>Stack</th>
      <th width="130">Links</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <img src="public/projects/career-nexus.jpg" alt="Career Nexus homepage preview" width="230" />
      </td>
      <td>
        <strong>Career Nexus</strong><br />
        Role-based placement management dashboards connecting students, placement officers, and recruiters through reusable React components and responsive workflows.
      </td>
      <td>React.js, Tailwind CSS, Role-based UI</td>
      <td>
        <a href="https://careernexusio.vercel.app/">Live Demo</a><br />
        <a href="https://github.com/CareerNexus-Platform/CareerNexus-Frontend">Source Code</a>
      </td>
    </tr>
    <tr>
      <td>
        <img src="public/projects/auto-auth-landing-concept.jpg" alt="Auto Auth landing-page concept preview" width="230" />
      </td>
      <td>
        <strong>Auto Auth</strong><br />
        Healthcare authorization frontend featuring guided multi-step forms, automated prefill, real-time validation, loading states, and submission feedback.
      </td>
      <td>React.js, Form validation, State management</td>
      <td>
        <a href="https://github.com/IntelliAgents-AutoAuth/frontend">Source Code</a>
      </td>
    </tr>
    <tr>
      <td>
        <img src="public/projects/burger-hut.jpg" alt="Burger Hut homepage preview" width="230" />
      </td>
      <td>
        <strong>Burger Hut</strong><br />
        Responsive food-ordering interface with a browsable menu, React Router navigation, and a persistent client-side cart backed by <code>localStorage</code>.
      </td>
      <td>React.js, React Router, localStorage, Vercel</td>
      <td>
        <a href="https://burgerhut-gamma.vercel.app/">Live Demo</a><br />
        <a href="https://github.com/alluri-akshay/Burger-Hut">Source Code</a>
      </td>
    </tr>
  </tbody>
</table>

> **Note:** Previews for **Career Nexus** and **Burger Hut** are captured from their live deployments. **Auto Auth** uses an illustrative landing-page concept based on its documented workflow.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework & Routing** | React 19, TypeScript 5.9, Vinext (Next-compatible App Router), Vite 8 |
| **Styling & Typography** | Tailwind CSS 4, CSS Modules, CSS custom properties, self-hosted Manrope Variable |
| **Motion & Graphics** | Motion 14, Lucide React icons, custom inline SVG artwork |
| **Deployment** | Vercel (`nitro` adapter), Cloudflare Workers (`@cloudflare/vite-plugin`), static export |
| **Testing & Quality** | Node.js built-in test runner (`node:test`), TypeScript, ESLint 9 |

## Getting Started

### Prerequisites

- **Node.js** `22.13.0` or later
- **npm** (bundled with Node.js)

### Local Development

```sh
git clone https://github.com/alluri-akshay/portfolio.git
cd portfolio
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser (or the URL printed by the dev server).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite/Vinext development server. |
| `npm run build` | Build the production bundle (uses Vercel adapter when `VERCEL=1`, Cloudflare otherwise). |
| `npm run start` | Preview the built production application locally. |
| `npm run build:static` | Export a standalone static site to `out/` with fallback redirects. |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`). |
| `npm run lint` | Lint the codebase with ESLint. |
| `npm run test:theme` | Run unit tests for theme initialization and preference handling. |
| `npm run test:dev` | Run integration checks against a running dev server (defaults to port `3000`). |
| `npm test` | Run theme tests, build the project, and verify server-rendered HTML output. |

## Project Structure

```text
├── app/
│   ├── about/                  # /about section route
│   ├── contact/                # /contact section route
│   ├── experience/             # /experience section route
│   ├── projects/               # /projects route & /projects/[slug] permanent redirects
│   ├── robots.txt/route.ts     # Crawler directives
│   ├── sitemap.xml/route.ts    # Canonical XML sitemap
│   ├── components/             # Sections, navigation, motion, theme, and AA robot
│   ├── content/portfolio.ts    # Typed single source of truth for portfolio data
│   ├── lib/                    # Theme, motion preferences, metadata, and site origin
│   ├── globals.css             # Midnight Sapphire design tokens and shared styles
│   ├── layout.tsx              # Root HTML layout, fonts, and init scripts
│   ├── not-found.tsx           # Branded 404 page
│   └── page.tsx                # Complete scrollable portfolio homepage
├── public/
│   ├── brands/                 # Company logos (SuperCommands)
│   ├── certifications/         # Certification issuer logos
│   ├── projects/               # Project preview images
│   ├── skills/                 # Technology icons
│   ├── alluri-akshay-sapphire.jpg
│   └── Alluri_Sri_Akshay_Satya_Srinivas_Resume.pdf
├── scripts/
│   └── export-static.mjs       # Static site export helper
├── tests/
│   ├── dev-server.test.mjs     # Running dev-server checks
│   ├── rendered-html.test.mjs  # SSR, SEO, links, routes, and redirect assertions
│   └── theme.test.mjs          # Theme preference unit tests
├── vite.config.ts              # Vite, Vinext, Tailwind, and deployment adapters
└── vercel.json                 # Vercel build configuration
```

## Customization & Configuration

### Editing Portfolio Content

- **Data:** Update profile details, projects, experience, skills, education, and certifications in [`app/content/portfolio.ts`](app/content/portfolio.ts).
- **Theme & Tokens:** Adjust the Midnight Sapphire light/dark palette and robot finish tokens in [`app/globals.css`](app/globals.css). Component-level styles live beside their respective components as `*.module.css`.
- **Routing:** The homepage renders the complete portfolio. Named routes (`/projects`, `/experience`, `/about`, `/contact`) serve the same document with route-specific metadata and scroll to their sections. Legacy case-study URLs (`/projects/[slug]`) permanently redirect (`308`) to `/#work-<slug>`.

### Environment Variables

All environment variables are optional:

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORTFOLIO_SITE_URL` | `https://alluri-akshay.vercel.app` | Canonical public origin used for metadata, Open Graph URLs, `robots.txt`, and `sitemap.xml`. |
| `GOOGLE_SITE_VERIFICATION` | — | Optional Google Search Console HTML verification meta tag content. |
| `PORTFOLIO_TEST_URL` | `http://localhost:3000` | Target base URL for `npm run test:dev` and live-server checks. |
| `VERCEL` | — | Automatically set to `1` on Vercel to select Nitro's Vercel build adapter instead of Cloudflare. |

### Search Indexing & Social Previews

- Open Graph and X Card previews use the `1200 × 630` cover at [`public/alluri-akshay-sapphire.jpg`](public/alluri-akshay-sapphire.jpg).
- To verify ownership in **Google Search Console**, add `https://alluri-akshay.vercel.app/` as a URL-prefix property, set `GOOGLE_SITE_VERIFICATION` in your production environment if using HTML-tag verification, redeploy, and submit `/sitemap.xml`.

## Contact

**Alluri Akshay** · Software Developer · Rajahmundry, India

- **Portfolio:** [alluri-akshay.vercel.app](https://alluri-akshay.vercel.app/)
- **Email:** [alluriakshay878@gmail.com](mailto:alluriakshay878@gmail.com)
- **LinkedIn:** [linkedin.com/in/sri-akshay-satya-srinivas-alluri](https://www.linkedin.com/in/sri-akshay-satya-srinivas-alluri)
- **GitHub:** [github.com/alluri-akshay](https://github.com/alluri-akshay)
