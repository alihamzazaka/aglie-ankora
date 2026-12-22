# Guide verification (PB-03)

Tests check that every guide has all its sections and an `https` source. They cannot check that the facts are true,
so the second team member checks each guide by hand against its official sources (Definition of Done, item 5).

## How to check a guide

1. Open the guide in the app and its entry in `content/steps.js`.
2. Open each source link and compare, field by field, using the list below.
3. Fix anything that is wrong or out of date in `content/steps.js`.
4. Set `lastVerified` to today's date (YYYY-MM-DD). The draft label disappears.
5. Tick the guide in the guide-check issue and note anything you changed.

For each guide, confirm: **who** it applies to, **where** to go, the **steps**, the **documents**, the **cost**,
the **deadline**, and that each **source link** opens and is official.

## Guides in Sprint 1

| Guide | Facts to check | Sources | Checked by, date |
| --- | --- | --- | --- |
| Codice fiscale | Free; form AA4/8; Agenzia delle Entrate Bolzano by appointment; routes via consulate, Universitaly or the permit procedure | [unibz guide](https://guide.unibz.it/en/life-on-campus/international-students/eu-citizens), [University of Bologna](https://www.unibo.it/en/services-and-opportunities/study-grants-and-subsidies/the-italian-tax-code) | |
| Permesso di soggiorno | Within 8 working days of arrival; kit from a Sportello Amico post office; fees 116.46 euro (16 + 30 + 70.46); document list; Questura appointment | [unibz guide for non-EU students](https://guide.unibz.it/en/life-on-campus/international-students/non-eu), [Poste Italiane](https://www.poste.it/guida-rilascio-e-rinnovo-permesso-di-soggiorno) | |
| Declaration of presence | Stays of 90 days or less; entry stamp counts if entered from outside Schengen; otherwise Questura of Bolzano within 8 days; free | [University of Bologna](https://www.unibo.it/en/study/enrolment-fees-and-other-procedures/degree-programmes/visa-and-rules-for-residence-in-italy/on-arrival-in-italy-declaration-of-presence-and-residence-permit-permesso-di-soggiorno-for-exchange-students) | |

Known open points: sources disagree on whether the 8 days are calendar or working days, and permit fees differ
between sources. The declaration of presence has no Bolzano-specific source yet; ask the Questura or the unibz Welcome Office.

## Guides added in Sprint 2 (PB-08)

Checked by Mohammad in [#23](https://github.com/alihamzazaka/aglie-ankora/issues/23), using the same list as above
(who, where, steps, documents, cost, deadline, sources). Fill in the last column and set `lastVerified` in `content/steps.js`.

| Guide (`id` in `content/steps.js`) | Changes made | Checked by, date |
| --- | --- | --- |
| Housing (`housing`) | | |
| Health, EU (`health-eu`) | | |
| Health, non-EU (`health-non-eu`) | | |
| unibz enrolment and Student Card (`enrolment`) | | |
| Questura appointment (`questura`) | | |
| Residence, EU (`residence-eu`) | | |
| Residence, non-EU (`residence-non-eu`) | | |
| Public transport (`transport`) | | |
| Bank account (`bank`) | | |
| Phone / SIM (`phone`), added in Sprint 3 ([#31](https://github.com/alihamzazaka/aglie-ankora/pull/31)); source: [Study in Italy](https://studyinitaly.esteri.it/Static/InformazioniSoggiorno) | | |
