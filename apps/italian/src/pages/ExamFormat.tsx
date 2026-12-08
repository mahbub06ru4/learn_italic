import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { EXAM_LIST, EXAM_NOTICE } from '@/data/exam-config';
import type { ExamProfile } from '@/types/content';

const SYSTEMS: [ExamProfile['system'], string, string][] = [
  ['PLIDA', 'Società Dante Alighieri', 'PLIDA (Progetto Lingua Italiana Dante Alighieri) সার্টিফিকেট দেয় Società Dante Alighieri। বাংলাদেশে বা কাছের দেশে Dante কেন্দ্র আছে কিনা অফিসিয়াল সাইটে দেখুন।'],
  ['CILS', 'Università per Stranieri di Siena', 'CILS দেয় Siena-র বিদেশিদের বিশ্ববিদ্যালয়। A1 ও A2-তে ইতালিতে বসবাসকারীদের জন্য আলাদা "integrazione in Italia" মডিউল আছে।'],
  ['CELI', 'Università per Stranieri di Perugia', 'CELI দেয় Perugia-র বিদেশিদের বিশ্ববিদ্যালয়। A1 স্তরের নাম CELI Impatto, A2 স্তরের নাম CELI 1।'],
];

function Profile({ p }: { p: ExamProfile }) {
  return (
    <Card className="space-y-3">
      <h3 className="text-lg font-semibold">{p.name} {p.verified ? <Badge>Checked on the official site</Badge> : <Badge>Timings and points not verified yet</Badge>}</h3>
      <p className="text-sm">{p.totalMinutes === null ? 'Total time: pending verification' : `Total time: ${p.totalMinutes} minutes`}</p>
      <div role="region" aria-label={`${p.name} skills`} tabIndex={0} className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{p.name} skills</caption>
          <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">Skill</th><th scope="col" className="pr-3">Tasks</th><th scope="col" className="pr-3">Minutes</th><th scope="col" className="pr-3">Points</th><th scope="col">What it tests</th></tr></thead>
          <tbody>
            {p.sections.map((s) => (
              <tr key={s.id} className="border-b border-border/60 align-top"><th scope="row" lang="it" className="py-1 pr-3 font-medium">{s.name}</th><td className="pr-3">{s.parts ?? '—'}</td><td className="pr-3">{s.minutes ?? '—'}</td><td className="pr-3">{s.points ?? '—'}</td><td lang="bn" className="font-bangla">{s.whatItTests}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      {p.passRule && <p lang="bn" className="font-bangla text-sm"><strong>নম্বর ও পাস (অফিসিয়াল সাইট থেকে):</strong> {p.passRule}</p>}
      {p.versions.length > 0 && <p lang="bn" className="font-bangla text-sm"><strong>বিশেষ সংস্করণ:</strong> {p.versions.join('; ')}</p>}
      <ul lang="bn" className="font-bangla list-disc space-y-1 pl-5 text-sm text-muted-foreground">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <p className="text-xs text-muted-foreground">
        Last checked {p.lastVerified}. Official sources:{' '}
        {p.sourceUrls.map((u, i) => (<span key={u}>{i > 0 && ', '}<a className="inline-flex min-h-6 items-center underline" href={u} target="_blank" rel="noreferrer">{new URL(u).hostname}{i > 0 ? ` (${i + 1})` : ''}</a></span>))}
      </p>
    </Card>
  );
}

export function ExamFormat() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">PLIDA, CILS and CELI: A1 and A2</h1>
      <p role="note" className="rounded-lg border border-border bg-accent-soft p-3 text-sm text-foreground">{EXAM_NOTICE}</p>
      <p className="text-sm">These are three <strong>separate</strong> certificate systems. Their tasks, timing, scoring and pass rules are not the same, so we do not mix them. All of them test the four skills: Ascolto (listening), Lettura (reading), Scrittura (writing) and Parlato (speaking); CILS also scores the use of grammar and vocabulary separately. This course is not run by, accredited by or linked to any of these institutions. Our practice papers are unofficial.</p>
      <p lang="bn" className="font-bangla text-sm">কোন ইতালিয়ান ভিসা বা অনুমতিতে ভাষার সার্টিফিকেট লাগবে কিনা, আর লাগলে কোন লেভেল, তা পথ (কাজ, পড়াশোনা, পরিবার) ও বর্তমান নিয়মের উপর নির্ভর করে। সব ভিসায় A1 বা A2 লাগে না। ঢাকার ইতালিয়ান দূতাবাস, VFS ও ইতালির সরকারি সাইটে যাচাই করুন।</p>
      {SYSTEMS.map(([sys, org, bn]) => (
        <section key={sys} aria-label={sys} className="space-y-3">
          <h2 className="text-xl font-semibold">{sys} <span className="text-base font-normal text-muted-foreground">({org})</span></h2>
          <p lang="bn" className="font-bangla text-sm">{bn}</p>
          {EXAM_LIST.filter((p) => p.system === sys).map((p) => <Profile key={p.id} p={p} />)}
        </section>
      ))}
      <p className="text-sm text-muted-foreground">Task counts, minutes and points are left blank (—) until we read them on an official page. Confirmed so far: the CILS scoring rules (60 points at A1 and A2, each skill passed separately) and the CELI level names.</p>
    </div>
  );
}
