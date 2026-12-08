import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l22';
export const l22: Lesson = {
  id: U, unit: 22,
  objectives: ["একটি সাধারণ দিনের বর্ণনা দিতে পারব।", "ক্রম বোঝাতে prima, poi, dopo ব্যবহার করতে পারব।", "কতবার করি বলতে পারব (sempre, spesso, mai)।"],
  vocabulary: [
    vocab(U, 1, "la colazione", "le colazioni", "/la kolatˈtsjone/", "লা কোলাৎসিয়োনে", 'noun', "নাশতা", "breakfast", "food", ["Faccio colazione alle sei.", "আমি ছয়টায় নাশতা করি।", "I have breakfast at six."]),
    vocab(U, 2, "il pranzo", "i pranzi", "/il ˈprandzo/", "ইল প্রান্দ্‌জো", 'noun', "দুপুরের খাবার", "lunch", "food", ["Il pranzo è all'una.", "দুপুরের খাবার একটায়।", "Lunch is at one."]),
    vocab(U, 3, "la cena", "le cene", "/la ˈtʃena/", "লা চেনা", 'noun', "রাতের খাবার", "dinner", "food", ["La cena è pronta!", "রাতের খাবার তৈরি!", "Dinner is ready!"]),
    vocab(U, 4, "il pomeriggio", "i pomeriggi", "/il pomeˈriddʒo/", "ইল পোমেরিজ্জো", 'noun', "বিকেল", "afternoon", "time", ["Il pomeriggio vado al corso.", "বিকেলে আমি কোর্সে যাই।", "In the afternoon I go to the course."]),
    vocab(U, 5, "la sera", "le sere", "/la ˈsera/", "লা সেরা", 'noun', "সন্ধ্যা", "evening", "time", ["La sera sono stanco.", "সন্ধ্যায় আমি ক্লান্ত।", "In the evening I am tired."]),
    vocab(U, 6, "prima", "—", "/ˈprima/", "প্রিমা", 'other', "আগে, প্রথমে", "first, before", "time", ["Prima mangio, poi studio.", "আগে খাই, তারপর পড়ি।", "First I eat, then I study."]),
    vocab(U, 7, "poi", "—", "/ˈpɔi/", "পোই", 'other', "তারপর", "then", "time", ["Poi vado a dormire.", "তারপর ঘুমাতে যাই।", "Then I go to sleep."]),
    vocab(U, 8, "sempre", "—", "/ˈsɛmpre/", "সেমপ্রে", 'other', "সবসময়", "always", "frequency", ["Arrivo sempre puntuale.", "আমি সবসময় সময়মতো পৌঁছাই।", "I always arrive on time."]),
    vocab(U, 9, "spesso", "—", "/ˈspesso/", "স্পেস্‌সো", 'other', "প্রায়ই", "often", "frequency", ["Spesso cucino il riso.", "প্রায়ই ভাত রান্না করি।", "I often cook rice."]),
    vocab(U, 10, "qualche volta", "—", "/ˈkwalke ˈvɔlta/", "কুয়ালকে ভোলতা", 'phrase', "মাঝে মাঝে", "sometimes", "frequency", ["Qualche volta mangio fuori.", "মাঝে মাঝে বাইরে খাই।", "Sometimes I eat out."]),
    vocab(U, 11, "tornare", "torno, sono tornato", "/torˈnare/", "তোর্নারে", 'verb', "ফেরা", "to return", "daily life", ["Torno a casa alle sette.", "আমি সাতটায় বাড়ি ফিরি।", "I come home at seven."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Ripasso del presente", form: "-are: lavoro, lavori, lavora...; -ere: prendo, prendi, prende...; -ire: dormo / finisco...; অনিয়মিত: faccio, vado, vengo, sono, ho", bn: "দিনের বর্ণনায় বর্তমান কাল ব্যবহার হয়। নিয়মিত তিন ধরন ও অনিয়মিত ক্রিয়া একসাথে অভ্যাস করুন। ইতালিয়ানে বর্তমান কাল দিয়ে নিকট ভবিষ্যৎও বোঝানো যায়: Domani lavoro।", en: "Describe routines with the present tense. Practise all three regular groups and the irregular verbs together. The present can also express the near future: Domani lavoro.", whenToUse: "Describing habits.",
      examples: [{ it: "Mio marito lavora, io studio e i bambini vanno a scuola.", bn: "আমার স্বামী কাজ করে, আমি পড়ি, আর বাচ্চারা স্কুলে যায়।", en: "My husband works, I study and the children go to school.", kind: 'positive' }, { it: "La domenica non facciamo niente.", bn: "রবিবার আমরা কিছুই করি না।", en: "On Sundays we do nothing.", kind: 'negative' }, { it: "A che ora torni a casa?", bn: "কয়টায় বাড়ি ফেরো?", en: "What time do you come home?", kind: 'question' }],
      commonMistakes: ["lui lavori (হবে lui lavora)", "noi facciamo-কে noi faciamo লেখা"] }),
    grammar(U, 2, { name: "Espressioni di tempo e frequenza", form: "ক্রম: prima, poi, dopo, alla fine; কতবার: sempre, spesso, qualche volta, raramente, non ... mai", bn: "prima, poi, dopo দিয়ে কাজের ক্রম বলুন। কতবার: sempre (সবসময়) > spesso (প্রায়ই) > qualche volta (মাঝে মাঝে) > raramente (কদাচিৎ) > non ... mai (কখনো না)। সাধারণত ক্রিয়ার পরে বসে: Mangio spesso fuori।", en: "Use prima, poi, dopo for sequence. Frequency: sempre > spesso > qualche volta > raramente > non ... mai, usually after the verb.", whenToUse: "Routines and habits.",
      examples: [{ it: "Prima faccio la doccia, poi faccio colazione.", bn: "প্রথমে গোসল, তারপর নাশতা।", en: "First I shower, then I have breakfast.", kind: 'positive' }, { it: "Non arrivo mai in ritardo.", bn: "আমি কখনো দেরি করি না।", en: "I am never late.", kind: 'negative' }, { it: "Mangi spesso al ristorante?", bn: "তুমি কি প্রায়ই রেস্তোরাঁয় খাও?", en: "Do you often eat at restaurants?", kind: 'question' }],
      commonMistakes: ["Mai mangio carne (হবে Non mangio mai carne)", "dopo-কে বাক্যের শুরুতে ব্যবহার ঠিক আছে, কিন্তু poi বেশি স্বাভাবিক"] }),
  ],
  dialogues: [
    { id: 'd1', title: "আমার দিন", lines: [{ speaker: "Luca", it: "Com'è la tua giornata, Karim?", bn: "তোমার দিন কেমন কাটে, করিম?", en: "What is your day like, Karim?" }, { speaker: "Karim", it: "Mi sveglio alle cinque. Prima prego, poi faccio colazione.", bn: "পাঁচটায় উঠি। প্রথমে নামাজ পড়ি, তারপর নাশতা।", en: "I wake up at five. First I pray, then I have breakfast." }, { speaker: "Luca", it: "E poi?", bn: "তারপর?", en: "And then?" }, { speaker: "Karim", it: "Alle sei e mezza prendo l'autobus. Lavoro fino alle tre e torno a casa alle quattro.", bn: "সাড়ে ছয়টায় বাস ধরি। তিনটা পর্যন্ত কাজ করি, চারটায় বাড়ি ফিরি।", en: "At half past six I take the bus. I work until three and get home at four." }] },
    { id: 'd2', title: "সন্ধ্যা", lines: [{ speaker: "Sara", it: "Nadia, cucini sempre tu?", bn: "নাদিয়া, সবসময় তুমিই রান্না করো?", en: "Nadia, do you always cook?" }, { speaker: "Nadia", it: "Spesso io, ma qualche volta cucina mio marito.", bn: "প্রায়ই আমি, তবে মাঝে মাঝে আমার স্বামী রাঁধে।", en: "Usually me, but sometimes my husband cooks." }, { speaker: "Sara", it: "E dopo cena?", bn: "আর রাতের খাবারের পরে?", en: "And after dinner?" }, { speaker: "Nadia", it: "Dopo cena studio un po' e poi guardo la TV.", bn: "খাবারের পরে একটু পড়ি, তারপর টিভি দেখি।", en: "After dinner I study a bit and then watch TV." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "present", "Lui ___ a casa alle sette. (tornare)", ["torna", "torni", "torno", "tornano"], 0, "সঠিক উত্তর: lui: -a।", "lui torna."),
    mcq(U, 2, 'grammar', "frequency", "Correct:", ["Non mangio mai carne.", "Mai mangio carne.", "Mangio mai carne.", "Non mai mangio carne."], 0, "non + ক্রিয়া + mai।", "non ... mai."),
    mcq(U, 3, 'grammar', "sequence", "___ faccio colazione, poi vado al lavoro.", ["Prima", "Poi", "Mai", "Sempre"], 0, "ক্রমের শুরু: prima।", "Prima."),
    mcq(U, 4, 'vocabulary', "frequency", "Order from most to least:", ["sempre, spesso, qualche volta, mai", "spesso, sempre, mai, qualche volta", "mai, spesso, sempre, qualche volta", "qualche volta, sempre, spesso, mai"], 0, "সবসময় > প্রায়ই > মাঝে মাঝে > কখনো না।", "Always > often > sometimes > never."),
    mcq(U, 5, 'vocabulary', "food", "\"il pranzo\" is:", ["lunch", "breakfast", "dinner", "a snack"], 0, "pranzo = দুপুরের খাবার।", "Lunch."),
    mcq(U, 6, 'vocabulary', "time", "\"il pomeriggio\" is:", ["the afternoon", "the morning", "the evening", "midday"], 0, "pomeriggio = বিকেল।", "Afternoon."),
    mcq(U, 7, 'reading', "text", "Read: \"Sumi si sveglia alle sei. Prima porta la figlia a scuola, poi va al lavoro. Torna alle cinque.\" What does Sumi do first?", ["takes her daughter to school", "goes to work", "comes home", "has lunch"], 0, "সঠিক উত্তর: Prima porta la figlia a scuola।", "School run first."),
    mcq(U, 8, 'reading', "text", "Same text: when does she come home?", ["at five", "at six", "at four", "at one"], 0, "সঠিক উত্তর: Torna alle cinque।", "At five."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনার একটি সাধারণ দিনের বর্ণনা লিখুন (prima, poi, dopo এবং sempre/spesso ব্যবহার করে)।", taskEn: "Describe your normal day (use prima, poi, dopo and sempre/spesso).", minWords: 35, maxWords: 70, usefulPhrases: ["La mattina ...", "Prima ...", "Poi ...", "Dopo cena ..."], model: "La mattina mi sveglio alle sei. Prima faccio la doccia, poi faccio colazione con il tè. Alle sette prendo l'autobus e lavoro in un magazzino fino alle due. Il pomeriggio studio italiano. Dopo cena telefono spesso alla mia famiglia. Vado sempre a dormire alle dieci e mezza.", checklist: ["সময়ের ক্রম", "কমপক্ষে দুটি কতবারের শব্দ", "বর্তমান কাল সঠিক"] },
  speaking: { id: `${U}-s`, promptIt: "Raccontate la vostra giornata dalla mattina alla sera in otto frasi.", promptBn: "সকাল থেকে সন্ধ্যা পর্যন্ত আপনার দিন আটটি বাক্যে বলুন।", sample: "Mi sveglio alle sei. Faccio colazione. Poi vado al lavoro in autobus. A mezzogiorno mangio con i colleghi. Torno a casa alle cinque. Cucino la cena. Dopo cena studio. Vado a dormire alle undici.", checklist: ["সময় উল্লেখ", "prima / poi / dopo", "সাবলীলতা"] },
};
