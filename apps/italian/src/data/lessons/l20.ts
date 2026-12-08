import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l20';
export const l20: Lesson = {
  id: U, unit: 20,
  objectives: ["সময় জিজ্ঞেস করতে ও বলতে পারব।", "কোনো কিছু কয়টায় হয় বলতে পারব।", "খোলা-বন্ধের সময় বুঝতে পারব।"],
  vocabulary: [
    vocab(U, 1, "l'ora", "le ore", "/ˈlora/", "লোরা", 'noun', "ঘণ্টা, সময়", "hour, time", "time", ["Che ora è? / Che ore sono?", "কয়টা বাজে?", "What time is it?"]),
    vocab(U, 2, "il minuto", "i minuti", "/il miˈnuto/", "ইল মিনুতো", 'noun', "মিনিট", "minute", "time", ["L'autobus arriva tra cinque minuti.", "বাস পাঁচ মিনিটে আসছে।", "The bus arrives in five minutes."]),
    vocab(U, 3, "mezzo", "mezza", "/ˈmɛddzo/", "মেদ্‌জো", 'adjective', "অর্ধেক, সাড়ে", "half", "time", ["Sono le tre e mezza.", "সাড়ে তিনটা বাজে।", "It is half past three."]),
    vocab(U, 4, "il quarto", "i quarti", "/il ˈkwarto/", "ইল কুয়ার্তো", 'noun', "পোয়া (১৫ মিনিট)", "quarter", "time", ["Sono le sei e un quarto.", "সোয়া ছয়টা বাজে।", "It is a quarter past six."]),
    vocab(U, 5, "mezzogiorno", "—", "/meddzoˈdʒorno/", "মেদ্‌জোজর্নো", 'noun', "দুপুর ১২টা", "midday", "time", ["Pranziamo a mezzogiorno.", "আমরা দুপুর বারোটায় খাই।", "We have lunch at midday."]),
    vocab(U, 6, "mezzanotte", "—", "/meddzaˈnɔtte/", "মেদ্‌জানত্তে", 'noun', "মধ্যরাত", "midnight", "time", ["Il turno finisce a mezzanotte.", "শিফট মধ্যরাতে শেষ হয়।", "The shift ends at midnight."]),
    vocab(U, 7, "l'orario", "gli orari", "/loˈrarjo/", "লোরারিয়ো", 'noun', "সময়সূচি", "timetable, hours", "time", ["Qual è l'orario della banca?", "ব্যাংকের সময়সূচি কী?", "What are the bank's opening hours?"]),
    vocab(U, 8, "chiudere", "chiudo, ho chiuso", "/ˈkjudere/", "কিয়ুদেরে", 'verb', "বন্ধ করা / হওয়া", "to close", "time", ["Il supermercato chiude alle venti.", "সুপারমার্কেট রাত আটটায় বন্ধ হয়।", "The supermarket closes at 8 pm."]),
    vocab(U, 9, "in ritardo", "—", "/in riˈtardo/", "ইন রিতার্দো", 'phrase', "দেরিতে", "late", "time", ["Scusi, sono in ritardo.", "মাফ করবেন, আমার দেরি হয়েছে।", "Sorry, I am late."]),
    vocab(U, 10, "in anticipo", "—", "/in anˈtitʃipo/", "ইন আন্তিচিপো", 'phrase', "আগেভাগে", "early (ahead of time)", "time", ["Arrivo sempre in anticipo.", "আমি সবসময় আগেভাগে পৌঁছাই।", "I always arrive early."]),
    vocab(U, 11, "la mattina", "le mattine", "/la matˈtina/", "লা মাত্তিনা", 'noun', "সকাল", "morning", "time", ["La mattina lavoro in un albergo.", "সকালে আমি একটা হোটেলে কাজ করি।", "In the morning I work in a hotel."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Che ore sono?", form: "Sono le + সংখ্যা (Sono le due, Sono le otto e dieci); কিন্তু È l'una, È mezzogiorno, È mezzanotte; e un quarto, e mezza, meno un quarto", bn: "সময় বলতে Sono le + ঘণ্টা (বহুবচন)। একটা বাজলে È l'una (একবচন)। মিনিট যোগে e, বিয়োগে meno: le otto meno dieci = আটটা বাজতে দশ। অফিসিয়াল সময়ে ২৪ ঘণ্টা: le diciotto = সন্ধ্যা ছয়টা।", en: "Sono le + hour; but È l'una, È mezzogiorno. Add minutes with e, subtract with meno. Official times use the 24-hour clock: le diciotto.", whenToUse: "Asking and telling the time.",
      examples: [{ it: "Sono le nove meno un quarto.", bn: "নয়টা বাজতে পনেরো।", en: "It is a quarter to nine.", kind: 'positive' }, { it: "Non è l'una, sono le due.", bn: "একটা নয়, দুইটা বাজে।", en: "It is not one o'clock, it is two.", kind: 'negative' }, { it: "Scusi, che ore sono?", bn: "মাফ করবেন, কয়টা বাজে?", en: "Excuse me, what time is it?", kind: 'question' }],
      commonMistakes: ["Sono l'una (হবে È l'una)", "È le tre (হবে Sono le tre)"] }),
    grammar(U, 2, { name: "A che ora?", form: "A che ora ...? → alle + সংখ্যা (alle sette); all'una; a mezzogiorno; dalle ... alle ... (থেকে ... পর্যন্ত)", bn: "কোনো কিছু কয়টায় হয়: A che ora? উত্তরে alle (a + le): alle otto। একটায়: all'una। দোকানের সময়: dalle nove alle tredici।", en: "At what time: A che ora? Answer alle + hour (alle otto), all'una. Opening times: dalle nove alle tredici.", whenToUse: "Appointments, shops, transport.",
      examples: [{ it: "La lezione comincia alle sei e finisce alle otto.", bn: "ক্লাস ছয়টায় শুরু, আটটায় শেষ।", en: "The lesson starts at six and ends at eight.", kind: 'positive' }, { it: "La banca non apre il pomeriggio.", bn: "ব্যাংক বিকেলে খোলে না।", en: "The bank does not open in the afternoon.", kind: 'negative' }, { it: "A che ora parte il treno?", bn: "ট্রেন কয়টায় ছাড়ে?", en: "What time does the train leave?", kind: 'question' }],
      commonMistakes: ["a le otto (হবে alle otto)", "alla una (হবে all'una)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ব্যাংকের সময়", lines: [{ speaker: "Rahim", it: "Scusi, a che ora apre la banca?", bn: "মাফ করবেন, ব্যাংক কয়টায় খোলে?", en: "Excuse me, what time does the bank open?" }, { speaker: "Signora", it: "Alle otto e mezza.", bn: "সাড়ে আটটায়।", en: "At half past eight." }, { speaker: "Rahim", it: "E chiude a che ora?", bn: "আর কয়টায় বন্ধ হয়?", en: "And what time does it close?" }, { speaker: "Signora", it: "Alle tredici e trenta. Il pomeriggio apre solo dalle quattordici e quarantacinque alle sedici.", bn: "দেড়টায়। বিকেলে শুধু পৌনে তিনটা থেকে চারটা খোলা।", en: "At half past one. In the afternoon it is only open from 2.45 to 4." }] },
    { id: 'd2', title: "দেরি", lines: [{ speaker: "Capo", it: "Karim, sei in ritardo! Sono le otto e venti.", bn: "করিম, তুমি দেরি করেছ! আটটা বিশ বাজে।", en: "Karim, you are late! It is twenty past eight." }, { speaker: "Karim", it: "Mi scusi, l'autobus è arrivato in ritardo.", bn: "মাফ করবেন, বাস দেরিতে এসেছে।", en: "I am sorry, the bus arrived late." }, { speaker: "Capo", it: "Va bene. Domani alle otto, per favore.", bn: "ঠিক আছে। কাল আটটায়, দয়া করে।", en: "OK. Tomorrow at eight, please." }, { speaker: "Karim", it: "Certo. Domani arrivo in anticipo.", bn: "অবশ্যই। কাল আগেভাগে আসব।", en: "Of course. Tomorrow I will arrive early." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "time", "It is 1:00. You say:", ["È l'una.", "Sono le una.", "Sono l'una.", "È la una."], 0, "একটা: È l'una।", "È l'una."),
    mcq(U, 2, 'grammar', "time", "It is 3:30. You say:", ["Sono le tre e mezza.", "È le tre e mezza.", "Sono tre e mezzo.", "Sono le tre meno mezza."], 0, "সঠিক উত্তর: Sono le + e mezza।", "Sono le tre e mezza."),
    mcq(U, 3, 'grammar', "time", "7:45 is:", ["le otto meno un quarto", "le sette meno un quarto", "le sette e un quarto", "le otto e un quarto"], 0, "আটটা বাজতে পনেরো।", "Eight minus a quarter."),
    mcq(U, 4, 'grammar', "time", "The shop opens ___ nove.", ["alle", "a le", "alla", "all'"], 0, "সঠিক উত্তর: a + le = alle।", "alle."),
    mcq(U, 5, 'vocabulary', "time", "\"in ritardo\" means:", ["late", "early", "on time", "tomorrow"], 0, "in ritardo = দেরিতে।", "Late."),
    mcq(U, 6, 'vocabulary', "time", "\"le diciotto\" is:", ["6 pm", "8 am", "6 am", "8 pm"], 0, "২৪ ঘণ্টায় ১৮ = সন্ধ্যা ৬টা।", "6 pm."),
    mcq(U, 7, 'reading', "sign", "Read: \"Orario: lun-ven 9:00-13:00 / 15:00-19:00. Sabato chiuso.\" Is it open on Saturday?", ["No.", "Yes, in the morning.", "Yes, all day.", "Only in the afternoon."], 0, "Sabato chiuso = শনিবার বন্ধ।", "Closed on Saturday."),
    mcq(U, 8, 'reading', "sign", "Same sign: at 14:00 on Tuesday the shop is:", ["closed", "open", "open until 15:00", "open all day"], 0, "১৩:০০ থেকে ১৫:০০ বন্ধ।", "Closed 13 to 15."),
  ],
  writing: { id: `${U}-w`, taskBn: "সহকর্মীকে লিখুন আপনার কাজের সময়সূচি: কোন দিন, কয়টা থেকে কয়টা।", taskEn: "Write to a colleague about your work timetable: which days, from what time to what time.", minWords: 20, maxWords: 50, usefulPhrases: ["Lavoro dalle ... alle ...", "Il lunedì ...", "Comincio alle ...", "Finisco alle ..."], model: "Ciao Luca!\nQuesta settimana lavoro dal lunedì al venerdì. Comincio alle sette e finisco alle quindici. Il giovedì faccio il turno di notte, dalle ventidue alle sei. Il sabato sono libero!\nKarim", checklist: ["dalle ... alle", "alle / all'una সঠিক", "দিনের নাম"] },
  speaking: { id: `${U}-s`, promptIt: "Chiedete a che ora apre e chiude un ufficio, poi dite che ore sono adesso.", promptBn: "একটি অফিস কয়টায় খোলে ও বন্ধ হয় জিজ্ঞেস করুন, তারপর এখন কয়টা বাজে বলুন।", sample: "Scusi, a che ora apre l'ufficio? E a che ora chiude? Grazie. Adesso sono le dieci e un quarto.", checklist: ["A che ora ...?", "alle সঠিক", "Sono le / È l'una"] },
};
