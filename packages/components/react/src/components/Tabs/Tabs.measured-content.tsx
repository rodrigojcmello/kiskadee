import { type ReactNode, useMemo, useState } from 'react';
import { buildTabsChildrenWithSeparators } from './Tabs.bar.helpers.tsx';
import { resolveIndicatorClassName } from './Tabs.class-names.ts';
import { useTabsVisualContext } from './Tabs.context.ts';
import { type IndicatorRect, resolveBarEdgeOffsetStyle } from './Tabs.measurements.ts';
import type { TabsMotionEngineProps } from './Tabs.motion.shared.ts';
import { useTabsIndicatorRect } from './useTabsIndicatorRect.ts';

export type MotionIndicatorComponent = (props: TabsMotionEngineProps) => ReactNode;

function StaticIndicator({ rect }: { rect: IndicatorRect | null }) {
  const {
    barSurface,
    structural,
    elements,
    classNames,
    scale,
    intent,
    emphasis,
    tabShape,
    indicator,
    variant,
    barRef
  } = useTabsVisualContext();
  const className = resolveIndicatorClassName({
    surfaceContext: barSurface,
    structural,
    elements,
    classNames,
    scale,
    intent,
    emphasis,
    tabShape,
    indicator: { ...indicator, motion: 'none' },
    variant
  });
  const style = rect
    ? {
        '--k-tab-x': `${rect.x}px`,
        '--k-tab-y': `${rect.y}px`,
        '--k-tab-w': `${rect.width}px`,
        '--k-tab-h': `${rect.height}px`,
        ...(variant === 'line' || variant === 'dot'
          ? resolveBarEdgeOffsetStyle({ barElement: barRef.current, position: indicator.position })
          : { top: 0, bottom: 'auto' })
      }
    : undefined;
  return (
    <div
      aria-hidden="true"
      hidden={!rect}
      data-visible={rect ? true : undefined}
      className={className}
      style={style}
    />
  );
}

// Keep the trigger list and its measurement lifetime independent of the optional renderer.
export function TabsMeasuredContent({
  children,
  MotionIndicator
}: {
  children?: ReactNode;
  MotionIndicator?: MotionIndicatorComponent;
}) {
  const { selected, variant, barRef, structural, separator, separatorClassName, indicator } =
    useTabsVisualContext();
  const rect = useTabsIndicatorRect(barRef, selected, indicator.width);
  const [moving, setMoving] = useState(false);
  const animating = Boolean(MotionIndicator && rect && moving);
  const items = useMemo(() => {
    if (!separator || (variant !== 'box' && variant !== 'segmented')) return children;
    return buildTabsChildrenWithSeparators({
      children,
      variant,
      structural,
      separator,
      separatorClassName,
      getSeparatorState:
        variant === 'box'
          ? (left, right) => {
              const adjacent = selected === left || selected === right;
              return { hidden: adjacent && !animating, dimmed: adjacent && animating };
            }
          : undefined
    });
  }, [children, variant, structural, separator, separatorClassName, selected, animating]);
  return (
    <>
      {items}
      {MotionIndicator && rect ? (
        <MotionIndicator indicatorRect={rect} onMovingChange={setMoving} />
      ) : (
        <StaticIndicator rect={rect} />
      )}
    </>
  );
}
