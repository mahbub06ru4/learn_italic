import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l27';
export const l27: Lesson = {
  id: U, unit: 27,
  objectives: ["কাছের জিনিস questo দিয়ে দেখাতে পারব।", "দূরের জিনিস quello দিয়ে দেখাতে পারব।", "দোকানে জিনিস বেছে নিতে পারব।"],
  vocabulary: [
    vocab(U, 1, "questo", "questa, questi, queste", "/ˈkwesto/", "কুয়েস্তো", 'other', "এই, এটা", "this", "demonstratives", ["Questo pane è fresco.", "এই রুটিটা টাটকা।", "This bread is fresh."]),
    vocab(U, 2, "quello", "quel, quella, quei, quegli, quelle", "/ˈkwello/", "কুয়েল্লো", 'other', "ওই, ওটা", "that", "demonstratives", ["Quella borsa è cara.", "ওই ব্যাগটা দামি।", "That bag is expensive."]),
    vocab(U, 3, "la borsa", "le borse", "/la ˈborsa/", "লা বোর্সা", 'noun', "ব্যাগ", "bag", "shopping", ["Questa borsa è di pelle.", "এই ব্যাগটা চামড়ার।", "This bag is leather."]),
    vocab(U, 4, "la scarpa", "le scarpe", "/la ˈskarpa/", "লা স্কার্পা", 'noun', "জুতা", "shoe", "clothes", ["Queste scarpe sono comode.", "এই জুতাগুলো আরামদায়ক।", "These shoes are comfortable."]),
    vocab(U, 5, "il negozio", "i negozi", "/il neˈgɔttsjo/", "ইল নেগোৎসিয়ো", 'noun', "দোকান", "shop", "shopping", ["Quel negozio è chiuso.", "ওই দোকানটা বন্ধ।", "That shop is closed."]),
    vocab(U, 6, "il prezzo", "i prezzi", "/il ˈprɛttso/", "ইল প্রেৎসো", 'noun', "দাম", "price", "shopping", ["Il prezzo è sull'etichetta.", "দাম লেবেলে আছে।", "The price is on the label."]),
    vocab(U, 7, "lì", "—", "/li/", "লি", 'other', "ওখানে", "there", "place", ["Il bagno è lì, a destra.", "বাথরুম ওখানে, ডানে।", "The bathroom is there, on the right."]),
    vocab(U, 8, "qui", "—", "/kwi/", "কুই", 'other', "এখানে", "here", "place", ["Firmi qui, per favore.", "এখানে স্বাক্ষর করুন, দয়া করে।", "Sign here, please."]),
    vocab(U, 9, "diverso", "diversa, diversi, diverse", "/diˈvɛrso/", "দিভের্সো", 'adjective', "আলাদা", "different", "description", ["Questo modello è diverso.", "এই মডেলটা আলাদা।", "This model is different."]),
    vocab(U, 10, "uguale", "uguali", "/uˈgwale/", "উগুয়ালে", 'adjective', "একই রকম", "the same", "description", ["Queste due giacche sono uguali.", "এই দুটো জ্যাকেট একই রকম।", "These two jackets are the same."]),
    vocab(U, 11, "provare", "provo, ho provato", "/proˈvare/", "প্রোভারে", 'verb', "চেষ্টা করা, পরে দেখা", "to try (on)", "shopping", ["Posso provare quelle scarpe?", "ওই জুতাগুলো পরে দেখতে পারি?", "Can I try on those shoes?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Questo", form: "questo (পুং একবচন), questa (স্ত্রী একবচন), questi (পুং বহুবচন), queste (স্ত্রী বহুবচন); স্বরবর্ণের আগে quest' হতে পারে", bn: "questo কাছের জিনিস বোঝায় (এই/এটা)। -o বিশেষণের মতো চার রূপ। একা সর্বনাম হিসেবেও: Questo è mio (এটা আমার)।", en: "questo means this (near the speaker). It has four forms like an -o adjective and can stand alone: Questo è mio.", whenToUse: "Pointing at things near you.",
      examples: [{ it: "Queste mele sono molto buone.", bn: "এই আপেলগুলো খুব ভালো।", en: "These apples are very good.", kind: 'positive' }, { it: "Questo non è il mio zaino.", bn: "এটা আমার ব্যাগ নয়।", en: "This is not my backpack.", kind: 'negative' }, { it: "Quanto costa questa?", bn: "এটার দাম কত?", en: "How much is this one?", kind: 'question' }],
      commonMistakes: ["questo borsa (হবে questa borsa)", "questi scarpe (হবে queste scarpe)"] }),
    grammar(U, 2, { name: "Quello", form: "আর্টিকেলের মতো বদলায়: il → quel (quel negozio), lo → quello (quello zaino), l' → quell' (quell'uomo), la → quella, i → quei (quei libri), gli → quegli (quegli studenti), le → quelle", bn: "quello দূরের জিনিস (ওই/ওটা)। বিশেষ্যের আগে বসলে নির্দিষ্ট আর্টিকেলের মতোই রূপ বদলায়: il libro → quel libro, gli amici → quegli amici। একা সর্বনাম হলে: quello, quella, quelli, quelle।", en: "quello means that (far). Before a noun it changes like the definite article: quel libro, quello zaino, quegli amici. Alone: quello, quella, quelli, quelle.", whenToUse: "Pointing at things far away.",
      examples: [{ it: "Quel ragazzo è mio cugino.", bn: "ওই ছেলেটা আমার কাজিন।", en: "That boy is my cousin.", kind: 'positive' }, { it: "Non voglio questa giacca, voglio quella.", bn: "এই জ্যাকেট চাই না, ওটা চাই।", en: "I do not want this jacket, I want that one.", kind: 'negative' }, { it: "Quegli studenti sono nuovi?", bn: "ওই ছাত্ররা কি নতুন?", en: "Are those students new?", kind: 'question' }],
      commonMistakes: ["quello negozio (হবে quel negozio)", "quelli studenti (হবে quegli studenti)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "জুতার দোকানে", lines: [{ speaker: "Nadia", it: "Scusi, quanto costano quelle scarpe nere?", bn: "মাফ করবেন, ওই কালো জুতাগুলোর দাম কত?", en: "Excuse me, how much are those black shoes?" }, { speaker: "Commessa", it: "Quelle? Sessanta euro. Queste qui sono in sconto: quaranta.", bn: "ওগুলো? ষাট ইউরো। এখানের এগুলো ছাড়ে: চল্লিশ।", en: "Those? Sixty euros. These here are on sale: forty." }, { speaker: "Nadia", it: "Posso provare queste?", bn: "এগুলো পরে দেখতে পারি?", en: "Can I try these on?" }, { speaker: "Commessa", it: "Certo. Che numero porta?", bn: "অবশ্যই। কত নম্বর পরেন?", en: "Of course. What size do you take?" }] },
    { id: 'd2', title: "বাজারে", lines: [{ speaker: "Karim", it: "Vorrei un chilo di quei pomodori, per favore.", bn: "ওই টমেটো এক কেজি দিন, দয়া করে।", en: "I would like a kilo of those tomatoes, please." }, { speaker: "Venditore", it: "Questi o quelli?", bn: "এগুলো না ওগুলো?", en: "These or those?" }, { speaker: "Karim", it: "Quelli rossi, lì. Sono uguali di prezzo?", bn: "ওই লালগুলো, ওখানে। দাম কি একই?", en: "Those red ones, there. Are they the same price?" }, { speaker: "Venditore", it: "No, quelli sono diversi: costano tre euro al chilo.", bn: "না, ওগুলো আলাদা: কেজি তিন ইউরো।", en: "No, those are different: they cost three euros a kilo." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "questo", "___ scarpe sono belle.", ["Queste", "Questi", "Questa", "Questo"], 0, "স্ত্রী বহুবচন: queste।", "queste."),
    mcq(U, 2, 'grammar', "quello", "___ negozio è chiuso.", ["Quel", "Quello", "Quella", "Quei"], 0, "সঠিক উত্তর: il negozio → quel negozio।", "quel."),
    mcq(U, 3, 'grammar', "quello", "___ studenti sono bravi.", ["Quegli", "Quei", "Quelli", "Quelle"], 0, "সঠিক উত্তর: gli studenti → quegli।", "quegli."),
    mcq(U, 4, 'grammar', "quello", "___ zaino è di Ali.", ["Quello", "Quel", "Quell'", "Quella"], 0, "সঠিক উত্তর: lo zaino → quello zaino।", "quello."),
    mcq(U, 5, 'vocabulary', "place", "\"qui\" means:", ["here", "there", "where", "now"], 0, "qui = এখানে।", "Here."),
    mcq(U, 6, 'vocabulary', "shopping", "\"provare\" in a shop means:", ["to try on", "to buy", "to pay", "to return"], 0, "provare = পরে দেখা।", "To try on."),
    mcq(U, 7, 'reading', "label", "Read: \"Questi articoli non si possono cambiare.\" What does it mean?", ["These items cannot be exchanged.", "These items are free.", "These items are new.", "Change these items here."], 0, "cambiare = বদলানো।", "No exchanges."),
    mcq(U, 8, 'reading', "dialogue", "Read: \"Questa giacca costa 50 €, quella costa 35 €.\" Which is cheaper?", ["the far one (quella)", "the near one (questa)", "the same", "we do not know"], 0, "সঠিক উত্তর: quella = ৩৫ €।", "quella."),
  ],
  writing: { id: `${U}-w`, taskBn: "দোকানে কী দেখলেন তা বন্ধুকে লিখুন: দুটি কাছের ও দুটি দূরের জিনিস, দাম তুলনা করুন।", taskEn: "Write to a friend about what you saw in a shop: two near and two far things, compare prices.", minWords: 20, maxWords: 50, usefulPhrases: ["Questa giacca ...", "Quelle scarpe ...", "Questo è ...", "Quello è ..."], model: "Ciao Sara!\nOggi sono in un negozio in centro. Questa giacca blu costa trenta euro, ma quella rossa costa cinquanta. Queste scarpe sono comode e quei pantaloni sono belli. Cosa compro?\nNadia", checklist: ["questo-র রূপ সঠিক", "quel / quella / quei সঠিক", "দাম"] },
  speaking: { id: `${U}-s`, promptIt: "In un negozio: indicate due prodotti, uno vicino e uno lontano, e chiedete il prezzo.", promptBn: "দোকানে: কাছের একটা ও দূরের একটা জিনিস দেখিয়ে দাম জিজ্ঞেস করুন।", sample: "Scusi, quanto costa questa borsa? E quella lì, nera? Posso provare quelle scarpe?", checklist: ["questo / quello", "দাম জিজ্ঞেস", "provare"] },
};
