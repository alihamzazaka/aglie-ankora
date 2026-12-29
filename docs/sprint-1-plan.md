# Sprint 1 plan

**Sprint period:** 11–18 November 2026. The course period was 11–25 November; we closed the Sprint at the
Deliverable 3 deadline (18 November) so that Sprint 2 could start on 19 November without overlap.
**Sprint Goal:** A new international student can enter their profile and follow a personalised checklist, with step
guides, for the codice fiscale and their right-to-stay procedure, on a public test URL.

**Selected stories (17 points, all Must):** PB-01 (3), PB-02 (3), PB-03 (3), PB-04 (5), PB-05 (3).
We kept 17 points because it is our first Sprint and our velocity is unknown.

## Refinement at planning

- PB-02: the arrival date may be planned or actual, so students can use Ankora before and after arriving.
- PB-04: in Sprint 1, EU students see only the codice fiscale; their other steps arrive with PB-08.
- PB-05: each step shows its deadline as text; calculating and warning about deadlines stays in PB-07 (Sprint 2).

## Tasks

| Story | Task | Owner |
| --- | --- | --- |
| PB-01 | Create repository, README and branch protection | Ali |
| PB-01 | CI workflow: syntax check and tests on every push | Ali |
| PB-01 | Deploy `main` to GitHub Pages | Ali |
| PB-02 | Profile questions and validation, with tests | Ali |
| PB-02 | Profile form with inline errors; save in the browser | Ali |
| PB-03 | Research the three procedures from official sources | Mohammad |
| PB-03 | Write the three guides as structured content | Mohammad |
| PB-03 | Check each guide against its sources; set last-verified date ([checklist](guide-verification.md)) | Ali (second reviewer) |
| PB-04 | Checklist rules and ordering, with tests for all 8 profiles | Ali |
| PB-04 | Checklist page grouped by before and after arrival | Ali |
| PB-05 | Guide page with fixed sections, source links and disclaimer | Ali |
| PB-05 | Phone-width check (360 px) of all pages | Mohammad |
| All | Review every change before it counts as Done | The other developer |

## Where to find it

- Stories and tasks: the [issues](https://github.com/alihamzazaka/aglie-ankora/issues?q=milestone%3A%22Sprint+1%22) in the Sprint 1 milestone.
- Task board: [GitHub Projects](https://github.com/users/alihamzazaka/projects/1/views/2).
- Increment: tag `sprint-1`, live at https://alihamzazaka.github.io/aglie-ankora/; screenshots in [evidence/sprint-1](evidence/sprint-1).

## Note

The repository, issues and board were set up after the Sprint period (14–16 December 2026); the instructor agreed
to a late submission. Commit and issue dates show when the work was actually done.
