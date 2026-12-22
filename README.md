# Ankora

A personalised arrival checklist for international students at the Free University of Bozen-Bolzano (unibz).
Team Newbies, Agile Processes and Practices, 2026.

A student answers four questions (citizenship, programme, length of stay, arrival date) and gets the
arrival procedures that apply to them, in the right order, each with a step-by-step guide and its official sources.

Live demo: https://alihamzazaka.github.io/aglie-ankora/ (Sprint 1) and
https://alihamzazaka.github.io/aglie-ankora/sprint-2/ (Sprint 2) and
https://alihamzazaka.github.io/aglie-ankora/sprint-3/ (Sprint 3 preview).

## What it does

- Interface and guides in Italian (default), German and English.
- Twelve guides, each with its own illustrated stamp that is postmarked when the step is finished, with deadlines counted from the arrival date (Italian public holidays included).
- Progress on a cable car that climbs towards the Catinaccio/Rosengarten as steps are finished.
- One list of every document to prepare, which can be printed.
- Deadlines exported to a calendar, costs added up, search, and offices with opening hours and directions.
- A phrasebook in Italian and German: listen to a phrase or show it full screen at the counter.
- A calculator that shows which days count towards the 8-working-day permit deadline.
- Can be installed on a phone and works offline after the first visit.
- Answers stay in the browser: no account, no tracking, and one button deletes everything.

The animation stops for anyone who has asked their device for reduced motion.

## Planning

| What | Where |
| --- | --- |
| Task board | [Ankora - Task board (Team Newbies)](https://github.com/users/alihamzazaka/projects/1/views/2): every story and task by status, with points and owner. Mohamed's first board: [Ankora - Agile Development](https://github.com/users/Mohamed7422/projects/3/views/1) |
| Product Backlog | [docs/product-backlog.md](docs/product-backlog.md) and the [issues](https://github.com/alihamzazaka/aglie-ankora/issues) |
| Sprint 1 plan and tasks | [docs/sprint-1-plan.md](docs/sprint-1-plan.md), [Sprint 1 milestone](https://github.com/alihamzazaka/aglie-ankora/milestone/1) |
| Sprint 2 plan, review and retrospective | [docs/sprint-2-plan.md](docs/sprint-2-plan.md), [docs/sprint-2-review.md](docs/sprint-2-review.md), [docs/sprint-2-retrospective.md](docs/sprint-2-retrospective.md), [Sprint 2 milestone](https://github.com/alihamzazaka/aglie-ankora/milestone/2) |
| Sprint 3 plan, review and retrospective | [docs/sprint-3-plan.md](docs/sprint-3-plan.md), [docs/sprint-3-review.md](docs/sprint-3-review.md), [docs/sprint-3-retrospective.md](docs/sprint-3-retrospective.md), [Sprint 3 milestone](https://github.com/alihamzazaka/aglie-ankora/milestone/3) |
| Definition of Ready and Done | [docs/definition-of-done.md](docs/definition-of-done.md) |
| Guide check | [docs/guide-verification.md](docs/guide-verification.md) |
| Evidence | [docs/evidence/sprint-1](docs/evidence/sprint-1), [docs/evidence/sprint-2](docs/evidence/sprint-2), [docs/evidence/sprint-3](docs/evidence/sprint-3) |

Team Newbies: Mohammad Hussien (Product Owner, Developer), Ali Hamza (Scrum Master, Developer) and
AbuBakar (stakeholder feedback, testing and guide research; joined after Sprint 2).

## Run it locally

Requires Node.js 22 or newer. There are no dependencies to install.

```sh
npm start        # serves the app at http://localhost:8080
npm test         # runs the automated tests
npm run check    # checks every JavaScript file parses
npm run build    # copies the site into _site/ (used by the deployment)

# Browser walkthrough (phone and desktop) with headless Chrome (app must be running):
node scripts/browser-check.js "C:/Program Files/Google/Chrome/Application/chrome.exe" http://127.0.0.1:8080 docs/evidence/sprint-2
```

## Publish on your own hosting

1. Run `npm run build`.
2. Upload everything **inside** `_site/` to the public folder of your domain (often `public_html`).

No database, PHP or Node.js is needed on the server. Use HTTPS: offline mode only works with it.

## Project layout

| Path | What it holds |
| --- | --- |
| `index.html`, `src/main.js`, `src/styles.css` | The user interface (plain JavaScript modules, no framework) |
| `src/profile.js` | Profile questions, validation and storage in the browser (PB-02) |
| `src/checklist.js` | Which steps apply and in what order (PB-04) |
| `src/deadlines.js`, `src/calendar.js` | Due dates, and the calendar file (PB-07, PB-18) |
| `src/store.js` | Progress, documents, costs and deleting the data (PB-06, PB-10) |
| `src/i18n.js` | Interface text in the three languages (PB-19) |
| `src/search.js` | Search in guides and offices (PB-16) |
| `src/scene.js`, `src/stamps.js` | The animated mountain scene; the stamps and postmark |
| `content/phrases.js` | The phrasebook |
| `assets/` | Fonts (Shrikhand and Figtree, SIL Open Font License) and app icons |
| `content/steps.js` | Guide content only, no logic (PB-03, PB-08); edit this to update a guide |
| `content/documents.js`, `content/places.js` | Document names; offices and opening hours (PB-10, PB-17) |
| `tests/` | Automated tests (Node's built-in test runner) |
| `.github/workflows/ci.yml` | Checks and tests on every push; deploys `main` to GitHub Pages (PB-01) |

## How we work

- Branch from `main`, open a pull request, and have the other developer review it before merging.
  (Sprint 1 was committed straight to `main`; its review is tracked in an issue.)
- CI must pass before merging.
- Each pull request names the backlog item it implements (for example `PB-04`).
- A guide's `lastVerified` date is set only after the second team member has checked it against its official sources.

## Guide problem reports (PB-13)

Every guide links to a [GitHub issue form](.github/ISSUE_TEMPLATE/guide-problem.yml) that is already filled in with the
guide and the language; an empty search offers the same form for missing information (PB-16). All reports are in
[one list](https://github.com/alihamzazaka/aglie-ankora/issues?q=label%3A%22guide+problem%22). The second team member checks the
report against the official sources, fixes the guide through a pull request, and closes the issue: that marks it resolved.
Reporting needs a free GitHub account.

## Updating a guide

Edit the step in `content/steps.js`, in all three languages: `L(italian, german, english)`. Keep every section filled in, link at least one official `https` source,
and set `lastVerified` (YYYY-MM-DD) once the content is checked. `npm test` checks the structure.

Ankora gives guidance only, not legal advice.
