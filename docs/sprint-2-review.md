# Sprint 2 Review

**Increment:** https://alihamzazaka.github.io/aglie-ankora/sprint-2/ (code: `sprint-2` branch, pull request [#30](https://github.com/alihamzazaka/aglie-ankora/pull/30)).
**Sprint Goal met:** yes, with one gap. Students see all their steps, tick them off, see days left and the
documents to prepare, in three languages. The phone/SIM guide is missing, and the nine new guides are not yet recorded as checked.

## What was demonstrated

| Story | Shown | Evidence |
| --- | --- | --- |
| PB-06 Progress | Tick a step; the cable car climbs and the "x of y" count updates; still there after reload | [04-journey-phone](evidence/sprint-2/04-journey-phone.png), [11-complete](evidence/sprint-2/11-complete.png) |
| PB-07 Deadlines | Days left on each step ("Mancano 6 giorni") and the permit due date, counted in working days without holidays | [05-journey-desktop](evidence/sprint-2/05-journey-desktop.png) |
| PB-08 Guides | 9 new guides (12 in total), EU/non-EU health split, bank "Recommended" | [06-guide-phone](evidence/sprint-2/06-guide-phone.png), [06-guide-desktop](evidence/sprint-2/06-guide-desktop.png) |
| PB-10 Documents | One list from the student's steps, each document once, print view | [07-documents-phone](evidence/sprint-2/07-documents-phone.png) |
| PB-16 Search | Search across guides, documents and offices in the chosen language, accents ignored | [10-search](evidence/sprint-2/10-search.png) |
| PB-18 Calendar | Download `.ics` with a reminder 2 days before each deadline | Test "calendar file is valid" in [features.test.js](../tests/features.test.js) |
| PB-17 (part) Offices | Offices per campus with opening hours, "open now", directions and phone | [08-help-phone](evidence/sprint-2/08-help-phone.png) |
| PB-19 Languages | Switch Italian → German → English; choice remembered | [09-journey-german](evidence/sprint-2/09-journey-german.png), [09-guide-german-phone](evidence/sprint-2/09-guide-german-phone.png) |
| Unplanned (PB-20–22) | Phrasebook, working-day calculator, install and offline | [12-phrases-phone](evidence/sprint-2/12-phrases-phone.png), [13-phrase-board-phone](evidence/sprint-2/13-phrase-board-phone.png) |

Quality: 68 automated tests pass (34 in Sprint 1); CI is green on every push; walkthrough at 360 px and desktop
with headless Chrome (`scripts/browser-check.js`).

## Progress towards the Product Goal

The Product Goal asks for six core procedures with deadlines, guides and reminders by the end of Sprint 3.

| Part of the goal | After Sprint 1 | After Sprint 2 |
| --- | --- | --- |
| Personalised checklist | Codice fiscale and right to stay | All steps for all 8 profiles |
| Guides for the six core procedures | 3 guides (drafts) | 12 guides; phone/SIM missing; all still drafts until checked |
| Deadlines | Shown as text | Counted from the arrival date, with warnings |
| Reminders | None | Calendar file with 2-day alarm (instead of email) |
| Without searching other websites | Partly | Documents, offices, costs and search in one place |

Remaining for Sprint 3: the phone guide, recorded guide checks, report-a-problem, office map and feedback from real students.

## Stakeholder feedback

Collected after the Sprint by Ali and AbuBakar ([#22](https://github.com/alihamzazaka/aglie-ankora/issues/22)) from
classmates, friends and friends of friends who are or were international students. Each answer is one row in
[stakeholder-feedback.xlsx](evidence/sprint-2/stakeholder-feedback.xlsx).

| # | Who (role, no name) | Feedback | Backlog change |
| --- | --- | --- | --- |
| | *Filled from the sheet* | | |

## Product Backlog changes from this Review

- PB-08 and PB-16 carried over to Sprint 3 (unmet acceptance criteria; see the plan for Sprint 3).
- PB-20, PB-21 and PB-22 added: built in Sprint 2 without being planned.
- PB-14 re-scoped to "delete my data"; PB-13 becomes a GitHub issue form.
- PB-17 moved up to Should: addresses and hours are done, pins on a map are missing.
- Changes from the feedback above: *to add from the sheet*.

See [product-backlog.md](product-backlog.md#changes-made-in-sprint-2).
