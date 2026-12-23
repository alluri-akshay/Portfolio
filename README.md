# Alluri Akshay — Portfolio

A personal software developer portfolio showcasing my work in responsive web applications, React, and browser automation. It brings together my projects, professional experience, technical skills, education, and certifications in a single responsive website.

[Live portfolio](https://alluri-akshay.vercel.app/) · [GitHub](https://github.com/alluri-akshay) · [LinkedIn](https://www.linkedin.com/in/sri-akshay-satya-srinivas-alluri)

## Highlights

- **Midnight Sapphire themes** with light and dark modes, saved preferences, and system-color support.
- Responsive layouts for mobile, tablet, and desktop, with a floating navigation bar.
- Interactive AA robot with animated greetings and sapphire-blue styling.
- Project previews, technology stacks, live demos, and GitHub links.
- Professional experience, technical skills, education, and certifications.
- Direct email contact, clipboard copying, and resume download.
- Server-rendered content, accessible navigation, reduced-motion support, and search and social metadata.

## Featured projects

| Project | Description | Links |
| --- | --- | --- |
| **Career Nexus** | Role-based placement dashboards for students, placement officers, and recruiters. | [Live demo](https://careernexusio.vercel.app/) · [GitHub](https://github.com/CareerNexus-Platform/CareerNexus-Frontend) |
| **Auto Auth** | Healthcare authorization frontend with guided forms, automated prefill, validation, and submission feedback. | [GitHub](https://github.com/IntelliAgents-AutoAuth/frontend) |
| **Burger Hut** | Responsive food-ordering frontend with a browsable menu and persistent client-side cart. | [Live demo](https://burgerhut-gamma.vercel.app/) · [GitHub](https://github.com/alluri-akshay/Burger-Hut) |

The Career Nexus and Burger Hut previews come from their public demos. Auto Auth uses an illustrative landing-page concept based on the documented workflow.

## Technology stack

- **Frontend** — React 19, TypeScript, Vinext, and Next-compatible routing on Vite.
- **Styling** — CSS Modules, CSS custom properties, Tailwind CSS 4, and self-hosted Manrope typography.
- **Interaction** — Motion, SVG artwork, and Lucide icons.
- **Deployment** — Vercel, with a Cloudflare build adapter also available.
- **Quality** — TypeScript, ESLint, and Node.js regression tests.

## Getting started

Requires Node.js **22.13.0 or later** and npm.

```sh
git clone https://github.com/alluri-akshay/portfolio.git
cd portfolio
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000), or use the address printed by the development server.

### Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Preview the production build. |
| `npm run typecheck` | Check TypeScript types. |
| `npm run lint` | Run ESLint. |
| `npm run test:theme` | Test theme initialization and preferences. |
| `npm run test:dev` | Test the running development server. |
| `npm test` | Run theme tests, build, and test the production output. |

The live-server checks default to port 3000. Set `PORTFOLIO_TEST_URL` if the development server uses a different address.

## Project structure

```text
app/
  components/         Shared sections, navigation, motion, and robot
  content/            Typed portfolio content and project information
  lib/                Theme preferences, metadata, and utilities
  globals.css         Centralized theme tokens and shared styles
  layout.tsx          Root document and providers
  page.tsx            Portfolio homepage
public/
  brands/             Company logos
  certifications/     Certification issuer logos
  projects/           Project previews
  skills/             Technology icons
  ...                 Resume and social preview assets
tests/                Theme and rendered-page regression tests
```

## Customization and deployment

Portfolio content is maintained in [app/content/portfolio.ts](app/content/portfolio.ts). The Midnight Sapphire palette and shared design tokens are maintained in [app/globals.css](app/globals.css), with component styles alongside their respective components.

The portfolio presents all sections on the homepage. Named section URLs navigate to their respective content, and former project-detail URLs redirect to the corresponding project card.

The default public origin is `https://alluri-akshay.vercel.app`. Set `PORTFOLIO_SITE_URL` before building if that origin changes. The Vercel build uses Nitro's Vercel adapter, while the default build uses the Cloudflare adapter.

## Social sharing and search indexing

The site's Open Graph and X card metadata use a 1200 × 630 Midnight Sapphire cover at `public/alluri-akshay-sapphire.jpg`. The canonical homepage, crawler rules, sitemap, and profile structured data identify the public portfolio.

For Google Search Console, add the HTTPS URL-prefix property `https://alluri-akshay.vercel.app/`, then verify ownership. If using HTML tag verification, set the provided content value as the `GOOGLE_SITE_VERIFICATION` environment variable for the production build. Redeploy, verify ownership, submit `sitemap.xml`, and request indexing of the homepage through URL Inspection.

## Contact

**Alluri Akshay** · Software Developer

[Email](mailto:alluriakshay878@gmail.com) · [LinkedIn](https://www.linkedin.com/in/sri-akshay-satya-srinivas-alluri) · [GitHub](https://github.com/alluri-akshay)
