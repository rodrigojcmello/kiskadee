import { resolveColorVariantPalette } from '@kiskadee/core';
import { contrastRatio } from '@kiskadee/tonal-scale';
import { expect, it } from 'vitest';
import { schema } from '../fluent-2-microsoft.schema.ts';

it('fits the extra-small contained mark inside the field dot without resizing ordinary dots', () => {
  const { e4, e5 } = schema.components.badge!.elements;
  const catalog = schema.global!.iconSizes!;
  const icons = e4.iconSize as Record<string, keyof typeof catalog>;
  const widths = e5.scales.boxWidth as Record<string, number>;
  expect(widths).toEqual(e5.scales.boxHeight);
  expect(widths['s:sm:2']).toBe(6);
  expect(catalog[icons['s:sm:2']!]).toBeLessThanOrEqual(widths['s:sm:2']!);
  for (const size of ['s:sm:1', 's:md:1', 's:lg:1']) expect(widths[size]).toBe(10);
});

it('keeps the Light warning field dot legible through Hover and open without changing standard badges', () => {
  const { badge, select } = schema.components;
  const control = select!.variants.standard.modes.outline!.elements.e3!;
  for (const segment of ['default', 'teams'] as const) {
    const dots = badge!.elements.e5.palettes[segment]!.light!.onSubtle;
    expect(dots.standard.boxColor).toEqual(
      badge!.elements.e1.palettes[segment]!.light!.onSubtle.standard.boxColor
    );
    const warning = resolveColorVariantPalette(dots, 'alternative').boxColor!.warning!.high!.rest;
    for (const context of ['onSubtle', 'onVivid'] as const) {
      const field =
        control.palettes![segment]!.light![context]!.standard.boxColor!.neutral!.medium!;
      for (const fill of [field.rest, field.hover, field.pressed]) {
        expect(
          contrastRatio(warning as string, fill as string),
          `${segment} ${context} warning on ${fill}`
        ).toBeGreaterThanOrEqual(3);
      }
    }
  }
});

it('preserves public Badge paint and keeps field and list dots legible on dark surfaces', () => {
  const { badge, dropdown, select } = schema.components;
  const control = select!.variants.standard.modes.outline!.elements.e3!;
  const { e1: panel, e2: row } = dropdown!.elements;
  for (const segment of ['default', 'teams'] as const) {
    for (const theme of ['dark', 'darker'] as const) {
      const dots = badge!.elements.e5.palettes[segment]![theme]!.onSubtle;
      const surfaces = badge!.elements.e1.palettes[segment]![theme]!.onSubtle;
      expect(dots.standard.boxColor).toEqual(surfaces.standard.boxColor);

      const ink = resolveColorVariantPalette(dots, 'alternative').boxColor!;
      const fill = control.palettes![segment]![theme]!.onSubtle.standard.boxColor!.neutral!.medium!;
      const list = panel.palettes![segment]![theme]!.onSubtle.standard.boxColor!.neutral!.medium!;
      const item = row.palettes![segment]![theme]!.onSubtle.standard.boxColor!.neutral!.medium!;
      // Rest is transparent and exposes the panel behind the option.
      expect(item.rest).toMatch(/^#[a-f0-9]{6}00$/i);
      const fields = [fill.rest, fill.hover];
      const options = [list.rest, item.hover, item.pressed, item.selected!.rest];
      for (const [intent, backgrounds] of [
        ['primary', [...fields, ...options]],
        ['attention', fields],
        ['novelty', options]
      ] as const) {
        for (const background of backgrounds) {
          expect(
            contrastRatio(ink[intent]!.high!.rest as string, background as string),
            `${segment} ${theme} ${intent} on ${background}`
          ).toBeGreaterThanOrEqual(3);
        }
      }
    }
  }
});
