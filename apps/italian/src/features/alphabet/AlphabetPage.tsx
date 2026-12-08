import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Speak } from '@/components/Speak';
import { QuizRunner } from '@/features/lessons/QuizRunner';
import { LETTERS, SOUNDS, alphabetCheck } from './alphabet';

const btn = 'min-h-11 rounded-lg bg-primary px-4 font-medium text-primary-foreground';

/** Lessons 1 and 2 of the plan: the alphabet and the key Italian sounds, with a check. */
export function AlphabetPage() {
  const [check, setCheck] = useState(0);
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">L&apos;alfabeto: letters and sounds</h1>
        <p className="text-muted-foreground">Plan lessons 1 and 2. Italian has 21 letters of its own plus 5 letters used in foreign words (J, K, W, X, Y). Italian is read almost exactly as it is written, once you know a few letter groups. IPA (between slashes) is the reference pronunciation.</p>
        <p lang="bn" className="font-bangla text-sm">বাংলা উচ্চারণ নির্দেশনা আনুমানিক, শেখার সহায়ক মাত্র। IPA ও আসল ইতালিয়ান উচ্চারণ শুনে শিখুন। ইতালিয়ানে লেখা প্রায় হুবহু উচ্চারণের মতো।</p>
        <Badge>Draft, needs review</Badge>
      </header>
      {check > 0
        ? <QuizRunner key={check} questions={alphabetCheck(`abc-${check}`)} scopeId="alphabet-check" title="Alphabet check" onExit={() => setCheck(0)} />
        : (
          <>
            <Card className="space-y-3">
              <h2 className="text-lg font-semibold">Lesson 1: the 26 letters and how to spell (fare lo spelling)</h2>
              <p lang="bn" className="font-bangla text-sm">অফিসে বা ফোনে নাম বানান করতে হয়: "Come si scrive?" (এটা কীভাবে লেখে?) প্রশ্নের উত্তরে অক্ষরের নাম বলুন। শেষের পাঁচটি অক্ষর (J K W X Y) শুধু বিদেশি শব্দে আসে।</p>
              <div role="region" aria-label="Alphabet chart" tabIndex={0} className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                {LETTERS.map((x) => (
                  <div key={x.l} className="rounded-lg border border-border bg-card p-2 text-center">
                    <span lang="it" className="font-it block text-3xl">{x.l} {x.l.toLowerCase()}</span>
                    <span className="block text-sm text-muted-foreground">{x.name}{x.foreign ? ' (foreign words)' : ''}</span>
                    <span lang="bn" className="font-bangla block text-sm text-primary">{x.bn}</span>
                    <span className="block text-sm"><span lang="it">{x.word}</span> · <span lang="bn" className="font-bangla">{x.wordBn}</span></span>
                    <Speak text={`${x.name}. ${x.word}`} label={`${x.l}: ${x.word}`} />
                  </div>
                ))}
              </div>
            </Card>
            <Card className="space-y-3">
              <h2 className="text-lg font-semibold">Lesson 2: sounds, double consonants and stress</h2>
              <p className="text-sm text-muted-foreground">These groups sound different from English. Learn them once and you can read new words aloud. Pairs like nono / nonno show how one sound changes the meaning.</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {SOUNDS.map((s) => (
                  <li key={s.spelling} className="rounded-lg border border-border p-3">
                    <h3 className="text-xl font-semibold"><span lang="it" className="font-it">{s.spelling}</span> <span className="font-mono text-base text-muted-foreground">{s.ipa}</span></h3>
                    <p lang="bn" className="font-bangla text-sm">{s.bn}</p>
                    <p className="text-sm text-muted-foreground">{s.en}</p>
                    {s.tip && <p lang="bn" className="font-bangla text-sm text-primary">সতর্কতা: {s.tip}</p>}
                    <ul className="mt-1 flex flex-wrap gap-2">{s.words.map((w) => <li key={w.it} className="rounded border border-border p-1"><span lang="it" className="font-it">{w.it}</span> <span lang="bn" className="font-bangla text-sm">{w.bn}</span> <Speak text={w.it} /></li>)}</ul>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="space-y-2"><h2 className="text-lg font-semibold">Alphabet check</h2>
              <p className="text-sm">20 questions on letter names and sounds. 70% passes (our own mark). Your best score shows on the dashboard.</p>
              <button type="button" className={btn} onClick={() => setCheck((c) => c + 1)}>Start the alphabet check</button></Card>
          </>
        )}
    </div>
  );
}
