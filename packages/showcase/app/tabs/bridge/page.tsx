'use client';

import type { TabsBridgeLowerCurve, TabsTabWidth } from '@kiskadee/core';
import { componentScaleToSize } from '@kiskadee/core';
import { TabsBridge } from '@kiskadee/react-components/tabs/bridge';
import { useTabsArtifactConfig } from '@kiskadee/react-components/tabs/config';
import { useState } from 'react';
import {
  ShowcaseControlGrid,
  ShowcaseControlGroup,
  ShowcaseControlPanel,
  ShowcaseSelectControl
} from '@/components/ShowcaseControls';
import {
  bridgeLowerCurveLabels,
  DEFAULT_TAB_SIZE,
  renderTabsSlots,
  TabsShowcasePageShell,
  type TabsSizeControl,
  type TabsTabWidthControl,
  tabSizeOptions,
  tabWidthLabels,
  useTabsExampleSelection
} from '../ShowcaseTabs.shared';

export default function TabsBridgePage() {
  const { options: tabsArtifactOptions } = useTabsArtifactConfig('bridge');
  const [tabWidth, setTabWidth] = useState<TabsTabWidthControl>('default');
  const [tabSize, setTabSize] = useState<TabsSizeControl>(DEFAULT_TAB_SIZE);
  const [bridgeLowerCurve, setBridgeLowerCurve] = useState<TabsBridgeLowerCurve | 'default'>(
    'default'
  );
  const [selectedValue, setSelectedValue] = useTabsExampleSelection();

  const schemaTabWidth = tabsArtifactOptions.tabWidth ?? 'content';
  const tabWidthOptions = [
    {
      value: 'default',
      label: `Schema Default (${tabWidthLabels[schemaTabWidth]})`
    },
    { value: 'content', label: tabWidthLabels.content },
    { value: 'fixed', label: tabWidthLabels.fixed },
    { value: 'adaptive', label: tabWidthLabels.adaptive },
    { value: 'distributed', label: tabWidthLabels.distributed }
  ];
  const bridgeLowerCurveOptions = [
    {
      value: 'default',
      label: `Schema Default (${bridgeLowerCurveLabels[tabsArtifactOptions.lowerCurve ?? 'curved']})`
    },
    { value: 'curved', label: bridgeLowerCurveLabels.curved },
    { value: 'flush-start', label: bridgeLowerCurveLabels['flush-start'] },
    { value: 'flush-end', label: bridgeLowerCurveLabels['flush-end'] },
    { value: 'flush-both', label: bridgeLowerCurveLabels['flush-both'] },
    { value: 'flush-all', label: bridgeLowerCurveLabels['flush-all'] }
  ];

  const tabWidthProp: TabsTabWidth | undefined = tabWidth === 'default' ? undefined : tabWidth;
  const { tabs, contents } = renderTabsSlots(TabsBridge, 'bridge');
  const tabsBridgeControls = (
    <ShowcaseControlPanel>
      <ShowcaseControlGroup title="Layout">
        <ShowcaseControlGrid>
          <ShowcaseSelectControl
            label="Size"
            options={tabSizeOptions}
            value={tabSize}
            onValueChange={(value) => setTabSize(value as TabsSizeControl)}
          />
          <ShowcaseSelectControl
            label="Tab Width"
            options={tabWidthOptions}
            value={tabWidth}
            onValueChange={(value) => setTabWidth(value as TabsTabWidthControl)}
          />
          <ShowcaseSelectControl
            label="Lower Curve"
            options={bridgeLowerCurveOptions}
            value={bridgeLowerCurve}
            onValueChange={(value) => setBridgeLowerCurve(value as typeof bridgeLowerCurve)}
          />
        </ShowcaseControlGrid>
      </ShowcaseControlGroup>
    </ShowcaseControlPanel>
  );

  return (
    <TabsShowcasePageShell
      activeVariant="bridge"
      title="Tabs / Bridge"
      description="Bridge exposes only its structural controls: tab width and the bridge-only `lowerCurve`."
      controls={tabsBridgeControls}
    >
      <TabsBridge.Root
        value={selectedValue}
        onValueChange={setSelectedValue}
        activationMode="manual"
        size={componentScaleToSize(tabSize === 'preset' ? undefined : tabSize)}
        tabWidth={tabWidthProp}
        lowerCurve={bridgeLowerCurve === 'default' ? undefined : bridgeLowerCurve}
      >
        {tabs}
        {contents}
      </TabsBridge.Root>
    </TabsShowcasePageShell>
  );
}
