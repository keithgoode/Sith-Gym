# Sith Gym

Static website for [sithgym.com](https://sithgym.com), built with **Astro** and **TinaCMS**.

## Structure

- `content/` — Markdown and JSON content managed via TinaCMS (`pages/`, `code/`, `archetypes/`, `trials/`, `apocryphon/`, `daily-friction.json`)
- `src/` — Astro layouts, components, brand tokens, and routes (`/`, `/code/`, `/forge/`, `/trials/`, `/apocryphon/`, `/about/`)
- `tina/config.ts` — TinaCMS schema configuration
- `scripts/build-htaccess.mjs` — Generates environment-specific `public/.htaccess` and `public/robots.txt` on build
- `.github/workflows/deploy.yml` — Automated staging deployment on push to `main` and manual production deployment via `workflow_dispatch`

## Local Development

```bash
npm install
npm run dev       # Astro dev server (http://localhost:4321)
npm run tina      # Astro + local TinaCMS editor (/admin/)
npm run check     # TypeScript + Astro schema check
npm run build     # Generate .htaccess/robots.txt + static build to dist/
```

## Deployment

- **Staging** (`https://staging.sithgym.com`): Deploys automatically on every push to `main`.
- **Production** (`https://sithgym.com`): Trigger manually from **GitHub → Actions → Build and deploy Sith Gym → Run workflow → `production`**.
