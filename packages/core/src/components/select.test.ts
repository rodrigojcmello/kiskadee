import { expect, expectTypeOf, it } from 'vitest';
import type { ScaleBySize } from '../types/scales/scales.types.ts';
import { type SelectElements, validateSelectComponentContract } from './select.zod.ts';

it('accepts independent modes and rejects TextField-only topology', () => {
  const valid = {
    options: { mode: 'outline' },
    variants: {
      standard: {
        modes: {
          outline: {
            elements: {
              e4: { name: 'trigger' },
              e8: { name: 'step' },
              e11: { name: 'placeholder' }
            }
          }
        }
      }
    }
  };
  expect(validateSelectComponentContract(valid)).toEqual([]);
  expect(
    validateSelectComponentContract({ ...valid, options: { mode: 'inside' } }).length
  ).toBeGreaterThan(0);
  expect(
    validateSelectComponentContract({ ...valid, variants: { floating: { modes: {} } } }).length
  ).toBeGreaterThan(0);
});

it('requires both compact step scales and keeps all step styling on e8', () => {
  expectTypeOf<SelectElements['e9']>().toEqualTypeOf<
    | {
        name: string;
        scales: { boxWidth: number | ScaleBySize; marginRight: number | ScaleBySize };
      }
    | undefined
  >();
  const e8 = {
    name: 'step',
    scales: { boxWidth: 32, marginRight: 3, paddingLeft: 8, borderRadius: { rounded: 4 } },
    typography: { 's:all': 'body' }
  };
  const validate = (e9?: unknown) =>
    validateSelectComponentContract({
      variants: { standard: { modes: { outline: { elements: { e8, e9 } } } } }
    });
  const scales = { boxWidth: 24, marginRight: 0 };
  const compact = { name: 'compactStep', scales };
  expect(validate()).toEqual([]);
  expect(validate(compact)).toEqual([]);
  expect(
    validate({
      name: 'compactStep',
      scales: { boxWidth: { 's:md:1': 24 }, marginRight: { 's:md:1': 16 } }
    })
  ).toEqual([]);
  for (const invalid of [
    { name: 'compactStep' },
    { scales },
    { ...compact, scales: { boxWidth: 24 } },
    { ...compact, scales: { marginRight: 16 } },
    { ...compact, scales: { boxWidth: '24px', marginRight: 16 } },
    { ...compact, scales: { ...scales, marginLeft: 3 } },
    { ...compact, scales: { ...scales, paddingLeft: 4 } },
    { ...compact, scales: { ...scales, borderRadius: { rounded: 4 } } },
    { ...compact, palettes: {} },
    { ...compact, typography: e8.typography },
    { name: 'next', scales: { boxWidth: 32, marginLeft: 3 }, typography: e8.typography }
  ]) {
    expect(validate(invalid), JSON.stringify(invalid)).toEqual(
      expect.arrayContaining([expect.stringContaining('elements.e9')])
    );
  }
});

it('keeps marker spacing on e14 independent of the e12 divider', () => {
  const e12 = { name: 'divider', separator: { 's:all': 'field' }, scales: { boxHeight: 14 } };
  const e14 = {
    name: 'select-badge-dot-relation',
    scales: { paddingLeft: { 's:md:1': 3 }, paddingRight: { 's:md:1': 0 } }
  };
  const validate = (elements: object) =>
    validateSelectComponentContract({
      variants: { standard: { modes: { outline: { elements } } } }
    });
  expect(validate({ e12, e14 })).toEqual([]);
  expect(validate({ e14 })).toEqual([]);
  expect(validate({ e12: e14, e14: e12 })).toEqual(
    expect.arrayContaining([
      expect.stringContaining('elements.e12'),
      expect.stringContaining('elements.e14')
    ])
  );
});

it('accepts mode-specific focus presentation and shared decorative dividers', () => {
  const schema = {
    options: { focusIndicator: 'outer', focusRingColorSource: 'global', showDividers: true },
    variants: {
      standard: {
        modes: {
          outline: {
            options: { focusIndicator: 'inner', focusRingColorSource: 'component' },
            elements: {
              e12: {
                name: 'divider',
                separator: { 's:all': 'subtle' },
                scales: { boxHeight: 20 }
              }
            }
          },
          underline: { options: { focusIndicator: 'underline' }, elements: {} },
          borderless: { options: { showDividers: false }, elements: {} }
        }
      }
    }
  };
  expect(validateSelectComponentContract(schema)).toEqual([]);
  for (const invalid of [
    { focusIndicator: 'outline' },
    { focusRingColorSource: 'blue' },
    { showDividers: 'always' }
  ]) {
    expect(validateSelectComponentContract({ ...schema, options: invalid }).length).toBeGreaterThan(
      0
    );
    expect(
      validateSelectComponentContract({
        ...schema,
        variants: { standard: { modes: { outline: { options: invalid, elements: {} } } } }
      }).length
    ).toBeGreaterThan(0);
  }
});

it('keeps divider paint and thickness in the separator profile', () => {
  const validateDivider = (e12: unknown) =>
    validateSelectComponentContract({
      variants: { standard: { modes: { outline: { elements: { e12 } } } } }
    });
  expect(validateDivider({ name: 'divider', separator: { 's:all': 'subtle' } })).toEqual([]);
  for (const e12 of [
    { name: 'divider' },
    { name: 'divider', separator: {} },
    { name: 'divider', separator: { profile: 'subtle' } },
    { name: 'divider', separator: { 's:all': 'subtle' }, scales: { boxWidth: 2 } },
    { name: 'divider', separator: { 's:all': 'subtle' }, palettes: {} },
    { name: 'divider', separator: { 's:all': 'subtle' }, decorations: {} }
  ]) {
    expect(validateDivider(e12).length).toBeGreaterThan(0);
  }
});

it('rejects styling outside each slot ownership instead of accepting a generic element bag', () => {
  const rejected: Record<string, object[]> = {
    e1: [{ scales: { paddingTop: 2 } }, { typography: { 's:all': 'body' } }],
    e2: [{ scales: { paddingLeft: 2 } }, { decorations: { borderStyle: 'solid' } }],
    e3: [{ scales: { boxWidth: 20 } }, { typography: { 's:all': 'body' } }],
    e4: [{ scales: { boxHeight: 32 } }, { scales: { marginTop: 2 } }],
    e5: [{ scales: { paddingTop: 2 } }],
    e6: [{ scales: { borderWidth: 1 } }],
    e7: [{ scales: { paddingBottom: 2 } }, { scales: { boxWidth: 20 } }],
    e8: [{ scales: { boxHeight: 32 } }, { scales: { marginLeft: 2 } }],
    e9: [{ scales: { boxWidth: 24, marginRight: 16, boxHeight: 32 } }],
    e10: [{ scales: { marginBottom: 2 } }],
    e11: [{ scales: { borderRadius: { rounded: 4 } } }],
    e12: [{ scales: { marginTop: 2 } }, { scales: { marginBottom: 2 } }]
  };
  for (const [key, extras] of Object.entries(rejected)) {
    for (const extra of [...extras, { effects: {} }]) {
      const element = {
        name: key,
        ...(key === 'e12' ? { separator: { 's:all': 'subtle' } } : {}),
        ...(key === 'e9' ? { scales: { boxWidth: 24, marginRight: 16 } } : {}),
        ...extra
      };
      expect(
        validateSelectComponentContract({
          variants: { standard: { modes: { outline: { elements: { [key]: element } } } } }
        }),
        `${key}: ${JSON.stringify(extra)}`
      ).not.toEqual([]);
    }
  }
});

it('rejects colors on slots that do not own that paint', () => {
  for (const [key, property] of [
    ['e2', 'boxColor'],
    ['e3', 'textColor'],
    ['e5', 'borderColor'],
    ['e7', 'textColor'],
    ['e8', 'borderBottomColor']
  ]) {
    expect(
      validateSelectComponentContract({
        variants: {
          standard: {
            modes: {
              outline: {
                elements: {
                  [key!]: {
                    name: key,
                    palettes: {
                      default: {
                        light: {
                          onSubtle: {
                            standard: {
                              [property!]: { neutral: { medium: { rest: '#000000' } } }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      })
    ).not.toEqual([]);
  }
});

it('requires the complete positioner geometry and rejects unrelated paint', () => {
  const validate = (e13: unknown) =>
    validateSelectComponentContract({
      variants: { standard: { modes: { outline: { elements: { e13 } } } } }
    });
  const scales = { marginTop: 8, paddingTop: 8, paddingRight: 8, paddingBottom: 8, paddingLeft: 8 };
  expect(validate({ name: 'positioner', scales })).toEqual([]);
  expect(validate({ name: 'positioner', scales: { marginTop: 8 } })).not.toEqual([]);
  expect(validate({ name: 'positioner', scales, palettes: {} })).not.toEqual([]);
});
