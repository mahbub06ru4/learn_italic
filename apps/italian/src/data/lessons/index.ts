import type { Lesson } from './types';
import { l03 } from './l03';
import { l04 } from './l04';
import { l05 } from './l05';
import { l06 } from './l06';
import { l07 } from './l07';
import { l08 } from './l08';
import { l09 } from './l09';
import { l10 } from './l10';
import { l11 } from './l11';
import { l12 } from './l12';
import { l13 } from './l13';
import { l14 } from './l14';

export const LESSONS: Lesson[] = [l03, l04, l05, l06, l07, l08, l09, l10, l11, l12, l13, l14];
export const lessonByUnit = (n: number) => LESSONS.find((l) => l.unit === n);
export const ALL_VOCAB = LESSONS.flatMap((l) => l.vocabulary);
export const ALL_GRAMMAR = LESSONS.flatMap((l) => l.grammar);
export const ALL_QUESTIONS = LESSONS.flatMap((l) => l.questions);
