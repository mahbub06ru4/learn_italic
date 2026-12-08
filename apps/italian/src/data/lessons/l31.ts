import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l31';
export const l31: Lesson = {
  id: U, unit: 31,
  objectives: ["শহরের জায়গার নাম বলতে পারব।", "পথ জিজ্ঞেস করতে পারব।", "সহজ দিকনির্দেশ বুঝতে ও দিতে পারব।"],
  vocabulary: [
    vocab(U, 1, "la strada", "le strade", "/la ˈstrada/", "লা স্ত্রাদা", 'noun', "রাস্তা", "road, street", "city", ["Questa strada va al centro.", "এই রাস্তা কেন্দ্রে যায়।", "This road goes to the centre."]),
    vocab(U, 2, "la piazza", "le piazze", "/la ˈpjattsa/", "লা পিয়াৎসা", 'noun', "চত্বর, স্কয়ার", "square", "city", ["Il Comune è in piazza Garibaldi.", "পৌরসভা গারিবাল্দি চত্বরে।", "The town hall is on Piazza Garibaldi."]),
    vocab(U, 3, "l'incrocio", "gli incroci", "/linˈkrotʃo/", "লিনক্রোচো", 'noun', "মোড়", "crossroads", "city", ["All'incrocio giri a destra.", "মোড়ে ডানে ঘুরবে।", "At the crossroads turn right."]),
    vocab(U, 4, "il semaforo", "i semafori", "/il seˈmaforo/", "ইল সেমাফোরো", 'noun', "ট্রাফিক লাইট", "traffic light", "city", ["Al semaforo vai dritto.", "ট্রাফিক লাইটে সোজা যাও।", "At the traffic lights go straight on."]),
    vocab(U, 5, "a destra", "—", "/a ˈdɛstra/", "আ দেস্ত্রা", 'phrase', "ডানে", "on the right", "directions", ["La farmacia è a destra.", "ফার্মেসি ডানে।", "The pharmacy is on the right."]),
    vocab(U, 6, "a sinistra", "—", "/a siˈnistra/", "আ সিনিস্ত্রা", 'phrase', "বাঁয়ে", "on the left", "directions", ["Giri a sinistra dopo il ponte.", "সেতুর পরে বাঁয়ে ঘুরুন।", "Turn left after the bridge."]),
    vocab(U, 7, "dritto", "—", "/ˈdritto/", "দ্রিত্তো", 'other', "সোজা", "straight on", "directions", ["Vada sempre dritto.", "সোজা যেতে থাকুন।", "Keep going straight on."]),
    vocab(U, 8, "girare", "giro, ho girato", "/dʒiˈrare/", "জিরারে", 'verb', "ঘোরা, বাঁক নেওয়া", "to turn", "directions", ["Gira alla seconda strada.", "দ্বিতীয় রাস্তায় ঘোরো।", "Turn at the second road."]),
    vocab(U, 9, "attraversare", "attraverso, ho attraversato", "/attraverˈsare/", "আত্রাভের্সারে", 'verb', "পার হওয়া", "to cross", "directions", ["Attraversi la piazza.", "চত্বরটা পার হন।", "Cross the square."]),
    vocab(U, 10, "la fermata", "le fermate", "/la ferˈmata/", "লা ফের্মাতা", 'noun', "বাস স্টপ", "stop (bus)", "transport", ["La fermata è davanti alla chiesa.", "বাস স্টপ গির্জার সামনে।", "The bus stop is in front of the church."]),
    vocab(U, 11, "lontano", "lontana, lontani, lontane", "/lonˈtano/", "লোন্তানো", 'adjective', "দূরে", "far", "place", ["È lontano a piedi?", "হেঁটে কি দূর?", "Is it far on foot?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Chiedere e dare indicazioni", form: "Scusi, dov'è ...? / Scusi, per andare a / alla ...? / C'è una farmacia qui vicino?; উত্তর: vada / giri / prenda (Lei); vai / gira / prendi (tu)", bn: "পথ জিজ্ঞেস: Scusi, dov'è la stazione? বা Per andare alla stazione? উত্তরে Lei-এর জন্য বিনয়ী আদেশরূপ: vada (যান), giri (ঘুরুন), prenda (নিন), attraversi (পার হোন)। tu-এর জন্য: vai, gira, prendi।", en: "Ask: Scusi, dov'è ...? / Per andare a ...? Directions to Lei use polite forms: vada, giri, prenda, attraversi; to tu: vai, gira, prendi.", whenToUse: "Finding places.",
      examples: [{ it: "Vada dritto e al semaforo giri a destra.", bn: "সোজা যান আর ট্রাফিক লাইটে ডানে ঘুরুন।", en: "Go straight on and turn right at the traffic lights.", kind: 'positive' }, { it: "Non è lontano, sono cinque minuti a piedi.", bn: "দূরে নয়, হেঁটে পাঁচ মিনিট।", en: "It is not far, it is five minutes on foot.", kind: 'negative' }, { it: "Scusi, per andare all'ospedale?", bn: "মাফ করবেন, হাসপাতালে যাব কীভাবে?", en: "Excuse me, how do I get to the hospital?", kind: 'question' }],
      commonMistakes: ["Dove è la stazione? (dov'è স্বাভাবিক)", "tu-কে vada বলা (হবে vai)"] }),
    grammar(U, 2, { name: "Ordinali e punti di riferimento", form: "la prima / la seconda / la terza strada; il primo incrocio; fino a (পর্যন্ত); dopo (পরে); davanti a, di fronte a (বিপরীতে), all'angolo (কোণে)", bn: "পথনির্দেশে ক্রমিক সংখ্যা: prima (১ম), seconda (২য়), terza (৩য়)। লিঙ্গ মেলে: la prima strada, il primo incrocio। চিহ্ন: fino al semaforo, all'angolo, di fronte alla banca।", en: "Directions use ordinals that agree: la prima strada, il primo incrocio. Landmarks: fino al semaforo, all'angolo, di fronte alla banca.", whenToUse: "Giving clear directions.",
      examples: [{ it: "Prenda la seconda strada a sinistra, la posta è all'angolo.", bn: "বাঁয়ে দ্বিতীয় রাস্তা নিন, পোস্ট অফিস কোণে।", en: "Take the second street on the left, the post office is on the corner.", kind: 'positive' }, { it: "La banca non è qui, è di fronte alla stazione.", bn: "ব্যাংক এখানে নয়, স্টেশনের বিপরীতে।", en: "The bank is not here, it is opposite the station.", kind: 'negative' }, { it: "Devo andare fino al semaforo?", bn: "ট্রাফিক লাইট পর্যন্ত যেতে হবে?", en: "Do I have to go as far as the traffic lights?", kind: 'question' }],
      commonMistakes: ["la primo strada (হবে la prima)", "fino il semaforo (হবে fino al semaforo)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "স্টেশনের পথ", lines: [{ speaker: "Rahim", it: "Scusi, dov'è la stazione?", bn: "মাফ করবেন, স্টেশন কোথায়?", en: "Excuse me, where is the station?" }, { speaker: "Signore", it: "Vada dritto fino al semaforo, poi giri a sinistra.", bn: "ট্রাফিক লাইট পর্যন্ত সোজা যান, তারপর বাঁয়ে ঘুরুন।", en: "Go straight on to the traffic lights, then turn left." }, { speaker: "Rahim", it: "È lontano?", bn: "দূরে?", en: "Is it far?" }, { speaker: "Signore", it: "No, dieci minuti a piedi. La stazione è in fondo alla strada, a destra.", bn: "না, হেঁটে দশ মিনিট। স্টেশন রাস্তার শেষে, ডানে।", en: "No, ten minutes on foot. The station is at the end of the street, on the right." }] },
    { id: 'd2', title: "ফার্মেসি", lines: [{ speaker: "Nadia", it: "Scusa, c'è una farmacia qui vicino?", bn: "মাফ করো, কাছাকাছি কোনো ফার্মেসি আছে?", en: "Excuse me, is there a pharmacy near here?" }, { speaker: "Ragazza", it: "Sì, prendi la prima strada a destra e attraversa la piazza.", bn: "হ্যাঁ, ডানে প্রথম রাস্তা নাও আর চত্বরটা পার হও।", en: "Yes, take the first street on the right and cross the square." }, { speaker: "Nadia", it: "E poi?", bn: "তারপর?", en: "And then?" }, { speaker: "Ragazza", it: "La farmacia è all'angolo, di fronte al bar.", bn: "ফার্মেসিটা কোণে, ক্যাফের বিপরীতে।", en: "The pharmacy is on the corner, opposite the café." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "directions", "Polite (Lei): ___ a destra.", ["Giri", "Gira", "Girare", "Giro"], 0, "সঠিক উত্তর: Lei: giri।", "Lei: giri."),
    mcq(U, 2, 'grammar', "directions", "Informal (tu): ___ dritto.", ["vai", "vada", "va", "andare"], 0, "সঠিক উত্তর: tu: vai।", "tu: vai."),
    mcq(U, 3, 'grammar', "ordinals", "Prenda ___ strada a sinistra.", ["la seconda", "il secondo", "la secondo", "seconda la"], 0, "স্ত্রীলিঙ্গ: la seconda।", "la seconda."),
    mcq(U, 4, 'grammar', "place", "La banca è di fronte ___ stazione.", ["alla", "la", "della", "dalla"], 0, "সঠিক উত্তর: di fronte a + la = alla।", "di fronte alla."),
    mcq(U, 5, 'vocabulary', "directions", "\"dritto\" means:", ["straight on", "right", "left", "back"], 0, "dritto = সোজা।", "Straight on."),
    mcq(U, 6, 'vocabulary', "city", "\"il semaforo\" is:", ["the traffic light", "the crossroads", "the bus stop", "the square"], 0, "semaforo = ট্রাফিক লাইট।", "Traffic light."),
    mcq(U, 7, 'reading', "map text", "Read: \"Dalla stazione vada dritto, al secondo incrocio giri a destra. Il Comune è sulla sinistra.\" Where is the town hall?", ["on the left after turning right", "on the right", "at the station", "at the first crossroads"], 0, "সঠিক উত্তর: sulla sinistra।", "On the left."),
    mcq(U, 8, 'reading', "map text", "Same text: where do you turn?", ["at the second crossroads", "at the first crossroads", "at the traffic lights", "at the square"], 0, "সঠিক উত্তর: al secondo incrocio।", "Second crossroads."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন নতুন সহকর্মীকে স্টেশন থেকে আপনার কর্মস্থলের পথ লিখে দিন।", taskEn: "Write directions for a new colleague from the station to your workplace.", minWords: 25, maxWords: 60, usefulPhrases: ["Dalla stazione vai ...", "Al semaforo gira ...", "Prendi la prima / seconda ...", "Il ristorante è ..."], model: "Ciao Ali!\nDalla stazione vai dritto per cinque minuti. Al semaforo gira a destra. Prendi la seconda strada a sinistra e attraversa la piazza. Il ristorante è all'angolo, di fronte alla farmacia. Ci vediamo alle nove!\nKarim", checklist: ["tu-রূপ সঠিক", "ক্রমিক সংখ্যা", "কমপক্ষে একটি চিহ্ন"] },
  speaking: { id: `${U}-s`, promptIt: "Un turista vi chiede dov'è la stazione. Date indicazioni con Lei.", promptBn: "একজন পর্যটক স্টেশন কোথায় জিজ্ঞেস করছেন। Lei দিয়ে পথ বলুন।", sample: "Vada dritto fino al semaforo. Poi giri a sinistra. Prenda la prima strada a destra. La stazione è lì, di fronte alla banca.", checklist: ["Lei-রূপ (vada, giri)", "ক্রমিক সংখ্যা", "চিহ্ন"] },
};
