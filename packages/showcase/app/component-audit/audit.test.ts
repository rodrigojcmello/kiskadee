import { expect, it } from 'vitest';
import inventory from '../../../../docs/definitions/component-audit/approvals.json';
import { buildAudit, checks, dimensions, type Review, summarize } from './audit';
import type { PublishedCoverage } from './coverage';
import { componentRows } from './surface-audit';

const tabs: PublishedCoverage = {
  variants: ['line', 'dot', 'box', 'segmented', 'bridge'],
  themes: ['light', 'dark', 'darker'],
  sizes: ['md:1', 'sm:1'],
  surfaces: ['onSubtle', 'onVivid'],
  surfacesByTheme: { light: ['onSubtle', 'onVivid'] },
  intents: ['neutral'],
  emphases: ['low', 'medium'],
  appearances: ['standard'],
  states: ['rest']
};

function approval(dimension: Review['dimension'], criteria: string[]): Review {
  return {
    preset: 'example',
    segment: 'default',
    component: 'tabs',
    dimension,
    criteria,
    status: 'gold',
    reviewer: 'Example',
    date: '2026-12-31',
    evidence: 'Example approval',
    paths: ['example/tabs']
  };
}

function example(reviews: Review[], segment = 'default', published = tabs) {
  return buildAudit('example', segment, tabs.themes, { tabs: published }, reviews).find(
    (row) => row.id === 'tabs'
  );
}

it('separates publication and prior surface findings from human approvals', () => {
  const rows = buildAudit('example', 'default', tabs.themes, { tabs }, []);
  expect(rows.some((row) => row.status === 'derived')).toBe(true);
  expect(rows.some((row) => !row.coverage)).toBe(true);
  for (const row of rows) {
    expect(row.overall.status).toBe('unreviewed');
    for (const dimension of dimensions) {
      expect(row.results[dimension]).toMatchObject({ status: 'unreviewed', gold: 0 });
    }
  }
});

it('keeps visual decisions local to the exact preset, segment, variant, theme and surface', () => {
  const review = approval('visual', ['line.light.onSubtle']);
  const visual = example([review])?.results.visual;
  expect(visual).toMatchObject({ status: 'inReview', gold: 1, total: 30 });
  for (const key of ['line.light.onVivid', 'line.dark.onSubtle', 'dot.light.onSubtle'])
    expect(visual?.statusOf(key)).toBe('unreviewed');
  expect(example([review], 'other')?.results.visual.gold).toBe(0);
  expect(example([{ ...review, preset: 'elsewhere' }])?.results.visual.gold).toBe(0);
});

it('requires all applicable dimensions and reopens the total for a new variant', () => {
  const fixed = (['technical', 'showcase', 'coverage'] as const).map((d) =>
    approval(d, Object.keys(checks[d]))
  );
  const visual = approval(
    'visual',
    tabs.variants.flatMap((variant) =>
      tabs.themes.flatMap((theme) => [
        `${variant}.${theme}.onSubtle`,
        `${variant}.${theme}.onVivid`
      ])
    )
  );
  expect(example(fixed)?.overall.status).toBe('inReview');
  const reviews = [...fixed, visual];
  expect(example(reviews)?.overall.status).toBe('gold');
  const extended = { ...tabs, variants: [...tabs.variants, 'new'] };
  expect(example(reviews, 'default', extended)?.overall.status).toBe('inReview');
});

it('never converts an empty scope to Gold and keeps requested changes visible', () => {
  expect(summarize([]).status).toBe('unreviewed');
  expect(summarize(['notApplicable']).status).toBe('notApplicable');
  expect(summarize(['notApplicable', 'gold'])).toEqual({ status: 'gold', gold: 1, total: 1 });
  expect(summarize(['gold', 'changesRequired', 'inReview']).status).toBe('changesRequired');
});

it('recognizes the components and criteria referenced in versioned decisions', () => {
  for (const review of inventory.reviews as Review[]) {
    expect(componentRows.some((row) => row.id === review.component)).toBe(true);
    for (const id of review.criteria) {
      if (review.dimension === 'visual') expect(id).toMatch(/^[^.]+\.[^.]+\.(onSubtle|onVivid)$/);
      else expect(Object.hasOwn(checks[review.dimension], id)).toBe(true);
    }
  }
});
