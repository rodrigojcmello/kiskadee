import type { ComponentName } from '@kiskadee/core';

/** Unions of explicitly published capabilities within one preset segment. */
export type PublishedCoverage = {
  variants: string[];
  sizes: string[];
  intents: string[];
  emphases: string[];
  appearances: string[];
  themes: string[];
  surfaces: string[];
  surfacesByTheme: Record<string, string[]>;
  states: string[];
};

export type AuditCoverage = Record<
  string,
  Record<string, Partial<Record<ComponentName, PublishedCoverage>>>
>;
