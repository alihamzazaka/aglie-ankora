# Sprint 3 plan

**Sprint period:** 3–23 December 2026. Ends at the Deliverable 5 deadline (23 December, 23:55); everything is closed or reported as incomplete by then.
**Sprint Goal:** Every arrival procedure has a guide, and a student can report a wrong guide, find the right office on a map and see and delete their data. This completes the Product Goal.

## Inputs

- Sprint 2: 0 of 20 points Done (15 built, waiting for approval on PR #30). PB-08 (phone guide, guide checks) and PB-16 (link from empty search) carried over.
- Sprint 2 retrospective actions (all applied here): one pull request per story; nothing built without an issue; a daily 15-minute sync; usability test mid-Sprint; guide checks recorded the same week; manual test checklist before the Review; review time inside the forecast.
- A third team member, AbuBakar, joined at the end of Sprint 2.

## Refinement at Sprint 3 Planning

- **PB-15 (anonymous ratings, 3 points) moved to Won't for this release.** Weekly totals on an admin page need a server, which we decided not to run (PB-09). Its goal, learning whether guides help, is covered by PB-13 reports and the usability test.
- **PB-13** is a GitHub issue form: "reports listed for admins" = the issues with the `guide problem` label; "marked resolved" = closing the issue.
- **PB-14** re-scoped to "delete my data" (no accounts). Calendar events already imported cannot be deleted by the app; the privacy page says so.
- **PB-17** covers the unibz offices already in the app. The Questura and the Agenzia delle Entrate need verified addresses and hours first: new item PB-23 ([#36](https://github.com/alihamzazaka/aglie-ankora/issues/36)).

## Sprint Backlog (forecast 15 points)

| Story | Pts | Pull request | Owner | Reviewer |
| --- | --- | --- | --- | --- |
| PB-08 Phone/SIM guide (carried over) | 5 | [#31](https://github.com/alihamzazaka/aglie-ankora/pull/31) | Ali (research and build); AbuBakar double-checks the facts in a phone shop | Mohammad (also checks the guides, #23) |
| PB-13 Report a guide problem | 2 | [#32](https://github.com/alihamzazaka/aglie-ankora/pull/32) | Ali, AbuBakar (form wording) | Mohammad |
| PB-16 Link from empty search (carried over) | 3 | [#33](https://github.com/alihamzazaka/aglie-ankora/pull/33) | Ali | Mohammad |
| PB-14 Privacy page and delete my data | 2 | [#34](https://github.com/alihamzazaka/aglie-ankora/pull/34) | Ali | Mohammad |
| PB-17 Office pin, address, hours on each guide | 3 | [#35](https://github.com/alihamzazaka/aglie-ankora/pull/35) | Ali | Mohammad |

**Why 15, not 18:** dropping PB-15 removed 3 points, and the Sprint 2 lesson was to leave time for review and checking.

## Other Sprint 3 work (no points)

| Task | Owner | Issue |
| --- | --- | --- |
| Approve the Sprint 2 pull request and record the Sprint 1 review | Mohammad | [#30](https://github.com/alihamzazaka/aglie-ankora/pull/30), [#20](https://github.com/alihamzazaka/aglie-ankora/issues/20) |
| Record the guide checks for all 13 guides | Mohammad | [#21](https://github.com/alihamzazaka/aglie-ankora/issues/21), [#23](https://github.com/alihamzazaka/aglie-ankora/issues/23) |
| Collect stakeholder feedback in the sheet | AbuBakar, Ali | [#22](https://github.com/alihamzazaka/aglie-ankora/issues/22) |
| Usability test with 3 international students | AbuBakar | [#25](https://github.com/alihamzazaka/aglie-ankora/issues/25) |
| Manual test checklist before the Review | AbuBakar | [#26](https://github.com/alihamzazaka/aglie-ankora/issues/26) |
| Browser walkthrough with checks for every Sprint 3 story | Ali | [evidence/sprint-3](evidence/sprint-3) |

## How we work in Sprint 3

- Each story has its own branch and pull request into `sprint-2` (PB-16 is stacked on PB-13). A story is Done when its pull request is approved and merged, and every Definition of Done item is ticked.
- The `sprint-3` branch combines all story branches so the increment can be tried before review: https://alihamzazaka.github.io/aglie-ankora/sprint-3/
- Tests are written first for new logic (TDD): `tests/report.test.js`, `tests/offices.test.js`, the privacy test in `tests/features.test.js`, and the journey tests for the phone guide.

## Note

Because of the visa delay, most Sprint 3 development took place on 22–23 December 2026, as commit dates show.
