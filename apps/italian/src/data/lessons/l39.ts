import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l39';
export const l39: Lesson = {
  id: U, unit: 39,
  objectives: ["essere + participle দিয়ে অতীত বলতে পারব।", "participle-এর লিঙ্গ-বচন মিলাতে পারব।", "কোথায় গিয়েছি ও কবে পৌঁছেছি বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "andato", "andata, andati, andate", "/anˈdato/", "আন্দাতো", 'other', "গিয়েছে (participle)", "gone", "past", ["Sono andato a Roma in treno.", "আমি ট্রেনে রোমে গিয়েছি।", "I went to Rome by train."]),
    vocab(U, 2, "arrivare", "arrivo, sono arrivato", "/arriˈvare/", "আর্রিভারে", 'verb', "পৌঁছানো", "to arrive", "travel", ["Sono arrivata in Italia nel 2022.", "আমি ২০২২ সালে ইতালিতে এসেছি।", "I arrived in Italy in 2022."]),
    vocab(U, 3, "tornato", "tornata, tornati, tornate", "/torˈnato/", "তোর্নাতো", 'other', "ফিরেছে (participle)", "returned", "past", ["Mio fratello è tornato in Bangladesh.", "আমার ভাই বাংলাদেশে ফিরে গেছে।", "My brother went back to Bangladesh."]),
    vocab(U, 4, "uscito", "uscita, usciti, uscite", "/uʃˈʃito/", "উশ্‌শিতো", 'other', "বের হয়েছে (participle)", "gone out", "past", ["Siamo usciti alle otto.", "আমরা আটটায় বের হয়েছি।", "We went out at eight."]),
    vocab(U, 5, "partito", "partita, partiti, partite", "/parˈtito/", "পার্তিতো", 'other', "রওনা দিয়েছে (participle)", "left", "past", ["Il treno è partito in ritardo.", "ট্রেন দেরিতে ছেড়েছে।", "The train left late."]),
    vocab(U, 6, "venuto", "venuta, venuti, venute", "/veˈnuto/", "ভেনুতো", 'other', "এসেছে (participle)", "come", "past", ["Sara non è venuta alla festa.", "সারা পার্টিতে আসেনি।", "Sara did not come to the party."]),
    vocab(U, 7, "stato", "stata, stati, state", "/ˈstato/", "স্তাতো", 'other', "ছিল (essere/stare-এর participle)", "been", "past", ["Sei mai stato a Venezia?", "কখনো ভেনিসে গিয়েছ?", "Have you ever been to Venice?"]),
    vocab(U, 8, "nato", "nata, nati, nate", "/ˈnato/", "নাতো", 'other', "জন্মেছে (participle)", "born", "past", ["Sono nato a Sylhet nel 1995.", "আমি ১৯৯৫ সালে সিলেটে জন্মেছি।", "I was born in Sylhet in 1995."]),
    vocab(U, 9, "restare", "resto, sono restato", "/resˈtare/", "রেস্তারে", 'verb', "থেকে যাওয়া", "to stay", "travel", ["Siamo restati a casa.", "আমরা বাড়িতে থেকে গেছি।", "We stayed at home."]),
    vocab(U, 10, "fa", "—", "/fa/", "ফা", 'other', "আগে (সময়)", "ago", "time", ["Sono arrivato tre anni fa.", "তিন বছর আগে এসেছি।", "I arrived three years ago."]),
    vocab(U, 11, "scorso", "scorsa, scorsi, scorse", "/ˈskorso/", "স্কোর্সো", 'adjective', "গত", "last", "time", ["L'anno scorso sono andato in Bangladesh.", "গত বছর বাংলাদেশে গিয়েছিলাম।", "Last year I went to Bangladesh."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il passato prossimo con essere", form: "essere + participle: sono andato/a, sei andato/a, è andato/a, siamo andati/e, siete andati/e, sono andati/e", bn: "চলাচল (andare, venire, arrivare, partire, uscire, tornare), অবস্থান (stare, restare), পরিবর্তন (nascere, diventare) এবং সব প্রতিফলক ক্রিয়া essere নেয়।", en: "Verbs of movement, staying and change, and all reflexive verbs, use essere.", whenToUse: "Travel, arrivals, life events.",
      examples: [{ it: "I miei genitori sono venuti in Italia a luglio.", bn: "আমার বাবা-মা জুলাইতে ইতালিতে এসেছেন।", en: "My parents came to Italy in July.", kind: 'positive' }, { it: "Ieri non sono uscito, sono restato a casa.", bn: "গতকাল বের হইনি, বাড়িতে থেকেছি।", en: "Yesterday I did not go out, I stayed at home.", kind: 'negative' }, { it: "Quando sei arrivata?", bn: "তুমি কবে এসেছ?", en: "When did you arrive?", kind: 'question' }],
      commonMistakes: ["Ho andato (হবে Sono andato)", "Ho arrivato (হবে Sono arrivato)"] }),
    grammar(U, 2, { name: "L'accordo del participio", form: "essere-এর সাথে participle কর্তার লিঙ্গ-বচন মানে: Karim è andato, Nadia è andata, Karim e Ali sono andati, Nadia e Sumi sono andate", bn: "avere-এর সাথে participle বদলায় না, কিন্তু essere-এর সাথে বিশেষণের মতো বদলায় (-o, -a, -i, -e)। নারী নিজের কথা বললে: Sono arrivata।", en: "With essere the participle agrees with the subject like an adjective (-o, -a, -i, -e). A woman says: Sono arrivata.", whenToUse: "Talking about yourself and others.",
      examples: [{ it: "Nadia è nata a Dhaka e Karim è nato a Comilla.", bn: "নাদিয়া ঢাকায় আর করিম কুমিল্লায় জন্মেছে।", en: "Nadia was born in Dhaka and Karim in Comilla.", kind: 'positive' }, { it: "Le mie sorelle non sono venute.", bn: "আমার বোনেরা আসেনি।", en: "My sisters did not come.", kind: 'negative' }, { it: "Siete arrivati in ritardo?", bn: "তোমরা কি দেরিতে পৌঁছেছ?", en: "Did you arrive late?", kind: 'question' }],
      commonMistakes: ["Nadia è andato (হবে andata)", "Siamo arrivato (হবে arrivati / arrivate)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ইতালিতে আসা", lines: [{ speaker: "Insegnante", it: "Nadia, quando sei arrivata in Italia?", bn: "নাদিয়া, তুমি কবে ইতালিতে এসেছ?", en: "Nadia, when did you arrive in Italy?" }, { speaker: "Nadia", it: "Sono arrivata due anni fa, con il ricongiungimento familiare.", bn: "দুই বছর আগে, পারিবারিক পুনর্মিলনের মাধ্যমে এসেছি।", en: "I arrived two years ago, through family reunification." }, { speaker: "Insegnante", it: "E tuo marito?", bn: "আর তোমার স্বামী?", en: "And your husband?" }, { speaker: "Nadia", it: "Lui è venuto nel 2018. È partito da solo e poi sono venuta io.", bn: "সে ২০১৮ সালে এসেছে। একা এসেছিল, পরে আমি এলাম।", en: "He came in 2018. He left alone and then I came." }] },
    { id: 'd2', title: "সপ্তাহান্ত", lines: [{ speaker: "Luca", it: "Karim, sei andato a Venezia sabato?", bn: "করিম, শনিবার ভেনিসে গিয়েছিলে?", en: "Karim, did you go to Venice on Saturday?" }, { speaker: "Karim", it: "No, sono restato a casa. Sono stato male.", bn: "না, বাড়িতে ছিলাম। অসুস্থ ছিলাম।", en: "No, I stayed at home. I was ill." }, { speaker: "Luca", it: "Mi dispiace! E Ali?", bn: "দুঃখিত! আর আলী?", en: "I am sorry! And Ali?" }, { speaker: "Karim", it: "Lui è andato con sua moglie. Sono tornati domenica sera.", bn: "সে স্ত্রীকে নিয়ে গেছে। রবিবার সন্ধ্যায় ফিরেছে।", en: "He went with his wife. They came back on Sunday evening." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "essere", "Io ___ andato al mercato.", ["sono", "ho", "è", "sei"], 0, "চলাচল: essere।", "essere."),
    mcq(U, 2, 'grammar', "agreement", "Nadia è ___ ieri.", ["arrivata", "arrivato", "arrivati", "arrivate"], 0, "নারী একবচন: -a।", "-a."),
    mcq(U, 3, 'grammar', "agreement", "Karim e Ali sono ___.", ["partiti", "partito", "partite", "partita"], 0, "পুরুষ বহুবচন: -i।", "-i."),
    mcq(U, 4, 'grammar', "auxiliary", "Which uses avere?", ["mangiare", "andare", "arrivare", "uscire"], 0, "mangiare চলাচল নয়: avere।", "mangiare."),
    mcq(U, 5, 'vocabulary', "time", "\"tre anni fa\" means:", ["three years ago", "in three years", "for three years", "every three years"], 0, "fa = আগে।", "Ago."),
    mcq(U, 6, 'vocabulary', "past", "\"Sono nato a Sylhet\" means:", ["I was born in Sylhet", "I live in Sylhet", "I went to Sylhet", "I am from Sylhet now"], 0, "nato = জন্মেছে।", "Born."),
    mcq(U, 7, 'reading', "text", "Read: \"Rahim è arrivato a Milano nel 2020. L'anno scorso è venuta anche sua moglie.\" Who came last year?", ["his wife", "Rahim", "his brother", "his children"], 0, "সঠিক উত্তর: è venuta anche sua moglie।", "His wife."),
    mcq(U, 8, 'reading', "text", "Same text: when did Rahim arrive?", ["2020", "last year", "2022", "two years ago"], 0, "সঠিক উত্তর: nel 2020।", "2020."),
  ],
  writing: { id: `${U}-w`, taskBn: "ইতালিতে আসার গল্প লিখুন: কবে, কোথা থেকে, কার সাথে, প্রথমে কোথায় গিয়েছিলেন।", taskEn: "Write about how you came to Italy: when, from where, with whom, where you went first.", minWords: 35, maxWords: 70, usefulPhrases: ["Sono nato/a a ...", "Sono partito/a da ...", "Sono arrivato/a ...", "Poi sono andato/a ..."], model: "Sono nato a Noakhali nel 1993. Sono partito da Dhaka cinque anni fa con il visto per lavoro. Sono arrivato a Roma e sono restato da mio cugino per un mese. Poi sono andato a Latina per lavorare in agricoltura. L'anno scorso è venuta anche mia moglie.", checklist: ["essere-সহ ক্রিয়া", "participle-এর মিল", "fa / scorso"] },
  speaking: { id: `${U}-s`, promptIt: "Raccontate un viaggio: dove siete andati, quando siete partiti e tornati.", promptBn: "একটা ভ্রমণের গল্প বলুন: কোথায় গিয়েছিলেন, কবে রওনা দিয়েছিলেন ও ফিরেছিলেন।", sample: "Il mese scorso sono andata a Napoli con mio marito. Siamo partiti sabato mattina e siamo tornati domenica sera. Siamo stati da amici.", checklist: ["essere + participle", "মিল সঠিক", "সময়ের শব্দ"] },
};
