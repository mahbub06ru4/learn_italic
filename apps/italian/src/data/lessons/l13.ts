import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l13';
export const l13: Lesson = {
  id: U, unit: 13,
  objectives: ["-are ক্রিয়া বর্তমান কালে ব্যবহার করতে পারব।", "দৈনন্দিন কাজের কথা বলতে পারব।", "কর্তা বাদ দিয়ে বাক্য বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "abitare", "abito, ho abitato", "/abiˈtare/", "আবিতারে", 'verb', "বাস করা", "to live", "daily life", ["Dove abitate?", "তোমরা কোথায় থাকো?", "Where do you live?"]),
    vocab(U, 2, "studiare", "studio, ho studiato", "/stuˈdjare/", "স্তুদিয়ারে", 'verb', "পড়াশোনা করা", "to study", "daily life", ["Studio italiano ogni sera.", "আমি প্রতি সন্ধ্যায় ইতালিয়ান পড়ি।", "I study Italian every evening."]),
    vocab(U, 3, "mangiare", "mangio, ho mangiato", "/manˈdʒare/", "মানজারে", 'verb', "খাওয়া", "to eat", "food", ["Mangiamo riso e pesce.", "আমরা ভাত ও মাছ খাই।", "We eat rice and fish."]),
    vocab(U, 4, "cucinare", "cucino, ho cucinato", "/kutʃiˈnare/", "কুচিনারে", 'verb', "রান্না করা", "to cook", "food", ["Mia moglie cucina il biryani.", "আমার স্ত্রী বিরিয়ানি রাঁধে।", "My wife cooks biryani."]),
    vocab(U, 5, "ascoltare", "ascolto, ho ascoltato", "/askolˈtare/", "আসকোলতারে", 'verb', "শোনা", "to listen", "daily life", ["Ascolto la radio in macchina.", "আমি গাড়িতে রেডিও শুনি।", "I listen to the radio in the car."]),
    vocab(U, 6, "guardare", "guardo, ho guardato", "/gwarˈdare/", "গুয়ার্দারে", 'verb', "দেখা, তাকানো", "to watch, look at", "daily life", ["Guardi la TV la sera?", "তুমি কি সন্ধ্যায় টিভি দেখো?", "Do you watch TV in the evening?"]),
    vocab(U, 7, "comprare", "compro, ho comprato", "/komˈprare/", "কম্প্রারে", 'verb', "কেনা", "to buy", "shopping", ["Compro il pane al supermercato.", "আমি সুপারমার্কেটে রুটি কিনি।", "I buy bread at the supermarket."]),
    vocab(U, 8, "aspettare", "aspetto, ho aspettato", "/aspetˈtare/", "আসপেত্তারে", 'verb', "অপেক্ষা করা", "to wait (for)", "daily life", ["Aspetto l'autobus.", "আমি বাসের অপেক্ষা করছি।", "I am waiting for the bus."]),
    vocab(U, 9, "cercare", "cerco, cerchi, ho cercato", "/tʃerˈkare/", "চের্কারে", 'verb', "খোঁজা", "to look for", "daily life", ["Cerchi una casa?", "তুমি কি বাড়ি খুঁজছ?", "Are you looking for a house?"]),
    vocab(U, 10, "telefonare", "telefono, ho telefonato", "/telefoˈnare/", "তেলেফোনারে", 'verb', "ফোন করা", "to phone", "communication", ["Telefono a mia madre la domenica.", "আমি রবিবার মাকে ফোন করি।", "I phone my mother on Sundays."]),
    vocab(U, 11, "ogni", "—", "/ˈoɲɲi/", "অন্যি", 'other', "প্রতি", "every", "time", ["Ogni giorno lavoro otto ore.", "প্রতিদিন আমি আট ঘণ্টা কাজ করি।", "Every day I work eight hours."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il presente dei verbi in -are", form: "parlare: parlo, parli, parla, parliamo, parlate, parlano", bn: "-are বাদ দিয়ে মূল (parl-) এর সাথে যোগ করুন: -o, -i, -a, -iamo, -ate, -ano। loro রূপে জোর প্রথম দিকে: PARlano (parlAno নয়)। -care/-gare ক্রিয়ায় h যোগ হয়: cerchi, cerchiamo। -iare ক্রিয়ায় এক i: studi, mangi।", en: "Remove -are and add -o, -i, -a, -iamo, -ate, -ano. In the loro form the stress stays early: PARlano. -care/-gare add h before i: cerchi. -iare verbs have one i: studi, mangi.", whenToUse: "Everyday actions.",
      examples: [{ it: "Noi abitiamo a Padova e lavoriamo in fabbrica.", bn: "আমরা পাদোভায় থাকি ও কারখানায় কাজ করি।", en: "We live in Padua and work in a factory.", kind: 'positive' }, { it: "Loro non parlano italiano.", bn: "ওরা ইতালিয়ান বলে না।", en: "They do not speak Italian.", kind: 'negative' }, { it: "Voi cucinate la sera?", bn: "তোমরা কি সন্ধ্যায় রান্না করো?", en: "Do you cook in the evening?", kind: 'question' }],
      commonMistakes: ["parlano-কে parlAno উচ্চারণ", "cerci (হবে cerchi)", "studii (হবে studi)"] }),
    grammar(U, 2, { name: "Il soggetto non è obbligatorio", form: "Parlo italiano (= Io parlo italiano); io, tu ইত্যাদি শুধু জোর দিতে বা তুলনায়: Io lavoro, tu studi.", bn: "ক্রিয়ার শেষাংশই কর্তা বোঝায়, তাই io, tu, noi সাধারণত বাদ যায়। জোর দিতে, তুলনা করতে বা অস্পষ্টতা দূর করতে কর্তা বলুন: Lui lavora, lei studia।", en: "The verb ending shows the subject, so io, tu, noi are usually dropped. Use them for emphasis or contrast: Lui lavora, lei studia.", whenToUse: "Natural Italian speech.",
      examples: [{ it: "Mangio a casa, poi studio.", bn: "বাড়িতে খাই, তারপর পড়ি।", en: "I eat at home, then I study.", kind: 'positive' }, { it: "Io non cucino, cucina mio marito.", bn: "আমি রান্না করি না, আমার স্বামী রান্না করেন।", en: "I do not cook, my husband cooks.", kind: 'negative' }, { it: "Aspetti qualcuno?", bn: "তুমি কারো জন্য অপেক্ষা করছ?", en: "Are you waiting for someone?", kind: 'question' }],
      commonMistakes: ["প্রতি বাক্যে io ব্যবহার (অস্বাভাবিক শোনায়)", "কর্তা বাদ দিয়ে ভুল রূপ ব্যবহার"] }),
  ],
  dialogues: [
    { id: 'd1', title: "সন্ধ্যাবেলা", lines: [{ speaker: "Sara", it: "Nadia, cosa fai la sera?", bn: "নাদিয়া, সন্ধ্যায় কী করো?", en: "Nadia, what do you do in the evening?" }, { speaker: "Nadia", it: "Cucino, mangio con mio marito e poi studio italiano.", bn: "রান্না করি, স্বামীর সাথে খাই, তারপর ইতালিয়ান পড়ি।", en: "I cook, eat with my husband and then study Italian." }, { speaker: "Sara", it: "Guardate la TV?", bn: "তোমরা কি টিভি দেখো?", en: "Do you watch TV?" }, { speaker: "Nadia", it: "Sì, guardiamo un film italiano. Così impariamo!", bn: "হ্যাঁ, ইতালিয়ান সিনেমা দেখি। এভাবে শিখি!", en: "Yes, we watch an Italian film. That way we learn!" }] },
    { id: 'd2', title: "ফোনে", lines: [{ speaker: "Karim", it: "Pronto, mamma! Come stai?", bn: "হ্যালো, আম্মা! কেমন আছেন?", en: "Hello, Mum! How are you?" }, { speaker: "Madre", it: "Bene! E tu? Mangi bene in Italia?", bn: "ভালো! আর তুই? ইতালিতে ঠিকমতো খাস?", en: "Fine! And you? Do you eat well in Italy?" }, { speaker: "Karim", it: "Sì, cucino ogni sera. Lavoro molto, ma va bene.", bn: "হ্যাঁ, প্রতি সন্ধ্যায় রান্না করি। অনেক কাজ করি, তবে ঠিক আছে।", en: "Yes, I cook every evening. I work a lot, but it is OK." }, { speaker: "Madre", it: "Bravo! Telefona anche domenica.", bn: "সাবাশ! রবিবারও ফোন করিস।", en: "Well done! Phone on Sunday too." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "-are", "Complete: Noi ___ italiano. (parlare)", ["parliamo", "parlamo", "parlate", "parlano"], 0, "সঠিক উত্তর: noi: -iamo।", "noi -iamo."),
    mcq(U, 2, 'grammar', "-are", "Complete: Loro ___ a Roma. (abitare)", ["abitano", "abitono", "abitate", "abitamo"], 0, "সঠিক উত্তর: loro: -ano।", "loro -ano."),
    mcq(U, 3, 'grammar', "-are", "Complete: Tu ___ casa? (cercare)", ["cerchi", "cerci", "cercii", "cerca"], 0, "-care: i-এর আগে h।", "Add h: cerchi."),
    mcq(U, 4, 'grammar', "-are", "Complete: Tu ___ medicina? (studiare)", ["studi", "studii", "studia", "studiamo"], 0, "-iare: এক i।", "One i: studi."),
    mcq(U, 5, 'vocabulary', "daily life", "\"aspettare\" means:", ["to wait", "to hope", "to listen", "to ask"], 0, "aspettare = অপেক্ষা করা।", "To wait."),
    mcq(U, 6, 'vocabulary', "time", "\"ogni sera\" means:", ["every evening", "one evening", "this evening", "all night"], 0, "ogni = প্রতি।", "Every evening."),
    mcq(U, 7, 'reading', "text", "Read: \"Rahim lavora di giorno e studia la sera. La domenica telefona alla famiglia.\" When does Rahim study?", ["in the evening", "during the day", "on Sunday", "at night"], 0, "সঠিক উত্তর: studia la sera।", "Evening."),
    mcq(U, 8, 'reading', "text", "Same text: what does he do on Sunday?", ["phones his family", "studies", "works", "cooks"], 0, "সঠিক উত্তর: telefona alla famiglia।", "Phones his family."),
  ],
  writing: { id: `${U}-w`, taskBn: "একটি সাধারণ দিনের কথা লিখুন: পাঁচটি -are ক্রিয়া দিয়ে।", taskEn: "Write about a normal day using five -are verbs.", minWords: 25, maxWords: 55, usefulPhrases: ["La mattina lavoro ...", "A pranzo mangio ...", "La sera studio ...", "Ascolto ..."], model: "La mattina lavoro in un negozio. A pranzo mangio con i colleghi. Il pomeriggio compro il pane e aspetto mio figlio a scuola. La sera cucino e studio italiano. Poi telefono a mia madre.", checklist: ["পাঁচটি -are ক্রিয়া", "সঠিক শেষাংশ", "কর্তা বাদ দেওয়া স্বাভাবিকভাবে"] },
  speaking: { id: `${U}-s`, promptIt: "Descrivete cosa fate la sera, poi chiedete a un compagno.", promptBn: "সন্ধ্যায় কী করেন বলুন, তারপর একজন সহপাঠীকে জিজ্ঞেস করুন।", sample: "La sera cucino, mangio con la famiglia e guardo la TV. Studio un'ora. E tu, cosa fai la sera?", checklist: ["তিনটি ক্রিয়া", "একটি প্রশ্ন", "loro-রূপে জোর সঠিক"] },
};
