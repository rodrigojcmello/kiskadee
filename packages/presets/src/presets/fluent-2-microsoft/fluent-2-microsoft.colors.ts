import type {
  ComponentIntents,
  GlobalSemanticsBySegment,
  GlobalSemanticsByTheme,
  PrimitiveColors,
  SchemaColors
} from '@kiskadee/core';
import { classifyPrimitives } from '../../classify-primitives.ts';
import blueComplementary from './colors/b.blue.v1.c.ts';
import blueV1 from './colors/b.blue.v1.ts';
import greenComplementary from './colors/g.green.v1.c.ts';
import greenV1 from './colors/g.green.v1.ts';
import blackV1 from './colors/n.black.v1.ts';
import purpleV1 from './colors/p.purple.v1.ts';
import indigoComplementary from './colors/pb.indigo.v2.c.ts';
import indigoV2 from './colors/pb.indigo.v2.ts';
import redComplementary from './colors/r.red.v1.c.ts';
import redV1 from './colors/r.red.v1.ts';
import yellowV1 from './colors/y.yellow.v1.ts';
import orangeV1 from './colors/yr.orange.v1.ts';

// -------------------------------------------------------------------------------------------------
// Color architecture overview: Layer 1 → Layer 2 → Layer 3
// -------------------------------------------------------------------------------------------------

// -------------------------------------------------------------------------------------------------
// Layer 1 - Primitive color assets
// -------------------------------------------------------------------------------------------------

export const primitiveColors = {
  black: {
    // Canonical zero-chroma grayscale for absolute/structural white and black.
    v1: blackV1
  },
  blue: {
    // Tonal generator asset `b.blue.v1` is addressed by its natural appearance in Core.
    v1: blueV1,
    // Generator provenance remains b.blue.v1.c; Core consumes its existing ordinal slot.
    v2: blueComplementary
  },
  green: {
    // Tonal generator asset `g.green.v1` preserves Fluent Green.
    v1: greenV1,
    v2: greenComplementary
  },
  orange: {
    // Tonal generator asset `yr.orange.v1` preserves Fluent Orange.
    v1: orangeV1
  },
  purple: {
    // Tonal generator asset `p.purple.v1` preserves Fluent Berry.
    v1: purpleV1,
    // Core groups PB/Indigo under purple; generator identity remains pb.indigo.v2.
    v2: indigoV2,
    // Complementary of Teams Indigo V2, not a new semantic intent.
    v3: indigoComplementary
  },
  red: {
    // Tonal generator asset `r.red.v1` preserves Fluent Cranberry.
    v1: redV1,
    v2: redComplementary
  },
  yellow: {
    // Tonal generator asset `y.yellow.v1` preserves Fluent Marigold.
    v1: yellowV1
  }
} as const satisfies PrimitiveColors;

// -------------------------------------------------------------------------------------------------
// Layer 2 - Global semantic colors
// -------------------------------------------------------------------------------------------------

export const globalSemantics = {
  light: {
    primary: { v1: 'primitive.blue.v1', v2: 'primitive.blue.v2' },
    // All identities share the same achromatic neutral.
    neutral: { v1: 'primitive.black.v1' },
    redLike: { v1: 'primitive.red.v1', v2: 'primitive.red.v2' },
    yellowLike: { v1: 'primitive.yellow.v1', v2: 'primitive.orange.v1' },
    greenLike: { v1: 'primitive.green.v1', v2: 'primitive.green.v2' },
    purpleLike: { v1: 'primitive.purple.v1' }
  },
  dark: {
    primary: { v1: 'primitive.blue.v1', v2: 'primitive.blue.v2' },
    neutral: { v1: 'primitive.black.v1' },
    redLike: { v1: 'primitive.red.v1', v2: 'primitive.red.v2' },
    yellowLike: { v1: 'primitive.yellow.v1', v2: 'primitive.orange.v1' },
    greenLike: { v1: 'primitive.green.v1', v2: 'primitive.green.v2' },
    purpleLike: { v1: 'primitive.purple.v1' }
  }
} as const satisfies GlobalSemanticsByTheme;

// -------------------------------------------------------------------------------------------------
// Layer 2 - Segment registry and optional semantic overrides
// -------------------------------------------------------------------------------------------------

/**
 * Segment registry + optional per-segment overrides for global semantics.
 *
 * - `default` is always present to register the primary segment.
 * - `themes` is optional and should be used only when a segment must override Layer 2 mappings.
 */
export const globalSemanticsBySegment = {
  default: {
    meta: {
      name: 'Blue - Microsoft'
    }
  },
  teams: {
    meta: { name: 'Purple - Teams' },
    themes: {
      light: { primary: { v1: 'primitive.purple.v2', v2: 'primitive.purple.v3' } },
      dark: { primary: { v1: 'primitive.purple.v2', v2: 'primitive.purple.v3' } }
    }
  }
} as const satisfies GlobalSemanticsBySegment;

// -------------------------------------------------------------------------------------------------
// Layer 3 - Component intents
// -------------------------------------------------------------------------------------------------

export const componentIntents = {
  badge: {
    neutral: 'neutral',
    primary: 'primary',
    novelty: 'purpleLike',
    positive: 'greenLike',
    warning: 'yellowLike',
    attention: 'redLike'
  },
  bottomSheet: {
    neutral: 'neutral',
    destructive: 'redLike'
  },
  button: {
    primary: 'primary',
    neutral: 'neutral',
    destructive: 'redLike',
    positive: 'greenLike'
  },
  card: {
    neutral: 'neutral',
    primary: 'primary'
  },
  chip: {
    neutral: 'neutral',
    primary: 'primary'
  },
  dropdown: {
    neutral: 'neutral',
    destructive: 'redLike'
  },
  icon: {
    neutral: 'neutral',
    primary: 'primary'
  },
  progress: {
    neutral: 'neutral',
    primary: 'primary',
    positive: 'greenLike',
    // Temporary Fluent warning adaptation: keep the existing Orange v1 asset.
    warning: 'primitive.orange.v1',
    destructive: 'redLike'
  },
  slider: {
    neutral: 'neutral',
    primary: 'primary'
  },
  switch: {
    neutral: 'neutral',
    primary: 'primary'
  },
  tabs: {
    neutral: 'neutral'
  },
  textField: {
    neutral: 'neutral',
    error: 'redLike',
    warning: 'primitive.orange.v1'
  },
  text: {
    neutral: 'neutral'
  }
} as const satisfies ComponentIntents;

export const schemaColors = {
  primitiveColors: classifyPrimitives(primitiveColors),
  globalSemantics,
  globalSemanticsBySegment,
  componentIntents
} as const satisfies SchemaColors;
