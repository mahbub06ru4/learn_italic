import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l17';
export const l17: Lesson = {
  id: U, unit: 17,
  objectives: ["non দিয়ে না-বাচক বাক্য বলতে পারব।", "প্রশ্নবোধক শব্দ দিয়ে প্রশ্ন করতে পারব।", "বুঝতে না পারলে সাহায্য চাইতে পারব।"],
  vocabulary: [
    vocab(U, 1, "non", "—", "/non/", "নন", 'other', "না", "not", "negation", ["Non lavoro oggi.", "আজ আমি কাজ করি না।", "I do not work today."]),
    vocab(U, 2, "chi", "—", "/ki/", "কি", 'other', "কে", "who", "questions", ["Chi è quel signore?", "ওই ভদ্রলোক কে?", "Who is that man?"]),
    vocab(U, 3, "che cosa", "—", "/ke ˈkɔsa/", "কে কোসা", 'other', "কী", "what", "questions", ["Che cosa mangi a pranzo?", "দুপুরে কী খাও?", "What do you eat at lunch?"]),
    vocab(U, 4, "dove", "—", "/ˈdove/", "দোভে", 'other', "কোথায়", "where", "questions", ["Dove lavori?", "কোথায় কাজ করো?", "Where do you work?"]),
    vocab(U, 5, "quando", "—", "/ˈkwando/", "কুয়ান্দো", 'other', "কখন", "when", "questions", ["Quando arriva tuo fratello?", "তোমার ভাই কখন আসছে?", "When is your brother arriving?"]),
    vocab(U, 6, "come", "—", "/ˈkome/", "কোমে", 'other', "কেমন, কীভাবে", "how", "questions", ["Come si dice \"chair\" in italiano?", "ইতালিয়ানে \"chair\" কীভাবে বলে?", "How do you say \"chair\" in Italian?"]),
    vocab(U, 7, "perché", "—", "/perˈke/", "পের্কে", 'other', "কেন / কারণ", "why, because", "questions", ["Perché studi l'italiano?", "তুমি কেন ইতালিয়ান পড়ো?", "Why do you study Italian?"]),
    vocab(U, 8, "quanto", "quanta, quanti, quante", "/ˈkwanto/", "কুয়ান্তো", 'other', "কত", "how much, how many", "questions", ["Quanti anni hai?", "তোমার বয়স কত?", "How old are you?"]),
    vocab(U, 9, "mai", "—", "/mai/", "মাই", 'other', "কখনো (না)", "never, ever", "negation", ["Non bevo mai caffè.", "আমি কখনো কফি খাই না।", "I never drink coffee."]),
    vocab(U, 10, "niente", "—", "/ˈnjɛnte/", "নিয়েন্তে", 'other', "কিছুই না", "nothing", "negation", ["Non capisco niente!", "আমি কিছুই বুঝি না!", "I do not understand anything!"]),
    vocab(U, 11, "spiegare", "spiego, ho spiegato", "/spjeˈgare/", "স্পিয়েগারে", 'verb', "ব্যাখ্যা করা", "to explain", "communication", ["Può spiegare questa parola?", "এই শব্দটা ব্যাখ্যা করবেন?", "Can you explain this word?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "La negazione", form: "non + ক্রিয়া: Non parlo cinese; দ্বৈত না-বাচক: non ... mai, non ... niente, non ... nessuno", bn: "non সবসময় ক্রিয়ার ঠিক আগে বসে। mai, niente, nessuno-এর সাথেও non থাকে (দ্বৈত না-বাচক, ইতালিয়ানে সঠিক): Non mangio niente।", en: "non always goes right before the verb. With mai, niente, nessuno Italian keeps non too: Non mangio niente.", whenToUse: "Saying no, refusing, explaining.",
      examples: [{ it: "Non abito a Roma, abito a Latina.", bn: "আমি রোমে থাকি না, লাতিনায় থাকি।", en: "I do not live in Rome, I live in Latina.", kind: 'positive' }, { it: "Il sabato non lavoro mai.", bn: "শনিবার আমি কখনো কাজ করি না।", en: "I never work on Saturdays.", kind: 'negative' }, { it: "Non capisci niente?", bn: "তুমি কিছুই বোঝো না?", en: "You do not understand anything?", kind: 'question' }],
      commonMistakes: ["Io parlo non (হবে Io non parlo)", "Mangio niente (non দরকার)"] }),
    grammar(U, 2, { name: "Le parole interrogative", form: "chi, che cosa (che / cosa), dove, quando, come, perché, quanto/a/i/e, quale/quali", bn: "প্রশ্নবোধক শব্দ বাক্যের শুরুতে, তারপর ক্রিয়া। হ্যাঁ/না প্রশ্নে শব্দের ক্রম বদলায় না, শুধু স্বর ওঠে: Parli italiano?। quanto বিশেষ্যের সাথে মিল রাখে: quanti anni, quante ore। perché = কেন এবং কারণ।", en: "Question words go first, then the verb. Yes/no questions keep the word order and use rising intonation. quanto agrees: quanti anni, quante ore. perché means both why and because.", whenToUse: "Asking for information.",
      examples: [{ it: "Quante ore lavori? Perché sei stanco?", bn: "কত ঘণ্টা কাজ করো? কেন ক্লান্ত?", en: "How many hours do you work? Why are you tired?", kind: 'positive' }, { it: "Non so dove abita.", bn: "আমি জানি না ও কোথায় থাকে।", en: "I do not know where he lives.", kind: 'negative' }, { it: "Come si scrive il tuo cognome?", bn: "তোমার পদবি কীভাবে লেখে?", en: "How do you spell your surname?", kind: 'question' }],
      commonMistakes: ["Quanto ore? (হবে Quante ore)", "Dove tu abiti? (স্বাভাবিক: Dove abiti?)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "অফিসে প্রশ্ন", lines: [{ speaker: "Impiegato", it: "Come si chiama e dove abita?", bn: "আপনার নাম কী, কোথায় থাকেন?", en: "What is your name and where do you live?" }, { speaker: "Rahim", it: "Rahim Uddin, abito a Mestre.", bn: "রহিম উদ্দিন, মেস্ত্রেতে থাকি।", en: "Rahim Uddin, I live in Mestre." }, { speaker: "Impiegato", it: "Perché è qui oggi?", bn: "আজ কেন এসেছেন?", en: "Why are you here today?" }, { speaker: "Rahim", it: "Per il codice fiscale. Ma non capisco questo modulo. Può spiegare?", bn: "কোদিচে ফিসকালের জন্য। কিন্তু এই ফর্মটা বুঝি না। ব্যাখ্যা করবেন?", en: "For the tax code. But I do not understand this form. Can you explain?" }] },
    { id: 'd2', title: "নতুন বন্ধু", lines: [{ speaker: "Luca", it: "Chi è la ragazza con Nadia?", bn: "নাদিয়ার সাথে মেয়েটা কে?", en: "Who is the girl with Nadia?" }, { speaker: "Karim", it: "Si chiama Sumi. È di Rajshahi.", bn: "ওর নাম সুমি। রাজশাহীর।", en: "Her name is Sumi. She is from Rajshahi." }, { speaker: "Luca", it: "Quando è arrivata in Italia?", bn: "ইতালিতে কবে এসেছে?", en: "When did she arrive in Italy?" }, { speaker: "Karim", it: "Non lo so. Non parlo mai con lei.", bn: "জানি না। ওর সাথে কখনো কথা বলি না।", en: "I do not know. I never talk with her." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "negation", "Make negative: Parlo cinese.", ["Non parlo cinese.", "Parlo non cinese.", "Parlo cinese non.", "No parlo cinese."], 0, "non ক্রিয়ার আগে।", "non before the verb."),
    mcq(U, 2, 'grammar', "negation", "Correct:", ["Non mangio niente.", "Mangio niente.", "Non mangio non niente.", "Niente non mangio."], 0, "দ্বৈত না-বাচক: non ... niente।", "non ... niente."),
    mcq(U, 3, 'grammar', "questions", "___ anni hai?", ["Quanti", "Quanto", "Quante", "Quale"], 0, "anni পুং বহুবচন: quanti।", "quanti."),
    mcq(U, 4, 'grammar', "questions", "___ abiti? A Bologna.", ["Dove", "Quando", "Chi", "Come"], 0, "উত্তরে জায়গা: dove।", "Place → dove."),
    mcq(U, 5, 'vocabulary', "questions", "\"perché\" can mean:", ["why and because", "when", "how much", "who"], 0, "perché = কেন / কারণ।", "Why and because."),
    mcq(U, 6, 'vocabulary', "negation", "\"mai\" means:", ["never", "always", "nothing", "nobody"], 0, "mai = কখনো না।", "Never."),
    mcq(U, 7, 'reading', "notice", "Read: \"Non si accettano carte di credito.\" What does it mean?", ["Credit cards are not accepted.", "Only credit cards.", "Cards are free.", "No cash."], 0, "Non si accettano = গ্রহণ করা হয় না।", "Credit cards not accepted."),
    mcq(U, 8, 'reading', "text", "Read: \"Karim non beve mai alcol e non mangia carne di maiale.\" What does Karim never do?", ["drink alcohol", "eat meat", "drink tea", "eat fish"], 0, "সঠিক উত্তর: non beve mai alcol।", "Drink alcohol."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন নতুন সহকর্মীকে পাঁচটি প্রশ্ন লিখুন (ভিন্ন ভিন্ন প্রশ্নবোধক শব্দ দিয়ে)।", taskEn: "Write five questions to a new colleague using different question words.", minWords: 15, maxWords: 45, usefulPhrases: ["Come ti chiami?", "Di dove sei?", "Dove abiti?", "Perché ...?"], model: "Ciao! Come ti chiami? Di dove sei? Dove abiti adesso? Quanti anni hai? Perché lavori qui? Quando finisci oggi?", checklist: ["পাঁচটি ভিন্ন প্রশ্নবোধক শব্দ", "প্রশ্নচিহ্ন", "quanto-র মিল"] },
  speaking: { id: `${U}-s`, promptIt: "Non capite il modulo all'ufficio. Chiedete spiegazioni con tre domande.", promptBn: "অফিসের ফর্ম বুঝছেন না। তিনটি প্রশ্ন করে ব্যাখ্যা চান।", sample: "Scusi, non capisco questa parola. Che cosa vuol dire? Dove scrivo il mio indirizzo? Quando devo tornare?", checklist: ["non capisco", "তিনটি প্রশ্ন", "বিনয়ী স্বর"] },
};
