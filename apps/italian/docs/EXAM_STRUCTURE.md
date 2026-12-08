# PLIDA, CILS and CELI at A1 and A2

Checked on the official sites on 2026-12-08. The data lives in `src/data/exam-config/index.ts`.

These are **three separate systems**. The app does not assume that their formats match. It fills in only what was confirmed and leaves every other value `null`, marked "not verified".

| System | Body | Levels in this course | Confirmed | Not verified |
|---|---|---|---|---|
| PLIDA | Società Dante Alighieri | PLIDA A1, PLIDA A2 | Four skills tested (Ascolto, Lettura, Scrittura, Parlato). PLIDA A2 inItalia exists for the EU long-term permit and is taken only in Italy. PLIDA Juniores exists | Timings and points. The official pages disagree on whether adult PLIDA starts at A1 or A2. A local committee page gives 18/30 per skill, which is unconfirmed |
| CILS | Università per Stranieri di Siena | CILS A1, CILS A2 | 60 points in total. Each skill is scored separately and must reach its own pass threshold. A failed skill can be retaken within 18 months. Versions: integrazione in Italia, standard, bambini (8-11), adolescenti (12-16). Results take about 3 months | Parts, minutes and points per section |
| CELI | Università per Stranieri di Perugia | CELI Impatto (A1), CELI 1 (A2) | CELI Impatto = A1 and CELI 1 = A2. Certificates do not expire. CELI immigrati (A1-B1) and CELI adolescenti (A2-B2) exist | Parts, minutes and points. The description PDFs could not be fetched |

Sources:
- PLIDA: https://plida.dante.global/it/esami-plida/ and https://plida.dante.global/it/plida_a2_initalia/
- CILS: https://cils.unistrasi.it/1/98/Esami_CILS.htm and https://cils.unistrasi.it/1/117/83/La_valutazione.htm
- CELI: https://cvcl.unistrapg.it/pagine/esami-celi-generici

Before relying on any of this, confirm it with the exam centre. Formats and dates change.
