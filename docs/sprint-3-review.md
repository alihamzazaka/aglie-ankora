# Sprint 3 Review

**Date:** 23 December 2026. **Increment:** https://alihamzazaka.github.io/aglie-ankora/sprint-3/ (preview of all Sprint 3 stories; pull requests #31–#35).
**Sprint Goal met (implementation):** yes. Every procedure now has a guide; students can report a wrong guide, see the office on a map and see and delete their data.
Whether the stories count as Done depends on Mohammad's approvals and the recorded guide checks (see the table).

## Demonstrated

| Story | Shown | Evidence | Done? |
| --- | --- | --- | --- |
| PB-08 Phone/SIM guide | 13th guide, recommended to everyone, in three languages | [14-guide-phone-sim](evidence/sprint-3/14-guide-phone-sim.png) | When #31 is approved and all guides have `lastVerified` (#21, #23) |
| PB-13 Report a guide problem | "Report a problem" on every guide opens a prefilled issue form | [14-guide-phone-sim](evidence/sprint-3/14-guide-phone-sim.png) (bottom) | When #32 is approved |
| PB-16 Empty search | "Report missing information" with the search words filled in | [16-search-empty-report](evidence/sprint-3/16-search-empty-report.png) | When #33 is approved |
| PB-14 Privacy | Privacy page listing what is kept; delete with confirmation | [17-privacy-phone](evidence/sprint-3/17-privacy-phone.png) | When #34 is approved |
| PB-17 Offices | Offices on the permit, residence, health and enrolment guides; map pin on tap | [15-guide-offices-phone](evidence/sprint-3/15-guide-offices-phone.png) | When #35 is approved |

Quality: 78 automated tests (68 after Sprint 2); 47 browser checks at 320–768 px and desktop, in three languages
([result](evidence/sprint-3/walkthrough-result.txt)). A flaky check (fixed pause after reload) was found and fixed.

## Product Goal

"A new international student can enter their situation and follow a personalised checklist for the six core arrival
procedures, with deadlines, guides and reminders, without searching other websites." **Reached in the product**; it
becomes fully true when the guides are recorded as checked against their sources and real students confirm it in the usability test.

## Stakeholder feedback

From the [feedback sheet](evidence/sprint-2/stakeholder-feedback.xlsx) (Sprint 2 feedback, #22) and the usability test (#25). To be filled in from the sheet:

| # | Who (role, no name) | Feedback | Decision (accept, postpone, reject) and reason |
| --- | --- | --- | --- |
| | | | |

## Product Backlog changes

- PB-15 moved to Won't (needs a server).
- PB-23 added: Questura and Agenzia delle Entrate offices, after their details are verified.
- Remaining after the project: PB-23, the Won't items, and anything raised by the feedback above.
