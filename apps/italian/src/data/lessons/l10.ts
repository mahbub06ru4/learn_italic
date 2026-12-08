import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l10';
export const l10: Lesson = {
  id: U, unit: 10,
  objectives: ["ক্লাসরুমের জিনিসের নাম বলতে পারব।", "অনির্দিষ্ট আর্টিকেল (un, uno, una, un') ব্যবহার করতে পারব।", "শিক্ষকের সহজ নির্দেশ বুঝতে পারব।"],
  vocabulary: [
    vocab(U, 1, "la penna", "le penne", "/la ˈpenna/", "লা পেন্না", 'noun', "কলম", "pen", "classroom", ["Hai una penna, per favore?", "তোমার কাছে একটা কলম আছে, দয়া করে?", "Do you have a pen, please?"]),
    vocab(U, 2, "la matita", "le matite", "/la maˈtita/", "লা মাতিতা", 'noun', "পেনসিল", "pencil", "classroom", ["La matita è nell'astuccio.", "পেনসিলটা পেনসিল বক্সে।", "The pencil is in the pencil case."]),
    vocab(U, 3, "il quaderno", "i quaderni", "/il kwaˈdɛrno/", "ইল কুয়াদের্নো", 'noun', "খাতা", "exercise book", "classroom", ["Scrivo nel quaderno.", "আমি খাতায় লিখি।", "I write in the exercise book."]),
    vocab(U, 4, "la lavagna", "le lavagne", "/la laˈvaɲɲa/", "লা লাভান্যা", 'noun', "বোর্ড", "board", "classroom", ["L'insegnante scrive alla lavagna.", "শিক্ষক বোর্ডে লেখেন।", "The teacher writes on the board."]),
    vocab(U, 5, "la sedia", "le sedie", "/la ˈsɛdja/", "লা সেদিয়া", 'noun', "চেয়ার", "chair", "classroom", ["C'è una sedia libera?", "একটা খালি চেয়ার আছে?", "Is there a free chair?"]),
    vocab(U, 6, "il dizionario", "i dizionari", "/il dittsjoˈnarjo/", "ইল দিৎসিয়োনারিয়ো", 'noun', "অভিধান", "dictionary", "classroom", ["Uso un dizionario online.", "আমি অনলাইন অভিধান ব্যবহার করি।", "I use an online dictionary."]),
    vocab(U, 7, "l'insegnante", "gli insegnanti, le insegnanti", "/linseɲˈɲante/", "লিনসেন্যান্তে", 'noun', "শিক্ষক / শিক্ষিকা", "teacher", "classroom", ["L'insegnante si chiama Laura.", "শিক্ষিকার নাম লাউরা।", "The teacher is called Laura."]),
    vocab(U, 8, "la domanda", "le domande", "/la doˈmanda/", "লা দোমান্দা", 'noun', "প্রশ্ন", "question", "classroom", ["Ho una domanda.", "আমার একটা প্রশ্ন আছে।", "I have a question."]),
    vocab(U, 9, "ripetere", "ripeto, ho ripetuto", "/riˈpɛtere/", "রিপেতেরে", 'verb', "পুনরাবৃত্তি করা", "to repeat", "classroom", ["Ripetete, per favore!", "আবার বলো, দয়া করে!", "Repeat, please!"]),
    vocab(U, 10, "capire", "capisco, ho capito", "/kaˈpire/", "কাপিরে", 'verb', "বোঝা", "to understand", "classroom", ["Non capisco questa parola.", "আমি এই শব্দটা বুঝি না।", "I do not understand this word."]),
    vocab(U, 11, "la parola", "le parole", "/la paˈrɔla/", "লা পারোলা", 'noun', "শব্দ", "word", "classroom", ["Come si scrive questa parola?", "এই শব্দটা কীভাবে লেখে?", "How do you spell this word?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Gli articoli indeterminativi", form: "un + পুংলিঙ্গ (un libro, un amico); uno + s+ব্যঞ্জন / z (uno zaino, uno studente); una + স্ত্রীলিঙ্গ ব্যঞ্জন (una penna); un' + স্ত্রীলিঙ্গ স্বরবর্ণ (un'amica)", bn: "অনির্দিষ্ট আর্টিকেল = একটা। পুংলিঙ্গ স্বরবর্ণের আগে শুধু un (অ্যাপোস্ট্রফি নেই): un amico। স্ত্রীলিঙ্গ স্বরবর্ণের আগে un' (অ্যাপোস্ট্রফিসহ): un'amica।", en: "Indefinite article = a/an. Masculine before a vowel: un (no apostrophe), un amico. Feminine before a vowel: un' (apostrophe), un'amica.", whenToUse: "Talking about any one thing.",
      examples: [{ it: "Ho un quaderno e una matita.", bn: "আমার একটা খাতা ও একটা পেনসিল আছে।", en: "I have an exercise book and a pencil.", kind: 'positive' }, { it: "Non è un'insegnante, è una studentessa.", bn: "তিনি শিক্ষিকা নন, ছাত্রী।", en: "She is not a teacher, she is a student.", kind: 'negative' }, { it: "C'è uno studente nuovo?", bn: "কি একজন নতুন ছাত্র আছে?", en: "Is there a new student?", kind: 'question' }],
      commonMistakes: ["un'amico (পুংলিঙ্গে অ্যাপোস্ট্রফি নেই)", "un zaino (হবে uno zaino)"] }),
    grammar(U, 2, { name: "Che cos'è? / C'è ...?", form: "Che cos'è? → È un/una ...; C'è un/una ...? → Sì, c'è / No, non c'è", bn: "কোনো জিনিস কী, জানতে Che cos'è? (এটা কী?)। কোথাও কিছু আছে কি না, জানতে C'è ...? (আছে কি?)। উত্তর: Sì, c'è বা No, non c'è।", en: "Che cos'è? asks what something is. C'è ...? asks if something is there. Answers: Sì, c'è / No, non c'è.", whenToUse: "Classroom, shops, asking for things.",
      examples: [{ it: "Che cos'è? È un dizionario.", bn: "এটা কী? এটা একটা অভিধান।", en: "What is it? It is a dictionary.", kind: 'positive' }, { it: "In classe non c'è una lavagna nuova.", bn: "ক্লাসে নতুন বোর্ড নেই।", en: "There is no new board in the class.", kind: 'negative' }, { it: "Scusi, c'è una penna rossa?", bn: "মাফ করবেন, লাল কলম আছে?", en: "Excuse me, is there a red pen?", kind: 'question' }],
      commonMistakes: ["Che è? (হবে Che cos'è?)", "Non è c'è (হবে Non c'è)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ক্লাসে", lines: [{ speaker: "Insegnante", it: "Aprite il libro a pagina dieci, per favore.", bn: "বই দশ নম্বর পাতায় খোলো, দয়া করে।", en: "Open your books at page ten, please." }, { speaker: "Ali", it: "Scusi, non ho capito. Può ripetere?", bn: "মাফ করবেন, বুঝিনি। আবার বলবেন?", en: "Sorry, I did not understand. Can you repeat?" }, { speaker: "Insegnante", it: "Pagina dieci. Avete una penna?", bn: "দশ নম্বর পাতা। তোমাদের কাছে কলম আছে?", en: "Page ten. Do you have a pen?" }, { speaker: "Ali", it: "Io no. Nadia, hai una penna?", bn: "আমার নেই। নাদিয়া, তোমার কাছে কলম আছে?", en: "I do not. Nadia, do you have a pen?" }] },
    { id: 'd2', title: "একটি শব্দ", lines: [{ speaker: "Rahim", it: "Che cos'è \"astuccio\"?", bn: "\"astuccio\" কী?", en: "What is \"astuccio\"?" }, { speaker: "Sara", it: "È una piccola borsa per le penne e le matite.", bn: "এটা কলম আর পেনসিলের জন্য ছোট একটা ব্যাগ।", en: "It is a small bag for pens and pencils." }, { speaker: "Rahim", it: "Ah, capisco! Come si scrive?", bn: "আহ, বুঝেছি! কীভাবে লেখে?", en: "Ah, I see! How do you spell it?" }, { speaker: "Sara", it: "A, esse, ti, u, ci, ci, i, o.", bn: "এ, এস্‌সে, তি, উ, চি, চি, ই, ও।", en: "A, S, T, U, C, C, I, O." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "articles", "___ zaino", ["uno", "un", "una", "un'"], 0, "সঠিক উত্তর: z: uno।", "uno."),
    mcq(U, 2, 'grammar', "articles", "___ amica", ["un'", "una", "un", "uno"], 0, "স্ত্রীলিঙ্গ স্বরবর্ণ: un'।", "un'."),
    mcq(U, 3, 'grammar', "articles", "___ amico", ["un", "un'", "uno", "una"], 0, "পুংলিঙ্গ স্বরবর্ণ: un (অ্যাপোস্ট্রফি নেই)।", "un, no apostrophe."),
    mcq(U, 4, 'grammar', "articles", "___ matita", ["una", "un", "uno", "un'"], 0, "স্ত্রীলিঙ্গ ব্যঞ্জন: una।", "una."),
    mcq(U, 5, 'grammar', "questions", "To ask what something is:", ["Che cos'è?", "C'è?", "Dov'è?", "Come stai?"], 0, "Che cos'è = এটা কী?", "Che cos'è?"),
    mcq(U, 6, 'vocabulary', "classroom", "\"Non capisco\" means:", ["I do not understand", "I do not know", "I do not speak", "I do not repeat"], 0, "capire = বোঝা।", "I do not understand."),
    mcq(U, 7, 'reading', "instruction", "Read: \"Scrivete le risposte nel quaderno.\" What do you do?", ["write the answers in the exercise book", "read the book", "repeat the words", "open the dictionary"], 0, "scrivete = লেখো, quaderno = খাতা।", "Write in the exercise book."),
    mcq(U, 8, 'reading', "list", "Read: \"Materiale: un quaderno, due penne, una matita.\" How many pens?", ["2", "1", "3", "0"], 0, "due penne = দুটি কলম।", "Two."),
  ],
  writing: { id: `${U}-w`, taskBn: "সহপাঠীকে লিখুন কাল ক্লাসে কী কী আনতে হবে (অনির্দিষ্ট আর্টিকেলসহ চার-পাঁচটি জিনিস)।", taskEn: "Write to a classmate what to bring to class tomorrow (four or five things with indefinite articles).", minWords: 15, maxWords: 40, usefulPhrases: ["Domani porta ...", "un quaderno", "una penna", "uno ..."], model: "Ciao Ali!\nDomani porta un quaderno, una penna, una matita e un dizionario. L'insegnante fa un test.\nCiao, Nadia", checklist: ["চার-পাঁচটি জিনিস", "un/uno/una/un' সঠিক", "সংক্ষিপ্ত বার্তা"] },
  speaking: { id: `${U}-s`, promptIt: "Chiedete all'insegnante una parola che non capite, poi chiedete come si scrive.", promptBn: "শিক্ষককে একটি অজানা শব্দের অর্থ জিজ্ঞেস করুন, তারপর বানান জিজ্ঞেস করুন।", sample: "Scusi, che cos'è \"lavagna\"? Ah, capisco. Come si scrive, per favore? Può ripetere?", checklist: ["Che cos'è ...?", "Come si scrive?", "বিনয়ী (Scusi, per favore)"] },
};
