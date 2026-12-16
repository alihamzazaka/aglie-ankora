# Product Backlog

Ankora, Team Newbies. Source: Deliverable 2 (Product Vision and Initial Product Backlog).
Each story is a GitHub issue with its acceptance criteria and the Definition of Done as a checklist.
Task board: [GitHub Projects](https://github.com/users/alihamzazaka/projects/1/views/2).

**Product Goal.** By the end of Sprint 3, a new international student can enter their situation and follow a
personalised checklist for the six core arrival procedures, with deadlines, guides and reminders, without searching other websites.

19 stories, 65 points, in priority order. Priority uses MoSCoW. Size uses story points (1, 2, 3, 5, 8) agreed with
Planning Poker, with PB-06 as the 2-point reference. No story is above 5 points. Assumed velocity: about 17 points per Sprint.

| ID | Story | User story | Priority | Pts | Depends on | Sprint | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PB-01 | Repository, CI and public test URL | As the team, we want a repo, CI and a public test URL, so that every increment can be demonstrated. | Must | 3 | — | Sprint 1 | [#1](https://github.com/alihamzazaka/aglie-ankora/issues/1) |
| PB-02 | Student onboarding profile | As a new student, I want to answer four questions about my situation, so that I only see steps that apply to me. | Must | 3 | PB-01 | Sprint 1 | [#2](https://github.com/alihamzazaka/aglie-ankora/issues/2) |
| PB-03 | Urgent procedure guides | As a new student, I want guides for the codice fiscale and my right-to-stay procedure, so that I do the most urgent steps correctly. | Must | 3 | — | Sprint 1 | [#3](https://github.com/alihamzazaka/aglie-ankora/issues/3) |
| PB-04 | Personalised ordered checklist | As a new student, I want a checklist of my steps in the right order, so that I know what to do first. | Must | 5 | PB-02, PB-03 | Sprint 1 | [#4](https://github.com/alihamzazaka/aglie-ankora/issues/4) |
| PB-05 | Mobile-friendly step guide view | As a new student, I want to open a step's guide on my phone, so that I know where to go and what to bring. | Must | 3 | PB-03, PB-04 | Sprint 1 | [#5](https://github.com/alihamzazaka/aglie-ankora/issues/5) |
| PB-06 | Progress tracking | As a new student, I want to tick off steps, so that I see what is left. | Must | 2 | PB-04 | Sprint 2 | [#6](https://github.com/alihamzazaka/aglie-ankora/issues/6) |
| PB-07 | Deadline warnings | As a non-EU student, I want to see the days left for each deadline, so that I don't miss one. | Must | 3 | PB-02, PB-04 | Sprint 2 | [#7](https://github.com/alihamzazaka/aglie-ankora/issues/7) |
| PB-08 | Remaining procedure guides | As a new student, I want guides for residence, health, unibz enrolment, bank and phone, so that I finish all steps in one place. | Must | 5 | PB-03, PB-05 | Sprint 2 | [#8](https://github.com/alihamzazaka/aglie-ankora/issues/8) |
| PB-09 | Account registration and login | As a student, I want an account, so that my progress is kept on any device. | Should | 5 | PB-01, PB-06 | Sprint 2 | [#9](https://github.com/alihamzazaka/aglie-ankora/issues/9) |
| PB-10 | Document checklist | As a student, I want one list of all documents I need, so that I can prepare before travelling. | Should | 3 | PB-05 | Sprint 2 | [#10](https://github.com/alihamzazaka/aglie-ankora/issues/10) |
| PB-11 | Deadline email reminders | As a student, I want an email before a deadline, so that I act in time. | Should | 5 | PB-07, PB-09 | Sprint 3 | [#11](https://github.com/alihamzazaka/aglie-ankora/issues/11) |
| PB-12 | Admin guide editor | As a content maintainer, I want to edit guides in a web form, so that they stay correct. | Should | 5 | PB-09 | Sprint 3 | [#12](https://github.com/alihamzazaka/aglie-ankora/issues/12) |
| PB-13 | Report a guide problem | As a student, I want to report a wrong guide, so that it gets fixed. | Should | 2 | PB-05, PB-12 | Sprint 3 | [#13](https://github.com/alihamzazaka/aglie-ankora/issues/13) |
| PB-14 | Delete user account and data | As a student, I want to delete my account and data, so that I control my personal data. | Should | 2 | PB-09 | Sprint 3 | [#14](https://github.com/alihamzazaka/aglie-ankora/issues/14) |
| PB-15 | Anonymous guide usefulness metrics | As the Product Owner, I want anonymous usage counts and "Was this helpful?" ratings, so that we can test whether Ankora works. | Should | 3 | PB-05, PB-12 | Sprint 3 | [#15](https://github.com/alihamzazaka/aglie-ankora/issues/15) |
| PB-16 | Search guides | As a student, I want to search guides, so that I find answers fast. | Could | 3 | PB-05 | Later | [#16](https://github.com/alihamzazaka/aglie-ankora/issues/16) |
| PB-17 | Map of offices | As a student, I want offices on a map, so that I can plan visits. | Could | 3 | PB-05 | Later | [#17](https://github.com/alihamzazaka/aglie-ankora/issues/17) |
| PB-18 | Export deadlines to calendar | As a student, I want deadlines in my calendar, so that I see them with my other plans. | Could | 2 | PB-07 | Later | [#18](https://github.com/alihamzazaka/aglie-ankora/issues/18) |
| PB-19 | Italian interface | As a student, I want the interface in Italian, so that I understand it more easily. | Could | 5 | — | Later | [#19](https://github.com/alihamzazaka/aglie-ankora/issues/19) |

**Won't (this release):** housing search, document upload, booking office appointments, buddy chat.

Sprints 2 and 3 are tentative and are reordered after each Sprint Review.
See [definition-of-done.md](definition-of-done.md) and [sprint-1-plan.md](sprint-1-plan.md).
