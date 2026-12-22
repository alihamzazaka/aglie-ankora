# Sprint 3 Retrospective

Draft prepared before the meeting on 23 December 2026 (Ali, Mohammad, AbuBakar). The team confirms or changes each point in the meeting.

## Sprint 2 actions: did they work?

| Action | Result in Sprint 3 |
| --- | --- |
| One pull request per story, review within 2 working days | Done: five story pull requests (#31–#35). Review time depends on Mohammad's approvals before the deadline |
| Nothing built without an issue | Done: every commit names its story; the walkthrough fix is recorded in the evidence |
| Daily 15-minute sync; board updated in the sync | To confirm in the meeting |
| Usability test mid-Sprint | Not mid-Sprint: the late start (visa) left no time before 22 December |
| Guide checks recorded the same week | Open: #21 and #23 |
| Manual test checklist before the Review | Open: #26 |
| Review time inside the forecast | Done: forecast cut from 18 to 15 points |

## What worked well

- Test-first for every new piece of logic; 92 tests, all green.
- Code review worked: Mohammad's review of #30 and the automated review of #31–#35 found 11 real problems (Swiss citizens, timezones, offline caches, a misleading cost claim). All were fixed with tests the same day.
- Small story branches and pull requests made each change easy to review.
- The browser walkthrough caught real problems (privacy page spacing, footer links) and a flaky check.
- Refining stories at planning (PB-15 dropped, PB-17 split) kept the forecast honest.

## What was difficult

- The late start compressed the Sprint into its last days, so feedback and testing with students came late.
- Review and guide checks still depend on one person (Mohammad).
- Stacked and parallel branches touching the same files (texts, styles) caused merge conflicts.

## Actions if the project continued

1. Start each Sprint's development in its first week; agree the first sync date at planning. Owner: Ali.
2. Pair on reviews so that two people can approve (Mohammad and AbuBakar). Owner: Mohammad.
3. Put new interface texts in one commit per story file section to reduce conflicts, or merge stories as soon as they are approved. Owner: Ali.
4. Usability test in the first week of a Sprint, on the previous increment. Owner: AbuBakar.
