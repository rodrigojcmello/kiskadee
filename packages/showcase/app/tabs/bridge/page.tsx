'use client';

import { TabsBridge } from '@kiskadee/react-components/tabs/bridge';
import { useTabsSettings } from '../TabsControls';
import { TabsExamples } from '../TabsExamples';

export default function TabsBridgePage() {
  const s = useTabsSettings('bridge');
  return (
    <TabsExamples
      variant="bridge"
      tabs={TabsBridge}
      settings={s}
      renderRoot={(props) => (
        <TabsBridge.Root {...props} tabWidth={s.tabWidth} lowerCurve={s.lowerCurve} />
      )}
    />
  );
}
