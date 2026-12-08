import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l12';
export const l12: Lesson = {
  id: U, unit: 12,
  objectives: ["নিজের পেশা বলতে পারব।", "পেশার পুংলিঙ্গ ও স্ত্রীলিঙ্গ রূপ ব্যবহার করতে পারব।", "কোথায় কাজ করি বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "il lavoro", "i lavori", "/il laˈvoro/", "ইল লাভোরো", 'noun', "কাজ, চাকরি", "work, job", "work", ["Cerco un lavoro a Bologna.", "আমি বোলোনিয়ায় একটা কাজ খুঁজছি।", "I am looking for a job in Bologna."]),
    vocab(U, 2, "lavorare", "lavoro, ho lavorato", "/lavoˈrare/", "লাভোরারে", 'verb', "কাজ করা", "to work", "work", ["Lavoro in un ristorante.", "আমি একটা রেস্তোরাঁয় কাজ করি।", "I work in a restaurant."]),
    vocab(U, 3, "il cuoco", "i cuochi", "/il ˈkwɔko/", "ইল কুয়োকো", 'noun', "রাঁধুনি (পুরুষ)", "cook (male)", "jobs", ["Mio cugino fa il cuoco.", "আমার কাজিন রাঁধুনি।", "My cousin is a cook."]),
    vocab(U, 4, "il cameriere", "i camerieri", "/il kameˈrjɛre/", "ইল কামেরিয়েরে", 'noun', "ওয়েটার", "waiter", "jobs", ["Il cameriere porta il menù.", "ওয়েটার মেনু আনে।", "The waiter brings the menu."]),
    vocab(U, 5, "l'operaio", "gli operai", "/lopeˈrajo/", "লোপেরাইয়ো", 'noun', "শ্রমিক", "worker (factory)", "jobs", ["L'operaio lavora in fabbrica.", "শ্রমিক কারখানায় কাজ করে।", "The worker works in a factory."]),
    vocab(U, 6, "l'infermiere", "gli infermieri", "/linferˈmjɛre/", "লিনফের্মিয়েরে", 'noun', "নার্স (পুরুষ)", "nurse (male)", "jobs", ["L'infermiere lavora di notte.", "নার্স রাতে কাজ করেন।", "The nurse works at night."]),
    vocab(U, 7, "il medico", "i medici", "/il ˈmɛdiko/", "ইল মেদিকো", 'noun', "ডাক্তার", "doctor", "jobs", ["Il medico è molto gentile.", "ডাক্তার খুব ভদ্র।", "The doctor is very kind."]),
    vocab(U, 8, "il commesso", "i commessi", "/il komˈmesso/", "ইল কম্মেস্‌সো", 'noun', "দোকানের কর্মী", "shop assistant", "jobs", ["Il commesso parla inglese.", "দোকানের কর্মী ইংরেজি বলে।", "The shop assistant speaks English."]),
    vocab(U, 9, "la fabbrica", "le fabbriche", "/la ˈfabbrika/", "লা ফাব্রিকা", 'noun', "কারখানা", "factory", "workplaces", ["La fabbrica è fuori città.", "কারখানাটা শহরের বাইরে।", "The factory is outside the city."]),
    vocab(U, 10, "il ristorante", "i ristoranti", "/il ristoˈrante/", "ইল রিস্তোরান্তে", 'noun', "রেস্তোরাঁ", "restaurant", "workplaces", ["Il ristorante apre alle sette.", "রেস্তোরাঁ সাতটায় খোলে।", "The restaurant opens at seven."]),
    vocab(U, 11, "disoccupato", "disoccupata, disoccupati, disoccupate", "/dizokkuˈpato/", "দিজোক্কুপাতো", 'adjective', "বেকার", "unemployed", "work", ["Adesso sono disoccupato.", "এখন আমি বেকার।", "Right now I am unemployed."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Le professioni: maschile e femminile", form: "-o → -a (il cuoco → la cuoca); -iere → -iera (il cameriere → la cameriera); -ore → -rice (l'attore → l'attrice) বা -ora (il signore → la signora); -ista অপরিবর্তিত (il / la barista)", bn: "অধিকাংশ পেশার স্ত্রীলিঙ্গ রূপ আছে। -ista ও -ante দিয়ে শেষ হলে একই শব্দ, শুধু আর্টিকেল বদলায়: il / la barista, l'insegnante। medico-এর স্ত্রীলিঙ্গে সাধারণত la medico বা la dottoressa।", en: "Most jobs have a feminine form: -o → -a, -iere → -iera, -tore → -trice. -ista and -ante stay the same; only the article changes.", whenToUse: "Saying what you and others do.",
      examples: [{ it: "Nadia fa la cameriera in un bar.", bn: "নাদিয়া একটা বারে ওয়েট্রেস।", en: "Nadia is a waitress in a bar.", kind: 'positive' }, { it: "Sumi non è infermiera, è commessa.", bn: "সুমি নার্স নয়, দোকানের কর্মী।", en: "Sumi is not a nurse, she is a shop assistant.", kind: 'negative' }, { it: "Tua sorella fa la cuoca?", bn: "তোমার বোন কি রাঁধুনি?", en: "Is your sister a cook?", kind: 'question' }],
      commonMistakes: ["Nadia è cameriere (হবে cameriera)", "la barista-কে la baristessa বলা"] }),
    grammar(U, 2, { name: "Che lavoro fai?", form: "Che lavoro fai? / Che lavoro fa? → Faccio il / la + পেশা; Sono + পেশা (আর্টিকেল ছাড়া); Lavoro in / da / a ...", bn: "পেশা বলার দুটি উপায়: Faccio il cuoco (fare + আর্টিকেল + পেশা) অথবা Sono cuoco (essere + আর্টিকেল ছাড়া)। কোথায়: lavoro in fabbrica, lavoro in un ristorante, lavoro da McDonald's।", en: "Two ways to say your job: Faccio il cuoco (fare + article) or Sono cuoco (essere, no article). Place: lavoro in fabbrica / in un ristorante.", whenToUse: "Interviews, forms, small talk.",
      examples: [{ it: "Faccio l'operaio in una fabbrica di scarpe.", bn: "আমি জুতার কারখানায় শ্রমিক।", en: "I am a worker in a shoe factory.", kind: 'positive' }, { it: "Non lavoro il sabato.", bn: "শনিবারে আমি কাজ করি না।", en: "I do not work on Saturdays.", kind: 'negative' }, { it: "Che lavoro fa Suo marito?", bn: "আপনার স্বামী কী কাজ করেন?", en: "What does your husband do?", kind: 'question' }],
      commonMistakes: ["Sono il cuoco (essere-এর পরে আর্টিকেল নয়)", "Faccio cuoco (fare-এর পরে আর্টিকেল দরকার)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "কাজের কথা", lines: [{ speaker: "Luca", it: "Karim, che lavoro fai?", bn: "করিম, তুমি কী কাজ করো?", en: "Karim, what do you do?" }, { speaker: "Karim", it: "Faccio il cuoco in un ristorante indiano. E tu?", bn: "আমি একটা ভারতীয় রেস্তোরাঁয় রাঁধুনি। আর তুমি?", en: "I am a cook in an Indian restaurant. And you?" }, { speaker: "Luca", it: "Io sono infermiere, lavoro in ospedale.", bn: "আমি নার্স, হাসপাতালে কাজ করি।", en: "I am a nurse, I work in a hospital." }, { speaker: "Karim", it: "Lavori anche di notte?", bn: "রাতেও কাজ করো?", en: "Do you work at night too?" }] },
    { id: 'd2', title: "অফিসে নিবন্ধন", lines: [{ speaker: "Impiegata", it: "Lei lavora?", bn: "আপনি কি কাজ করেন?", en: "Do you work?" }, { speaker: "Nadia", it: "Adesso no, sono disoccupata. Cerco lavoro.", bn: "এখন না, বেকার। কাজ খুঁজছি।", en: "Not now, I am unemployed. I am looking for work." }, { speaker: "Impiegata", it: "Che lavoro faceva in Bangladesh?", bn: "বাংলাদেশে কী কাজ করতেন?", en: "What job did you do in Bangladesh?" }, { speaker: "Nadia", it: "Facevo la sarta.", bn: "আমি দর্জি ছিলাম।", en: "I was a tailor." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "professions", "Nadia fa la ___. (cameriere)", ["cameriera", "cameriere", "camerieri", "camerieressa"], 0, "সঠিক উত্তর: -iere → -iera।", "cameriera."),
    mcq(U, 2, 'grammar', "professions", "Sumi è ___. (barista)", ["barista", "baristessa", "barista femminile", "baristra"], 0, "-ista একই থাকে।", "barista unchanged."),
    mcq(U, 3, 'grammar', "fare", "Complete: Faccio ___ medico.", ["il", "—", "lo", "un'"], 0, "fare + আর্টিকেল।", "fare + article."),
    mcq(U, 4, 'grammar', "essere", "Complete: Sono ___ operaio.", ["—", "il", "l'", "lo"], 0, "essere + পেশা: আর্টিকেল নেই।", "No article after essere."),
    mcq(U, 5, 'vocabulary', "jobs", "\"disoccupato\" means:", ["unemployed", "busy", "retired", "employed"], 0, "disoccupato = বেকার।", "Unemployed."),
    mcq(U, 6, 'vocabulary', "workplaces", "\"la fabbrica\" is:", ["the factory", "the farm", "the office", "the shop"], 0, "fabbrica = কারখানা।", "Factory."),
    mcq(U, 7, 'reading', "ad", "Read: \"Ristorante cerca cameriere/a. Lavoro serale, dal martedì alla domenica.\" Which day is free?", ["Monday", "Tuesday", "Sunday", "Saturday"], 0, "মঙ্গলবার থেকে রবিবার, তাই সোমবার ছুটি।", "Monday."),
    mcq(U, 8, 'reading', "ad", "Same ad: when is the work?", ["in the evening", "in the morning", "at night only", "at lunch"], 0, "serale = সন্ধ্যার।", "In the evening."),
  ],
  writing: { id: `${U}-w`, taskBn: "কাজের অ্যাপে ছোট প্রোফাইল লিখুন: আপনার পেশা, আগে কোথায় কাজ করতেন, এখন কোথায়।", taskEn: "Write a short profile on a job app: your job, where you work now, which days.", minWords: 20, maxWords: 45, usefulPhrases: ["Mi chiamo ...", "Faccio il / la ...", "Lavoro in ...", "Cerco lavoro come ..."], model: "Mi chiamo Ali Ahmed e faccio il cuoco. Lavoro in un ristorante a Napoli dal lunedì al venerdì. Parlo bengalese, inglese e un po' di italiano. Cerco lavoro come aiuto cuoco.", checklist: ["পেশা সঠিক লিঙ্গে", "fare + আর্টিকেল বা essere আর্টিকেল ছাড়া", "কর্মস্থল"] },
  speaking: { id: `${U}-s`, promptIt: "Rispondete: che lavoro fate, dove lavorate, quali giorni lavorate.", promptBn: "উত্তর দিন: কী কাজ করেন, কোথায় কাজ করেন, কোন দিন কাজ করেন।", sample: "Faccio l'operaio. Lavoro in una fabbrica di Treviso. Lavoro dal lunedì al venerdì, di mattina.", checklist: ["পেশা", "কর্মস্থল", "দিন"] },
};
