import { type RefObject, useEffect, useRef, useState } from 'react';
import {
  findTabElement,
  type IndicatorRect,
  indicatorTarget,
  measureElementRectRelativeToBar
} from './Tabs.measurements.ts';
import type { TabsVisualContextValue } from './Tabs.types.ts';

type IndicatorWidth = TabsVisualContextValue['indicator']['width'];

function sameRect(a: IndicatorRect | null, b: IndicatorRect | null) {
  if (!a || !b) return a === b;
  return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}

/** Track one bar across selection changes. A sibling resize can move an unchanged tab. */
export function useTabsIndicatorRect(
  barRef: RefObject<HTMLDivElement | null>,
  selected: string | undefined,
  width: IndicatorWidth
): IndicatorRect | null {
  const [rect, setRect] = useState<IndicatorRect | null>(null);
  const last = useRef<IndicatorRect | null>(null);
  const select = useRef<((value: string | undefined, width: IndicatorWidth) => void) | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    const view = bar?.ownerDocument.defaultView;
    if (!bar || !view) return;
    let value: string | undefined;
    let mode: IndicatorWidth;
    let target: HTMLElement | null = null;
    let frame: number | undefined;
    let disposed = false;
    let structureChanged = true;
    let content: HTMLElement | null = null;

    function updateTarget() {
      const tab = findTabElement(barRef.current, value);
      target = indicatorTarget(tab, mode);
      const nextContent = target !== tab ? target : null;
      if (content && content !== nextContent) resize?.unobserve(content);
      content = nextContent;
      if (content) resize?.observe(content);
    }

    const measure = () => {
      if (disposed) return;
      if (structureChanged) {
        structureChanged = false;
        // Only structural changes require rebuilding the observation set.
        resize?.disconnect();
        resize?.observe(bar);
        if (resize) {
          for (const tab of bar.querySelectorAll<HTMLElement>('[role="tab"]')) resize.observe(tab);
        }
        updateTarget();
      }
      const next = measureElementRectRelativeToBar({ barElement: bar, element: target });
      if (sameRect(last.current, next)) return;
      last.current = next;
      setRect(next);
    };
    const schedule = () => {
      if (disposed || frame !== undefined) return;
      frame = view.requestAnimationFrame(() => {
        frame = undefined;
        measure();
      });
    };
    const resize = view.ResizeObserver ? new view.ResizeObserver(schedule) : undefined;
    const mutations = new view.MutationObserver(() => {
      structureChanged = true;
      schedule();
    });
    mutations.observe(bar, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-tab-value']
    });
    // Alignment can move a fixed-size trigger without a resize. Segmented
    // applies the public Bar class to its shell. Do not watch the animated children.
    const layout = new view.MutationObserver(schedule);
    const layoutAttributes = { attributeFilter: ['class', 'dir'] };
    layout.observe(bar, layoutAttributes);
    if (bar.parentElement?.classList.contains('k-tab')) {
      layout.observe(bar.parentElement, layoutAttributes);
    }
    bar.addEventListener('scroll', schedule, { passive: true });
    view.addEventListener('resize', schedule);
    const fonts = bar.ownerDocument.fonts;
    fonts?.addEventListener('loadingdone', schedule);
    select.current = (key, size) => {
      value = key;
      mode = size;
      if (!structureChanged) updateTarget();
      measure();
    };

    return () => {
      disposed = true;
      select.current = null;
      if (frame !== undefined) view.cancelAnimationFrame(frame);
      resize?.disconnect();
      mutations.disconnect();
      layout.disconnect();
      bar.removeEventListener('scroll', schedule);
      view.removeEventListener('resize', schedule);
      fonts?.removeEventListener('loadingdone', schedule);
    };
  }, [barRef]);

  useEffect(() => {
    select.current?.(selected, width);
  }, [barRef, selected, width]);

  return rect;
}
