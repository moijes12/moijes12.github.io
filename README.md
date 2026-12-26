# Alexander Dsouza — Personal Portfolio (`moijes12.github.io`)

Retro-futuristic **Developer RPG / Quest Board** portfolio with an instant flat **Recruiter / ATS Mode**, built with React 19, TypeScript, and Vite, deployed automatically to GitHub Pages via GitHub Actions.

## Architecture

- **Centralized Content:** All profile, skills, projects/OSS quests, experience timeline, achievements, and SEO notes live in `src/data/portfolioData.ts`.
- **Interactive Zones:** Spawn Point (Hero), Skill Tree (with cross-highlighting against projects and roles), Quest Log (with accessible detail dossiers and pipeline architecture view), Campaign Timeline (expandable architecture notes & promotion ladder), and Comms Beacon (direct DOM contact with one-click copy).
- **Recruiter / ATS Mode:** One-click HUD toggle (or press `R`, or append `?mode=ats`) renders a zero-motion, high-contrast, print-ready executive resume layout.
- **Technical SEO:** Semantic HTML5, canonical URL, OpenGraph & Twitter Cards (`public/og-image.jpg`), valid `schema.org/Person` JSON-LD, `public/robots.txt`, and `public/sitemap.xml`.

## Local Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Deployment

Pushes to `master` trigger `.github/workflows/deploy.yml`, which runs typechecking, builds `dist/`, and deploys to GitHub Pages.

> **One-time repo setting:** In GitHub → Settings → Pages, set **Source** to **GitHub Actions**.
