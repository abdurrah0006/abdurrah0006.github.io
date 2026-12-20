# Abdur Rahman: Portfolio

A React + Vite portfolio with three switchable designs (Atelier, Formal, Retro),
light and dark modes, and it respects the system reduced-motion setting.

## Run it

```bash
npm install
npm run dev       # local development
npm run build     # production build into dist/
npm run deploy    # builds and publishes dist/ with gh-pages
```

## Editing content

The portfolio's editorial content lives in `src/data/`.

| File | What it controls |
| --- | --- |
| `profileData.js` | name, title, about, services, hero and home-page content |
| `pagesData.js` | headings and copy for the inner pages |
| `projectsData.js` | curated projects and their case studies |
| `experienceData.js` | internships, education and certifications |
| `skillsData.js` | skill categories |
| `contactData.js` | email, socials, contact page and form text |
| `themeData.js` | the three designs (colours here must match `styles/themes.css`) |

`profileData.home.selectedProjects` picks the five headline projects on the home
page, and `moreProjectsCount` sets how many more appear under "More explorations".

## GitHub projects

The site reads public repositories from `abdurrah0006` when visitors open the
project pages or the homepage. A visible tab checks again every five minutes.
Linked project cards use the repository description and last push date when
available. Set the repository's Website field to show its live demo URL.

Add the `portfolio` topic to a public repository to show it on the Projects
page. New cards link to the repository and can show a screenshot from
`.github/portfolio.jpg` on its default branch. Replace that file and push to
refresh the screenshot. Edit the repository's Description field to update the
card text. If the repository already has a case study, its card continues to
link to that case study.
