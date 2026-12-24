import {
  type CardIntent,
  type CardRadiusMode,
  type CardSurfaceIntent,
  type ClassNameByElementJSON,
  type ColorVariant,
  type ComponentEmphasis,
  stateActivator as cn,
  colorVariantBuckets,
  componentEmphasisBuckets,
  type EffectClassBucketJSON,
  type ElementSizeValue,
  type RadiusMode,
  type SurfaceContext,
  surfaceContextBuckets
} from '@kiskadee/core';
import type { CardClassNames as HeadlessCardClassNames } from '@kiskadee/react-headless';
import {
  joinClassNames,
  normalizeScaleKey,
  resolveEffectBucketClassName,
  resolveRadiusClassName,
  resolveSchemaElementClassName
} from '../../shared/class-resolution/classNames.ts';
import { resolveSurfaceEffectClasses } from '../../shared/class-resolution/translucency.ts';
import type { CardActionVisualProps, CardProps, CardVisualProps } from './Card.types.ts';

export const DEFAULT_CARD_SCALE = 's:md:1';
export const DEFAULT_CARD_RADIUS: CardRadiusMode = 'rounded';
export const DEFAULT_CARD_INTENT: CardIntent = 'neutral';
export const DEFAULT_CARD_EMPHASIS: ComponentEmphasis = 'medium';

export type ResolvedCardClassNames = {
  classNames: NonNullable<HeadlessCardClassNames>;
};

const CARD_HIDE_BORDER_CLASS = 'k-crd-b';

export const join = joinClassNames;
export const normalizeCardScaleKey = normalizeScaleKey;

function resolveCardShadowClassName(
  bucket: EffectClassBucketJSON | undefined,
  shadow: CardVisualProps['shadow'] | CardActionVisualProps['shadow']
): string {
  if (!bucket || !shadow) return '';
  if (shadow === true) return resolveEffectBucketClassName(bucket);

  return resolveEffectBucketClassName(bucket, {
    scale: shadow as ElementSizeValue,
    includeAll: false
  });
}

function collectElementClasses(
  element: ClassNameByElementJSON | undefined,
  emphasis: ComponentEmphasis | undefined = DEFAULT_CARD_EMPHASIS,
  intent: CardSurfaceIntent | undefined = DEFAULT_CARD_INTENT,
  surfaceContext: SurfaceContext = 'onSubtle',
  colorVariant: ColorVariant = 'standard'
): string {
  return resolveSchemaElementClassName(element, {
    intent,
    emphasis,
    colorVariant,
    surfaceContext
  });
}

function resolveCardFrameIntent(intent: CardSurfaceIntent): CardIntent {
  if (intent === 'neutralComplementary') return 'neutral';
  if (intent === 'primaryComplementary') return 'primary';
  return intent;
}

function resolveCardRadiusMode(
  radius: CardRadiusMode | undefined,
  globalRadius: RadiusMode | undefined
): CardRadiusMode {
  if (radius) return radius;
  return globalRadius === 'square' ? 'square' : DEFAULT_CARD_RADIUS;
}

export function resolveCardClassNames({
  e1,
  className,
  classNames,
  radius,
  shadow,
  backdropBlurEffect,
  translucencyEffect,
  border,
  clipContent,
  emphasis,
  intent,
  colorVariant = 'standard',
  surfaceContext,
  globalRadius,
  action
}: {
  e1: ClassNameByElementJSON | undefined;
  className: string | undefined;
  classNames: NonNullable<CardProps['classNames']>;
  radius: CardVisualProps['radius'];
  shadow: CardVisualProps['shadow'] | CardActionVisualProps['shadow'];
  backdropBlurEffect?: CardVisualProps['backdropBlurEffect'];
  translucencyEffect?: CardVisualProps['translucencyEffect'];
  border?: CardVisualProps['border'];
  clipContent?: CardVisualProps['clipContent'];
  emphasis: CardVisualProps['emphasis'];
  intent: CardSurfaceIntent | undefined;
  colorVariant?: ColorVariant;
  surfaceContext: SurfaceContext;
  globalRadius: RadiusMode | undefined;
  action: boolean;
}): ResolvedCardClassNames {
  const resolvedIntent = intent ?? DEFAULT_CARD_INTENT;
  if (
    action &&
    (resolvedIntent === 'neutralComplementary' || resolvedIntent === 'primaryComplementary')
  ) {
    throw new Error('CardAction does not support complementary surface intents.');
  }
  const frameIntent = resolveCardFrameIntent(resolvedIntent);
  const resolvedEmphasis = emphasis ?? DEFAULT_CARD_EMPHASIS;
  const scaleKey = normalizeCardScaleKey(DEFAULT_CARD_SCALE);
  const radiusMode = resolveCardRadiusMode(radius, globalRadius);

  const e1RadiusClassName = resolveRadiusClassName(e1, DEFAULT_CARD_SCALE, radiusMode);
  const shadowEffect = resolveCardShadowClassName(e1?.e?.h, shadow);
  const borderRecipe =
    e1?.b?.[surfaceContextBuckets[surfaceContext]]?.[colorVariantBuckets[colorVariant]]?.[
      frameIntent
    ]?.[componentEmphasisBuckets[resolvedEmphasis]];
  const borderEnabled = border ?? borderRecipe?.adaptive;
  const borderClass = borderRecipe
    ? borderEnabled
      ? borderRecipe.on
      : borderRecipe.off
    : undefined;
  // CardAction keeps its interaction paint unless explicitly suppressed.
  const hideBorder = action ? border === false : borderEnabled === false;

  return {
    classNames: {
      e1:
        join(
          collectElementClasses(e1, resolvedEmphasis, resolvedIntent, surfaceContext, colorVariant),
          borderClass,
          resolveSurfaceEffectClasses(e1, surfaceContext, translucencyEffect, backdropBlurEffect),
          e1?.s?.all,
          e1?.s?.[scaleKey],
          e1RadiusClassName,
          shadowEffect,
          classNames.e1,
          className,
          shadowEffect ? cn.shadow : undefined,
          'k-crd',
          clipContent ? 'k-crd-e1a' : undefined,
          action ? 'k-crd-a' : undefined,
          hideBorder ? CARD_HIDE_BORDER_CLASS : undefined,
          action ? 'k-foc' : undefined,
          'k-trn'
        ) ?? ''
    }
  };
}
