import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l25';
export const l25: Lesson = {
  id: U, unit: 25,
  objectives: ["potere, dovere, volere ব্যবহার করতে পারব।", "অনুমতি চাইতে পারব (Posso ...?)।", "কী করতে হবে ও কী করতে চাই বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "potere", "posso, puoi, può, possiamo, potete, possono", "/poˈtere/", "পোতেরে", 'verb', "পারা", "can, to be able", "modals", ["Posso entrare?", "ভেতরে আসতে পারি?", "May I come in?"]),
    vocab(U, 2, "dovere", "devo, devi, deve, dobbiamo, dovete, devono", "/doˈvere/", "দোভেরে", 'verb', "করতে হওয়া", "must, to have to", "modals", ["Devo lavorare sabato.", "শনিবার আমাকে কাজ করতে হবে।", "I have to work on Saturday."]),
    vocab(U, 3, "volere", "voglio, vuoi, vuole, vogliamo, volete, vogliono", "/voˈlere/", "ভোলেরে", 'verb', "চাওয়া", "to want", "modals", ["Voglio imparare l'italiano.", "আমি ইতালিয়ান শিখতে চাই।", "I want to learn Italian."]),
    vocab(U, 4, "entrare", "entro, sono entrato", "/enˈtrare/", "এন্ত্রারে", 'verb', "ঢোকা", "to enter", "places", ["Possiamo entrare adesso?", "এখন কি ঢুকতে পারি?", "Can we go in now?"]),
    vocab(U, 5, "pagare", "pago, paghi, ho pagato", "/paˈgare/", "পাগারে", 'verb', "মূল্য দেওয়া", "to pay", "shopping", ["Posso pagare con la carta?", "কার্ডে দিতে পারি?", "Can I pay by card?"]),
    vocab(U, 6, "il permesso", "i permessi", "/il perˈmesso/", "ইল পের্মেস্‌সো", 'noun', "অনুমতি, ছুটি", "permission, leave", "work", ["Devo chiedere un permesso al capo.", "বসের কাছে ছুটি চাইতে হবে।", "I have to ask the boss for leave."]),
    vocab(U, 7, "aiutare", "aiuto, ho aiutato", "/ajuˈtare/", "আইয়ুতারে", 'verb', "সাহায্য করা", "to help", "social", ["Mi può aiutare, per favore?", "আমাকে একটু সাহায্য করবেন?", "Can you help me, please?"]),
    vocab(U, 8, "aprire la finestra", "—", "/aˈprire la fiˈnɛstra/", "আপ্রিরে লা ফিনেস্ত্রা", 'phrase', "জানালা খোলা", "to open the window", "classroom", ["Posso aprire la finestra?", "জানালাটা খুলতে পারি?", "May I open the window?"]),
    vocab(U, 9, "fumare", "fumo, ho fumato", "/fuˈmare/", "ফুমারে", 'verb', "ধূমপান করা", "to smoke", "rules", ["Qui non si può fumare.", "এখানে ধূমপান করা যায় না।", "You cannot smoke here."]),
    vocab(U, 10, "il documento", "i documenti", "/il dokuˈmento/", "ইল দোকুমেন্তো", 'noun', "নথি, পরিচয়পত্র", "document, ID", "offices", ["Deve portare un documento.", "আপনাকে একটা পরিচয়পত্র আনতে হবে।", "You must bring an ID document."]),
    vocab(U, 11, "subito", "—", "/ˈsubito/", "সুবিতো", 'other', "এখনই", "immediately", "time", ["Devo partire subito.", "আমাকে এখনই রওনা দিতে হবে।", "I have to leave right away."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Potere, dovere, volere + infinito", form: "potere: posso, puoi, può, possiamo, potete, possono; dovere: devo, devi, deve, dobbiamo, dovete, devono; volere: voglio, vuoi, vuole, vogliamo, volete, vogliono; + অসমাপিকা: Devo lavorare", bn: "এই তিনটি সহায়ক ক্রিয়ার পরে মূল ক্রিয়া অসমাপিকা (-are/-ere/-ire) রূপে। potere = পারা/অনুমতি, dovere = করতেই হবে, volere = চাওয়া। না-বাচক: Non posso venire।", en: "These modal verbs are followed by an infinitive. potere = can/may, dovere = must, volere = want. Negative: Non posso venire.", whenToUse: "Permission, obligation, wishes.",
      examples: [{ it: "Dobbiamo portare i documenti in questura.", bn: "আমাদের কোয়েস্তুরায় কাগজপত্র নিয়ে যেতে হবে।", en: "We have to take the documents to the police headquarters.", kind: 'positive' }, { it: "Oggi non posso venire, devo lavorare.", bn: "আজ আসতে পারব না, কাজ করতে হবে।", en: "I cannot come today, I have to work.", kind: 'negative' }, { it: "Vuoi bere qualcosa?", bn: "কিছু পান করতে চাও?", en: "Do you want something to drink?", kind: 'question' }],
      commonMistakes: ["Devo lavoro (হবে Devo lavorare)", "io posso-কে io pozzo লেখা"] }),
    grammar(U, 2, { name: "Chiedere il permesso e aiuto", form: "Posso + অসমাপিকা? (অনুমতি); Può / Potrebbe + অসমাপিকা? (বিনয়ী অনুরোধ, Lei); Vorrei (চাই, বিনয়ী) — voglio সরাসরি শোনায়", bn: "অনুমতি চাইতে Posso ...? অন্যকে কিছু করতে বলতে Può ...? (Lei) বা Puoi ...? (tu)। অফিস বা দোকানে voglio-এর বদলে vorrei বললে বেশি ভদ্র শোনায়।", en: "Ask permission with Posso ...? Ask someone to do something with Può ...? (Lei) or Puoi ...? (tu). In shops and offices vorrei is more polite than voglio.", whenToUse: "Offices, shops, workplace.",
      examples: [{ it: "Scusi, posso fare una domanda?", bn: "মাফ করবেন, একটা প্রশ্ন করতে পারি?", en: "Excuse me, may I ask a question?", kind: 'positive' }, { it: "Non può parcheggiare qui.", bn: "আপনি এখানে গাড়ি রাখতে পারবেন না।", en: "You cannot park here.", kind: 'negative' }, { it: "Può ripetere più piano, per favore?", bn: "আরেকটু ধীরে আবার বলবেন, দয়া করে?", en: "Can you repeat more slowly, please?", kind: 'question' }],
      commonMistakes: ["অফিসে Voglio un modulo (বলুন Vorrei un modulo)", "Posso tu aiutare? (হবে Puoi aiutarmi?)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "বসের কাছে", lines: [{ speaker: "Karim", it: "Buongiorno, posso parlare un momento?", bn: "সুপ্রভাত, একটু কথা বলতে পারি?", en: "Good morning, can I talk for a moment?" }, { speaker: "Capo", it: "Certo, Karim. Dimmi.", bn: "অবশ্যই, করিম। বলো।", en: "Of course, Karim. Tell me." }, { speaker: "Karim", it: "Venerdì devo andare in questura per il permesso di soggiorno. Posso avere un giorno di permesso?", bn: "শুক্রবার বসবাসের অনুমতির জন্য কোয়েস্তুরায় যেতে হবে। একদিন ছুটি পেতে পারি?", en: "On Friday I have to go to the police headquarters for my residence permit. Can I have a day off?" }, { speaker: "Capo", it: "Sì, va bene. Ma devi lavorare sabato.", bn: "হ্যাঁ, ঠিক আছে। তবে শনিবার কাজ করতে হবে।", en: "Yes, OK. But you have to work on Saturday." }] },
    { id: 'd2', title: "দোকানে", lines: [{ speaker: "Nadia", it: "Posso pagare con la carta?", bn: "কার্ডে দিতে পারি?", en: "Can I pay by card?" }, { speaker: "Commesso", it: "Sì, certo. Vuole una busta?", bn: "হ্যাঁ, অবশ্যই। ব্যাগ চান?", en: "Yes, of course. Do you want a bag?" }, { speaker: "Nadia", it: "No, grazie. Posso tornare per cambiare la taglia?", bn: "না, ধন্যবাদ। সাইজ বদলাতে ফিরে আসতে পারি?", en: "No, thanks. Can I come back to change the size?" }, { speaker: "Commesso", it: "Sì, deve portare lo scontrino.", bn: "হ্যাঁ, রসিদটা আনতে হবে।", en: "Yes, you must bring the receipt." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "modals", "Io ___ lavorare domani. (dovere)", ["devo", "dovo", "debbo lavoro", "deve"], 0, "সঠিক উত্তর: dovere: io devo।", "devo."),
    mcq(U, 2, 'grammar', "modals", "Tu ___ venire? (potere)", ["puoi", "può", "posso", "poti"], 0, "সঠিক উত্তর: potere: tu puoi।", "puoi."),
    mcq(U, 3, 'grammar', "modals", "Loro ___ imparare. (volere)", ["vogliono", "volono", "vuolono", "voglio"], 0, "সঠিক উত্তর: volere: loro vogliono।", "vogliono."),
    mcq(U, 4, 'grammar', "modals", "Correct:", ["Devo lavorare.", "Devo lavoro.", "Devo a lavorare.", "Devo di lavorare."], 0, "modal + অসমাপিকা, মাঝে কিছু নেই।", "Modal + infinitive."),
    mcq(U, 5, 'grammar', "politeness", "Most polite in an office:", ["Vorrei un modulo, per favore.", "Voglio un modulo.", "Dammi un modulo.", "Un modulo!"], 0, "vorrei বিনয়ী।", "vorrei is polite."),
    mcq(U, 6, 'vocabulary', "rules", "\"Non si può fumare\" means:", ["Smoking is not allowed.", "You must smoke.", "You can smoke.", "Smoking area."], 0, "নিষেধাজ্ঞা।", "No smoking."),
    mcq(U, 7, 'reading', "sign", "Read: \"Per entrare dovete mostrare un documento.\" What must you do to enter?", ["show an ID", "pay", "wait", "phone first"], 0, "mostrare un documento = পরিচয়পত্র দেখানো।", "Show ID."),
    mcq(U, 8, 'reading', "message", "Read: \"Domani non posso venire al corso, devo accompagnare mia madre dal medico. Sumi\" Why can Sumi not come?", ["she must take her mother to the doctor", "she is ill", "she works", "she has an exam"], 0, "সঠিক উত্তর: accompagnare mia madre dal medico।", "Taking her mother to the doctor."),
  ],
  writing: { id: `${U}-w`, taskBn: "শিক্ষককে বার্তা লিখুন: আগামীকাল কেন আসতে পারবেন না, কী করতে হবে, এবং হোমওয়ার্ক পেতে পারেন কি না।", taskEn: "Write to your teacher: why you cannot come tomorrow, what you must do, and ask if you can get the homework.", minWords: 25, maxWords: 55, usefulPhrases: ["Domani non posso venire ...", "Devo ...", "Posso avere ...?", "Grazie mille."], model: "Gentile Laura,\ndomani non posso venire a lezione perché devo andare in questura per il permesso di soggiorno. Posso avere i compiti per email? Voglio studiare a casa.\nGrazie mille,\nRahim", checklist: ["non posso + কারণ", "devo + অসমাপিকা", "বিনয়ী অনুরোধ"] },
  speaking: { id: `${U}-s`, promptIt: "Al lavoro: chiedete al capo un giorno libero e spiegate perché.", promptBn: "কাজে: বসের কাছে একদিন ছুটি চান এবং কারণ বলুন।", sample: "Scusi, posso parlare un momento? Lunedì devo andare dal medico. Posso avere un giorno libero? Posso lavorare sabato invece.", checklist: ["Posso ...?", "Devo ...", "বিনয়ী স্বর"] },
};
