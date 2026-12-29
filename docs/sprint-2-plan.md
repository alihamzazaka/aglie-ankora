# Sprint 2 plan

**Sprint period:** 19 November – 2 December 2026 (two weeks). Sprint 1 ran 11–18 November; Sprint 3 runs 3–23 December.
**Open items** from this Sprint (review in #30, guide checks #21 and #23, feedback #22) close by 23 December 2026.
**Sprint Goal:** A new international student can see all their arrival steps, tick them off, see how many days are
left for each deadline and which documents to prepare, in Italian, German or English.

## Inputs from Sprint 1

- No Sprint 1 story met the Definition of Done: all five were implemented and deployed, but none was reviewed by
  the other developer, and the three guides were not checked against their sources. Implementation capacity was
  about 17 points; the bottleneck was review, not development.
- Sprint 1 retrospective actions, applied in this Sprint: see [sprint-2-retrospective.md](sprint-2-retrospective.md#sprint-1-actions).

## Backlog refinement at planning

- **PB-09 (accounts, 5 points) dropped**, with PB-11 and PB-12 that depend on it. Answers stay in the browser, so
  there is no server holding personal data. The calendar export (PB-18) gives reminders instead of email.
- **PB-07:** the permit is due 8 *working* days after arrival (Italian public holidays excluded); "Due soon" shows from 7 days, not 3.
- **PB-19:** interface text only (Italian default, German, English). Translating guide content is part of PB-08.
- **PB-08:** every guide keeps the PB-03 format; health is split into EU and non-EU; bank and phone are "Recommended".

## Sprint Backlog (forecast 20 points)

| Story | Pts | Why now |
| --- | --- | --- |
| PB-06 Progress tracking | 2 | Must; needed for the "what is left" part of the goal |
| PB-07 Deadline warnings | 3 | Must; missing the permit deadline is the biggest risk for non-EU students |
| PB-08 Remaining procedure guides | 5 | Must; completes the six core procedures of the Product Goal |
| PB-10 Document checklist | 3 | Should; students prepare documents before travelling |
| PB-18 Export deadlines to calendar | 2 | Replaces email reminders after dropping PB-09 |
| PB-19 Italian and German interface | 5 | Offices in Bolzano work in Italian and German |
| Carry-over: Sprint 1 code review ([#20](https://github.com/alihamzazaka/aglie-ankora/issues/20)) and guide check ([#21](https://github.com/alihamzazaka/aglie-ankora/issues/21)) | 0 | Finish Sprint 1 stories before counting them |

**Added during the Sprint:** PB-16 Search guides (3 points), once the planned stories were ahead of schedule.

**Capacity.** Two developers. Ali builds and deploys; Mohammad reviews every change and checks guide content.
We kept the forecast close to Sprint 1 (17 → 20 points) because the implementation pace held, and put the review
first so that points are actually Done.

## Tasks

| Story | Task | Owner |
| --- | --- | --- |
| PB-06 | Progress store, "x of y done", kept after reload, with tests | Ali |
| PB-07 | Working-day deadlines with Italian holidays, status per step, with tests | Ali |
| PB-08 | Write nine guides from official sources, in three languages | Ali |
| PB-08 | Check each guide against its sources; set `lastVerified` ([#23](https://github.com/alihamzazaka/aglie-ankora/issues/23)) | Mohammad |
| PB-10 | Document list built from the student's steps, print view | Ali |
| PB-18 | `.ics` file with a reminder 2 days before each deadline; test the format | Ali |
| PB-18 | Import the file into Google Calendar and Outlook | Mohammad |
| PB-19 | Interface text in three languages, language switch, remembered choice | Ali |
| PB-16 | Search in guides, documents and offices, accent-insensitive | Ali |
| All | Phone (360 px) and desktop walkthrough with screenshots | Ali |
| All | Review the Sprint 2 pull request ([#30](https://github.com/alihamzazaka/aglie-ankora/pull/30)) | Mohammad |
| All | Accessibility pass: keyboard, focus, reduced motion | Ali |

## Definition of Done changes

See [definition-of-done.md](definition-of-done.md#changes-after-sprint-1). In short: review only through an approved
pull request, the three languages checked, and no guide shown as a draft.

## Where to find it

- Stories and tasks: the [Sprint 2 milestone](https://github.com/alihamzazaka/aglie-ankora/milestone/2) and the [task board](https://github.com/users/alihamzazaka/projects/1/views/2).
- Code: the `sprint-2` branch, pull request [#30](https://github.com/alihamzazaka/aglie-ankora/pull/30).
- Increment: https://alihamzazaka.github.io/aglie-ankora/sprint-2/; screenshots in [evidence/sprint-2](evidence/sprint-2).

## Note

Because of a visa delay for Ali, the Sprint 2 work was pushed to GitHub on 15 December 2026. The professor
agreed to the late submission. Commit and issue dates show when the work was recorded.
