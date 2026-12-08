import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l45';
export const l45: Lesson = {
  id: U, unit: 45,
  objectives: ["আবহাওয়া নিয়ে কথা বলতে পারব।", "fa caldo / freddo, piove ব্যবহার করতে পারব।", "ঋতুর নাম ও in estate ধরনের প্রকাশ ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "il tempo", "—", "/il ˈtɛmpo/", "ইল তেম্পো", 'noun', "আবহাওয়া / সময়", "weather, time", "weather", ["Che tempo fa oggi?", "আজ আবহাওয়া কেমন?", "What is the weather like today?"]),
    vocab(U, 2, "piovere", "piove, è piovuto", "/ˈpjɔvere/", "পিয়োভেরে", 'verb', "বৃষ্টি হওয়া", "to rain", "weather", ["Oggi piove molto.", "আজ খুব বৃষ্টি হচ্ছে।", "It is raining a lot today."]),
    vocab(U, 3, "nevicare", "nevica, è nevicato", "/neviˈkare/", "নেভিকারে", 'verb', "তুষারপাত হওয়া", "to snow", "weather", ["In montagna nevica.", "পাহাড়ে তুষার পড়ছে।", "It is snowing in the mountains."]),
    vocab(U, 4, "il sole", "—", "/il ˈsole/", "ইল সোলে", 'noun', "সূর্য, রোদ", "sun", "weather", ["C'è il sole, andiamo al parco!", "রোদ উঠেছে, পার্কে যাই!", "It is sunny, let us go to the park!"]),
    vocab(U, 5, "la nebbia", "—", "/la ˈnebbja/", "লা নেব্বিয়া", 'noun', "কুয়াশা", "fog", "weather", ["In inverno c'è la nebbia a Milano.", "শীতে মিলানে কুয়াশা থাকে।", "In winter there is fog in Milan."]),
    vocab(U, 6, "il vento", "i venti", "/il ˈvɛnto/", "ইল ভেন্তো", 'noun', "বাতাস", "wind", "weather", ["Oggi c'è molto vento.", "আজ খুব বাতাস।", "It is very windy today."]),
    vocab(U, 7, "l'estate", "le estati", "/leˈstate/", "লেস্তাতে", 'noun', "গ্রীষ্ম", "summer", "seasons", ["In estate fa molto caldo.", "গ্রীষ্মে খুব গরম পড়ে।", "In summer it is very hot."]),
    vocab(U, 8, "l'inverno", "gli inverni", "/linˈvɛrno/", "লিনভের্নো", 'noun', "শীত", "winter", "seasons", ["L'inverno a Torino è freddo.", "তোরিনোর শীত ঠান্ডা।", "Winter in Turin is cold."]),
    vocab(U, 9, "la primavera", "le primavere", "/la primaˈvɛra/", "লা প্রিমাভেরা", 'noun', "বসন্ত", "spring", "seasons", ["In primavera ci sono molti fiori.", "বসন্তে অনেক ফুল থাকে।", "In spring there are lots of flowers."]),
    vocab(U, 10, "l'autunno", "gli autunni", "/lauˈtunno/", "লাউতুন্নো", 'noun', "শরৎ", "autumn", "seasons", ["In autunno piove spesso.", "শরতে প্রায়ই বৃষ্টি হয়।", "In autumn it often rains."]),
    vocab(U, 11, "l'ombrello", "gli ombrelli", "/lomˈbrɛllo/", "লোমব্রেল্লো", 'noun', "ছাতা", "umbrella", "weather", ["Prendi l'ombrello!", "ছাতা নাও!", "Take the umbrella!"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Che tempo fa?", form: "fa caldo / freddo / bel tempo / brutto tempo; c'è il sole / il vento / la nebbia; piove, nevica; è nuvoloso, è sereno; ci sono 30 gradi", bn: "আবহাওয়া বলতে তিন ধরনের গঠন: fa + caldo/freddo (fare), c'è + il sole/vento, এবং আবহাওয়ার ক্রিয়া (piove, nevica) কর্তা ছাড়া। তাপমাত্রা: ci sono 30 gradi।", en: "Three patterns: fa + caldo/freddo, c'è + il sole/vento, and weather verbs without a subject (piove, nevica). Temperature: ci sono 30 gradi.", whenToUse: "Small talk, planning.",
      examples: [{ it: "Oggi fa freddo e c'è il vento.", bn: "আজ ঠান্ডা আর বাতাস।", en: "Today it is cold and windy.", kind: 'positive' }, { it: "Non piove, c'è il sole.", bn: "বৃষ্টি হচ্ছে না, রোদ আছে।", en: "It is not raining, it is sunny.", kind: 'negative' }, { it: "Quanti gradi ci sono?", bn: "কত ডিগ্রি?", en: "What is the temperature?", kind: 'question' }],
      commonMistakes: ["È caldo (আবহাওয়ার জন্য Fa caldo)", "Lui piove (কর্তা নেই: Piove)"] }),
    grammar(U, 2, { name: "Le stagioni", form: "in primavera, in estate, in autunno, in inverno (in + ঋতু, আর্টিকেল ছাড়া); l'estate scorsa / la prossima estate", bn: "ঋতুর আগে in, আর্টিকেল ছাড়া: in estate। \"গত গ্রীষ্ম\" বললে আর্টিকেলসহ: l'estate scorsa। বাংলাদেশে বর্ষা: la stagione delle piogge।", en: "Seasons take in without an article: in estate. With scorso/prossimo use the article: l'estate scorsa. Monsoon: la stagione delle piogge.", whenToUse: "Talking about climate.",
      examples: [{ it: "In Bangladesh in estate fa caldo e piove molto.", bn: "বাংলাদেশে গ্রীষ্মে গরম আর অনেক বৃষ্টি।", en: "In Bangladesh it is hot in summer and it rains a lot.", kind: 'positive' }, { it: "In inverno non vado al mare.", bn: "শীতে আমি সমুদ্রে যাই না।", en: "I do not go to the seaside in winter.", kind: 'negative' }, { it: "Ti piace l'autunno?", bn: "তোমার শরৎ ভালো লাগে?", en: "Do you like autumn?", kind: 'question' }],
      commonMistakes: ["nell'estate (সাধারণত in estate)", "a inverno (হবে in inverno)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "আবহাওয়া", lines: [{ speaker: "Luca", it: "Che freddo oggi! Ci sono due gradi.", bn: "আজ কী ঠান্ডা! দুই ডিগ্রি।", en: "How cold it is today! It is two degrees." }, { speaker: "Karim", it: "In Bangladesh non fa mai così freddo.", bn: "বাংলাদেশে কখনো এত ঠান্ডা পড়ে না।", en: "In Bangladesh it is never this cold." }, { speaker: "Luca", it: "Davvero? Che tempo fa adesso a Dhaka?", bn: "সত্যি? এখন ঢাকায় আবহাওয়া কেমন?", en: "Really? What is the weather like in Dhaka now?" }, { speaker: "Karim", it: "Fa caldo, ci sono venticinque gradi e c'è il sole.", bn: "গরম, পঁচিশ ডিগ্রি আর রোদ।", en: "It is warm, twenty-five degrees and sunny." }] },
    { id: 'd2', title: "পরিকল্পনা", lines: [{ speaker: "Sara", it: "Domani andiamo al lago?", bn: "কাল লেকে যাব?", en: "Shall we go to the lake tomorrow?" }, { speaker: "Nadia", it: "Le previsioni dicono che piove.", bn: "পূর্বাভাস বলছে বৃষ্টি হবে।", en: "The forecast says it will rain." }, { speaker: "Sara", it: "Allora andiamo domenica. Domenica c'è il sole.", bn: "তাহলে রবিবার যাই। রবিবার রোদ থাকবে।", en: "Then let us go on Sunday. On Sunday it will be sunny." }, { speaker: "Nadia", it: "Perfetto! Porto l'ombrello comunque.", bn: "চমৎকার! তবুও ছাতা নেব।", en: "Perfect! I will take an umbrella anyway." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "weather", "It is cold:", ["Fa freddo.", "È freddo il tempo.", "C'è freddo.", "Freddo fa è."], 0, "আবহাওয়া: fa freddo।", "Fa freddo."),
    mcq(U, 2, 'grammar', "weather", "It is sunny:", ["C'è il sole.", "Fa il sole.", "È sole.", "Sole c'è fa."], 0, "সঠিক উত্তর: c'è il sole।", "C'è il sole."),
    mcq(U, 3, 'grammar', "seasons", "___ estate fa caldo.", ["In", "Nell'", "A", "D'"], 0, "ঋতু: in।", "In estate."),
    mcq(U, 4, 'vocabulary', "weather", "\"nevica\" means:", ["it is snowing", "it is raining", "it is foggy", "it is windy"], 0, "nevicare = তুষার পড়া।", "Snowing."),
    mcq(U, 5, 'vocabulary', "seasons", "\"l'autunno\" is:", ["autumn", "spring", "summer", "winter"], 0, "autunno = শরৎ।", "Autumn."),
    mcq(U, 6, 'vocabulary', "weather", "\"la nebbia\" is:", ["fog", "wind", "rain", "snow"], 0, "nebbia = কুয়াশা।", "Fog."),
    mcq(U, 7, 'reading', "forecast", "Read: \"Domani: al nord pioggia, al sud sole. Temperature 18-24 gradi.\" Where will it rain?", ["in the north", "in the south", "everywhere", "nowhere"], 0, "সঠিক উত্তর: al nord pioggia।", "North."),
    mcq(U, 8, 'reading', "forecast", "Same forecast: maximum temperature?", ["24 degrees", "18 degrees", "42 degrees", "20 degrees"], 0, "সঠিক উত্তর: 18-24 gradi।", "24."),
  ],
  writing: { id: `${U}-w`, taskBn: "বাংলাদেশে এক বন্ধুকে ইতালির আবহাওয়া ও আপনার প্রিয় ঋতুর কথা লিখুন, এবং তুলনা করুন।", taskEn: "Write to a friend in Bangladesh about the weather in Italy and your favourite season, and compare.", minWords: 30, maxWords: 65, usefulPhrases: ["Qui in Italia ...", "In inverno fa ...", "In Bangladesh ...", "La mia stagione preferita è ..."], model: "Ciao Tanvir!\nQui a Milano in inverno fa molto freddo e c'è la nebbia. Oggi ci sono tre gradi! In estate fa caldo, ma non come in Bangladesh. In Bangladesh piove molto in estate. La mia stagione preferita è la primavera perché c'è il sole e non fa freddo.\nKarim", checklist: ["fa / c'è / piove সঠিক", "in + ঋতু", "তুলনা"] },
  speaking: { id: `${U}-s`, promptIt: "Descrivete il tempo di oggi e la vostra stagione preferita.", promptBn: "আজকের আবহাওয়া ও আপনার প্রিয় ঋতুর বর্ণনা দিন।", sample: "Oggi fa fresco e c'è un po' di vento. Non piove. La mia stagione preferita è l'autunno perché non fa troppo caldo.", checklist: ["আবহাওয়ার তিন গঠন", "ঋতু", "perché"] },
};
