import {
  type ClassNameByElementJSON,
  type ColorVariant,
  type ComponentEmphasis,
  componentEmphasisBuckets,
  type SurfaceContext,
  surfaceContextBuckets
} from '@kiskadee/core';
import type { RegionCoordinate } from '../contexts/useRegionSurface.ts';
import { resolveIntentColorRecipe } from './classNames.ts';

export const neutralMediumFallback = {
  fallbackIntent: 'neutral',
  useFirstIntentFallback: true,
  emphasisFallbackOrder: ['m', 'h', 'hh', 'l', 'll']
} as const;

export type FieldIntentValue<T extends string> = T | `${T}-alt`;

/** The control owns the variant for both the field's paint and its nested surfaces. */
export function resolveFieldPaint<T extends string>(
  control: ClassNameByElementJSON | undefined,
  surface: SurfaceContext,
  value: FieldIntentValue<T>,
  emphasis: ComponentEmphasis,
  override?: T
): { intent: T; colorVariant: ColorVariant } {
  const alternative = value.endsWith('-alt');
  const intent = override ?? ((alternative ? value.slice(0, -4) : value) as T);
  const available =
    alternative &&
    control?.c?.[surfaceContextBuckets[surface]]?.a?.[intent]?.[componentEmphasisBuckets[emphasis]];
  return { intent, colorVariant: available ? 'alternative' : 'standard' };
}

/** Follow the same emitted recipe as the painted element, including sparse intent/emphasis fallbacks. */
export function resolveRegionPaint(
  element: ClassNameByElementJSON | undefined,
  coordinate: RegionCoordinate,
  options: NonNullable<Parameters<typeof resolveIntentColorRecipe>[3]>
): RegionCoordinate {
  const recipe = resolveIntentColorRecipe(element, coordinate.intent, coordinate.emphasis, {
    ...options,
    colorVariant: coordinate.colorVariant,
    surfaceContext: coordinate.surfaceContext
  });
  return recipe ? { ...coordinate, intent: recipe.intent, emphasis: recipe.emphasis } : coordinate;
}
