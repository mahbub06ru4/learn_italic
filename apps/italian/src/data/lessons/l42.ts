import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l42';
export const l42: Lesson = {
  id: U, unit: 42,
  objectives: ["tu-কে সরল নির্দেশ দিতে পারব (আদেশবাচক)।", "না-বাচক আদেশ non + অসমাপিকা দিয়ে বলতে পারব।", "রান্না বা পথের নির্দেশ বুঝতে পারব।"],
  vocabulary: [
    vocab(U, 1, "ascolta", "—", "/asˈkolta/", "আসকোলতা", 'other', "শোনো", "listen!", "imperative", ["Ascolta, ho una notizia!", "শোনো, একটা খবর আছে!", "Listen, I have some news!"]),
    vocab(U, 2, "guarda", "—", "/ˈgwarda/", "গুয়ার্দা", 'other', "দেখো", "look!", "imperative", ["Guarda, c'è l'autobus!", "দেখো, বাস এসেছে!", "Look, there is the bus!"]),
    vocab(U, 3, "prendi", "—", "/ˈprɛndi/", "প্রেন্দি", 'other', "নাও", "take!", "imperative", ["Prendi l'ombrello, piove.", "ছাতা নাও, বৃষ্টি হচ্ছে।", "Take the umbrella, it is raining."]),
    vocab(U, 4, "senti", "—", "/ˈsɛnti/", "সেন্তি", 'other', "শোনো (মনোযোগ আকর্ষণ)", "hey, listen!", "imperative", ["Senti, domani sei libero?", "শোনো, কাল কি ফাঁকা আছ?", "Hey, are you free tomorrow?"]),
    vocab(U, 5, "aspetta", "—", "/asˈpɛtta/", "আসপেত্তা", 'other', "অপেক্ষা করো", "wait!", "imperative", ["Aspetta un momento!", "এক মুহূর্ত অপেক্ষা করো!", "Wait a moment!"]),
    vocab(U, 6, "metti", "—", "/ˈmetti/", "মেত্তি", 'other', "রাখো", "put!", "imperative", ["Metti il sale nell'acqua.", "পানিতে লবণ দাও।", "Put the salt in the water."]),
    vocab(U, 7, "vieni", "—", "/ˈvjɛni/", "ভিয়েনি", 'other', "এসো", "come!", "imperative", ["Vieni qui, per favore.", "এখানে এসো, দয়া করে।", "Come here, please."]),
    vocab(U, 8, "il sale", "—", "/il ˈsale/", "ইল সালে", 'noun', "লবণ", "salt", "cooking", ["Non mettere troppo sale.", "বেশি লবণ দিও না।", "Do not put too much salt."]),
    vocab(U, 9, "tagliare", "taglio, ho tagliato", "/taʎˈʎare/", "তাল্যারে", 'verb', "কাটা", "to cut", "cooking", ["Taglia le cipolle a pezzetti.", "পেঁয়াজ কুচি করে কাটো।", "Cut the onions into small pieces."]),
    vocab(U, 10, "mescolare", "mescolo, ho mescolato", "/meskoˈlare/", "মেস্কোলারে", 'verb', "নাড়া, মেশানো", "to stir, mix", "cooking", ["Mescola bene il riso.", "চাল ভালো করে নাড়ো।", "Stir the rice well."]),
    vocab(U, 11, "la pentola", "le pentole", "/la ˈpentola/", "লা পেন্তোলা", 'noun', "পাতিল", "pot", "cooking", ["Metti l'acqua nella pentola.", "পাতিলে পানি দাও।", "Put water in the pot."]),
  ],
  grammar: [
    grammar(U, 1, { name: "L'imperativo con tu", form: "-are → -a (parla!, guarda!, aspetta!); -ere → -i (prendi!, metti!); -ire → -i (senti!, dormi!, finisci!); অনিয়মিত: fa'/fai, va'/vai, vieni, di', sii, abbi", bn: "tu-কে আদেশ: -are ক্রিয়ায় -a, -ere ও -ire ক্রিয়ায় -i (বর্তমান কালের tu রূপের মতো)। -are ক্রিয়ার রূপটি সাধারণ বর্তমানের lui রূপের মতো।", en: "Imperative for tu: -are verbs end in -a, -ere and -ire verbs in -i. Several common verbs are irregular: fa'/fai, va'/vai, vieni.", whenToUse: "Friends, family, children, recipes.",
      examples: [{ it: "Apri la finestra e accendi la luce.", bn: "জানালা খোলো আর আলো জ্বালাও।", en: "Open the window and turn on the light.", kind: 'positive' }, { it: "Non è difficile: guarda e ripeti!", bn: "কঠিন নয়: দেখো আর আবার করো!", en: "It is not difficult: look and repeat!", kind: 'negative' }, { it: "Vieni con noi?", bn: "আমাদের সাথে আসবে?", en: "Are you coming with us?", kind: 'question' }],
      commonMistakes: ["parli! tu-কে (হবে parla!)", "prenda! tu-কে (হবে prendi!)"] }),
    grammar(U, 2, { name: "L'imperativo negativo", form: "tu-কে না-বাচক: non + অসমাপিকা (Non parlare!, Non mangiare!, Non toccare!); অন্যদের: non + সাধারণ রূপ (Non parlate!)", bn: "tu-কে কিছু না করতে বলতে non + পূর্ণ অসমাপিকা: Non correre! (দৌড়িও না)। voi-এর জন্য সাধারণ রূপ: Non correte!", en: "For tu, the negative imperative is non + infinitive: Non correre! For voi use the normal form: Non correte!", whenToUse: "Warnings and advice.",
      examples: [{ it: "Non toccare la pentola, è calda!", bn: "পাতিল ধরো না, গরম!", en: "Do not touch the pot, it is hot!", kind: 'positive' }, { it: "Non dimenticare il passaporto.", bn: "পাসপোর্ট ভুলো না।", en: "Do not forget your passport.", kind: 'negative' }, { it: "Non aspettare, vai!", bn: "অপেক্ষা কোরো না, যাও!", en: "Do not wait, go!", kind: 'question' }],
      commonMistakes: ["Non parla! (হবে Non parlare!)", "Non mangi! tu-কে (হবে Non mangiare!)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "রান্না শেখা", lines: [{ speaker: "Nadia", it: "Sara, ti insegno il dal. Prima taglia la cipolla.", bn: "সারা, তোমাকে ডাল শেখাই। আগে পেঁয়াজ কাটো।", en: "Sara, I will teach you dal. First cut the onion." }, { speaker: "Sara", it: "Così? E poi?", bn: "এভাবে? তারপর?", en: "Like this? And then?" }, { speaker: "Nadia", it: "Metti l'olio nella pentola e aggiungi la cipolla. Mescola bene!", bn: "পাতিলে তেল দাও আর পেঁয়াজ দাও। ভালো করে নাড়ো!", en: "Put oil in the pot and add the onion. Stir well!" }, { speaker: "Sara", it: "Metto anche il peperoncino?", bn: "মরিচও দেব?", en: "Shall I add chilli too?" }] },
    { id: 'd2', title: "সাবধান", lines: [{ speaker: "Karim", it: "Rafi, non correre! Aspetta il semaforo verde.", bn: "রাফি, দৌড়িও না! সবুজ বাতির জন্য অপেক্ষা করো।", en: "Rafi, do not run! Wait for the green light." }, { speaker: "Rafi", it: "Papà, guarda, è verde!", bn: "আব্বু, দেখো, সবুজ!", en: "Dad, look, it is green!" }, { speaker: "Karim", it: "Bene. Dammi la mano e attraversa con me.", bn: "ঠিক আছে। হাত দাও আর আমার সাথে পার হও।", en: "Good. Give me your hand and cross with me." }, { speaker: "Rafi", it: "Va bene!", bn: "ঠিক আছে!", en: "OK!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "imperative", "(parlare) ___ più piano, per favore! (tu)", ["Parla", "Parli", "Parlare", "Parlate"], 0, "সঠিক উত্তর: -are → -a।", "Parla."),
    mcq(U, 2, 'grammar', "imperative", "(prendere) ___ il treno delle otto! (tu)", ["Prendi", "Prenda", "Prende", "Prendere"], 0, "সঠিক উত্তর: -ere → -i।", "Prendi."),
    mcq(U, 3, 'grammar', "negative", "Don't touch! (tu)", ["Non toccare!", "Non tocca!", "Non tocchi!", "Toccare non!"], 0, "non + অসমাপিকা।", "Non toccare."),
    mcq(U, 4, 'grammar', "negative", "Don't run! (voi)", ["Non correte!", "Non correre!", "Non corri!", "Non corra!"], 0, "voi: সাধারণ রূপ।", "voi: Non correte."),
    mcq(U, 5, 'vocabulary', "cooking", "\"mescolare\" means:", ["to stir", "to cut", "to cook", "to pour"], 0, "mescolare = নাড়া।", "Stir."),
    mcq(U, 6, 'vocabulary', "imperative", "\"Senti!\" is used to:", ["get someone's attention", "say goodbye", "apologise", "thank someone"], 0, "senti = শোনো।", "Attention."),
    mcq(U, 7, 'reading', "recipe", "Read: \"Taglia le patate, mettile in acqua e cuoci per 20 minuti. Non aggiungere sale.\" What must you not do?", ["add salt", "cut potatoes", "cook for 20 minutes", "use water"], 0, "সঠিক উত্তর: Non aggiungere sale।", "Add salt."),
    mcq(U, 8, 'reading', "recipe", "Same recipe: how long do you cook?", ["20 minutes", "10 minutes", "an hour", "2 minutes"], 0, "সঠিক উত্তর: per 20 minuti।", "20 minutes."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন ইতালিয়ান বন্ধুকে একটি সহজ বাংলাদেশি রান্নার রেসিপি লিখুন (tu-আদেশ, অন্তত একটি না-বাচক)।", taskEn: "Write a simple Bangladeshi recipe for an Italian friend (tu imperative, at least one negative).", minWords: 35, maxWords: 75, usefulPhrases: ["Prima taglia ...", "Metti ...", "Mescola ...", "Non ..."], model: "Ciao Luca! Ecco la ricetta del dal.\nPrima lava le lenticchie. Metti l'acqua nella pentola e cuoci le lenticchie per venti minuti. Poi taglia una cipolla e friggila nell'olio con l'aglio. Aggiungi la cipolla al dal e mescola bene. Non mettere troppo peperoncino!\nNadia", checklist: ["tu-আদেশ সঠিক", "একটি না-বাচক আদেশ", "ক্রম"] },
  speaking: { id: `${U}-s`, promptIt: "Spiegate a un amico come arrivare a casa vostra dalla fermata dell'autobus (tu).", promptBn: "বাস স্টপ থেকে আপনার বাসায় আসার পথ একজন বন্ধুকে বুঝিয়ে বলুন (tu)।", sample: "Scendi alla fermata Piazza Verdi. Attraversa la strada e gira a destra. Va' dritto per cento metri. Non prendere la prima strada, prendi la seconda. Suona al numero 5!", checklist: ["tu-আদেশ", "না-বাচক আদেশ", "দিকনির্দেশ"] },
};
