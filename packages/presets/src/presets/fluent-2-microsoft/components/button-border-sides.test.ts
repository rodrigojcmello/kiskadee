import { resolveColorVariantPalette } from '@kiskadee/core';
import { describe, expect, it } from 'vitest';
import { schema } from '../fluent-2-microsoft.schema.ts';

describe('Fluent Low directional border', () => {
  it('keeps the Light neutral divider solid when the subtle Low edge is translucent', () => {
    const { e1, e6 } = schema.components.button!.elements;
    for (const segment of ['default', 'teams'] as const)
      for (const context of ['onSubtle', 'onVivid'] as const) {
        const root = e1!.palettes![segment]!.light![context]!.standard;
        const divider = e6!.palettes[segment]!.light![context]!.standard;
        for (const intent of ['primary', 'neutral', 'destructive', 'positive'] as const) {
          const bottom = root.borderBottomColor![intent]!.low!;
          const independent = intent === 'neutral' && context === 'onSubtle';
          if (independent) {
            expect(bottom.rest).toBe('#25252539');
            expect(bottom.hover).toBe('#a3a3a3');
          }
          const rest = independent ? '#cbcbcb' : bottom.rest;
          for (const level of ['high', 'medium', 'low', 'lowest'] as const)
            expect(divider.boxColor[intent]![level]).toEqual({ rest });
        }
      }
  });

  it('publishes a stronger bottom only for Low and removes its accent when disabled', () => {
    for (const segment of ['default', 'teams'] as const)
      for (const theme of ['light', 'dark', 'darker'] as const)
        for (const context of ['onSubtle', 'onVivid'] as const) {
          const palette =
            schema.components.button!.elements.e1!.palettes![segment]![theme]![context]!.standard;
          for (const intent of ['primary', 'neutral', 'destructive', 'positive'] as const) {
            const base = palette.borderColor![intent]!.low!;
            const bottom = palette.borderBottomColor![intent]!.low!;
            if (intent === 'neutral' && theme === 'dark' && context === 'onVivid') {
              // The vivid neutral contour matches at Rest and strengthens on Hover.
              expect(bottom.rest).toBe(base.rest);
              expect(bottom.hover).not.toBe(bottom.rest);
            } else {
              expect(bottom.rest).not.toBe(base.rest);
            }
            expect(bottom.disabled).toBe(base.disabled);
            expect(bottom.pending).not.toBe(bottom.rest);
            for (const emphasis of ['lowest', 'medium', 'high'] as const)
              expect(palette.borderBottomColor![intent]![emphasis]).toBeUndefined();
          }
        }
  });
});

it('keeps the Light onVivid Low contour at Rest and clears all active edges', () => {
  for (const segment of ['default', 'teams'] as const)
    for (const variant of ['standard', 'alternative'] as const) {
      const root = schema.components.button!.elements.e1!;
      const palette = resolveColorVariantPalette(root.palettes![segment]!.light!.onVivid!, variant);
      expect(root.scales!.borderWidth).toMatchObject({ 's:md:1': 1 });
      for (const intent of ['primary', 'neutral', 'destructive', 'positive'] as const) {
        const side = palette.borderColor![intent]!.low!;
        const bottom = palette.borderBottomColor![intent]!.low!;
        expect(side.rest).toBe('#ffffff4d');
        expect(bottom.rest).toBe('#ffffff73');
        expect(bottom.hover).toBe('#ffffff80');
        expect(bottom.disabled).toBe(side.disabled);
        for (const contour of [side, bottom]) {
          expect(contour.pressed).toBe('#ffffff00');
          expect(contour.selected).toEqual({ rest: '#ffffff00', hover: '#ffffff00' });
        }
      }
    }
});
