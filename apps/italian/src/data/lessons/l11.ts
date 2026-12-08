import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l11';
export const l11: Lesson = {
  id: U, unit: 11,
  objectives: ["পরিবারের সদস্যদের পরিচয় দিতে পারব।", "বিশেষ্যের বহুবচন গঠন করতে পারব।", "বহুবচন আর্টিকেল (i, gli, le) ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "la famiglia", "le famiglie", "/la faˈmiʎʎa/", "লা ফামিল্যা", 'noun', "পরিবার", "family", "family", ["La mia famiglia è in Bangladesh.", "আমার পরিবার বাংলাদেশে।", "My family is in Bangladesh."]),
    vocab(U, 2, "il padre", "i padri", "/il ˈpadre/", "ইল পাদ্রে", 'noun', "বাবা", "father", "family", ["Mio padre fa il contadino.", "আমার বাবা কৃষক।", "My father is a farmer."]),
    vocab(U, 3, "la madre", "le madri", "/la ˈmadre/", "লা মাদ্রে", 'noun', "মা", "mother", "family", ["Mia madre abita a Sylhet.", "আমার মা সিলেটে থাকেন।", "My mother lives in Sylhet."]),
    vocab(U, 4, "il fratello", "i fratelli", "/il fraˈtɛllo/", "ইল ফ্রাতেল্লো", 'noun', "ভাই", "brother", "family", ["Ho due fratelli più piccoli.", "আমার দুই ছোট ভাই।", "I have two younger brothers."]),
    vocab(U, 5, "la sorella", "le sorelle", "/la soˈrɛlla/", "লা সোরেল্লা", 'noun', "বোন", "sister", "family", ["Mia sorella studia medicina.", "আমার বোন মেডিসিন পড়ে।", "My sister studies medicine."]),
    vocab(U, 6, "il figlio", "i figli", "/il ˈfiʎʎo/", "ইল ফিল্যো", 'noun', "ছেলে সন্তান", "son", "family", ["Il figlio di Karim ha cinque anni.", "করিমের ছেলের বয়স পাঁচ।", "Karim's son is five."]),
    vocab(U, 7, "la figlia", "le figlie", "/la ˈfiʎʎa/", "লা ফিল্যা", 'noun', "মেয়ে সন্তান", "daughter", "family", ["La figlia va a scuola.", "মেয়েটি স্কুলে যায়।", "The daughter goes to school."]),
    vocab(U, 8, "il marito", "i mariti", "/il maˈrito/", "ইল মারিতো", 'noun', "স্বামী", "husband", "family", ["Il marito di Nadia lavora a Roma.", "নাদিয়ার স্বামী রোমে কাজ করেন।", "Nadia's husband works in Rome."]),
    vocab(U, 9, "la moglie", "le mogli", "/la ˈmoʎʎe/", "লা মোল্যে", 'noun', "স্ত্রী", "wife", "family", ["Mia moglie arriva in Italia a giugno.", "আমার স্ত্রী জুনে ইতালিতে আসবে।", "My wife arrives in Italy in June."]),
    vocab(U, 10, "i genitori", "—", "/i dʒeniˈtori/", "ই জেনিতোরি", 'noun', "বাবা-মা", "parents", "family", ["I miei genitori sono a Dhaka.", "আমার বাবা-মা ঢাকায়।", "My parents are in Dhaka."]),
    vocab(U, 11, "il nonno", "i nonni", "/il ˈnɔnno/", "ইল নন্নো", 'noun', "দাদা / নানা", "grandfather", "family", ["Il nonno ha ottant'anni.", "দাদার বয়স আশি।", "Grandfather is eighty."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il plurale dei nomi", form: "-o → -i (il libro → i libri); -a → -e (la casa → le case); -e → -i (il padre → i padri, la madre → le madri)", bn: "বহুবচনে শেষ স্বরবর্ণ বদলায়। -o পুংলিঙ্গ হলে -i, -a স্ত্রীলিঙ্গ হলে -e, -e (দুই লিঙ্গই) হলে -i। ব্যতিক্রম: শেষে অ্যাকসেন্ট থাকলে বদলায় না (la città → le città); la moglie → le mogli।", en: "In the plural the last vowel changes: -o → -i, -a → -e, -e → -i. Nouns ending in an accented vowel do not change (le città).", whenToUse: "Talking about more than one person or thing.",
      examples: [{ it: "Ho tre sorelle e due fratelli.", bn: "আমার তিন বোন ও দুই ভাই।", en: "I have three sisters and two brothers.", kind: 'positive' }, { it: "Le madri non sono qui, sono a casa.", bn: "মায়েরা এখানে নেই, বাড়িতে।", en: "The mothers are not here, they are at home.", kind: 'negative' }, { it: "Quanti figli hai?", bn: "তোমার কতজন সন্তান?", en: "How many children do you have?", kind: 'question' }],
      commonMistakes: ["le case-কে le casi বলা", "le città-কে le cittè বলা"] }),
    grammar(U, 2, { name: "Gli articoli determinativi plurali", form: "il → i (i libri); lo / l' (পুং) → gli (gli zaini, gli amici); la / l' (স্ত্রী) → le (le case, le amiche)", bn: "বহুবচনে il হয় i, lo ও পুংলিঙ্গ l' হয় gli, la ও স্ত্রীলিঙ্গ l' হয় le। পরিবার বোঝাতে mio padre (আর্টিকেল ছাড়া) কিন্তু i miei genitori (বহুবচনে আর্টিকেলসহ)।", en: "Plural articles: il → i; lo and masculine l' → gli; la and feminine l' → le. Singular family words with mio/mia drop the article: mio padre, but i miei genitori.", whenToUse: "Lists, family, groups.",
      examples: [{ it: "Gli amici di Rahim sono italiani.", bn: "রহিমের বন্ধুরা ইতালীয়।", en: "Rahim's friends are Italian.", kind: 'positive' }, { it: "I nonni non abitano con noi.", bn: "দাদা-দাদি আমাদের সাথে থাকেন না।", en: "Grandparents do not live with us.", kind: 'negative' }, { it: "Dove sono le chiavi?", bn: "চাবিগুলো কোথায়?", en: "Where are the keys?", kind: 'question' }],
      commonMistakes: ["i amici (হবে gli amici)", "il mio padre (হবে mio padre)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ছবি দেখে", lines: [{ speaker: "Sara", it: "Chi sono queste persone nella foto?", bn: "ছবিতে এই মানুষগুলো কে?", en: "Who are these people in the photo?" }, { speaker: "Karim", it: "Sono i miei genitori e le mie sorelle.", bn: "এরা আমার বাবা-মা আর বোনেরা।", en: "They are my parents and my sisters." }, { speaker: "Sara", it: "E il ragazzo piccolo?", bn: "আর ছোট ছেলেটি?", en: "And the little boy?" }, { speaker: "Karim", it: "È mio figlio, Rafi. Ha quattro anni.", bn: "ও আমার ছেলে, রাফি। বয়স চার।", en: "He is my son, Rafi. He is four." }] },
    { id: 'd2', title: "পরিবারের কথা", lines: [{ speaker: "Luca", it: "Nadia, hai fratelli?", bn: "নাদিয়া, তোমার ভাই-বোন আছে?", en: "Nadia, do you have brothers or sisters?" }, { speaker: "Nadia", it: "Sì, un fratello e due sorelle. Tutti in Bangladesh.", bn: "হ্যাঁ, এক ভাই আর দুই বোন। সবাই বাংলাদেশে।", en: "Yes, one brother and two sisters. All in Bangladesh." }, { speaker: "Luca", it: "E tuo marito?", bn: "আর তোমার স্বামী?", en: "And your husband?" }, { speaker: "Nadia", it: "Mio marito è qui con me, a Milano.", bn: "আমার স্বামী আমার সাথে, মিলানে।", en: "My husband is here with me, in Milan." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "plural", "il libro → ___", ["i libri", "i libre", "gli libri", "le libri"], 0, "সঠিক উত্তর: -o → -i, il → i।", "i libri."),
    mcq(U, 2, 'grammar', "plural", "la sorella → ___", ["le sorelle", "le sorelli", "i sorelle", "la sorelle"], 0, "সঠিক উত্তর: -a → -e, la → le।", "le sorelle."),
    mcq(U, 3, 'grammar', "plural", "l'amico → ___", ["gli amici", "i amici", "le amiche", "gli amico"], 0, "পুং l' → gli।", "gli amici."),
    mcq(U, 4, 'grammar', "plural", "la città → ___", ["le città", "le cittè", "le citti", "i città"], 0, "অ্যাকসেন্টে শেষ: বদলায় না।", "Unchanged."),
    mcq(U, 5, 'grammar', "possessive", "Correct:", ["mio padre", "il mio padre", "mia padre", "padre mio il"], 0, "একবচন পরিবার: আর্টিকেল ছাড়া।", "No article with singular family."),
    mcq(U, 6, 'vocabulary', "family", "\"la moglie\" is:", ["the wife", "the mother", "the daughter", "the sister"], 0, "moglie = স্ত্রী।", "The wife."),
    mcq(U, 7, 'reading', "text", "Read: \"Rahim ha una moglie e due figli. I suoi genitori abitano a Comilla.\" Where do Rahim's parents live?", ["in Comilla", "in Italy", "with Rahim", "in Dhaka"], 0, "সঠিক উত্তর: abitano a Comilla।", "In Comilla."),
    mcq(U, 8, 'reading', "text", "Same text: how many children does Rahim have?", ["2", "1", "3", "4"], 0, "সঠিক উত্তর: due figli।", "Two."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন ইতালিয়ান বন্ধুকে আপনার পরিবার সম্পর্কে লিখুন: কারা আছে, কোথায় থাকে, বয়স।", taskEn: "Write to an Italian friend about your family: who they are, where they live, their ages.", minWords: 25, maxWords: 55, usefulPhrases: ["La mia famiglia ...", "Ho ... fratelli / sorelle.", "Mio padre ...", "I miei genitori abitano a ..."], model: "Ciao Marta!\nLa mia famiglia è grande. Ho due fratelli e una sorella. I miei genitori abitano a Barisal. Mio padre ha sessant'anni e mia madre cinquantacinque. Mia sorella studia all'università.\nUn abbraccio, Sumi", checklist: ["বহুবচন সঠিক", "mio/mia আর্টিকেল ছাড়া", "কমপক্ষে চারজন সদস্য"] },
  speaking: { id: `${U}-s`, promptIt: "Mostrate una foto (vera o immaginaria) e presentate la vostra famiglia.", promptBn: "একটি ছবি (সত্যি বা কাল্পনিক) দেখিয়ে আপনার পরিবারের পরিচয় দিন।", sample: "Questa è la mia famiglia. Questi sono i miei genitori. Ho un fratello e due sorelle. Mia moglie si chiama Rina.", checklist: ["বহুবচন আর্টিকেল", "সম্পর্কের শব্দ সঠিক", "বয়স বা জায়গা উল্লেখ"] },
};
