'use client';

import { TabsLine } from '@kiskadee/react-components/tabs/line';
import { useTabsSettings } from '../TabsControls';
import { TabsExamples } from '../TabsExamples';

export default function TabsLinePage() {
  const s = useTabsSettings('line');
  return (
    <TabsExamples
      variant="line"
      tabs={TabsLine}
      settings={s}
      renderRoot={(props) => (
        <TabsLine.Root
          {...props}
          tabWidth={s.tabWidth}
          indicator={{
            motion: s.motion,
            motionStyle: s.motionStyle,
            position: s.position,
            shape: s.lineShape,
            width: s.lineWidth
          }}
          spring={s.spring}
        />
      )}
    />
  );
}
