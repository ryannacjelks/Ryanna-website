# Ryanna Jelks — Portfolio

A static portfolio of UX/UI design, research, and community leadership, built with HTML, CSS, and JavaScript. Hosted on GitHub Pages.

[Visit the portfolio](https://ryannacjelks.github.io/Ryanna-website/) · [All Work](https://ryannacjelks.github.io/Ryanna-website/work.html) · [AI & Me](https://ryannacjelks.github.io/Ryanna-website/ai.html) · [Résumé](https://ryannacjelks.github.io/Ryanna-website/resume.html)

Documentation updated December 10, 2026.

## Pages and navigation

| File | Purpose |
| --- | --- |
| `index.html` | Introduction, interactive cork board, featured projects, About, education, leadership, visible skills lists, and contact |
| `work.html` | All five projects, newest first |
| `ai.html` | Original-work ownership, critical thinking, and transparent supporting uses of AI |
| `resume.html` | Embedded résumé PDF with download and same-tab fallback |
| `app.js` | Shared project content, case-study rendering, prototype players, screen viewer, board interactions, and contact controls |
| `navigation.js` | Shared mobile navigation dialog |
| `style.css` | Responsive layouts, typography, project palettes, and accessibility rules |
| `favicon.svg` | RJ browser-tab icon |
| `images/`, `fonts/` | Project images, portrait, and self-hosted typefaces |

Headers use the plain name “Ryanna Jelks” in Fraunces. Desktop navigation includes Work, About, AI & Me, Résumé, and Say Hello. The mobile menu presents the same destinations as Work, About, AI & Me, Résumé, and Contact, numbered 01–05. Native dialog behavior supports Escape and focus management; navigation links remain available if JavaScript does not initialize.

## Projects and order

| Order | Project | Timeline | Role | Placement |
| --- | --- | --- | --- | --- |
| 01 | PlayStation Connections | Nov–Dec 2026 | UX/UI Design Team Member; presentation and user research | Featured, board, and All Work |
| 02 | Community Climb | Sept–Oct 2026 | UX/UI Designer; four-person challenge-winning team | Featured, board, and All Work |
| 03 | Where Plans Go to Die? | Aug–Sept 2026 | Project Lead and UX/UI Designer | Featured, board, and All Work |
| 04 | Accenture North America | Dec 2024 | Product Design Job Simulation participant through Forage | All Work |
| 05 | Unity Hub | Aug–Nov 2024 | UX/UI Designer and Team Lead | All Work |

The cork board and featured work follow PlayStation → Twitch → Meta. Desktop notes can be dragged and clicked. Touch visitors can scroll naturally and tap projects. Mobile featured work is an aligned stack of tappable file folders; desktop retains scroll-stacking panels.

## Case studies

All projects use a shared editorial layout: title and small subtitle, overview, horizontal project facts, personal contribution, design screens, workflow, outcome, and next steps. Facts wrap into two columns on mobile.

Where evidence is available, the narrative includes research, testing and iteration, and proposed evaluation measures. The four team projects each identify three UX gaps and corresponding team design responses. These were checked against the presentations; slide references are retained. Accenture does not claim a presentation-verified UX gap analysis.

Case studies distinguish prototype changes, qualitative feedback, confirmed outcomes, and future evaluation. No shipped-product impact or quantitative usability results are invented.

The reading surface is warm white. Project-specific tinted sections highlight facts, research, decisions, and outcomes. Larger headings use project ink; smaller supporting text uses dark slate.

| Project | Portfolio color | Case-study tint |
| --- | --- | --- |
| Twitch | Soft violet `#d7c7ef` | `#eee4fa` |
| Meta | Ice blue `#e0f4ff` | `#e0f4ff` |
| PlayStation | Sapphire `#0f52ba` | `#e5eeff` |
| Unity Hub | Amethyst `#9966cc` | `#eee5f7` |
| Accenture | Dusty mauve `#c5a0b5` | `#f2e5ec` |

## Interactive prototypes and screens

- Twitch and PlayStation have on-demand Figma prototype players.
- Meta has three explicit flow buttons with separate starting nodes: `171-15`, `171-239`, and `411-1046`. Its “Figma flows” panel closes to a persistent reopen control.
- Unity Hub retains its direct interactive prototype link.
- Prototype iframes load when expanded and unload when closed. Direct Figma links remain as fallbacks. Access depends on Figma sharing permissions.
- Primary screenshots can be enlarged, zoomed, and navigated with Previous/Next or Left/Right keys. The screen viewer supports Escape and returns focus.
- The duplicate “Inspect the original screens” gallery is removed.
- Redundant deck/export buttons and “View in Figma” source sections are hidden where embedded players already provide access.

## Original work and AI transparency

Projects are original work completed independently or in teams. The AI & Me page explains AI as a supporting tool for brainstorming, exploration, portfolio development, and presentation—not a substitute for personal judgment or team credit.

| Project | Preview and source images |
| --- | --- |
| Twitch | AI-generated preview composition based on actual Figma screens; case study uses three original PDF-rendered screens |
| Meta | AI-generated preview composition based on actual Figma screens; case study uses four original PDF-rendered screens |
| PlayStation | Three supplied prototype screenshots: Crowns, Familiar Faces, and Rings |
| Unity Hub | Original Home, Discover, and Profile screens |
| Accenture | A design-process illustration, not original client screens |

The PlayStation disclosure also records the team’s stated use of AI to summarize interview transcripts and identify themes. The concepts are not shipped company features.

Presentation and Figma-export PDFs remain archived in the repository even though deck buttons were removed from the live site. The Sony project brief is not included. See [ASSETS.md](ASSETS.md) and [assets-manifest.json](assets-manifest.json) for the asset archive; older unused renders may remain.

## Education, skills, résumé, and contact

Website content follows the latest uploaded résumé:
- B.S. in Informatics, expected May 2027.
- Accelerated 4+1 Master of Information Science, expected May 2028.
- GPA 3.7/4.0; four-time Dean’s List honoree; Chi Alpha Epsilon National Honor Society.
- Visible vertical skill lists: coding, design and software, certificates and training, and development tools. No skills carousel.
- Women of Color Leadership Institute and National Society of Black Engineers leadership experience.

The current résumé is `ryanna-jelks-resume.pdf`. The résumé page embeds the PDF and provides a download and same-tab fallback. PDF hyperlinks can behave differently in embedded mobile viewers; the PDF itself contains link annotations.

Contact: **ryannajelks@gmail.com**. “Email me” offers an email-app link, Gmail/Outlook compose links, and copy/manual-copy options. The site does not send mail itself.

## Typography and responsive behavior

Atkinson Hyperlegible Next serves body text and controls; Fraunces serves headings and the header name. Fonts are self-hosted in `fonts/` with their SIL Open Font Licenses and system fallbacks.

The homepage, AI & Me, and Résumé share a subtle lavender, blue, and blush ombré. Directional arrows are SVGs to avoid mobile emoji rendering. The footer has no decorative logo.

Responsive rules cover mobile navigation, vertical board notes, folder pickers, wrapping controls, full-screen project dialogs, screenshot viewers, safe-area spacing, and touch targets. Reduced-motion, visible focus, skip links, and semantic headings/lists are supported.

These are code-level provisions, not a full accessibility certification or proof of behavior on every physical device. Figma embeds and browser PDF viewers require separate device testing.

## Run locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. No build step, backend, or package installation is required.

## Maintain and deploy

1. Keep project summaries in `index.html` and `work.html` aligned with shared project data in `app.js`.
2. Verify research, UX gaps, and outcomes against the source materials before changing narrative claims.
3. Update navigation on all four HTML pages when adding a page.
4. Refresh shared CSS/JavaScript version queries in every affected HTML page.
5. Replace the résumé under its existing filename, refresh all PDF version queries, update its asset-manifest entry, and separately align website text.
6. Keep archived PDFs separate from visitor-facing resource buttons.
7. Push to `main`; GitHub Pages runs the **pages build and deployment** workflow.
8. Verify the newest workflow succeeds. Rapid pushes can cancel older deployments; that does not remove those commits from the latest build.
9. Check all four pages, mobile menu, project order, dialogs, prototype flow selection, image zoom, résumé viewer/download, and email controls.
