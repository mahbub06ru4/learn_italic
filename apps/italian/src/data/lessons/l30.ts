import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l30';
export const l30: Lesson = {
  id: U, unit: 30,
  objectives: ["বাড়ি ও আসবাবের নাম বলতে পারব।", "c'è / ci sono দিয়ে কী আছে বলতে পারব।", "জায়গা বোঝানো শব্দ (sopra, sotto, vicino a) ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "l'appartamento", "gli appartamenti", "/lappartaˈmento/", "লাপ্পার্তামেন্তো", 'noun', "ফ্ল্যাট", "flat, apartment", "home", ["L'appartamento ha due camere.", "ফ্ল্যাটে দুটি ঘর।", "The flat has two rooms."]),
    vocab(U, 2, "la camera", "le camere", "/la ˈkamera/", "লা কামেরা", 'noun', "শোবার ঘর", "bedroom, room", "home", ["Cerco una camera singola.", "আমি একটা সিঙ্গেল রুম খুঁজছি।", "I am looking for a single room."]),
    vocab(U, 3, "la cucina", "le cucine", "/la kuˈtʃina/", "লা কুচিনা", 'noun', "রান্নাঘর", "kitchen", "home", ["La cucina è grande.", "রান্নাঘর বড়।", "The kitchen is big."]),
    vocab(U, 4, "il bagno", "i bagni", "/il ˈbaɲɲo/", "ইল বান্যো", 'noun', "বাথরুম", "bathroom", "home", ["C'è un solo bagno.", "একটাই বাথরুম।", "There is only one bathroom."]),
    vocab(U, 5, "il soggiorno", "i soggiorni", "/il sodˈdʒorno/", "ইল সজ্জর্নো", 'noun', "বসার ঘর", "living room", "home", ["Nel soggiorno c'è un divano.", "বসার ঘরে একটা সোফা আছে।", "There is a sofa in the living room."]),
    vocab(U, 6, "il letto", "i letti", "/il ˈlɛtto/", "ইল লেত্তো", 'noun', "বিছানা", "bed", "furniture", ["Nella camera ci sono due letti.", "ঘরে দুটি বিছানা।", "There are two beds in the room."]),
    vocab(U, 7, "l'armadio", "gli armadi", "/larˈmadjo/", "লার্মাদিয়ো", 'noun', "আলমারি", "wardrobe", "furniture", ["I vestiti sono nell'armadio.", "কাপড় আলমারিতে।", "The clothes are in the wardrobe."]),
    vocab(U, 8, "il divano", "i divani", "/il diˈvano/", "ইল দিভানো", 'noun', "সোফা", "sofa", "furniture", ["Il divano è vecchio ma comodo.", "সোফাটা পুরনো তবে আরামদায়ক।", "The sofa is old but comfortable."]),
    vocab(U, 9, "la finestra", "le finestre", "/la fiˈnɛstra/", "লা ফিনেস্ত্রা", 'noun', "জানালা", "window", "home", ["La finestra è sopra il letto.", "জানালাটা বিছানার ওপরে।", "The window is above the bed."]),
    vocab(U, 10, "il riscaldamento", "—", "/il riskaldaˈmento/", "ইল রিস্কাল্দামেন্তো", 'noun', "হিটিং", "heating", "home", ["Il riscaldamento non funziona.", "হিটিং কাজ করছে না।", "The heating is not working."]),
    vocab(U, 11, "vicino a", "—", "/viˈtʃino a/", "ভিচিনো আ", 'phrase', "কাছে, পাশে", "near, next to", "place", ["Il letto è vicino alla finestra.", "বিছানা জানালার পাশে।", "The bed is next to the window."]),
  ],
  grammar: [
    grammar(U, 1, { name: "C'è / ci sono", form: "c'è + একবচন (C'è un letto); ci sono + বহুবচন (Ci sono due camere); না-বাচক: non c'è, non ci sono; প্রশ্ন: C'è ...? Ci sono ...?", bn: "কোথাও কিছু আছে বলতে c'è (একটি) বা ci sono (একাধিক)। নির্দিষ্ট জিনিস কোথায় তা বলতে è (Il letto è qui), কিন্তু কিছু আছে কি না বলতে c'è।", en: "c'è + singular, ci sono + plural: there is / there are. To say where a known thing is, use è: Il letto è qui.", whenToUse: "Describing rooms and flats.",
      examples: [{ it: "Nell'appartamento ci sono tre camere e c'è un balcone.", bn: "ফ্ল্যাটে তিনটা ঘর আর একটা বারান্দা আছে।", en: "In the flat there are three rooms and a balcony.", kind: 'positive' }, { it: "In cucina non c'è la lavatrice.", bn: "রান্নাঘরে ওয়াশিং মেশিন নেই।", en: "There is no washing machine in the kitchen.", kind: 'negative' }, { it: "Ci sono finestre nel bagno?", bn: "বাথরুমে জানালা আছে?", en: "Are there windows in the bathroom?", kind: 'question' }],
      commonMistakes: ["C'è due camere (হবে Ci sono)", "Ci sono un bagno (হবে C'è)"] }),
    grammar(U, 2, { name: "Le preposizioni di luogo", form: "sopra (ওপরে), sotto (নিচে), davanti a (সামনে), dietro (পেছনে), vicino a (কাছে), accanto a (পাশে), lontano da (দূরে), tra / fra (মাঝে), a destra / a sinistra (ডানে / বাঁয়ে)", bn: "কিছু শব্দের পরে a বা da লাগে, আর আর্টিকেলের সাথে মেশে: vicino al letto, davanti alla finestra, lontano dalla stazione। sopra, sotto, dietro সরাসরি: sotto il letto।", en: "Some place words take a or da (combined with the article): vicino al letto, lontano dalla stazione. sopra, sotto, dietro do not: sotto il letto.", whenToUse: "Saying where things are.",
      examples: [{ it: "L'armadio è accanto alla porta, davanti al letto.", bn: "আলমারি দরজার পাশে, বিছানার সামনে।", en: "The wardrobe is next to the door, in front of the bed.", kind: 'positive' }, { it: "La casa non è lontana dalla stazione.", bn: "বাড়িটা স্টেশন থেকে দূরে নয়।", en: "The house is not far from the station.", kind: 'negative' }, { it: "Le scarpe sono sotto il letto?", bn: "জুতা কি বিছানার নিচে?", en: "Are the shoes under the bed?", kind: 'question' }],
      commonMistakes: ["vicino il letto (হবে vicino al letto)", "lontano a casa (হবে lontano da casa)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ঘর দেখা", lines: [{ speaker: "Proprietaria", it: "Ecco la camera. C'è un letto, un armadio e una scrivania.", bn: "এই হলো ঘর। একটা বিছানা, আলমারি আর লেখার টেবিল আছে।", en: "Here is the room. There is a bed, a wardrobe and a desk." }, { speaker: "Rahim", it: "È luminosa! Quanti bagni ci sono?", bn: "আলো-ঝলমলে! কয়টা বাথরুম?", en: "It is bright! How many bathrooms are there?" }, { speaker: "Proprietaria", it: "Uno, accanto alla cucina. Ci sono altri due ragazzi.", bn: "একটা, রান্নাঘরের পাশে। আরও দুজন ছেলে আছে।", en: "One, next to the kitchen. There are two other young men." }, { speaker: "Rahim", it: "E il riscaldamento? C'è?", bn: "আর হিটিং? আছে?", en: "And the heating? Is there any?" }] },
    { id: 'd2', title: "ফ্ল্যাটের বর্ণনা", lines: [{ speaker: "Sara", it: "Com'è la tua nuova casa?", bn: "তোমার নতুন বাড়ি কেমন?", en: "What is your new home like?" }, { speaker: "Nadia", it: "C'è un soggiorno piccolo, una cucina e due camere.", bn: "একটা ছোট বসার ঘর, রান্নাঘর আর দুটো শোবার ঘর।", en: "There is a small living room, a kitchen and two bedrooms." }, { speaker: "Sara", it: "È vicino al centro?", bn: "কেন্দ্রের কাছে?", en: "Is it near the centre?" }, { speaker: "Nadia", it: "No, è un po' lontano, ma c'è l'autobus davanti alla casa.", bn: "না, একটু দূরে, তবে বাড়ির সামনে বাস আছে।", en: "No, it is a bit far, but there is a bus in front of the house." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "c'è", "___ due finestre.", ["Ci sono", "C'è", "È", "Sono"], 0, "বহুবচন: ci sono।", "ci sono."),
    mcq(U, 2, 'grammar', "c'è", "Nel bagno non ___ la doccia.", ["c'è", "ci sono", "è", "sono"], 0, "একবচন: c'è।", "c'è."),
    mcq(U, 3, 'grammar', "place", "Il letto è vicino ___ finestra.", ["alla", "la", "a la", "della"], 0, "সঠিক উত্তর: vicino a + la = alla।", "vicino alla."),
    mcq(U, 4, 'grammar', "place", "La casa è lontana ___ stazione.", ["dalla", "alla", "della", "la"], 0, "সঠিক উত্তর: lontano da + la = dalla।", "lontano dalla."),
    mcq(U, 5, 'vocabulary', "home", "\"l'armadio\" is:", ["the wardrobe", "the bed", "the window", "the sofa"], 0, "armadio = আলমারি।", "Wardrobe."),
    mcq(U, 6, 'vocabulary', "home", "\"il riscaldamento\" is:", ["the heating", "the water", "the light", "the rent"], 0, "riscaldamento = হিটিং।", "Heating."),
    mcq(U, 7, 'reading', "ad", "Read: \"Affittasi bilocale: soggiorno con angolo cottura, una camera, un bagno. 550 € al mese. Riscaldamento escluso.\" Is heating included?", ["No.", "Yes.", "Only in winter.", "It does not say."], 0, "Riscaldamento escluso = হিটিং অন্তর্ভুক্ত নয়।", "Excluded."),
    mcq(U, 8, 'reading', "ad", "Same ad: how many bedrooms?", ["1", "2", "3", "0"], 0, "সঠিক উত্তর: una camera।", "One."),
  ],
  writing: { id: `${U}-w`, taskBn: "বাংলাদেশে পরিবারকে আপনার ইতালির ঘর বা ফ্ল্যাটের বর্ণনা লিখুন (c'è / ci sono এবং জায়গার শব্দ)।", taskEn: "Describe your room or flat in Italy to your family in Bangladesh (c'è / ci sono and place words).", minWords: 30, maxWords: 65, usefulPhrases: ["Nel mio appartamento ci sono ...", "C'è ...", "Vicino a ...", "Davanti a ..."], model: "Cara mamma,\nil mio appartamento è piccolo ma pulito. Ci sono due camere, una cucina e un bagno. Nella mia camera c'è un letto vicino alla finestra e un armadio grande. Davanti alla casa c'è un parco. Il supermercato non è lontano.\nUn bacio, Karim", checklist: ["c'è ও ci sono সঠিক", "কমপক্ষে দুটি জায়গার শব্দ", "ঘরের নাম"] },
  speaking: { id: `${U}-s`, promptIt: "Descrivete la vostra camera: cosa c'è e dove sono le cose.", promptBn: "আপনার ঘরের বর্ণনা দিন: কী আছে এবং কোথায়।", sample: "Nella mia camera c'è un letto. Il letto è vicino alla finestra. C'è un armadio accanto alla porta. Sotto il letto ci sono le scarpe.", checklist: ["c'è / ci sono", "জায়গার শব্দ", "সঠিক আর্টিকেল"] },
};
