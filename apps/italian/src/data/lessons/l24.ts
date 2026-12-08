import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l24';
export const l24: Lesson = {
  id: U, unit: 24,
  objectives: ["পছন্দ-অপছন্দ বলতে পারব (mi piace)।", "একবচন ও বহুবচনে piace / piacciono ব্যবহার করতে পারব।", "অবসর সময়ের কাজের কথা বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "piacere", "piace, piacciono", "/pjaˈtʃere/", "পিয়াচেরে", 'verb', "ভালো লাগা", "to like (be pleasing)", "free time", ["Mi piace la pizza.", "আমার পিৎসা ভালো লাগে।", "I like pizza."]),
    vocab(U, 2, "il tempo libero", "—", "/il ˈtɛmpo ˈlibero/", "ইল তেম্পো লিবেরো", 'noun', "অবসর সময়", "free time", "free time", ["Nel tempo libero leggo.", "অবসর সময়ে আমি পড়ি।", "In my free time I read."]),
    vocab(U, 3, "il calcio", "—", "/il ˈkaltʃo/", "ইল কালচো", 'noun', "ফুটবল", "football", "sport", ["Ti piace il calcio?", "তোমার ফুটবল ভালো লাগে?", "Do you like football?"]),
    vocab(U, 4, "il cricket", "—", "/il ˈkrikket/", "ইল ক্রিকেত", 'noun', "ক্রিকেট", "cricket", "sport", ["Il cricket è popolare in Bangladesh.", "বাংলাদেশে ক্রিকেট জনপ্রিয়।", "Cricket is popular in Bangladesh."]),
    vocab(U, 5, "la musica", "le musiche", "/la ˈmuzika/", "লা মুজিকা", 'noun', "সংগীত", "music", "free time", ["Mi piace la musica bengalese.", "আমার বাংলা গান ভালো লাগে।", "I like Bengali music."]),
    vocab(U, 6, "il film", "i film", "/il ˈfilm/", "ইল ফিল্ম", 'noun', "সিনেমা", "film", "free time", ["Mi piacciono i film italiani.", "আমার ইতালিয়ান সিনেমা ভালো লাগে।", "I like Italian films."]),
    vocab(U, 7, "camminare", "cammino, ho camminato", "/kammiˈnare/", "কাম্মিনারে", 'verb', "হাঁটা", "to walk", "free time", ["Cammino nel parco la domenica.", "রবিবার পার্কে হাঁটি।", "I walk in the park on Sundays."]),
    vocab(U, 8, "giocare", "gioco, giochi, ho giocato", "/dʒoˈkare/", "জোকারে", 'verb', "খেলা", "to play (games, sport)", "sport", ["Giochiamo a cricket il sabato.", "আমরা শনিবার ক্রিকেট খেলি।", "We play cricket on Saturdays."]),
    vocab(U, 9, "il parco", "i parchi", "/il ˈparko/", "ইল পার্কো", 'noun', "পার্ক", "park", "places", ["Il parco è vicino a casa.", "পার্কটা বাড়ির কাছে।", "The park is near home."]),
    vocab(U, 10, "anche a me", "—", "/ˈanke a ˈme/", "আনকে আ মে", 'phrase', "আমারও", "me too (liking)", "free time", ["Mi piace il tè. Anche a me!", "আমার চা ভালো লাগে। আমারও!", "I like tea. Me too!"]),
    vocab(U, 11, "neanche a me", "—", "/neˈanke a ˈme/", "নেয়ানকে আ মে", 'phrase', "আমারও না", "me neither", "free time", ["Non mi piace il freddo. Neanche a me.", "আমার ঠান্ডা ভালো লাগে না। আমারও না।", "I do not like the cold. Me neither."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Mi piace / mi piacciono", form: "mi piace + একবচন বা অসমাপিকা (Mi piace il calcio, Mi piace cucinare); mi piacciono + বহুবচন (Mi piacciono i film); ti / gli / le / ci / vi piace", bn: "piacere মানে \"ভালো লাগা\" — বাংলার মতোই গঠন: আমার (mi) ভালো লাগে (piace) ফুটবল। ক্রিয়া পছন্দের জিনিসের সাথে মেলে, ব্যক্তির সাথে নয়: Mi piacciono le mele। ti = তোমার, gli = তার (পুরুষ), le = তার (নারী) / আপনার (Le)।", en: "piacere works like Bangla \"amar bhalo lage\": the verb agrees with the thing liked, not the person. mi piace + singular or infinitive; mi piacciono + plural.", whenToUse: "Likes and dislikes.",
      examples: [{ it: "Ai miei figli piacciono i cartoni animati.", bn: "আমার বাচ্চাদের কার্টুন ভালো লাগে।", en: "My children like cartoons.", kind: 'positive' }, { it: "Non mi piace alzarmi presto.", bn: "ভোরে উঠতে আমার ভালো লাগে না।", en: "I do not like getting up early.", kind: 'negative' }, { it: "Le piace l'Italia, signora?", bn: "আপনার ইতালি ভালো লাগে, ম্যাডাম?", en: "Do you like Italy, madam?", kind: 'question' }],
      commonMistakes: ["Io piaccio la pizza (হবে Mi piace la pizza)", "Mi piace i film (হবে Mi piacciono)"] }),
    grammar(U, 2, { name: "Anche a me / A me no", form: "Mi piace → Anche a me (আমারও) / A me no (আমার না); Non mi piace → Neanche a me (আমারও না) / A me sì (আমার লাগে)", bn: "অন্যের পছন্দে সম্মতি বা অসম্মতি জানাতে a me দিয়ে উত্তর। ইতিবাচকে anche a me, নেতিবাচকে neanche a me।", en: "To agree or disagree with likes: anche a me (me too), neanche a me (me neither), a me sì / a me no.", whenToUse: "Conversation and small talk.",
      examples: [{ it: "Mi piace il cricket. Anche a me!", bn: "আমার ক্রিকেট ভালো লাগে। আমারও!", en: "I like cricket. Me too!", kind: 'positive' }, { it: "Non mi piace il caffè. A me sì!", bn: "আমার কফি ভালো লাগে না। আমার লাগে!", en: "I do not like coffee. I do!", kind: 'negative' }, { it: "Ti piace camminare? A me no.", bn: "তোমার হাঁটতে ভালো লাগে? আমার না।", en: "Do you like walking? I do not.", kind: 'question' }],
      commonMistakes: ["Mi piace. Anche io (হবে Anche a me)", "Neanche io-কে piacere-এর পরে ব্যবহার"] }),
  ],
  dialogues: [
    { id: 'd1', title: "অবসর", lines: [{ speaker: "Luca", it: "Karim, cosa fai nel tempo libero?", bn: "করিম, অবসরে কী করো?", en: "Karim, what do you do in your free time?" }, { speaker: "Karim", it: "Gioco a cricket con gli amici. Mi piace molto!", bn: "বন্ধুদের সাথে ক্রিকেট খেলি। খুব ভালো লাগে!", en: "I play cricket with friends. I really like it!" }, { speaker: "Luca", it: "A me piace il calcio. Il cricket non lo conosco.", bn: "আমার ফুটবল ভালো লাগে। ক্রিকেট চিনি না।", en: "I like football. I do not know cricket." }, { speaker: "Karim", it: "Vieni a vedere sabato, al parco!", bn: "শনিবার পার্কে দেখতে এসো!", en: "Come and watch on Saturday, at the park!" }] },
    { id: 'd2', title: "পছন্দ", lines: [{ speaker: "Sara", it: "Nadia, ti piacciono i film italiani?", bn: "নাদিয়া, তোমার ইতালিয়ান সিনেমা ভালো লাগে?", en: "Nadia, do you like Italian films?" }, { speaker: "Nadia", it: "Sì, ma parlano troppo veloce! Mi piace la musica italiana.", bn: "হ্যাঁ, কিন্তু খুব দ্রুত কথা বলে! ইতালিয়ান গান ভালো লাগে।", en: "Yes, but they speak too fast! I like Italian music." }, { speaker: "Sara", it: "Anche a me. E non ti piace il freddo, vero?", bn: "আমারও। আর তোমার ঠান্ডা ভালো লাগে না, তাই না?", en: "Me too. And you do not like the cold, right?" }, { speaker: "Nadia", it: "No, per niente!", bn: "না, একদম না!", en: "No, not at all!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "piacere", "Mi ___ i film.", ["piacciono", "piace", "piaccio", "piacciano"], 0, "বহুবচন: piacciono।", "Plural: piacciono."),
    mcq(U, 2, 'grammar', "piacere", "Ti ___ cucinare?", ["piace", "piacciono", "piaci", "piaccio"], 0, "অসমাপিকা: piace।", "Infinitive: piace."),
    mcq(U, 3, 'grammar', "piacere", "\"I like Rome\" is:", ["Mi piace Roma.", "Io piaccio Roma.", "Mi piaccio Roma.", "Io piace Roma."], 0, "mi piace + একবচন।", "Mi piace Roma."),
    mcq(U, 4, 'grammar', "agreement", "\"Non mi piace il freddo.\" You agree:", ["Neanche a me.", "Anche a me.", "A me sì.", "Neanche io piaccio."], 0, "নেতিবাচকে সম্মতি: neanche a me।", "Neanche a me."),
    mcq(U, 5, 'vocabulary', "sport", "\"giocare a cricket\" means:", ["to play cricket", "to watch cricket", "to like cricket", "to talk about cricket"], 0, "giocare = খেলা।", "To play."),
    mcq(U, 6, 'vocabulary', "free time", "\"il tempo libero\" is:", ["free time", "the weather", "working time", "a free ticket"], 0, "tempo libero = অবসর।", "Free time."),
    mcq(U, 7, 'reading', "profile", "Read: \"Mi piacciono i viaggi e la cucina. Non mi piace lo sport.\" Which is true?", ["He does not like sport.", "He likes sport.", "He does not like cooking.", "He does not like travel."], 0, "সঠিক উত্তর: Non mi piace lo sport।", "No sport."),
    mcq(U, 8, 'reading', "poster", "Read: \"Torneo di cricket al Parco Nord. Sabato ore 10. Ingresso libero.\" How much is entry?", ["free", "10 euros", "it does not say", "5 euros"], 0, "Ingresso libero = প্রবেশ বিনামূল্যে।", "Free."),
  ],
  writing: { id: `${U}-w`, taskBn: "ভাষা বিনিময় অ্যাপে লিখুন আপনার কী ভালো লাগে ও কী ভালো লাগে না (piace / piacciono)।", taskEn: "Write on a language-exchange app what you like and do not like (piace / piacciono).", minWords: 25, maxWords: 55, usefulPhrases: ["Mi piace ...", "Mi piacciono ...", "Non mi piace ...", "Nel tempo libero ..."], model: "Ciao! Mi chiamo Rahim. Nel tempo libero gioco a cricket e cammino nel parco. Mi piace la cucina italiana e mi piacciono i film d'azione. Non mi piace il freddo e non mi piacciono le giornate di pioggia!", checklist: ["piace ও piacciono দুটোই", "একটি না-বাচক", "অবসরের কাজ"] },
  speaking: { id: `${U}-s`, promptIt: "Parlate di tre cose che vi piacciono e una che non vi piace, poi chiedete a un compagno.", promptBn: "তিনটি পছন্দের ও একটি অপছন্দের জিনিসের কথা বলুন, তারপর সহপাঠীকে জিজ্ঞেস করুন।", sample: "Mi piace il cricket, mi piace cucinare e mi piacciono i film bengalesi. Non mi piace l'inverno. E a te, cosa piace?", checklist: ["piace / piacciono সঠিক", "না-বাচক", "প্রশ্ন"] },
};
