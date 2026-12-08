import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l28';
export const l28: Lesson = {
  id: U, unit: 28,
  objectives: ["কোথায় যাই, কোথা থেকে আসি বলতে পারব।", "সরল অব্যয় (a, in, da, di, con, per, tra) ব্যবহার করতে পারব।", "কার জিনিস di দিয়ে বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "a", "—", "/a/", "আ", 'other', "-তে, -এ (শহর, দিকে)", "to, at, in (city)", "prepositions", ["Abito a Napoli.", "আমি নাপোলিতে থাকি।", "I live in Naples."]),
    vocab(U, 2, "in", "—", "/in/", "ইন", 'other', "-তে, -এ (দেশ, জায়গা)", "in, to (country)", "prepositions", ["Lavoro in Italia.", "আমি ইতালিতে কাজ করি।", "I work in Italy."]),
    vocab(U, 3, "da", "—", "/da/", "দা", 'other', "থেকে / কারো কাছে", "from, at someone's", "prepositions", ["Vengo da Dhaka.", "আমি ঢাকা থেকে আসি।", "I come from Dhaka."]),
    vocab(U, 4, "di", "—", "/di/", "দি", 'other', "-এর / থেকে (জন্মস্থান)", "of, from", "prepositions", ["È la macchina di Luca.", "এটা লুকার গাড়ি।", "It is Luca's car."]),
    vocab(U, 5, "con", "—", "/kon/", "কন", 'other', "সাথে", "with", "prepositions", ["Vivo con mio fratello.", "আমি আমার ভাইয়ের সাথে থাকি।", "I live with my brother."]),
    vocab(U, 6, "per", "—", "/per/", "পের", 'other', "জন্য / দিয়ে (দিকে)", "for, through", "prepositions", ["Questo regalo è per te.", "এই উপহারটা তোমার জন্য।", "This present is for you."]),
    vocab(U, 7, "tra", "fra", "/tra/", "ত্রা", 'other', "মধ্যে / পরে (সময়)", "between, in (time)", "prepositions", ["Arrivo tra dieci minuti.", "দশ মিনিটের মধ্যে পৌঁছাব।", "I will arrive in ten minutes."]),
    vocab(U, 8, "il treno", "i treni", "/il ˈtrɛno/", "ইল ত্রেনো", 'noun', "ট্রেন", "train", "transport", ["Vado a Milano in treno.", "আমি ট্রেনে মিলানে যাই।", "I go to Milan by train."]),
    vocab(U, 9, "il regalo", "i regali", "/il reˈgalo/", "ইল রেগালো", 'noun', "উপহার", "present, gift", "social", ["Compro un regalo per mia figlia.", "মেয়ের জন্য একটা উপহার কিনছি।", "I am buying a present for my daughter."]),
    vocab(U, 10, "l'aereo", "gli aerei", "/laˈɛreo/", "লায়েরেও", 'noun', "বিমান", "plane", "transport", ["Vado in Bangladesh in aereo.", "আমি বিমানে বাংলাদেশে যাই।", "I go to Bangladesh by plane."]),
    vocab(U, 11, "il viaggio", "i viaggi", "/il ˈvjaddʒo/", "ইল ভিয়াজ্জো", 'noun', "ভ্রমণ, যাত্রা", "journey, trip", "travel", ["Il viaggio dura dodici ore.", "যাত্রা বারো ঘণ্টার।", "The journey takes twelve hours."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Le preposizioni semplici", form: "a (শহর, a casa, a scuola), in (দেশ, অঞ্চল, in banca, in treno), da (থেকে; কারো বাসা/দোকানে: dal medico), di (মালিকানা, জন্মস্থান: sono di Dhaka), con (সাথে), per (জন্য; গন্তব্য: il treno per Roma), tra / fra (মাঝে; সময় পরে)", bn: "প্রতিটি অব্যয়ের প্রধান ব্যবহার শিখুন। যানবাহন: in treno, in autobus, in macchina, কিন্তু a piedi। tra বা fra একই অর্থ। tra due giorni = দুই দিন পরে।", en: "Learn the main use of each. Transport takes in (in treno, in autobus) but a piedi. tra and fra mean the same; tra due giorni = in two days.", whenToUse: "Places, travel, possession, time.",
      examples: [{ it: "Il treno per Venezia parte tra cinque minuti.", bn: "ভেনিসের ট্রেন পাঁচ মিনিট পরে ছাড়বে।", en: "The train to Venice leaves in five minutes.", kind: 'positive' }, { it: "Non vado in macchina, vado a piedi.", bn: "গাড়িতে যাই না, হেঁটে যাই।", en: "I do not go by car, I walk.", kind: 'negative' }, { it: "Sei di Sylhet o di Dhaka?", bn: "তুমি সিলেটের না ঢাকার?", en: "Are you from Sylhet or Dhaka?", kind: 'question' }],
      commonMistakes: ["vado in Roma (হবে a Roma)", "con il treno মাঝে চলে, তবে in treno বেশি স্বাভাবিক"] }),
    grammar(U, 2, { name: "Di o da? / Andare a, in, da", form: "sono di + শহর (জন্মস্থান); vengo da + জায়গা (আসা); andare da + ব্যক্তি (vado da Luca = লুকার বাসায় যাই); il libro di Sara (সারার বই)", bn: "জন্মস্থান: essere di (Sono di Comilla)। কোথা থেকে আসা: venire da (Vengo da Roma)। কারো কাছে যাওয়া: andare da + মানুষ (vado da mia zia, vado dal dottore)।", en: "Origin: essere di. Coming from: venire da. Going to someone's place: andare da + person.", whenToUse: "Talking about people and movement.",
      examples: [{ it: "Stasera vado da mio cugino.", bn: "আজ সন্ধ্যায় কাজিনের বাসায় যাচ্ছি।", en: "Tonight I am going to my cousin's.", kind: 'positive' }, { it: "Non sono di Roma, vengo da Torino.", bn: "আমি রোমের নই, তোরিনো থেকে এসেছি।", en: "I am not from Rome, I come from Turin.", kind: 'negative' }, { it: "Di chi è questo regalo?", bn: "এই উপহারটা কার?", en: "Whose present is this?", kind: 'question' }],
      commonMistakes: ["Sono da Dhaka (হবে Sono di Dhaka)", "Vado a mia zia (হবে Vado da mia zia)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ছুটির পরিকল্পনা", lines: [{ speaker: "Luca", it: "Karim, dove vai in vacanza?", bn: "করিম, ছুটিতে কোথায় যাচ্ছ?", en: "Karim, where are you going on holiday?" }, { speaker: "Karim", it: "Vado in Bangladesh, a Sylhet, da mia madre.", bn: "বাংলাদেশে যাচ্ছি, সিলেটে, মায়ের কাছে।", en: "I am going to Bangladesh, to Sylhet, to my mother's." }, { speaker: "Luca", it: "Parti con tua moglie?", bn: "স্ত্রীর সাথে যাচ্ছ?", en: "Are you leaving with your wife?" }, { speaker: "Karim", it: "Sì, con mia moglie e mio figlio. Partiamo tra due settimane, in aereo da Roma.", bn: "হ্যাঁ, স্ত্রী ও ছেলের সাথে। দুই সপ্তাহ পরে রোম থেকে বিমানে রওনা দিচ্ছি।", en: "Yes, with my wife and son. We leave in two weeks, by plane from Rome." }] },
    { id: 'd2', title: "স্টেশনে", lines: [{ speaker: "Nadia", it: "Scusi, il treno per Firenze?", bn: "মাফ করবেন, ফ্লোরেন্সের ট্রেন?", en: "Excuse me, the train to Florence?" }, { speaker: "Impiegato", it: "Binario tre. Parte tra dieci minuti.", bn: "তিন নম্বর প্ল্যাটফর্ম। দশ মিনিট পরে ছাড়বে।", en: "Platform three. It leaves in ten minutes." }, { speaker: "Nadia", it: "Grazie. Ferma a Bologna?", bn: "ধন্যবাদ। বোলোনিয়ায় থামে?", en: "Thanks. Does it stop in Bologna?" }, { speaker: "Impiegato", it: "Sì, tra Milano e Firenze ferma solo a Bologna.", bn: "হ্যাঁ, মিলান আর ফ্লোরেন্সের মাঝে শুধু বোলোনিয়ায় থামে।", en: "Yes, between Milan and Florence it only stops in Bologna." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "prepositions", "Abito ___ Milano.", ["a", "in", "da", "di"], 0, "শহর: a।", "City: a."),
    mcq(U, 2, 'grammar', "prepositions", "Vado ___ medico.", ["dal", "al", "nel", "di"], 0, "ব্যক্তির কাছে: da + il = dal।", "da + person."),
    mcq(U, 3, 'grammar', "prepositions", "Sono ___ Chittagong.", ["di", "da", "a", "in"], 0, "জন্মস্থান: essere di।", "essere di."),
    mcq(U, 4, 'grammar', "prepositions", "Vado al lavoro ___ autobus.", ["in", "a", "con", "per"], 0, "যানবাহন: in।", "in autobus."),
    mcq(U, 5, 'grammar', "prepositions", "Arrivo ___ cinque minuti.", ["tra", "per", "in", "da"], 0, "সময় পরে: tra।", "tra = in (time)."),
    mcq(U, 6, 'vocabulary', "travel", "\"il viaggio\" is:", ["the journey", "the train", "the ticket", "the holiday"], 0, "viaggio = যাত্রা।", "Journey."),
    mcq(U, 7, 'reading', "board", "Read: \"Treno 2214 per Napoli. Binario 5. Ritardo 10 minuti.\" Where is the train going?", ["Naples", "from Naples", "platform 10", "Rome"], 0, "per Napoli = নাপোলি অভিমুখে।", "To Naples."),
    mcq(U, 8, 'reading', "board", "Same board: what is the problem?", ["it is 10 minutes late", "it is cancelled", "it changed platform", "it is full"], 0, "Ritardo = দেরি।", "10 minutes late."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন বন্ধুকে আপনার আগামী ভ্রমণের কথা লিখুন: কোথায়, কার সাথে, কীভাবে, কবে।", taskEn: "Write to a friend about your next trip: where, with whom, how, when.", minWords: 25, maxWords: 55, usefulPhrases: ["Vado a / in ...", "con ...", "in treno / in aereo", "tra ..."], model: "Ciao Sara!\nTra tre settimane vado in Bangladesh. Parto da Milano in aereo con mia moglie. A Dhaka andiamo da mio fratello e poi a Sylhet dai miei genitori. Torno in Italia a settembre.\nRahim", checklist: ["a / in সঠিক", "da + ব্যক্তি", "tra (সময়)"] },
  speaking: { id: `${U}-s`, promptIt: "Raccontate da dove venite, dove abitate, con chi e come andate al lavoro.", promptBn: "বলুন কোথা থেকে এসেছেন, কোথায় থাকেন, কার সাথে, এবং কীভাবে কাজে যান।", sample: "Sono di Comilla, in Bangladesh. Abito a Brescia con due amici. Vado al lavoro in bicicletta.", checklist: ["di / da", "a + শহর", "in + যানবাহন"] },
};
