import type { ExamQuestion } from '@/types/content';
import { seededShuffle } from '@/features/assess/sets';

// Alphabet and sound data written for this course. IPA is the reference; Bangla guides are approximate
// learning aids only. Draft: needs review by an Italian teacher.

export interface Letter { l: string; name: string; bn: string; word: string; wordBn: string; foreign?: boolean }

export const LETTERS: Letter[] = [
  { l: 'A', name: 'a', bn: 'আ', word: 'amico', wordBn: 'বন্ধু' },
  { l: 'B', name: 'bi', bn: 'বি', word: 'bambino', wordBn: 'শিশু' },
  { l: 'C', name: 'ci', bn: 'চি', word: 'casa', wordBn: 'বাড়ি' },
  { l: 'D', name: 'di', bn: 'দি', word: 'dieci', wordBn: 'দশ' },
  { l: 'E', name: 'e', bn: 'এ', word: 'euro', wordBn: 'ইউরো' },
  { l: 'F', name: 'effe', bn: 'এফ্‌ফে', word: 'famiglia', wordBn: 'পরিবার' },
  { l: 'G', name: 'gi', bn: 'জি', word: 'gatto', wordBn: 'বিড়াল' },
  { l: 'H', name: 'acca', bn: 'আক্‌কা', word: 'hotel', wordBn: 'হোটেল' },
  { l: 'I', name: 'i', bn: 'ই', word: 'Italia', wordBn: 'ইতালি' },
  { l: 'L', name: 'elle', bn: 'এল্‌লে', word: 'latte', wordBn: 'দুধ' },
  { l: 'M', name: 'emme', bn: 'এম্‌মে', word: 'madre', wordBn: 'মা' },
  { l: 'N', name: 'enne', bn: 'এন্‌নে', word: 'nome', wordBn: 'নাম' },
  { l: 'O', name: 'o', bn: 'ও', word: 'otto', wordBn: 'আট' },
  { l: 'P', name: 'pi', bn: 'পি', word: 'pane', wordBn: 'রুটি' },
  { l: 'Q', name: 'cu', bn: 'কু', word: 'quattro', wordBn: 'চার' },
  { l: 'R', name: 'erre', bn: 'এর্‌রে', word: 'riso', wordBn: 'ভাত / চাল' },
  { l: 'S', name: 'esse', bn: 'এস্‌সে', word: 'sole', wordBn: 'সূর্য' },
  { l: 'T', name: 'ti', bn: 'তি', word: 'treno', wordBn: 'ট্রেন' },
  { l: 'U', name: 'u', bn: 'উ', word: 'uno', wordBn: 'এক' },
  { l: 'V', name: 'vu', bn: 'ভু', word: 'vino', wordBn: 'ওয়াইন' },
  { l: 'Z', name: 'zeta', bn: 'জ়েতা (দ্জ়)', word: 'zero', wordBn: 'শূন্য' },
  { l: 'J', name: 'i lunga', bn: 'ই লুঙ্গা', word: 'jeans', wordBn: 'জিন্স', foreign: true },
  { l: 'K', name: 'cappa', bn: 'কাপ্‌পা', word: 'chilo (kg)', wordBn: 'কেজি', foreign: true },
  { l: 'W', name: 'doppia vu', bn: 'দপ্‌পিয়া ভু', word: 'web', wordBn: 'ওয়েব', foreign: true },
  { l: 'X', name: 'ics', bn: 'ইক্‌স', word: 'taxi', wordBn: 'ট্যাক্সি', foreign: true },
  { l: 'Y', name: 'ipsilon', bn: 'ইপ্‌সিলন', word: 'yogurt', wordBn: 'দই', foreign: true },
];

export interface Sound { spelling: string; ipa: string; bn: string; en: string; words: { it: string; bn: string }[]; tip?: string }

export const SOUNDS: Sound[] = [
  { spelling: 'c + a, o, u', ipa: '/k/', bn: '"ক" (ca, co, cu)', en: 'hard "k"', words: [{ it: 'casa', bn: 'বাড়ি' }, { it: 'cuore', bn: 'হৃদয়' }] },
  { spelling: 'c + e, i', ipa: '/tʃ/', bn: '"চ"', en: 'like "ch" in "church"', words: [{ it: 'cena', bn: 'রাতের খাবার' }, { it: 'ciao', bn: 'হাই / বিদায়' }], tip: 'ci-এর i অনেক সময় শুধু "চ" বোঝাতে লেখা হয়: ciao = চাও, চিয়াও নয়।' },
  { spelling: 'ch + e, i', ipa: '/k/', bn: '"ক" (che, chi)', en: 'hard "k" (h keeps c hard)', words: [{ it: 'che', bn: 'কী / যে' }, { it: 'chiave', bn: 'চাবি' }], tip: 'ইংরেজির মতো "চ" পড়বেন না: che = কে।' },
  { spelling: 'g + a, o, u', ipa: '/g/', bn: '"গ" (ga, go, gu)', en: 'hard "g"', words: [{ it: 'gatto', bn: 'বিড়াল' }, { it: 'gonna', bn: 'স্কার্ট' }] },
  { spelling: 'g + e, i', ipa: '/dʒ/', bn: '"জ"', en: 'like "j" in "jam"', words: [{ it: 'gelato', bn: 'আইসক্রিম' }, { it: 'giorno', bn: 'দিন' }] },
  { spelling: 'gh + e, i', ipa: '/g/', bn: '"গ" (ghe, ghi)', en: 'hard "g"', words: [{ it: 'spaghetti', bn: 'স্প্যাগেটি' }, { it: 'ghiaccio', bn: 'বরফ' }] },
  { spelling: 'gn', ipa: '/ɲ/', bn: '"ঞ"-এর মতো (নিয়)', en: 'like "ny" in "canyon"', words: [{ it: 'bagno', bn: 'বাথরুম' }, { it: 'signora', bn: 'ভদ্রমহিলা' }], tip: 'g আলাদা করে "গ" উচ্চারণ করবেন না: bagno = বান্যো।' },
  { spelling: 'gli', ipa: '/ʎ/', bn: 'নরম "ল্য"', en: 'like "lli" in "million", tongue flat', words: [{ it: 'figlio', bn: 'ছেলে' }, { it: 'moglie', bn: 'স্ত্রী' }], tip: '"গলি" পড়বেন না: figlio = ফিল্যো।' },
  { spelling: 'sc + e, i', ipa: '/ʃ/', bn: '"শ"', en: 'like "sh"', words: [{ it: 'pesce', bn: 'মাছ' }, { it: 'uscita', bn: 'বাহির পথ' }] },
  { spelling: 'sc + a, o, u / sch', ipa: '/sk/', bn: '"স্ক"', en: 'like "sk"', words: [{ it: 'scuola', bn: 'স্কুল' }, { it: 'schiena', bn: 'পিঠ' }] },
  { spelling: 'qu', ipa: '/kw/', bn: '"কু-অ" (কোয়া)', en: 'like "qu" in "quick"', words: [{ it: 'quattro', bn: 'চার' }, { it: 'questo', bn: 'এটা' }] },
  { spelling: 'r', ipa: '/r/', bn: 'জিভ কাঁপানো "র"', en: 'a rolled r', words: [{ it: 'Roma', bn: 'রোম' }, { it: 'rosso', bn: 'লাল' }], tip: 'বাংলা "র" প্রায় একই; দুই r (rr) হলে আরো জোরে কাঁপান।' },
  { spelling: 'z / zz', ipa: '/ts/ or /dz/', bn: '"ৎস" বা "দ্জ়"', en: '"ts" or "dz" (depends on the word)', words: [{ it: 'pizza', bn: 'পিজা' }, { it: 'zero', bn: 'শূন্য' }] },
  { spelling: 's', ipa: '/s/ or /z/', bn: '"স" (দুটি স্বরের মাঝে অনেক জায়গায় "জ়")', en: '"s"; between vowels often "z" (varies by region)', words: [{ it: 'sole', bn: 'সূর্য' }, { it: 'rosa', bn: 'গোলাপ' }] },
  { spelling: 'h', ipa: '(silent)', bn: 'উচ্চারণ হয় না', en: 'always silent', words: [{ it: 'ho', bn: 'আমার আছে' }, { it: 'hotel', bn: 'হোটেল' }], tip: 'ho = ও, "হো" নয়।' },
  { spelling: 'double consonants (ll, tt, nn ...)', ipa: '/lː/, /tː/ ...', bn: 'দ্বিত্ব: একটু থেমে জোর দিয়ে', en: 'held longer; it changes the meaning', words: [{ it: 'nono / nonno', bn: 'নবম / দাদা' }, { it: 'caro / carro', bn: 'প্রিয় / গাড়ি (ঠেলা)' }], tip: 'বাংলায় "পাক্কা", "সত্তর"-এর মতো দ্বিত্ব উচ্চারণ করুন।' },
  { spelling: 'e: open è and closed é', ipa: '/ɛ/ and /e/', bn: 'খোলা "অ্যা"-ঘেঁষা এ এবং বন্ধ এ', en: 'open e (bed) and closed e (say)', words: [{ it: 'è', bn: 'হয় / আছে' }, { it: 'perché', bn: 'কেন' }] },
  { spelling: 'o: open ò and closed ó', ipa: '/ɔ/ and /o/', bn: 'খোলা "অ"-ঘেঁষা ও এবং বন্ধ ও', en: 'open o (law) and closed o (go)', words: [{ it: 'notte', bn: 'রাত' }, { it: 'sole', bn: 'সূর্য' }] },
  { spelling: 'p / b', ipa: '/p/ - /b/', bn: '"প" আর "ব" আলাদা রাখুন', en: 'keep p and b apart', words: [{ it: 'pollo / bollo', bn: 'মুরগি / সিল' }, { it: 'pane', bn: 'রুটি' }] },
  { spelling: 't / d', ipa: '/t/ - /d/', bn: 'দাঁতের "ত", "দ" (ট, ড নয়)', en: 'dental t and d', words: [{ it: 'tetto / detto', bn: 'ছাদ / বলা হয়েছে' }, { it: 'treno', bn: 'ট্রেন' }], tip: 'বাংলা ট/ড নয়, ত/দ-এর মতো দাঁতে জিভ লাগিয়ে বলুন।' },
  { spelling: 'f / v', ipa: '/f/ - /v/', bn: '"ফ" আর "ভ" (ঠোঁট-দাঁত)', en: 'f and v, lip on teeth', words: [{ it: 'fino / vino', bn: 'পর্যন্ত / ওয়াইন' }, { it: 'via', bn: 'রাস্তা' }], tip: 'v-কে "ব" পড়বেন না: vino = ভিনো।' },
  { spelling: 'word stress and accents', ipa: 'ˈ', bn: 'সাধারণত শেষের আগের সিলেবলে জোর; শেষে accent থাকলে শেষে', en: 'stress usually on the second-last syllable; a final accent marks final stress', words: [{ it: 'città', bn: 'শহর' }, { it: 'caffè', bn: 'কফি' }] },
];

const base = { imageId: null, audioId: null, difficulty: 1 as const, unitId: null, origin: 'practice' as const, source: { sourceId: 'original', kind: 'original' as const }, verification: 'draft' as const };

/** An alphabet check: letter names and key sounds. Original practice questions. */
export function alphabetCheck(seed: string, size = 20): ExamQuestion[] {
  const letterQs: ExamQuestion[] = LETTERS.map((x) => {
    const wrong = seededShuffle(LETTERS.filter((y) => y.l !== x.l), `${seed}-${x.l}`).slice(0, 3).map((y) => y.name);
    const opts = seededShuffle([x.name, ...wrong], `${seed}-o${x.l}`) as [string, string, string, string];
    return {
      ...base, id: `abc-${x.l}`, skill: 'alphabet', category: 'alphabet', prompt: `How do you say the letter ${x.l} when you spell?`,
      options: opts, answerIndex: opts.indexOf(x.name) as 0 | 1 | 2 | 3,
      explanationBn: `${x.l} বানান করার সময় বলা হয় "${x.name}" (বাংলায় প্রায় "${x.bn}")।`, explanationEn: `${x.l} is called "${x.name}".`,
    };
  });
  const soundQs: ExamQuestion[] = SOUNDS.map((s, i) => {
    const wrong = seededShuffle(SOUNDS.filter((t) => t.bn !== s.bn), `${seed}-s${i}`).slice(0, 3).map((t) => t.bn);
    const opts = seededShuffle([s.bn, ...wrong], `${seed}-so${i}`) as [string, string, string, string];
    return {
      ...base, id: `abc-s${i}`, skill: 'alphabet', category: 'sounds', prompt: `How does "${s.spelling}" sound in "${s.words[0].it}"?`,
      options: opts, answerIndex: opts.indexOf(s.bn) as 0 | 1 | 2 | 3,
      explanationBn: `"${s.spelling}" এর উচ্চারণ: ${s.bn}। যেমন ${s.words.map((w) => w.it).join(', ')}।`, explanationEn: `"${s.spelling}" sounds ${s.en}.`,
    };
  });
  return seededShuffle([...letterQs, ...soundQs], seed).slice(0, size);
}
