# Portfolio Site Reference

## Site Info

- URL: https://napastiuk.dev (custom domain, redirected from vit-napastiuk.web.app)
- Firebase project: vit-napastiuk
- Framework: Angular SSG with prerendering

## Structure

- 10 professional case studies (4 featured on homepage)
- 4 independent projects (2 featured)
- 2 published blog articles (Medium republications)
- 3 engineering deep-dive studies (refactored to connect to real case studies)

## Key Files

- `src/app/data/professional-studies.data.ts` — case studies
- `src/app/data/projects.data.ts` — independent projects
- `src/app/data/profile.data.ts` — profile, expertise areas, experience
- `src/app/data/engineering-studies.data.ts` — engineering deep dives
- `src/app/features/case-studies-page/case-studies.page.ts` — all case studies index
- `src/app/features/about/about.page.ts` — about page with career narrative

## Content Decisions

- Homepage shows only featured work (4 case studies + link to all)
- /case-studies shows all 10 case studies with featured badge
- /projects shows all 4 projects sorted featured-first
- Engineering studies connected to real case studies (no academic disclaimers)
- Experience section has highlights array for key metrics

## Build & Deploy

- `npm run build` — generates SSG output
- `firebase deploy --only hosting` — deploys to Firebase
- Domain redirect handled in src/index.html (client-side JS)

## Test Approach

- Tests validate structure over exact text
- Engineering studies tests check for presence of flows, decisions, checks
- Avoid brittle text-matching that breaks when content improves
- Focus on validating senior-level presentation and metrics presence
