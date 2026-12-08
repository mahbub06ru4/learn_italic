import { planLesson } from '../curriculum/plan';
import { LESSONS } from './index';

/** Italian text: Latin letters, accented vowels, digits and normal punctuation (straight apostrophe only). No Bangla characters (such as ।). */
const IT = /^[A-Za-zàèéìíòóùúÀÈÉÌÒÙ0-9 \n.,;:!?'"«»()\-–…/%€&+]+$/;
/** IPA between slashes; no Bangla, no digits. */
const IPA = /^\/[^/0-9ঀ-৿]+\/( [^/]*)?$/;
const BN = /[ঀ-৿]/;
/** Lower case, accents removed (perché → perche). */
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const PRON = new Set(['io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro', 'ho', 'ha', 'hai', 'sono', 'è', 'mi', 'ti', 'si']);
const POS = new Set(['noun', 'verb', 'adjective', 'phrase', 'other']);
// Days, months, midday and midnight are normally used without an article.
const NO_ARTICLE = /^(lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|mezzogiorno|mezzanotte)$/;
const ARTICLE = /^(il |lo |la |i |gli |le |l')/;

/** Lower-case stem used to check that an example uses the word (verbs change their endings, nouns and adjectives their last vowel). */
function stemOf(word: string, pos: string): string {
  const w = norm(word.replace(ARTICLE, '').split(/[ ,/(]/)[0]);
  if (pos === 'verb') { const r = w.replace(/(arsi|ersi|irsi|are|ere|ire|rre)$/, ''); return r.length >= 3 ? r : w.slice(0, 3); }
  return w.length > 3 ? w.slice(0, w.length - 1) : w;
}

/** Returns a list of problems; empty means the lesson data is consistent. */
export function validateLessons(lessons = LESSONS): string[] {
  const e: string[] = [];
  const ids = new Set<string>();
  const uniq = (id: string) => { if (ids.has(id)) e.push(`duplicate id ${id}`); ids.add(id); };
  const it = (id: string, s: string) => { if (!IT.test(s)) e.push(`${id}: Italian text has unexpected characters: ${s}`); };
  for (const l of lessons) {
    const meta = planLesson(l.unit);
    if (!meta || meta.n < 3 || l.id !== `l${String(l.unit).padStart(2, '0')}`) e.push(`${l.id}: not a plan lesson (3 to 60)`);
    if (l.objectives.length < 2) e.push(`${l.id}: needs objectives`);
    if (l.vocabulary.length < 10) e.push(`${l.id}: fewer than 10 vocabulary items`);
    if (l.grammar.length !== 2) e.push(`${l.id}: expected 2 grammar points`);
    if (l.dialogues.length !== 2) e.push(`${l.id}: expected 2 dialogues`);
    if (l.questions.length < 8) e.push(`${l.id}: fewer than 8 questions`);
    for (const v of l.vocabulary) {
      uniq(v.id); it(v.id, v.it); it(v.id, v.example.it);
      if (!POS.has(v.pos)) e.push(`${v.id}: bad part of speech`);
      if (v.pos === 'noun' && !ARTICLE.test(v.it) && !NO_ARTICLE.test(v.it)) e.push(`${v.id}: nouns need an article: ${v.it}`);
      if (!IPA.test(v.ipa)) e.push(`${v.id}: IPA must be written between slashes: ${v.ipa}`);
      const stem = stemOf(v.it, v.pos);
      // Irregular verbs may appear in a form listed in v.forms (vado, fatto, sono andato).
      const formWords = v.pos === 'verb' ? v.forms.split(/[ ,;/]+/).filter((w) => w.length > 1 && !PRON.has(w)).map(norm) : [];
      if (!norm(v.example.it).includes(stem) && !formWords.some((w) => norm(v.example.it).includes(w)))
        e.push(`${v.id}: example does not use the word (${stem})`);
      if (!BN.test(v.bn) || !BN.test(v.example.bn)) e.push(`${v.id}: missing Bangla`);
      if (!v.en || !v.pron || v.unitId !== l.id) e.push(`${v.id}: incomplete`);
      if (v.verification !== 'draft') e.push(`${v.id}: original content must stay draft until reviewed`);
    }
    for (const g of l.grammar) {
      uniq(g.id);
      if (g.examples.length < 3 || !g.commonMistakes.length || !BN.test(g.bn) || !g.en) e.push(`${g.id}: incomplete grammar point`);
      g.examples.forEach((x) => it(g.id, x.it));
    }
    for (const d of l.dialogues) for (const line of d.lines) { it(`${l.id}/${d.id}`, line.it); if (!BN.test(line.bn)) e.push(`${l.id}/${d.id}: missing Bangla`); }
    for (const q of l.questions) {
      uniq(q.id);
      if (new Set(q.options).size !== 4) e.push(`${q.id}: options not unique`);
      if (![0, 1, 2, 3].includes(q.answerIndex)) e.push(`${q.id}: bad answer index`);
      if (!q.explanationBn || !q.explanationEn || !BN.test(q.explanationBn)) e.push(`${q.id}: missing explanation`);
      if (q.unitId !== l.id || q.origin !== 'practice') e.push(`${q.id}: wrong unit or origin`);
    }
    const w = l.writing, s = l.speaking;
    if (!w || !BN.test(w.taskBn) || !w.taskEn || w.checklist.length < 2 || w.usefulPhrases.length < 2) e.push(`${l.id}: incomplete writing task`);
    else {
      it(`${l.id}/writing`, w.model);
      const words = w.model.split(/\s+/).filter(Boolean).length;
      if (words < w.minWords || words > w.maxWords * 1.3) e.push(`${l.id}: model answer has ${words} words (task ${w.minWords}-${w.maxWords})`);
    }
    if (!s || !BN.test(s.promptBn) || s.checklist.length < 2) e.push(`${l.id}: incomplete speaking task`);
    else { it(`${l.id}/speaking`, s.promptIt); it(`${l.id}/speaking`, s.sample); }
  }
  return e;
}
