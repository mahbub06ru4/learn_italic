import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l05';
export const l05: Lesson = {
  id: U, unit: 5,
  objectives: ["০ থেকে ২০ পর্যন্ত সংখ্যা বলতে পারব।", "ফোন নম্বর বলতে ও বুঝতে পারব।", "বয়স ও সংখ্যা জিজ্ঞেস করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "zero", "—", "/ˈdzɛro/", "দ্‌জ়েরো", 'other', "শূন্য", "zero", "numbers", ["Il mio numero comincia con zero.", "আমার নম্বর শূন্য দিয়ে শুরু।", "My number starts with zero."]),
    vocab(U, 2, "uno", "—", "/ˈuno/", "উনো", 'other', "এক", "one", "numbers", ["Ho uno zaino.", "আমার একটা ব্যাগ আছে।", "I have one backpack."]),
    vocab(U, 3, "due", "—", "/ˈdue/", "দুয়ে", 'other', "দুই", "two", "numbers", ["Ho due fratelli.", "আমার দুই ভাই।", "I have two brothers."]),
    vocab(U, 4, "tre", "—", "/tre/", "ত্রে", 'other', "তিন", "three", "numbers", ["Sono le tre.", "তিনটা বাজে।", "It is three o'clock."]),
    vocab(U, 5, "dieci", "—", "/ˈdjɛtʃi/", "দিয়েচি", 'other', "দশ", "ten", "numbers", ["La lezione comincia alle dieci.", "ক্লাস দশটায় শুরু।", "The lesson starts at ten."]),
    vocab(U, 6, "dodici", "—", "/ˈdoditʃi/", "দোদিচি", 'other', "বারো", "twelve", "numbers", ["In classe siamo dodici.", "ক্লাসে আমরা বারো জন।", "There are twelve of us in class."]),
    vocab(U, 7, "quindici", "—", "/ˈkwinditʃi/", "কুইন্দিচি", 'other', "পনেরো", "fifteen", "numbers", ["Aspetto quindici minuti.", "আমি পনেরো মিনিট অপেক্ষা করি।", "I wait fifteen minutes."]),
    vocab(U, 8, "venti", "—", "/ˈventi/", "ভেন্তি", 'other', "বিশ", "twenty", "numbers", ["Il biglietto costa venti euro.", "টিকিটের দাম বিশ ইউরো।", "The ticket costs twenty euros."]),
    vocab(U, 9, "il numero", "i numeri", "/il ˈnumero/", "ইল নুমেরো", 'noun', "নম্বর, সংখ্যা", "number", "numbers", ["Qual è il tuo numero di telefono?", "তোমার ফোন নম্বর কত?", "What is your phone number?"]),
    vocab(U, 10, "il telefono", "i telefoni", "/il teˈlɛfono/", "ইল তেলেফোনো", 'noun', "ফোন", "telephone", "communication", ["Il telefono è sul tavolo.", "ফোনটা টেবিলের ওপর।", "The phone is on the table."]),
    vocab(U, 11, "il cellulare", "i cellulari", "/il tʃelluˈlare/", "ইল চেল্লুলারে", 'noun', "মোবাইল ফোন", "mobile phone", "communication", ["Questo è il mio cellulare.", "এটা আমার মোবাইল।", "This is my mobile."]),
  ],
  grammar: [
    grammar(U, 1, { name: "I numeri da 0 a 20", form: "0 zero, 1 uno, 2 due, 3 tre, 4 quattro, 5 cinque, 6 sei, 7 sette, 8 otto, 9 nove, 10 dieci, 11 undici, 12 dodici, 13 tredici, 14 quattordici, 15 quindici, 16 sedici, 17 diciassette, 18 diciotto, 19 diciannove, 20 venti", bn: "১১-১৬ শেষ হয় -dici দিয়ে (undici, sedici), ১৭-১৯ শুরু হয় dicia- দিয়ে (diciassette)। দ্বিত্ব ব্যঞ্জন খেয়াল করুন: otto, sette, diciotto।", en: "11 to 16 end in -dici, 17 to 19 start with dicia-. Note the double consonants: otto, sette, diciotto.", whenToUse: "Phone numbers, prices, ages, times.",
      examples: [{ it: "Il mio numero è tre, quattro, sette, due.", bn: "আমার নম্বর তিন, চার, সাত, দুই।", en: "My number is three, four, seven, two.", kind: 'positive' }, { it: "Non sono diciotto, sono diciannove.", bn: "আঠারো নয়, উনিশ।", en: "Not eighteen, nineteen.", kind: 'negative' }, { it: "Quanti studenti ci sono? Sedici?", bn: "কতজন ছাত্র আছে? ষোলো?", en: "How many students are there? Sixteen?", kind: 'question' }],
      commonMistakes: ["sei (৬) আর sei (তুমি হও) গুলিয়ে ফেলা", "otto-কে ওতো (দ্বিত্ব ছাড়া) বলা"] }),
    grammar(U, 2, { name: "Chiedere un numero", form: "Qual è il tuo / il Suo numero di telefono? / Che numero è? / Può ripetere, per favore?", bn: "নম্বর জিজ্ঞেস করতে Qual è ...? (কোনটা)। ইতালিতে ফোন নম্বর সাধারণত এক বা দুই অঙ্ক করে বলা হয়। বুঝতে না পারলে বলুন: Può ripetere, per favore?", en: "To ask for a number use Qual è ...? Phone numbers are often said digit by digit or in pairs. If you do not understand: Può ripetere, per favore?", whenToUse: "Phone numbers, forms, offices.",
      examples: [{ it: "Qual è il Suo numero di cellulare?", bn: "আপনার মোবাইল নম্বর কত?", en: "What is your mobile number?", kind: 'positive' }, { it: "Scusi, non ho capito il numero.", bn: "মাফ করবেন, নম্বরটা বুঝিনি।", en: "Sorry, I did not understand the number.", kind: 'negative' }, { it: "Può ripetere il numero, per favore?", bn: "নম্বরটা আবার বলবেন, দয়া করে?", en: "Can you repeat the number, please?", kind: 'question' }],
      commonMistakes: ["Che è il tuo numero? (হবে Qual è)", "Qual'è (অ্যাপোস্ট্রফি ছাড়া লিখতে হয়: Qual è)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "নম্বর বিনিময়", lines: [{ speaker: "Sara", it: "Nadia, qual è il tuo numero?", bn: "নাদিয়া, তোমার নম্বর কত?", en: "Nadia, what is your number?" }, { speaker: "Nadia", it: "È tre, due, otto, quattro, cinque, sei, sette, uno, nove, zero.", bn: "তিন, দুই, আট, চার, পাঁচ, ছয়, সাত, এক, নয়, শূন্য।", en: "It is three, two, eight, four, five, six, seven, one, nine, zero." }, { speaker: "Sara", it: "Grazie! Ti scrivo stasera.", bn: "ধন্যবাদ! আজ সন্ধ্যায় লিখব।", en: "Thanks! I will write to you tonight." }, { speaker: "Nadia", it: "Va bene, ciao!", bn: "ঠিক আছে, বিদায়!", en: "OK, bye!" }] },
    { id: 'd2', title: "অফিসে", lines: [{ speaker: "Impiegato", it: "Il Suo numero di telefono, per favore?", bn: "আপনার ফোন নম্বর, দয়া করে?", en: "Your phone number, please?" }, { speaker: "Karim", it: "Tre, tre, tre, uno, due, quattro, sei, otto, otto, nove.", bn: "তিন, তিন, তিন, এক, দুই, চার, ছয়, আট, আট, নয়।", en: "Three, three, three, one, two, four, six, eight, eight, nine." }, { speaker: "Impiegato", it: "Scusi, può ripetere?", bn: "মাফ করবেন, আবার বলবেন?", en: "Sorry, can you repeat?" }, { speaker: "Karim", it: "Certo. Tre, tre, tre, uno, due, quattro, sei, otto, otto, nove.", bn: "অবশ্যই। তিন, তিন, তিন, এক, দুই, চার, ছয়, আট, আট, নয়।", en: "Of course. Three, three, three, one, two, four, six, eight, eight, nine." }] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', "numbers", "\"diciassette\" is:", ["17", "7", "70", "16"], 0, "সঠিক উত্তর: diciassette = ১৭।", "17."),
    mcq(U, 2, 'vocabulary', "numbers", "\"quattordici\" is:", ["14", "4", "40", "13"], 0, "সঠিক উত্তর: quattordici = ১৪।", "14."),
    mcq(U, 3, 'vocabulary', "numbers", "Which number is 11?", ["undici", "dodici", "uno", "tredici"], 0, "সঠিক উত্তর: ১১ = undici।", "undici."),
    mcq(U, 4, 'vocabulary', "numbers", "Which number is 8?", ["otto", "sette", "nove", "sei"], 0, "সঠিক উত্তর: ৮ = otto।", "otto."),
    mcq(U, 5, 'grammar', "questions", "Correct question:", ["Qual è il tuo numero?", "Che è il tuo numero?", "Qual'è il tuo numero?", "Quale tuo numero è?"], 0, "Qual è (অ্যাপোস্ট্রফি নেই)।", "Qual è, no apostrophe."),
    mcq(U, 6, 'grammar', "phrases", "You did not understand. You say:", ["Può ripetere, per favore?", "Prego, grazie.", "Piacere, scusi.", "Arrivederci, per favore."], 0, "আবার বলতে অনুরোধ: Può ripetere?", "Ask them to repeat."),
    mcq(U, 7, 'reading', "card", "Read the card: \"Pizzeria Da Gino. Tel. 06 4581 2290.\" What does \"Tel.\" mean?", ["telephone", "table", "ticket", "time"], 0, "সঠিক উত্তর: Tel. = telefono।", "Telephone."),
    mcq(U, 8, 'reading', "notice", "Read: \"Classe 3: dodici studenti.\" How many students are in class 3?", ["12", "3", "2", "20"], 0, "সঠিক উত্তর: dodici = ১২।", "12."),
  ],
  writing: { id: `${U}-w`, taskBn: "নতুন সহকর্মীকে একটি বার্তায় আপনার নাম ও মোবাইল নম্বর লিখুন (সংখ্যাগুলো শব্দে লিখুন)।", taskEn: "Send a new colleague your name and mobile number in a message (write the numbers in words).", minWords: 12, maxWords: 35, usefulPhrases: ["Ciao, sono ...", "Il mio numero è ...", "Scrivimi!"], model: "Ciao Marco, sono Karim. Il mio numero è tre, quattro, otto, due, zero, cinque, sei, sette, uno, nove. Scrivimi!", checklist: ["নাম আছে", "সংখ্যাগুলো শব্দে", "সংখ্যার বানান সঠিক"] },
  speaking: { id: `${U}-s`, promptIt: "Dite il vostro numero di telefono a un impiegato, poi chiedete il suo numero all'ufficio.", promptBn: "একজন কর্মচারীকে আপনার ফোন নম্বর বলুন, তারপর অফিসের নম্বর জিজ্ঞেস করুন।", sample: "Il mio numero è tre, due, nove, uno, quattro, quattro, sette, otto, zero, due. E qual è il numero dell'ufficio, per favore?", checklist: ["অঙ্কগুলো স্পষ্টভাবে বলেছি", "Qual è ...? দিয়ে প্রশ্ন", "per favore"] },
};
