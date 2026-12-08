import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l06';
export const l06: Lesson = {
  id: U, unit: 6,
  objectives: ["নিজের জাতীয়তা বলতে পারব।", "জাতীয়তার বিশেষণের লিঙ্গ ঠিক রাখতে পারব।", "কোন ভাষা বলি তা জানাতে পারব।"],
  vocabulary: [
    vocab(U, 1, "il paese", "i paesi", "/il paˈeze/", "ইল পায়েজে", 'noun', "দেশ", "country", "countries", ["Il Bangladesh è un paese grande.", "বাংলাদেশ একটি বড় দেশ।", "Bangladesh is a big country."]),
    vocab(U, 2, "bengalese", "bengalesi", "/beŋgaˈlese/", "বেঙ্গালেজে", 'adjective', "বাংলাদেশি / বাঙালি", "Bangladeshi, Bengali", "countries", ["Sono bengalese, di Dhaka.", "আমি বাংলাদেশি, ঢাকার।", "I am Bangladeshi, from Dhaka."]),
    vocab(U, 3, "italiano", "italiana, italiani, italiane", "/itaˈljano/", "ইতালিয়ানো", 'adjective', "ইতালীয়", "Italian", "countries", ["Marco è italiano.", "মার্কো ইতালীয়।", "Marco is Italian."]),
    vocab(U, 4, "indiano", "indiana, indiani, indiane", "/inˈdjano/", "ইন্দিয়ানো", 'adjective', "ভারতীয়", "Indian", "countries", ["Priya è indiana.", "প্রিয়া ভারতীয়।", "Priya is Indian."]),
    vocab(U, 5, "inglese", "inglesi", "/iŋˈglese/", "ইংগ্লেজে", 'adjective', "ইংরেজ / ইংরেজি", "English", "countries", ["Parlo inglese e bengalese.", "আমি ইংরেজি ও বাংলা বলি।", "I speak English and Bengali."]),
    vocab(U, 6, "cinese", "cinesi", "/tʃiˈnese/", "চিনেজে", 'adjective', "চীনা", "Chinese", "countries", ["Il mio collega è cinese.", "আমার সহকর্মী চীনা।", "My colleague is Chinese."]),
    vocab(U, 7, "la lingua", "le lingue", "/la ˈliŋgwa/", "লা লিংগুয়া", 'noun', "ভাষা", "language", "languages", ["L'italiano è una bella lingua.", "ইতালিয়ান একটি সুন্দর ভাষা।", "Italian is a beautiful language."]),
    vocab(U, 8, "parlare", "parlo, ho parlato", "/parˈlare/", "পার্লারে", 'verb', "কথা বলা", "to speak", "languages", ["Parlo un po' di italiano.", "আমি একটু ইতালিয়ান বলি।", "I speak a little Italian."]),
    vocab(U, 9, "un po'", "—", "/um ˈpɔ/", "উন পো", 'phrase', "একটু", "a little", "languages", ["Capisco un po' l'italiano.", "আমি একটু ইতালিয়ান বুঝি।", "I understand a little Italian."]),
    vocab(U, 10, "l'Italia", "—", "/liˈtalja/", "লিতালিয়া", 'noun', "ইতালি", "Italy", "countries", ["Lavoro in Italia da due anni.", "আমি দুই বছর ধরে ইতালিতে কাজ করি।", "I have worked in Italy for two years."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Aggettivi di nazionalità", form: "-o / -a: italiano, italiana; -e (পুং ও স্ত্রী একই): bengalese, inglese, cinese; বহুবচন: italiani, italiane, bengalesi", bn: "জাতীয়তার বিশেষণ ছোট হাতের অক্ষরে লেখা হয়। -o দিয়ে শেষ হলে পুরুষের জন্য -o, নারীর জন্য -a। -e দিয়ে শেষ হলে দুটোর জন্যই -e।", en: "Nationality adjectives have no capital letter. -o adjectives change to -a for women; -e adjectives are the same for both.", whenToUse: "Saying your and others' nationality.",
      examples: [{ it: "Sara è italiana, Nadia è bengalese.", bn: "সারা ইতালীয়, নাদিয়া বাংলাদেশি।", en: "Sara is Italian, Nadia is Bangladeshi.", kind: 'positive' }, { it: "Karim non è indiano.", bn: "করিম ভারতীয় নয়।", en: "Karim is not Indian.", kind: 'negative' }, { it: "Siete cinesi?", bn: "তোমরা কি চীনা?", en: "Are you Chinese?", kind: 'question' }],
      commonMistakes: ["Nadia è italiano (হবে italiana)", "Bengalese বড় হাতে লেখা (হবে bengalese)"] }),
    grammar(U, 2, { name: "Paesi e lingue", form: "il Bangladesh, l'Italia, l'India, la Cina; parlare + lingua (আর্টিকেল ছাড়া): parlo italiano / l'italiano è difficile", bn: "দেশের নামের আগে সাধারণত আর্টিকেল থাকে (l'Italia, il Bangladesh), তবে in-এর পরে থাকে না: in Italia। ভাষার নাম parlare-এর পরে আর্টিকেল ছাড়া: Parlo italiano।", en: "Country names usually take an article (l'Italia, il Bangladesh), but not after in: in Italia. After parlare, languages have no article: Parlo italiano.", whenToUse: "Talking about countries and languages.",
      examples: [{ it: "Il Bangladesh è in Asia.", bn: "বাংলাদেশ এশিয়ায়।", en: "Bangladesh is in Asia.", kind: 'positive' }, { it: "Non parlo cinese.", bn: "আমি চীনা ভাষা বলি না।", en: "I do not speak Chinese.", kind: 'negative' }, { it: "Parli bengalese e inglese?", bn: "তুমি কি বাংলা ও ইংরেজি বলো?", en: "Do you speak Bengali and English?", kind: 'question' }],
      commonMistakes: ["Parlo l'italiano মাঝে মাঝে চলে, তবে সাধারণত Parlo italiano", "in l'Italia (হবে in Italia)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "কাজের জায়গায় পরিচয়", lines: [{ speaker: "Marco", it: "Ciao, sei nuovo? Di dove sei?", bn: "হাই, তুমি নতুন? কোথা থেকে?", en: "Hi, are you new? Where are you from?" }, { speaker: "Karim", it: "Sono bengalese, del Bangladesh.", bn: "আমি বাংলাদেশি, বাংলাদেশের।", en: "I am Bangladeshi, from Bangladesh." }, { speaker: "Marco", it: "Che lingue parli?", bn: "কোন কোন ভাষা বলো?", en: "What languages do you speak?" }, { speaker: "Karim", it: "Parlo bengalese, inglese e un po' di italiano.", bn: "বাংলা, ইংরেজি আর একটু ইতালিয়ান বলি।", en: "I speak Bengali, English and a little Italian." }] },
    { id: 'd2', title: "ভাষা স্কুলে", lines: [{ speaker: "Insegnante", it: "Nella classe ci sono studenti di molti paesi.", bn: "ক্লাসে অনেক দেশের ছাত্র আছে।", en: "There are students from many countries in the class." }, { speaker: "Nadia", it: "Sì, Li è cinese e Priya è indiana.", bn: "হ্যাঁ, লি চীনা আর প্রিয়া ভারতীয়।", en: "Yes, Li is Chinese and Priya is Indian." }, { speaker: "Insegnante", it: "E tu sei bengalese, vero?", bn: "আর তুমি বাংলাদেশি, তাই না?", en: "And you are Bangladeshi, right?" }, { speaker: "Nadia", it: "Esatto. E parlo anche hindi.", bn: "ঠিক। আর আমি হিন্দিও বলি।", en: "Exactly. And I speak Hindi too." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "nationality", "Complete: Sara è ___. (Italy)", ["italiana", "italiano", "italiane", "Italiana"], 0, "নারী: -a, ছোট হাতের অক্ষর।", "Feminine -a, lower case."),
    mcq(U, 2, 'grammar', "nationality", "Complete: Nadia è ___. (Bangladesh)", ["bengalese", "bengalesa", "bengaleso", "Bengalese"], 0, "-e বিশেষণ নারী-পুরুষ একই।", "-e is the same for both."),
    mcq(U, 3, 'grammar', "countries", "Complete: Abito ___ Italia.", ["in", "a", "in l'", "nella"], 0, "দেশের আগে in, আর্টিকেল ছাড়া।", "in + country, no article."),
    mcq(U, 4, 'grammar', "nationality", "Plural: Marco e Luca sono ___.", ["italiani", "italiano", "italiane", "italiana"], 0, "পুরুষ বহুবচন: -i।", "Masculine plural -i."),
    mcq(U, 5, 'vocabulary', "languages", "\"un po'\" means:", ["a little", "a lot", "nothing", "everything"], 0, "un po' = একটু।", "A little."),
    mcq(U, 6, 'vocabulary', "languages", "\"la lingua\" is:", ["the language", "the country", "the city", "the name"], 0, "lingua = ভাষা।", "Language."),
    mcq(U, 7, 'reading', "profile", "Read: \"Ali, 30 anni, bengalese. Lingue: bengalese, inglese, arabo.\" Which language does Ali NOT list?", ["Italian", "English", "Arabic", "Bengali"], 0, "তালিকায় italiano নেই।", "Italian is not listed."),
    mcq(U, 8, 'reading', "profile", "Same profile: what is Ali's nationality?", ["Bangladeshi", "Italian", "Arab", "English"], 0, "bengalese = বাংলাদেশি।", "Bangladeshi."),
  ],
  writing: { id: `${U}-w`, taskBn: "ভাষা বিনিময় অ্যাপে নিজের প্রোফাইল লিখুন: নাম, জাতীয়তা, কোথায় থাকেন, কোন ভাষা বলেন।", taskEn: "Write your language-exchange profile: name, nationality, where you live, which languages you speak.", minWords: 15, maxWords: 40, usefulPhrases: ["Mi chiamo ...", "Sono ...", "Abito a ...", "Parlo ... e un po' di italiano."], model: "Mi chiamo Sumi e sono bengalese. Abito a Firenze. Parlo bengalese, inglese e un po' di italiano. Cerco un amico italiano per parlare!", checklist: ["জাতীয়তা ছোট হাতের অক্ষরে", "লিঙ্গ সঠিক", "ভাষার তালিকা"] },
  speaking: { id: `${U}-s`, promptIt: "Presentatevi: nazionalità, paese, lingue che parlate. Poi chiedete a un compagno.", promptBn: "নিজের জাতীয়তা, দেশ ও কোন ভাষা বলেন জানান। তারপর একজন সহপাঠীকে জিজ্ঞেস করুন।", sample: "Sono bengalese, del Bangladesh. Parlo bengalese, inglese e un po' di italiano. E tu? Di dove sei? Che lingue parli?", checklist: ["জাতীয়তা সঠিক", "ভাষার নাম আর্টিকেল ছাড়া", "একটি প্রশ্ন করেছি"] },
};
