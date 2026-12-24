import './Tabs.box.motion.css';
import { motion } from 'motion/react';
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { resolveIndicatorClassName } from '../Tabs.class-names.ts';
import { useTabsVisualContext } from '../Tabs.context.ts';
import type { IndicatorRect } from '../Tabs.measurements.ts';
import { measureElementRectRelativeToBar, measureIndicatorRect } from '../Tabs.measurements.ts';
import { resolveStretchIndicatorRect, type TabsMotionEngineProps } from '../Tabs.motion.shared.ts';

type StretchIndicatorPhase = 'idle' | 'stretch' | 'settle';

/**
 * What
 *     Renders the box indicator with lazy-loaded motion support for the box indicator.
 * Why
 *     Box tabs combine indicator animation with runtime separator behavior, so this keeps that
 *     heavier client-only logic out of the default static path.
 */
export default function TabsBoxMotionIndicator({
  indicatorRect,
  onMovingChange
}: TabsMotionEngineProps) {
  const {
    barSurface,
    selected,
    scale,
    intent,
    emphasis,
    tabShape,
    indicator,
    indicatorTransition,
    classNames,
    elements,
    structural,
    barRef
  } = useTabsVisualContext();
  const [stretchDisplayRect, setStretchDisplayRect] = useState<IndicatorRect | null>(null);
  const [stretchPhase, setStretchPhase] = useState<StretchIndicatorPhase>('idle');
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const latestSelectedRef = useRef<string | undefined>(selected);
  const previousSelectedRef = useRef<string | undefined>(selected);
  const lastSettledIndicatorRectRef = useRef<IndicatorRect | null>(null);
  const supportsStretchMotion = indicator.motion !== 'none' && indicator.motionStyle === 'stretch';
  useEffect(() => () => onMovingChange(false), [onMovingChange]);

  const measureRenderedIndicatorRect = useCallback(
    () =>
      measureElementRectRelativeToBar({
        barElement: barRef.current,
        element: indicatorRef.current
      }),
    [barRef]
  );

  const measureAnimatedIndicatorRect = useCallback(
    (nextValue: string | undefined): IndicatorRect | null =>
      measureIndicatorRect({
        barElement: barRef.current,
        selected: nextValue,
        width: indicator.width
      }),
    [barRef, indicator.width]
  );

  useEffect(() => {
    if (!supportsStretchMotion) {
      setStretchPhase('idle');
      setStretchDisplayRect(null);
      lastSettledIndicatorRectRef.current = measureRenderedIndicatorRect() ?? indicatorRect;
      return;
    }

    if (stretchPhase === 'idle') {
      const settledRect = measureAnimatedIndicatorRect(selected) ?? indicatorRect;
      setStretchDisplayRect(settledRect);
      lastSettledIndicatorRectRef.current = settledRect;
    }
  }, [
    indicatorRect,
    measureAnimatedIndicatorRect,
    measureRenderedIndicatorRect,
    selected,
    stretchPhase,
    supportsStretchMotion
  ]);

  useEffect(() => {
    latestSelectedRef.current = selected;
    if (indicator.motion === 'none') {
      onMovingChange(false);
      setStretchPhase('idle');
      setStretchDisplayRect(measureAnimatedIndicatorRect(selected) ?? indicatorRect);
      previousSelectedRef.current = selected;
      return;
    }

    if (previousSelectedRef.current === undefined || selected === undefined) {
      onMovingChange(false);
      setStretchPhase('idle');
      setStretchDisplayRect(measureAnimatedIndicatorRect(selected) ?? indicatorRect);
      previousSelectedRef.current = selected;
      return;
    }

    if (previousSelectedRef.current !== selected) {
      onMovingChange(true);
      if (supportsStretchMotion) {
        const currentRenderedRect = measureRenderedIndicatorRect();
        const finalRect = measureAnimatedIndicatorRect(selected);
        if (finalRect) {
          const previousRect =
            currentRenderedRect ??
            stretchDisplayRect ??
            lastSettledIndicatorRectRef.current ??
            measureAnimatedIndicatorRect(previousSelectedRef.current) ??
            finalRect;
          setStretchDisplayRect(
            resolveStretchIndicatorRect({
              originRect: previousRect,
              finalRect
            })
          );
          setStretchPhase('stretch');
        }
      }
      previousSelectedRef.current = selected;
    }
  }, [
    onMovingChange,
    indicator.motion,
    indicatorRect,
    measureAnimatedIndicatorRect,
    measureRenderedIndicatorRect,
    selected,
    stretchDisplayRect,
    supportsStretchMotion
  ]);

  const renderedIndicatorRect = supportsStretchMotion
    ? (stretchDisplayRect ?? indicatorRect)
    : indicatorRect;
  const indicatorClassName = resolveIndicatorClassName({
    surfaceContext: barSurface,
    structural,
    elements,
    classNames,
    scale,
    intent,
    emphasis,
    tabShape,
    indicator,
    variant: 'box'
  });
  const indicatorAnimate =
    renderedIndicatorRect !== null
      ? {
          ['--k-tab-x' as const]: `${renderedIndicatorRect.x}px`,
          ['--k-tab-y' as const]: `${renderedIndicatorRect.y}px`,
          ['--k-tab-w' as const]: `${renderedIndicatorRect.width}px`,
          ['--k-tab-h' as const]: `${renderedIndicatorRect.height}px`
        }
      : undefined;
  const indicatorStyle: CSSProperties = {
    top: 0,
    bottom: 'auto'
  };

  return (
    <motion.span
      aria-hidden="true"
      ref={indicatorRef}
      initial={false}
      animate={indicatorAnimate}
      transition={indicatorTransition}
      style={indicatorStyle}
      onAnimationComplete={() => {
        if (supportsStretchMotion && stretchPhase === 'stretch') {
          const finalRect =
            measureAnimatedIndicatorRect(latestSelectedRef.current) ?? indicatorRect;
          if (finalRect) {
            setStretchDisplayRect(finalRect);
            setStretchPhase('settle');
            return;
          }
        }
        if (supportsStretchMotion && stretchPhase === 'settle') {
          setStretchPhase('idle');
          lastSettledIndicatorRectRef.current = measureRenderedIndicatorRect() ?? indicatorRect;
          onMovingChange(false);
          return;
        }
        lastSettledIndicatorRectRef.current = measureRenderedIndicatorRect() ?? indicatorRect;
        onMovingChange(false);
      }}
      className={indicatorClassName}
    />
  );
}
