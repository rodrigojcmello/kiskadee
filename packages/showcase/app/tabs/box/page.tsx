'use client';

import { TabsBox } from '@kiskadee/react-components/tabs/box';
import { useTabsSettings } from '../TabsControls';
import { TabsExamples } from '../TabsExamples';

export default function TabsBoxPage() {
  const s = useTabsSettings('box');
  return (
    <TabsExamples
      variant="box"
      tabs={TabsBox}
      settings={s}
      renderRoot={(props) => (
        <TabsBox.Root
          {...props}
          tabWidth={s.tabWidth}
          separator={s.separator}
          indicator={{ motion: s.motion, motionStyle: s.motionStyle, shape: s.boxShape }}
          spring={s.spring}
        />
      )}
    />
  );
}
