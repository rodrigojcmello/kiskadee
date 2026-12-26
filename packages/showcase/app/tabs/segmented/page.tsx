'use client';

import { TabsSegmented } from '@kiskadee/react-components/tabs/segmented';
import { useTabsSettings } from '../TabsControls';
import { TabsExamples } from '../TabsExamples';

export default function TabsSegmentedPage() {
  const s = useTabsSettings('segmented');
  return (
    <TabsExamples
      variant="segmented"
      tabs={TabsSegmented}
      settings={s}
      renderRoot={(props) => (
        <TabsSegmented.Root {...props} tabWidth={s.tabWidth} separator={s.separator} />
      )}
    />
  );
}
