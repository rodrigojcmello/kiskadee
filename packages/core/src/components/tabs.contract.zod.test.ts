import { describe, expect, expectTypeOf, it } from 'vitest';
import type { Schema } from '../schema.ts';
import { validateTabsComponentContract } from './tabs.contract.zod.ts';
import type {
  TabsLineVariantConfig,
  TabsSegmentedVariantConfig,
  TabsTriggerElementStyle,
  TabsVariantOptions
} from './tabs.ts';

describe('validateTabsComponentContract', () => {
  it('rejects top-level elements because Tabs is variant-driven', () => {
    const issues = validateTabsComponentContract({
      elements: {
        e1: {}
      },
      variants: {
        line: {
          elements: {
            e1: {
              name: 'bar'
            }
          }
        }
      }
    });

    const issue = issues.find(
      (value) => value.includes('components.tabs') && value.includes('elements')
    );
    expect(issue).toBeDefined();
    expect(issue).toContain('elements');
  });
});

describe('Tabs variant options', () => {
  const line = { elements: {} };
  it('requires at least one variant and an available declared preference', () => {
    for (const variants of [{}, { line: undefined }]) {
      expect(validateTabsComponentContract({ variants })).toContainEqual(
        expect.stringContaining('components.tabs.variants')
      );
    }
    expect(
      validateTabsComponentContract({
        options: { variant: 'line' },
        variants: { box: { elements: {} } }
      })
    ).toContainEqual(expect.stringContaining('components.tabs.options.variant'));
    expect(validateTabsComponentContract({ variants: { line } })).toEqual([]);
  });

  it('accepts separate global and local defaults including explicit false', () => {
    const config = {
      options: {
        variant: 'box',
        separator: true,
        tabWidth: 'adaptive',
        density: { regular: 's:md:1' }
      },
      variants: {
        line: {
          elements: {},
          options: {
            indicatorShape: 'roundedClip',
            indicatorPosition: 'top',
            indicatorWidth: 'fixed'
          }
        },
        dot: { elements: {}, options: { indicatorShape: 'dot', indicatorPosition: 'bottom' } },
        box: { elements: {}, options: { indicatorShape: 'pill', separator: false } },
        segmented: { elements: {}, options: { indicatorShape: 'segmented', separator: false } },
        bridge: { elements: {}, options: { indicatorShape: 'bridge', lowerCurve: 'flush-all' } }
      }
    } as const satisfies NonNullable<Schema['components']['tabs']>;
    expect(validateTabsComponentContract(config)).toEqual([]);
  });

  it.each([
    ['line', { indicatorShape: 'bridge' }],
    ['line', { separator: false }],
    ['box', { indicatorShape: 'segmented' }],
    ['box', { indicatorWidth: 'fixed' }],
    ['dot', { separator: true }],
    ['segmented', { indicatorPosition: 'top' }],
    ['bridge', { separator: true }],
    ['line', { lowerCurve: 'curved' }]
  ] as const)('rejects incompatible %s options at component and variant level: %j', (variant, options) => {
    const variants = { [variant]: line };
    expect(
      validateTabsComponentContract({ options: { variant, ...options }, variants })
    ).toContainEqual(expect.stringContaining('components.tabs.options'));
    expect(
      validateTabsComponentContract({ variants: { [variant]: { ...line, options } } })
    ).toContainEqual(expect.stringContaining(`components.tabs.variants.${variant}.options`));
  });

  it('keeps density and the variant recommendation at component scope', () => {
    for (const options of [{ density: { regular: 's:md:1' } }, { variant: 'line' }]) {
      expect(
        validateTabsComponentContract({ variants: { line: { ...line, options } } })
      ).toContainEqual(expect.stringContaining('components.tabs.variants.line.options'));
    }
  });

  it('narrows the options type by variant', () => {
    expectTypeOf<TabsVariantOptions<'line'>>().not.toHaveProperty('separator');
    expectTypeOf<TabsVariantOptions<'line'>>().not.toHaveProperty('density');
    expectTypeOf<TabsVariantOptions<'box'>>().not.toHaveProperty('indicatorWidth');
    expectTypeOf<NonNullable<TabsSegmentedVariantConfig['options']>['separator']>().toEqualTypeOf<
      boolean | undefined
    >();
    expectTypeOf<NonNullable<TabsLineVariantConfig['options']>['indicatorShape']>().toEqualTypeOf<
      'square' | 'rounded' | 'roundedClip' | undefined
    >();
  });
});

describe('Tabs element values', () => {
  function validate(values: object) {
    return validateTabsComponentContract({
      variants: { line: { elements: { e2: { name: 'tab', ...values } } } }
    });
  }
  it('supports sparse size and breakpoint maps and the established element effects', () => {
    const values = {
      scales: {
        boxWidth: { 's:sm:1': 60, 's:md:1': { 'bp:all': 96, 'bp:lg:1': 128 } },
        borderRadius: { rounded: 10 }
      },
      effects: {
        shadow: { x: { rest: 0 }, y: { rest: -2 }, color: { rest: '#00000020' } },
        borderRadius: { rounded: { rest: { 's:all': 8 }, selected: { hover: 12 } } },
        thumbShrink: { rest: { boxHeight: { 's:lg:2': 10 } } },
        activationFeedback: {
          profile: 'ripple',
          profiles: { ripple: { size: 'auto', fade: { durationToken: 'interaction.fade.short' } } }
        }
      }
    } as const satisfies Omit<TabsTriggerElementStyle, 'name'>;
    expect(validate(values)).toEqual([]);
  });
  it.each([
    { scales: { boxWidth: { typo: 999 } } },
    { scales: { boxWidth: { 's:md:1': { 'bp:typo': 2 } } } },
    { scales: { boxWidth: { 's:md:1': Infinity } } },
    { scales: { borderRadius: { rounded: { normal: 1 } } } },
    { effects: 'bad' },
    { effects: { unknown: {} } },
    { effects: { shadow: { x: { typo: 4 } } } },
    { effects: { shadow: { color: { rest: 123 } } } },
    { effects: { borderRadius: { pill: { selected: { selected: { rest: 1 } } } } } },
    { effects: { thumbShrink: { rest: { boxHeight: { size: 1 } } } } },
    {
      effects: {
        activationFeedback: { profiles: { ripple: { fade: { durationToken: 'invalid' } } } }
      }
    }
  ])('rejects invalid nested values %j', (values) => {
    expect(validate(values)).toContainEqual(
      expect.stringContaining('components.tabs.variants.line.elements.e2.')
    );
  });
});
