import { z } from 'zod';
import type {
  ColorProperty,
  ColorSchema,
  SegmentName,
  SurfaceContextPalette,
  ThemeMode
} from '../types/colors/colors.types.ts';
import type { ElementEffects } from '../types/effects/index.ts';
import type { ScaleBySize, StandardScaleProperty } from '../types/scales/scales.types.ts';
import { getElementPaletteValidationIssues } from './palettes.ts';

export type ElementPalettesByColor<
  TSegmentName extends SegmentName,
  TColorProperty extends ColorProperty
> = Partial<
  Record<
    TSegmentName | 'default' | 'dynamic',
    Partial<Record<ThemeMode, SurfaceContextPalette<Partial<Pick<ColorSchema, TColorProperty>>>>>
  >
>;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export const scaleValueSchema = z.custom<ScaleBySize | number>(
  (value) => typeof value === 'number' || isRecord(value),
  { message: 'expected number or object' }
);

export const elementEffectsSchema = z.custom<ElementEffects>();

export function createScaleSchemas(numeric: z.ZodType<ScaleBySize | number, ScaleBySize | number>) {
  const borderRadiusScaleSchema = z
    .object({
      rounded: numeric.optional(),
      pill: numeric.optional(),
      square: numeric.optional()
    })
    .strict();

  const roundedOnlyBorderRadiusScaleSchema = z
    .object({
      rounded: numeric.optional()
    })
    .strict();

  function createScalesSchema<const TKeys extends readonly StandardScaleProperty[]>(keys: TKeys) {
    const shape = Object.fromEntries(keys.map((key) => [key, numeric.optional()])) as Record<
      TKeys[number],
      z.ZodOptional<typeof numeric>
    >;

    return z.object(shape).strict();
  }

  function createScalesSchemaWithBorderRadius<const TKeys extends readonly StandardScaleProperty[]>(
    keys: TKeys
  ) {
    return createScalesSchema(keys)
      .extend({
        borderRadius: borderRadiusScaleSchema.optional()
      })
      .strict();
  }

  function createScalesSchemaWithRoundedOnlyBorderRadius<
    const TKeys extends readonly StandardScaleProperty[]
  >(keys: TKeys) {
    return createScalesSchema(keys)
      .extend({
        borderRadius: roundedOnlyBorderRadiusScaleSchema.optional()
      })
      .strict();
  }

  return {
    borderRadiusScaleSchema,
    roundedOnlyBorderRadiusScaleSchema,
    createScalesSchema,
    createScalesSchemaWithBorderRadius,
    createScalesSchemaWithRoundedOnlyBorderRadius
  };
}

export const {
  borderRadiusScaleSchema,
  roundedOnlyBorderRadiusScaleSchema,
  createScalesSchema,
  createScalesSchemaWithBorderRadius,
  createScalesSchemaWithRoundedOnlyBorderRadius
} = createScaleSchemas(scaleValueSchema);

export function createPalettesSchema<
  TSegmentName extends SegmentName,
  TColorProperty extends ColorProperty
>(allowedColorKeys: readonly TColorProperty[]) {
  return z
    .custom<ElementPalettesByColor<TSegmentName, TColorProperty>>()
    .superRefine((value, ctx) => {
      for (const issue of getElementPaletteValidationIssues(value, allowedColorKeys)) {
        ctx.addIssue({
          code: 'custom',
          path: issue.path,
          message: issue.message
        });
      }
    });
}

export function formatZodIssue(path: string, issue: z.core.$ZodIssue): string {
  const issuePath = issue.path.length > 0 ? `${path}.${issue.path.map(String).join('.')}` : path;
  return `${issuePath}: ${issue.message}`;
}
