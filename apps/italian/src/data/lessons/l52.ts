import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l52';
export const l52: Lesson = {
  id: U, unit: 52,
  objectives: ["পরোক্ষ কর্ম সর্বনাম (mi, ti, gli, le...) ব্যবহার করতে পারব।", "কাকে লিখি, ফোন করি, দিই বলতে পারব।", "telefonare a, scrivere a, dare a ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "gli", "—", "/ʎi/", "ল্যি", 'other', "তাকে (পুরুষ) / তাদের", "to him, to them", "pronouns", ["Gli scrivo un messaggio.", "ওকে একটা মেসেজ লিখি।", "I write him a message."]),
    vocab(U, 2, "le", "—", "/le/", "লে", 'other', "তাকে (নারী) / আপনাকে (Le)", "to her, to you (formal)", "pronouns", ["Le telefono domani.", "কাল ওকে ফোন করব।", "I will phone her tomorrow."]),
    vocab(U, 3, "dare", "do, dai, dà, diamo, date, danno", "/ˈdare/", "দারে", 'verb', "দেওয়া", "to give", "daily life", ["Mi dai il tuo numero?", "তোমার নম্বরটা দেবে?", "Will you give me your number?"]),
    vocab(U, 4, "mandare", "mando, ho mandato", "/manˈdare/", "মান্দারে", 'verb', "পাঠানো", "to send", "communication", ["Ti mando la foto su WhatsApp.", "তোমাকে হোয়াটসঅ্যাপে ছবি পাঠাচ্ছি।", "I am sending you the photo on WhatsApp."]),
    vocab(U, 5, "regalare", "regalo, ho regalato", "/regaˈlare/", "রেগালারে", 'verb', "উপহার দেওয়া", "to give as a present", "social", ["Le ho regalato un libro.", "ওকে একটা বই উপহার দিয়েছি।", "I gave her a book."]),
    vocab(U, 6, "prestare", "presto, ho prestato", "/presˈtare/", "প্রেস্তারে", 'verb', "ধার দেওয়া", "to lend", "social", ["Mi presti la bici?", "তোমার সাইকেলটা ধার দেবে?", "Will you lend me your bike?"]),
    vocab(U, 7, "rispondere a", "rispondo, ho risposto", "/riˈspondere a/", "রিস্পন্দেরে আ", 'verb', "উত্তর দেওয়া (কাউকে)", "to reply to", "communication", ["Non gli ho ancora risposto.", "এখনো ওকে উত্তর দিইনি।", "I have not replied to him yet."]),
    vocab(U, 8, "i soldi", "—", "/i ˈsɔldi/", "ই সোলদি", 'noun', "টাকা", "money", "money", ["Ogni mese mando i soldi alla famiglia.", "প্রতি মাসে পরিবারকে টাকা পাঠাই।", "Every month I send money to my family."]),
    vocab(U, 9, "spiegare", "spiego, ho spiegato", "/spjeˈgare/", "স্পিয়েগারে", 'verb', "ব্যাখ্যা করা", "to explain", "communication", ["Ci può spiegare le regole?", "আমাদের নিয়মগুলো বুঝিয়ে দেবেন?", "Can you explain the rules to us?"]),
    vocab(U, 10, "chiedere a", "chiedo, ho chiesto", "/ˈkjɛdere a/", "কিয়েদেরে আ", 'verb', "জিজ্ঞেস করা (কাউকে)", "to ask (someone)", "communication", ["Chiedo a Luca se viene.", "লুকাকে জিজ্ঞেস করি আসবে কি না।", "I ask Luca if he is coming."]),
    vocab(U, 11, "il pacco", "i pacchi", "/il ˈpakko/", "ইল পাক্কো", 'noun', "পার্সেল", "parcel", "services", ["Gli mando un pacco per Eid.", "ঈদে ওকে একটা পার্সেল পাঠাই।", "I am sending him a parcel for Eid."]),
  ],
  grammar: [
    grammar(U, 1, { name: "I pronomi indiretti", form: "mi (আমাকে), ti (তোমাকে), gli (তাকে — পুরুষ), le (তাকে — নারী), Le (আপনাকে), ci (আমাদের), vi (তোমাদের), gli (তাদের); ক্রিয়ার আগে: Gli scrivo", bn: "কাউকে কিছু দেওয়া, লেখা, বলা — \"কাকে\" অংশটি পরোক্ষ কর্ম। a + ব্যক্তির বদলে সর্বনাম: Scrivo a Karim → Gli scrivo। বহুবচন \"তাদের\" কথ্যে gli।", en: "The indirect object answers to whom. a + person becomes a pronoun before the verb: Scrivo a Karim → Gli scrivo. Spoken Italian uses gli for to them.", whenToUse: "Messages, gifts, phone calls.",
      examples: [{ it: "A Sara le ho dato il libro, a Karim gli ho mandato un messaggio.", bn: "সারাকে বইটা দিয়েছি, করিমকে মেসেজ পাঠিয়েছি।", en: "I gave Sara the book and sent Karim a message.", kind: 'positive' }, { it: "Non mi hai risposto!", bn: "তুমি আমাকে উত্তর দাওনি!", en: "You did not reply to me!", kind: 'negative' }, { it: "Che cosa gli regali per il compleanno?", bn: "ওর জন্মদিনে কী উপহার দিচ্ছ?", en: "What are you giving him for his birthday?", kind: 'question' }],
      commonMistakes: ["Lo scrivo a Karim (হবে Gli scrivo)", "Le telefono a Luca (পুরুষ: Gli telefono)"] }),
    grammar(U, 2, { name: "Verbi con a + persona", form: "telefonare a, scrivere a, rispondere a, dare a, mandare a, dire a, chiedere a, regalare a, spiegare a, piacere a", bn: "এই ক্রিয়াগুলো ব্যক্তির আগে a নেয়, তাই সর্বনাম হলে পরোক্ষ (mi, ti, gli, le)। telefonare a qualcuno = কাউকে ফোন করা: Ti telefono (Ti chiamo-র মতো অর্থ, কিন্তু chiamare সরাসরি কর্ম নেয়)।", en: "These verbs take a + person, so their pronouns are indirect: Ti telefono. Note chiamare takes a direct object: Ti chiamo.", whenToUse: "Daily communication.",
      examples: [{ it: "Telefono ai miei genitori ogni domenica.", bn: "প্রতি রবিবার বাবা-মাকে ফোন করি।", en: "I phone my parents every Sunday.", kind: 'positive' }, { it: "Non dico niente al capo.", bn: "বসকে কিছু বলছি না।", en: "I am not saying anything to the boss.", kind: 'negative' }, { it: "Hai chiesto all'insegnante?", bn: "শিক্ষককে জিজ্ঞেস করেছ?", en: "Did you ask the teacher?", kind: 'question' }],
      commonMistakes: ["Telefono Sara (হবে Telefono a Sara)", "La telefono (হবে Le telefono)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ঈদের উপহার", lines: [{ speaker: "Nadia", it: "Karim, che cosa regaliamo a tua madre per Eid?", bn: "করিম, ঈদে তোমার মাকে কী উপহার দেব?", en: "Karim, what shall we give your mother for Eid?" }, { speaker: "Karim", it: "Le mandiamo una sciarpa italiana e un po' di soldi.", bn: "ওকে একটা ইতালিয়ান শাল আর কিছু টাকা পাঠাই।", en: "Let us send her an Italian scarf and some money." }, { speaker: "Nadia", it: "E a tuo fratello?", bn: "আর তোমার ভাইকে?", en: "And your brother?" }, { speaker: "Karim", it: "Gli compro un orologio. Gli piacciono molto.", bn: "ওকে একটা ঘড়ি কিনে দিই। ওর খুব পছন্দ।", en: "I will buy him a watch. He really likes them." }] },
    { id: 'd2', title: "মেসেজ", lines: [{ speaker: "Sara", it: "Luca ti ha scritto?", bn: "লুকা কি তোমাকে লিখেছে?", en: "Has Luca written to you?" }, { speaker: "Ali", it: "Sì, mi ha mandato un messaggio stamattina.", bn: "হ্যাঁ, আজ সকালে মেসেজ পাঠিয়েছে।", en: "Yes, he sent me a message this morning." }, { speaker: "Sara", it: "E tu gli hai risposto?", bn: "আর তুমি উত্তর দিয়েছ?", en: "And did you reply to him?" }, { speaker: "Ali", it: "Non ancora. Gli telefono stasera.", bn: "এখনো না। আজ সন্ধ্যায় ফোন করব।", en: "Not yet. I will phone him tonight." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "indirect", "Scrivo a Karim. → ___ scrivo.", ["Gli", "Lo", "Le", "Li"], 0, "পুরুষ, পরোক্ষ: gli।", "gli."),
    mcq(U, 2, 'grammar', "indirect", "Telefono a Sara. → ___ telefono.", ["Le", "La", "Gli", "Lo"], 0, "নারী, পরোক্ষ: le।", "le."),
    mcq(U, 3, 'grammar', "indirect", "Formal: \"I will send you the documents.\"", ["Le mando i documenti.", "La mando i documenti.", "Ti mando a Lei.", "Gli mando Lei."], 0, "আনুষ্ঠানিক: Le।", "Le."),
    mcq(U, 4, 'grammar', "a + persona", "Correct:", ["Telefono a mia madre.", "Telefono mia madre.", "La telefono mia madre.", "Telefono con mia madre a."], 0, "telefonare a + ব্যক্তি।", "telefonare a."),
    mcq(U, 5, 'vocabulary', "social", "\"prestare\" means:", ["to lend", "to give as a gift", "to borrow", "to return"], 0, "prestare = ধার দেওয়া।", "Lend."),
    mcq(U, 6, 'vocabulary', "social", "\"regalare\" means:", ["to give as a present", "to lend", "to sell", "to send"], 0, "উপহার দেওয়া।", "Give a present."),
    mcq(U, 7, 'reading', "message", "Read: \"Ho visto Ali, gli ho dato le chiavi. A Sumi le ho lasciato un biglietto.\" Who got the keys?", ["Ali", "Sumi", "the writer", "nobody"], 0, "gli ho dato le chiavi = আলীকে।", "Ali."),
    mcq(U, 8, 'reading', "message", "Same message: what did Sumi get?", ["a note", "the keys", "a present", "money"], 0, "সঠিক উত্তর: le ho lasciato un biglietto।", "A note."),
  ],
  writing: { id: `${U}-w`, taskBn: "পরিবারকে ঈদ উপলক্ষে কী পাঠাচ্ছেন ও কাকে ফোন করবেন তা একজন বন্ধুকে লিখুন (পরোক্ষ সর্বনাম)।", taskEn: "Write to a friend what you are sending your family for Eid and whom you will phone (indirect pronouns).", minWords: 30, maxWords: 65, usefulPhrases: ["A mia madre le ...", "A mio padre gli ...", "Ai miei fratelli ...", "Gli telefono ..."], model: "Ciao Luca!\nPer Eid mando un pacco in Bangladesh. A mia madre le mando una sciarpa e a mio padre gli regalo un orologio. Ai miei fratelli mando un po' di soldi. Il giorno di Eid gli telefono in videochiamata. E tu, che cosa regali alla tua famiglia a Natale?\nKarim", checklist: ["gli / le সঠিক", "a + ব্যক্তি", "প্রশ্ন"] },
  speaking: { id: `${U}-s`, promptIt: "Dite a chi telefonate, scrivete o mandate regali di solito, e che cosa.", promptBn: "সাধারণত কাকে ফোন করেন, লেখেন বা উপহার পাঠান, এবং কী — বলুন।", sample: "Telefono a mia madre ogni sera. Le racconto la mia giornata. A mio fratello gli scrivo su WhatsApp. Gli mando le foto dei miei figli.", checklist: ["পরোক্ষ সর্বনাম", "telefonare / scrivere a", "উদাহরণ"] },
};
