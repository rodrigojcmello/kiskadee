import type {
  BackdropBlurLevel,
  ClassNameByElementJSON,
  ComponentEmphasis,
  ContainerIntent,
  SurfaceContext,
  TranslucencyLevel
} from '@kiskadee/core';
import type { HTMLAttributes, ReactNode } from 'react';
import type { SurfaceIntentValue } from '../../shared/contexts/useProducedSurfaceContext.ts';

export type ContainerClassesMap = {
  e1?: ClassNameByElementJSON;
};

export type ContainerProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  children?: ReactNode;
  /** Semantic surface consumed by the Container palette. */
  surfaceContext?: SurfaceContext;
  /** Multiply the fill alpha by the preset's selected level. Use false to suppress the blur preference. */
  translucencyEffect?: false | TranslucencyLevel;
  /** Soften the scene behind this surface without blurring its children. */
  backdropBlurEffect?: false | BackdropBlurLevel;
  /** Surface color family. */
  intent?: SurfaceIntentValue<ContainerIntent>;
  /** Strength of the Container's own surface. */
  emphasis?: ComponentEmphasis;
};
