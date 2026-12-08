import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l41';
export const l41: Lesson = {
  id: U, unit: 41,
  objectives: ["lo, la, li, le দিয়ে পুনরাবৃত্তি এড়াতে পারব।", "সর্বনাম ক্রিয়ার আগে বসাতে পারব।", "ne দিয়ে পরিমাণ বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "lo", "—", "/lo/", "লো", 'other', "তাকে / এটা (পুং)", "him, it (m.)", "pronouns", ["Il pane? Lo compro io.", "রুটি? আমি কিনি।", "The bread? I will buy it."]),
    vocab(U, 2, "la", "—", "/la/", "লা", 'other', "তাকে / এটা (স্ত্রী)", "her, it (f.)", "pronouns", ["La giacca? La prendo.", "জ্যাকেটটা? নিচ্ছি।", "The jacket? I will take it."]),
    vocab(U, 3, "li", "—", "/li/", "লি", 'other', "তাদের / এগুলো (পুং)", "them (m.)", "pronouns", ["I libri? Li leggo stasera.", "বইগুলো? আজ সন্ধ্যায় পড়ব।", "The books? I will read them tonight."]),
    vocab(U, 4, "le", "—", "/le/", "লে", 'other', "তাদের / এগুলো (স্ত্রী)", "them (f.)", "pronouns", ["Le mele? Le compro al mercato.", "আপেলগুলো? বাজার থেকে কিনি।", "The apples? I buy them at the market."]),
    vocab(U, 5, "ne", "—", "/ne/", "নে", 'other', "তার থেকে কিছু (পরিমাণ)", "some, of it/them", "pronouns", ["Quante uova vuoi? Ne voglio sei.", "কয়টা ডিম চাও? ছয়টা চাই।", "How many eggs do you want? I want six."]),
    vocab(U, 6, "cercare", "cerco, ho cercato", "/tʃerˈkare/", "চের্কারে", 'verb', "খোঁজা", "to look for", "shopping", ["Lo cerco da un'ora!", "এক ঘণ্টা ধরে খুঁজছি!", "I have been looking for it for an hour!"]),
    vocab(U, 7, "portare", "porto, ho portato", "/porˈtare/", "পোর্তারে", 'verb', "আনা, নিয়ে যাওয়া", "to bring, carry", "daily life", ["Porto i documenti domani.", "কাল কাগজপত্র নিয়ে আসব।", "I will bring the documents tomorrow."]),
    vocab(U, 8, "la ricevuta", "le ricevute", "/la ritʃeˈvuta/", "লা রিচেভুতা", 'noun', "রসিদ", "receipt", "shopping", ["La ricevuta? La metto nella borsa.", "রসিদটা? ব্যাগে রাখছি।", "The receipt? I will put it in my bag."]),
    vocab(U, 9, "la busta", "le buste", "/la ˈbusta/", "লা বুস্তা", 'noun', "থলে, খাম", "bag, envelope", "shopping", ["Vuole una busta? Sì, la prendo.", "থলে চান? হ্যাঁ, নিচ্ছি।", "Do you want a bag? Yes, I will take one."]),
    vocab(U, 10, "conoscere", "conosco, ho conosciuto", "/koˈnoʃʃere/", "কোনোশ্‌শেরে", 'verb', "চেনা", "to know", "people", ["Sara? La conosco bene.", "সারা? ওকে ভালো চিনি।", "Sara? I know her well."]),
    vocab(U, 11, "invitare", "invito, ho invitato", "/inviˈtare/", "ইনভিতারে", 'verb', "আমন্ত্রণ জানানো", "to invite", "social", ["Li invito a cena sabato.", "শনিবার ওদের রাতের খাবারে ডাকছি।", "I am inviting them to dinner on Saturday."]),
  ],
  grammar: [
    grammar(U, 1, { name: "I pronomi diretti", form: "lo (পুং একবচন), la (স্ত্রী একবচন), li (পুং বহুবচন), le (স্ত্রী বহুবচন); মানুষের জন্যও: mi, ti, ci, vi; ক্রিয়ার আগে বসে: Lo compro; স্বরবর্ণের আগে l': L'ho visto", bn: "একই বিশেষ্য বারবার না বলে সর্বনাম ব্যবহার করুন। সর্বনাম সংযুক্ত ক্রিয়ার আগে বসে। lo / la স্বরবর্ণ বা h-এর আগে l' হয়: L'ho comprato। অসমাপিকার সাথে শেষে যুক্ত হতে পারে: Devo comprarlo।", en: "Replace a repeated noun with lo, la, li, le, placed before the verb. lo/la become l' before a vowel or h: L'ho comprato. With an infinitive they can attach: Devo comprarlo.", whenToUse: "Natural conversation, shopping.",
      examples: [{ it: "Il latte? L'ho già comprato.", bn: "দুধ? আগেই কিনেছি।", en: "The milk? I have already bought it.", kind: 'positive' }, { it: "Non la conosco, è nuova.", bn: "ওকে চিনি না, নতুন।", en: "I do not know her, she is new.", kind: 'negative' }, { it: "I documenti? Li porti tu?", bn: "কাগজপত্র? তুমি আনবে?", en: "The documents? Will you bring them?", kind: 'question' }],
      commonMistakes: ["Compro lo (হবে Lo compro)", "Li compro le mele (মিল: Le compro)"] }),
    grammar(U, 2, { name: "Il pronome ne", form: "ne = তার থেকে কিছু / কয়টি; সংখ্যা বা পরিমাণের সাথে: Ne compro due, Ne vorrei un chilo, Non ne ho", bn: "সংখ্যা বা পরিমাণ বললে lo/la নয়, ne ব্যবহার করুন: Quante mele vuoi? Ne voglio tre। \"একটাও নেই\": Non ne ho।", en: "Use ne with numbers and quantities: Ne voglio tre, Ne vorrei un chilo. None: Non ne ho.", whenToUse: "Shopping and quantities.",
      examples: [{ it: "Quanti figli hai? Ne ho due.", bn: "তোমার কয়টা সন্তান? দুটো।", en: "How many children do you have? Two.", kind: 'positive' }, { it: "Pane? Non ne abbiamo più.", bn: "রুটি? আর নেই।", en: "Bread? We do not have any left.", kind: 'negative' }, { it: "Quanto riso compro? Ne compri due chili?", bn: "কত চাল কিনব? দুই কেজি কিনবে?", en: "How much rice shall I buy? Will you buy two kilos?", kind: 'question' }],
      commonMistakes: ["Le voglio tre (হবে Ne voglio tre)", "Non ho ne (হবে Non ne ho)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "দোকানে", lines: [{ speaker: "Commessa", it: "Le piace questa camicia?", bn: "এই শার্টটা আপনার পছন্দ?", en: "Do you like this shirt?" }, { speaker: "Karim", it: "Sì, la prendo. Ha anche dei pantaloni blu?", bn: "হ্যাঁ, নিচ্ছি। নীল প্যান্টও আছে?", en: "Yes, I will take it. Do you also have blue trousers?" }, { speaker: "Commessa", it: "Sì, eccoli. Li vuole provare?", bn: "হ্যাঁ, এই যে। পরে দেখবেন?", en: "Yes, here they are. Do you want to try them on?" }, { speaker: "Karim", it: "No, grazie, li compro. Porto la quarantotto.", bn: "না, ধন্যবাদ, কিনে নিচ্ছি। আমি আটচল্লিশ পরি।", en: "No, thanks, I will buy them. I take a 48." }] },
    { id: 'd2', title: "পার্টির প্রস্তুতি", lines: [{ speaker: "Nadia", it: "Hai invitato Sara e Luca?", bn: "সারা আর লুকাকে ডেকেছ?", en: "Have you invited Sara and Luca?" }, { speaker: "Karim", it: "Sì, li ho invitati ieri. E i bicchieri?", bn: "হ্যাঁ, গতকাল ডেকেছি। আর গ্লাস?", en: "Yes, I invited them yesterday. And the glasses?" }, { speaker: "Nadia", it: "Li ho già messi sul tavolo. Ci sono abbastanza sedie?", bn: "আগেই টেবিলে রেখেছি। যথেষ্ট চেয়ার আছে?", en: "I have already put them on the table. Are there enough chairs?" }, { speaker: "Karim", it: "Ne abbiamo sei. Bastano!", bn: "আমাদের ছয়টা আছে। যথেষ্ট!", en: "We have six. That is enough!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "pronouns", "Il pane? ___ compro io.", ["Lo", "La", "Li", "Le"], 0, "il pane পুং একবচন: lo।", "lo."),
    mcq(U, 2, 'grammar', "pronouns", "Le mele? ___ compro al mercato.", ["Le", "Li", "La", "Ne"], 0, "স্ত্রী বহুবচন: le।", "le."),
    mcq(U, 3, 'grammar', "pronouns", "Quante uova vuoi? ___ voglio sei.", ["Ne", "Le", "Li", "Lo"], 0, "সংখ্যা: ne।", "ne."),
    mcq(U, 4, 'grammar', "position", "Correct:", ["Lo compro domani.", "Compro lo domani.", "Compro domani lo.", "Domani compro lo."], 0, "সর্বনাম ক্রিয়ার আগে।", "Before the verb."),
    mcq(U, 5, 'grammar', "position", "The bag? ___ ho comprata ieri.", ["L'", "La", "Lo", "Le"], 0, "স্বরবর্ণের আগে l'।", "l'."),
    mcq(U, 6, 'vocabulary', "shopping", "\"la ricevuta\" is:", ["the receipt", "the bag", "the price", "the change"], 0, "ricevuta = রসিদ।", "Receipt."),
    mcq(U, 7, 'reading', "message", "Read: \"Il pacco è arrivato. L'ho messo in cucina. Le chiavi? Le ha Ali.\" Where is the parcel?", ["in the kitchen", "with Ali", "at the post office", "in the car"], 0, "সঠিক উত্তর: L'ho messo in cucina।", "In the kitchen."),
    mcq(U, 8, 'reading', "message", "Same message: who has the keys?", ["Ali", "the writer", "nobody", "the neighbour"], 0, "সঠিক উত্তর: Le ha Ali।", "Ali."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন ফ্ল্যাটমেটের প্রশ্নের উত্তর লিখুন — চারটি জিনিস কোথায় বা কে আনবে বলুন, বিশেষ্য পুনরাবৃত্তি না করে (lo, la, li, le, ne)।", taskEn: "Answer a flatmate's questions about four things, without repeating the nouns (lo, la, li, le, ne).", minWords: 25, maxWords: 55, usefulPhrases: ["Il pane? Lo ...", "Le chiavi? Le ...", "I documenti? Li ...", "Le uova? Ne ..."], model: "Ciao Ali!\nIl pane? Lo compro io stasera. Le chiavi? Le ho messe sul tavolo. I documenti per la questura? Li porto domani. Le uova? Ne abbiamo solo due, quindi ne compro sei.\nKarim", checklist: ["চারটি সর্বনাম", "সর্বনাম ক্রিয়ার আগে", "ne সংখ্যার সাথে"] },
  speaking: { id: `${U}-s`, promptIt: "Al mercato: il venditore vi offre dei prodotti. Rispondete usando lo, la, li, le o ne.", promptBn: "বাজারে: বিক্রেতা জিনিস দেখাচ্ছেন। lo, la, li, le বা ne দিয়ে উত্তর দিন।", sample: "Le arance? Sì, le prendo. Ne vorrei un chilo. Il formaggio? No, grazie, non lo mangio. I pomodori? Li ho già comprati.", checklist: ["সর্বনাম সঠিক লিঙ্গ-বচনে", "ne পরিমাণে", "স্বাভাবিক উত্তর"] },
};
