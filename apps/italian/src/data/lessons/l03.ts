import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l03';
export const l03: Lesson = {
  id: U, unit: 3,
  objectives: ["দিনের সময় অনুযায়ী সম্ভাষণ জানাতে পারব।", "tu ও Lei-এর পার্থক্য বুঝে ব্যবহার করতে পারব।", "ধন্যবাদ, দয়া করে ও মাফ করবেন বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "ciao", "—", "/ˈtʃao/", "চাও", 'phrase', "হাই / বিদায় (অনানুষ্ঠানিক)", "hi, bye (informal)", "greetings", ["Ciao Marco, come stai?", "হাই মার্কো, কেমন আছ?", "Hi Marco, how are you?"]),
    vocab(U, 2, "buongiorno", "—", "/bwɔnˈdʒorno/", "বুয়োনজর্নো", 'phrase', "সুপ্রভাত / শুভ দিন", "good morning, good day", "greetings", ["Buongiorno, signora Rossi.", "সুপ্রভাত, মিসেস রসি।", "Good morning, Mrs Rossi."]),
    vocab(U, 3, "buonasera", "—", "/bwɔnaˈsera/", "বুয়োনাসেরা", 'phrase', "শুভ সন্ধ্যা", "good evening", "greetings", ["Buonasera, dottore.", "শুভ সন্ধ্যা, ডাক্তার সাহেব।", "Good evening, doctor."]),
    vocab(U, 4, "buonanotte", "—", "/bwɔnaˈnɔtte/", "বুয়োনানত্তে", 'phrase', "শুভ রাত্রি", "good night", "greetings", ["Buonanotte, a domani.", "শুভ রাত্রি, কাল দেখা হবে।", "Good night, see you tomorrow."]),
    vocab(U, 5, "arrivederci", "—", "/arriveˈdertʃi/", "আর্রিভেদের্চি", 'phrase', "বিদায় (আনুষ্ঠানিক)", "goodbye", "greetings", ["Arrivederci e grazie!", "বিদায় এবং ধন্যবাদ!", "Goodbye and thank you!"]),
    vocab(U, 6, "grazie", "—", "/ˈgrattsje/", "গ্রাৎসিয়ে", 'phrase', "ধন্যবাদ", "thank you", "courtesy", ["Grazie mille, Sara.", "অনেক ধন্যবাদ, সারা।", "Thanks a lot, Sara."]),
    vocab(U, 7, "prego", "—", "/ˈprɛgo/", "প্রেগো", 'phrase', "স্বাগতম / দয়া করে আসুন", "you are welcome, please", "courtesy", ["Grazie! Prego.", "ধন্যবাদ! স্বাগতম।", "Thank you! You are welcome."]),
    vocab(U, 8, "scusi", "—", "/ˈskuzi/", "স্কুজি", 'phrase', "মাফ করবেন (Lei)", "excuse me (formal)", "courtesy", ["Scusi, Lei è il signor Bianchi?", "মাফ করবেন, আপনি কি মিস্টার বিয়াংকি?", "Excuse me, are you Mr Bianchi?"]),
    vocab(U, 9, "per favore", "—", "/per faˈvore/", "পের ফাভোরে", 'phrase', "দয়া করে", "please", "courtesy", ["Un caffè, per favore.", "একটা কফি, দয়া করে।", "A coffee, please."]),
    vocab(U, 10, "il signore", "i signori", "/il siɲˈɲore/", "ইল সিন্যোরে", 'noun', "ভদ্রলোক, জনাব", "gentleman, Mr", "people", ["Buongiorno, signor Rossi.", "সুপ্রভাত, মিস্টার রসি।", "Good morning, Mr Rossi."]),
    vocab(U, 11, "la signora", "le signore", "/la siɲˈɲora/", "লা সিন্যোরা", 'noun', "ভদ্রমহিলা, মিসেস", "lady, Mrs", "people", ["La signora Bianchi è qui.", "মিসেস বিয়াংকি এখানে।", "Mrs Bianchi is here."]),
  ],
  grammar: [
    grammar(U, 1, { name: "tu e Lei", form: "tu (অনানুষ্ঠানিক): Come stai? / Lei (আনুষ্ঠানিক, বড় হাতের L): Come sta?", bn: "বন্ধু, পরিবার, শিশু ও সমবয়সীদের সাথে tu (তুমি)। অপরিচিত, বস, অফিস ও দোকানে Lei (আপনি)। Lei-এর সাথে ক্রিয়া তৃতীয় পুরুষের রূপ নেয়: Come sta?", en: "Use tu with friends, family and children; use Lei with strangers, bosses and officials. With Lei the verb is in the third person: Come sta?", whenToUse: "Choosing how to address someone.",
      examples: [{ it: "Buongiorno, signora. Come sta?", bn: "সুপ্রভাত, ম্যাডাম। কেমন আছেন?", en: "Good morning, madam. How are you?", kind: 'positive' }, { it: "Con il direttore non uso il tu.", bn: "পরিচালকের সাথে আমি tu ব্যবহার করি না।", en: "I do not use tu with the director.", kind: 'negative' }, { it: "Ciao Luca, come stai?", bn: "হাই লুকা, কেমন আছ?", en: "Hi Luca, how are you?", kind: 'question' }],
      commonMistakes: ["অফিসে tu ব্যবহার", "Lei-এর সাথে stai বলা (হবে sta)"] }),
    grammar(U, 2, { name: "Saluti secondo l'ora", form: "buongiorno (সকাল-দুপুর), buonasera (বিকেল থেকে), buonanotte (ঘুমানোর আগে); ciao (অনানুষ্ঠানিক: হাই ও বিদায়), arrivederci / ArrivederLa (আনুষ্ঠানিক বিদায়)", bn: "ইতালিয়ানে দিনের সময় অনুযায়ী সম্ভাষণ বদলায়। buongiorno সাধারণত দুপুর পর্যন্ত, তারপর buonasera। buonanotte শুধু রাতে বিদায়ের সময়। ciao দেখা ও বিদায় দুটোতেই চলে, তবে শুধু অনানুষ্ঠানিক।", en: "Greetings change with the time of day: buongiorno until early afternoon, then buonasera; buonanotte only when leaving at night. ciao means both hi and bye, informally.", whenToUse: "Meeting and leaving people.",
      examples: [{ it: "Buonasera, un tavolo per due, per favore.", bn: "শুভ সন্ধ্যা, দুজনের জন্য একটা টেবিল, দয়া করে।", en: "Good evening, a table for two, please.", kind: 'positive' }, { it: "Non dico ciao al professore.", bn: "আমি শিক্ষককে ciao বলি না।", en: "I do not say ciao to the teacher.", kind: 'negative' }, { it: "Si dice buongiorno anche a mezzogiorno?", bn: "দুপুরেও কি buongiorno বলা হয়?", en: "Do you also say buongiorno at midday?", kind: 'question' }],
      commonMistakes: ["বস বা অফিসারকে ciao বলা", "সকালে দেখা হলে buonanotte বলা"] }),
  ],
  dialogues: [
    { id: 'd1', title: "অফিসে সকাল", lines: [{ speaker: "Rahim", it: "Buongiorno, signora.", bn: "সুপ্রভাত, ম্যাডাম।", en: "Good morning, madam." }, { speaker: "Signora Ferri", it: "Buongiorno! Come sta?", bn: "সুপ্রভাত! কেমন আছেন?", en: "Good morning! How are you?" }, { speaker: "Rahim", it: "Bene, grazie. E Lei?", bn: "ভালো, ধন্যবাদ। আর আপনি?", en: "Fine, thanks. And you?" }, { speaker: "Signora Ferri", it: "Molto bene, grazie.", bn: "খুব ভালো, ধন্যবাদ।", en: "Very well, thank you." }] },
    { id: 'd2', title: "বন্ধুর সাথে", lines: [{ speaker: "Nadia", it: "Ciao Luca!", bn: "হাই লুকা!", en: "Hi Luca!" }, { speaker: "Luca", it: "Ciao Nadia! Come stai?", bn: "হাই নাদিয়া! কেমন আছ?", en: "Hi Nadia! How are you?" }, { speaker: "Nadia", it: "Così così. Sono un po' stanca. E tu?", bn: "মোটামুটি। একটু ক্লান্ত। আর তুমি?", en: "So-so. I am a bit tired. And you?" }, { speaker: "Luca", it: "Benissimo! Ciao, a domani!", bn: "খুব ভালো! বিদায়, কাল দেখা হবে!", en: "Great! Bye, see you tomorrow!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "tu-Lei", "You meet a police officer. You say:", ["Buongiorno, come sta?", "Ciao, come stai?", "Ciao, come sta?", "Buonanotte, come stai?"], 0, "অপরিচিত কর্মকর্তার সাথে Lei: come sta।", "Lei with an official."),
    mcq(U, 2, 'grammar', "tu-Lei", "You meet your friend Sara. You say:", ["Ciao Sara, come stai?", "Buongiorno Sara, come sta?", "Arrivederci Sara.", "Scusi Sara, come sta?"], 0, "বন্ধুর সাথে tu: come stai।", "tu with a friend."),
    mcq(U, 3, 'vocabulary', "greetings", "It is 9 pm and you leave to go to bed. You say:", ["Buonanotte!", "Buongiorno!", "Buonasera!", "Piacere!"], 0, "ঘুমানোর আগে বিদায়: buonanotte।", "Buonanotte before bed."),
    mcq(U, 4, 'vocabulary', "greetings", "It is 6 pm and you enter a shop. You say:", ["Buonasera!", "Buonanotte!", "Arrivederci!", "Prego!"], 0, "সন্ধ্যায় দেখা হলে: buonasera।", "Buonasera in the evening."),
    mcq(U, 5, 'vocabulary', "courtesy", "Someone says \"Grazie!\". You answer:", ["Prego.", "Scusi.", "Ciao.", "Per favore."], 0, "ধন্যবাদের উত্তরে: prego।", "Prego answers grazie."),
    mcq(U, 6, 'vocabulary', "courtesy", "\"per favore\" means:", ["please", "thank you", "excuse me", "good evening"], 0, "per favore = দয়া করে।", "Please."),
    mcq(U, 7, 'reading', "dialogue", "Read: \"Buongiorno, signor Conti. Come sta?\" \"Bene, grazie. E Lei?\" Is this formal or informal?", ["formal", "informal", "a text message", "a goodbye"], 0, "sta ও Lei = আনুষ্ঠানিক।", "Formal (sta, Lei)."),
    mcq(U, 8, 'reading', "sign", "A sign in a shop says \"Buongiorno e benvenuti!\". It means:", ["Good morning and welcome!", "Goodbye and thank you!", "Closed today!", "Please wait!"], 0, "benvenuti = স্বাগতম।", "Good morning and welcome."),
  ],
  writing: { id: `${U}-w`, taskBn: "একটি ইতালিয়ান সহপাঠীকে ছোট্ট বার্তা লিখুন: সম্ভাষণ, কেমন আছে জিজ্ঞেস করুন, বিদায় জানান।", taskEn: "Write a short message to an Italian classmate: greet them, ask how they are, say goodbye.", minWords: 10, maxWords: 30, usefulPhrases: ["Ciao ...!", "Come stai?", "Io sto bene.", "A domani!"], model: "Ciao Marta!\nCome stai? Io sto bene, grazie. Oggi studio l'italiano.\nA domani!\nNadia", checklist: ["সম্ভাষণ আছে", "tu-রূপ (stai) ব্যবহার", "বিদায় দিয়ে শেষ"] },
  speaking: { id: `${U}-s`, promptIt: "Salutate un vicino anziano la mattina e un amico la sera. Usate Lei e tu.", promptBn: "সকালে একজন বয়স্ক প্রতিবেশী ও সন্ধ্যায় একজন বন্ধুকে সম্ভাষণ জানান। Lei ও tu ব্যবহার করুন।", sample: "Buongiorno, signor Moretti. Come sta? ... Ciao Paolo! Come stai? Buonasera!", checklist: ["সকালে buongiorno", "Lei-এর সাথে sta", "বন্ধুর সাথে ciao ও stai"] },
};
