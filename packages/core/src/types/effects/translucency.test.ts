import { describe, expect, it } from 'vitest';
import { validateCardComponentContract } from '../../components/card.ts';
import { validateContainerComponentContract } from '../../components/container.ts';
import { validateSchemaComponentContracts } from '../../utils/validateComponentContracts.ts';

describe('translucency authoring', () => {
  it.each([
    { low: -0.1, medium: 0.2, high: 0.3 },
    { low: 0, medium: 0.2, high: 1.1 },
    { low: 0, medium: NaN, high: 1 },
    { low: 0.1, medium: 0.1, high: 0.2 },
    { low: 0.3, medium: 0.2, high: 0.4 },
    { low: 0.1, high: 0.4 },
    { low: 0.1, medium: 0.2, high: 0.3, custom: 0.5 }
  ])('rejects invalid scales %j', (levels) => {
    const global = { effects: { translucency: { light: { onSubtle: levels } } } };
    expect(() => validateSchemaComponentContracts({ global, components: {} })).toThrow(
      'global.effects.translucency.light.onSubtle'
    );
  });
  it('requires a catalog when an element opts in', () => {
    expect(() =>
      validateSchemaComponentContracts({
        components: { card: { effects: { translucency: { e1: true } } } }
      })
    ).toThrow('requires global.effects.translucency');
  });
  it.each([
    { e1: false },
    { e2: true },
    {}
  ])('only accepts an explicit root target %j', (translucency) => {
    for (const validate of [validateCardComponentContract, validateContainerComponentContract]) {
      const issues = validate({ effects: { translucency }, elements: { e1: {} } });
      expect(issues.some((issue) => issue.includes('effects.translucency'))).toBe(true);
    }
  });
});

describe('backdrop blur authoring', () => {
  it.each([
    { low: 0, medium: 12, high: 24 },
    { low: 4, medium: 4, high: 24 },
    { low: 4, medium: 12, high: Infinity },
    { low: 4, high: 24 },
    { low: 4, medium: 12, high: 24, extra: 30 }
  ])('rejects invalid radii %j', (levels) => {
    expect(() =>
      validateSchemaComponentContracts({
        global: { effects: { backdropBlur: { levels } } },
        components: {}
      })
    ).toThrow('global.effects.backdropBlur.levels');
  });
  it('requires a catalog and validates the optional translucency preference', () => {
    expect(() =>
      validateSchemaComponentContracts({
        components: { container: { effects: { backdropBlur: { e1: true } } } }
      })
    ).toThrow('requires global.effects.backdropBlur');
    expect(() =>
      validateSchemaComponentContracts({
        global: {
          effects: {
            backdropBlur: { levels: { low: 1, medium: 2, high: 3 }, defaultTranslucency: 'auto' }
          }
        },
        components: {}
      })
    ).toThrow('defaultTranslucency');
  });
});
