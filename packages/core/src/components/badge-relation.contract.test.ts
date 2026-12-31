import { expect, expectTypeOf, it } from 'vitest';
import type {
  BadgeRelationElementStyle,
  ButtonBadgeRelationElementStyle,
  DropdownElements,
  SelectElements,
  TextFieldElements
} from '../index.ts';
import { badgeDotRelationSchema } from './badge-relation.zod.ts';
import { validateButtonComponentContract } from './button.ts';

const name = 'badge-dot-relation';
const paddingLeft = { 's:md:1': 0 };
const paddingRight = { 's:md:1': 3 };

it('shares the shape while preserving the positive gap contract for inline Button badges', () => {
  expectTypeOf<ButtonBadgeRelationElementStyle>().toEqualTypeOf<BadgeRelationElementStyle>();
  expectTypeOf<TextFieldElements['e11']>().toEqualTypeOf<BadgeRelationElementStyle | undefined>();
  expectTypeOf<SelectElements['e14']>().toEqualTypeOf<BadgeRelationElementStyle | undefined>();
  expectTypeOf<DropdownElements['e12']>().toEqualTypeOf<BadgeRelationElementStyle | undefined>();
  const relation = { name, scales: { paddingLeft, paddingRight } };
  expect(badgeDotRelationSchema.parse(relation)).toEqual(relation);
  expect(
    validateButtonComponentContract({
      elements: { e1: { name: 'button' }, e7: relation }
    })
  ).toEqual([expect.stringContaining('.e7.scales.paddingLeft.s:md:1')]);
});

it.each([
  { name, scales: { paddingLeft } },
  { name, scales: { paddingRight } },
  { name, scales: { paddingLeft, paddingRight, boxWidth: 12 } },
  { name, scales: { paddingLeft, paddingRight }, palettes: {} },
  { name, scales: { paddingLeft, paddingRight }, iconSize: { 's:all': 's:sm:1' } }
])('rejects incomplete geometry or Badge-owned styling (%#)', (relation) => {
  expect(badgeDotRelationSchema.safeParse(relation).success).toBe(false);
});

it.each([
  3,
  {},
  { 's:md:1': -1 },
  { 's:md:1': Number.POSITIVE_INFINITY },
  { 's:md:1': {} },
  { 's:md:1': { 'bp:all': Number.NaN } },
  { 's:md:1': { 'bp:all': 1, 'bp:lg:1': -1 } },
  { 's:md:1': { 'bp:invalid': 3 } },
  { 's:invalid': 3 }
])('rejects invalid size and breakpoint maps (%#)', (invalid) => {
  expect(
    badgeDotRelationSchema.safeParse({
      name,
      scales: { paddingLeft: invalid, paddingRight }
    }).success
  ).toBe(false);
});
