import type { ComponentName } from '@kiskadee/core';
import type { PublishedCoverage } from './coverage';
import { componentRows } from './surface-audit';

export const dimensions = ['technical', 'visual', 'coverage', 'showcase'] as const;
export type Dimension = (typeof dimensions)[number];
export const labels = {
  technical: 'Technical',
  visual: 'Visual',
  coverage: 'Coverage',
  showcase: 'Showcase'
};
export const statuses = {
  unreviewed: 'Unreviewed',
  inReview: 'In review',
  changesRequired: 'Changes required',
  gold: 'Gold',
  notApplicable: 'Not applicable'
};
export type Status = keyof typeof statuses;

export type Review = {
  preset: string;
  segment: string;
  component: ComponentName;
  dimension: Dimension;
  criteria: string[];
  status: Exclude<Status, 'unreviewed'>;
  evidence: string;
  reviewer: string;
  date: string;
  paths?: string[];
};

export const checks = {
  technical: {
    architecture: 'Ownership, public API and composition',
    accessibility: 'Semantics, accessible names and announcements',
    keyboard: 'Keyboard navigation and focus management',
    interaction: 'Interaction states and precedence',
    static: 'Static rendering and hydration',
    motion: 'Motion, transitions and reduced motion',
    lazy: 'Lazy loading and resource boundaries',
    effects: 'Effect count, measurements and cleanup',
    structure: 'Structural CSS and emitted utilities',
    profiles: 'Typography, icon and surface profiles',
    nesting: 'Nested components and surface context',
    artifacts: 'Artifact integrity and bundle cost',
    tests: 'Unit tests and regressions',
    documentation: 'Technical documentation'
  },
  coverage: {
    component: 'Component and published entry points',
    variants: 'Variants and modes',
    sizes: 'Sizes',
    intents: 'Intents',
    emphases: 'Emphases',
    appearances: 'Standard and Alt',
    themes: 'Themes',
    surfaces: 'Surface contexts',
    states: 'Interaction states'
  },
  showcase: {
    scenarios: 'Realistic examples and meaningful content',
    layout: 'Alignment, spacing and typography',
    responsive: 'Responsive layout and overflow',
    controls: 'Local example controls and global sidebar settings',
    duplication: 'No duplicated controls',
    completeness: 'Variants, sizes, states and capabilities',
    stability: 'Stable layout when switching options',
    naming: 'Consistent labels, options and defaults',
    composition: 'Public components and preset styles',
    accessibility: 'Keyboard access and clear instructions'
  }
};

export const contexts = ['onSubtle', 'onVivid'] as const;
export const visualKey = (variant: string, theme: string, surface: string) =>
  [variant, theme, surface].join('.');

export function summarize(values: Status[]) {
  const applicable = values.filter((value) => value !== 'notApplicable');
  const gold = applicable.filter((value) => value === 'gold').length;
  const total = applicable.length;
  let status: Status = 'unreviewed';
  if (!total && values.length) status = 'notApplicable';
  else if (applicable.includes('changesRequired')) status = 'changesRequired';
  else if (total && gold === total) status = 'gold';
  else if (gold || applicable.includes('inReview')) status = 'inReview';
  return { status, gold, total };
}

function evaluate(keys: string[], records: Review[]) {
  const evidence = new Map(records.flatMap((r) => r.criteria.map((key) => [key, r] as const)));
  const statusOf = (key: string): Status => evidence.get(key)?.status ?? 'unreviewed';
  return { ...summarize(keys.map(statusOf)), statusOf, records };
}

// The preset sets the target themes. Missing paint stays visible for a reviewer to assess.
export function buildAudit(
  preset: string,
  segment: string,
  themes: string[],
  published: Partial<Record<ComponentName, PublishedCoverage>> | undefined,
  reviews: Review[]
) {
  const scope = reviews.filter((r) => r.preset === preset && r.segment === segment);
  return componentRows.map((component) => {
    const coverage = published?.[component.id];
    const variants = coverage?.variants.length ? coverage.variants : ['base'];
    const visual = variants.flatMap((variant) =>
      themes.flatMap((theme) => contexts.map((surface) => visualKey(variant, theme, surface)))
    );
    const byDimension = (dimension: Dimension) =>
      evaluate(
        dimension === 'visual' ? visual : Object.keys(checks[dimension]),
        scope.filter((r) => r.component === component.id && r.dimension === dimension)
      );
    const results = {
      technical: byDimension('technical'),
      visual: byDimension('visual'),
      coverage: byDimension('coverage'),
      showcase: byDimension('showcase')
    };
    const overall = summarize(dimensions.map((d) => results[d].status));
    return { ...component, coverage, variants, results, overall };
  });
}

export type AuditRow = ReturnType<typeof buildAudit>[number];
