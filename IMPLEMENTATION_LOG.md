# Implementation log

## 2026-12-08

**App setup**
- Saved the master prompt, then copied the German Mastery 180 app into `apps/italian` and adapted it:
  - Italian alphabet and sounds page, with IPA.
  - Display modes: `it`, `it-bn`, `it-bn-en`, `it-pron`.
  - Storage name and backup check `italian-mastery-180`.
  - `it-IT` synthetic voice, labelled as such.
- Replaced the Goethe profiles with six separate profiles: PLIDA A1/A2, CILS A1/A2, CELI Impatto and CELI 1. The formats are not assumed to match. Only the facts confirmed on the official sites are filled in; everything else is `null` and marked unverified.
- Replaced the Germany page with the Italy information centre. It has dated official sources and a disclaimer, and it never claims that all visas need A1 or A2.

**Content tooling**
- Wrote the Italian content validator. It checks:
  - which characters Italian fields may use (straight apostrophe only);
  - that the IPA is written between slashes;
  - that nouns start with an article, except days, months, mezzogiorno and mezzanotte, which are normally used without one;
  - that example sentences contain the word (accents are normalised and verb forms are accepted);
  - that Bangla fields contain Bangla letters.
- Added a `vocab.ipa` field and showed the IPA on lesson cards, flashcards, topic pages and the reference table.

**Lessons**
- Wrote lessons 3-60 in batches of about 6 (A0: 3-6, A1: 7-48, A2: 49-60). Validation reports 0 errors.

**Final pass**
- Fixed the text that still said the course was being built, and corrected "a Italian" to "an Italian".
- Wrote the docs.
- All 121 tests pass, the build succeeds, and the budget check is OK.
- Deployed to `docs/` with the CNAME `italian.skilldev.org`.
