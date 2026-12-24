import {
  type ClassNameByElementJSON,
  type ColorVariant,
  type ComponentEmphasis,
  type ContainerIntent,
  type ContentSurfaceContextMap,
  componentEmphasisBuckets,
  type SurfaceContext,
  surfaceContextBuckets
} from '@kiskadee/core';
import { useCallback } from 'react';
import { useKiskadee } from './KiskadeeContext.tsx';
import { resolveContentSurfaceContext, useSurfaceContext } from './SurfaceContext.tsx';

export type SurfaceIntentValue<T extends ContainerIntent = ContainerIntent> = T | `${T}-alt`;

export type ProducedSurfaceState = {
  selected?: boolean;
  pending?: boolean;
  disabled?: boolean;
};

/** Resolve one surface owner's input and preset-authored output for its descendants. */
export function useProducedSurfaceContext({
  map,
  surfaceContext,
  intent: value,
  element,
  emphasis
}: {
  map: ContentSurfaceContextMap | undefined;
  surfaceContext?: SurfaceContext;
  intent: SurfaceIntentValue;
  element?: ClassNameByElementJSON;
  emphasis: ComponentEmphasis;
}) {
  const consumedSurfaceContext = useSurfaceContext(surfaceContext);
  const alt = value.endsWith('-alt');
  const intent = (alt ? value.slice(0, -4) : value) as ContainerIntent;
  // Unpublished alternatives keep both the Standard paint and its descendant context.
  const colorVariant: ColorVariant =
    alt &&
    element?.c?.[surfaceContextBuckets[consumedSurfaceContext]]?.a?.[intent]?.[
      componentEmphasisBuckets[emphasis]
    ]
      ? 'alternative'
      : 'standard';
  const { segment, theme } = useKiskadee();
  const resolveProducedSurfaceContext = useCallback(
    ({ selected, pending, disabled }: ProducedSurfaceState = {}) =>
      resolveContentSurfaceContext({
        map,
        segment,
        theme,
        consumedSurfaceContext,
        colorVariant,
        intent,
        emphasis,
        selected,
        pending,
        disabled
      }),
    [map, segment, theme, consumedSurfaceContext, colorVariant, intent, emphasis]
  );

  return { intent, colorVariant, consumedSurfaceContext, resolveProducedSurfaceContext };
}
