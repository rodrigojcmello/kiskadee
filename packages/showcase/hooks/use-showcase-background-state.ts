'use client';

import type { SurfaceContext } from '@kiskadee/core';
import { useKiskadee } from '@kiskadee/react-components/resources';
import { useMemo, useState } from 'react';
import { resolveBackgroundScenarios } from '../utils/background-scenarios';
import { resolveDefaultCanonicalCardSurface } from '../utils/canonical-card-surfaces';
import { playWowTransition } from '../utils/playWowTransition';
import { useCanonicalContainerSurfaces } from './use-canonical-container-surfaces';

type Selection = {
  designSystem: string;
  route: string;
  key?: string;
  context: SurfaceContext;
};

/** Shell-owned inspection state, scoped to the route rather than persisted between pages. */
export function useShowcaseBackgroundState(route: string) {
  const { theme, designSystem } = useKiskadee();
  const surfaces = useCanonicalContainerSurfaces();
  const scenarios = useMemo(() => resolveBackgroundScenarios(surfaces, theme), [surfaces, theme]);
  const [selection, setSelection] = useState<Selection>({
    route,
    designSystem,
    context: 'onSubtle'
  });
  const current: Selection =
    selection.route !== route
      ? { route, designSystem, context: 'onSubtle' }
      : selection.designSystem !== designSystem
        ? { route, designSystem, context: selection.context }
        : selection;
  const selected = scenarios.find((item) => item.key === current.key);
  // A swatch can keep its identity but publish a different context in the new theme.
  const compatible =
    selected ?? scenarios.find((item) => item.canvas.contentSurfaceContext === current.context);
  const surfaceContext = (compatible ?? scenarios[0])?.canvas.contentSurfaceContext ?? 'onSubtle';
  if (scenarios.length && surfaceContext !== current.context) {
    setSelection({ route, designSystem, key: selected?.key, context: surfaceContext });
  } else if (current !== selection) {
    setSelection(current);
  }
  // The default uses the surface identity, never the index in the expanded swatch list.
  const defaultSurface = resolveDefaultCanonicalCardSurface(
    scenarios.map((entry) => entry.canvas),
    surfaceContext,
    theme
  );
  const defaultScenario = scenarios.find((item) => item.key === defaultSurface?.key);
  const scenario = selected ?? defaultScenario;
  const cardSurface = scenario?.card;

  function selectContext(context: SurfaceContext) {
    if (context !== surfaceContext || scenario?.key !== defaultScenario?.key) playWowTransition();
    setSelection({ route, designSystem, context });
  }

  function selectBackground(key: string) {
    const next = scenarios.find((item) => item.key === key);
    if (!next) return;
    if (next.key !== scenario?.key) playWowTransition();
    setSelection({ route, designSystem, context: next.canvas.contentSurfaceContext, key });
  }

  return {
    key: scenario?.key,
    surfaceContext,
    color: scenario?.canvas.resolvedColor,
    defaultColor: defaultScenario?.canvas.resolvedColor,
    cardSurface,
    canvasSurface: scenario?.canvas,
    surfaces,
    scenarios,
    selectContext,
    selectBackground
  };
}
