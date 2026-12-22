# Definition of Ready and Definition of Done

From Deliverable 2. The review steps follow the version in
[Mohamed7422/ankora](https://github.com/Mohamed7422/ankora/blob/main/docs/definition-of-done.md).

## Definition of Ready

A story can be selected for a Sprint when:

- it meets INVEST;
- its acceptance criteria are clear and testable;
- it is 5 story points or less;
- its dependencies are Done or planned in the same Sprint.

## Definition of Done

A story is Done only when:

1. every acceptance criterion is met;
2. the other developer has reviewed the code (through a pull request from Sprint 2 on);
3. the automated tests pass in CI;
4. it is deployed to the public URL and works on a phone (360 px) and on desktop;
5. any guide content has been checked against its official sources by the second team member, and its `lastVerified` date is set.

Each story issue repeats this list as a checklist. A story is closed only when every item is ticked.
Points of a story that is not Done are not counted as completed, even if most of the work is finished.

## Changes after Sprint 1

Agreed at the Sprint 2 Planning, because no Sprint 1 story reached Done:

- Item 2 now means an **approved pull request** review on GitHub; a review in chat or in person does not count.
- Item 4 adds: works in **Italian, German and English**, and with the keyboard only.
- Item 5 adds: the guide no longer shows the "draft" label in the app (its `lastVerified` date is set).
- A story built outside the Sprint Backlog is first added to the Product Backlog, then goes through the same list.

From Sprint 3, item 4 also means the [manual test checklist](https://github.com/alihamzazaka/aglie-ankora/issues/26) was run.
