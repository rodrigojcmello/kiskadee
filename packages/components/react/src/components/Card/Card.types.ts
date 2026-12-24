import type {
  BackdropBlurLevel,
  CardIntent,
  CardRadiusMode,
  CardSurfaceIntent,
  ClassNameByElementJSON,
  ComponentEmphasis,
  ElementSizeValue,
  ProjectedStateKeys,
  SurfaceContext,
  TranslucencyLevel
} from '@kiskadee/core';
import type {
  CardActionInteractionStateSource,
  CardActionProps as HeadlessCardActionProps,
  CardProps as HeadlessCardProps
} from '@kiskadee/react-headless';
import type { ReactNode } from 'react';
import type { SurfaceIntentValue } from '../../shared/contexts/useProducedSurfaceContext.ts';

export type { CardActionInteractionStateSource };

export type CardStatus = Exclude<ProjectedStateKeys, 'selected' | 'filled'>;

export type CardElementName = 'e1';

export type CardClassesMap = Partial<Record<CardElementName, ClassNameByElementJSON>>;

export type CardBaseVisualProps = {
  /** Semantic surface consumed by the Card palette. */
  surfaceContext?: SurfaceContext;
  /** Multiply the fill alpha by the preset's selected level. Use false to suppress the blur preference. */
  translucencyEffect?: false | TranslucencyLevel;
  /** Soften the scene behind this surface without blurring its children. */
  backdropBlurEffect?: false | BackdropBlurLevel;
  /** Border radius mode. Card v1 supports rounded and square only. */
  radius?: CardRadiusMode;
  /**
   * Emphasis level for the card colors.
   * Card v1 starts with `medium`; other buckets render only when the active preset defines them.
   */
  emphasis?: ComponentEmphasis;
  /** Semantic color family to use on the Card root. Card v1 starts with 'neutral'. */
  intent?: SurfaceIntentValue<CardIntent>;
  /** Omit to follow the preset's context and emphasis. A boolean overrides this instance. */
  border?: boolean;
  /** Clip overflowing content to the Card boundary without changing its spacing. */
  clipContent?: boolean;
};

export type CardVisualProps = Omit<CardBaseVisualProps, 'intent'> & {
  /** Static Cards may also use a Container complementary surface. */
  intent?: SurfaceIntentValue<CardSurfaceIntent>;
  /** Opt into shadow, or choose a fixed global shadow level for static cards. */
  shadow?: boolean | ElementSizeValue;
};

export type CardActionVisualProps = CardBaseVisualProps & {
  /** Force Kiskadee visual/interaction state on the root element (e1). Excludes 'selected'. */
  status?: CardStatus;
  /** Opt into the stateful CardAction shadow recipe. */
  shadow?: boolean;
};

export type CardProps = HeadlessCardProps & CardVisualProps;

export type CardActionProps = Omit<HeadlessCardActionProps, 'children'> &
  CardActionVisualProps & {
    children?: ReactNode;
  };
