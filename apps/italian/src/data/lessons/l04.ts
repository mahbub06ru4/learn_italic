import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l04';
export const l04: Lesson = {
  id: U, unit: 4,
  objectives: ["নিজের নাম ও কোথা থেকে এসেছি বলতে পারব।", "essere ক্রিয়া বর্তমান কালে ব্যবহার করতে পারব।", "mi chiamo / ti chiami দিয়ে নাম জিজ্ঞেস করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "mi chiamo", "ti chiami, si chiama", "/mi ˈkjamo/", "মি কিয়ামো", 'phrase', "আমার নাম", "my name is", "introductions", ["Mi chiamo Rahim Uddin.", "আমার নাম রহিম উদ্দিন।", "My name is Rahim Uddin."]),
    vocab(U, 2, "essere", "sono, sei, è, siamo, siete, sono", "/ˈɛssere/", "এস্‌সেরে", 'verb', "হওয়া", "to be", "introductions", ["Tu sei di Dhaka?", "তুমি কি ঢাকার?", "Are you from Dhaka?"]),
    vocab(U, 3, "il nome", "i nomi", "/il ˈnome/", "ইল নোমে", 'noun', "নাম", "first name", "introductions", ["Il mio nome è Nadia.", "আমার নাম নাদিয়া।", "My name is Nadia."]),
    vocab(U, 4, "il cognome", "i cognomi", "/il koɲˈɲome/", "ইল কন্যোমে", 'noun', "পদবি", "surname", "introductions", ["Qual è il tuo cognome?", "তোমার পদবি কী?", "What is your surname?"]),
    vocab(U, 5, "di dove", "—", "/di ˈdove/", "দি দোভে", 'phrase', "কোথা থেকে", "where from", "introductions", ["Di dove sei?", "তুমি কোথা থেকে?", "Where are you from?"]),
    vocab(U, 6, "la città", "le città", "/la tʃitˈta/", "লা চিত্তা", 'noun', "শহর", "city, town", "places", ["Sylhet è una città del Bangladesh.", "সিলেট বাংলাদেশের একটি শহর।", "Sylhet is a city in Bangladesh."]),
    vocab(U, 7, "abitare", "abito, ho abitato", "/abiˈtare/", "আবিতারে", 'verb', "বাস করা", "to live (somewhere)", "introductions", ["Abito a Roma da un anno.", "আমি এক বছর ধরে রোমে থাকি।", "I have lived in Rome for a year."]),
    vocab(U, 8, "piacere", "—", "/pjaˈtʃere/", "পিয়াচেরে", 'phrase', "পরিচিত হয়ে ভালো লাগল", "nice to meet you", "introductions", ["Piacere, io sono Sara.", "পরিচিত হয়ে ভালো লাগল, আমি সারা।", "Nice to meet you, I am Sara."]),
    vocab(U, 9, "lo studente", "gli studenti", "/lo stuˈdɛnte/", "লো স্তুদেন্তে", 'noun', "ছাত্র", "student (male)", "people", ["Karim è uno studente di italiano.", "করিম ইতালিয়ান ভাষার ছাত্র।", "Karim is a student of Italian."]),
    vocab(U, 10, "anche", "—", "/ˈanke/", "আনকে", 'other', "ও, -ও", "also, too", "connectors", ["Anche io sono di Dhaka.", "আমিও ঢাকার।", "I am from Dhaka too."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il verbo essere", form: "io sono, tu sei, lui/lei/Lei è, noi siamo, voi siete, loro sono", bn: "essere = হওয়া। পরিচয়, জাতীয়তা, পেশা ও বর্ণনায় ব্যবহৃত। ইতালিয়ানে কর্তা (io, tu) প্রায়ই বাদ দেওয়া হয়, কারণ ক্রিয়ার রূপই কর্তা বোঝায়: Sono Rahim।", en: "essere means to be. It is used for identity, origin, job and description. Subject pronouns are often dropped because the verb form shows the person: Sono Rahim.", whenToUse: "Introducing yourself and others.",
      examples: [{ it: "Noi siamo di Chittagong.", bn: "আমরা চট্টগ্রামের।", en: "We are from Chittagong.", kind: 'positive' }, { it: "Lei non è italiana, è bengalese.", bn: "তিনি ইতালিয়ান নন, বাংলাদেশি।", en: "She is not Italian, she is Bangladeshi.", kind: 'negative' }, { it: "Voi siete studenti?", bn: "তোমরা কি ছাত্র?", en: "Are you students?", kind: 'question' }],
      commonMistakes: ["io è (হবে io sono)", "è আর e গুলিয়ে ফেলা (è = হয়, e = এবং)"] }),
    grammar(U, 2, { name: "Chiamarsi: il nome", form: "(io) mi chiamo, (tu) ti chiami, (lui/lei/Lei) si chiama; Come ti chiami? / Come si chiama?", bn: "নাম বলতে ও জিজ্ঞেস করতে chiamarsi। mi, ti, si ক্রিয়ার আগে বসে। অনানুষ্ঠানিক: Come ti chiami? আনুষ্ঠানিক: Come si chiama?", en: "To say and ask names, use chiamarsi. mi, ti, si go before the verb. Informal: Come ti chiami? Formal: Come si chiama?", whenToUse: "Meeting people, forms, offices.",
      examples: [{ it: "Lui si chiama Karim.", bn: "ওর নাম করিম।", en: "His name is Karim.", kind: 'positive' }, { it: "Non mi chiamo Rahman, mi chiamo Rahim.", bn: "আমার নাম রহমান নয়, রহিম।", en: "My name is not Rahman, it is Rahim.", kind: 'negative' }, { it: "Scusi, come si chiama?", bn: "মাফ করবেন, আপনার নাম কী?", en: "Excuse me, what is your name?", kind: 'question' }],
      commonMistakes: ["Io chiamo Rahim (mi বাদ পড়েছে)", "Come ti chiama? (হবে ti chiami)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "কোর্সের প্রথম দিন", lines: [{ speaker: "Insegnante", it: "Buongiorno a tutti! Io sono Laura, l'insegnante. Tu come ti chiami?", bn: "সবাইকে সুপ্রভাত! আমি লাউরা, শিক্ষিকা। তোমার নাম কী?", en: "Good morning everyone! I am Laura, the teacher. What is your name?" }, { speaker: "Rahim", it: "Mi chiamo Rahim.", bn: "আমার নাম রহিম।", en: "My name is Rahim." }, { speaker: "Insegnante", it: "Piacere, Rahim. Di dove sei?", bn: "পরিচিত হয়ে ভালো লাগল, রহিম। তুমি কোথা থেকে?", en: "Nice to meet you, Rahim. Where are you from?" }, { speaker: "Rahim", it: "Sono del Bangladesh, di Sylhet. Abito a Bologna.", bn: "আমি বাংলাদেশের, সিলেটের। বোলোনিয়ায় থাকি।", en: "I am from Bangladesh, from Sylhet. I live in Bologna." }] },
    { id: 'd2', title: "নতুন সহপাঠী", lines: [{ speaker: "Nadia", it: "Ciao, io sono Nadia. E tu?", bn: "হাই, আমি নাদিয়া। আর তুমি?", en: "Hi, I am Nadia. And you?" }, { speaker: "Ali", it: "Ciao Nadia, mi chiamo Ali. Sei di Dhaka?", bn: "হাই নাদিয়া, আমার নাম আলী। তুমি কি ঢাকার?", en: "Hi Nadia, my name is Ali. Are you from Dhaka?" }, { speaker: "Nadia", it: "Sì, sono di Dhaka. Anche tu?", bn: "হ্যাঁ, আমি ঢাকার। তুমিও?", en: "Yes, I am from Dhaka. You too?" }, { speaker: "Ali", it: "No, io sono di Khulna. Piacere!", bn: "না, আমি খুলনার। পরিচিত হয়ে ভালো লাগল!", en: "No, I am from Khulna. Nice to meet you!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "essere", "Complete: Io ___ Rahim.", ["sono", "sei", "è", "siamo"], 0, "সঠিক উত্তর: io + sono।", "io sono."),
    mcq(U, 2, 'grammar', "essere", "Complete: Noi ___ di Dhaka.", ["siamo", "siete", "sono", "è"], 0, "সঠিক উত্তর: noi + siamo।", "noi siamo."),
    mcq(U, 3, 'grammar', "chiamarsi", "Complete: Come ti ___?", ["chiami", "chiama", "chiamo", "chiamate"], 0, "সঠিক উত্তর: tu + ti chiami।", "tu: ti chiami."),
    mcq(U, 4, 'grammar', "chiamarsi", "Formal question for a name:", ["Come si chiama?", "Come ti chiami?", "Come mi chiamo?", "Chi chiama?"], 0, "Lei-এর সাথে si chiama।", "Formal: si chiama."),
    mcq(U, 5, 'vocabulary', "introductions", "\"il cognome\" is:", ["the surname", "the first name", "the city", "the age"], 0, "cognome = পদবি।", "The surname."),
    mcq(U, 6, 'vocabulary', "introductions", "\"Di dove sei?\" asks:", ["where you are from", "how old you are", "what your name is", "how you are"], 0, "di dove = কোথা থেকে।", "Where you are from."),
    mcq(U, 7, 'reading', "form", "Read: \"Nome: Sumi. Cognome: Das. Città: Napoli.\" What is her surname?", ["Das", "Sumi", "Napoli", "Nome"], 0, "সঠিক উত্তর: Cognome: Das।", "Das."),
    mcq(U, 8, 'reading', "text", "Read: \"Mi chiamo Karim. Sono del Bangladesh, ma abito a Milano.\" Where does Karim live?", ["in Milan", "in Bangladesh", "in Rome", "in Dhaka"], 0, "abito a Milano = মিলানে থাকি।", "In Milan."),
  ],
  writing: { id: `${U}-w`, taskBn: "ইতালিয়ান কোর্সের ফোরামে নিজের পরিচয় দিন: নাম, পদবি, কোথা থেকে, কোথায় থাকেন।", taskEn: "Introduce yourself on your Italian course forum: name, surname, where you are from, where you live.", minWords: 15, maxWords: 40, usefulPhrases: ["Ciao a tutti!", "Mi chiamo ...", "Sono di ...", "Abito a ..."], model: "Ciao a tutti!\nMi chiamo Sumi, il mio cognome è Das. Sono del Bangladesh, di Rajshahi. Adesso abito a Torino. Piacere!", checklist: ["নাম ও পদবি", "কোথা থেকে (sono di)", "কোথায় থাকেন (abito a)"] },
  speaking: { id: `${U}-s`, promptIt: "Presentatevi: nome, cognome, città di origine e dove abitate.", promptBn: "নিজের পরিচয় দিন: নাম, পদবি, জন্মস্থান এবং কোথায় থাকেন।", sample: "Buongiorno, mi chiamo Karim Hossain. Sono del Bangladesh, di Comilla. Abito a Padova. Piacere!", checklist: ["mi chiamo", "sono di", "abito a"] },
};
