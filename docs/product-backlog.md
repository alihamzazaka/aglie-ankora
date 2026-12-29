# Product Backlog

Ankora, Team Newbies. Source: Deliverable 2 (Product Vision and Initial Product Backlog), refined at the Sprint 2
Planning and the Sprint 2 Review. Each story is a GitHub issue with its acceptance criteria and the Definition of Done as a checklist.
Task board: [GitHub Projects](https://github.com/users/alihamzazaka/projects/1/views/2).

**Product Goal.** By the end of Sprint 3, a new international student can enter their situation and follow a
personalised checklist for the six core arrival procedures, with deadlines, guides and reminders, without searching other websites.

Priority uses MoSCoW. Size uses story points (1, 2, 3, 5, 8) agreed with Planning Poker, with PB-06 as the 2-point reference.
No story is above 5 points. Velocity so far: Sprint 1, 0 points Done (17 implemented, review missing); Sprint 2, 0 of 20 forecast points Done (15 are built and wait for Mohammad's approval on PR #30).

| ID | Story | Priority | Pts | Status | Sprint | Issue |
| --- | --- | --- | --- | --- | --- | --- |
| PB-01 | Repository, CI and public test URL | Must | 3 | In Review | Sprint 1 | [#1](https://github.com/alihamzazaka/aglie-ankora/issues/1) |
| PB-02 | Student onboarding profile | Must | 3 | In Review | Sprint 1 | [#2](https://github.com/alihamzazaka/aglie-ankora/issues/2) |
| PB-03 | Urgent procedure guides | Must | 3 | In Review (guide check [#21](https://github.com/alihamzazaka/aglie-ankora/issues/21)) | Sprint 1 | [#3](https://github.com/alihamzazaka/aglie-ankora/issues/3) |
| PB-04 | Personalised ordered checklist | Must | 5 | In Review | Sprint 1 | [#4](https://github.com/alihamzazaka/aglie-ankora/issues/4) |
| PB-05 | Mobile-friendly step guide view | Must | 3 | In Review | Sprint 1 | [#5](https://github.com/alihamzazaka/aglie-ankora/issues/5) |
| PB-06 | Progress tracking | Must | 2 | Done when PR [#30](https://github.com/alihamzazaka/aglie-ankora/pull/30) is approved | Sprint 2 | [#6](https://github.com/alihamzazaka/aglie-ankora/issues/6) |
| PB-07 | Deadline warnings | Must | 3 | Done when PR #30 is approved | Sprint 2 | [#7](https://github.com/alihamzazaka/aglie-ankora/issues/7) |
| PB-08 | Remaining procedure guides | Must | 5 | Phone guide built (PR [#31](https://github.com/alihamzazaka/aglie-ankora/pull/31)); guide checks #21, #23 | Sprint 2 → 3 | [#8](https://github.com/alihamzazaka/aglie-ankora/issues/8) |
| PB-10 | Document checklist | Should | 3 | Done when PR #30 is approved | Sprint 2 | [#10](https://github.com/alihamzazaka/aglie-ankora/issues/10) |
| PB-18 | Export deadlines to calendar (with a reminder 2 days before) | Could → Should | 2 | Done when PR #30 is approved | Sprint 2 | [#18](https://github.com/alihamzazaka/aglie-ankora/issues/18) |
| PB-19 | Italian (and German) interface | Could → Must | 5 | Done when PR #30 is approved | Sprint 2 | [#19](https://github.com/alihamzazaka/aglie-ankora/issues/19) |
| PB-16 | Search guides | Could | 3 | Link built (PR [#33](https://github.com/alihamzazaka/aglie-ankora/pull/33)); in review | Sprint 2 → 3 | [#16](https://github.com/alihamzazaka/aglie-ankora/issues/16) |
| PB-13 | Report a guide problem (GitHub issue form, no backend) | Should | 2 | In review (PR [#32](https://github.com/alihamzazaka/aglie-ankora/pull/32)) | Sprint 3 | [#13](https://github.com/alihamzazaka/aglie-ankora/issues/13) |
| PB-14 | Privacy page and delete my data (no account) | Should | 2 | In review (PR [#34](https://github.com/alihamzazaka/aglie-ankora/pull/34)) | Sprint 3 | [#14](https://github.com/alihamzazaka/aglie-ankora/issues/14) |
| PB-15 | Anonymous guide usefulness metrics | Won't (this release) | 3 | Dropped at Sprint 3 Planning: needs a server | Later | [#15](https://github.com/alihamzazaka/aglie-ankora/issues/15) |
| PB-17 | Offices with pin, address, hours on each guide | Could → Should | 3 | In review (PR [#35](https://github.com/alihamzazaka/aglie-ankora/pull/35)) | Sprint 3 | [#17](https://github.com/alihamzazaka/aglie-ankora/issues/17) |
| PB-23 | Questura and Agenzia delle Entrate offices on guides | Could | 2 | Split from PB-17; needs verified details | Later | [#36](https://github.com/alihamzazaka/aglie-ankora/issues/36) |
| PB-20 | Phrasebook for office counters | Could | 3 | Built in Sprint 2 without being planned; in review | Sprint 2 (unplanned) | [#27](https://github.com/alihamzazaka/aglie-ankora/issues/27) |
| PB-21 | Working-day deadline calculator | Could | 2 | Built in Sprint 2 without being planned; in review | Sprint 2 (unplanned) | [#28](https://github.com/alihamzazaka/aglie-ankora/issues/28) |
| PB-22 | Install on phone and use offline | Could | 3 | Built in Sprint 2 without being planned; offline check on a real phone missing | Sprint 2 (unplanned) | [#29](https://github.com/alihamzazaka/aglie-ankora/issues/29) |
| PB-09 | Account registration and login | Won't (this release) | 5 | Dropped at Sprint 2 Planning | Later | [#9](https://github.com/alihamzazaka/aglie-ankora/issues/9) |
| PB-11 | Deadline email reminders | Won't (this release) | 5 | Replaced by the calendar reminder in PB-18 | Later | [#11](https://github.com/alihamzazaka/aglie-ankora/issues/11) |
| PB-12 | Admin guide editor | Won't (this release) | 5 | Guides are edited in `content/steps.js` through pull requests | Later | [#12](https://github.com/alihamzazaka/aglie-ankora/issues/12) |

**Sprint 3 changes:** PB-15 to Won't (needs a server); PB-17 split, PB-23 added for public offices.

**Sprint dates:** Sprint 1, 11–18 November; Sprint 2, 19 November – 2 December; Sprint 3, 3–23 December 2026. Everything in Sprint 3 closes by 23 December.

**Won't (this release):** accounts, email reminders, an admin editor, housing search, document upload, booking office appointments, buddy chat.

## Changes made in Sprint 2

| When | Change | Reason |
| --- | --- | --- |
| Sprint 2 Planning | PB-09 (accounts) dropped; PB-11 and PB-12, which depend on it, moved to Won't | Keeping answers only in the browser means no personal data on a server, no backend to run, and 15 points freed. The Product Owner accepted that progress does not follow the student to another device. |
| Sprint 2 Planning | PB-18 and PB-19 moved up into Sprint 2 | The calendar file with a 2-day alarm replaces email reminders. Offices in Bolzano work in Italian and German, so the interface is needed in both. |
| Sprint 2 Planning | PB-07 refined: 8 **working** days, "Due soon" from 7 days | Official sources count working days; 3 days' warning is too short to book a post-office kit. |
| Sprint 2 Planning | PB-19 refined: interface text only; guide translations belong to PB-08 | The story was marked "to be split before planning". |
| During Sprint 2 | PB-16 (search) added | Planned work was ahead of schedule and the Sprint Goal was not at risk. |
| Sprint 2 Review | PB-20, PB-21, PB-22 added | Built during the Sprint without being in the Backlog (see the retrospective). Recorded so that they are reviewed and tested like any story. |
| Sprint 2 Review | PB-14 re-scoped to "delete my data"; PB-13 as a GitHub issue form | No accounts and no backend after the PB-09 decision. |
| Sprint 2 Review | Feedback from the [feedback sheet](evidence/sprint-2/stakeholder-feedback.xlsx) | See [sprint-2-review.md](sprint-2-review.md). |

See [definition-of-done.md](definition-of-done.md), [sprint-2-plan.md](sprint-2-plan.md) and [sprint-2-review.md](sprint-2-review.md).
