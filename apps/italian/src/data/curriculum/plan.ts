// Italian Mastery 180: our own 60-lesson plan (CURRICULUM_MAP.md). Lessons 1-2 are taught on the Alphabet page.
// Lessons 3-6 are A0, 7-48 A1 (months 1-4) and 49-60 introductory A2 (month 5). Month 6 is revision and
// unofficial PLIDA/CILS/CELI-style practice. The month themes follow the master prompt's six-month outline.
// Titles, Can-do goals and grammar lists are ours and are drafts.

export type Level = 'A0' | 'A1' | 'A2';
export interface PlanLesson {
  n: number; titleIt: string; titleEn: string; theme: string;
  month: number; level: Level;
  /** Our own Can-do goal. */
  canDo: string;
  grammar: string[];
}

export const PLAN_SOURCE = 'SkillDev Academy original plan, following the six-month outline of the Italian Mastery 180 brief and CEFR A1-A2 Can-do goals';

const P = (n: number, titleIt: string, titleEn: string, theme: string, level: Level, canDo: string, grammar: string[]): PlanLesson => ({
  n, titleIt, titleEn, theme, month: Math.ceil(n / 12), level, canDo, grammar,
});

export const PLAN: PlanLesson[] = [
  P(1, "L'alfabeto", 'The alphabet and vowels', 'Alphabet', 'A0', 'I can say and spell the Italian letters and read the five vowels.', ['21 letters + J K W X Y', 'Vowels a e i o u (open and closed e, o)']),
  P(2, 'I suoni italiani', 'Key Italian sounds', 'Alphabet', 'A0', 'I can read c/g, ch/gh, gn, gli, sc, qu and double consonants correctly.', ['c, g before e/i and a/o/u', 'Double consonants and word stress']),
  P(3, 'Ciao! Buongiorno!', 'Greetings and goodbyes', 'People', 'A0', 'I can greet people and say goodbye, formally and informally.', ['tu and Lei', 'Greetings by time of day']),
  P(4, 'Mi chiamo Rahim', 'Introducing yourself', 'People', 'A0', 'I can say my name and where I am from and ask others.', ['essere (present)', 'chiamarsi: mi chiamo, ti chiami, si chiama']),
  P(5, 'I numeri da 0 a 20', 'Numbers 0 to 20 and phone numbers', 'Numbers', 'A0', 'I can say numbers to 20 and give my phone number.', ['Numbers 0-20', 'Che numero è? / Qual è il tuo numero?']),
  P(6, 'Paesi e nazionalità', 'Countries and nationalities', 'People', 'A0', 'I can say my nationality and the languages I speak.', ['Adjectives of nationality (-o/-a, -e)', 'essere di + city']),
  P(7, 'I miei dati', 'Personal information and age', 'People', 'A1', 'I can give my personal details and age and fill in a simple form.', ['avere (present)', 'Age with avere: ho 25 anni']),
  P(8, 'Giorni, mesi e date', 'Days, months and dates', 'Time', 'A1', 'I can say the date and talk about days and months.', ['Dates: il 3 maggio', 'Days and months without capital letters']),
  P(9, 'Il, lo, la', 'Definite articles and gender', 'Grammar', 'A1', 'I can use the right definite article with nouns.', ['il, lo, l\', la (singular)', 'Noun gender: -o, -a, -e']),
  P(10, 'In classe', 'Classroom objects and indefinite articles', 'Education', 'A1', 'I can name things in the classroom and understand classroom instructions.', ['un, uno, una, un\'', 'Che cos\'è? / C\'è un...?']),
  P(11, 'La mia famiglia', 'Family', 'Family', 'A1', 'I can talk about my family members.', ['Plural of nouns: -o → -i, -a → -e, -e → -i', 'Plural articles i, gli, le']),
  P(12, 'Che lavoro fai?', 'Jobs and workplaces', 'Work', 'A1', 'I can say what job I do and where I work.', ['Professions masculine/feminine', 'fare il / la + profession']),
  P(13, 'Parlo italiano', 'Verbs in -are', 'Daily life', 'A1', 'I can talk about everyday actions with -are verbs.', ['Present: -are verbs', 'Subject pronouns are often dropped']),
  P(14, 'Leggo e scrivo', 'Verbs in -ere', 'Daily life', 'A1', 'I can say what I read, write and drink.', ['Present: -ere verbs', 'Object nouns with articles']),
  P(15, 'Dormo, parto, finisco', 'Verbs in -ire', 'Daily life', 'A1', 'I can use -ire verbs, including the finire type.', ['Present: -ire verbs (dormire)', '-isc- verbs (finire, capire)']),
  P(16, 'Com\'è?', 'Describing people and things', 'People', 'A1', 'I can describe people and things with adjectives.', ['Adjective agreement (4 forms and 2 forms)', 'Adjective position: after the noun']),
  P(17, 'Non capisco', 'Negation and questions', 'Communication', 'A1', 'I can make negative sentences and ask simple questions.', ['non + verb', 'Question words: chi, che cosa, dove, quando, come, perché']),
  P(18, 'Faccio, vado, vengo', 'Common irregular verbs', 'Daily life', 'A1', 'I can say what I do and where I go.', ['fare, andare, venire (present)', 'andare a / in + place']),
  P(19, 'Quanto costa?', 'Numbers to 1000 and prices', 'Shopping', 'A1', 'I can understand and say prices.', ['Numbers 20-1000', 'Euro and cents: 2,50 €']),
  P(20, 'Che ore sono?', 'Telling the time', 'Time', 'A1', 'I can ask and say the time and opening hours.', ['Sono le ... / È l\'una', 'a che ora? alle ...']),
  P(21, 'Le lingue', 'Languages and learning Italian', 'Education', 'A1', 'I can say which languages I speak and why I learn Italian.', ['parlare + language (no article)', 'perché + reason']),
  P(22, 'La mia giornata', 'My day', 'Daily life', 'A1', 'I can describe a normal day.', ['Present tense review', 'Time expressions: prima, poi, dopo, sempre, spesso']),
  P(23, 'Dire, uscire, sapere', 'More irregular verbs', 'Daily life', 'A1', 'I can use more everyday irregular verbs.', ['dire, uscire, stare, sapere, bere', 'stare: Come stai? Sto bene']),
  P(24, 'Mi piace', 'Likes and free time', 'Free time', 'A1', 'I can say what I like and do not like.', ['mi piace / mi piacciono', 'ti piace? A me sì / no']),
  P(25, 'Posso? Devo? Voglio?', 'Modal verbs', 'Communication', 'A1', 'I can ask permission, say what I must and want to do.', ['potere, dovere, volere + infinitive', 'Posso + infinitive for permission']),
  P(26, 'Mia madre, i miei fratelli', 'Possessive adjectives', 'Family', 'A1', 'I can talk about my family and things with possessives.', ['mio, tuo, suo, nostro, vostro, loro', 'No article with singular family members']),
  P(27, 'Questo e quello', 'Demonstratives', 'Shopping', 'A1', 'I can point to things near and far.', ['questo / questa / questi / queste', 'quello forms like the article (quel, quello, quella)']),
  P(28, 'A, in, da, di', 'Simple prepositions', 'Places', 'A1', 'I can say where I go, where I come from and whose things are.', ['a, in, da, di, con, per, tra/fra', 'andare a + city, in + country']),
  P(29, 'Al bar, nel negozio', 'Articulated prepositions', 'Places', 'A1', 'I can say where things and people are with al, nel, sul.', ['a/di/da/in/su + article: al, del, dal, nel, sul', 'Places: al bar, in banca, dal medico']),
  P(30, "C'è una camera?", 'The home and furniture', 'Home', 'A1', 'I can describe my flat and what is in it.', ["c'è / ci sono", 'Place: sopra, sotto, vicino a, davanti a']),
  P(31, 'Scusi, dov\'è la stazione?', 'Places in the city and directions', 'City', 'A1', 'I can ask for and understand simple directions.', ['Directions: a destra, a sinistra, dritto', 'Prepositions of place revision']),
  P(32, 'Un appuntamento', 'Appointments', 'Time', 'A1', 'I can make and change an appointment.', ['da ... a / dalle ... alle', 'Days + time: lunedì alle 10']),
  P(33, 'Al ristorante', 'Food and restaurants', 'Food', 'A1', 'I can order food and drink and ask for the bill.', ['vorrei + noun / infinitive', 'prendo / per me']),
  P(34, 'Al supermercato', 'Shopping for food', 'Shopping', 'A1', 'I can buy food in quantities.', ['Quantities: un chilo di, un litro di, un etto di', 'Partitive del, della, dei']),
  P(35, 'I vestiti', 'Clothes and colours', 'Shopping', 'A1', 'I can buy clothes and talk about size and colour.', ['Colour adjectives (agreement; blu, rosa invariable)', 'Che taglia porta?']),
  P(36, 'Pronto?', 'Telephone conversations', 'Communication', 'A1', 'I can make a simple phone call and leave a message.', ['Phone phrases: Pronto, sono..., potrei parlare con...?', 'Spelling names and numbers on the phone']),
  P(37, 'Mi alzo alle sei', 'Daily routine with reflexive verbs', 'Daily life', 'A1', 'I can describe my daily routine.', ['Reflexive verbs: mi alzo, ti lavi, si veste', 'Reflexive pronoun before the verb']),
  P(38, 'Ieri ho lavorato', 'Passato prossimo with avere', 'Past', 'A1', 'I can say what I did yesterday.', ['Passato prossimo: avere + participle', 'Regular participles: -ato, -uto, -ito']),
  P(39, 'Sono andato a Roma', 'Passato prossimo with essere', 'Past', 'A1', 'I can talk about where I went and when I arrived.', ['essere + participle (agreement)', 'Verbs of movement and change']),
  P(40, 'Ho fatto, ho preso', 'Irregular past participles', 'Past', 'A1', 'I can talk about my weekend and last holiday.', ['fatto, preso, visto, scritto, letto, detto, aperto', 'Time words: ieri, la settimana scorsa, fa']),
  P(41, 'Lo compro', 'Direct object pronouns', 'Shopping', 'A1', 'I can avoid repeating nouns with lo, la, li, le.', ['lo, la, li, le (+ ne for quantity)', 'Position before the verb']),
  P(42, 'Gira a destra!', 'The informal imperative', 'Communication', 'A1', 'I can give and understand simple instructions.', ['Imperative tu: parla!, prendi!, senti!', 'Negative imperative: non + infinitive']),
  P(43, 'In treno e in autobus', 'Transport and tickets', 'Travel', 'A1', 'I can buy a ticket and understand announcements.', ['Transport: in treno, a piedi', 'Questions for tickets: da quale binario?']),
  P(44, 'In albergo', 'Travel and accommodation', 'Travel', 'A1', 'I can book a room and solve a simple problem in a hotel.', ['vorrei prenotare...', 'Dates and nights: per due notti, dal 3 al 5']),
  P(45, 'Che tempo fa?', 'Weather and seasons', 'Daily life', 'A1', 'I can talk about the weather and seasons.', ['fa caldo / freddo, piove, nevica', 'Seasons with in: in estate']),
  P(46, 'Dal medico', 'At the doctor', 'Health', 'A1', 'I can say what hurts and understand simple advice.', ['mi fa male / mi fanno male', 'Body parts and irregular plurals (le mani, le braccia)']),
  P(47, 'In farmacia', 'Pharmacy and health advice', 'Health', 'A1', 'I can buy medicine and understand dosage instructions.', ['bisogna / si deve + infinitive', 'Frequency: due volte al giorno']),
  P(48, 'Sul lavoro', 'Workplace instructions and safety', 'Work', 'A1', 'I can understand instructions and safety rules at work.', ['Formal imperative Lei: prenda, metta, aspetti', 'è vietato / è obbligatorio']),
  P(49, 'La mia esperienza', 'Work experience and CV', 'Work', 'A2', 'I can describe my education and work experience.', ['Passato prossimo review with per / da', 'già, non ancora, appena']),
  P(50, 'Quando ero bambino', 'Childhood memories', 'Past', 'A2', 'I can describe how things were in the past.', ['Imperfetto: forms', 'Imperfetto for habits and descriptions']),
  P(51, 'Mentre camminavo...', 'Telling a story', 'Past', 'A2', 'I can tell a short story about something that happened.', ['Passato prossimo vs imperfetto', 'mentre, quando, all\'improvviso']),
  P(52, 'Gli scrivo un messaggio', 'Indirect object pronouns', 'Communication', 'A2', 'I can say to whom I give, write or phone.', ['mi, ti, gli, le, ci, vi, gli', 'telefonare a, scrivere a, dare a']),
  P(53, 'Più grande, meno caro', 'Comparisons', 'Shopping', 'A2', 'I can compare places, prices and things.', ['più / meno ... di (che)', 'come / quanto (equality)']),
  P(54, 'Il più bello', 'Superlatives', 'Places', 'A2', 'I can say what is the best, the biggest, the cheapest.', ['il più / il meno + adjective', '-issimo; migliore, peggiore']),
  P(55, 'Domani partirò', 'The future tense', 'Future', 'A2', 'I can talk about plans and predictions.', ['Futuro semplice: -erò, -erai', 'Irregular futures: sarò, avrò, andrò, farò']),
  P(56, 'Perché e quindi', 'Giving reasons and connecting ideas', 'Communication', 'A2', 'I can explain reasons and consequences.', ['perché, quindi, però, invece, anche se', 'Linking sentences in short texts']),
  P(57, 'Cerco una stanza', 'Renting a room and talking to a landlord', 'Home', 'A2', 'I can ask about a room and report a problem to the landlord.', ['ci (there): ci abito, ci vado', 'Polite requests: potrebbe...?, vorrei sapere se...']),
  P(58, 'Al Comune', 'Public offices and documents', 'Life in Italy', 'A2', 'I can ask what documents I need at an office.', ['Impersonal si: si prende il numero', 'Vocabulary: codice fiscale, residenza, permesso di soggiorno']),
  P(59, 'Il colloquio', 'Job interview and study enquiries', 'Work', 'A2', 'I can answer simple interview questions and ask about a course.', ['Conditional as polite phrases: vorrei, potrei, mi piacerebbe', 'da quanto tempo...? + present']),
  P(60, 'Il mio futuro', 'My plans for the future', 'My life', 'A2', 'I can talk about my plans and hopes.', ['sperare di / pensare di + infinitive', 'Futuro revision with se + futuro']),
];

export const planLesson = (n: number) => PLAN.find((l) => l.n === n);

/** In each 30-day month, days 7, 14, 21, 28 are weekly revision and day 30 is the monthly assessment: 25 teaching days a month. */
export const TEACHING_DAYS: number[] = Array.from({ length: 180 }, (_, i) => i + 1).filter((d) => ![7, 14, 21, 28, 0].includes(d % 30));
/** First plan day of lesson n: 12 lessons a month (months 1-5), two teaching days each; the 25th teaching day is a practice/mock day. */
export function lessonDay(n: number): number {
  const m = Math.ceil(n / 12);
  return TEACHING_DAYS[(m - 1) * 25 + 2 * ((n - 1) % 12)];
}
