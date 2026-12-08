import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l33';
export const l33: Lesson = {
  id: U, unit: 33,
  objectives: ["রেস্তোরাঁয় খাবার ও পানীয় অর্ডার করতে পারব।", "vorrei ও per me দিয়ে বিনয়ের সাথে চাইতে পারব।", "বিল চাইতে এবং খাদ্য-সংক্রান্ত প্রশ্ন করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "il menù", "i menù", "/il meˈnu/", "ইল মেনু", 'noun', "মেনু", "menu", "restaurant", ["Possiamo vedere il menù?", "মেনুটা দেখতে পারি?", "Can we see the menu?"]),
    vocab(U, 2, "il conto", "i conti", "/il ˈkonto/", "ইল কন্তো", 'noun', "বিল", "bill", "restaurant", ["Il conto, per favore.", "বিলটা দিন, দয়া করে।", "The bill, please."]),
    vocab(U, 3, "il primo", "i primi", "/il ˈprimo/", "ইল প্রিমো", 'noun', "প্রথম পদ (পাস্তা, ভাত)", "first course", "restaurant", ["Come primo prendo gli spaghetti.", "প্রথম পদে স্পাগেত্তি নেব।", "As a first course I will have spaghetti."]),
    vocab(U, 4, "il secondo", "i secondi", "/il seˈkondo/", "ইল সেকন্দো", 'noun', "দ্বিতীয় পদ (মাছ, মাংস)", "main course", "restaurant", ["Per secondo c'è il pesce.", "দ্বিতীয় পদে মাছ আছে।", "For the main course there is fish."]),
    vocab(U, 5, "il contorno", "i contorni", "/il konˈtorno/", "ইল কন্তোর্নো", 'noun', "পাশের পদ (সবজি)", "side dish", "restaurant", ["Come contorno vorrei le verdure.", "পাশের পদে সবজি চাই।", "As a side dish I would like vegetables."]),
    vocab(U, 6, "il pesce", "i pesci", "/il ˈpeʃʃe/", "ইল পেশ্‌শে", 'noun', "মাছ", "fish", "food", ["Il pesce è fresco oggi?", "আজ মাছ টাটকা?", "Is the fish fresh today?"]),
    vocab(U, 7, "la carne", "le carni", "/la ˈkarne/", "লা কার্নে", 'noun', "মাংস", "meat", "food", ["Non mangio carne di maiale.", "আমি শূকরের মাংস খাই না।", "I do not eat pork."]),
    vocab(U, 8, "il pollo", "i polli", "/il ˈpollo/", "ইল পোল্লো", 'noun', "মুরগি", "chicken", "food", ["Vorrei il pollo arrosto.", "রোস্ট মুরগি চাই।", "I would like roast chicken."]),
    vocab(U, 9, "le verdure", "—", "/le verˈdure/", "লে ভের্দুরে", 'noun', "সবজি", "vegetables", "food", ["Le verdure sono cotte?", "সবজি কি রান্না করা?", "Are the vegetables cooked?"]),
    vocab(U, 10, "vegetariano", "vegetariana, vegetariani, vegetariane", "/vedʒetaˈrjano/", "ভেজেতারিয়ানো", 'adjective', "নিরামিষ", "vegetarian", "food", ["C'è un piatto vegetariano?", "কোনো নিরামিষ পদ আছে?", "Is there a vegetarian dish?"]),
    vocab(U, 11, "il cameriere", "i camerieri", "/il kameˈrjɛre/", "ইল কামেরিয়েরে", 'noun', "ওয়েটার", "waiter", "restaurant", ["Scusi, cameriere!", "মাফ করবেন, ওয়েটার!", "Excuse me, waiter!"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Vorrei", form: "vorrei + বিশেষ্য (Vorrei un'acqua); vorrei + অসমাপিকা (Vorrei ordinare); অর্ডারে: prendo / per me ... (আমার জন্য)", bn: "vorrei হলো volere-এর বিনয়ী রূপ (চাইতাম)। দোকান, রেস্তোরাঁ, অফিসে voglio-এর বদলে vorrei ব্যবহার করুন। অর্ডারে per me ... (আমার জন্য) খুব প্রচলিত।", en: "vorrei is the polite form of volere (I would like). Use it instead of voglio in shops, restaurants and offices. Per me ... is common when ordering.", whenToUse: "Ordering politely.",
      examples: [{ it: "Per me il riso con le verdure, e vorrei anche un'acqua naturale.", bn: "আমার জন্য সবজি দিয়ে ভাত, আর একটা সাধারণ পানিও চাই।", en: "For me rice with vegetables, and I would also like a still water.", kind: 'positive' }, { it: "Non vorrei il dolce, grazie.", bn: "ডেজার্ট চাই না, ধন্যবাদ।", en: "I would not like dessert, thanks.", kind: 'negative' }, { it: "Vorrei sapere se c'è carne di maiale.", bn: "জানতে চাই এতে শূকরের মাংস আছে কি না।", en: "I would like to know if there is pork.", kind: 'question' }],
      commonMistakes: ["Voglio la pizza! (রূঢ় শোনায়)", "Vorrei di ordinare (হবে Vorrei ordinare)"] }),
    grammar(U, 2, { name: "Al ristorante: domande utili", form: "C'è ...? / Che cosa c'è dentro? / È piccante? / Avete piatti senza ...? / Il conto, per favore. / Posso pagare con la carta?", bn: "খাবারে কী আছে জানতে Che cosa c'è dentro? ধর্মীয় বা স্বাস্থ্য কারণে: Avete piatti senza maiale / senza alcol? ইতালিতে বিল চাইতে হয়, ওয়েটার নিজে আনে না।", en: "Ask what is in a dish with Che cosa c'è dentro? For religious or health reasons: Avete piatti senza maiale? In Italy you ask for the bill; it is not brought automatically.", whenToUse: "Eating out safely.",
      examples: [{ it: "Avete piatti senza carne di maiale?", bn: "শূকরের মাংস ছাড়া কোনো পদ আছে?", en: "Do you have dishes without pork?", kind: 'positive' }, { it: "Il sugo non è piccante.", bn: "সসটা ঝাল নয়।", en: "The sauce is not spicy.", kind: 'negative' }, { it: "Che cosa c'è nella lasagna?", bn: "লাজানিয়ায় কী আছে?", en: "What is in the lasagne?", kind: 'question' }],
      commonMistakes: ["Il bill (ইতালিয়ানে il conto)", "senza di maiale (হবে senza maiale)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "রেস্তোরাঁয় অর্ডার", lines: [{ speaker: "Cameriere", it: "Buonasera. Siete pronti per ordinare?", bn: "শুভ সন্ধ্যা। অর্ডার করতে প্রস্তুত?", en: "Good evening. Are you ready to order?" }, { speaker: "Karim", it: "Sì. Che cosa c'è nel ragù?", bn: "হ্যাঁ। রাগুতে কী আছে?", en: "Yes. What is in the ragù?" }, { speaker: "Cameriere", it: "Carne di manzo e di maiale.", bn: "গরু আর শূকরের মাংস।", en: "Beef and pork." }, { speaker: "Karim", it: "Allora per me gli spaghetti al pomodoro e come secondo il pollo. Da bere, un'acqua frizzante.", bn: "তাহলে আমার জন্য টমেটো স্পাগেত্তি আর দ্বিতীয় পদে মুরগি। পানীয়: একটা সোডা ওয়াটার।", en: "Then for me spaghetti with tomato and chicken as a main. To drink, a sparkling water." }] },
    { id: 'd2', title: "বিল", lines: [{ speaker: "Nadia", it: "Scusi, il conto per favore.", bn: "মাফ করবেন, বিলটা দিন।", en: "Excuse me, the bill please." }, { speaker: "Cameriere", it: "Subito. Sono trentadue euro.", bn: "এখনই। বত্রিশ ইউরো।", en: "Right away. That is thirty-two euros." }, { speaker: "Nadia", it: "Il coperto è incluso?", bn: "কভার চার্জ কি ধরা আছে?", en: "Is the cover charge included?" }, { speaker: "Cameriere", it: "Sì, è tutto incluso. Pagate con la carta?", bn: "হ্যাঁ, সব ধরা আছে। কার্ডে দেবেন?", en: "Yes, everything is included. Are you paying by card?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "vorrei", "Most polite:", ["Vorrei un'acqua, per favore.", "Voglio acqua.", "Dammi acqua.", "Acqua!"], 0, "সঠিক উত্তর: vorrei + per favore।", "vorrei."),
    mcq(U, 2, 'grammar', "vorrei", "Complete: Vorrei ___ il pollo.", ["ordinare", "di ordinare", "a ordinare", "ordino"], 0, "vorrei + অসমাপিকা, মাঝে কিছু নেই।", "vorrei + infinitive."),
    mcq(U, 3, 'vocabulary', "restaurant", "\"il conto\" is:", ["the bill", "the menu", "the tip", "the table"], 0, "conto = বিল।", "Bill."),
    mcq(U, 4, 'vocabulary', "restaurant", "In an Italian menu, \"secondi\" are:", ["main courses (meat, fish)", "pasta dishes", "desserts", "drinks"], 0, "secondo = মাছ/মাংসের পদ।", "Main courses."),
    mcq(U, 5, 'vocabulary', "food", "\"senza maiale\" means:", ["without pork", "with pork", "only pork", "pork sauce"], 0, "senza = ছাড়া।", "Without pork."),
    mcq(U, 6, 'vocabulary', "food", "\"piccante\" means:", ["spicy", "sweet", "cold", "salty"], 0, "piccante = ঝাল।", "Spicy."),
    mcq(U, 7, 'reading', "menu", "Read: \"Coperto 2 €. Servizio non incluso.\" What is not included?", ["service", "cover charge", "water", "bread"], 0, "সঠিক উত্তর: Servizio non incluso।", "Service."),
    mcq(U, 8, 'reading', "menu", "Read: \"Piatti vegetariani: risotto ai funghi, melanzane alla parmigiana.\" Which is vegetarian?", ["risotto with mushrooms", "chicken", "fish", "ragù"], 0, "risotto ai funghi নিরামিষ।", "Mushroom risotto."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন বন্ধুকে লিখুন গতকালের নয়, আজকের রাতের খাবারের পরিকল্পনা: কোন রেস্তোরাঁ, কী অর্ডার করবেন, কোন খাবার খান না।", taskEn: "Write to a friend about tonight's dinner plan: which restaurant, what you will order, what you do not eat.", minWords: 25, maxWords: 60, usefulPhrases: ["Stasera andiamo ...", "Per me ...", "Vorrei ...", "Non mangio ..."], model: "Ciao Sara!\nStasera andiamo alla trattoria vicino alla stazione. Per me un primo: gli spaghetti al pomodoro. Poi vorrei il pesce con le verdure. Non mangio carne di maiale e non bevo alcol, quindi prendo un'acqua frizzante.\nKarim", checklist: ["vorrei / per me", "খাবারের নাম", "না-বাচক বাক্য"] },
  speaking: { id: `${U}-s`, promptIt: "Al ristorante: ordinate un primo, un secondo e una bevanda. Chiedete che cosa c'è in un piatto.", promptBn: "রেস্তোরাঁয়: একটি প্রথম পদ, দ্বিতীয় পদ ও পানীয় অর্ডার করুন। একটি পদে কী আছে জিজ্ঞেস করুন।", sample: "Buonasera. Che cosa c'è nella lasagna? Allora per me il risotto e come secondo il pollo. Da bere vorrei un'acqua naturale. Grazie.", checklist: ["vorrei / per me", "Che cosa c'è ...?", "বিনয়ী"] },
};
