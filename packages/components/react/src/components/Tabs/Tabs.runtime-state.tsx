import type { RadiusMode, TabsVariant } from '@kiskadee/core';
import { type RefObject, useMemo, useRef } from 'react';
import { useComponentScale } from '../../shared/contexts/DensityContext.tsx';
import { useKiskadee } from '../../shared/contexts/KiskadeeContext.tsx';
import {
  DEFAULT_EMPHASIS,
  DEFAULT_INTENT,
  resolveTabWidth,
  resolveVariantElements
} from './Tabs.class-names';
import type { TabsClassesMap, TabsResolvedIndicator, TabsVisualContextValue } from './Tabs.types';
import type { TabsRootBaseProps } from './Tabs.types.ts';
import { type TabsArtifactConfig, useTabsArtifactConfig } from './useTabsArtifactConfig.ts';

export type TabsRuntimeRootState = {
  barRef: RefObject<HTMLDivElement | null>;
  scale: string;
  intent: string;
  emphasis: TabsVisualContextValue['emphasis'];
  elements: TabsClassesMap;
  resolvedTabWidth: TabsVisualContextValue['tabWidth'];
  resolvedSeparator: boolean;
  resolvedTabShape: RadiusMode;
  classNames: NonNullable<TabsRootBaseProps['classNames']>;
  globalTabsOptions: TabsArtifactConfig['options'] | undefined;
};

export type ResolvedTabsRootState = TabsRuntimeRootState & {
  resolvedVariant: TabsVisualContextValue['variant'];
  resolvedLowerCurve: TabsVisualContextValue['lowerCurve'];
  resolvedIndicator: TabsResolvedIndicator;
};

/**
 * What
 *     Resolves the shared root state used by every Tabs variant before variant-specific decoration.
 * Why
 *     Line, box, and dot all need the same schema classes, and global option
 *     fallbacks before they specialize indicator behavior.
 */
export function useTabsRuntimeRootState({
  classNames = {},
  size,
  emphasis = DEFAULT_EMPHASIS,
  intent = DEFAULT_INTENT,
  tabWidth,
  separator,
  variant
}: TabsRootBaseProps & { variant: TabsVariant }): TabsRuntimeRootState {
  const scale = useComponentScale('tabs', size, { variant });
  const barRef = useRef<HTMLDivElement | null>(null);
  const { global } = useKiskadee();
  const { tabsClassesMap, options: globalTabsOptions } = useTabsArtifactConfig(variant);

  const elements = resolveVariantElements(tabsClassesMap, variant);
  const resolvedTabWidth = resolveTabWidth(tabWidth, globalTabsOptions?.tabWidth);
  const resolvedSeparator = separator ?? globalTabsOptions.separator ?? variant === 'segmented';
  const resolvedTabShape = (global?.radius ?? 'rounded') as RadiusMode;

  return useMemo(
    () => ({
      barRef,
      scale,
      intent,
      emphasis,
      elements,
      resolvedTabWidth,
      resolvedSeparator,
      resolvedTabShape,
      classNames,
      globalTabsOptions
    }),
    [
      classNames,
      elements,
      emphasis,
      globalTabsOptions,
      intent,
      resolvedTabShape,
      resolvedSeparator,
      resolvedTabWidth,
      scale
    ]
  );
}
