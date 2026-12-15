# Ankora

A personalised arrival checklist for international students at the Free University of Bozen-Bolzano (unibz).
Team Newbies, Agile Processes and Practices, 2026.

A student answers four questions (citizenship, programme, length of stay, arrival date) and gets the
arrival procedures that apply to them, in the right order, each with a step-by-step guide and its official sources.

## Run it locally

Requires Node.js 22 or newer. There are no dependencies to install.

```sh
npm start        # serves the app at http://localhost:8080
npm test         # runs the automated tests
npm run check    # checks every JavaScript file parses
npm run build    # copies the site into _site/ (used by the deployment)

# Browser walkthrough at 360 px with headless Chrome (app must be running):
node scripts/browser-check.js "C:/Program Files/Google/Chrome/Application/chrome.exe" http://127.0.0.1:8080 docs/evidence/sprint-1
```

## Project layout

| Path | What it holds |
| --- | --- |
| `index.html`, `src/main.js`, `src/styles.css` | The user interface (plain JavaScript modules, no framework) |
| `src/profile.js` | Profile questions, validation and storage in the browser (PB-02) |
| `src/checklist.js` | Which steps apply and in what order (PB-04) |
| `content/steps.js` | Guide content only, no logic (PB-03); edit this to update a guide |
| `tests/` | Automated tests (Node's built-in test runner) |
| `.github/workflows/ci.yml` | Checks and tests on every push; deploys `main` to GitHub Pages (PB-01) |

## How we work

- Branch from `main`, open a pull request, and have the other developer review it before merging.
- `main` is protected: CI must pass before merging.
- Each pull request names the backlog item it implements (for example `PB-04`).
- A guide's `lastVerified` date is set only after the second team member has checked it against its official sources.

## Updating a guide

Edit the step in `content/steps.js`. Keep every section filled in, link at least one official `https` source,
and set `lastVerified` (YYYY-MM-DD) once the content is checked. `npm test` checks the structure.

Ankora gives guidance only, not legal advice.
