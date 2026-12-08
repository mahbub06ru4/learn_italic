import { usePrefs } from '@/lib/prefs-context';

/** Which translations the learner wants beside Italian. */
export function useLangs() {
  const m = usePrefs().prefs.displayMode;
  return { bn: m === 'it-bn' || m === 'it-bn-en', en: m === 'it-bn-en', pron: m === 'it-pron' };
}

export function Tr({ bn, en }: { bn?: string; en?: string }) {
  const l = useLangs();
  return (
    <>
      {l.bn && bn && <span lang="bn" className="font-bangla block text-primary">{bn}</span>}
      {l.en && en && <span className="block text-muted-foreground">{en}</span>}
    </>
  );
}

export const Ita = ({ children, className = '' }: { children: string; className?: string }) => <span lang="it" className={`font-it ${className}`}>{children}</span>;
