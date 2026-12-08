import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PLAN } from '@/data/curriculum/plan';
import { lessonByUnit } from '@/data/lessons';

// Italy information centre: language for each pathway plus general information. Not immigration advice:
// rules change, so every topic points to official sources and shows the date we listed them.

interface Term { it: string; bn: string; en: string; phrase: string; phraseBn: string }
interface Topic { title: string; bn: string; terms: Term[] }

const VERIFIED = '2026-12-08';

const TOPICS: Topic[] = [
  { title: 'Work in Italy (lavoro)', bn: 'ইউরোপের বাইরের নাগরিকদের কাজের জন্য ইতালিতে প্রবেশ সাধারণত সরকারি কোটা (Decreto Flussi), নিয়োগকর্তার আবেদন ও Nulla Osta প্রক্রিয়ার মাধ্যমে হয়, তবে পথ ও বর্তমান নিয়মের উপর নির্ভর করে। মৌসুমি (stagionale) ও অ-মৌসুমি (non stagionale) কাজের নিয়ম আলাদা। নিয়োগকর্তা ভাষা জানতে চাইতে পারেন, কিন্তু সব কাজের ভিসায় ভাষার সার্টিফিকেট বাধ্যতামূলক নয়।',
    terms: [
      { it: 'il Decreto Flussi', bn: 'ইতালির সরকারি প্রবেশ কোটা আইন', en: 'decree setting entry quotas for non-EU workers', phrase: 'Il datore di lavoro presenta la domanda con il Decreto Flussi.', phraseBn: 'নিয়োগকর্তা Decreto Flussi অনুযায়ী আবেদন জমা দেন।' },
      { it: 'il nulla osta', bn: 'কাজের অনুমোদনপত্র', en: 'work authorisation (clearance)', phrase: 'Aspetto il nulla osta per lavorare in Italia.', phraseBn: 'ইতালিতে কাজ করার অনুমোদনপত্রের অপেক্ষা করছি।' },
      { it: 'il datore di lavoro', bn: 'নিয়োগকর্তা', en: 'employer', phrase: 'Il mio datore di lavoro è molto gentile.', phraseBn: 'আমার নিয়োগকর্তা খুব ভদ্র।' },
      { it: 'il contratto di lavoro', bn: 'চাকরির চুক্তি', en: 'employment contract', phrase: 'Leggo bene il contratto di lavoro prima di firmare.', phraseBn: 'সই করার আগে চাকরির চুক্তি ভালো করে পড়ি।' },
      { it: 'il lavoro stagionale', bn: 'মৌসুমি কাজ', en: 'seasonal work', phrase: 'Il lavoro stagionale dura alcuni mesi.', phraseBn: 'মৌসুমি কাজ কয়েক মাস চলে।' },
    ] },
  { title: 'Visa and residence (visto e permesso di soggiorno)', bn: 'ভিসা (visto) দিয়ে ইতালিতে প্রবেশ করা যায়; থাকার জন্য আসার পরে নির্দিষ্ট সময়ের মধ্যে বসবাসের অনুমতির (permesso di soggiorno) আবেদন করতে হয়। সময়সীমা ও কাগজপত্র অফিসিয়াল সাইটে দেখুন।',
    terms: [
      { it: 'il visto', bn: 'ভিসা', en: 'visa', phrase: 'Ho chiesto il visto all\'ambasciata.', phraseBn: 'আমি দূতাবাসে ভিসার আবেদন করেছি।' },
      { it: 'il permesso di soggiorno', bn: 'বসবাসের অনুমতিপত্র', en: 'residence permit', phrase: 'Il mio permesso di soggiorno scade a maggio.', phraseBn: 'আমার বসবাসের অনুমতির মেয়াদ মে মাসে শেষ।' },
      { it: 'la questura', bn: 'পুলিশের প্রশাসনিক দপ্তর', en: 'police headquarters (handles permits)', phrase: 'Domani ho un appuntamento in questura.', phraseBn: 'কাল কুয়েস্তুরায় আমার অ্যাপয়েন্টমেন্ট।' },
      { it: 'il ricongiungimento familiare', bn: 'পারিবারিক পুনর্মিলন', en: 'family reunification', phrase: 'Vorrei fare il ricongiungimento familiare con mia moglie.', phraseBn: 'আমি স্ত্রীর সাথে পারিবারিক পুনর্মিলনের আবেদন করতে চাই।' },
    ] },
  { title: 'Study (studio)', bn: 'ইতালির বিশ্ববিদ্যালয়ে ভাষার শর্ত কোর্স ও প্রতিষ্ঠানের উপর নির্ভর করে: ইংরেজি মাধ্যমের কোর্সে ইতালিয়ান নাও লাগতে পারে, ইতালিয়ান মাধ্যমের কোর্সে নির্দিষ্ট লেভেল চাওয়া হয়। আপনার বিশ্ববিদ্যালয়ের পৃষ্ঠা দেখুন।',
    terms: [
      { it: "l'università", bn: 'বিশ্ববিদ্যালয়', en: 'university', phrase: "Studio economia all'università di Milano.", phraseBn: 'আমি মিলান বিশ্ববিদ্যালয়ে অর্থনীতি পড়ি।' },
      { it: "l'iscrizione", bn: 'ভর্তি, নিবন্ধন', en: 'enrolment', phrase: "Quando apre l'iscrizione al corso?", phraseBn: 'কোর্সে ভর্তি কবে শুরু?' },
      { it: 'la borsa di studio', bn: 'বৃত্তি', en: 'scholarship', phrase: 'Ho vinto una borsa di studio.', phraseBn: 'আমি একটা বৃত্তি পেয়েছি।' },
      { it: 'la segreteria studenti', bn: 'ছাত্র দপ্তর', en: 'student office', phrase: 'Vado in segreteria studenti per il certificato.', phraseBn: 'সনদের জন্য ছাত্র দপ্তরে যাচ্ছি।' },
    ] },
  { title: 'Settling in (vita quotidiana)', bn: 'ইতালিতে কর, স্বাস্থ্য, ব্যাংক ও চুক্তির জন্য codice fiscale লাগে। বাসায় থাকা শুরু করলে Comune-তে বসবাস নিবন্ধন (residenza) করা হয়।',
    terms: [
      { it: 'il codice fiscale', bn: 'কর শনাক্তকরণ কোড', en: 'tax code', phrase: 'Per aprire un conto serve il codice fiscale.', phraseBn: 'অ্যাকাউন্ট খুলতে কর কোড লাগে।' },
      { it: 'la residenza', bn: 'বসবাসের নিবন্ধন', en: 'registered residence', phrase: 'Devo chiedere la residenza al Comune.', phraseBn: 'আমাকে Comune-তে বসবাস নিবন্ধনের আবেদন করতে হবে।' },
      { it: 'il Comune', bn: 'পৌরসভা', en: 'town hall, municipality', phrase: 'Il Comune è aperto la mattina.', phraseBn: 'পৌরসভা সকালে খোলা থাকে।' },
      { it: 'la tessera sanitaria', bn: 'স্বাস্থ্য কার্ড', en: 'health card', phrase: 'Dal medico porto la tessera sanitaria.', phraseBn: 'ডাক্তারের কাছে স্বাস্থ্য কার্ড নিয়ে যাই।' },
      { it: 'il medico di base', bn: 'পারিবারিক ডাক্তার', en: 'GP, family doctor', phrase: 'Ho scelto il medico di base vicino a casa.', phraseBn: 'বাসার কাছের পারিবারিক ডাক্তার বেছে নিয়েছি।' },
    ] },
];

const SOURCES: [string, string][] = [
  ['https://ambdhaka.esteri.it/en/', 'Embassy of Italy in Dhaka'],
  ['https://visa.vfsglobal.com/one-pager/italy/bangladesh/english/', 'VFS Global: Italy visa applications in Bangladesh'],
  ['https://vistoperitalia.esteri.it/', 'Il Visto per l\'Italia: official visa information (Ministry of Foreign Affairs)'],
  ['https://www.esteri.it/en/', 'Italian Ministry of Foreign Affairs'],
  ['https://integrazionemigranti.gov.it/', 'Integrazione Migranti: official portal on living and working in Italy'],
  ['https://www.universitaly.it/', 'Universitaly: official portal for studying at Italian universities'],
];

export function LifeInItaly() {
  const lifeLessons = PLAN.filter((p) => ['Life in Italy', 'Work', 'Home', 'Health'].includes(p.theme));
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Italy information centre</h1>
        <p className="text-muted-foreground">Italian words and sentences for work, visas, study and daily life, with short general explanations. This page teaches language and gives general educational information. It is not immigration advice and not a visa service.</p>
        <p lang="bn" className="font-bangla rounded-lg border border-border bg-accent-soft p-3 text-sm" role="note">
          সব ইতালিয়ান কাজের ভিসায় A1 বা A2 সার্টিফিকেট লাগে না। ভাষা শেখার পরামর্শ, নিয়োগকর্তার প্রত্যাশা, বিশ্ববিদ্যালয়ের শর্ত, অফিসিয়াল সার্টিফিকেট ও ভিসার শর্ত আলাদা জিনিস। নিয়ম বদলাতে পারে: সিদ্ধান্তের আগে নিচের সরকারি সূত্রে যাচাই করুন। কোনো চাকরি, বেতন বা ভিসা আমরা নিশ্চিত করি না।
        </p>
        <Badge>Draft, needs review</Badge>
      </header>
      {TOPICS.map((t) => (
        <Card key={t.title} className="space-y-2">
          <h2 className="text-lg font-semibold">{t.title}</h2>
          <p lang="bn" className="font-bangla text-sm">{t.bn}</p>
          <ul className="space-y-2">
            {t.terms.map((x) => (
              <li key={x.it} className="rounded-lg border border-border p-2 text-sm">
                <p><span lang="it" className="font-it text-base font-semibold">{x.it}</span> · <span lang="bn" className="font-bangla">{x.bn}</span> · <span className="text-muted-foreground">{x.en}</span></p>
                <p><span lang="it" className="font-it">{x.phrase}</span> <span lang="bn" className="font-bangla text-muted-foreground">({x.phraseBn})</span></p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">General information, listed {VERIFIED}. Requirements can change.</p>
        </Card>
      ))}
      <Card className="space-y-2">
        <h2 className="text-lg font-semibold">Lessons for life and work in Italy</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {lifeLessons.map((p) => <li key={p.n}>{lessonByUnit(p.n) ? <Link className="text-primary underline" to={`/lesson/${p.n}`}>Lesson {p.n}: {p.titleIt}</Link> : <span>Lesson {p.n}: {p.titleIt} (not written yet)</span>} <span className="text-muted-foreground">({p.level}, {p.titleEn})</span></li>)}
        </ul>
      </Card>
      <Card className="space-y-2">
        <h2 className="text-lg font-semibold">Official sources</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">{SOURCES.map(([u, t]) => <li key={u}><a className="underline" href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
        <p className="text-xs text-muted-foreground">Links listed on {VERIFIED}. Rules and procedures change: always read the current official page.</p>
      </Card>
    </div>
  );
}
