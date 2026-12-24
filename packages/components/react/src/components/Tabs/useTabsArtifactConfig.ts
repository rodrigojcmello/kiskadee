import type {
  TabsBridgeLowerCurve,
  TabsIndicatorPosition,
  TabsIndicatorShape,
  TabsIndicatorWidth,
  TabsTabWidth,
  TabsVariant
} from '@kiskadee/core';
import { tabsIndicatorShapesByVariant } from '@kiskadee/core';
import type { TabsComponentArtifactJSON } from '@kiskadee/web-builder/types';
import { useMemo } from 'react';
import { useKiskadee } from '../../shared/contexts/KiskadeeContext.tsx';
import { useComponentClassMapResolution } from '../../shared/contexts/useComponentClassMap.ts';
import { useLoadedComponentArtifact } from '../../shared/contexts/useLoadedComponentArtifact.ts';
import type { TabsVariantClassesMap } from './Tabs.types.ts';

export type TabsArtifactConfig = {
  pending: boolean;
  error: unknown;
  retry: () => void;
  tabsClassesMap: TabsVariantClassesMap | undefined;
  options: {
    variant?: TabsVariant;
    indicatorPosition?: TabsIndicatorPosition;
    indicatorShape?: TabsIndicatorShape;
    indicatorWidth?: TabsIndicatorWidth;
    tabWidth?: TabsTabWidth;
    separator?: boolean;
    lowerCurve?: TabsBridgeLowerCurve;
  };
};

type LegacyTabsOptions = TabsArtifactConfig['options'] & {
  type?: TabsVariant;
  indicatorVariant?: TabsIndicatorShape;
  indicatorWidthMode?: TabsIndicatorWidth;
  tabWidthMode?: TabsTabWidth;
  lowerCurveMode?: TabsBridgeLowerCurve;
};

function isTabsComponentArtifact(artifact: unknown): artifact is TabsComponentArtifactJSON {
  return (artifact as TabsComponentArtifactJSON | undefined)?.component === 'tabs';
}

function normalizeTabsOptions(
  options: LegacyTabsOptions | undefined
): TabsArtifactConfig['options'] {
  return {
    ...((options?.variant ?? options?.type) ? { variant: options.variant ?? options.type } : {}),
    ...(options?.indicatorPosition ? { indicatorPosition: options.indicatorPosition } : {}),
    ...((options?.indicatorShape ?? options?.indicatorVariant)
      ? { indicatorShape: options.indicatorShape ?? options.indicatorVariant }
      : {}),
    ...((options?.indicatorWidth ?? options?.indicatorWidthMode)
      ? { indicatorWidth: options.indicatorWidth ?? options.indicatorWidthMode }
      : {}),
    ...((options?.tabWidth ?? options?.tabWidthMode)
      ? { tabWidth: options.tabWidth ?? options.tabWidthMode }
      : {}),
    ...(options?.separator !== undefined ? { separator: options.separator } : {}),
    ...((options?.lowerCurve ?? options?.lowerCurveMode)
      ? { lowerCurve: options.lowerCurve ?? options.lowerCurveMode }
      : {})
  };
}

// The default variant is a recommendation, not an override of the explicit entry.
export function resolveTabsOptions(
  artifact: TabsComponentArtifactJSON | undefined,
  variant?: TabsVariant
): TabsArtifactConfig['options'] {
  const root = normalizeTabsOptions(artifact?.options);
  if (!variant) return root;
  const local = artifact?.variants?.[variant]?.options;
  const options = { ...root, ...local };
  if (variant !== 'line') delete options.indicatorWidth;
  if (variant !== 'line' && variant !== 'dot') delete options.indicatorPosition;
  if (variant !== 'bridge') delete options.lowerCurve;
  if (variant !== 'box' && variant !== 'segmented') delete options.separator;
  if (!tabsIndicatorShapesByVariant[variant].some((shape) => shape === options.indicatorShape))
    delete options.indicatorShape;
  return options;
}

export function useTabsArtifactConfig(variant?: TabsVariant): TabsArtifactConfig {
  const { classesMap } = useKiskadee();
  const {
    currentArtifact,
    status,
    error,
    retry: retryMetadata
  } = useLoadedComponentArtifact({
    componentName: 'tabs',
    isArtifact: isTabsComponentArtifact
  });
  const map = useComponentClassMapResolution(
    'tabs',
    classesMap.tabs as TabsVariantClassesMap | undefined
  );
  const options = useMemo(
    () => resolveTabsOptions(currentArtifact, variant),
    [currentArtifact, variant]
  );
  return {
    tabsClassesMap: map.classMap,
    options,
    pending: status === 'pending' || map.pending,
    error: error ?? map.error,
    retry() {
      if (error) retryMetadata();
      if (map.error) map.retry();
    }
  };
}
