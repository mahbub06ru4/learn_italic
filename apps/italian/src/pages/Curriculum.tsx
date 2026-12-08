import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PLAN_SOURCE, PLAN, lessonDay } from '@/data/curriculum/plan';
import { LESSONS } from '@/data/lessons';
import { Link } from 'react-router-dom';

const WRITTEN = new Set(LESSONS.map((l) => l.unit));
const MONTHS: [number, string, string][] = [
  [1, 'Italian foundations', 'Alphabet and sounds, greetings, introducing yourself, numbers, nationalities, essere and avere, dates, articles, family and jobs (A0 to A1)'],
  [2, 'A1 grammar foundations', 'Present tense (-are, -ere, -ire, irregular verbs), plurals, adjective agreement, negation and questions, prices, time, likes'],
  [3, 'Everyday communication', 'Modal verbs, possessives, demonstratives, prepositions, c\'è / ci sono, home, directions, appointments, restaurant, shopping, phone calls'],
  [4, 'Strong A1', 'Reflexive verbs, passato prossimo, object pronouns, imperative, transport, hotel, weather, doctor, pharmacy, workplace safety'],
  [5, 'A2 progression', 'Work experience, imperfetto, telling stories, indirect pronouns, comparisons, future tense, connectors, renting, the Comune, interviews'],
];

export function Curriculum() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">180-day curriculum</h1>
        <p className="text-muted-foreground">
          {PLAN.length} lessons over 180 days. Lessons 1 and 2 teach the letters and sounds on the <Link className="text-primary underline" to="/alphabet">Alphabet page</Link>; lessons 3 to 60 are full lessons. Lessons 3 to 6 are A0, 7 to 48 A1 and 49 to 60 introductory A2.
          This is our own <strong>draft</strong> plan, not an official PLIDA, CILS or CELI syllabus. It follows CEFR A1 and A2 Can-do goals and copies nothing from any textbook.
        </p>
        <Badge>Needs review</Badge>
      </header>

      <Card className="space-y-1 text-sm">
        <h2 className="font-semibold">How the 180 days are laid out</h2>
        <p>Each month has 30 days: days 7, 14, 21 and 28 are weekly tests, day 30 is the monthly assessment, and the other 25 are teaching days. Each lesson takes two teaching days, 12 lessons a month; the 25th teaching day is a practice day. Month 6 has no new lessons: it is A1 revision, introductory A2 practice, writing and speaking practice, unofficial PLIDA/CILS-style papers and your readiness report (<Link className="text-primary underline" to="/final">final month</Link>).</p>
        <p className="text-muted-foreground">Finishing the 180 days does not make you A1 or A2: only your test results and a real exam show your level. If a lesson check is not passed, revise before moving on.</p>
      </Card>

      {MONTHS.map(([m, title, blurb]) => (
        <section key={m} aria-label={`Month ${m}`} className="space-y-2">
          <h2 className="text-lg font-semibold">Month {m}: {title}</h2>
          <p className="text-sm text-muted-foreground">{blurb}</p>
          <ol className="grid gap-2 sm:grid-cols-2">
            {PLAN.filter((b) => b.month === m).map((b) => (
              <li key={b.n}>
                <Card className="flex h-full gap-3 p-3">
                  <span className="w-8 shrink-0 text-lg font-bold text-primary" aria-label={`Lesson ${b.n}`}>{b.n}</span>
                  <div className="min-w-0 text-sm">
                    <p lang="it" className="font-it font-semibold">{b.titleIt}</p>
                    <p>{b.titleEn}</p>
                    {b.grammar.length > 0 && <p className="text-muted-foreground">{b.grammar.join(' · ')}</p>}
                    <p className="text-xs text-muted-foreground">
                      {b.level} · plan day {lessonDay(b.n)} · {b.n <= 2 ? 'Alphabet page' : WRITTEN.has(b.n) ? 'written (draft)' : 'not written yet'}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <p className="text-xs text-muted-foreground">Source: {PLAN_SOURCE}. Italian titles, English titles and Can-do goals are ours.</p>
    </div>
  );
}
