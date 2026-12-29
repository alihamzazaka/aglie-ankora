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

Quality: 92 automated tests (68 after Sprint 2); 53 browser checks at 320–768 px and desktop, in three languages
([result](evidence/sprint-3/walkthrough-result.txt)). A flaky check (fixed pause after reload) was found and fixed.

## Code review (22 December)

Mohammad **requested changes** on the Sprint 2 pull request [#30](https://github.com/alihamzazaka/aglie-ankora/pull/30),
and the automated Copilot review commented on #31–#35. Every point was fixed the same day, with a test written first,
and a new review was requested:

| PR | Review finding | Fix |
| --- | --- | --- |
| #30 | Swiss (and EEA) citizens were sent down the non-EU path | EU choice and EU-only guides name the EEA and Switzerland |
| #30 | Calendar export had only the opening date of an application window | Both opening and closing deadline are exported |
| #30 | "Open now" used the device timezone | Worked out in Europe/Rome (`src/hours.js`) |
| #30 | Main site and preview deleted each other's offline cache | Caches named after their scope |
| #30 | Search missed "who" and "time" text | Search covers everything a guide shows |
| #30 | Checklist animation could not be paused (WCAG 2.2.2) | Pause button on the checklist too |
| #31 | "An Italian SIM costs less than roaming" is wrong for EU/EEA SIMs | Qualified, with the EU roaming source |
| #32 | README described the PB-16 link before it existed | Sentence moved to PB-16 |
| #33 | Enter on an empty search opened the report form | Enter follows only real results |
| #34 | Walkthrough on the branch checked other stories; no delete without a profile | Privacy-only checks; delete whenever data is saved |
| #35 | Only the next opening time was shown | Whole week of opening hours on every office |

The stories count as Done only after the new approvals.

## Product Goal

"A new international student can enter their situation and follow a personalised checklist for the six core arrival
procedures, with deadlines, guides and reminders, without searching other websites." **Reached in the product**; it
becomes fully true when the guides are recorded as checked against their sources and real students confirm it in the usability test.

## Stakeholder feedback

From the [feedback sheet](evidence/sprint-2/stakeholder-feedback.xlsx) (#22). 14 people, all non-EU, tried the **Sprint 2** version
in December 2026: ease of use 4.8 out of 5, usefulness 4.4 out of 5. Ten named nothing to improve. The other four:

| # | Who (role, no name) | Feedback | Proposed decision and reason (Mohammad to confirm) |
| --- | --- | --- | --- |
| 5 | Friend | Personal online help or a question form | Postpone: needs people to answer. "Report a problem" (PB-13) covers mistakes in the guides only |
| 7 | Friend | Could not find the mobile app | Accept: the app can be installed from the browser, but nothing in it says so; add a hint |
| 11 | Friend | Could not find it on the university page | Postpone: needs the agreement of unibz |
| 14 | Friend | Entertainment places or events at the university | Reject: outside the Product Goal |

No feedback on the Sprint 3 version is recorded yet. The usability test (#25) is still open.

## Product Backlog changes

- PB-15 moved to Won't (needs a server).
- PB-23 added: Questura and Agenzia delle Entrate offices, after their details are verified.
- Remaining after the project: PB-23, the Won't items, and anything raised by the feedback above.
