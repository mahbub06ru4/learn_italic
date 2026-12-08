import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l09';
export const l09: Lesson = {
  id: U, unit: 9,
  objectives: ["বিশেষ্যের লিঙ্গ চিনতে পারব (-o, -a, -e)।", "সঠিক নির্দিষ্ট আর্টিকেল (il, lo, l', la) বেছে নিতে পারব।", "ঘরের ও কাজের জিনিসের নাম আর্টিকেলসহ বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "il libro", "i libri", "/il ˈlibro/", "ইল লিব্রো", 'noun', "বই", "book", "objects", ["Il libro è sul tavolo.", "বইটা টেবিলের ওপর।", "The book is on the table."]),
    vocab(U, 2, "la casa", "le case", "/la ˈkasa/", "লা কাসা", 'noun', "বাড়ি", "house, home", "home", ["La casa di Karim è piccola.", "করিমের বাড়ি ছোট।", "Karim's house is small."]),
    vocab(U, 3, "lo zaino", "gli zaini", "/lo ˈdzaino/", "লো দ্‌জাইনো", 'noun', "ব্যাগ (পিঠের)", "backpack", "objects", ["Lo zaino è nero.", "ব্যাগটা কালো।", "The backpack is black."]),
    vocab(U, 4, "lo studio", "gli studi", "/lo ˈstudjo/", "লো স্তুদিয়ো", 'noun', "পড়ার ঘর / অফিস", "study, office", "home", ["Lo studio è vicino alla cucina.", "পড়ার ঘরটা রান্নাঘরের কাছে।", "The study is near the kitchen."]),
    vocab(U, 5, "l'amico", "gli amici", "/laˈmiko/", "লামিকো", 'noun', "বন্ধু (পুরুষ)", "friend (male)", "people", ["L'amico di Rahim si chiama Luca.", "রহিমের বন্ধুর নাম লুকা।", "Rahim's friend is called Luca."]),
    vocab(U, 6, "l'acqua", "le acque", "/ˈlakkwa/", "লাক্কুয়া", 'noun', "পানি", "water", "food", ["L'acqua è fresca.", "পানিটা ঠান্ডা।", "The water is cool."]),
    vocab(U, 7, "la chiave", "le chiavi", "/la ˈkjave/", "লা কিয়াভে", 'noun', "চাবি", "key", "objects", ["Dov'è la chiave di casa?", "ঘরের চাবি কোথায়?", "Where is the house key?"]),
    vocab(U, 8, "il pane", "i pani", "/il ˈpane/", "ইল পানে", 'noun', "রুটি", "bread", "food", ["Il pane è buono.", "রুটিটা ভালো।", "The bread is good."]),
    vocab(U, 9, "la macchina", "le macchine", "/la ˈmakkina/", "লা মাক্কিনা", 'noun', "গাড়ি", "car", "transport", ["La macchina di Sara è rossa.", "সারার গাড়ি লাল।", "Sara's car is red."]),
    vocab(U, 10, "il tavolo", "i tavoli", "/il ˈtavolo/", "ইল তাভোলো", 'noun', "টেবিল", "table", "home", ["Il tavolo è in cucina.", "টেবিলটা রান্নাঘরে।", "The table is in the kitchen."]),
    vocab(U, 11, "dov'è", "—", "/doˈvɛ/", "দোভে", 'phrase', "কোথায় আছে", "where is", "questions", ["Dov'è il telefono?", "ফোনটা কোথায়?", "Where is the phone?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il genere dei nomi", form: "-o সাধারণত পুংলিঙ্গ (il libro); -a সাধারণত স্ত্রীলিঙ্গ (la casa); -e দুটোই হতে পারে (il pane, la chiave) — আর্টিকেলসহ মুখস্থ করুন", bn: "ইতালিয়ানে প্রতিটি বিশেষ্য পুংলিঙ্গ বা স্ত্রীলিঙ্গ। -o প্রায় সবসময় পুংলিঙ্গ, -a প্রায় সবসময় স্ত্রীলিঙ্গ। -e দিয়ে শেষ হলে লিঙ্গ দেখে বোঝা যায় না, তাই প্রতিটি শব্দ আর্টিকেলসহ শিখুন। ব্যতিক্রম: la mano (হাত), il problema।", en: "Every noun is masculine or feminine. -o is nearly always masculine, -a nearly always feminine; -e can be either, so learn each noun with its article. Exceptions: la mano, il problema.", whenToUse: "Every time you use a noun.",
      examples: [{ it: "Il pane è sul tavolo e la chiave è nello zaino.", bn: "রুটি টেবিলে আর চাবি ব্যাগে।", en: "The bread is on the table and the key is in the backpack.", kind: 'positive' }, { it: "La mano non è maschile, è femminile.", bn: "mano পুংলিঙ্গ নয়, স্ত্রীলিঙ্গ।", en: "Mano is not masculine, it is feminine.", kind: 'negative' }, { it: "Il problema è maschile o femminile?", bn: "problema কি পুংলিঙ্গ না স্ত্রীলিঙ্গ?", en: "Is problema masculine or feminine?", kind: 'question' }],
      commonMistakes: ["-e শব্দকে সবসময় পুংলিঙ্গ ধরা", "il problema-কে la problema বলা"] }),
    grammar(U, 2, { name: "Gli articoli determinativi (singolare)", form: "il + সাধারণ ব্যঞ্জন (il libro); lo + s+ব্যঞ্জন, z, gn, ps, y (lo zaino, lo studio); l' + স্বরবর্ণ (l'amico, l'acqua); la + স্ত্রীলিঙ্গ ব্যঞ্জন (la casa)", bn: "পুংলিঙ্গে il সবচেয়ে সাধারণ। শব্দ s+ব্যঞ্জন (st, sp, sc), z, gn, ps দিয়ে শুরু হলে lo। স্বরবর্ণ দিয়ে শুরু হলে il/lo ও la দুটোই l' হয়।", en: "il is the usual masculine article; lo before s + consonant, z, gn, ps; l' before a vowel (both genders); la before feminine consonants.", whenToUse: "Naming specific things.",
      examples: [{ it: "L'amica di Nadia è italiana.", bn: "নাদিয়ার বান্ধবী ইতালীয়।", en: "Nadia's friend is Italian.", kind: 'positive' }, { it: "Non è il studente, è lo studente.", bn: "il studente নয়, lo studente।", en: "It is not il studente, it is lo studente.", kind: 'negative' }, { it: "Dov'è l'acqua?", bn: "পানি কোথায়?", en: "Where is the water?", kind: 'question' }],
      commonMistakes: ["il zaino (হবে lo zaino)", "la amica (হবে l'amica)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "চাবি কোথায়?", lines: [{ speaker: "Karim", it: "Nadia, dov'è la chiave della macchina?", bn: "নাদিয়া, গাড়ির চাবি কোথায়?", en: "Nadia, where is the car key?" }, { speaker: "Nadia", it: "Non lo so. Nello zaino?", bn: "জানি না। ব্যাগে?", en: "I do not know. In the backpack?" }, { speaker: "Karim", it: "No, lo zaino è vuoto.", bn: "না, ব্যাগ খালি।", en: "No, the backpack is empty." }, { speaker: "Nadia", it: "Ah, ecco! La chiave è sul tavolo, vicino al pane.", bn: "আহ, এই তো! চাবি টেবিলে, রুটির পাশে।", en: "Ah, here it is! The key is on the table, next to the bread." }] },
    { id: 'd2', title: "নতুন বাসা", lines: [{ speaker: "Sara", it: "Allora, questa è la casa. Qui c'è la cucina.", bn: "তো, এই হলো বাড়ি। এখানে রান্নাঘর।", en: "So, this is the house. Here is the kitchen." }, { speaker: "Rahim", it: "E lo studio dov'è?", bn: "আর পড়ার ঘর কোথায়?", en: "And where is the study?" }, { speaker: "Sara", it: "Lo studio è qui, a destra. Il bagno è a sinistra.", bn: "পড়ার ঘর এখানে, ডানে। বাথরুম বাঁয়ে।", en: "The study is here, on the right. The bathroom is on the left." }, { speaker: "Rahim", it: "Perfetto, grazie!", bn: "চমৎকার, ধন্যবাদ!", en: "Perfect, thanks!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "articles", "___ zaino", ["lo", "il", "la", "l'"], 0, "z দিয়ে শুরু: lo।", "z → lo."),
    mcq(U, 2, 'grammar', "articles", "___ acqua", ["l'", "la", "lo", "il"], 0, "স্বরবর্ণ দিয়ে শুরু: l'।", "Vowel → l'."),
    mcq(U, 3, 'grammar', "articles", "___ libro", ["il", "lo", "la", "l'"], 0, "সাধারণ ব্যঞ্জন, পুংলিঙ্গ: il।", "il."),
    mcq(U, 4, 'grammar', "articles", "___ studente", ["lo", "il", "la", "l'"], 0, "s+ব্যঞ্জন: lo।", "s + consonant → lo."),
    mcq(U, 5, 'grammar', "gender", "Which noun is feminine?", ["la chiave", "il pane", "il problema", "il libro"], 0, "chiave স্ত্রীলিঙ্গ (la)।", "la chiave."),
    mcq(U, 6, 'vocabulary', "questions", "\"Dov'è il pane?\" asks:", ["where the bread is", "what the bread costs", "whose bread it is", "how the bread is"], 0, "dov'è = কোথায় আছে।", "Where."),
    mcq(U, 7, 'reading', "note", "Read: \"La chiave è sotto il tavolo, l'acqua è in frigo.\" Where is the water?", ["in the fridge", "under the table", "on the table", "in the bag"], 0, "in frigo = ফ্রিজে।", "In the fridge."),
    mcq(U, 8, 'reading', "note", "Same note: where is the key?", ["under the table", "in the fridge", "in the car", "in the backpack"], 0, "sotto il tavolo = টেবিলের নিচে।", "Under the table."),
  ],
  writing: { id: `${U}-w`, taskBn: "ফ্ল্যাটমেটকে একটা নোট লিখুন: চারটি জিনিস কোথায় আছে বলুন, আর্টিকেলসহ।", taskEn: "Write a note to your flatmate saying where four things are, with articles.", minWords: 15, maxWords: 40, usefulPhrases: ["La chiave è ...", "Il pane è ...", "Lo zaino è ...", "L'acqua è ..."], model: "Ciao Ali!\nLa chiave è sul tavolo. Il pane è in cucina. Lo zaino è nello studio e l'acqua è in frigo.\nA stasera!\nRahim", checklist: ["চারটি জিনিস", "আর্টিকেল সঠিক (il/lo/l'/la)", "è দিয়ে বাক্য"] },
  speaking: { id: `${U}-s`, promptIt: "Descrivete cinque oggetti nella vostra stanza con l'articolo giusto.", promptBn: "আপনার ঘরের পাঁচটি জিনিসের নাম সঠিক আর্টিকেলসহ বলুন।", sample: "Qui c'è il tavolo, la sedia, lo zaino, il libro e l'acqua. La chiave è sul tavolo.", checklist: ["পাঁচটি জিনিস", "lo ও l' সঠিক", "স্পষ্ট উচ্চারণ"] },
};
