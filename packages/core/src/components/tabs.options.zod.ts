import { z } from 'zod';
import { densityScaleMapSchema } from '../density.contract.zod.ts';
import { tabsIndicatorShapesByVariant } from './tabs.ts';

export const tabsVariantSchema = z.enum(['line', 'box', 'segmented', 'dot', 'bridge']);
export const tabsIndicatorPositionSchema = z.enum(['top', 'bottom']);
export const tabsIndicatorShapeSchema = z.enum([
  'square',
  'rounded',
  'roundedClip',
  'dot',
  'pill',
  'segmented',
  'bridge'
]);
export const tabsIndicatorWidthSchema = z.enum(['tab', 'fixed', 'content']);
export const tabsTabWidthSchema = z.enum(['content', 'fixed', 'adaptive', 'distributed']);
export const tabsBridgeLowerCurveSchema = z.enum([
  'curved',
  'flush-start',
  'flush-end',
  'flush-both',
  'flush-all'
]);

export type TabsVariantSchemaValue = z.infer<typeof tabsVariantSchema>;

const common = { tabWidth: tabsTabWidthSchema.optional() };
const edge = { ...common, indicatorPosition: tabsIndicatorPositionSchema.optional() };
const grouped = { ...common, separator: z.boolean().optional() };

// One capability table for both authored branches and an explicit root preference.
const byVariant = {
  line: z.strictObject({
    ...edge,
    indicatorShape: z.enum(tabsIndicatorShapesByVariant.line).optional(),
    indicatorWidth: tabsIndicatorWidthSchema.optional()
  }),
  dot: z.strictObject({
    ...edge,
    indicatorShape: z.enum(tabsIndicatorShapesByVariant.dot).optional()
  }),
  box: z.strictObject({
    ...grouped,
    indicatorShape: z.enum(tabsIndicatorShapesByVariant.box).optional()
  }),
  segmented: z.strictObject({
    ...grouped,
    indicatorShape: z.enum(tabsIndicatorShapesByVariant.segmented).optional()
  }),
  bridge: z.strictObject({
    ...common,
    indicatorShape: z.enum(tabsIndicatorShapesByVariant.bridge).optional(),
    lowerCurve: tabsBridgeLowerCurveSchema.optional()
  })
} satisfies Record<TabsVariantSchemaValue, z.ZodType>;

export type TabsVariantOptionsFromSchema<V extends TabsVariantSchemaValue> = z.input<
  (typeof byVariant)[V]
>;

export function createTabsVariantOptionsSchema<V extends TabsVariantSchemaValue>(variant: V) {
  return byVariant[variant];
}

export function createTabsOptionsSchema() {
  return z
    .strictObject({
      ...edge,
      density: densityScaleMapSchema.optional(),
      variant: tabsVariantSchema.optional(),
      indicatorShape: tabsIndicatorShapeSchema.optional(),
      indicatorWidth: tabsIndicatorWidthSchema.optional(),
      separator: z.boolean().optional(),
      lowerCurve: tabsBridgeLowerCurveSchema.optional()
    })
    .superRefine(({ variant, density: _density, ...options }, ctx) => {
      if (!variant) {
        if (options.lowerCurve !== undefined)
          ctx.addIssue({
            code: 'custom',
            path: ['lowerCurve'],
            message: '"lowerCurve" is only supported by "bridge"'
          });
        return;
      }
      const result = byVariant[variant].safeParse(options);
      if (!result.success)
        for (const issue of result.error.issues) {
          ctx.addIssue({
            code: 'custom',
            path: issue.path,
            message: `${variant}: ${issue.message}`
          });
        }
    });
}

export const tabsOptionsSchema = createTabsOptionsSchema();

export type TabsOptionsFromSchema = z.input<typeof tabsOptionsSchema>;
