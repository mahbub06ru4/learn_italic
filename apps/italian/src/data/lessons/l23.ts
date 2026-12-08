import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l23';
export const l23: Lesson = {
  id: U, unit: 23,
  objectives: ["dire, uscire, stare, sapere ক্রিয়া ব্যবহার করতে পারব।", "stare দিয়ে কেমন আছি বলতে পারব।", "sapere ও conoscere-এর পার্থক্য বুঝতে পারব।"],
  vocabulary: [
    vocab(U, 1, "dire", "dico, dici, dice, diciamo, dite, dicono", "/ˈdire/", "দিরে", 'verb', "বলা", "to say, tell", "communication", ["Come si dice \"bus\" in italiano?", "ইতালিয়ানে \"bus\" কীভাবে বলে?", "How do you say \"bus\" in Italian?"]),
    vocab(U, 2, "uscire", "esco, esci, esce, usciamo, uscite, escono", "/uʃˈʃire/", "উশ্‌শিরে", 'verb', "বের হওয়া", "to go out", "daily life", ["Esco di casa alle sette.", "আমি সাতটায় বাড়ি থেকে বের হই।", "I leave home at seven."]),
    vocab(U, 3, "stare", "sto, stai, sta, stiamo, state, stanno", "/ˈstare/", "স্তারে", 'verb', "থাকা, অবস্থায় থাকা", "to stay, be (well/ill)", "daily life", ["Oggi sto male.", "আজ আমার শরীর খারাপ।", "I am not well today."]),
    vocab(U, 4, "sapere", "so, sai, sa, sappiamo, sapete, sanno", "/saˈpere/", "সাপেরে", 'verb', "জানা", "to know (a fact)", "communication", ["Sai dov'è la posta?", "জানো পোস্ট অফিস কোথায়?", "Do you know where the post office is?"]),
    vocab(U, 5, "conoscere", "conosco, ho conosciuto", "/koˈnoʃʃere/", "কোনোশ্‌শেরে", 'verb', "চেনা", "to know (a person, place)", "people", ["Conosci Karim?", "তুমি করিমকে চেনো?", "Do you know Karim?"]),
    vocab(U, 6, "bere", "bevo, bevi, beve, beviamo, bevete, bevono", "/ˈbere/", "বেরে", 'verb', "পান করা", "to drink", "food", ["Beviamo un tè insieme?", "একসাথে চা খাবো?", "Shall we have a tea together?"]),
    vocab(U, 7, "la verità", "le verità", "/la veriˈta/", "লা ভেরিতা", 'noun', "সত্য", "truth", "communication", ["Dico sempre la verità.", "আমি সবসময় সত্য বলি।", "I always tell the truth."]),
    vocab(U, 8, "stanco", "stanca, stanchi, stanche", "/ˈstaŋko/", "স্তাংকো", 'adjective', "ক্লান্ত", "tired", "feelings", ["Sono stanca dopo il lavoro.", "কাজের পরে আমি ক্লান্ত।", "I am tired after work."]),
    vocab(U, 9, "insieme", "—", "/inˈsjɛme/", "ইনসিয়েমে", 'other', "একসাথে", "together", "social", ["Usciamo insieme sabato?", "শনিবার একসাথে বের হবো?", "Shall we go out together on Saturday?"]),
    vocab(U, 10, "nuotare", "nuoto, ho nuotato", "/nwoˈtare/", "নুয়োতারে", 'verb', "সাঁতার কাটা", "to swim", "free time", ["Mio figlio sa nuotare.", "আমার ছেলে সাঁতার জানে।", "My son can swim."]),
    vocab(U, 11, "stasera", "—", "/staˈsera/", "স্তাসেরা", 'other', "আজ সন্ধ্যায়", "this evening", "time", ["Stasera esco con gli amici.", "আজ সন্ধ্যায় বন্ধুদের সাথে বের হচ্ছি।", "Tonight I am going out with friends."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Dire, uscire, stare, sapere", form: "dire: dico, dici, dice, diciamo, dite, dicono; uscire: esco, esci, esce, usciamo, uscite, escono; stare: sto, stai, sta, stiamo, state, stanno; sapere: so, sai, sa, sappiamo, sapete, sanno", bn: "এই চারটি অনিয়মিত। uscire-এ io, tu, lui, loro রূপ e দিয়ে শুরু (esco), noi ও voi u দিয়ে। stare দিয়ে স্বাস্থ্য ও অবস্থা: Come stai? Sto bene / male। stare + জায়গা = থাকা: Sto a casa।", en: "These four are irregular. uscire starts with e- in io, tu, lui, loro (esco) and u- in noi, voi. stare is used for health: Come stai? Sto bene. stare a casa = stay at home.", whenToUse: "Daily conversation.",
      examples: [{ it: "I bambini escono da scuola alle quattro.", bn: "বাচ্চারা চারটায় স্কুল থেকে বের হয়।", en: "The children come out of school at four.", kind: 'positive' }, { it: "Oggi non sto bene, sto a casa.", bn: "আজ ভালো নেই, বাড়িতে থাকছি।", en: "I am not well today, I am staying at home.", kind: 'negative' }, { it: "Che cosa dici?", bn: "কী বলছ?", en: "What are you saying?", kind: 'question' }],
      commonMistakes: ["io usco (হবে esco)", "Sono bene (হবে Sto bene)"] }),
    grammar(U, 2, { name: "Sapere o conoscere?", form: "sapere = তথ্য জানা (So dov'è) বা কিছু করতে পারা (So nuotare); conoscere = মানুষ, জায়গা চেনা (Conosco Sara, Conosco Roma)", bn: "sapere + বাক্য বা অসমাপিকা: So che ..., So guidare। conoscere + মানুষ বা জায়গা: Conosco un buon medico। ইংরেজিতে দুটোই know।", en: "sapere = know a fact or know how to do something. conoscere = know a person or place. English uses know for both.", whenToUse: "Asking for help, meeting people.",
      examples: [{ it: "Sai guidare? Sì, so guidare.", bn: "গাড়ি চালাতে জানো? হ্যাঁ, জানি।", en: "Can you drive? Yes, I can drive.", kind: 'positive' }, { it: "Non conosco bene Milano.", bn: "আমি মিলান ভালো চিনি না।", en: "I do not know Milan well.", kind: 'negative' }, { it: "Conosci un buon medico qui?", bn: "এখানে কোনো ভালো ডাক্তার চেনো?", en: "Do you know a good doctor here?", kind: 'question' }],
      commonMistakes: ["Conosco nuotare (হবে So nuotare)", "So Sara (হবে Conosco Sara)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "আজ সন্ধ্যা", lines: [{ speaker: "Luca", it: "Karim, usciamo stasera?", bn: "করিম, আজ সন্ধ্যায় বের হবো?", en: "Karim, shall we go out tonight?" }, { speaker: "Karim", it: "Non so... sono stanco. E poi domani lavoro presto.", bn: "জানি না... ক্লান্ত। আর কাল ভোরে কাজ।", en: "I do not know... I am tired. And I work early tomorrow." }, { speaker: "Luca", it: "Dai, beviamo solo un tè insieme!", bn: "চলো, শুধু একসাথে একটা চা খাই!", en: "Come on, let us just have a tea together!" }, { speaker: "Karim", it: "Va bene, ma esco solo un'ora.", bn: "ঠিক আছে, তবে মাত্র এক ঘণ্টা বের হবো।", en: "OK, but I will go out for just an hour." }] },
    { id: 'd2', title: "সাহায্য", lines: [{ speaker: "Nadia", it: "Sara, conosci un dentista qui vicino?", bn: "সারা, কাছাকাছি কোনো দাঁতের ডাক্তার চেনো?", en: "Sara, do you know a dentist near here?" }, { speaker: "Sara", it: "Sì, conosco la dottoressa Neri. È brava.", bn: "হ্যাঁ, ডাক্তার নেরিকে চিনি। ভালো ডাক্তার।", en: "Yes, I know Dr Neri. She is good." }, { speaker: "Nadia", it: "Sai il numero?", bn: "নম্বরটা জানো?", en: "Do you know the number?" }, { speaker: "Sara", it: "No, ma so dov'è lo studio: in via Verdi.", bn: "না, তবে চেম্বার কোথায় জানি: ভিয়া ভের্দিতে।", en: "No, but I know where the surgery is: on Via Verdi." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "uscire", "Io ___ alle sette.", ["esco", "usco", "uscio", "esce"], 0, "সঠিক উত্তর: uscire: io esco।", "esco."),
    mcq(U, 2, 'grammar', "stare", "Come stai? ___ bene, grazie.", ["Sto", "Sono", "Sta", "Stai"], 0, "স্বাস্থ্য: stare, io sto।", "Sto bene."),
    mcq(U, 3, 'grammar', "sapere", "Mia figlia ___ nuotare.", ["sa", "conosce", "sai", "sapa"], 0, "করতে পারা: sapere।", "sapere + infinitive."),
    mcq(U, 4, 'grammar', "conoscere", "___ Roma molto bene.", ["Conosco", "So", "Sono", "Sto"], 0, "জায়গা চেনা: conoscere।", "conoscere + place."),
    mcq(U, 5, 'grammar', "dire", "Loro ___ sempre la verità.", ["dicono", "dichono", "dicano", "dico"], 0, "সঠিক উত্তর: dire: loro dicono।", "dicono."),
    mcq(U, 6, 'vocabulary', "feelings", "\"stanco\" means:", ["tired", "sick", "sad", "bored"], 0, "stanco = ক্লান্ত।", "Tired."),
    mcq(U, 7, 'reading', "message", "Read: \"Stasera non esco, sto male. Ci vediamo domani? Ali\" Why is Ali staying in?", ["he is not well", "he is working", "he is studying", "he has no money"], 0, "sto male = শরীর খারাপ।", "He is unwell."),
    mcq(U, 8, 'reading', "message", "Same message: what does Ali suggest?", ["meeting tomorrow", "meeting tonight", "going to the doctor", "phoning later"], 0, "সঠিক উত্তর: Ci vediamo domani?", "Meeting tomorrow."),
  ],
  writing: { id: `${U}-w`, taskBn: "বন্ধুকে আজ সন্ধ্যায় বের হতে আমন্ত্রণ জানিয়ে বার্তা লিখুন এবং একটি তথ্য জিজ্ঞেস করুন (sapere / conoscere)।", taskEn: "Write a message inviting a friend to go out tonight and ask for some information (sapere / conoscere).", minWords: 20, maxWords: 50, usefulPhrases: ["Usciamo stasera?", "Sto bene / Sto ...", "Conosci ...?", "Sai ...?"], model: "Ciao Sara!\nCome stai? Io sto bene. Usciamo stasera? Conosci un bar tranquillo vicino alla stazione? Sai a che ora chiude? Beviamo un tè insieme!\nNadia", checklist: ["uscire বা stare", "sapere ও conoscere সঠিক", "আমন্ত্রণ"] },
  speaking: { id: `${U}-s`, promptIt: "Rispondete: come state oggi, cosa sapete fare bene, chi conoscete in Italia.", promptBn: "উত্তর দিন: আজ কেমন আছেন, কী ভালো করতে পারেন, ইতালিতে কাকে চেনেন।", sample: "Oggi sto abbastanza bene. So cucinare bene e so guidare. In Italia conosco il mio capo e due colleghi.", checklist: ["stare সঠিক", "sapere + অসমাপিকা", "conoscere + মানুষ"] },
};
