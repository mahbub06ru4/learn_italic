import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l29';
export const l29: Lesson = {
  id: U, unit: 29,
  objectives: ["অব্যয় + আর্টিকেল (al, nel, sul...) গঠন করতে পারব।", "জায়গার নাম যুক্ত-অব্যয় দিয়ে বলতে পারব।", "জিনিস কোথায় আছে বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "il bar", "i bar", "/il ˈbar/", "ইল বার", 'noun', "ক্যাফে", "café, bar", "places", ["Prendiamo un tè al bar.", "ক্যাফেতে চা খাই।", "Let us have a tea at the café."]),
    vocab(U, 2, "la farmacia", "le farmacie", "/la farmaˈtʃia/", "লা ফার্মাচিয়া", 'noun', "ওষুধের দোকান", "pharmacy", "places", ["La farmacia è vicino al bar.", "ফার্মেসি ক্যাফের কাছে।", "The pharmacy is near the café."]),
    vocab(U, 3, "l'ufficio", "gli uffici", "/lufˈfitʃo/", "লুফ্‌ফিচো", 'noun', "অফিস", "office", "places", ["Lavoro nell'ufficio di mio zio.", "আমি চাচার অফিসে কাজ করি।", "I work in my uncle's office."]),
    vocab(U, 4, "il supermercato", "i supermercati", "/il supermerˈkato/", "ইল সুপারমের্কাতো", 'noun', "সুপারমার্কেট", "supermarket", "places", ["Vado al supermercato.", "আমি সুপারমার্কেটে যাই।", "I am going to the supermarket."]),
    vocab(U, 5, "la posta", "le poste", "/la ˈpɔsta/", "লা পোস্তা", 'noun', "পোস্ট অফিস", "post office", "places", ["Pago la bolletta alla posta.", "পোস্ট অফিসে বিল দিই।", "I pay the bill at the post office."]),
    vocab(U, 6, "l'ospedale", "gli ospedali", "/lospeˈdale/", "লোস্পেদালে", 'noun', "হাসপাতাল", "hospital", "places", ["Mia moglie è all'ospedale.", "আমার স্ত্রী হাসপাতালে।", "My wife is at the hospital."]),
    vocab(U, 7, "il cassetto", "i cassetti", "/il kasˈsetto/", "ইল কাস্‌সেত্তো", 'noun', "ড্রয়ার", "drawer", "home", ["Il passaporto è nel cassetto.", "পাসপোর্ট ড্রয়ারে।", "The passport is in the drawer."]),
    vocab(U, 8, "lo scaffale", "gli scaffali", "/lo skafˈfale/", "লো স্কাফ্‌ফালে", 'noun', "তাক", "shelf", "home", ["Il riso è sullo scaffale.", "চাল তাকের ওপর।", "The rice is on the shelf."]),
    vocab(U, 9, "il frigorifero", "i frigoriferi", "/il frigoˈrifero/", "ইল ফ্রিগোরিফেরো", 'noun', "ফ্রিজ", "fridge", "home", ["Il latte è nel frigorifero.", "দুধ ফ্রিজে।", "The milk is in the fridge."]),
    vocab(U, 10, "il centro", "i centri", "/il ˈtʃɛntro/", "ইল চেন্ত্রো", 'noun', "শহরের কেন্দ্র", "centre", "city", ["Il Comune è nel centro.", "পৌরসভা শহরের কেন্দ্রে।", "The town hall is in the centre."]),
    vocab(U, 11, "il dentista", "i dentisti", "/il denˈtista/", "ইল দেন্তিস্তা", 'noun', "দাঁতের ডাক্তার", "dentist", "health", ["Domani vado dal dentista.", "কাল দাঁতের ডাক্তারের কাছে যাচ্ছি।", "Tomorrow I am going to the dentist."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Le preposizioni articolate", form: "a + il = al, a + lo = allo, a + l' = all', a + la = alla, a + i = ai, a + gli = agli, a + le = alle; একইভাবে di → del..., da → dal..., in → nel..., su → sul...", bn: "a, di, da, in, su-এর পরে নির্দিষ্ট আর্টিকেল এলে একসাথে মিশে যায়। in → ne- (nel, nella, negli), di → de- (del, della)। con ও per সাধারণত আলাদা থাকে: con il, per la।", en: "a, di, da, in, su join with the definite article: al, del, dal, nel, sul. in becomes ne- and di becomes de-. con and per usually stay separate.", whenToUse: "Saying where things and people are.",
      examples: [{ it: "Le chiavi sono sul tavolo, il pane è nella borsa.", bn: "চাবি টেবিলে, রুটি ব্যাগে।", en: "The keys are on the table, the bread is in the bag.", kind: 'positive' }, { it: "Il passaporto non è nello zaino.", bn: "পাসপোর্ট ব্যাগে নেই।", en: "The passport is not in the backpack.", kind: 'negative' }, { it: "Vai al supermercato o alla posta?", bn: "সুপারমার্কেটে যাচ্ছ না পোস্ট অফিসে?", en: "Are you going to the supermarket or the post office?", kind: 'question' }],
      commonMistakes: ["in il cassetto (হবে nel cassetto)", "a il bar (হবে al bar)"] }),
    grammar(U, 2, { name: "Luoghi: a, in o da?", form: "al bar, al supermercato, alla posta, all'ospedale (a + আর্টিকেল); in banca, in farmacia, in ufficio, in centro (in, আর্টিকেল ছাড়া); dal medico, dal dentista (da + ব্যক্তি)", bn: "কিছু জায়গায় a + আর্টিকেল, কিছুতে in আর্টিকেল ছাড়া। মানুষের কাছে: da। এগুলো বাঁধা কথা, মুখস্থ করুন। বিশেষণ বা অধিকারবাচক থাকলে in + আর্টিকেল: nella banca di mio zio।", en: "Some places take a + article (al bar, alla posta), some take in without article (in banca, in farmacia). People take da (dal medico). These are fixed: learn them.", whenToUse: "Daily errands.",
      examples: [{ it: "Prima vado in farmacia, poi al bar.", bn: "আগে ফার্মেসিতে যাই, তারপর ক্যাফেতে।", en: "First I go to the pharmacy, then to the café.", kind: 'positive' }, { it: "Oggi non vado in ufficio, vado dal dentista.", bn: "আজ অফিসে যাচ্ছি না, দাঁতের ডাক্তারের কাছে যাচ্ছি।", en: "Today I am not going to the office, I am going to the dentist.", kind: 'negative' }, { it: "Sei all'ospedale?", bn: "তুমি হাসপাতালে?", en: "Are you at the hospital?", kind: 'question' }],
      commonMistakes: ["vado al banca (হবে in banca)", "vado in medico (হবে dal medico)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "সকালের কাজ", lines: [{ speaker: "Nadia", it: "Karim, dove vai?", bn: "করিম, কোথায় যাচ্ছ?", en: "Karim, where are you going?" }, { speaker: "Karim", it: "Prima alla posta, poi in banca e dopo dal medico.", bn: "প্রথমে পোস্ট অফিসে, তারপর ব্যাংকে, পরে ডাক্তারের কাছে।", en: "First to the post office, then to the bank and after that to the doctor." }, { speaker: "Nadia", it: "Puoi comprare il latte al supermercato?", bn: "সুপারমার্কেট থেকে দুধ আনতে পারবে?", en: "Can you buy milk at the supermarket?" }, { speaker: "Karim", it: "Sì, certo. Il latte nel frigorifero è finito?", bn: "হ্যাঁ, অবশ্যই। ফ্রিজের দুধ শেষ?", en: "Yes, sure. Has the milk in the fridge run out?" }] },
    { id: 'd2', title: "পাসপোর্ট কোথায়?", lines: [{ speaker: "Rahim", it: "Dov'è il mio passaporto? Non è nel cassetto!", bn: "আমার পাসপোর্ট কোথায়? ড্রয়ারে নেই!", en: "Where is my passport? It is not in the drawer!" }, { speaker: "Ali", it: "Guarda sullo scaffale, vicino ai libri.", bn: "তাকের ওপর দেখো, বইয়ের পাশে।", en: "Look on the shelf, next to the books." }, { speaker: "Rahim", it: "No... Ah, è nella giacca, nella tasca!", bn: "না... আহ, জ্যাকেটে, পকেটে!", en: "No... Ah, it is in the jacket, in the pocket!" }, { speaker: "Ali", it: "Meno male!", bn: "যাক বাবা!", en: "Thank goodness!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "articulated", "in + il frigorifero = ___", ["nel frigorifero", "in il frigorifero", "nello frigorifero", "al frigorifero"], 0, "সঠিক উত্তর: in + il = nel।", "nel."),
    mcq(U, 2, 'grammar', "articulated", "su + lo scaffale = ___", ["sullo scaffale", "sul scaffale", "sulla scaffale", "su lo scaffale"], 0, "সঠিক উত্তর: su + lo = sullo।", "sullo."),
    mcq(U, 3, 'grammar', "articulated", "a + l'ospedale = ___", ["all'ospedale", "al ospedale", "alla ospedale", "a l'ospedale"], 0, "সঠিক উত্তর: a + l' = all'।", "all'."),
    mcq(U, 4, 'grammar', "places", "Vado ___ banca.", ["in", "alla", "al", "nella"], 0, "banca: in, আর্টিকেল ছাড়া।", "in banca."),
    mcq(U, 5, 'grammar', "places", "Vado ___ dentista.", ["dal", "al", "in", "nel"], 0, "ব্যক্তি: da + il = dal।", "dal."),
    mcq(U, 6, 'vocabulary', "home", "\"il cassetto\" is:", ["the drawer", "the shelf", "the box", "the cupboard"], 0, "cassetto = ড্রয়ার।", "Drawer."),
    mcq(U, 7, 'reading', "note", "Read: \"Le chiavi sono nel cassetto della cucina, i documenti sullo scaffale.\" Where are the documents?", ["on the shelf", "in the kitchen drawer", "in the bag", "on the table"], 0, "সঠিক উত্তর: sullo scaffale।", "On the shelf."),
    mcq(U, 8, 'reading', "list", "Read: \"Oggi: posta (bolletta), farmacia, supermercato (latte, riso).\" Where will they buy rice?", ["at the supermarket", "at the pharmacy", "at the post office", "at the market"], 0, "সঠিক উত্তর: supermercato (latte, riso)।", "Supermarket."),
  ],
  writing: { id: `${U}-w`, taskBn: "আজকের কাজের তালিকা থেকে একটা বার্তা লিখুন: কোথায় কোথায় যাবেন এবং কেন (যুক্ত-অব্যয়সহ)।", taskEn: "Write a message about today's errands: where you will go and why (with articulated prepositions).", minWords: 25, maxWords: 55, usefulPhrases: ["Prima vado alla ...", "Poi in ...", "Dopo dal ...", "Torno ..."], model: "Ciao Ali!\nOggi ho molte cose da fare. Prima vado alla posta per la bolletta. Poi vado in farmacia e al supermercato. Alle cinque vado dal dentista. Torno a casa alle sette. Il riso è sullo scaffale!\nRahim", checklist: ["কমপক্ষে চারটি জায়গা", "al / alla / dal সঠিক", "in banca / in farmacia"] },
  speaking: { id: `${U}-s`, promptIt: "Descrivete dove sono cinque oggetti nella vostra cucina.", promptBn: "আপনার রান্নাঘরে পাঁচটি জিনিস কোথায় আছে বলুন।", sample: "Il latte è nel frigorifero. Il riso è sullo scaffale. Le chiavi sono sul tavolo. I piatti sono nel cassetto. Il pane è nella borsa.", checklist: ["nel / sul / sullo সঠিক", "পাঁচটি জিনিস", "স্পষ্ট উচ্চারণ"] },
};
