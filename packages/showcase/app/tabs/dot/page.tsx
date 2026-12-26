'use client';

import { TabsDot } from '@kiskadee/react-components/tabs/dot';
import { useTabsSettings } from '../TabsControls';
import { TabsExamples } from '../TabsExamples';

export default function TabsDotPage() {
  const s = useTabsSettings('dot');
  return (
    <TabsExamples
      variant="dot"
      tabs={TabsDot}
      settings={s}
      renderRoot={(props) => (
        <TabsDot.Root
          {...props}
          tabWidth={s.tabWidth}
          indicator={{ motion: s.motion, position: s.position }}
        />
      )}
    />
  );
}
