import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l40';
export const l40: Lesson = {
  id: U, unit: 40,
  objectives: ["অনিয়মিত participle ব্যবহার করতে পারব।", "সপ্তাহান্ত ও ছুটির কথা বলতে পারব।", "অতীতের সময় প্রকাশের শব্দ ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "fatto", "—", "/ˈfatto/", "ফাত্তো", 'other', "করেছে (fare)", "done, made", "past", ["Che cosa hai fatto ieri?", "গতকাল কী করেছ?", "What did you do yesterday?"]),
    vocab(U, 2, "preso", "—", "/ˈpreso/", "প্রেসো", 'other', "নিয়েছে (prendere)", "taken", "past", ["Ho preso l'autobus delle otto.", "আটটার বাস ধরেছি।", "I took the eight o'clock bus."]),
    vocab(U, 3, "visto", "—", "/ˈvisto/", "ভিস্তো", 'other', "দেখেছে (vedere)", "seen", "past", ["Abbiamo visto il Colosseo.", "আমরা কলোসিয়াম দেখেছি।", "We saw the Colosseum."]),
    vocab(U, 4, "scritto", "—", "/ˈskritto/", "স্ক্রিত্তো", 'other', "লিখেছে (scrivere)", "written", "past", ["Ho scritto una email al Comune.", "পৌরসভায় একটা ইমেইল লিখেছি।", "I wrote an email to the town hall."]),
    vocab(U, 5, "letto", "—", "/ˈlɛtto/", "লেত্তো", 'other', "পড়েছে (leggere)", "read", "past", ["Hai letto il contratto?", "চুক্তিপত্রটা পড়েছ?", "Have you read the contract?"]),
    vocab(U, 6, "detto", "—", "/ˈdetto/", "দেত্তো", 'other', "বলেছে (dire)", "said", "past", ["Il capo ha detto di aspettare.", "বস অপেক্ষা করতে বলেছেন।", "The boss said to wait."]),
    vocab(U, 7, "aperto", "—", "/aˈpɛrto/", "আপের্তো", 'other', "খুলেছে (aprire)", "opened", "past", ["Ho aperto un conto in banca.", "ব্যাংকে একটা অ্যাকাউন্ট খুলেছি।", "I opened a bank account."]),
    vocab(U, 8, "chiesto", "—", "/ˈkjɛsto/", "কিয়েস্তো", 'other', "জিজ্ঞেস করেছে (chiedere)", "asked", "past", ["Ho chiesto informazioni.", "তথ্য জিজ্ঞেস করেছি।", "I asked for information."]),
    vocab(U, 9, "messo", "—", "/ˈmesso/", "মেস্‌সো", 'other', "রেখেছে (mettere)", "put", "past", ["Dove hai messo le chiavi?", "চাবি কোথায় রেখেছ?", "Where did you put the keys?"]),
    vocab(U, 10, "il fine settimana", "i fine settimana", "/il ˈfine settiˈmana/", "ইল ফিনে সেত্তিমানা", 'noun', "সপ্তাহান্ত", "weekend", "time", ["Il fine settimana ho fatto la spesa.", "সপ্তাহান্তে বাজার করেছি।", "At the weekend I did the shopping."]),
    vocab(U, 11, "le vacanze", "—", "/le vaˈkantse/", "লে ভাকান্‌ৎসে", 'noun', "ছুটি", "holidays", "free time", ["Durante le vacanze ho visto la mia famiglia.", "ছুটিতে পরিবারের সাথে দেখা করেছি।", "During the holidays I saw my family."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Participi irregolari", form: "fare → fatto, prendere → preso, vedere → visto, scrivere → scritto, leggere → letto, dire → detto, aprire → aperto, chiedere → chiesto, mettere → messo, bere → bevuto, rispondere → risposto, chiudere → chiuso", bn: "অনেক প্রচলিত ক্রিয়ার participle অনিয়মিত, বিশেষত -ere ক্রিয়া। এগুলো মুখস্থ করুন — দৈনন্দিন কথায় সবচেয়ে বেশি ব্যবহৃত।", en: "Many common verbs, especially in -ere, have irregular participles. Memorise them: they are the most frequent in daily speech.", whenToUse: "Talking about the past.",
      examples: [{ it: "Ho fatto la doccia, ho preso un caffè e ho letto il giornale.", bn: "গোসল করেছি, কফি খেয়েছি আর খবরের কাগজ পড়েছি।", en: "I had a shower, had a coffee and read the newspaper.", kind: 'positive' }, { it: "Non ho detto niente al capo.", bn: "বসকে কিছুই বলিনি।", en: "I did not say anything to the boss.", kind: 'negative' }, { it: "Avete visto il nuovo film?", bn: "তোমরা নতুন সিনেমাটা দেখেছ?", en: "Have you seen the new film?", kind: 'question' }],
      commonMistakes: ["ho prenduto (হবে preso)", "ho vedito (হবে visto)"] }),
    grammar(U, 2, { name: "Espressioni di tempo passato", form: "ieri, l'altro ieri, ieri sera, stamattina, la settimana scorsa, il mese scorso, l'anno scorso, due giorni fa, nel 2020, a maggio", bn: "অতীতের সময়: ieri (গতকাল), l'altro ieri (পরশু), scorso/a (গত — লিঙ্গ মিলিয়ে), সংখ্যা + fa (আগে)। সাল: nel 2020।", en: "Past time: ieri, l'altro ieri, scorso/a (agrees), number + fa, nel + year.", whenToUse: "Placing events in time.",
      examples: [{ it: "Due settimane fa ho aperto un conto in banca.", bn: "দুই সপ্তাহ আগে ব্যাংকে অ্যাকাউন্ট খুলেছি।", en: "Two weeks ago I opened a bank account.", kind: 'positive' }, { it: "Il mese scorso non ho preso ferie.", bn: "গত মাসে ছুটি নিইনি।", en: "Last month I did not take any time off.", kind: 'negative' }, { it: "Che cosa hai fatto il fine settimana?", bn: "সপ্তাহান্তে কী করেছ?", en: "What did you do at the weekend?", kind: 'question' }],
      commonMistakes: ["la settimana scorso (হবে scorsa)", "fa due giorni (হবে due giorni fa)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "সপ্তাহান্ত", lines: [{ speaker: "Sara", it: "Nadia, che cosa hai fatto il fine settimana?", bn: "নাদিয়া, সপ্তাহান্তে কী করেছ?", en: "Nadia, what did you do at the weekend?" }, { speaker: "Nadia", it: "Sabato ho fatto la spesa e ho pulito casa. Domenica abbiamo visto degli amici.", bn: "শনিবার বাজার করেছি আর ঘর পরিষ্কার করেছি। রবিবার কিছু বন্ধুর সাথে দেখা করেছি।", en: "On Saturday I did the shopping and cleaned the house. On Sunday we saw some friends." }, { speaker: "Sara", it: "Avete mangiato insieme?", bn: "একসাথে খেয়েছ?", en: "Did you eat together?" }, { speaker: "Nadia", it: "Sì, ho preparato il biryani e loro hanno portato il dolce.", bn: "হ্যাঁ, আমি বিরিয়ানি বানিয়েছি আর ওরা মিষ্টি এনেছে।", en: "Yes, I made biryani and they brought dessert." }] },
    { id: 'd2', title: "চাবি", lines: [{ speaker: "Ali", it: "Karim, dove hai messo le chiavi della macchina?", bn: "করিম, গাড়ির চাবি কোথায় রেখেছ?", en: "Karim, where did you put the car keys?" }, { speaker: "Karim", it: "Le ho messe nel cassetto. Perché?", bn: "ড্রয়ারে রেখেছি। কেন?", en: "I put them in the drawer. Why?" }, { speaker: "Ali", it: "Ho aperto il cassetto, ma non ho visto niente!", bn: "ড্রয়ার খুলেছি, কিন্তু কিছুই দেখিনি!", en: "I opened the drawer, but I did not see anything!" }, { speaker: "Karim", it: "Hai chiesto a Rahim? Forse le ha prese lui.", bn: "রহিমকে জিজ্ঞেস করেছ? হয়তো সে নিয়েছে।", en: "Have you asked Rahim? Maybe he took them." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "irregular", "fare → ho ___", ["fatto", "fato", "facciuto", "faciuto"], 0, "সঠিক উত্তর: fare → fatto।", "fatto."),
    mcq(U, 2, 'grammar', "irregular", "vedere → ho ___", ["visto", "vedato", "vedito", "vidato"], 0, "সঠিক উত্তর: vedere → visto।", "visto."),
    mcq(U, 3, 'grammar', "irregular", "prendere → ho ___", ["preso", "prenduto", "prendito", "presto"], 0, "সঠিক উত্তর: prendere → preso।", "preso."),
    mcq(U, 4, 'grammar', "irregular", "scrivere → ho ___", ["scritto", "scriveto", "scrivuto", "scrito"], 0, "সঠিক উত্তর: scrivere → scritto।", "scritto."),
    mcq(U, 5, 'grammar', "time", "La settimana ___ sono andato a Roma.", ["scorsa", "scorso", "fa", "ieri"], 0, "স্ত্রীলিঙ্গ: scorsa।", "scorsa."),
    mcq(U, 6, 'vocabulary', "time", "\"l'altro ieri\" means:", ["the day before yesterday", "yesterday", "the other day", "last night"], 0, "l'altro ieri = পরশু (অতীত)।", "Day before yesterday."),
    mcq(U, 7, 'reading', "email", "Read: \"Ho letto la Sua email e ho messo i documenti in allegato.\" What did the writer attach?", ["the documents", "a photo", "the contract only", "nothing"], 0, "সঠিক উত্তর: documenti in allegato।", "Documents."),
    mcq(U, 8, 'reading', "text", "Read: \"Ieri Karim ha chiesto un giorno di ferie, ma il capo ha detto di no.\" What did the boss say?", ["no", "yes", "maybe", "later"], 0, "সঠিক উত্তর: ha detto di no।", "No."),
  ],
  writing: { id: `${U}-w`, taskBn: "গত সপ্তাহান্তের বর্ণনা লিখুন, কমপক্ষে চারটি অনিয়মিত participle দিয়ে।", taskEn: "Describe last weekend using at least four irregular participles.", minWords: 35, maxWords: 70, usefulPhrases: ["Sabato ho fatto ...", "Ho visto ...", "Ho preso ...", "Domenica ..."], model: "Sabato mattina ho fatto la spesa al mercato. Ho preso l'autobus e sono andato in centro. Ho visto un film italiano con Ali. Domenica ho scritto una lettera ai miei genitori e ho letto un libro. La sera abbiamo messo la musica bengalese e abbiamo cucinato insieme.", checklist: ["চারটি অনিয়মিত participle", "avere / essere সঠিক", "সময়ের শব্দ"] },
  speaking: { id: `${U}-s`, promptIt: "Raccontate le vostre ultime vacanze: dove, che cosa avete visto e fatto.", promptBn: "আপনার শেষ ছুটির কথা বলুন: কোথায়, কী দেখেছেন ও করেছেন।", sample: "L'anno scorso sono andato in Bangladesh. Ho visto la mia famiglia e ho fatto molte foto. Ho mangiato tanto e ho letto molto.", checklist: ["অনিয়মিত participle", "সময়", "কমপক্ষে চারটি বাক্য"] },
};
