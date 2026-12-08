import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l26';
export const l26: Lesson = {
  id: U, unit: 26,
  objectives: ["অধিকারবাচক বিশেষণ (mio, tuo, suo...) ব্যবহার করতে পারব।", "পরিবারের একবচন সদস্যের আগে আর্টিকেল বাদ দিতে পারব।", "কার জিনিস বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "mio", "mia, miei, mie", "/ˈmio/", "মিও", 'other', "আমার", "my", "possessives", ["Il mio telefono è nuovo.", "আমার ফোন নতুন।", "My phone is new."]),
    vocab(U, 2, "tuo", "tua, tuoi, tue", "/ˈtuo/", "তুও", 'other', "তোমার", "your (tu)", "possessives", ["È tuo questo zaino?", "এই ব্যাগটা কি তোমার?", "Is this backpack yours?"]),
    vocab(U, 3, "suo", "sua, suoi, sue", "/ˈsuo/", "সুও", 'other', "তার / আপনার (Suo)", "his, her, your (Lei)", "possessives", ["Il suo nome è Sumi.", "তার নাম সুমি।", "Her name is Sumi."]),
    vocab(U, 4, "nostro", "nostra, nostri, nostre", "/ˈnɔstro/", "নস্ত্রো", 'other', "আমাদের", "our", "possessives", ["La nostra casa è piccola.", "আমাদের বাড়ি ছোট।", "Our house is small."]),
    vocab(U, 5, "vostro", "vostra, vostri, vostre", "/ˈvɔstro/", "ভস্ত্রো", 'other', "তোমাদের", "your (voi)", "possessives", ["Dov'è la vostra macchina?", "তোমাদের গাড়ি কোথায়?", "Where is your car?"]),
    vocab(U, 6, "loro", "—", "/ˈloro/", "লোরো", 'other', "তাদের", "their", "possessives", ["Il loro figlio studia a Padova.", "তাদের ছেলে পাদোভায় পড়ে।", "Their son studies in Padua."]),
    vocab(U, 7, "il cugino", "i cugini", "/il kuˈdʒino/", "ইল কুজিনো", 'noun', "চাচাতো/মামাতো ভাই", "cousin (male)", "family", ["Mio cugino lavora a Roma.", "আমার কাজিন রোমে কাজ করে।", "My cousin works in Rome."]),
    vocab(U, 8, "lo zio", "gli zii", "/lo ˈtsio/", "লো ৎসিও", 'noun', "চাচা / মামা", "uncle", "family", ["Mio zio vive a Londra.", "আমার চাচা লন্ডনে থাকেন।", "My uncle lives in London."]),
    vocab(U, 9, "la zia", "le zie", "/la ˈtsia/", "লা ৎসিয়া", 'noun', "চাচি / খালা", "aunt", "family", ["Mia zia cucina benissimo.", "আমার খালা দারুণ রাঁধেন।", "My aunt cooks very well."]),
    vocab(U, 10, "il passaporto", "i passaporti", "/il passaˈpɔrto/", "ইল পাস্‌সাপোর্তো", 'noun', "পাসপোর্ট", "passport", "offices", ["Il Suo passaporto, per favore.", "আপনার পাসপোর্ট, দয়া করে।", "Your passport, please."]),
    vocab(U, 11, "di chi", "—", "/di ˈki/", "দি কি", 'phrase', "কার", "whose", "questions", ["Di chi è questa giacca?", "এই জ্যাকেটটা কার?", "Whose jacket is this?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Gli aggettivi possessivi", form: "il mio / la mia / i miei / le mie; il tuo / la tua / i tuoi / le tue; il suo / la sua / i suoi / le sue; il nostro...; il vostro...; il loro / la loro / i loro / le loro", bn: "অধিকারবাচক বিশেষণ জিনিসের লিঙ্গ-বচন মেনে চলে, মালিকের নয়: la sua macchina = তার গাড়ি (মালিক পুরুষ হোক বা নারী)। সাধারণত আর্টিকেলসহ: il mio libro। loro কখনো বদলায় না।", en: "Possessives agree with the thing owned, not the owner: la sua macchina = his or her car. They usually take an article: il mio libro. loro never changes.", whenToUse: "Talking about your things and people.",
      examples: [{ it: "I miei documenti sono nella mia borsa.", bn: "আমার কাগজপত্র আমার ব্যাগে।", en: "My documents are in my bag.", kind: 'positive' }, { it: "Non è la tua chiave, è la mia.", bn: "এটা তোমার চাবি নয়, আমার।", en: "It is not your key, it is mine.", kind: 'negative' }, { it: "Di chi sono questi libri? Sono i nostri?", bn: "এই বইগুলো কার? আমাদের?", en: "Whose books are these? Are they ours?", kind: 'question' }],
      commonMistakes: ["il sua macchina (হবে la sua)", "i loros figli (loro অপরিবর্তিত)"] }),
    grammar(U, 2, { name: "Possessivi con la famiglia", form: "একবচন পরিবার-সদস্য: mio padre, mia madre, tuo fratello, sua sorella (আর্টিকেল ছাড়া); বহুবচন বা loro: i miei fratelli, il loro padre; আদরের রূপ: la mia mamma", bn: "একবচনের পরিবার-সদস্যের আগে আর্টিকেল বসে না: mio fratello। কিন্তু বহুবচনে (i miei genitori), loro-এর সাথে (il loro figlio), বা বিশেষণ থাকলে (il mio fratello piccolo) আর্টিকেল লাগে।", en: "No article with singular family members: mio fratello. Use the article in the plural, with loro, or with an adjective: i miei fratelli, il loro figlio.", whenToUse: "Talking about family.",
      examples: [{ it: "Mia moglie e i miei figli sono in Bangladesh.", bn: "আমার স্ত্রী ও সন্তানেরা বাংলাদেশে।", en: "My wife and my children are in Bangladesh.", kind: 'positive' }, { it: "Suo marito non lavora qui.", bn: "তার স্বামী এখানে কাজ করেন না।", en: "Her husband does not work here.", kind: 'negative' }, { it: "Come si chiama tua sorella?", bn: "তোমার বোনের নাম কী?", en: "What is your sister's name?", kind: 'question' }],
      commonMistakes: ["il mio padre (হবে mio padre)", "miei fratelli (হবে i miei fratelli)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "জ্যাকেটটা কার?", lines: [{ speaker: "Sara", it: "Di chi è questa giacca nera?", bn: "এই কালো জ্যাকেটটা কার?", en: "Whose is this black jacket?" }, { speaker: "Karim", it: "Non è mia. Forse è di Ali.", bn: "আমার নয়। হয়তো আলীর।", en: "It is not mine. Maybe it is Ali's." }, { speaker: "Ali", it: "Sì, è la mia! Grazie. E questi guanti sono tuoi?", bn: "হ্যাঁ, আমার! ধন্যবাদ। আর এই দস্তানাগুলো তোমার?", en: "Yes, it is mine! Thanks. And are these gloves yours?" }, { speaker: "Karim", it: "No, i miei sono nello zaino.", bn: "না, আমারগুলো ব্যাগে।", en: "No, mine are in the backpack." }] },
    { id: 'd2', title: "পারিবারিক খবর", lines: [{ speaker: "Luca", it: "Come sta la tua famiglia, Nadia?", bn: "তোমার পরিবার কেমন আছে, নাদিয়া?", en: "How is your family, Nadia?" }, { speaker: "Nadia", it: "Bene, grazie. Mia sorella si sposa a dicembre!", bn: "ভালো, ধন্যবাদ। আমার বোনের ডিসেম্বরে বিয়ে!", en: "Fine, thanks. My sister is getting married in December!" }, { speaker: "Luca", it: "Che bello! E i tuoi genitori?", bn: "দারুণ! আর তোমার বাবা-মা?", en: "How lovely! And your parents?" }, { speaker: "Nadia", it: "I miei genitori stanno bene. Il loro sogno è venire in Italia.", bn: "আমার বাবা-মা ভালো আছেন। তাদের স্বপ্ন ইতালিতে আসা।", en: "My parents are well. Their dream is to come to Italy." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "possessives", "___ madre è medico.", ["Mia", "La mia", "Mio", "Il mio"], 0, "একবচন পরিবার: আর্টিকেল নেই।", "No article."),
    mcq(U, 2, 'grammar', "possessives", "___ fratelli abitano a Dhaka.", ["I miei", "Miei", "Mie", "Le mie"], 0, "বহুবচন: আর্টিকেলসহ।", "Plural: article."),
    mcq(U, 3, 'grammar', "possessives", "Karim e ___ macchina. (his)", ["la sua", "il suo", "la tua", "sua il"], 0, "জিনিস স্ত্রীলিঙ্গ: la sua।", "Agrees with macchina."),
    mcq(U, 4, 'grammar', "possessives", "___ figlio studia. (their)", ["Il loro", "Loro", "Il suo", "La loro"], 0, "loro সবসময় আর্টিকেলসহ।", "il loro."),
    mcq(U, 5, 'vocabulary', "family", "\"lo zio\" is:", ["the uncle", "the aunt", "the cousin", "the grandfather"], 0, "zio = চাচা/মামা।", "Uncle."),
    mcq(U, 6, 'vocabulary', "questions", "\"Di chi è?\" asks:", ["whose it is", "what it is", "where it is", "how much it is"], 0, "di chi = কার।", "Whose."),
    mcq(U, 7, 'reading', "form", "Read: \"Familiari in Italia: moglie (Rina), figlio (Rafi, 6 anni).\" Who is Rafi?", ["his son", "his wife", "his brother", "his father"], 0, "figlio = ছেলে।", "His son."),
    mcq(U, 8, 'reading', "text", "Read: \"Sumi vive con suo marito e i suoi suoceri.\" Who does Sumi live with?", ["her husband and his/her parents-in-law", "her parents", "her sister", "alone"], 0, "সঠিক উত্তর: suo marito e i suoi suoceri।", "Husband and in-laws."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন ইতালিয়ান বন্ধুকে আপনার পরিবারের তিনজন ও আপনার দুটি প্রিয় জিনিস সম্পর্কে লিখুন (অধিকারবাচক বিশেষণ দিয়ে)।", taskEn: "Write to an Italian friend about three family members and two favourite things (use possessives).", minWords: 25, maxWords: 60, usefulPhrases: ["Mio padre ...", "Mia madre ...", "I miei fratelli ...", "La mia cosa preferita è ..."], model: "Ciao Sara!\nMio padre si chiama Abdul e fa il contadino. Mia madre cucina benissimo. I miei fratelli studiano a Dhaka. La mia cosa preferita è il mio telefono: parlo con la mia famiglia ogni sera!\nKarim", checklist: ["একবচন পরিবার আর্টিকেল ছাড়া", "বহুবচনে আর্টিকেল", "লিঙ্গ মিল"] },
  speaking: { id: `${U}-s`, promptIt: "Presentate tre persone della vostra famiglia e dite dove abitano e cosa fanno.", promptBn: "পরিবারের তিনজনের পরিচয় দিন: কোথায় থাকেন, কী করেন।", sample: "Mio fratello abita a Londra e fa il cuoco. Mia sorella studia a Dhaka. I miei genitori abitano a Sylhet.", checklist: ["mio / mia আর্টিকেল ছাড়া", "i miei", "কাজ ও জায়গা"] },
};
