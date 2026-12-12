# Davana Hiremath H S — Personal Portfolio

**Software Developer | Backend Development & Generative AI**

An interactive personal portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Anime.js—designed to showcase backend projects, Generative AI applications, internship and training experience, hackathons, collaborative client work, and technical skills.

---

## Pages & Features

- **Home (`/`):** Kinetic hero introduction, orbital portrait showcase (`PortraitOrbital`), academic and internship metrics (`8.53 CGPA`, `2 Internships + 1 Training Program`, `4 Featured Projects`, `6 Certifications`), technical stack overview, and 4 featured projects (**HealthBridge**, **ClipForge**, **Aura AI Creative Video Studio**, and **Traveloop — AI Travel Planner**).
- **About (`/about`):** Computer Science & Engineering background (A J Institute of Engineering & Technology, 2023–2027), hands-on learning approach, spoken languages (**Kannada**, **English**, **Hindi**), personal interests, and verified certifications.
- **Experience (`/experience`):** Editorial timeline covering:
  - **Ktrix Solutions Pvt. Ltd.** — Technical Intern *(May – July 2026)*
  - **Net2Next Technologies** — Intern *(April – May 2026)*, distinguishing the individual **Expense Tracker** project (`Angular 20`, `Ionic 8`, `TypeScript`, `Capacitor 8`, `Ionic Storage`, `Chart.js`, `Anime.js`, `Android Capacitor UPI Plugin`) from the separate mentored team Buildathon
  - **Elewayte** — Cloud Computing Training *(July – August 2025)*
- **Projects (`/projects`):** Filterable and searchable showcase prioritizing core primary projects alongside secondary studies and prototypes, each equipped with an interactive **Inspect Blueprint** modal (`BlueprintModal` + `BlueprintDiagram`) displaying workflow steps, component responsibilities, APIs, and contributions.
- **Hackathons (`/hackathons`):** Dedicated section classifying official hackathon participation (**Anvil 2026 — Multi-Agent Workflow OS**), mentored Buildathon work, hackathon-related projects, and independent prototypes.
- **Freelancing (`/freelancing`):** Collaborative client website case study for **Sunshine Infratech** with links to the [Live Website](https://sunshineinfratechcivil.com/) and [GitHub Repository](https://github.com/snehavalthaje/contractor-business-website).
- **Skills (`/skills`):** Categorized skills across Programming Languages, Backend & API Development, Generative AI, Frontend Development, Databases, Cloud Computing & DevOps, and Machine Learning & Computer Vision.
- **Contact (`/contact`):** Email (`davanahsdavanahs@gmail.com`) and mobile (`+91 9535584969`) copy/link cards, GitHub, LinkedIn, downloadable PDF resume, and a `mailto:` message composer.

---

## Tech Stack

| Category | Packages / Tools |
|---|---|
| **Framework & Language** | React `19`, TypeScript `~5.7.2`, Vite `^6.2.0` |
| **Routing** | React Router DOM `^7.3.0` |
| **Styling** | Tailwind CSS `^4.0.9` (`@tailwindcss/vite`) |
| **Animations & Motion** | Framer Motion `^12.4.7`, GSAP `^3.12.7`, Anime.js `^3.2.2` |
| **Icons** | Lucide React `^0.475.0` |

> Includes `MotionConfig reducedMotion="user"` and CSS `@media (prefers-reduced-motion: reduce)` support.

---

## Project Structure

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── davana-portrait.jpg        # Hero & About portrait
│   │   └── projects/                  # Saved project screenshots (recoverable)
│   └── resume/
│       └── Davana_Hiremath_HS_Resume.pdf
├── src/
│   ├── components/
│   │   ├── BlueprintDiagram.tsx       # Compact & interactive system flow diagrams
│   │   ├── BlueprintModal.tsx         # Engineering Blueprint popup (Esc / backdrop / button close)
│   │   ├── Footer.tsx
│   │   ├── MotionPrimitives.tsx       # Aurora background, cursor spotlight, tilt cards, transitions
│   │   ├── Navbar.tsx                 # Floating pill navigation & mobile drawer
│   │   ├── PortraitOrbital.tsx        # Portrait showcase with SVG orbital telemetry
│   │   └── ProjectCard.tsx
│   ├── data/
│   │   ├── profile.ts                 # Identity, experience, hackathons, freelancing, skills
│   │   └── projects.ts                # Structured project blueprints & metadata
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ExperiencePage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── HackathonsPage.tsx
│   │   ├── FreelancingPage.tsx
│   │   ├── SkillsPage.tsx
│   │   └── ContactPage.tsx
│   ├── types/portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── netlify.toml                       # SPA fallback rewrite for Netlify
├── vercel.json                        # SPA fallback rewrite for Vercel
├── package.json
└── vite.config.ts
```

---

## Getting Started Locally

### Prerequisites
- **Node.js** 18+ (tested with Node `v22.14.0` and npm `10.9.2`)

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run TypeScript type check
npm run typecheck

# 4. Build for production (outputs to dist/)
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Deployment

Both [vercel.json](vercel.json) and [netlify.toml](netlify.toml) are configured with SPA fallback rewrites (`/* -> /index.html`) so direct visits or refreshes on routes like `/projects` or `/hackathons` resolve cleanly.

1. Run `npm run build` (or connect this GitHub repository directly in Vercel/Netlify).
2. Set the build command to `npm run build` and the output directory to `dist`.

---

## Contact

- **Email:** [davanahsdavanahs@gmail.com](mailto:davanahsdavanahs@gmail.com)
- **GitHub:** [github.com/Davanahs](https://github.com/Davanahs)
- **LinkedIn:** [linkedin.com/in/davana-hiremath-h-s-440677321](https://linkedin.com/in/davana-hiremath-h-s-440677321)
