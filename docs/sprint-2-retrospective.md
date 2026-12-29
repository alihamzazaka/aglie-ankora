# Sprint 2 Retrospective

Team: Ali Hamza (Scrum Master, facilitator), Mohammad Hussien (Product Owner) and AbuBakar (joined after Sprint 2;
took part as an observer and takes on actions for Sprint 3).

**Main finding.** We build fast but finish late: 23 planned points and 8 unplanned points were built, but none are Done yet,
because review, guide checks and feedback all happened after the work instead of during it.

## Sprint 1 actions

| Action from Sprint 1 | What we did in Sprint 2 | Effective? |
| --- | --- | --- |
| Review every change through a pull request before it counts | All Sprint 2 work went on a `sprint-2` branch and into one pull request (#30) | **Partly.** One large pull request at the end is hard to review; reviews should be per story. |
| Second team member checks guides with a written checklist | [guide-verification.md](guide-verification.md) written; Mohammad checked guides | **Partly.** The results were not recorded, so all 12 guides still show as drafts. |
| One repository and one board for the team (Sprint 1 had two: an Expo prototype and this web app) | Kept this repository; Sprint 1 issues copied in; the Expo prototype is no longer developed | **Yes.** |
| Keep the board up to date during the Sprint | The board was updated only after the Sprint | **No.** Repeated below with a fixed routine. |

## What worked well

- Pace: all six planned stories were built, plus search; tests doubled from 34 to 68; CI was green on every push.
- Each Sprint has its own public URL (`/` for Sprint 1, `/sprint-2/`), so we can show both increments side by side.
- Dropping accounts (PB-09) removed a backend, personal data on a server and 15 points of dependent work.
- Screenshots from an automated browser walkthrough give repeatable evidence on phone and desktop.

## What was difficult

- **Late start:** a visa delay for Ali pushed most of the work to the end; the professor agreed to the late submission.
- **One-person bottleneck:** all code was written by Ali; Mohammad had little to review until the end.
- **Scope creep:** a visual redesign, a phrasebook, a deadline calculator and offline use (PB-20–22) were built
  without being in the Sprint Backlog, while the planned phone guide was forgotten.
- **No feedback during the Sprint:** nobody outside the team used the increment before the Review.
- **Acceptance criteria drift:** the PB-16 "report missing information" link was missed; PB-07's threshold changed and had to be recorded afterwards.

## Was the forecast realistic?

| | Points |
| --- | --- |
| Forecast | 20 (PB-06, 07, 08, 10, 18, 19) |
| Added during the Sprint | 3 (PB-16) |
| Built without planning | 8 (PB-20, 21, 22) |
| Done | 0 (PR #30 was not approved by 29 December) |
| Not Done | 23: 15 built and waiting for approval (PB-06, 07, 10, 18, 19); 8 incomplete (PB-08: phone guide and guide checks; PB-16: missing link) |

Realistic for building, not for finishing. We planned development capacity but not review, checking and testing time.
For Sprint 3 we keep the forecast at 18 points and count review time in it.

## Actions for Sprint 3

Sprint 3 runs 3–23 December 2026 and ends at the Deliverable 5 deadline (23 December, 23:55). Every open
Sprint 1 and Sprint 2 item is closed or carried over by then.

| # | Action | Owner | How we know it worked |
| --- | --- | --- | --- |
| 1 | One pull request per story; review within 2 working days; at most 2 stories In Review at once | Mohammad | Every Sprint 3 story has its own approved pull request |
| 2 | Nothing is built without an issue on the board; new ideas go to the Product Backlog first | Ali | No commit without a `PB-` or issue number |
| 3 | A 15-minute sync every working day until the Sprint ends; the board is updated during the sync | Ali | Board history shows changes every working day |
| 4 | Usability test with 3 international students in the middle of the Sprint, not after it | AbuBakar | Results in the feedback sheet before the Review ([#25](https://github.com/alihamzazaka/aglie-ankora/issues/25)) |
| 5 | Guide checks recorded the same week; no guide shown as "draft" at the Review | Mohammad | `lastVerified` set on all guides ([#21](https://github.com/alihamzazaka/aglie-ankora/issues/21), [#23](https://github.com/alihamzazaka/aglie-ankora/issues/23)) |
| 6 | Run the manual test checklist before the Review | AbuBakar | Checklist result attached to the Sprint 3 Review ([#26](https://github.com/alihamzazaka/aglie-ankora/issues/26)) |
