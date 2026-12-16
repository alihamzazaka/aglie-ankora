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
