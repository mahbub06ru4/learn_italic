import { useEffect, useState } from 'react';
import manifest from '../../content/audio-manifest.json';

// Audio resolution: recorded file (via manifest) first; otherwise labelled synthetic browser speech (it-IT);
// otherwise an explicit "unavailable" result. Another language's voice is never substituted for Italian.
// The manifest is empty: no native recordings exist yet.

export type PlayResult = 'file' | 'synthetic' | 'unavailable';
interface Entry { id: string; file: string }
const entries = new Map((manifest as Entry[]).map((e) => [e.id, e]));

export const audioUrl = (id: string | null | undefined): string | null => {
  const e = id ? entries.get(id) : undefined;
  return e ? `${import.meta.env.BASE_URL}${e.file}` : null;
};

const synth = () => (typeof window !== 'undefined' ? window.speechSynthesis : undefined);
export const pickItalianVoice = (): SpeechSynthesisVoice | undefined =>
  synth()?.getVoices().find((v) => /^it[-_]IT/i.test(v.lang)) ?? synth()?.getVoices().find((v) => /^it/i.test(v.lang));

export function useItalianVoice(): boolean {
  const [ok, setOk] = useState(() => !!pickItalianVoice());
  useEffect(() => {
    const s = synth();
    if (!s) return;
    const on = () => setOk(!!pickItalianVoice());
    on();
    s.addEventListener?.('voiceschanged', on);
    return () => s.removeEventListener?.('voiceschanged', on);
  }, []);
  return ok;
}

let current: HTMLAudioElement | undefined;
export function stopAudio() {
  current?.pause();
  current = undefined;
  synth()?.cancel();
}

export async function playAudio(opts: { text: string; audioId?: string | null; rate?: number }): Promise<PlayResult> {
  stopAudio();
  const rate = opts.rate ?? 1;
  const url = audioUrl(opts.audioId);
  if (url) {
    const el = new Audio(url);
    current = el;
    el.playbackRate = rate;
    (el as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    try { await el.play(); return 'file'; } catch { /* fall through to synthetic voice */ }
  }
  const s = synth();
  const voice = pickItalianVoice();
  if (!s || !voice) return 'unavailable';
  const u = new SpeechSynthesisUtterance(opts.text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = rate;
  s.speak(u);
  return 'synthetic';
}

/** Queue several Italian lines (for a whole dialogue) on the synthetic voice. Recorded files are not chained. */
export function playSequence(texts: string[], rate = 1): PlayResult {
  stopAudio();
  const s = synth();
  const voice = pickItalianVoice();
  if (!s || !voice) return 'unavailable';
  for (const t of texts) {
    const u = new SpeechSynthesisUtterance(t);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = rate;
    s.speak(u);
  }
  return 'synthetic';
}
