import { expect, it } from 'vitest';
import { checkGold } from './check-component-gold.mjs';

const gold = {
  component: 'tabs',
  preset: 'fluent-2-microsoft',
  segment: 'default',
  dimension: 'technical',
  criteria: ['keyboard', 'motion'],
  status: 'gold',
  paths: ['packages/tabs', 'packages/shared/focus.ts'],
  reviewer: 'Reviewer',
  date: '2026-12-31',
  evidence: 'Review 1'
};
const files = ['packages/tabs/line/index.tsx', 'packages/shared/focus.ts'];
const empty = { reviews: [] };
const baseline = { reviews: [gold] };

it('keeps unreviewed components and similarly named siblings outside protected scopes', () => {
  checkGold(empty, empty, files, files);
  checkGold(
    baseline,
    baseline,
    ['packages/tabs-demo/index.ts', 'packages/shared/focus.tsx'],
    files
  );
});

it.each(files)('protects direct and shared edits to %s', (file) => {
  expect(() => checkGold(baseline, baseline, [file], files)).toThrow(file);
});

it('prevents removing, downgrading or narrowing Gold without a new review reference', () => {
  for (const reviews of [
    [],
    [{ ...gold, criteria: ['keyboard'] }],
    [{ ...gold, status: 'inReview', evidence: 'Review 1  ' }],
    [{ ...gold, paths: ['packages/tabs'] }]
  ]) {
    expect(() => checkGold(baseline, { reviews }, [], files)).toThrow(/renewed approval/);
  }
});

it('requires independent authorization for each affected criterion and segment', () => {
  const before = { reviews: [gold, { ...gold, segment: 'teams' }] };
  const authorized = { ...gold, evidence: 'Review 2' };
  const reopened = { ...authorized, status: 'inReview', paths: undefined };
  const after = { reviews: [authorized, { ...reopened, segment: 'teams' }] };
  checkGold(before, after, files, files);
  after.reviews[1].criteria = ['motion'];
  expect(() => checkGold(before, after, files, files)).toThrow(/teams .* keyboard/);
});

it('allows regrouping criteria without losing protection', () => {
  const reviews = gold.criteria.map((criterion) => ({ ...gold, criteria: [criterion] }));
  checkGold(baseline, { reviews }, [], files);
  expect(() => checkGold(baseline, { reviews }, files, files)).toThrow(/keyboard/);
});

it('rejects ambiguous, unsubstantiated and ineffective approvals', () => {
  for (const reviews of [
    [gold, gold],
    [{ ...gold, reviewer: ' ' }],
    [{ ...gold, evidence: '' }],
    [{ ...gold, paths: [] }],
    [{ ...gold, paths: ['packages/*'] }],
    [{ ...gold, paths: ['packages/../tabs'] }],
    [{ ...gold, paths: ['packages/unknown'] }]
  ]) {
    expect(() => checkGold(empty, { reviews }, [], files)).toThrow();
  }
});
