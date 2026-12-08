import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l07';
export const l07: Lesson = {
  id: U, unit: 7,
  objectives: ["ব্যক্তিগত তথ্য দিয়ে একটি সহজ ফর্ম পূরণ করতে পারব।", "avere ক্রিয়া বর্তমান কালে ব্যবহার করতে পারব।", "avere দিয়ে বয়স বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "avere", "ho, hai, ha, abbiamo, avete, hanno", "/aˈvere/", "আভেরে", 'verb', "থাকা (কারো কিছু)", "to have", "personal info", ["Abbiamo due figli.", "আমাদের দুটি সন্তান।", "We have two children."]),
    vocab(U, 2, "l'età", "—", "/leˈta/", "লেতা", 'noun', "বয়স", "age", "personal info", ["Età: 28 anni.", "বয়স: ২৮ বছর।", "Age: 28."]),
    vocab(U, 3, "l'anno", "gli anni", "/ˈlanno/", "লান্নো", 'noun', "বছর", "year", "personal info", ["Ho venticinque anni.", "আমার বয়স পঁচিশ বছর।", "I am twenty-five."]),
    vocab(U, 4, "l'indirizzo", "gli indirizzi", "/lindiˈrittso/", "লিন্দিরিৎসো", 'noun', "ঠিকানা", "address", "personal info", ["Il mio indirizzo è via Roma 12.", "আমার ঠিকানা ভিয়া রোমা ১২।", "My address is Via Roma 12."]),
    vocab(U, 5, "la via", "le vie", "/la ˈvia/", "লা ভিয়া", 'noun', "রাস্তা", "street", "personal info", ["Abito in via Garibaldi.", "আমি গারিবাল্দি রোডে থাকি।", "I live on Via Garibaldi."]),
    vocab(U, 6, "sposato", "sposata, sposati, sposate", "/spoˈzato/", "স্পোজাতো", 'adjective', "বিবাহিত", "married", "personal info", ["Karim è sposato.", "করিম বিবাহিত।", "Karim is married."]),
    vocab(U, 7, "celibe", "—", "/ˈtʃɛlibe/", "চেলিবে", 'adjective', "অবিবাহিত (পুরুষ)", "single (man)", "personal info", ["Sul modulo scrivo: celibe.", "ফর্মে লিখি: অবিবাহিত।", "On the form I write: single."]),
    vocab(U, 8, "il modulo", "i moduli", "/il ˈmɔdulo/", "ইল মোদুলো", 'noun', "ফর্ম", "form", "offices", ["Compili il modulo, per favore.", "দয়া করে ফর্মটা পূরণ করুন।", "Please fill in the form."]),
    vocab(U, 9, "la data di nascita", "le date di nascita", "/la ˈdata di ˈnaʃʃita/", "লা দাতা দি নাশ্‌শিতা", 'noun', "জন্মতারিখ", "date of birth", "personal info", ["Qual è la Sua data di nascita?", "আপনার জন্মতারিখ কী?", "What is your date of birth?"]),
    vocab(U, 10, "la firma", "le firme", "/la ˈfirma/", "লা ফির্মা", 'noun', "স্বাক্ষর", "signature", "offices", ["Qui ci vuole la Sua firma.", "এখানে আপনার স্বাক্ষর লাগবে।", "Your signature is needed here."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il verbo avere", form: "io ho, tu hai, lui/lei/Lei ha, noi abbiamo, voi avete, loro hanno", bn: "avere = কারো কিছু থাকা। h উচ্চারণ হয় না: ho = ও, hai = আই, ha = আ, hanno = আন্নো। ho (আমার আছে) আর o (অথবা) লেখায় আলাদা।", en: "avere means to have. The h is silent: ho, hai, ha, hanno. Write ho (I have) with h; o means or.", whenToUse: "Possessions, family, age.",
      examples: [{ it: "Ho un fratello e una sorella.", bn: "আমার এক ভাই ও এক বোন।", en: "I have a brother and a sister.", kind: 'positive' }, { it: "Non abbiamo la macchina.", bn: "আমাদের গাড়ি নেই।", en: "We do not have a car.", kind: 'negative' }, { it: "Hai il passaporto?", bn: "তোমার কাছে পাসপোর্ট আছে?", en: "Do you have your passport?", kind: 'question' }],
      commonMistakes: ["io ha (হবে io ho)", "ho-কে হো উচ্চারণ করা"] }),
    grammar(U, 2, { name: "L'età con avere", form: "Quanti anni hai? / Quanti anni ha? → Ho 25 anni.", bn: "ইতালিয়ানে বয়স বলতে avere ব্যবহার হয়, essere নয়: Ho 25 anni (আমার ২৫ বছর আছে)। প্রশ্ন: Quanti anni hai?", en: "Italian uses avere for age, not essere: Ho 25 anni. Question: Quanti anni hai?", whenToUse: "Forms, introductions, talking about family.",
      examples: [{ it: "Mia figlia ha sei anni.", bn: "আমার মেয়ের বয়স ছয় বছর।", en: "My daughter is six.", kind: 'positive' }, { it: "Non ho trent'anni, ne ho ventotto.", bn: "আমার বয়স ত্রিশ নয়, আটাশ।", en: "I am not thirty, I am twenty-eight.", kind: 'negative' }, { it: "Quanti anni ha Suo padre?", bn: "আপনার বাবার বয়স কত?", en: "How old is your father?", kind: 'question' }],
      commonMistakes: ["Sono 25 anni (হবে Ho 25 anni)", "anni বাদ দেওয়া"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ফর্ম পূরণ", lines: [{ speaker: "Impiegata", it: "Nome e cognome, per favore.", bn: "নাম ও পদবি, দয়া করে।", en: "First name and surname, please." }, { speaker: "Karim", it: "Karim Hossain.", bn: "করিম হোসেন।", en: "Karim Hossain." }, { speaker: "Impiegata", it: "Quanti anni ha? È sposato?", bn: "আপনার বয়স কত? বিবাহিত?", en: "How old are you? Are you married?" }, { speaker: "Karim", it: "Ho trentadue anni. Sì, sono sposato e ho una figlia.", bn: "আমার বয়স বত্রিশ। হ্যাঁ, বিবাহিত, আমার একটি মেয়ে আছে।", en: "I am thirty-two. Yes, I am married and I have a daughter." }] },
    { id: 'd2', title: "ঠিকানা", lines: [{ speaker: "Impiegata", it: "Qual è il Suo indirizzo?", bn: "আপনার ঠিকানা কী?", en: "What is your address?" }, { speaker: "Karim", it: "Via Mazzini 8, Bologna.", bn: "ভিয়া মাৎসিনি ৮, বোলোনিয়া।", en: "Via Mazzini 8, Bologna." }, { speaker: "Impiegata", it: "Bene. Ha un numero di telefono?", bn: "ভালো। আপনার কি ফোন নম্বর আছে?", en: "Good. Do you have a phone number?" }, { speaker: "Karim", it: "Sì, ecco. E dove metto la firma?", bn: "হ্যাঁ, এই যে। আর স্বাক্ষর কোথায় দেব?", en: "Yes, here it is. And where do I sign?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "avere", "Complete: Io ___ 25 anni.", ["ho", "sono", "hai", "ha"], 0, "বয়স: avere, io ho।", "Age with avere: ho."),
    mcq(U, 2, 'grammar', "avere", "Complete: Noi ___ due figli.", ["abbiamo", "avete", "hanno", "siamo"], 0, "সঠিক উত্তর: noi + abbiamo।", "noi abbiamo."),
    mcq(U, 3, 'grammar', "avere", "Complete: Loro ___ una casa a Roma.", ["hanno", "anno", "ha", "avete"], 0, "loro + hanno (h সহ)।", "loro hanno, with h."),
    mcq(U, 4, 'grammar', "age", "Correct question:", ["Quanti anni hai?", "Quanti anni sei?", "Quale età sei?", "Quanto anni hai?"], 0, "বয়স: Quanti anni hai?", "Quanti anni hai?"),
    mcq(U, 5, 'vocabulary', "personal info", "\"l'indirizzo\" is:", ["the address", "the age", "the signature", "the street number only"], 0, "indirizzo = ঠিকানা।", "The address."),
    mcq(U, 6, 'vocabulary', "offices", "\"la firma\" is:", ["the signature", "the company", "the form", "the date"], 0, "firma = স্বাক্ষর।", "Signature."),
    mcq(U, 7, 'reading', "form", "Read: \"Cognome: Akter. Nome: Nadia. Data di nascita: 14/03/1996. Stato civile: nubile.\" Is Nadia married?", ["No, she is single.", "Yes, she is married.", "We do not know.", "She is divorced."], 0, "nubile = অবিবাহিত (নারী)।", "nubile = single woman."),
    mcq(U, 8, 'reading', "form", "Same form: what is her first name?", ["Nadia", "Akter", "Nubile", "Marzo"], 0, "সঠিক উত্তর: Nome: Nadia।", "Nadia."),
  ],
  writing: { id: `${U}-w`, taskBn: "একটি ভাষা কোর্সের ভর্তি ফর্মের জন্য নিজের তথ্য লিখুন পূর্ণ বাক্যে: নাম, বয়স, জাতীয়তা, ঠিকানা, বৈবাহিক অবস্থা।", taskEn: "Write your details for a language course enrolment in full sentences: name, age, nationality, address, marital status.", minWords: 20, maxWords: 45, usefulPhrases: ["Mi chiamo ...", "Ho ... anni.", "Il mio indirizzo è ...", "Sono sposato / sposata."], model: "Mi chiamo Rahim Uddin. Ho ventinove anni e sono bengalese. Il mio indirizzo è via Verdi 5, Milano. Sono sposato e ho un figlio. Il mio numero è 333 456 7890.", checklist: ["বয়স avere দিয়ে", "ঠিকানা", "বিশেষণের লিঙ্গ ঠিক"] },
  speaking: { id: `${U}-s`, promptIt: "Rispondete alle domande di un impiegato: nome, età, indirizzo, stato civile.", promptBn: "একজন কর্মচারীর প্রশ্নের উত্তর দিন: নাম, বয়স, ঠিকানা, বৈবাহিক অবস্থা।", sample: "Mi chiamo Sumi Das. Ho ventisei anni. Abito in via Dante 14, a Napoli. Non sono sposata. Ecco il mio passaporto.", checklist: ["বয়স ho ... anni", "ঠিকানা স্পষ্ট", "sposata (নারী) সঠিক"] },
};
