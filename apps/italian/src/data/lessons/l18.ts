import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l18';
export const l18: Lesson = {
  id: U, unit: 18,
  objectives: ["fare, andare, venire বর্তমান কালে ব্যবহার করতে পারব।", "কোথায় যাই বলতে পারব (andare a / in)।", "কোথা থেকে আসি বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "fare", "faccio, fai, fa, facciamo, fate, fanno", "/ˈfare/", "ফারে", 'verb', "করা", "to do, make", "daily life", ["Che cosa fai stasera?", "আজ সন্ধ্যায় কী করছ?", "What are you doing tonight?"]),
    vocab(U, 2, "andare", "vado, vai, va, andiamo, andate, vanno", "/anˈdare/", "আন্দারে", 'verb', "যাওয়া", "to go", "places", ["Vado al lavoro in bici.", "আমি সাইকেলে কাজে যাই।", "I go to work by bike."]),
    vocab(U, 3, "venire", "vengo, vieni, viene, veniamo, venite, vengono", "/veˈnire/", "ভেনিরে", 'verb', "আসা", "to come", "places", ["Vieni a cena da noi?", "আমাদের বাসায় রাতের খাবারে আসবে?", "Will you come to dinner at ours?"]),
    vocab(U, 4, "la spesa", "le spese", "/la ˈspesa/", "লা স্পেসা", 'noun', "বাজার, কেনাকাটা", "shopping (groceries)", "shopping", ["Facciamo la spesa il sabato.", "আমরা শনিবার বাজার করি।", "We do the shopping on Saturdays."]),
    vocab(U, 5, "la scuola", "le scuole", "/la ˈskwɔla/", "লা স্কুয়োলা", 'noun', "স্কুল", "school", "places", ["Mia figlia va a scuola a piedi.", "আমার মেয়ে হেঁটে স্কুলে যায়।", "My daughter walks to school."]),
    vocab(U, 6, "la moschea", "le moschee", "/la mosˈkɛa/", "লা মস্কেয়া", 'noun', "মসজিদ", "mosque", "places", ["Il venerdì andiamo in moschea.", "শুক্রবার আমরা মসজিদে যাই।", "On Fridays we go to the mosque."]),
    vocab(U, 7, "la banca", "le banche", "/la ˈbaŋka/", "লা বাংকা", 'noun', "ব্যাংক", "bank", "places", ["Vado in banca domani.", "কাল আমি ব্যাংকে যাব।", "I am going to the bank tomorrow."]),
    vocab(U, 8, "la stazione", "le stazioni", "/la statˈtsjone/", "লা স্তাৎসিয়োনে", 'noun', "স্টেশন", "station", "places", ["La stazione è lontana.", "স্টেশন অনেক দূরে।", "The station is far away."]),
    vocab(U, 9, "a piedi", "—", "/a ˈpjɛdi/", "আ পিয়েদি", 'phrase', "হেঁটে", "on foot", "transport", ["Vado a piedi, è vicino.", "হেঁটে যাই, কাছেই।", "I walk, it is near."]),
    vocab(U, 10, "la doccia", "le docce", "/la ˈdottʃa/", "লা দোচ্চা", 'noun', "শাওয়ার", "shower", "home", ["Faccio la doccia la mattina.", "আমি সকালে গোসল করি।", "I shower in the morning."]),
    vocab(U, 11, "il corso", "i corsi", "/il ˈkorso/", "ইল কোর্সো", 'noun', "কোর্স", "course", "education", ["Il corso di italiano è gratuito.", "ইতালিয়ান কোর্সটি বিনামূল্যে।", "The Italian course is free."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Fare, andare, venire", form: "fare: faccio, fai, fa, facciamo, fate, fanno; andare: vado, vai, va, andiamo, andate, vanno; venire: vengo, vieni, viene, veniamo, venite, vengono", bn: "এই তিনটি অনিয়মিত, মুখস্থ করতে হবে। fare দিয়ে অনেক বাঁধা কথা: fare la spesa (বাজার করা), fare la doccia (গোসল করা), fare colazione (নাশতা করা)।", en: "These three are irregular and must be memorised. fare is used in many set phrases: fare la spesa, fare la doccia, fare colazione.", whenToUse: "Daily actions and movement.",
      examples: [{ it: "I miei figli vanno a scuola e io vado al lavoro.", bn: "আমার ছেলেমেয়েরা স্কুলে যায় আর আমি কাজে যাই।", en: "My children go to school and I go to work.", kind: 'positive' }, { it: "Stasera non vengo, sono stanco.", bn: "আজ সন্ধ্যায় আসছি না, ক্লান্ত।", en: "I am not coming tonight, I am tired.", kind: 'negative' }, { it: "Che cosa fate domenica?", bn: "তোমরা রবিবার কী করছ?", en: "What are you doing on Sunday?", kind: 'question' }],
      commonMistakes: ["io fo / io faco (হবে faccio)", "loro andano (হবে vanno)"] }),
    grammar(U, 2, { name: "Andare a / in, venire da", form: "andare a + শহর / ক্রিয়া (a Roma, a casa, a scuola, a lavorare); andare in + দেশ / অনেক জায়গা (in Italia, in banca, in moschea, in ufficio); venire da + জায়গা (vengo da Dhaka)", bn: "শহরের আগে a, দেশের আগে in। কিছু জায়গা in নেয় (in banca, in farmacia, in ufficio), কিছু a নেয় (a scuola, a casa, a teatro)। এগুলো মুখস্থ করুন। কোথা থেকে আসা: venire da।", en: "a before cities and some places (a scuola, a casa); in before countries and many places (in banca, in ufficio). Where from: venire da.", whenToUse: "Moving around, travel.",
      examples: [{ it: "Andiamo in Bangladesh ad agosto.", bn: "আমরা আগস্টে বাংলাদেশে যাচ্ছি।", en: "We are going to Bangladesh in August.", kind: 'positive' }, { it: "Non vado a Milano, vado in ufficio.", bn: "আমি মিলানে যাচ্ছি না, অফিসে যাচ্ছি।", en: "I am not going to Milan, I am going to the office.", kind: 'negative' }, { it: "Da dove vieni?", bn: "তুমি কোথা থেকে আসছ?", en: "Where do you come from?", kind: 'question' }],
      commonMistakes: ["vado in Roma (হবে a Roma)", "vado a Italia (হবে in Italia)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "শনিবারের পরিকল্পনা", lines: [{ speaker: "Sara", it: "Nadia, che cosa fai sabato?", bn: "নাদিয়া, শনিবার কী করছ?", en: "Nadia, what are you doing on Saturday?" }, { speaker: "Nadia", it: "La mattina faccio la spesa, poi vado in banca.", bn: "সকালে বাজার করি, তারপর ব্যাংকে যাই।", en: "In the morning I do the shopping, then I go to the bank." }, { speaker: "Sara", it: "E la sera? Vieni al cinema con noi?", bn: "আর সন্ধ্যায়? আমাদের সাথে সিনেমায় আসবে?", en: "And in the evening? Will you come to the cinema with us?" }, { speaker: "Nadia", it: "Sì, vengo volentieri!", bn: "হ্যাঁ, সানন্দে আসব!", en: "Yes, I would love to come!" }] },
    { id: 'd2', title: "পথে দেখা", lines: [{ speaker: "Luca", it: "Ciao Karim! Dove vai?", bn: "হাই করিম! কোথায় যাচ্ছ?", en: "Hi Karim! Where are you going?" }, { speaker: "Karim", it: "Vado in moschea. Oggi è venerdì.", bn: "মসজিদে যাচ্ছি। আজ শুক্রবার।", en: "I am going to the mosque. It is Friday today." }, { speaker: "Luca", it: "Vai a piedi?", bn: "হেঁটে যাচ্ছ?", en: "Are you walking?" }, { speaker: "Karim", it: "Sì, è vicino. E tu, da dove vieni?", bn: "হ্যাঁ, কাছেই। আর তুমি কোথা থেকে আসছ?", en: "Yes, it is close. And where are you coming from?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "fare", "Complete: Io ___ la spesa.", ["faccio", "fo", "faco", "fa"], 0, "সঠিক উত্তর: fare: io faccio।", "faccio."),
    mcq(U, 2, 'grammar', "andare", "Complete: Loro ___ a scuola.", ["vanno", "andano", "vano", "vadono"], 0, "সঠিক উত্তর: andare: loro vanno।", "vanno."),
    mcq(U, 3, 'grammar', "venire", "Complete: Tu ___ alla festa?", ["vieni", "veni", "vengi", "viene"], 0, "সঠিক উত্তর: venire: tu vieni।", "vieni."),
    mcq(U, 4, 'grammar', "prepositions", "Vado ___ Roma.", ["a", "in", "da", "di"], 0, "শহরের আগে a।", "a + city."),
    mcq(U, 5, 'grammar', "prepositions", "Andiamo ___ Italia.", ["in", "a", "da", "nel"], 0, "দেশের আগে in।", "in + country."),
    mcq(U, 6, 'vocabulary', "fare", "\"fare la doccia\" means:", ["to take a shower", "to do the shopping", "to cook", "to clean the bathroom"], 0, "doccia = শাওয়ার।", "Shower."),
    mcq(U, 7, 'reading', "message", "Read: \"Stasera non vengo a cena, faccio il turno di notte. Lia\" Why is Lia not coming?", ["she works the night shift", "she is ill", "she is travelling", "she is studying"], 0, "turno di notte = রাতের শিফট।", "Night shift."),
    mcq(U, 8, 'reading', "message", "Same message: what is Lia missing?", ["dinner", "lunch", "a class", "the bus"], 0, "cena = রাতের খাবার।", "Dinner."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন বন্ধুকে আপনার সপ্তাহান্তের পরিকল্পনা লিখুন: কোথায় যাবেন, কী করবেন, তাকে আসতে বলুন।", taskEn: "Write to a friend about your weekend: where you are going, what you are doing, and invite them.", minWords: 25, maxWords: 55, usefulPhrases: ["Sabato faccio ...", "Vado a / in ...", "Domenica ...", "Vieni con me?"], model: "Ciao Sara!\nSabato mattina faccio la spesa e poi vado in banca. Il pomeriggio vado a Verona da mio cugino. Domenica facciamo un picnic al parco. Vieni con noi?\nRahim", checklist: ["fare, andare, venire", "a / in সঠিক", "আমন্ত্রণ"] },
  speaking: { id: `${U}-s`, promptIt: "Dite dove andate durante la settimana e come (a piedi, in autobus...).", promptBn: "সপ্তাহে কোথায় কোথায় যান এবং কীভাবে (হেঁটে, বাসে...) বলুন।", sample: "Il lunedì vado al lavoro in autobus. Il venerdì vado in moschea a piedi. Il sabato faccio la spesa al supermercato.", checklist: ["andare সঠিক রূপ", "a / in", "যাতায়াতের উপায়"] },
};
