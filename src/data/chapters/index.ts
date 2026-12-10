import { CH01 } from './ch01';
import { CH02 } from './ch02';
import { CH03 } from './ch03';
import { CH04 } from './ch04';
import { CH05 } from './ch05';
import { CH06 } from './ch06';
import { CH07 } from './ch07';
import { CH08 } from './ch08';
import { Chapter } from '../../types/course';

export const CHAPTERS: Chapter[] = [CH01, CH02, CH03, CH04, CH05, CH06, CH07, CH08];

export function getChapterBySlug(slug: string | undefined): Chapter | undefined {
  if (!slug) return undefined;
  return CHAPTERS.find((c) => c.slug === slug);
}

export function getAdjacentChapters(slug: string): {
  prev: Chapter | undefined;
  next: Chapter | undefined;
} {
  const index = CHAPTERS.findIndex((c) => c.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: index > 0 ? CHAPTERS[index - 1] : undefined,
    next: index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : undefined,
  };
}
