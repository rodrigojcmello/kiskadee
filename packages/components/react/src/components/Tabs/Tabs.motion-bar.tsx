import { HeadlessTabs } from '@kiskadee/react-headless/tabs';
import { useMemo, useSyncExternalStore } from 'react';
import { createLazyModuleCache, useLazyModule } from '../../shared/utils/lazyModule.ts';
import { joinClassNames } from './Tabs.class-names.ts';
import { useTabsVisualContext } from './Tabs.context.ts';
import { type MotionIndicatorComponent, TabsMeasuredContent } from './Tabs.measured-content.tsx';
import type { TabsBarProps } from './Tabs.types.ts';

const staticSnapshot = () => true;

// One cache per entry. No module request until an instance opts in and allows motion.
export function createMotionBar(load: () => Promise<{ default: MotionIndicatorComponent }>) {
  const cache = createLazyModuleCache(load);
  return function TabsMotionBar({ children, className, ...props }: TabsBarProps) {
    const { barRef, listClassName, indicator } = useTabsVisualContext();
    const enabled = indicator.motion !== 'none';
    const preference = useMemo(() => {
      const query =
        enabled && typeof window !== 'undefined'
          ? window.matchMedia?.('(prefers-reduced-motion: reduce)')
          : undefined;
      return {
        subscribe: (notify: () => void) => {
          query?.addEventListener('change', notify);
          return () => query?.removeEventListener('change', notify);
        },
        read: () => query?.matches ?? false
      };
    }, [enabled]);
    const reduced = useSyncExternalStore(preference.subscribe, preference.read, staticSnapshot);
    const motion = useLazyModule(cache, enabled && !reduced);
    return (
      <HeadlessTabs.Bar
        {...props}
        ref={barRef}
        className={joinClassNames(listClassName, motion ? 'k-tab-m' : '', className)}
      >
        <TabsMeasuredContent MotionIndicator={motion?.default}>{children}</TabsMeasuredContent>
      </HeadlessTabs.Bar>
    );
  };
}
