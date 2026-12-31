import { z } from 'zod';
import { breakpointValues, elementSizeValues } from '../breakpoints.ts';
import type { ScaleBySize } from '../types/scales/scales.types.ts';

/** Horizontal spacing owned by the host of a passive Badge. */
export type BadgeRelationElementStyle = {
  name: string;
  scales: {
    paddingLeft: ScaleBySize;
    paddingRight: ScaleBySize;
  };
};

const inset = z.number().nonnegative();
const byBreakpoint = z
  .partialRecord(z.enum(breakpointValues), inset)
  .refine((map) => Object.keys(map).length > 0, 'expected a non-empty breakpoint map');
const bySize = z
  .partialRecord(z.enum(elementSizeValues), z.union([inset, byBreakpoint]))
  .refine((map) => Object.keys(map).length > 0, 'expected a non-empty size map');

// Dot compensation may be zero on either side. Button keeps its positive inline gap.
export const badgeDotRelationSchema = z.strictObject({
  name: z.string().refine((name) => name.trim().length > 0, 'expected non-empty string'),
  scales: z.strictObject({ paddingLeft: bySize, paddingRight: bySize })
}) satisfies z.ZodType<BadgeRelationElementStyle>;
