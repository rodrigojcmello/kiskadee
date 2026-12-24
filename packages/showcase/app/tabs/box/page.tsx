'use client';

import {
  componentScaleToSize,
  type TabsBoxIndicatorShape,
  type TabsTabWidth,
  tabsIndicatorShapesByVariant
} from '@kiskadee/core';
import { TabsBox } from '@kiskadee/react-components/tabs/box';
import { useTabsArtifactConfig } from '@kiskadee/react-components/tabs/config';
import { useState } from 'react';
import {
  ShowcaseBooleanControl,
  ShowcaseControlGrid,
  ShowcaseControlGroup,
  ShowcaseControlPanel,
  ShowcaseControlStack,
  ShowcaseSelectControl
} from '@/components/ShowcaseControls';
import {
  boxIndicatorShapeLabels,
  DEFAULT_TAB_SIZE,
  indicatorMotionStyleLabels,
  renderTabsSlots,
  type SeparatorChoice,
  springOptions,
  type TabsIndicatorMotionStyleControl,
  type TabsMode,
  TabsSeparatorControl,
  TabsShowcasePageShell,
  type TabsSizeControl,
  type TabsSpring,
  type TabsTabWidthControl,
  tabSizeOptions,
  tabWidthLabels,
  useTabsExampleSelection
} from '../ShowcaseTabs.shared';

export default function TabsBoxPage() {
  const { options: tabsArtifactOptions, tabsClassesMap } = useTabsArtifactConfig('box');
  const [mode, setMode] = useState<TabsMode>('animated');
  const [spring, setSpring] = useState<TabsSpring>('snappy');
  const [indicatorMotionStyle, setIndicatorMotionStyle] =
    useState<TabsIndicatorMotionStyleControl>('direct');
  const [indicatorShape, setIndicatorShape] = useState<TabsBoxIndicatorShape | 'default'>(
    'default'
  );
  const [tabWidth, setTabWidth] = useState<TabsTabWidthControl>('default');
  const [tabSize, setTabSize] = useState<TabsSizeControl>(DEFAULT_TAB_SIZE);
  const [separator, setSeparator] = useState<SeparatorChoice>('default');
  const schemaSeparator = tabsArtifactOptions.separator ?? false;
  const [selectedValue, setSelectedValue] = useTabsExampleSelection();

  const schemaTabWidth = tabsArtifactOptions.tabWidth ?? 'content';
  const schemaShape =
    tabsIndicatorShapesByVariant.box.find(
      (shape) => shape === tabsArtifactOptions.indicatorShape
    ) ?? 'square';
  const boxShapeOptions = [
    { value: 'default', label: `Schema Default (${boxIndicatorShapeLabels[schemaShape]})` },
    ...tabsIndicatorShapesByVariant.box.map((value) => ({
      value,
      label: boxIndicatorShapeLabels[value]
    }))
  ];
  const indicatorMotionStyleOptions = [
    { value: 'direct', label: indicatorMotionStyleLabels.direct },
    { value: 'stretch', label: indicatorMotionStyleLabels.stretch }
  ];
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
  const { tabs, contents } = renderTabsSlots(TabsBox, 'box');
  const tabsBoxControls = (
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
            label="Indicator Shape"
            options={boxShapeOptions}
            value={indicatorShape}
            onValueChange={(value) => setIndicatorShape(value as typeof indicatorShape)}
          />
          <ShowcaseSelectControl
            label="Tab Width"
            options={tabWidthOptions}
            value={tabWidth}
            onValueChange={(value) => setTabWidth(value as TabsTabWidthControl)}
          />
          {tabsClassesMap?.box?.e6 && (
            <TabsSeparatorControl
              value={separator}
              onChange={setSeparator}
              enabled={schemaSeparator}
            />
          )}
        </ShowcaseControlGrid>
      </ShowcaseControlGroup>
      <ShowcaseControlGroup title="Motion">
        <ShowcaseControlStack>
          <ShowcaseBooleanControl
            label="Animated"
            checked={mode === 'animated'}
            onCheckedChange={(checked) => setMode(checked ? 'animated' : 'static')}
          />
        </ShowcaseControlStack>
        {mode === 'animated' ? (
          <ShowcaseControlGrid>
            <ShowcaseSelectControl
              label="Spring"
              options={springOptions}
              value={spring}
              onValueChange={(value) => setSpring(value as TabsSpring)}
            />
            <ShowcaseSelectControl
              label="Motion Style"
              options={indicatorMotionStyleOptions}
              value={indicatorMotionStyle}
              onValueChange={(value) =>
                setIndicatorMotionStyle(value as TabsIndicatorMotionStyleControl)
              }
            />
          </ShowcaseControlGrid>
        ) : null}
      </ShowcaseControlGroup>
    </ShowcaseControlPanel>
  );

  return (
    <TabsShowcasePageShell
      activeVariant="box"
      title="Tabs / Box"
      description="Box exposes the indicator shape selector together with motion controls and tab width."
      controls={tabsBoxControls}
    >
      <TabsBox.Root
        value={selectedValue}
        onValueChange={setSelectedValue}
        activationMode="manual"
        size={componentScaleToSize(tabSize === 'preset' ? undefined : tabSize)}
        separator={separator === 'default' ? undefined : separator === 'show'}
        tabWidth={tabWidthProp}
        indicator={{
          motion: mode === 'animated' ? 'auto' : 'none',
          motionStyle: indicatorMotionStyle,
          shape: indicatorShape === 'default' ? undefined : indicatorShape
        }}
        spring={spring}
      >
        {tabs}
        {contents}
      </TabsBox.Root>
    </TabsShowcasePageShell>
  );
}
