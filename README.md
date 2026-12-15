# SoroushTechCraft — Personal Brand & Academy

Live: https://soroushtechcraft.github.io/

A bilingual English/Persian personal technology brand and learning platform for Soroush Soleimani.

## Positioning
Software Engineering · Artificial Intelligence · Cognitive Science

The site combines a professional profile, engineering portfolio, transparent research-learning direction and structured Academy pathways.

## Architecture
- Static multi-page website hosted by GitHub Pages.
- HTML pages with shared CSS and vanilla JavaScript.
- English/Persian language toggle with RTL/LTR support.
- Dark/light theme toggle and responsive navigation.
- No build step, framework dependency or server-side code.
- Academy materials are published progressively; roadmap items are labelled.

## Sections
Home, About, Journey, Expertise, Projects, Research, Academy, Knowledge Hub, Resources and Contact.

## Project status policy
Descriptions are based on public repository documentation. Status labels distinguish active development, MVP and early foundation. Roadmap features are not presented as implemented; research interests are not presented as completed publications.

## Local preview
```bash
python -m http.server 8000
```
Open http://localhost:8000/.

## Validation
```bash
python scripts/check_site.py
```
Checks HTML metadata, local links, anchors and sitemap targets.

## Deployment
GitHub Pages publishes the repository root from the main branch. Changes are checked on pull requests before merging.

## Links
- GitHub: https://github.com/soroushtechcraft
- LinkedIn: https://www.linkedin.com/in/soroushsoleimani/
- Separate WordPress site: https://soroushtechcraft.ir/

© Soroush Soleimani — SoroushTechCraft
