import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l34';
export const l34: Lesson = {
  id: U, unit: 34,
  objectives: ["পরিমাণ বলে খাবার কিনতে পারব।", "un chilo di, un litro di ব্যবহার করতে পারব।", "অংশবাচক del, della ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "il chilo", "i chili", "/il ˈkilo/", "ইল কিলো", 'noun', "কেজি", "kilo", "quantities", ["Un chilo di riso, per favore.", "এক কেজি চাল, দয়া করে।", "A kilo of rice, please."]),
    vocab(U, 2, "il litro", "i litri", "/il ˈlitro/", "ইল লিত্রো", 'noun', "লিটার", "litre", "quantities", ["Compro due litri di latte.", "আমি দুই লিটার দুধ কিনি।", "I buy two litres of milk."]),
    vocab(U, 3, "l'etto", "gli etti", "/ˈlɛtto/", "লেত্তো", 'noun', "১০০ গ্রাম", "100 grams", "quantities", ["Due etti di formaggio.", "দুইশো গ্রাম পনির।", "Two hundred grams of cheese."]),
    vocab(U, 4, "la bottiglia", "le bottiglie", "/la botˈtiʎʎa/", "লা বত্তিল্যা", 'noun', "বোতল", "bottle", "quantities", ["Una bottiglia d'olio.", "এক বোতল তেল।", "A bottle of oil."]),
    vocab(U, 5, "il pacco", "i pacchi", "/il ˈpakko/", "ইল পাক্কো", 'noun', "প্যাকেট", "packet", "quantities", ["Un pacco di pasta costa un euro.", "এক প্যাকেট পাস্তা এক ইউরো।", "A packet of pasta costs one euro."]),
    vocab(U, 6, "la mela", "le mele", "/la ˈmela/", "লা মেলা", 'noun', "আপেল", "apple", "food", ["Le mele sono dolci.", "আপেলগুলো মিষ্টি।", "The apples are sweet."]),
    vocab(U, 7, "l'uovo", "le uova", "/ˈlwɔvo/", "লুয়োভো", 'noun', "ডিম", "egg", "food", ["Compro sei uova.", "ছয়টা ডিম কিনি।", "I buy six eggs."]),
    vocab(U, 8, "il riso", "—", "/il ˈrizo/", "ইল রিজো", 'noun', "চাল, ভাত", "rice", "food", ["Il riso basmati è sullo scaffale.", "বাসমতি চাল তাকের ওপর।", "The basmati rice is on the shelf."]),
    vocab(U, 9, "l'olio", "gli oli", "/ˈlɔljo/", "লোলিয়ো", 'noun', "তেল", "oil", "food", ["L'olio d'oliva è caro.", "জলপাই তেল দামি।", "Olive oil is expensive."]),
    vocab(U, 10, "il formaggio", "i formaggi", "/il forˈmaddʒo/", "ইল ফোর্মাজ্জো", 'noun', "পনির", "cheese", "food", ["Questo formaggio è buono.", "এই পনিরটা ভালো।", "This cheese is good."]),
    vocab(U, 11, "il carrello", "i carrelli", "/il karˈrɛllo/", "ইল কার্রেল্লো", 'noun', "ট্রলি", "trolley", "shopping", ["Prendo un carrello.", "একটা ট্রলি নিই।", "I take a trolley."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Le quantità", form: "un chilo di, mezzo chilo di, un etto di (১০০ গ্রাম), un litro di, una bottiglia di, un pacco di, una scatola di, un po' di; সংখ্যা + বিশেষ্য (sei uova)", bn: "পরিমাণের পরে di + বিশেষ্য, আর্টিকেল ছাড়া: un chilo di mele। ইতালির দোকানে ১০০ গ্রামকে un etto বলে: due etti di prosciutto = ২০০ গ্রাম। স্বরবর্ণের আগে d': una bottiglia d'acqua।", en: "After a quantity use di + noun without article: un chilo di mele. Italians use un etto for 100 g. Before a vowel: d' (una bottiglia d'acqua).", whenToUse: "Shopping for food.",
      examples: [{ it: "Vorrei mezzo chilo di pomodori e tre etti di pollo.", bn: "আধা কেজি টমেটো আর তিনশো গ্রাম মুরগি চাই।", en: "I would like half a kilo of tomatoes and three hundred grams of chicken.", kind: 'positive' }, { it: "Non compro un litro, compro due litri di latte.", bn: "এক লিটার নয়, দুই লিটার দুধ কিনি।", en: "I am not buying one litre, I am buying two litres of milk.", kind: 'negative' }, { it: "Quanto costa un pacco di riso?", bn: "এক প্যাকেট চালের দাম কত?", en: "How much is a packet of rice?", kind: 'question' }],
      commonMistakes: ["un chilo delle mele (হবে un chilo di mele)", "un chilo mele (di দরকার)"] }),
    grammar(U, 2, { name: "Il partitivo: del, della, dei, delle", form: "di + আর্টিকেল = কিছুটা / কয়েকটা: del pane, della frutta, dell'olio, dei pomodori, degli spinaci, delle mele", bn: "অনির্দিষ্ট পরিমাণ (কিছু) বোঝাতে di + নির্দিষ্ট আর্টিকেল: Compro del pane (কিছু রুটি কিনি)। না-বাচক বাক্যে সাধারণত বাদ যায়: Non compro pane। অনেক সময় un po' di দিয়েও বলা যায়।", en: "Some is expressed with di + article: del pane, della frutta, dei pomodori. In negative sentences it is usually dropped: Non compro pane.", whenToUse: "Shopping lists, cooking.",
      examples: [{ it: "Compro del riso, dell'olio e delle verdure.", bn: "আমি কিছু চাল, তেল আর সবজি কিনি।", en: "I buy some rice, some oil and some vegetables.", kind: 'positive' }, { it: "Oggi non compriamo carne.", bn: "আজ আমরা মাংস কিনছি না।", en: "Today we are not buying meat.", kind: 'negative' }, { it: "Hai del pane?", bn: "তোমার কাছে রুটি আছে?", en: "Do you have some bread?", kind: 'question' }],
      commonMistakes: ["Compro di pane (হবে del pane)", "Non compro del pane (সাধারণত Non compro pane)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "বাজারের দোকানে", lines: [{ speaker: "Commesso", it: "Buongiorno, desidera?", bn: "সুপ্রভাত, কী লাগবে?", en: "Good morning, what would you like?" }, { speaker: "Nadia", it: "Vorrei un chilo di mele e mezzo chilo di cipolle.", bn: "এক কেজি আপেল আর আধা কেজি পেঁয়াজ চাই।", en: "I would like a kilo of apples and half a kilo of onions." }, { speaker: "Commesso", it: "Ecco. Altro?", bn: "এই নিন। আর কিছু?", en: "Here you are. Anything else?" }, { speaker: "Nadia", it: "Sì, sei uova e due etti di formaggio. Basta così, grazie.", bn: "হ্যাঁ, ছয়টা ডিম আর দুইশো গ্রাম পনির। এতেই হবে, ধন্যবাদ।", en: "Yes, six eggs and two hundred grams of cheese. That is all, thanks." }] },
    { id: 'd2', title: "বাজারের তালিকা", lines: [{ speaker: "Karim", it: "Cosa compriamo per la cena?", bn: "রাতের খাবারের জন্য কী কিনব?", en: "What shall we buy for dinner?" }, { speaker: "Ali", it: "Del riso, delle lenticchie e dei pomodori.", bn: "কিছু চাল, ডাল আর টমেটো।", en: "Some rice, some lentils and some tomatoes." }, { speaker: "Karim", it: "C'è ancora dell'olio?", bn: "তেল কি এখনো আছে?", en: "Is there still some oil?" }, { speaker: "Ali", it: "No, compra una bottiglia d'olio di semi.", bn: "না, এক বোতল সয়াবিন জাতীয় তেল কেনো।", en: "No, buy a bottle of seed oil." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "quantities", "Un chilo ___ mele.", ["di", "delle", "dei", "—"], 0, "পরিমাণের পরে di, আর্টিকেল নেই।", "di, no article."),
    mcq(U, 2, 'grammar', "partitive", "Compro ___ pane.", ["del", "della", "dei", "di"], 0, "সঠিক উত্তর: il pane → del pane।", "del."),
    mcq(U, 3, 'grammar', "partitive", "Vorrei ___ mele.", ["delle", "dei", "della", "degli"], 0, "সঠিক উত্তর: le mele → delle।", "delle."),
    mcq(U, 4, 'grammar', "partitive", "Compro ___ olio.", ["dell'", "del", "della", "dello"], 0, "সঠিক উত্তর: l'olio → dell'।", "dell'."),
    mcq(U, 5, 'vocabulary', "quantities", "\"due etti\" is:", ["200 grams", "2 kilos", "2 litres", "20 grams"], 0, "un etto = ১০০ গ্রাম।", "200 g."),
    mcq(U, 6, 'vocabulary', "food", "\"l'uovo\" plural is:", ["le uova", "gli uovi", "le uove", "i uovi"], 0, "অনিয়মিত: le uova।", "le uova."),
    mcq(U, 7, 'reading', "offer", "Read: \"Offerta: riso basmati 5 kg a 9,90 €.\" How much rice?", ["5 kilos", "1 kilo", "500 grams", "9 kilos"], 0, "সঠিক উত্তর: 5 kg।", "5 kg."),
    mcq(U, 8, 'reading', "list", "Read: \"Lista: 1 l latte, 2 etti prosciutto, 1 pacco pasta, mele.\" Which item has no quantity?", ["apples", "milk", "pasta", "ham"], 0, "mele-র পাশে পরিমাণ নেই।", "Apples."),
  ],
  writing: { id: `${U}-w`, taskBn: "ফ্ল্যাটমেটের জন্য বাজারের তালিকা ও ছোট বার্তা লিখুন (পরিমাণ ও del/della ব্যবহার করে)।", taskEn: "Write a shopping list and a short note for your flatmate (use quantities and del/della).", minWords: 20, maxWords: 50, usefulPhrases: ["Per favore compra ...", "un chilo di ...", "del / della ...", "Grazie!"], model: "Ciao Ali!\nPer favore compra un chilo di riso, mezzo chilo di cipolle, sei uova e una bottiglia d'olio. Prendi anche del pane e delle mele. Ti do i soldi stasera.\nKarim", checklist: ["কমপক্ষে চারটি পরিমাণ", "di আর্টিকেল ছাড়া", "del / della"] },
  speaking: { id: `${U}-s`, promptIt: "Al mercato: comprate quattro prodotti con le quantità e chiedete il prezzo totale.", promptBn: "বাজারে: চারটি জিনিস পরিমাণসহ কিনুন এবং মোট দাম জিজ্ঞেস করুন।", sample: "Buongiorno, vorrei un chilo di pomodori, mezzo chilo di cipolle, due etti di formaggio e sei uova. Quanto costa in tutto?", checklist: ["পরিমাণ সঠিক", "vorrei", "মোট দাম"] },
};
