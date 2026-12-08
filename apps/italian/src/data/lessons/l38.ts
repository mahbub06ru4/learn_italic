import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l38';
export const l38: Lesson = {
  id: U, unit: 38,
  objectives: ["অতীতের কাজ avere + participle দিয়ে বলতে পারব।", "নিয়মিত participle (-ato, -uto, -ito) গঠন করতে পারব।", "ieri, stamattina দিয়ে সময় বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "ieri", "—", "/ˈjɛri/", "ইয়েরি", 'other', "গতকাল", "yesterday", "time", ["Ieri ho lavorato dieci ore.", "গতকাল দশ ঘণ্টা কাজ করেছি।", "Yesterday I worked ten hours."]),
    vocab(U, 2, "stamattina", "—", "/stamatˈtina/", "স্তামাত্তিনা", 'other', "আজ সকালে", "this morning", "time", ["Stamattina ho telefonato a mia madre.", "আজ সকালে মাকে ফোন করেছি।", "This morning I phoned my mother."]),
    vocab(U, 3, "ieri sera", "—", "/ˈjɛri ˈsera/", "ইয়েরি সেরা", 'phrase', "গতকাল সন্ধ্যায়", "last night", "time", ["Ieri sera abbiamo cucinato il biryani.", "গতকাল সন্ধ্যায় আমরা বিরিয়ানি রেঁধেছি।", "Last night we cooked biryani."]),
    vocab(U, 4, "lavorato", "—", "/lavoˈrato/", "লাভোরাতো", 'other', "কাজ করেছে (participle)", "worked", "past", ["Hai lavorato sabato?", "শনিবার কাজ করেছ?", "Did you work on Saturday?"]),
    vocab(U, 5, "mangiato", "—", "/manˈdʒato/", "মানজাতো", 'other', "খেয়েছে (participle)", "eaten", "past", ["Abbiamo mangiato in trattoria.", "আমরা ট্রাতোরিয়ায় খেয়েছি।", "We ate at a trattoria."]),
    vocab(U, 6, "venduto", "—", "/venˈduto/", "ভেন্দুতো", 'other', "বিক্রি করেছে (participle)", "sold", "past", ["Ho venduto la mia bici.", "আমার সাইকেল বিক্রি করেছি।", "I sold my bike."]),
    vocab(U, 7, "dormito", "—", "/dorˈmito/", "দোর্মিতো", 'other', "ঘুমিয়েছে (participle)", "slept", "past", ["Non ho dormito bene.", "ভালো ঘুম হয়নি।", "I did not sleep well."]),
    vocab(U, 8, "capito", "—", "/kaˈpito/", "কাপিতো", 'other', "বুঝেছে (participle)", "understood", "past", ["Hai capito la domanda?", "প্রশ্নটা বুঝেছ?", "Did you understand the question?"]),
    vocab(U, 9, "ricevere", "ricevo, ho ricevuto", "/riˈtʃevere/", "রিচেভেরে", 'verb', "পাওয়া, গ্রহণ করা", "to receive", "communication", ["Ho ricevuto la tua email.", "তোমার ইমেইল পেয়েছি।", "I received your email."]),
    vocab(U, 10, "lo stipendio", "gli stipendi", "/lo stiˈpɛndjo/", "লো স্তিপেন্দিয়ো", 'noun', "বেতন", "salary", "work", ["Ho ricevuto lo stipendio ieri.", "গতকাল বেতন পেয়েছি।", "I got my salary yesterday."]),
    vocab(U, 11, "la settimana scorsa", "—", "/la settiˈmana ˈskorsa/", "লা সেত্তিমানা স্কোর্সা", 'phrase', "গত সপ্তাহ", "last week", "time", ["La settimana scorsa ho cambiato lavoro.", "গত সপ্তাহে চাকরি বদলেছি।", "Last week I changed jobs."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Il passato prossimo con avere", form: "avere (বর্তমান) + participle: ho lavorato, hai lavorato, ha lavorato, abbiamo lavorato, avete lavorato, hanno lavorato", bn: "শেষ হয়ে যাওয়া অতীতের কাজ বোঝাতে passato prossimo। বেশিরভাগ ক্রিয়া avere নেয়। avere-এর রূপ কর্তা অনুযায়ী বদলায়, participle একই থাকে।", en: "The passato prossimo expresses completed past actions. Most verbs use avere + past participle. avere changes with the subject; the participle stays the same.", whenToUse: "Saying what you did.",
      examples: [{ it: "Ieri i miei colleghi hanno lavorato fino a tardi.", bn: "গতকাল আমার সহকর্মীরা অনেক রাত পর্যন্ত কাজ করেছে।", en: "Yesterday my colleagues worked until late.", kind: 'positive' }, { it: "Non ho mangiato a pranzo.", bn: "দুপুরে খাইনি।", en: "I did not eat at lunch.", kind: 'negative' }, { it: "Avete ricevuto il pacco?", bn: "তোমরা পার্সেলটা পেয়েছ?", en: "Did you receive the parcel?", kind: 'question' }],
      commonMistakes: ["Io lavorato (avere দরকার: Ho lavorato)", "Ho lavoro (participle দরকার: lavorato)"] }),
    grammar(U, 2, { name: "Il participio regolare", form: "-are → -ato (parlato), -ere → -uto (venduto, ricevuto), -ire → -ito (dormito, finito, capito); না-বাচক: non + avere + participle", bn: "নিয়মিত participle সহজ: -are → -ato, -ere → -uto, -ire → -ito। non সবসময় avere-এর আগে। অনেক -ere ক্রিয়ার participle অনিয়মিত (পরের পাঠে)।", en: "Regular participles: -are → -ato, -ere → -uto, -ire → -ito. non goes before avere. Many -ere verbs are irregular (next lesson).", whenToUse: "Talking about yesterday.",
      examples: [{ it: "Ho finito il turno e ho pulito la cucina.", bn: "শিফট শেষ করে রান্নাঘর পরিষ্কার করেছি।", en: "I finished the shift and cleaned the kitchen.", kind: 'positive' }, { it: "Scusi, non ho capito.", bn: "মাফ করবেন, বুঝিনি।", en: "Sorry, I did not understand.", kind: 'negative' }, { it: "Hai dormito bene stanotte?", bn: "আজ রাতে ভালো ঘুমিয়েছ?", en: "Did you sleep well last night?", kind: 'question' }],
      commonMistakes: ["ho dormato (হবে dormito)", "Ho non capito (হবে Non ho capito)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "গতকাল কী করলে?", lines: [{ speaker: "Luca", it: "Karim, che cosa hai fatto ieri?", bn: "করিম, গতকাল কী করলে?", en: "Karim, what did you do yesterday?" }, { speaker: "Karim", it: "Ho lavorato fino alle tre, poi ho comprato il riso e ho cucinato.", bn: "তিনটা পর্যন্ত কাজ করেছি, তারপর চাল কিনে রান্না করেছি।", en: "I worked until three, then I bought rice and cooked." }, { speaker: "Luca", it: "E la sera?", bn: "আর সন্ধ্যায়?", en: "And in the evening?" }, { speaker: "Karim", it: "Ho telefonato alla mia famiglia e ho guardato un film.", bn: "পরিবারকে ফোন করেছি আর একটা সিনেমা দেখেছি।", en: "I phoned my family and watched a film." }] },
    { id: 'd2', title: "বেতন", lines: [{ speaker: "Ali", it: "Rahim, hai ricevuto lo stipendio?", bn: "রহিম, বেতন পেয়েছ?", en: "Rahim, have you got your salary?" }, { speaker: "Rahim", it: "Sì, ieri. Ho già pagato l'affitto.", bn: "হ্যাঁ, গতকাল। ভাড়া দিয়ে দিয়েছি।", en: "Yes, yesterday. I have already paid the rent." }, { speaker: "Ali", it: "Io non ho ricevuto niente!", bn: "আমি কিছুই পাইনি!", en: "I have not received anything!" }, { speaker: "Rahim", it: "Hai parlato con l'ufficio del personale?", bn: "পার্সোনেল অফিসে কথা বলেছ?", en: "Have you spoken to the HR office?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "passato", "Io ___ lavorato.", ["ho", "sono", "hai", "ha"], 0, "সঠিক উত্তর: avere: io ho।", "ho."),
    mcq(U, 2, 'grammar', "passato", "Noi ___ mangiato.", ["abbiamo", "avete", "hanno", "siamo"], 0, "সঠিক উত্তর: noi: abbiamo।", "abbiamo."),
    mcq(U, 3, 'grammar', "participle", "dormire → ___", ["dormito", "dormato", "dormuto", "dormito no"], 0, "সঠিক উত্তর: -ire → -ito।", "dormito."),
    mcq(U, 4, 'grammar', "participle", "ricevere → ___", ["ricevuto", "ricevito", "ricevato", "ricevesto"], 0, "সঠিক উত্তর: -ere → -uto।", "ricevuto."),
    mcq(U, 5, 'grammar', "negation", "Correct:", ["Non ho capito.", "Ho non capito.", "Ho capito non.", "Non capito ho."], 0, "সঠিক উত্তর: non + avere + participle।", "Non ho capito."),
    mcq(U, 6, 'vocabulary', "time", "\"stamattina\" means:", ["this morning", "tomorrow morning", "yesterday morning", "every morning"], 0, "stamattina = আজ সকালে।", "This morning."),
    mcq(U, 7, 'reading', "message", "Read: \"Ho ricevuto il tuo messaggio. Ho parlato con il capo: domani non lavori!\" What happened?", ["the writer spoke to the boss", "the boss called", "the writer lost the message", "nothing"], 0, "সঠিক উত্তর: Ho parlato con il capo।", "Spoke to the boss."),
    mcq(U, 8, 'reading', "message", "Same message: what is the news?", ["you do not work tomorrow", "you work tomorrow", "you are fired", "the boss is ill"], 0, "সঠিক উত্তর: domani non lavori।", "Day off tomorrow."),
  ],
  writing: { id: `${U}-w`, taskBn: "ডায়েরিতে গতকালের কথা লিখুন: কমপক্ষে ছয়টি কাজ, avere দিয়ে passato prossimo।", taskEn: "Write a diary entry about yesterday: at least six actions in the passato prossimo with avere.", minWords: 35, maxWords: 70, usefulPhrases: ["Ieri mattina ho ...", "Poi ho ...", "Il pomeriggio ...", "Ieri sera ..."], model: "Ieri mattina ho lavorato in magazzino dalle sei alle due. A pranzo ho mangiato un panino. Il pomeriggio ho dormito un'ora e poi ho studiato l'italiano. Ieri sera ho cucinato il riso con il pollo e ho telefonato a mia moglie. Ho guardato la TV e ho finito il libro.", checklist: ["ছয়টি কাজ", "avere-এর রূপ সঠিক", "participle সঠিক"] },
  speaking: { id: `${U}-s`, promptIt: "Raccontate che cosa avete fatto ieri, dalla mattina alla sera.", promptBn: "গতকাল সকাল থেকে রাত পর্যন্ত কী করেছেন বলুন।", sample: "Ieri ho lavorato tutto il giorno. A pranzo ho mangiato con i colleghi. La sera ho cucinato e ho guardato un film.", checklist: ["ho + participle", "সময়ের শব্দ", "কমপক্ষে চারটি কাজ"] },
};
