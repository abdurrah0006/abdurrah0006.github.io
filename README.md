# Abdur Rahman Portfolio

My portfolio brings live projects, case studies and earlier site versions together in a React and Three.js website.

[Live site](https://abdurrah0006.github.io/) · [Case study](https://abdurrah0006.github.io/#/projects/portfolio)

![Abdur Rahman Portfolio preview](public/images/cases/portfolio/cover.webp)

## What it does

A searchable project catalogue links each demo to its source and a case study. The homepage highlights a smaller selection across full-stack and creative work.

- Interactive point cloud
- Project search
- Case studies
- Reduced motion
- Version archive

## Technology

`React` · `Vite` · `Three.js` · `React Router` · `GitHub API`

The site uses a local project catalogue, fetches public repository details and falls back to saved content if GitHub is unavailable. Versioned archives share the same domain.

## Run locally

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci --legacy-peer-deps
npm run dev
```

Open the address printed by Vite. Run `npm run build` to produce a production build.

## Implementation notes

A repository rename can affect a project card, a screenshot URL and several case-study links. Using stable project IDs and a consistent source list reduces drift.

I learned to test a portfolio as a set of connected paths, from the first thumbnail to the running application.

## Deployment

The Pages workflow publishes from `main`. [View the workflow](.github/workflows/pages.yml).

## Editing the portfolio

Content and the case-study catalogue live in src/data. The site reads public GitHub descriptions, dates and live URLs while retaining local screenshots and text as a fallback. Archived repositories are excluded. The versioned builds in public/V1 and public/V2 preserve the previous sites.

[Portfolio V1](https://abdurrah0006.github.io/V1/) · [Portfolio V2](https://abdurrah0006.github.io/V2/)
