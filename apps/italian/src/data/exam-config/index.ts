import type { ExamProfile } from '@/types/content';

const PLIDA = 'https://plida.dante.global/it/esami-plida/';
const CILS = 'https://cils.unistrasi.it/1/98/Esami_CILS.htm';
const CELI = 'https://cvcl.unistrapg.it/pagine/esami-celi-generici';

/**
 * PLIDA, CILS and CELI are three separate certificate systems. Their formats are NOT assumed to be the same.
 * Checked on the official sites on 2026-12-08. What we could confirm is listed; task counts, times and points
 * that we could not read on an official page stay null and the profile is marked unverified.
 */
const skills = (strutture: boolean): ExamProfile['sections'] => [
  { id: 'ascolto', name: 'Ascolto', parts: null, minutes: null, points: null, whatItTests: 'ছোট কথোপকথন, ঘোষণা ও বার্তা শুনে তথ্য বোঝা' },
  { id: 'lettura', name: 'Lettura', parts: null, minutes: null, points: null, whatItTests: 'নোটিশ, বিজ্ঞাপন, ছোট চিঠি ও বার্তা পড়ে বোঝা' },
  ...(strutture ? [{ id: 'strutture' as const, name: 'Strutture della comunicazione', parts: null, minutes: null, points: null, whatItTests: 'ব্যাকরণ ও শব্দ সঠিকভাবে ব্যবহার করা' }] : []),
  { id: 'scrittura', name: 'Scrittura', parts: null, minutes: null, points: null, whatItTests: 'ফর্ম পূরণ, ছোট বার্তা বা ইমেইল লেখা' },
  { id: 'parlato', name: 'Parlato', parts: null, minutes: null, points: null, whatItTests: 'নিজের পরিচয়, প্রশ্নোত্তর ও দৈনন্দিন পরিস্থিতিতে কথা বলা' },
];

export const PLIDA_A1: ExamProfile = {
  id: 'plida-a1', system: 'PLIDA', name: 'PLIDA A1', level: 'A1', lastVerified: '2026-12-08', verified: false,
  sourceUrls: [PLIDA, 'https://plida.dante.global/'], sections: skills(false), totalMinutes: null,
  passRule: null,
  versions: ['PLIDA Juniores (13-18 বছর)'],
  notes: [
    'চারটি দক্ষতা পরীক্ষা হয়: Ascolto, Lettura, Scrittura, Parlato।',
    'অফিসিয়াল সাইটের দুটি পৃষ্ঠায় প্রাপ্তবয়স্কদের PLIDA কোন স্তর থেকে শুরু তা নিয়ে ভিন্ন তথ্য আছে (A1 না A2)। পরীক্ষার আগে Dante Alighieri কেন্দ্রে নিশ্চিত হোন।',
    'একটি স্থানীয় Dante কমিটির পুরনো পৃষ্ঠা অনুযায়ী প্রতিটি দক্ষতা 30 নম্বরের এবং প্রতিটিতে কমপক্ষে 18 লাগে; এটি কেন্দ্রীয় সাইটে যাচাই হয়নি।',
  ],
};
export const PLIDA_A2: ExamProfile = {
  id: 'plida-a2', system: 'PLIDA', name: 'PLIDA A2', level: 'A2', lastVerified: '2026-12-08', verified: false,
  sourceUrls: [PLIDA, 'https://plida.dante.global/it/plida_a2_initalia/'], sections: skills(false), totalMinutes: null,
  passRule: null,
  versions: ['PLIDA A2 inItalia: দীর্ঘমেয়াদি EU বসবাস অনুমতির (Permesso di soggiorno UE) জন্য নতুন পরীক্ষা, শুধু ইতালিতে দেওয়া যায়', 'PLIDA Juniores (13-18 বছর)'],
  notes: ['সময় ও নম্বর এখনো যাচাই হয়নি। অফিসিয়াল Regolamento ও পরীক্ষার নির্দেশিকা দেখুন।'],
};
export const CILS_A1: ExamProfile = {
  id: 'cils-a1', system: 'CILS', name: 'CILS A1', level: 'A1', lastVerified: '2026-12-08', verified: false,
  sourceUrls: [CILS, 'https://cils.unistrasi.it/1/79/70/Livello_CILS_A1.htm', 'https://cils.unistrasi.it/1/117/83/La_valutazione.htm'], sections: skills(true), totalMinutes: null,
  passRule: 'A1-এ মোট 60 নম্বর। প্রতিটি দক্ষতার আলাদা নম্বর, আর সার্টিফিকেট পেতে প্রতিটিতে পাসের ন্যূনতম সীমা পেরোতে হয়। কোনো দক্ষতায় ফেল করলে শুধু সেটি 18 মাসের মধ্যে আবার দেওয়া যায়।',
  versions: ['Modulo per l\'integrazione in Italia (ইতালিতে বসবাসকারী প্রাপ্তবয়স্কদের জন্য)', 'Standard', 'Bambini (8-11 বছর)', 'Adolescenti (12-16 বছর)'],
  notes: ['ফলাফল সাধারণত প্রায় 3 মাস পরে আসে।', 'প্রতিটি অংশের সময় ও নম্বর এখনো যাচাই হয়নি।'],
};
export const CILS_A2: ExamProfile = {
  ...CILS_A1, id: 'cils-a2', name: 'CILS A2', level: 'A2',
  sourceUrls: [CILS, 'https://cils.unistrasi.it/1/79/72/Livello_CILS_A2.htm', 'https://cils.unistrasi.it/1/117/83/La_valutazione.htm'],
  passRule: 'A2-এ মোট 60 নম্বর। প্রতিটি দক্ষতার আলাদা নম্বর, আর সার্টিফিকেট পেতে প্রতিটিতে পাসের ন্যূনতম সীমা পেরোতে হয়। কোনো দক্ষতায় ফেল করলে শুধু সেটি 18 মাসের মধ্যে আবার দেওয়া যায়।',
};
export const CELI_IMPATTO: ExamProfile = {
  id: 'celi-impatto', system: 'CELI', name: 'CELI Impatto (A1)', level: 'A1', lastVerified: '2026-12-08', verified: false,
  sourceUrls: [CELI, 'https://cvcl.unistrapg.it/pagine/esami-celi-lingua-italiana'], sections: skills(false), totalMinutes: null,
  passRule: null,
  versions: ['CELI immigrati (প্রাপ্তবয়স্ক অভিবাসীদের জন্য, A1-B1)'],
  notes: ['CELI সার্টিফিকেটের মেয়াদ শেষ হয় না।', 'অংশ, সময় ও নম্বর এখনো যাচাই হয়নি: Perugia বিশ্ববিদ্যালয়ের অফিসিয়াল বর্ণনা PDF দেখুন।'],
};
export const CELI_1: ExamProfile = {
  ...CELI_IMPATTO, id: 'celi-1', name: 'CELI 1 (A2)', level: 'A2',
  versions: ['CELI immigrati (A1-B1)', 'CELI adolescenti (12-18 বছর, A2-B2)'],
};

export const EXAM_LIST: ExamProfile[] = [PLIDA_A1, PLIDA_A2, CILS_A1, CILS_A2, CELI_IMPATTO, CELI_1];
export const EXAM_PROFILES = { plidaA1: PLIDA_A1, plidaA2: PLIDA_A2, cilsA1: CILS_A1, cilsA2: CILS_A2, celiImpatto: CELI_IMPATTO, celi1: CELI_1 };
export const EXAM_NOTICE =
  'Exam rules can change. Always check the official PLIDA (Società Dante Alighieri), CILS (Università per Stranieri di Siena) and CELI (Università per Stranieri di Perugia) pages. Our practice questions are original, not official.';
export const ORIGINAL_LABEL = 'Original Practice Question — Not an Official PLIDA, CILS or CELI Question.';

/** Problems with an exam profile; used by tests and by the validator script. */
export function validateProfile(p: ExamProfile): string[] {
  const out: string[] = [];
  if (p.verified) {
    if (p.sections.some((s) => s.minutes === null || s.points === null)) out.push(`${p.id}: verified profile has missing minutes or points`);
    if (!p.passRule) out.push(`${p.id}: verified profile needs a pass rule`);
  }
  if (p.sections.length < 4) out.push(`${p.id}: must list all four skills`);
  if (!p.sourceUrls.length) out.push(`${p.id}: no official source url`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.lastVerified)) out.push(`${p.id}: lastVerified must be an ISO date`);
  return out;
}
