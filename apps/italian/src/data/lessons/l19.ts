import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l19';
export const l19: Lesson = {
  id: U, unit: 19,
  objectives: ["২০ থেকে ১০০০ পর্যন্ত সংখ্যা বলতে পারব।", "দাম জিজ্ঞেস করতে ও বুঝতে পারব।", "ইউরো ও সেন্ট বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "trenta", "—", "/ˈtrenta/", "ত্রেন্তা", 'other', "ত্রিশ", "thirty", "numbers", ["La camera costa trenta euro.", "ঘরের দাম ত্রিশ ইউরো।", "The room costs thirty euros."]),
    vocab(U, 2, "cinquanta", "—", "/tʃiŋˈkwanta/", "চিংকুয়ান্তা", 'other', "পঞ্চাশ", "fifty", "numbers", ["Ho cinquanta euro.", "আমার কাছে পঞ্চাশ ইউরো আছে।", "I have fifty euros."]),
    vocab(U, 3, "cento", "—", "/ˈtʃɛnto/", "চেন্তো", 'other', "একশো", "hundred", "numbers", ["Il telefono costa cento euro.", "ফোনের দাম একশো ইউরো।", "The phone costs a hundred euros."]),
    vocab(U, 4, "mille", "—", "/ˈmille/", "মিল্লে", 'other', "এক হাজার", "thousand", "numbers", ["L'affitto non è mille euro!", "ভাড়া এক হাজার ইউরো নয়!", "The rent is not a thousand euros!"]),
    vocab(U, 5, "l'euro", "gli euro", "/ˈlɛuro/", "লেউরো", 'noun', "ইউরো", "euro", "money", ["Il biglietto costa due euro.", "টিকিটের দাম দুই ইউরো।", "The ticket costs two euros."]),
    vocab(U, 6, "il centesimo", "i centesimi", "/il tʃenˈtɛzimo/", "ইল চেন্তেজিমো", 'noun', "সেন্ট", "cent", "money", ["Costa novanta centesimi.", "দাম নব্বই সেন্ট।", "It costs ninety cents."]),
    vocab(U, 7, "costare", "costa, costano", "/kosˈtare/", "কস্তারে", 'verb', "দাম হওয়া", "to cost", "shopping", ["Quanto costano le mele?", "আপেলের দাম কত?", "How much are the apples?"]),
    vocab(U, 8, "caro", "cara, cari, care", "/ˈkaro/", "কারো", 'adjective', "দামি", "expensive", "shopping", ["Questa giacca è cara.", "এই জ্যাকেটটা দামি।", "This jacket is expensive."]),
    vocab(U, 9, "economico", "economica, economici, economiche", "/ekoˈnɔmiko/", "একোনোমিকো", 'adjective', "সস্তা", "cheap", "shopping", ["Il mercato è più economico.", "বাজার বেশি সস্তা।", "The market is cheaper."]),
    vocab(U, 10, "lo sconto", "gli sconti", "/lo ˈskonto/", "লো স্কন্তো", 'noun', "ছাড়", "discount", "shopping", ["C'è uno sconto del venti per cento.", "বিশ শতাংশ ছাড় আছে।", "There is a twenty per cent discount."]),
    vocab(U, 11, "il resto", "i resti", "/il ˈrɛsto/", "ইল রেস্তো", 'noun', "ফেরত টাকা, বাকি", "change (money)", "money", ["Ecco il resto: tre euro.", "এই যে ফেরত: তিন ইউরো।", "Here is your change: three euros."]),
  ],
  grammar: [
    grammar(U, 1, { name: "I numeri da 20 a 1000", form: "20 venti, 21 ventuno, 28 ventotto, 30 trenta, 40 quaranta, 50 cinquanta, 60 sessanta, 70 settanta, 80 ottanta, 90 novanta, 100 cento, 200 duecento, 1000 mille, 2000 duemila", bn: "দশকের সাথে uno বা otto যুক্ত হলে শেষ স্বরবর্ণ বাদ: ventuno, ventotto, trentuno। শতক: cento, duecento (cento বদলায় না)। হাজার: mille, কিন্তু duemila (বহুবচন -mila)। সংখ্যা একসাথে লেখা হয়: centoventi।", en: "Tens drop their last vowel before uno and otto: ventuno, ventotto. cento does not change (duecento); mille becomes -mila (duemila). Numbers are written as one word.", whenToUse: "Prices, rent, salaries, addresses.",
      examples: [{ it: "L'affitto è seicentocinquanta euro al mese.", bn: "ভাড়া মাসে ছয়শো পঞ্চাশ ইউরো।", en: "The rent is six hundred and fifty euros a month.", kind: 'positive' }, { it: "Non sono duecento euro, sono trecento.", bn: "দুইশো ইউরো নয়, তিনশো।", en: "It is not two hundred euros, it is three hundred.", kind: 'negative' }, { it: "Quanto costa il biglietto per Roma? Ventotto euro?", bn: "রোমের টিকিট কত? আটাশ ইউরো?", en: "How much is the ticket to Rome? Twenty-eight euros?", kind: 'question' }],
      commonMistakes: ["ventiuno (হবে ventuno)", "duemille (হবে duemila)"] }),
    grammar(U, 2, { name: "I prezzi", form: "Quanto costa? (একটি) / Quanto costano? (একাধিক); 2,50 € = due euro e cinquanta (centesimi); euro বহুবচনে বদলায় না", bn: "দাম জিজ্ঞেস: একটি জিনিস হলে costa, একাধিক হলে costano। ইতালিতে দশমিকের জন্য কমা: 2,50 €। বলা হয় due euro e cinquanta। euro শব্দটি বহুবচনেও euro।", en: "Ask Quanto costa? for one thing and Quanto costano? for more. Italy writes decimals with a comma: 2,50 € = due euro e cinquanta. euro does not change in the plural.", whenToUse: "Shops, markets, bills.",
      examples: [{ it: "Le banane costano un euro e venti al chilo.", bn: "কলা কেজি এক ইউরো বিশ সেন্ট।", en: "Bananas cost one euro twenty a kilo.", kind: 'positive' }, { it: "Non è caro, costa solo cinque euro.", bn: "দামি নয়, মাত্র পাঁচ ইউরো।", en: "It is not expensive, it costs only five euros.", kind: 'negative' }, { it: "Quanto costa questa giacca?", bn: "এই জ্যাকেটটার দাম কত?", en: "How much is this jacket?", kind: 'question' }],
      commonMistakes: ["Quanto costa le mele? (হবে costano)", "due euros (হবে due euro)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "বাজারে", lines: [{ speaker: "Nadia", it: "Buongiorno! Quanto costano i pomodori?", bn: "সুপ্রভাত! টমেটোর দাম কত?", en: "Good morning! How much are the tomatoes?" }, { speaker: "Venditore", it: "Due euro e cinquanta al chilo.", bn: "কেজি দুই ইউরো পঞ্চাশ।", en: "Two euros fifty a kilo." }, { speaker: "Nadia", it: "Un po' caro. E le patate?", bn: "একটু দামি। আর আলু?", en: "A bit expensive. And the potatoes?" }, { speaker: "Venditore", it: "Le patate sono economiche: un euro e dieci.", bn: "আলু সস্তা: এক ইউরো দশ।", en: "The potatoes are cheap: one euro ten." }] },
    { id: 'd2', title: "দোকানে মূল্য পরিশোধ", lines: [{ speaker: "Commessa", it: "Sono trentotto euro e quaranta.", bn: "আটত্রিশ ইউরো চল্লিশ।", en: "That is thirty-eight euros forty." }, { speaker: "Karim", it: "Ecco cinquanta euro. C'è uno sconto?", bn: "এই নিন পঞ্চাশ ইউরো। কোনো ছাড় আছে?", en: "Here are fifty euros. Is there a discount?" }, { speaker: "Commessa", it: "No, mi dispiace. Ecco il resto: undici euro e sessanta.", bn: "না, দুঃখিত। এই নিন ফেরত: এগারো ইউরো ষাট।", en: "No, sorry. Here is your change: eleven euros sixty." }, { speaker: "Karim", it: "Grazie, arrivederci!", bn: "ধন্যবাদ, বিদায়!", en: "Thanks, goodbye!" }] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', "numbers", "\"ventotto\" is:", ["28", "27", "82", "20"], 0, "সঠিক উত্তর: ventotto = ২৮।", "28."),
    mcq(U, 2, 'vocabulary', "numbers", "\"seicento\" is:", ["600", "60", "6000", "160"], 0, "সঠিক উত্তর: seicento = ৬০০।", "600."),
    mcq(U, 3, 'grammar', "numbers", "2000 is:", ["duemila", "duemille", "due mille", "duemile"], 0, "সঠিক উত্তর: mille → -mila।", "duemila."),
    mcq(U, 4, 'grammar', "numbers", "21 is:", ["ventuno", "ventiuno", "venti uno", "ventune"], 0, "uno-র আগে i বাদ।", "ventuno."),
    mcq(U, 5, 'grammar', "prices", "___ costano le scarpe?", ["Quanto", "Quanta", "Quanti", "Quante"], 0, "দাম জিজ্ঞেস: Quanto (অপরিবর্তিত)।", "Quanto costano."),
    mcq(U, 6, 'vocabulary', "shopping", "\"economico\" means:", ["cheap", "expensive", "economic news", "on sale"], 0, "economico = সস্তা।", "Cheap."),
    mcq(U, 7, 'reading', "label", "Read: \"Giacca: 80 €. Sconto 25%.\" How much is the discount?", ["20 euros", "25 euros", "80 euros", "55 euros"], 0, "৮০-র ২৫% = ২০ ইউরো।", "25% of 80 = 20."),
    mcq(U, 8, 'reading', "receipt", "Read: \"Totale: 12,40 €. Contanti: 20,00 €. Resto: 7,60 €.\" What is the change?", ["7,60 €", "12,40 €", "20,00 €", "8,40 €"], 0, "Resto = ফেরত।", "7,60 €."),
  ],
  writing: { id: `${U}-w`, taskBn: "বাংলাদেশে বন্ধুকে লিখুন ইতালিতে কিছু জিনিসের দাম কত (চারটি জিনিস, সংখ্যা শব্দে)।", taskEn: "Write to a friend in Bangladesh about the price of some things in Italy (four items, numbers in words).", minWords: 25, maxWords: 55, usefulPhrases: ["Qui il pane costa ...", "L'affitto è ...", "Un caffè costa ...", "È caro / economico."], model: "Ciao Tanvir!\nQui in Italia un caffè costa un euro e venti. Il pane costa tre euro al chilo. L'affitto di una camera è trecentocinquanta euro al mese. Il biglietto dell'autobus costa un euro e cinquanta. La vita è un po' cara!\nKarim", checklist: ["চারটি দাম", "সংখ্যা শব্দে সঠিক", "costa / costano"] },
  speaking: { id: `${U}-s`, promptIt: "Al mercato: chiedete il prezzo di due prodotti e pagate.", promptBn: "বাজারে: দুটি জিনিসের দাম জিজ্ঞেস করে মূল্য পরিশোধ করুন।", sample: "Buongiorno, quanto costano le mele? E quanto costa il pane? Va bene, prendo un chilo di mele. Ecco dieci euro.", checklist: ["costa / costano সঠিক", "সংখ্যা বুঝেছি", "পরিশোধের বাক্য"] },
};
