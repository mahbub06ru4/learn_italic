import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l08';
export const l08: Lesson = {
  id: U, unit: 8,
  objectives: ["সপ্তাহের দিন ও মাসের নাম বলতে পারব।", "তারিখ বলতে ও লিখতে পারব।", "জন্মদিন জিজ্ঞেস করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "il giorno", "i giorni", "/il ˈdʒorno/", "ইল জর্নো", 'noun', "দিন", "day", "time", ["Che giorno è oggi?", "আজ কী বার?", "What day is it today?"]),
    vocab(U, 2, "la settimana", "le settimane", "/la settiˈmana/", "লা সেত্তিমানা", 'noun', "সপ্তাহ", "week", "time", ["Lavoro cinque giorni alla settimana.", "আমি সপ্তাহে পাঁচ দিন কাজ করি।", "I work five days a week."]),
    vocab(U, 3, "il mese", "i mesi", "/il ˈmeze/", "ইল মেজে", 'noun', "মাস", "month", "time", ["Il corso dura tre mesi.", "কোর্সটি তিন মাসের।", "The course lasts three months."]),
    vocab(U, 4, "lunedì", "—", "/luneˈdi/", "লুনেদি", 'noun', "সোমবার", "Monday", "time", ["Il lunedì vado a scuola.", "সোমবার আমি স্কুলে যাই।", "On Mondays I go to school."]),
    vocab(U, 5, "venerdì", "—", "/venerˈdi/", "ভেনেরদি", 'noun', "শুক্রবার", "Friday", "time", ["Venerdì vado in moschea.", "শুক্রবার আমি মসজিদে যাই।", "On Friday I go to the mosque."]),
    vocab(U, 6, "domenica", "—", "/doˈmenika/", "দোমেনিকা", 'noun', "রবিবার", "Sunday", "time", ["La domenica i negozi sono chiusi.", "রবিবার দোকানপাট বন্ধ থাকে।", "On Sundays the shops are closed."]),
    vocab(U, 7, "oggi", "—", "/ˈɔddʒi/", "অজ্জি", 'other', "আজ", "today", "time", ["Oggi è il due maggio.", "আজ ২ মে।", "Today is 2 May."]),
    vocab(U, 8, "domani", "—", "/doˈmani/", "দোমানি", 'other', "আগামীকাল", "tomorrow", "time", ["Domani ho un appuntamento.", "কাল আমার একটা অ্যাপয়েন্টমেন্ট আছে।", "Tomorrow I have an appointment."]),
    vocab(U, 9, "il compleanno", "i compleanni", "/il kompleˈanno/", "ইল কম্প্লেয়ান্নো", 'noun', "জন্মদিন", "birthday", "time", ["Buon compleanno, Nadia!", "শুভ জন্মদিন, নাদিয়া!", "Happy birthday, Nadia!"]),
    vocab(U, 10, "gennaio", "—", "/dʒenˈnajo/", "জেন্নাইয়ো", 'noun', "জানুয়ারি", "January", "time", ["A gennaio fa freddo.", "জানুয়ারিতে ঠান্ডা পড়ে।", "In January it is cold."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Giorni e mesi", form: "lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica; gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre", bn: "ইতালিয়ানে দিন ও মাসের নাম ছোট হাতের অক্ষরে লেখা হয়। il lunedì (আর্টিকেলসহ) = প্রতি সোমবার; lunedì (আর্টিকেল ছাড়া) = এই সোমবার। মাসের আগে a বা in: a maggio।", en: "Days and months have no capital letter. il lunedì = every Monday; lunedì = this Monday. Months take a or in: a maggio.", whenToUse: "Dates, timetables, appointments.",
      examples: [{ it: "Il sabato non lavoro.", bn: "শনিবারে আমি কাজ করি না।", en: "I do not work on Saturdays.", kind: 'positive' }, { it: "Il corso non comincia a luglio, comincia a settembre.", bn: "কোর্স জুলাইতে নয়, সেপ্টেম্বরে শুরু।", en: "The course does not start in July, it starts in September.", kind: 'negative' }, { it: "Martedì sei libero?", bn: "মঙ্গলবার তুমি ফাঁকা?", en: "Are you free on Tuesday?", kind: 'question' }],
      commonMistakes: ["Lunedì / Maggio বড় হাতে লেখা", "il lunedì ও lunedì গুলিয়ে ফেলা"] }),
    grammar(U, 2, { name: "La data", form: "il + সংখ্যা + মাস: il 3 maggio, il 21 aprile; ১ তারিখে: il primo (l'1) gennaio; Quanti ne abbiamo oggi? / Che giorno è oggi?", bn: "তারিখে il + সংখ্যা + মাস, যেমন il 21 aprile। মাসের প্রথম দিন: il primo। লেখায় দিন/মাস/বছর: 21/04/2025। জন্মদিন: Il mio compleanno è il ...", en: "Dates: il + number + month (il 21 aprile); the first is il primo. Written dates go day/month/year.", whenToUse: "Forms, appointments, birthdays.",
      examples: [{ it: "Il mio compleanno è il 15 agosto.", bn: "আমার জন্মদিন ১৫ আগস্ট।", en: "My birthday is 15 August.", kind: 'positive' }, { it: "Oggi non è il primo, è il due.", bn: "আজ ১ তারিখ নয়, ২ তারিখ।", en: "Today is not the first, it is the second.", kind: 'negative' }, { it: "Quando è il tuo compleanno?", bn: "তোমার জন্মদিন কবে?", en: "When is your birthday?", kind: 'question' }],
      commonMistakes: ["il aprile 21 (ইংরেজি ক্রম)", "আর্টিকেল বাদ দেওয়া"] }),
  ],
  dialogues: [
    { id: 'd1', title: "জন্মদিন", lines: [{ speaker: "Sara", it: "Nadia, quando è il tuo compleanno?", bn: "নাদিয়া, তোমার জন্মদিন কবে?", en: "Nadia, when is your birthday?" }, { speaker: "Nadia", it: "Il 12 marzo. E il tuo?", bn: "১২ মার্চ। আর তোমার?", en: "12 March. And yours?" }, { speaker: "Sara", it: "Il 30 ottobre.", bn: "৩০ অক্টোবর।", en: "30 October." }, { speaker: "Nadia", it: "Allora a ottobre facciamo una festa!", bn: "তাহলে অক্টোবরে আমরা একটা পার্টি করব!", en: "Then in October we will have a party!" }] },
    { id: 'd2', title: "কোর্সের দিন", lines: [{ speaker: "Rahim", it: "Scusi, quando ci sono le lezioni?", bn: "মাফ করবেন, ক্লাস কবে কবে?", en: "Excuse me, when are the lessons?" }, { speaker: "Segretaria", it: "Il lunedì e il giovedì, dalle sei alle otto.", bn: "প্রতি সোমবার ও বৃহস্পতিবার, ছয়টা থেকে আটটা।", en: "On Mondays and Thursdays, from six to eight." }, { speaker: "Rahim", it: "E il corso comincia quando?", bn: "আর কোর্স কবে শুরু?", en: "And when does the course start?" }, { speaker: "Segretaria", it: "Lunedì 2 febbraio.", bn: "সোমবার, ২ ফেব্রুয়ারি।", en: "Monday 2 February." }] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', "time", "The day after \"lunedì\" is:", ["martedì", "mercoledì", "domenica", "sabato"], 0, "সোমবারের পরে মঙ্গলবার।", "Tuesday."),
    mcq(U, 2, 'vocabulary', "time", "\"agosto\" is:", ["August", "April", "autumn", "Sunday"], 0, "agosto = আগস্ট।", "August."),
    mcq(U, 3, 'grammar', "dates", "Correct date:", ["il 21 aprile", "aprile il 21", "il aprile 21", "21 di Aprile"], 0, "il + সংখ্যা + মাস, ছোট হাতে।", "il + number + month."),
    mcq(U, 4, 'grammar', "dates", "\"il lunedì\" means:", ["every Monday", "this Monday only", "last Monday", "on Monday morning"], 0, "আর্টিকেলসহ = প্রতি সোমবার।", "Every Monday."),
    mcq(U, 5, 'vocabulary', "time", "\"domani\" means:", ["tomorrow", "today", "yesterday", "Sunday"], 0, "domani = আগামীকাল।", "Tomorrow."),
    mcq(U, 6, 'grammar', "dates", "The first of May is:", ["il primo maggio", "il uno maggio", "l'uno di maggio", "maggio primo"], 0, "মাসের প্রথম দিন: il primo।", "il primo."),
    mcq(U, 7, 'reading', "notice", "Read: \"Ufficio chiuso dal 24 dicembre al 6 gennaio.\" When does the office open again?", ["7 January", "24 December", "6 December", "1 January"], 0, "৬ জানুয়ারি পর্যন্ত বন্ধ, তাই ৭ তারিখে খোলে।", "Closed until 6 January."),
    mcq(U, 8, 'reading', "notice", "Read: \"Mercato: ogni sabato, 8-13.\" When is the market?", ["every Saturday morning", "every day", "Sunday afternoon", "once a month"], 0, "ogni sabato = প্রতি শনিবার।", "Every Saturday, 8 to 1."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন ইতালিয়ান বন্ধুকে লিখুন: আপনার জন্মদিন কবে, আর কোন দিনগুলোতে ক্লাস বা কাজ থাকে।", taskEn: "Write to an Italian friend: when your birthday is and which days you have class or work.", minWords: 20, maxWords: 45, usefulPhrases: ["Il mio compleanno è il ...", "Il lunedì ...", "Il sabato e la domenica ...", "E tu?"], model: "Ciao Marco!\nIl mio compleanno è il 9 novembre. Il lunedì, il mercoledì e il venerdì vado a lezione di italiano. Il sabato lavoro in un ristorante. La domenica sono libero. E tu?", checklist: ["তারিখ il + সংখ্যা + মাস", "দিন ও মাস ছোট হাতে", "il lunedì (প্রতি) ব্যবহার"] },
  speaking: { id: `${U}-s`, promptIt: "Dite la data di oggi, il vostro compleanno e i giorni in cui lavorate o studiate.", promptBn: "আজকের তারিখ, আপনার জন্মদিন এবং কোন দিনগুলোতে কাজ বা পড়াশোনা করেন বলুন।", sample: "Oggi è il 10 aprile. Il mio compleanno è il 2 luglio. Studio il martedì e il giovedì. Il sabato lavoro.", checklist: ["আজকের তারিখ", "জন্মদিন", "কমপক্ষে দুটি দিন"] },
};
