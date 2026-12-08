import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l15';
export const l15: Lesson = {
  id: U, unit: 15,
  objectives: ["-ire ক্রিয়া বর্তমান কালে ব্যবহার করতে পারব।", "-isc- ধরনের ক্রিয়া (finire, capire) চিনতে পারব।", "ঘুম, যাত্রা ও কাজ শেষ করার কথা বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "dormire", "dormo, ho dormito", "/dorˈmire/", "দোর্মিরে", 'verb', "ঘুমানো", "to sleep", "daily life", ["Dormo sette ore ogni notte.", "আমি প্রতি রাতে সাত ঘণ্টা ঘুমাই।", "I sleep seven hours every night."]),
    vocab(U, 2, "partire", "parto, sono partito", "/parˈtire/", "পার্তিরে", 'verb', "রওনা হওয়া", "to leave, depart", "travel", ["Il treno parte alle nove.", "ট্রেন নয়টায় ছাড়ে।", "The train leaves at nine."]),
    vocab(U, 3, "aprire", "apro, ho aperto", "/aˈprire/", "আপ্রিরে", 'verb', "খোলা", "to open", "daily life", ["Il negozio apre alle otto.", "দোকান আটটায় খোলে।", "The shop opens at eight."]),
    vocab(U, 4, "sentire", "sento, ho sentito", "/senˈtire/", "সেন্তিরে", 'verb', "শোনা, অনুভব করা", "to hear, feel", "daily life", ["Non sento bene, può ripetere?", "ভালো শুনছি না, আবার বলবেন?", "I cannot hear well, can you repeat?"]),
    vocab(U, 5, "offrire", "offro, ho offerto", "/ofˈfrire/", "অফ্‌ফ্রিরে", 'verb', "খাওয়ানো, প্রস্তাব দেওয়া", "to offer, treat", "social", ["Offro io il caffè!", "কফিটা আমি খাওয়াব!", "The coffee is on me!"]),
    vocab(U, 6, "finire", "finisco, ho finito", "/fiˈnire/", "ফিনিরে", 'verb', "শেষ করা / হওয়া", "to finish", "work", ["Finisco di lavorare alle sei.", "আমি ছয়টায় কাজ শেষ করি।", "I finish work at six."]),
    vocab(U, 7, "preferire", "preferisco, ho preferito", "/prefeˈrire/", "প্রেফেরিরে", 'verb', "পছন্দ করা (বেশি)", "to prefer", "preferences", ["Preferisco il tè al caffè.", "আমি কফির চেয়ে চা বেশি পছন্দ করি।", "I prefer tea to coffee."]),
    vocab(U, 8, "pulire", "pulisco, ho pulito", "/puˈlire/", "পুলিরে", 'verb', "পরিষ্কার করা", "to clean", "home", ["Puliamo la casa il sabato.", "আমরা শনিবার ঘর পরিষ্কার করি।", "We clean the house on Saturdays."]),
    vocab(U, 9, "spedire", "spedisco, ho spedito", "/speˈdire/", "স্পেদিরে", 'verb', "পাঠানো (ডাকে)", "to send (post)", "services", ["Spedisco un pacco in Bangladesh.", "আমি বাংলাদেশে একটা পার্সেল পাঠাই।", "I send a parcel to Bangladesh."]),
    vocab(U, 10, "la notte", "le notti", "/la ˈnɔtte/", "লা নত্তে", 'noun', "রাত", "night", "time", ["Di notte lavoro in panetteria.", "রাতে আমি বেকারিতে কাজ করি।", "At night I work in a bakery."]),
    vocab(U, 11, "presto", "—", "/ˈprɛsto/", "প্রেস্তো", 'other', "তাড়াতাড়ি, ভোরে", "early, soon", "time", ["Domani parto presto.", "কাল আমি ভোরে রওনা দিই।", "Tomorrow I leave early."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il presente dei verbi in -ire (tipo dormire)", form: "dormire: dormo, dormi, dorme, dormiamo, dormite, dormono", bn: "-ire বাদ দিয়ে: -o, -i, -e, -iamo, -ite, -ono। -ere থেকে একমাত্র পার্থক্য voi রূপে: -ite (dormite)। এই ধরন: dormire, partire, aprire, sentire, offrire।", en: "Remove -ire and add -o, -i, -e, -iamo, -ite, -ono. Only voi differs from -ere: dormite.", whenToUse: "Sleeping, leaving, opening, hearing.",
      examples: [{ it: "I negozi aprono alle nove.", bn: "দোকানগুলো নয়টায় খোলে।", en: "The shops open at nine.", kind: 'positive' }, { it: "Non dormite abbastanza!", bn: "তোমরা যথেষ্ট ঘুমাও না!", en: "You do not sleep enough!", kind: 'negative' }, { it: "A che ora parte l'autobus?", bn: "বাস কয়টায় ছাড়ে?", en: "What time does the bus leave?", kind: 'question' }],
      commonMistakes: ["voi dormete (হবে dormite)", "loro dormano (হবে dormono)"] }),
    grammar(U, 2, { name: "I verbi in -isc- (tipo finire)", form: "finire: finisco, finisci, finisce, finiamo, finite, finiscono", bn: "অনেক -ire ক্রিয়া io, tu, lui, loro রূপে -isc- যোগ করে। noi ও voi রূপে -isc- নেই। উচ্চারণ: finisco (স্কো), finisci (শি)। এই ধরন: finire, capire, preferire, pulire, spedire।", en: "Many -ire verbs add -isc- in the io, tu, lui and loro forms, but not with noi and voi. Sound: finisco (sk), finisci (sh).", whenToUse: "Finishing, understanding, preferring, cleaning.",
      examples: [{ it: "Capisci l'italiano? Sì, capisco un po'.", bn: "ইতালিয়ান বোঝো? হ্যাঁ, একটু বুঝি।", en: "Do you understand Italian? Yes, I understand a little.", kind: 'positive' }, { it: "Loro non finiscono prima delle otto.", bn: "ওরা আটটার আগে শেষ করে না।", en: "They do not finish before eight.", kind: 'negative' }, { it: "Preferite il tè o il caffè?", bn: "তোমরা চা পছন্দ করো না কফি?", en: "Do you prefer tea or coffee?", kind: 'question' }],
      commonMistakes: ["noi finiscamo (হবে finiamo)", "io capo (হবে capisco)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "কাজের সময়", lines: [{ speaker: "Luca", it: "Karim, a che ora finisci di lavorare?", bn: "করিম, কয়টায় কাজ শেষ করো?", en: "Karim, what time do you finish work?" }, { speaker: "Karim", it: "Finisco alle undici di sera. Lavoro in pizzeria.", bn: "রাত এগারোটায়। আমি পিৎসেরিয়ায় কাজ করি।", en: "At eleven at night. I work in a pizzeria." }, { speaker: "Luca", it: "E quando dormi?", bn: "আর ঘুমাও কখন?", en: "And when do you sleep?" }, { speaker: "Karim", it: "Dormo dalle dodici alle otto. Non parto mai presto!", bn: "বারোটা থেকে আটটা। ভোরে কখনো বের হই না!", en: "From twelve to eight. I never leave early!" }] },
    { id: 'd2', title: "সহায়তা", lines: [{ speaker: "Nadia", it: "Spedisco un pacco a mia sorella. Dov'è la posta?", bn: "আমার বোনকে একটা পার্সেল পাঠাব। পোস্ট অফিস কোথায়?", en: "I am sending a parcel to my sister. Where is the post office?" }, { speaker: "Sara", it: "In via Roma. Apre alle otto e mezza.", bn: "ভিয়া রোমায়। সাড়ে আটটায় খোলে।", en: "On Via Roma. It opens at half past eight." }, { speaker: "Nadia", it: "Grazie! Ti offro un caffè dopo.", bn: "ধন্যবাদ! পরে তোমাকে কফি খাওয়াব।", en: "Thanks! I will buy you a coffee later." }, { speaker: "Sara", it: "Volentieri! Preferisco un tè, però.", bn: "সানন্দে! তবে আমি চা বেশি পছন্দ করি।", en: "Gladly! I prefer tea, though." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "-ire", "Complete: Voi ___ bene? (dormire)", ["dormite", "dormete", "dormiamo", "dormono"], 0, "সঠিক উত্তর: voi: -ite।", "voi -ite."),
    mcq(U, 2, 'grammar', "-isc-", "Complete: Io non ___. (capire)", ["capisco", "capo", "capiamo", "capisce"], 0, "সঠিক উত্তর: capire: io capisco।", "capisco."),
    mcq(U, 3, 'grammar', "-isc-", "Complete: Noi ___ alle sei. (finire)", ["finiamo", "finiscamo", "finisciamo", "finite"], 0, "noi রূপে -isc- নেই।", "No -isc- with noi."),
    mcq(U, 4, 'grammar', "-ire", "Complete: Il treno ___ alle nove. (partire)", ["parte", "partisce", "parta", "parti"], 0, "partire সাধারণ -ire: parte।", "parte."),
    mcq(U, 5, 'vocabulary', "preferences", "\"preferire\" means:", ["to prefer", "to offer", "to finish", "to clean"], 0, "preferire = বেশি পছন্দ করা।", "To prefer."),
    mcq(U, 6, 'vocabulary', "social", "\"Offro io!\" means:", ["It is on me!", "I am leaving!", "I am opening!", "I understand!"], 0, "offrire = খাওয়ানো।", "It is on me."),
    mcq(U, 7, 'reading', "sign", "Read: \"Farmacia. Apre alle 8:30, chiude alle 19:30.\" When does it close?", ["19:30", "8:30", "12:30", "20:00"], 0, "chiude = বন্ধ হয়।", "19:30."),
    mcq(U, 8, 'reading', "text", "Read: \"Nadia pulisce la casa il sabato e la domenica dorme fino alle dieci.\" When does Nadia sleep late?", ["on Sunday", "on Saturday", "every day", "never"], 0, "সঠিক উত্তর: la domenica dorme fino alle dieci।", "Sunday."),
  ],
  writing: { id: `${U}-w`, taskBn: "সহকর্মীকে লিখুন আপনি কখন কাজ শেষ করেন, কখন ঘুমান এবং কী বেশি পছন্দ করেন (-ire ক্রিয়া)।", taskEn: "Write to a colleague when you finish work, when you sleep and what you prefer (-ire verbs).", minWords: 20, maxWords: 50, usefulPhrases: ["Finisco ...", "Dormo ...", "Preferisco ...", "Il sabato pulisco ..."], model: "Ciao Marco!\nIl venerdì finisco di lavorare alle cinque. La sera dormo presto, alle dieci. Il sabato pulisco la casa. Preferisco la domenica: non lavoro e dormo molto!\nAli", checklist: ["চারটি -ire ক্রিয়া", "-isc- সঠিক", "সময় উল্লেখ"] },
  speaking: { id: `${U}-s`, promptIt: "Raccontate a che ora finite di lavorare o studiare, quante ore dormite e cosa preferite fare la sera.", promptBn: "বলুন কখন কাজ বা পড়া শেষ করেন, কত ঘণ্টা ঘুমান, সন্ধ্যায় কী করতে বেশি পছন্দ করেন।", sample: "Finisco di lavorare alle sei. Dormo sette ore. La sera preferisco cucinare e telefonare alla famiglia.", checklist: ["finisco", "dormo", "preferisco"] },
};
