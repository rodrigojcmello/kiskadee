'use client';

import type { TabsTabWidth } from '@kiskadee/core';
import { componentScaleToSize } from '@kiskadee/core';
import { useTabsArtifactConfig } from '@kiskadee/react-components/tabs/config';
import { TabsSegmented } from '@kiskadee/react-components/tabs/segmented';
import { useState } from 'react';
import {
  ShowcaseControlGrid,
  ShowcaseControlGroup,
  ShowcaseControlPanel,
  ShowcaseSelectControl
} from '@/components/ShowcaseControls';
import {
  DEFAULT_TAB_SIZE,
  renderTabsSlots,
  type SeparatorChoice,
  TabsSeparatorControl,
  TabsShowcasePageShell,
  type TabsSizeControl,
  type TabsTabWidthControl,
  tabSizeOptions,
  tabWidthLabels,
  useTabsExampleSelection
} from '../ShowcaseTabs.shared';

export default function TabsSegmentedPage() {
  const { options: tabsArtifactOptions, tabsClassesMap } = useTabsArtifactConfig('segmented');
  const [tabWidth, setTabWidth] = useState<TabsTabWidthControl>('default');
  const [tabSize, setTabSize] = useState<TabsSizeControl>(DEFAULT_TAB_SIZE);
  const [separator, setSeparator] = useState<SeparatorChoice>('default');
  const schemaSeparator = tabsArtifactOptions.separator ?? true;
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
  const tabWidthProp: TabsTabWidth | undefined = tabWidth === 'default' ? undefined : tabWidth;
  const { tabs, contents } = renderTabsSlots(TabsSegmented, 'segmented');
  const tabsSegmentedControls = (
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
          {tabsClassesMap?.segmented?.e6 && (
            <TabsSeparatorControl
              value={separator}
              onChange={setSeparator}
              enabled={schemaSeparator}
            />
          )}
        </ShowcaseControlGrid>
      </ShowcaseControlGroup>
    </ShowcaseControlPanel>
  );

  return (
    <TabsShowcasePageShell
      activeVariant="segmented"
      title="Tabs / Segmented"
      description="Compare width and separator defaults with local overrides."
      controls={tabsSegmentedControls}
    >
      <TabsSegmented.Root
        value={selectedValue}
        onValueChange={setSelectedValue}
        activationMode="manual"
        size={componentScaleToSize(tabSize === 'preset' ? undefined : tabSize)}
        separator={separator === 'default' ? undefined : separator === 'show'}
        tabWidth={tabWidthProp}
      >
        {tabs}
        {contents}
      </TabsSegmented.Root>
    </TabsShowcasePageShell>
  );
}
