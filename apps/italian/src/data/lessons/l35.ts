import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l35';
export const l35: Lesson = {
  id: U, unit: 35,
  objectives: ["কাপড়ের নাম ও রং বলতে পারব।", "রঙের বিশেষণ মিলাতে পারব (blu, rosa অপরিবর্তিত)।", "দোকানে সাইজ জিজ্ঞেস করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "la maglietta", "le magliette", "/la maʎˈʎetta/", "লা মাল্যেত্তা", 'noun', "টি-শার্ট", "T-shirt", "clothes", ["Questa maglietta è bianca.", "এই টি-শার্টটা সাদা।", "This T-shirt is white."]),
    vocab(U, 2, "i pantaloni", "—", "/i pantaˈloni/", "ই পান্তালোনি", 'noun', "প্যান্ট", "trousers", "clothes", ["I pantaloni sono troppo lunghi.", "প্যান্টটা খুব লম্বা।", "The trousers are too long."]),
    vocab(U, 3, "la camicia", "le camicie", "/la kaˈmitʃa/", "লা কামিচা", 'noun', "শার্ট", "shirt", "clothes", ["Per il colloquio metto una camicia.", "ইন্টারভিউয়ের জন্য শার্ট পরি।", "For the interview I wear a shirt."]),
    vocab(U, 4, "la giacca", "le giacche", "/la ˈdʒakka/", "লা জাক্কা", 'noun', "জ্যাকেট", "jacket", "clothes", ["La giacca invernale è calda.", "শীতের জ্যাকেট গরম।", "The winter jacket is warm."]),
    vocab(U, 5, "la taglia", "le taglie", "/la ˈtaʎʎa/", "লা তাল্যা", 'noun', "সাইজ (কাপড়)", "size (clothes)", "clothes", ["Che taglia porta?", "আপনি কোন সাইজ পরেন?", "What size do you take?"]),
    vocab(U, 6, "il colore", "i colori", "/il koˈlore/", "ইল কোলোরে", 'noun', "রং", "colour", "colours", ["Che colore preferisci?", "কোন রং পছন্দ?", "What colour do you prefer?"]),
    vocab(U, 7, "rosso", "rossa, rossi, rosse", "/ˈrosso/", "রোস্‌সো", 'adjective', "লাল", "red", "colours", ["Ho una sciarpa rossa.", "আমার একটা লাল মাফলার আছে।", "I have a red scarf."]),
    vocab(U, 8, "bianco", "bianca, bianchi, bianche", "/ˈbjaŋko/", "বিয়াংকো", 'adjective', "সাদা", "white", "colours", ["Le scarpe bianche sono belle.", "সাদা জুতাগুলো সুন্দর।", "The white shoes are nice."]),
    vocab(U, 9, "verde", "verdi", "/ˈverde/", "ভের্দে", 'adjective', "সবুজ", "green", "colours", ["La bandiera del Bangladesh è verde e rossa.", "বাংলাদেশের পতাকা সবুজ ও লাল।", "The flag of Bangladesh is green and red."]),
    vocab(U, 10, "blu", "—", "/blu/", "ব্লু", 'adjective', "গাঢ় নীল", "blue", "colours", ["Mi piacciono i pantaloni blu.", "নীল প্যান্টটা আমার পছন্দ।", "I like the blue trousers."]),
    vocab(U, 11, "stretto", "stretta, stretti, strette", "/ˈstretto/", "স্ত্রেত্তো", 'adjective', "আঁটসাঁট", "tight", "clothes", ["La camicia è stretta.", "শার্টটা আঁটসাঁট।", "The shirt is tight."]),
  ],
  grammar: [
    grammar(U, 1, { name: "I colori: accordo", form: "-o রং (৪ রূপ): rosso, rossa, rossi, rosse; -e রং (২ রূপ): verde, verdi; অপরিবর্তিত: blu, rosa, viola, beige", bn: "রঙের বিশেষণ বিশেষ্যের পরে বসে এবং মিল রাখে। কিন্তু blu, rosa, viola, beige কখনো বদলায় না: le giacche blu, una maglietta rosa। bianco/bianca-র বহুবচনে h: bianchi, bianche।", en: "Colours follow the noun and agree. blu, rosa, viola, beige never change: le giacche blu. bianco adds h in the plural: bianchi, bianche.", whenToUse: "Describing and buying clothes.",
      examples: [{ it: "Cerco dei pantaloni neri e una camicia bianca.", bn: "আমি কালো প্যান্ট আর সাদা শার্ট খুঁজছি।", en: "I am looking for black trousers and a white shirt.", kind: 'positive' }, { it: "Le magliette rosa non sono in sconto.", bn: "গোলাপি টি-শার্টগুলো ছাড়ে নেই।", en: "The pink T-shirts are not on sale.", kind: 'negative' }, { it: "Avete questa giacca in verde?", bn: "এই জ্যাকেটটা কি সবুজে আছে?", en: "Do you have this jacket in green?", kind: 'question' }],
      commonMistakes: ["le giacche blue (blu অপরিবর্তিত)", "le camicie biance (হবে bianche)"] }),
    grammar(U, 2, { name: "Nel negozio di abbigliamento", form: "Che taglia porta? → Porto la M / la 42; Che numero porta? (জুতা) → Porto il 41; Posso provarla? Dov'è il camerino?; È troppo stretta / larga / lunga / corta", bn: "কাপড়ের সাইজ: la taglia (S, M, L বা ইতালীয় সংখ্যা 42, 44)। জুতার সাইজ: il numero। পরে দেখতে: Posso provare? ট্রায়াল রুম: il camerino। সমস্যা: troppo + বিশেষণ।", en: "Clothes size: la taglia; shoe size: il numero. Ask Posso provare? and Dov'è il camerino? Problems: troppo stretto / largo / lungo / corto.", whenToUse: "Buying clothes.",
      examples: [{ it: "Questa giacca è troppo larga, avete la taglia più piccola?", bn: "এই জ্যাকেটটা খুব ঢিলা, ছোট সাইজ আছে?", en: "This jacket is too big, do you have a smaller size?", kind: 'positive' }, { it: "Non porto la L, porto la M.", bn: "আমি L পরি না, M পরি।", en: "I do not take L, I take M.", kind: 'negative' }, { it: "Posso provare queste scarpe? Porto il quarantadue.", bn: "এই জুতাগুলো পরে দেখতে পারি? আমি বেয়াল্লিশ পরি।", en: "Can I try these shoes? I take forty-two.", kind: 'question' }],
      commonMistakes: ["Che numero porta? কাপড়ের জন্য (হবে taglia)", "troppo stretto-কে নারীবাচক কাপড়ে মিল না রাখা"] }),
  ],
  dialogues: [
    { id: 'd1', title: "জ্যাকেট কেনা", lines: [{ speaker: "Commessa", it: "Buongiorno, posso aiutarLa?", bn: "সুপ্রভাত, সাহায্য করতে পারি?", en: "Good morning, can I help you?" }, { speaker: "Karim", it: "Sì, cerco una giacca per l'inverno.", bn: "হ্যাঁ, শীতের জন্য একটা জ্যাকেট খুঁজছি।", en: "Yes, I am looking for a winter jacket." }, { speaker: "Commessa", it: "Che taglia porta? E che colore?", bn: "কোন সাইজ পরেন? আর কোন রং?", en: "What size do you take? And what colour?" }, { speaker: "Karim", it: "La L. Blu o nera, per favore. Posso provarla?", bn: "L। নীল বা কালো, দয়া করে। পরে দেখতে পারি?", en: "L. Blue or black, please. Can I try it on?" }] },
    { id: 'd2', title: "ট্রায়াল রুমে", lines: [{ speaker: "Nadia", it: "Sara, questa camicia è troppo stretta.", bn: "সারা, এই শার্টটা খুব আঁটসাঁট।", en: "Sara, this shirt is too tight." }, { speaker: "Sara", it: "Prova la taglia più grande. Il colore ti sta bene!", bn: "বড় সাইজটা পরে দেখো। রংটা তোমাকে মানায়!", en: "Try the bigger size. The colour suits you!" }, { speaker: "Nadia", it: "Davvero? Il verde mi piace.", bn: "সত্যি? সবুজ আমার ভালো লাগে।", en: "Really? I like green." }, { speaker: "Sara", it: "Sì, e costa solo venti euro.", bn: "হ্যাঁ, আর দাম মাত্র বিশ ইউরো।", en: "Yes, and it only costs twenty euros." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "colours", "Le giacche ___.", ["blu", "blue", "blui", "blus"], 0, "blu অপরিবর্তিত।", "blu unchanged."),
    mcq(U, 2, 'grammar', "colours", "Le camicie ___.", ["bianche", "bianchi", "biance", "bianca"], 0, "স্ত্রী বহুবচন, h সহ: bianche।", "bianche."),
    mcq(U, 3, 'grammar', "colours", "I pantaloni ___.", ["neri", "nere", "nero", "nera"], 0, "পুং বহুবচন: neri।", "neri."),
    mcq(U, 4, 'vocabulary', "clothes", "For shoe size you ask:", ["Che numero porta?", "Che taglia porta?", "Che colore porta?", "Quanto porta?"], 0, "জুতা: numero।", "numero for shoes."),
    mcq(U, 5, 'vocabulary', "clothes", "\"stretto\" means:", ["tight", "long", "wide", "short"], 0, "stretto = আঁটসাঁট।", "Tight."),
    mcq(U, 6, 'vocabulary', "clothes", "\"il camerino\" is:", ["the fitting room", "the till", "the shop window", "the jacket"], 0, "camerino = ট্রায়াল রুম।", "Fitting room."),
    mcq(U, 7, 'reading', "sign", "Read: \"Saldi: tutto al 50%. Non si fanno cambi.\" What does it mean?", ["Everything half price, no exchanges.", "Everything free.", "Exchanges only.", "50 items left."], 0, "saldi = সেল, cambi = বদল।", "Half price, no exchanges."),
    mcq(U, 8, 'reading', "label", "Read: \"Giacca uomo, taglia 50, colore blu, 89 €.\" Who is it for?", ["men", "women", "children", "anyone"], 0, "uomo = পুরুষ।", "Men."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনার প্রিয় পোশাক বা শীতের জন্য কী কিনবেন তা বন্ধুকে লিখুন (রং, সাইজ, দাম)।", taskEn: "Write to a friend what you will buy for winter (colour, size, price).", minWords: 25, maxWords: 60, usefulPhrases: ["Per l'inverno compro ...", "una giacca ...", "Porto la taglia ...", "Costa ..."], model: "Ciao Sara!\nPer l'inverno compro una giacca blu e dei pantaloni neri. Porto la taglia M. Ho visto anche delle scarpe marroni, numero quarantadue. La giacca costa sessanta euro, ma ci sono i saldi!\nRahim", checklist: ["রঙের মিল সঠিক", "taglia / numero", "দাম"] },
  speaking: { id: `${U}-s`, promptIt: "In un negozio: chiedete una maglietta, dite taglia e colore, provatela e dite un problema.", promptBn: "দোকানে: একটা টি-শার্ট চান, সাইজ ও রং বলুন, পরে দেখুন এবং একটা সমস্যা বলুন।", sample: "Buongiorno, cerco una maglietta bianca, taglia M. Posso provarla? Dov'è il camerino? È un po' stretta. Avete la L?", checklist: ["taglia ও রং", "provare", "troppo / un po' + বিশেষণ"] },
};
