import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l14';
export const l14: Lesson = {
  id: U, unit: 14,
  objectives: ["-ere ক্রিয়া বর্তমান কালে ব্যবহার করতে পারব।", "কী পড়ি, লিখি, পান করি বলতে পারব।", "কর্মের আগে আর্টিকেল ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "leggere", "leggo, ho letto", "/ˈlɛddʒere/", "লেজ্জেরে", 'verb', "পড়া", "to read", "daily life", ["Leggo il giornale online.", "আমি অনলাইনে খবরের কাগজ পড়ি।", "I read the newspaper online."]),
    vocab(U, 2, "scrivere", "scrivo, ho scritto", "/ˈskrivere/", "স্ক্রিভেরে", 'verb', "লেখা", "to write", "daily life", ["Scrivo un messaggio a Sara.", "আমি সারাকে একটা মেসেজ লিখি।", "I write a message to Sara."]),
    vocab(U, 3, "prendere", "prendo, ho preso", "/ˈprɛndere/", "প্রেন্দেরে", 'verb', "নেওয়া, ধরা", "to take", "daily life", ["Prendo l'autobus alle sette.", "আমি সাতটায় বাস ধরি।", "I take the bus at seven."]),
    vocab(U, 4, "vivere", "vivo, ho vissuto", "/ˈvivere/", "ভিভেরে", 'verb', "জীবন যাপন করা, থাকা", "to live", "daily life", ["Vivo in Italia da tre anni.", "আমি তিন বছর ধরে ইতালিতে থাকি।", "I have lived in Italy for three years."]),
    vocab(U, 5, "vedere", "vedo, ho visto", "/veˈdere/", "ভেদেরে", 'verb', "দেখা", "to see", "daily life", ["Vedi la stazione?", "তুমি কি স্টেশনটা দেখছ?", "Can you see the station?"]),
    vocab(U, 6, "chiedere", "chiedo, ho chiesto", "/ˈkjɛdere/", "কিয়েদেরে", 'verb', "জিজ্ঞেস করা, চাওয়া", "to ask", "communication", ["Chiedo informazioni all'ufficio.", "আমি অফিসে তথ্য জিজ্ঞেস করি।", "I ask for information at the office."]),
    vocab(U, 7, "rispondere", "rispondo, ho risposto", "/riˈspondere/", "রিস্পন্দেরে", 'verb', "উত্তর দেওয়া", "to answer", "communication", ["Rispondete alle domande.", "প্রশ্নগুলোর উত্তর দাও।", "Answer the questions."]),
    vocab(U, 8, "il giornale", "i giornali", "/il dʒorˈnale/", "ইল জর্নালে", 'noun', "খবরের কাগজ", "newspaper", "media", ["Il giornale costa due euro.", "খবরের কাগজের দাম দুই ইউরো।", "The newspaper costs two euros."]),
    vocab(U, 9, "il messaggio", "i messaggi", "/il mesˈsaddʒo/", "ইল মেস্‌সাজ্জো", 'noun', "বার্তা", "message", "communication", ["Ho un messaggio da Karim.", "করিমের কাছ থেকে একটা মেসেজ আছে।", "I have a message from Karim."]),
    vocab(U, 10, "il tè", "i tè", "/il ˈtɛ/", "ইল তে", 'noun', "চা", "tea", "food", ["Il tè con il latte è buono.", "দুধ চা ভালো।", "Tea with milk is good."]),
    vocab(U, 11, "il latte", "—", "/il ˈlatte/", "ইল লাত্তে", 'noun', "দুধ", "milk", "food", ["Il latte è in frigo.", "দুধ ফ্রিজে।", "The milk is in the fridge."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il presente dei verbi in -ere", form: "scrivere: scrivo, scrivi, scrive, scriviamo, scrivete, scrivono", bn: "-ere বাদ দিয়ে মূলের সাথে: -o, -i, -e, -iamo, -ete, -ono। -are থেকে পার্থক্য: lui/lei-তে -e (scrive), voi-তে -ete, loro-তে -ono। leggere-তে উচ্চারণ বদলায়: leggo (গো), leggi (জি)।", en: "Remove -ere and add -o, -i, -e, -iamo, -ete, -ono. Different from -are: lui -e, voi -ete, loro -ono. Watch the sound in leggo (hard g) and leggi (soft g).", whenToUse: "Reading, writing, taking, seeing.",
      examples: [{ it: "Mio figlio legge e scrive bene l'italiano.", bn: "আমার ছেলে ভালো ইতালিয়ান পড়ে ও লেখে।", en: "My son reads and writes Italian well.", kind: 'positive' }, { it: "Non prendiamo la macchina, prendiamo il treno.", bn: "আমরা গাড়ি নিই না, ট্রেন ধরি।", en: "We do not take the car, we take the train.", kind: 'negative' }, { it: "Leggete il giornale italiano?", bn: "তোমরা কি ইতালিয়ান খবরের কাগজ পড়ো?", en: "Do you read the Italian newspaper?", kind: 'question' }],
      commonMistakes: ["lui scriva (হবে scrive)", "loro scrivano (হবে scrivono)"] }),
    grammar(U, 2, { name: "Bere e prendere al bar", form: "bere: bevo, bevi, beve, beviamo, bevete, bevono; al bar: Prendo un caffè / un tè", bn: "bere (পান করা) অনিয়মিত মূল ব্যবহার করে: bev-। কফি শপে অর্ডার করতে prendere (নেওয়া) সবচেয়ে স্বাভাবিক: Prendo un tè, per favore। Cosa prendi? = কী নেবে?", en: "bere uses the stem bev-. At the bar, prendere is the natural verb for ordering: Prendo un tè. Cosa prendi? = What will you have?", whenToUse: "Cafés, meals, invitations.",
      examples: [{ it: "Bevo il tè con il latte.", bn: "আমি দুধ দিয়ে চা খাই।", en: "I drink tea with milk.", kind: 'positive' }, { it: "Karim non beve alcol.", bn: "করিম মদ পান করে না।", en: "Karim does not drink alcohol.", kind: 'negative' }, { it: "Cosa prendi, un caffè o un tè?", bn: "কী নেবে, কফি না চা?", en: "What will you have, a coffee or a tea?", kind: 'question' }],
      commonMistakes: ["io bero (হবে io bevo)", "Voglio un caffè (রূঢ় শোনায়", " বলুন Prendo / Vorrei)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ক্যাফেতে", lines: [{ speaker: "Luca", it: "Cosa prendi, Rahim?", bn: "কী নেবে, রহিম?", en: "What will you have, Rahim?" }, { speaker: "Rahim", it: "Prendo un tè. Non bevo caffè.", bn: "আমি চা নেব। কফি খাই না।", en: "I will have a tea. I do not drink coffee." }, { speaker: "Luca", it: "Io prendo un cappuccino. Leggi il giornale?", bn: "আমি ক্যাপুচিনো নেব। খবরের কাগজ পড়ো?", en: "I will have a cappuccino. Do you read the newspaper?" }, { speaker: "Rahim", it: "Sì, ma leggo piano. Le parole sono difficili!", bn: "হ্যাঁ, তবে ধীরে পড়ি। শব্দগুলো কঠিন!", en: "Yes, but I read slowly. The words are difficult!" }] },
    { id: 'd2', title: "মেসেজ", lines: [{ speaker: "Nadia", it: "Karim, scrivi a Sara?", bn: "করিম, তুমি কি সারাকে লিখছ?", en: "Karim, are you writing to Sara?" }, { speaker: "Karim", it: "Sì, ma non risponde.", bn: "হ্যাঁ, কিন্তু উত্তর দিচ্ছে না।", en: "Yes, but she is not answering." }, { speaker: "Nadia", it: "Forse lavora. Rispondono sempre tardi.", bn: "হয়তো কাজ করছে। ওরা সবসময় দেরিতে উত্তর দেয়।", en: "Maybe she is working. They always answer late." }, { speaker: "Karim", it: "Va bene, aspetto.", bn: "ঠিক আছে, অপেক্ষা করি।", en: "OK, I will wait." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "-ere", "Complete: Lui ___ il giornale. (leggere)", ["legge", "leggia", "leggi", "leggono"], 0, "সঠিক উত্তর: lui: -e।", "lui -e."),
    mcq(U, 2, 'grammar', "-ere", "Complete: Loro ___ una lettera. (scrivere)", ["scrivono", "scrivano", "scrivete", "scriveno"], 0, "সঠিক উত্তর: loro: -ono।", "loro -ono."),
    mcq(U, 3, 'grammar', "-ere", "Complete: Voi ___ il treno? (prendere)", ["prendete", "prendate", "prendiamo", "prendono"], 0, "সঠিক উত্তর: voi: -ete।", "voi -ete."),
    mcq(U, 4, 'grammar', "bere", "Complete: Io non ___ alcol.", ["bevo", "bero", "bevi", "beve"], 0, "সঠিক উত্তর: bere → bev-, io bevo।", "bevo."),
    mcq(U, 5, 'vocabulary', "bar", "At the bar, the natural way to order:", ["Prendo un tè, per favore.", "Voglio tè.", "Bevo tè adesso!", "Dammi un tè."], 0, "Prendo ... per favore বিনয়ী ও স্বাভাবিক।", "Prendo ..., per favore."),
    mcq(U, 6, 'vocabulary', "communication", "\"rispondere\" means:", ["to answer", "to ask", "to repeat", "to write"], 0, "rispondere = উত্তর দেওয়া।", "To answer."),
    mcq(U, 7, 'reading', "message", "Read: \"Ciao, sono in treno. Leggo il tuo messaggio dopo. K.\" Where is K?", ["on the train", "at work", "at home", "at the bar"], 0, "in treno = ট্রেনে।", "On the train."),
    mcq(U, 8, 'reading', "message", "Same message: when will K read the message?", ["later", "now", "tomorrow", "never"], 0, "dopo = পরে।", "Later."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন ইতালিয়ান বন্ধুকে লিখুন আপনি কী পড়েন, কী লেখেন ও কী পান করেন (-ere ক্রিয়া)।", taskEn: "Write to an Italian friend about what you read, write and drink (-ere verbs).", minWords: 20, maxWords: 50, usefulPhrases: ["Leggo ...", "Scrivo ...", "Bevo ...", "Prendo ..."], model: "Ciao Luca!\nLa mattina bevo il tè con il latte e leggo le notizie sul telefono. Al lavoro scrivo molte email. Prendo l'autobus alle otto. E tu, cosa leggi?\nCiao, Karim", checklist: ["কমপক্ষে চারটি -ere ক্রিয়া", "সঠিক শেষাংশ", "একটি প্রশ্ন"] },
  speaking: { id: `${U}-s`, promptIt: "Al bar: ordinate una bevanda per voi e un amico.", promptBn: "ক্যাফেতে: নিজের ও এক বন্ধুর জন্য পানীয় অর্ডার করুন।", sample: "Buongiorno! Io prendo un tè e il mio amico prende un caffè. Grazie!", checklist: ["Prendo ...", "বন্ধুর জন্য prende", "বিনয়ী শব্দ"] },
};
