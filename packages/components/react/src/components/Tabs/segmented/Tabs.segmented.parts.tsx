import { HeadlessTabs } from '@kiskadee/react-headless/tabs';
import { joinClassNames } from '../Tabs.class-names.ts';
import { useTabsVisualContext } from '../Tabs.context.ts';
import { TabsMeasuredContent } from '../Tabs.measured-content.tsx';
import { getTabsSlot } from '../Tabs.structural.ts';
import type { TabsBarProps } from '../Tabs.types.ts';

/**
 * What
 *     Renders segmented tabs with a fixed outer shell and an inner scrolling bar.
 * Why
 *     The segmented chrome should stay visually fixed while the tab row scrolls inside it when
 *     fixed, adaptive, or distributed widths overflow the available inline space.
 */
export function TabsSegmentedBarBase({ className, children, ...props }: TabsBarProps) {
  const { barRef, listClassName, structural } = useTabsVisualContext();

  return (
    <div className={joinClassNames(listClassName, className)}>
      <HeadlessTabs.Bar
        ref={barRef}
        {...props}
        className={joinClassNames(getTabsSlot(structural, 'x2'))}
      >
        <TabsMeasuredContent>{children}</TabsMeasuredContent>
      </HeadlessTabs.Bar>
    </div>
  );
}

export default TabsSegmentedBarBase;
