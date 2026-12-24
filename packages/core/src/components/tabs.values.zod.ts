import { z } from 'zod';
import { breakpointValues, elementSizeValues } from '../breakpoints.ts';
import {
  type ComponentEmphasis,
  componentEmphasisBuckets,
  interactionStateKeys,
  nonSelectedInteractionStateKeys,
  surfaceContexts
} from '../types/colors/colors.types.ts';
import type { ElementEffects } from '../types/effects/index.ts';
import type { ScaleBySize } from '../types/scales/scales.types.ts';
import { createScaleSchemas } from './tabs.zod.shared.ts';

const pixels = z.number();
const responsiveScale = z.union([
  pixels,
  z.partialRecord(
    z.enum(elementSizeValues),
    z.union([pixels, z.partialRecord(z.enum(breakpointValues), pixels)])
  )
]) satisfies z.ZodType<ScaleBySize | number>;

// Other families sharing the scale helpers retain their own validation contract.
export const {
  createScalesSchema,
  createScalesSchemaWithBorderRadius,
  createScalesSchemaWithRoundedOnlyBorderRadius
} = createScaleSchemas(responsiveScale);

const state = z.enum(interactionStateKeys);
const shadowValues = z.partialRecord(state, pixels);
const shadow = z.strictObject({
  x: shadowValues.optional(),
  y: shadowValues.optional(),
  blur: shadowValues.optional(),
  spread: shadowValues.optional(),
  color: z.partialRecord(state, z.string()).optional()
});
const radiusValue = z.union([
  pixels,
  z.partialRecord(z.enum([...elementSizeValues, 's:all'] as const), pixels)
]);
const radiusStates = z.strictObject(
  Object.fromEntries(nonSelectedInteractionStateKeys.map((key) => [key, radiusValue.optional()]))
);
const borderRadius = z.partialRecord(
  z.enum(['square', 'rounded', 'pill']),
  radiusStates.extend({ selected: radiusStates.optional() })
);
const duration = z.enum([
  'interaction.instant',
  'interaction.fast',
  'interaction.slow',
  'interaction.hold.short',
  'interaction.fade.short',
  'interaction.fade.long'
]);
const curve = z.enum(['motion.standard.out', 'motion.emphasized.out']);
const tone = z.enum(['subtle', 'vivid']);
const timing = { durationToken: duration.optional(), curveToken: curve.optional() };
const profile = z.strictObject({
  ...timing,
  animateSize: z.boolean().optional(),
  size: z.union([pixels, z.literal('auto')]).optional(),
  fade: z.strictObject({ ...timing, delayToken: duration.optional() }).optional()
});
const activationFeedback = z.union([
  z.boolean(),
  z.strictObject({
    profile: z.enum(['ripple', 'ripple-overflow', 'halo']).optional(),
    origin: z.enum(['center', 'pointer']).optional(),
    visual: z
      .strictObject({
        layer: z.enum(['overlay', 'underlay']).optional(),
        paint: z.enum(['field', 'outline']).optional(),
        tone: z
          .strictObject({
            default: tone.optional(),
            byEmphasis: z
              .partialRecord(
                z.enum(Object.keys(componentEmphasisBuckets) as ComponentEmphasis[]),
                tone
              )
              .optional(),
            bySurfaceContext: z.partialRecord(z.enum(surfaceContexts), tone).optional()
          })
          .optional()
      })
      .optional(),
    profiles: z
      .partialRecord(z.enum(['ripple', 'rippleOverflow', 'halo', 'pressed']), profile)
      .optional()
  })
]);

export const elementEffectsSchema: z.ZodType<ElementEffects, ElementEffects> = z.strictObject({
  shadow: shadow.optional(),
  borderRadius: borderRadius.optional(),
  activationFeedback: activationFeedback.optional(),
  thumbShrink: z
    .strictObject({
      rest: z
        .strictObject({
          boxWidth: responsiveScale.optional(),
          boxHeight: responsiveScale.optional()
        })
        .optional()
    })
    .optional()
});
