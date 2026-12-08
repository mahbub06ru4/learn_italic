import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l46';
export const l46: Lesson = {
  id: U, unit: 46,
  objectives: ["ডাক্তারকে কোথায় ব্যথা বলতে পারব।", "mi fa male / mi fanno male ব্যবহার করতে পারব।", "শরীরের অঙ্গের নাম ও অনিয়মিত বহুবচন জানব।"],
  vocabulary: [
    vocab(U, 1, "la testa", "le teste", "/la ˈtɛsta/", "লা তেস্তা", 'noun', "মাথা", "head", "body", ["Mi fa male la testa.", "আমার মাথা ব্যথা।", "I have a headache."]),
    vocab(U, 2, "la pancia", "le pance", "/la ˈpantʃa/", "লা পানচা", 'noun', "পেট", "stomach, belly", "body", ["Mio figlio ha mal di pancia.", "আমার ছেলের পেট ব্যথা।", "My son has a stomach ache."]),
    vocab(U, 3, "la schiena", "le schiene", "/la ˈskjɛna/", "লা স্কিয়েনা", 'noun', "পিঠ", "back", "body", ["Dopo il lavoro mi fa male la schiena.", "কাজের পরে পিঠ ব্যথা করে।", "After work my back hurts."]),
    vocab(U, 4, "la gola", "le gole", "/la ˈgola/", "লা গোলা", 'noun', "গলা", "throat", "body", ["Ho mal di gola.", "আমার গলা ব্যথা।", "I have a sore throat."]),
    vocab(U, 5, "il dente", "i denti", "/il ˈdɛnte/", "ইল দেন্তে", 'noun', "দাঁত", "tooth", "body", ["Mi fa male un dente.", "একটা দাঁত ব্যথা।", "A tooth hurts."]),
    vocab(U, 6, "la mano", "le mani", "/la ˈmano/", "লা মানো", 'noun', "হাত", "hand", "body", ["Mi sono tagliato la mano.", "আমার হাত কেটে গেছে।", "I cut my hand."]),
    vocab(U, 7, "il braccio", "le braccia", "/il ˈbrattʃo/", "ইল ব্রাচ্চো", 'noun', "বাহু", "arm", "body", ["Mi fanno male le braccia.", "আমার বাহু ব্যথা।", "My arms hurt."]),
    vocab(U, 8, "il ginocchio", "le ginocchia", "/il dʒiˈnɔkkjo/", "ইল জিনোক্কিয়ো", 'noun', "হাঁটু", "knee", "body", ["Il ginocchio è gonfio.", "হাঁটু ফুলে গেছে।", "The knee is swollen."]),
    vocab(U, 9, "la febbre", "le febbri", "/la ˈfɛbbre/", "লা ফেব্রে", 'noun', "জ্বর", "fever", "health", ["Ho la febbre da ieri.", "গতকাল থেকে জ্বর।", "I have had a fever since yesterday."]),
    vocab(U, 10, "la tosse", "—", "/la ˈtosse/", "লা তোস্‌সে", 'noun', "কাশি", "cough", "health", ["Ho la tosse e il raffreddore.", "কাশি আর সর্দি আছে।", "I have a cough and a cold."]),
    vocab(U, 11, "il medico di base", "i medici di base", "/il ˈmɛdiko di ˈbaze/", "ইল মেদিকো দি বাজে", 'noun', "পারিবারিক ডাক্তার (GP)", "GP", "health", ["Prendo appuntamento dal medico di base.", "পারিবারিক ডাক্তারের অ্যাপয়েন্টমেন্ট নিই।", "I make an appointment with my GP."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Mi fa male / mi fanno male", form: "mi fa male + একবচন (Mi fa male la testa); mi fanno male + বহুবচন (Mi fanno male i piedi); ho mal di + অঙ্গ (Ho mal di testa, Ho mal di denti)", bn: "ব্যথা বলার দুটি উপায়। ক্রিয়া ব্যথার অঙ্গের সাথে মেলে (piacere-এর মতো): একবচনে fa, বহুবচনে fanno। ছোট রূপ: ho mal di + অঙ্গ, আর্টিকেল ছাড়া।", en: "Two ways: mi fa male + singular, mi fanno male + plural (verb agrees with the body part, like piacere), or ho mal di + body part without article.", whenToUse: "At the doctor, at work, school.",
      examples: [{ it: "Mi fanno male le gambe e ho mal di gola.", bn: "আমার পা ব্যথা আর গলা ব্যথা।", en: "My legs hurt and I have a sore throat.", kind: 'positive' }, { it: "Non mi fa male niente, sto bene.", bn: "কিছুই ব্যথা নেই, ভালো আছি।", en: "Nothing hurts, I am fine.", kind: 'negative' }, { it: "Dove Le fa male?", bn: "আপনার কোথায় ব্যথা?", en: "Where does it hurt?", kind: 'question' }],
      commonMistakes: ["Mi fa male i piedi (হবে fanno)", "Ho male la testa (হবে Ho mal di testa)"] }),
    grammar(U, 2, { name: "Plurali irregolari del corpo", form: "la mano → le mani; il braccio → le braccia; il ginocchio → le ginocchia; il dito → le dita; l'orecchio → le orecchie; l'occhio → gli occhi", bn: "শরীরের কিছু অঙ্গের বহুবচন অনিয়মিত। বিশেষত -o পুংলিঙ্গ শব্দ বহুবচনে -a ও স্ত্রীলিঙ্গ হয়: il braccio → le braccia, il dito → le dita। la mano স্ত্রীলিঙ্গ কিন্তু -o দিয়ে শেষ।", en: "Some body parts have irregular plurals: masculine -o nouns become feminine -a (le braccia, le dita, le ginocchia). la mano is feminine with -o.", whenToUse: "Describing symptoms.",
      examples: [{ it: "Mi fanno male le dita della mano destra.", bn: "ডান হাতের আঙুলগুলো ব্যথা।", en: "The fingers of my right hand hurt.", kind: 'positive' }, { it: "Non ho le ginocchia gonfie.", bn: "আমার হাঁটু ফোলা নয়।", en: "My knees are not swollen.", kind: 'negative' }, { it: "Si lava le mani prima di mangiare?", bn: "খাওয়ার আগে হাত ধোন?", en: "Do you wash your hands before eating?", kind: 'question' }],
      commonMistakes: ["i bracci (হবে le braccia)", "le mane (হবে le mani)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ডাক্তারের কাছে", lines: [{ speaker: "Medico", it: "Buongiorno, che cosa c'è?", bn: "সুপ্রভাত, কী সমস্যা?", en: "Good morning, what is wrong?" }, { speaker: "Rahim", it: "Da tre giorni ho la febbre e la tosse. Mi fa male anche la gola.", bn: "তিন দিন ধরে জ্বর আর কাশি। গলাও ব্যথা।", en: "I have had a fever and a cough for three days. My throat hurts too." }, { speaker: "Medico", it: "Quanto è alta la febbre?", bn: "জ্বর কত?", en: "How high is the fever?" }, { speaker: "Rahim", it: "Trentotto e mezzo. E mi fanno male le ossa.", bn: "সাড়ে আটত্রিশ। আর হাড়ে ব্যথা।", en: "Thirty-eight and a half. And my bones ache." }] },
    { id: 'd2', title: "কাজে আঘাত", lines: [{ speaker: "Capo", it: "Karim, che cosa è successo?", bn: "করিম, কী হয়েছে?", en: "Karim, what happened?" }, { speaker: "Karim", it: "Mi fa male il braccio. Ho sollevato una cassa pesante.", bn: "হাত ব্যথা। একটা ভারী বাক্স তুলেছি।", en: "My arm hurts. I lifted a heavy box." }, { speaker: "Capo", it: "Vai subito al pronto soccorso. Ti accompagno.", bn: "এখনই জরুরি বিভাগে যাও। আমি সাথে যাচ্ছি।", en: "Go to A&E right away. I will go with you." }, { speaker: "Karim", it: "Grazie. Devo compilare il modulo per l'infortunio?", bn: "ধন্যবাদ। দুর্ঘটনার ফর্ম পূরণ করতে হবে?", en: "Thank you. Do I have to fill in the accident form?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "pain", "Mi ___ male i piedi.", ["fanno", "fa", "fai", "faccio"], 0, "বহুবচন: fanno।", "fanno."),
    mcq(U, 2, 'grammar', "pain", "Mi ___ male la testa.", ["fa", "fanno", "faccio", "fai"], 0, "একবচন: fa।", "fa."),
    mcq(U, 3, 'grammar', "pain", "\"I have a toothache\" is:", ["Ho mal di denti.", "Ho male i denti.", "Mi fa mal di denti.", "Sono mal di denti."], 0, "ho mal di + অঙ্গ।", "Ho mal di denti."),
    mcq(U, 4, 'grammar', "plural", "il braccio → ___", ["le braccia", "i bracci", "le braccie", "i braccia"], 0, "অনিয়মিত: le braccia।", "le braccia."),
    mcq(U, 5, 'grammar', "plural", "la mano → ___", ["le mani", "le mane", "i mani", "le manos"], 0, "অনিয়মিত: le mani।", "le mani."),
    mcq(U, 6, 'vocabulary', "health", "\"la tosse\" is:", ["cough", "fever", "cold", "headache"], 0, "tosse = কাশি।", "Cough."),
    mcq(U, 7, 'reading', "note", "Read: \"Mio figlio oggi non viene a scuola: ha la febbre e mal di pancia.\" Why is the child absent?", ["fever and stomach ache", "a broken arm", "a cold", "a toothache"], 0, "সঠিক উত্তর: febbre e mal di pancia।", "Fever and stomach ache."),
    mcq(U, 8, 'reading', "info", "Read: \"Per urgenze di notte e nei festivi chiamare la Guardia Medica.\" When do you call the Guardia Medica?", ["at night and on holidays", "every morning", "for appointments with your GP", "never"], 0, "সঠিক উত্তর: di notte e nei festivi।", "Nights and holidays."),
  ],
  writing: { id: `${U}-w`, taskBn: "সন্তানের স্কুলে শিক্ষককে লিখুন যে আজ সে আসবে না: কী সমস্যা, কতদিন ধরে, ডাক্তারের কাছে যাবেন।", taskEn: "Write to your child's teacher that the child will not come today: what is wrong, for how long, that you are going to the doctor.", minWords: 25, maxWords: 55, usefulPhrases: ["Gentile maestra,", "oggi mio figlio / mia figlia non viene ...", "ha la febbre ...", "andiamo dal medico ..."], model: "Gentile maestra,\noggi mia figlia Mitu non viene a scuola perché ha la febbre e mal di gola da ieri sera. Le fa male anche la testa. Oggi pomeriggio andiamo dal medico di base.\nCordiali saluti,\nNadia Akter", checklist: ["উপসর্গ", "fa / fanno বা ho mal di", "বিনয়ী"] },
  speaking: { id: `${U}-s`, promptIt: "Dal medico: descrivete due sintomi, da quanto tempo li avete e dove vi fa male.", promptBn: "ডাক্তারের কাছে: দুটি উপসর্গ, কতদিন ধরে, কোথায় ব্যথা বলুন।", sample: "Buongiorno dottore. Da due giorni ho la tosse e mal di gola. Mi fa male anche la schiena. Non ho la febbre.", checklist: ["mi fa male / ho mal di", "da + সময়", "দুটি উপসর্গ"] },
};
