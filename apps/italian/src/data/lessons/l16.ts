import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l16';
export const l16: Lesson = {
  id: U, unit: 16,
  objectives: ["মানুষ ও জিনিস বিশেষণ দিয়ে বর্ণনা করতে পারব।", "বিশেষণের লিঙ্গ-বচন মিলাতে পারব।", "বিশেষণ বিশেষ্যের পরে বসাতে পারব।"],
  vocabulary: [
    vocab(U, 1, "alto", "alta, alti, alte", "/ˈalto/", "আলতো", 'adjective', "লম্বা, উঁচু", "tall, high", "description", ["Mio fratello è alto.", "আমার ভাই লম্বা।", "My brother is tall."]),
    vocab(U, 2, "basso", "bassa, bassi, basse", "/ˈbasso/", "বাস্‌সো", 'adjective', "খাটো, নিচু", "short, low", "description", ["La sedia è bassa.", "চেয়ারটা নিচু।", "The chair is low."]),
    vocab(U, 3, "giovane", "giovani", "/ˈdʒovane/", "জোভানে", 'adjective', "তরুণ", "young", "description", ["L'insegnante è giovane.", "শিক্ষক তরুণ।", "The teacher is young."]),
    vocab(U, 4, "vecchio", "vecchia, vecchi, vecchie", "/ˈvɛkkjo/", "ভেক্কিয়ো", 'adjective', "পুরনো, বৃদ্ধ", "old", "description", ["La macchina è vecchia.", "গাড়িটা পুরনো।", "The car is old."]),
    vocab(U, 5, "grande", "grandi", "/ˈgrande/", "গ্রান্দে", 'adjective', "বড়", "big", "description", ["Milano è una città grande.", "মিলান একটি বড় শহর।", "Milan is a big city."]),
    vocab(U, 6, "piccolo", "piccola, piccoli, piccole", "/ˈpikkolo/", "পিক্কোলো", 'adjective', "ছোট", "small", "description", ["Abito in un appartamento piccolo.", "আমি একটা ছোট ফ্ল্যাটে থাকি।", "I live in a small flat."]),
    vocab(U, 7, "simpatico", "simpatica, simpatici, simpatiche", "/simˈpatiko/", "সিমপাতিকো", 'adjective', "অমায়িক, মিশুক", "nice, friendly", "personality", ["I colleghi sono simpatici.", "সহকর্মীরা মিশুক।", "The colleagues are friendly."]),
    vocab(U, 8, "gentile", "gentili", "/dʒenˈtile/", "জেন্তিলে", 'adjective', "ভদ্র, দয়ালু", "kind, polite", "personality", ["La dottoressa è molto gentile.", "ডাক্তার খুব ভদ্র।", "The doctor is very kind."]),
    vocab(U, 9, "nuovo", "nuova, nuovi, nuove", "/ˈnwɔvo/", "নুয়োভো", 'adjective', "নতুন", "new", "description", ["Ho un telefono nuovo.", "আমার একটা নতুন ফোন আছে।", "I have a new phone."]),
    vocab(U, 10, "bello", "bella, belli, belle", "/ˈbɛllo/", "বেল্লো", 'adjective', "সুন্দর", "beautiful", "description", ["Firenze è bella.", "ফ্লোরেন্স সুন্দর।", "Florence is beautiful."]),
    vocab(U, 11, "molto", "—", "/ˈmolto/", "মোলতো", 'other', "খুব", "very", "description", ["Il lavoro è molto duro.", "কাজটা খুব কঠিন।", "The work is very hard."]),
  ],
  grammar: [
    grammar(U, 1, { name: "L'accordo degli aggettivi", form: "৪ রূপ (-o): alto, alta, alti, alte; ২ রূপ (-e): grande, grandi (পুং ও স্ত্রী)", bn: "বিশেষণ বিশেষ্যের লিঙ্গ ও বচন মেনে চলে। -o বিশেষণের চার রূপ, -e বিশেষণের দুই রূপ। মিশ্র দল (পুরুষ + নারী) হলে পুংলিঙ্গ বহুবচন: Karim e Nadia sono alti।", en: "Adjectives agree with the noun. -o adjectives have four forms, -e adjectives two. A mixed group takes the masculine plural.", whenToUse: "Describing anything.",
      examples: [{ it: "Le mie sorelle sono alte e simpatiche.", bn: "আমার বোনেরা লম্বা ও মিশুক।", en: "My sisters are tall and friendly.", kind: 'positive' }, { it: "Il problema non è grande.", bn: "সমস্যাটা বড় নয়।", en: "The problem is not big.", kind: 'negative' }, { it: "Gli appartamenti sono nuovi?", bn: "ফ্ল্যাটগুলো কি নতুন?", en: "Are the flats new?", kind: 'question' }],
      commonMistakes: ["le case piccoli (হবে piccole)", "una ragazza grandea (grande অপরিবর্তিত)"] }),
    grammar(U, 2, { name: "La posizione dell'aggettivo", form: "সাধারণত বিশেষ্যের পরে: una macchina rossa, un libro nuovo; কিছু ছোট বিশেষণ আগে বসতে পারে: un bel ragazzo, una piccola casa, un buon lavoro", bn: "ইতালিয়ানে বিশেষণ সাধারণত বিশেষ্যের পরে বসে (বাংলা বা ইংরেজির উল্টো)। bello, buono, piccolo, grande, giovane, vecchio আগেও বসতে পারে। bello আগে বসলে আর্টিকেলের মতো বদলায়: un bel libro।", en: "Adjectives usually come after the noun, unlike English and Bangla. Some short common adjectives can go before: un bel ragazzo, una piccola casa.", whenToUse: "Natural descriptions.",
      examples: [{ it: "Ho un lavoro nuovo in un ristorante grande.", bn: "একটা বড় রেস্তোরাঁয় আমার নতুন কাজ।", en: "I have a new job in a big restaurant.", kind: 'positive' }, { it: "Non è una casa piccola, è grande.", bn: "বাড়িটা ছোট নয়, বড়।", en: "It is not a small house, it is big.", kind: 'negative' }, { it: "È un bel lavoro?", bn: "কাজটা কি ভালো?", en: "Is it a nice job?", kind: 'question' }],
      commonMistakes: ["una rossa macchina (হবে una macchina rossa)", "un bello libro (হবে un bel libro)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "নতুন সহকর্মী", lines: [{ speaker: "Nadia", it: "Com'è il nuovo collega?", bn: "নতুন সহকর্মী কেমন?", en: "What is the new colleague like?" }, { speaker: "Rahim", it: "È giovane, alto e molto simpatico.", bn: "তরুণ, লম্বা আর খুব মিশুক।", en: "He is young, tall and very friendly." }, { speaker: "Nadia", it: "E la capa?", bn: "আর বস (মহিলা)?", en: "And the boss?" }, { speaker: "Rahim", it: "È gentile, ma molto seria.", bn: "ভদ্র, তবে খুব গম্ভীর।", en: "She is kind, but very serious." }] },
    { id: 'd2', title: "নতুন ফ্ল্যাট", lines: [{ speaker: "Sara", it: "Com'è il tuo appartamento?", bn: "তোমার ফ্ল্যাট কেমন?", en: "What is your flat like?" }, { speaker: "Karim", it: "È piccolo ma bello. Le camere sono luminose.", bn: "ছোট কিন্তু সুন্দর। ঘরগুলো আলো-ঝলমলে।", en: "It is small but nice. The rooms are bright." }, { speaker: "Sara", it: "È vecchio?", bn: "পুরনো?", en: "Is it old?" }, { speaker: "Karim", it: "Il palazzo è vecchio, ma la cucina è nuova.", bn: "দালানটা পুরনো, তবে রান্নাঘর নতুন।", en: "The building is old, but the kitchen is new." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "agreement", "Le case sono ___.", ["piccole", "piccoli", "piccola", "piccolo"], 0, "স্ত্রী বহুবচন: -e।", "Feminine plural -e."),
    mcq(U, 2, 'grammar', "agreement", "La città è ___.", ["grande", "granda", "grandi", "grando"], 0, "-e বিশেষণ, একবচন: grande।", "grande."),
    mcq(U, 3, 'grammar', "agreement", "Karim e Nadia sono ___.", ["simpatici", "simpatiche", "simpatica", "simpatico"], 0, "মিশ্র দল: পুং বহুবচন।", "Mixed group: masculine plural."),
    mcq(U, 4, 'grammar', "position", "Correct:", ["una macchina rossa", "una rossa macchina", "rossa una macchina", "una macchina rosso"], 0, "বিশেষণ পরে, লিঙ্গ মিলিয়ে।", "Adjective after, agreeing."),
    mcq(U, 5, 'vocabulary', "opposites", "The opposite of \"giovane\" is:", ["vecchio", "nuovo", "alto", "bello"], 0, "সঠিক উত্তর: giovane ↔ vecchio।", "vecchio."),
    mcq(U, 6, 'vocabulary', "opposites", "The opposite of \"grande\" is:", ["piccolo", "basso", "nuovo", "gentile"], 0, "সঠিক উত্তর: grande ↔ piccolo।", "piccolo."),
    mcq(U, 7, 'reading', "ad", "Read: \"Affittasi camera grande e luminosa, cucina nuova, vicino alla stazione.\" What is new?", ["the kitchen", "the room", "the station", "the house"], 0, "সঠিক উত্তর: cucina nuova।", "The kitchen."),
    mcq(U, 8, 'reading', "ad", "Same ad: the room is:", ["big and bright", "small and dark", "old", "expensive"], 0, "সঠিক উত্তর: grande e luminosa।", "Big and bright."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনার শহর বা বাড়ি বর্ণনা করে একজন বন্ধুকে লিখুন (কমপক্ষে পাঁচটি বিশেষণ)।", taskEn: "Describe your town or home to a friend (at least five adjectives).", minWords: 25, maxWords: 55, usefulPhrases: ["La mia città è ...", "Le strade sono ...", "La casa è ...", "I vicini sono ..."], model: "Ciao Luca!\nAbito a Bergamo. È una città piccola ma molto bella. Le strade sono vecchie e strette. Il mio appartamento è nuovo e luminoso. I vicini sono gentili e simpatici.\nNadia", checklist: ["পাঁচটি বিশেষণ", "লিঙ্গ-বচন মিল", "বিশেষণ বিশেষ্যের পরে"] },
  speaking: { id: `${U}-s`, promptIt: "Descrivete una persona della vostra famiglia: com'è fisicamente e di carattere.", promptBn: "পরিবারের একজনকে বর্ণনা করুন: দেখতে ও স্বভাবে কেমন।", sample: "Mia sorella si chiama Rina. È giovane e bassa. È molto simpatica e gentile.", checklist: ["শারীরিক বর্ণনা", "স্বভাব", "সঠিক লিঙ্গ"] },
};
