# Italian Mastery 180: project status

Last updated: 2026-12-08

## Live

- Site: https://italian.skilldev.org. It is published from `docs/` on `main`. Deploy with `cd apps/italian && npm run deploy`.
- DNS: a CNAME record `italian` → `mahbub06ru4.github.io` is needed at the domain registrar. GitHub Pages is set to `main` and `/docs`, with the custom domain `italian.skilldev.org`.

## Done

| Area | What | Where |
|---|---|---|
| App | Adapted from the German edition: Italian display modes (it / it-bn / it-bn-en / it-pron), storage name, routes and navigation | `apps/italian/src` |
| Exams | PLIDA, CILS and CELI at A1 and A2 are kept as six separate profiles. Only the confirmed facts are shown: CILS is out of 60 points and each skill has its own pass threshold, and CELI Impatto is A1 and CELI 1 is A2. Timings and points are `null` and marked unverified | `/exam-format`, `src/data/exam-config` |
| Alphabet | Lessons 1 and 2: 26 letters (21 Italian, plus J K W X Y), 22 key sounds with IPA and Bangla guides, and alphabet checks | `/alphabet` |
| Lessons | Lessons 3 to 60 are written. Each word has its IPA, a Bangla pronunciation guide and its forms, and nouns always show their article and plural. Each lesson has 2 grammar points, 2 dialogues, 8 questions, a writing task and a speaking task | `src/data/lessons/l03.ts`–`l60.ts` |
| Italy information centre | Key terms for work (Decreto Flussi, nulla osta), visa and residence (permesso di soggiorno, questura, ricongiungimento), study, and settling in (codice fiscale, residenza, Comune). It includes a Bangla disclaimer and official links, checked on 2026-12-08 | `/life` |
| Skills and assessment | Writing, Speaking, Listening and Reading pages; weekly and monthly tests; a 20-question practice paper; the final-month plan | `/writing`, `/speaking`, `/weekly`, `/monthly`, `/exam`, `/final` |
| Docs | Curriculum map, exam structure, licensing and sources | `CURRICULUM_MAP.md`, `apps/italian/docs/` |

Checks:
- `npm run validate` reports 0 errors and 7 warnings (6 unverified exam profiles, plus the draft-content notice).
- All 121 tests pass.
- The entry JS is 99.1 KB gzip, against a 146 KB budget.

## Not done yet

- **Review:** all content is a draft. An Italian teacher and a Bangla reviewer must check it, including the IPA (open and closed e and o, stress).
- **Audio:** there are no native recordings. Listen buttons use the device's `it-IT` voice, labelled as synthetic.
- **Exam data:** PLIDA, CILS and CELI timings, parts and points are unverified. The CELI description PDFs could not be fetched, and the official PLIDA pages disagree on whether adult PLIDA starts at A1 or A2.
- **Later:**
  - Exam simulators for each system, built only after each format is verified.
  - Can-do self-assessment tracking.
  - More listening material.
  - A full QA pass on phones.
