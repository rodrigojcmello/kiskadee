import { expect, it } from 'vitest';
import { schema } from '../fluent-2-microsoft.schema.ts';

const widths = schema.components.badge!.elements.e5.scales.boxWidth as Record<string, number>;
const diameter = widths['s:sm:2']!;

it('keeps the field marker slot at 12 px without expanding the host size catalog', () => {
  const { textField, select } = schema.components;
  const standard = Object.values(textField!.variants.standard!.modes);
  const floating = Object.values(textField!.variants.floating!.modes);
  const selects = Object.values(select!.variants.standard.modes);
  const fields = [
    ...[...standard, ...floating].map(({ elements }) => [elements.e3, elements.e11] as const),
    ...selects.map(({ elements }) => [elements.e3, elements.e14] as const)
  ];
  for (const [shell, relation] of fields) {
    const { paddingLeft, paddingRight } = relation!.scales;
    const heights = shell!.scales!.boxHeight!;
    expect(Object.keys(paddingLeft)).toEqual(Object.keys(heights));
    expect(paddingRight).toEqual(paddingLeft);
    for (const inset of Object.values(paddingLeft)) {
      expect(diameter + 2 * Number(inset)).toBe(12);
    }
  }
});

it('aligns the last option dot with the Outline Select chevron without changing the start gap', () => {
  const { e1, e2, e8, e12 } = schema.components.dropdown!.elements;
  const { e4, e6 } = schema.components.select!.variants.standard.modes.outline!.elements;
  const { paddingLeft, paddingRight } = e12!.scales;
  const triggerInset = e4!.scales!.paddingRight as Record<string, number>;
  const chevronWidth = e6!.scales!.boxWidth as Record<string, number>;
  // The list and the trigger share an end edge inside the Outline shell.
  const listInset = [e1, e2, e8].reduce((sum, slot) => sum + Number(slot.scales!.paddingRight), 0);
  expect(paddingLeft).toEqual({ 's:md:1': 1, 's:lg:1': 3 });
  expect(Object.keys(paddingRight)).toEqual(Object.keys(paddingLeft));
  for (const size of ['s:md:1', 's:lg:1'] as const) {
    const dotCenter = listInset + Number(paddingRight[size]) + diameter / 2;
    expect(dotCenter).toBe(triggerInset[size]! + chevronWidth[size]! / 2);
  }
});
