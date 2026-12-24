import { HeadlessTabs } from '@kiskadee/react-headless/tabs';
import { memo, type ReactNode, useMemo } from 'react';
import { resolveRegionPaint } from '../../shared/class-resolution/regionPaint.ts';
import { withComponentResources } from '../../shared/contexts/ComponentResourceBoundary.tsx';
import {
  SurfaceContextProvider,
  useSurfaceContext
} from '../../shared/contexts/SurfaceContext.tsx';
import { useControlCursorStyle } from '../../shared/contexts/useControlCursorStyle.ts';
import { useRegionSurface } from '../../shared/contexts/useRegionSurface.ts';
import {
  DEFAULT_EMPHASIS,
  resolveListClassName,
  resolveSeparatorClassName,
  resolveTabsPaintInput,
  tabsColorFallback
} from './Tabs.class-names';
import { TabsVisualContextProvider, useTabsVisualContext } from './Tabs.context.ts';
import { resolveSpringConfig } from './Tabs.motion.shared.ts';
import { TabsContentBase, TabsIconBase, TabsLabelBase, TabsTabBase } from './Tabs.parts.tsx';
import type { ResolvedTabsRootState } from './Tabs.runtime-state.tsx';
import type { TabsStructuralDescriptor } from './Tabs.structural.ts';
import type {
  TabsBarProps,
  TabsContentProps,
  TabsIconProps,
  TabsIndicatorProps,
  TabsLabelProps,
  TabsRootBaseProps,
  TabsSpringConfig,
  TabsSpringPreset,
  TabsTabProps,
  TabsVisualContextValue
} from './Tabs.types';

// Only the effective key crosses from Headless into the visual context.
function TabsPresentation({
  value,
  children
}: {
  value: Omit<TabsVisualContextValue, 'selected'>;
  children?: ReactNode;
}) {
  const selected = HeadlessTabs.useSelectedValue();
  const context = useMemo(() => ({ ...value, selected }), [value, selected]);
  return <TabsVisualContextProvider value={context}>{children}</TabsVisualContextProvider>;
}

type Bar = (props: TabsBarProps) => ReactNode;

type TabsComponent = {
  Root: (props: unknown) => ReactNode;
  Bar: Bar;
  Tab: typeof TabsTabBase;
  Label: typeof TabsLabelBase;
  Icon: typeof TabsIconBase;
  Content: typeof TabsContentBase;
  Indicator: typeof TabsIndicator;
};

type CreateTabsComponentOptions<TRootProps> = {
  displayName: string;
  structural: TabsStructuralDescriptor;
  useResolvedRootState: (props: TRootProps) => ResolvedTabsRootState;
  BarComponent: Bar;
  TabComponent?: typeof TabsTabBase;
  ContentComponent?: typeof TabsContentBase;
};

/**
 * What
 *     Resolves the indicator transition object used by motion-enabled renderers.
 * Why
 *     The runtime needs one place to translate the public spring API into the shape expected
 *     by the animation layer.
 */
function resolveIndicatorTransition(
  indicatorMotion: ResolvedTabsRootState['resolvedIndicator']['motion'],
  spring: TabsSpringPreset | TabsSpringConfig | undefined
): Record<string, unknown> {
  if (indicatorMotion === 'none') {
    return { duration: 0 };
  }

  return {
    type: 'spring',
    ...resolveSpringConfig(spring)
  };
}

/**
 * What
 *     Exposes a no-op indicator slot for compound API compatibility.
 * Why
 *     The visual implementations render indicators internally through enhancers, but the
 *     compound surface still reserves the `Indicator` member.
 */
function TabsIndicator(_: TabsIndicatorProps) {
  return null;
}

/**
 * What
 *     Creates a typed Tabs compound component from shared runtime pieces and variant-specific hooks.
 * Why
 *     Line, box, segmented, and dot should stay lean entrypoints, so this factory centralizes
 *     the common root, bar, slot, and lazy-motion wiring.
 */
export function createTabsComponent<
  TRootProps extends TabsRootBaseProps & {
    indicator?: unknown;
    lowerCurve?: unknown;
    variant?: unknown;
  }
>(options: CreateTabsComponentOptions<TRootProps>) {
  /**
   * What
   *     Resolves runtime state for one Tabs instance and bridges it into the headless root.
   * Why
   *     The factory needs an instance-level root that strips visual-only props before they
   *     reach the DOM while still feeding the visual context.
   */
  function TabsRoot(props: TRootProps) {
    const cursorStyle = useControlCursorStyle();
    const {
      children,
      spring,
      size: _size,
      emphasis: _emphasis,
      tabWidth: _tabWidth,
      separator: _separator,
      lowerCurve: _lowerCurve,
      intent: _intent,
      indicator: _indicator,
      variant: _variant,
      ...headlessRootProps
    } = props;
    const rootState = options.useResolvedRootState({
      ...props,
      children
    });
    const surfaceContext = useSurfaceContext();
    const barPaint = useMemo(
      () =>
        resolveRegionPaint(
          rootState.elements.e1,
          {
            surfaceContext,
            ...resolveTabsPaintInput(
              rootState.elements.e1,
              rootState.intent,
              rootState.emphasis,
              surfaceContext
            ),
            emphasis: rootState.emphasis ?? DEFAULT_EMPHASIS
          },
          tabsColorFallback
        ),
      [rootState.elements.e1, rootState.emphasis, rootState.intent, surfaceContext]
    );
    const barSurface = useRegionSurface('tabs', 'e1', {
      ...barPaint,
      variant: rootState.resolvedVariant
    });
    const indicatorTransition = useMemo(
      () => resolveIndicatorTransition(rootState.resolvedIndicator.motion, spring),
      [rootState.resolvedIndicator.motion, spring]
    );
    const listClassName = useMemo(
      () =>
        resolveListClassName({
          surfaceContext,
          structural: options.structural,
          elements: rootState.elements,
          classNames: rootState.classNames,
          scale: rootState.scale,
          intent: rootState.intent,
          emphasis: rootState.emphasis,
          tabWidth: rootState.resolvedTabWidth,
          tabShape: rootState.resolvedTabShape,
          variant: rootState.resolvedVariant,
          indicatorPosition: rootState.resolvedIndicator.position,
          lowerCurve: rootState.resolvedLowerCurve
        }),
      [
        surfaceContext,
        rootState.classNames,
        rootState.elements,
        rootState.emphasis,
        rootState.intent,
        rootState.resolvedIndicator.position,
        rootState.resolvedLowerCurve,
        rootState.resolvedTabShape,
        rootState.resolvedTabWidth,
        rootState.resolvedVariant,
        rootState.scale
      ]
    );
    const separatorClassName = useMemo(
      () =>
        resolveSeparatorClassName({
          surfaceContext: barSurface,
          structural: options.structural,
          elements: rootState.elements,
          classNames: rootState.classNames,
          scale: rootState.scale,
          intent: rootState.intent,
          emphasis: rootState.emphasis,
          variant: rootState.resolvedVariant
        }),
      [
        barSurface,
        rootState.classNames,
        rootState.elements,
        rootState.emphasis,
        rootState.intent,
        rootState.resolvedVariant,
        rootState.scale
      ]
    );

    const visualContext = useMemo(
      () => ({
        barPaint,
        barSurface,
        scale: rootState.scale,
        intent: rootState.intent,
        emphasis: rootState.emphasis,
        variant: rootState.resolvedVariant,
        structural: options.structural,
        tabWidth: rootState.resolvedTabWidth,
        tabShape: rootState.resolvedTabShape,
        lowerCurve: rootState.resolvedLowerCurve,
        barRef: rootState.barRef,
        indicator: rootState.resolvedIndicator,
        indicatorTransition,
        separator: rootState.resolvedSeparator,
        listClassName,
        separatorClassName,
        classNames: rootState.classNames,
        elements: rootState.elements
      }),
      [
        barPaint,
        barSurface,
        indicatorTransition,
        listClassName,
        options.structural,
        rootState.barRef,
        rootState.classNames,
        rootState.elements,
        rootState.emphasis,
        rootState.intent,
        rootState.resolvedLowerCurve,
        rootState.resolvedIndicator,
        rootState.resolvedTabShape,
        rootState.resolvedSeparator,
        rootState.resolvedTabWidth,
        rootState.resolvedVariant,
        rootState.scale,
        separatorClassName
      ]
    );

    return (
      <HeadlessTabs.Root
        {...headlessRootProps}
        style={{ ...cursorStyle, ...headlessRootProps.style }}
        orientation="horizontal"
      >
        <TabsPresentation value={visualContext}>{children}</TabsPresentation>
      </HeadlessTabs.Root>
    );
  }

  const TabsRootMemo = withComponentResources('tabs', memo(TabsRoot));
  TabsRootMemo.displayName = options.displayName;
  const BarComponent = options.BarComponent;
  const TabComponent = options.TabComponent ?? TabsTabBase;
  const ContentComponent = options.ContentComponent ?? TabsContentBase;

  function SurfaceBar(props: TabsBarProps) {
    const { barSurface } = useTabsVisualContext();
    return (
      <SurfaceContextProvider value={barSurface}>
        <BarComponent {...props} />
      </SurfaceContextProvider>
    );
  }
  return Object.assign(TabsRootMemo, {
    Root: TabsRootMemo,
    Bar: SurfaceBar,
    Tab: TabComponent,
    Label: TabsLabelBase,
    Icon: TabsIconBase,
    Content: ContentComponent,
    Indicator: TabsIndicator
  }) as TabsComponent & {
    Root: typeof TabsRootMemo;
  };
}

export type { TabsBarProps, TabsContentProps, TabsIconProps, TabsLabelProps, TabsTabProps };
