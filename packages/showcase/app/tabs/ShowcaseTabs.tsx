'use client';
import { useTabsArtifactConfig } from '@kiskadee/react-components/tabs/config';
import dynamic from 'next/dynamic';
import { preferredTabsVariant } from './preferred-tabs-variant';
import { TabsShowcasePageShell } from './ShowcaseTabs.shared';

const examples = {
  line: dynamic(() => import('./line/page')),
  box: dynamic(() => import('./box/page')),
  dot: dynamic(() => import('./dot/page')),
  segmented: dynamic(() => import('./segmented/page')),
  bridge: dynamic(() => import('./bridge/page'))
};

export default function ShowcaseTabs() {
  const { options, tabsClassesMap, pending, error } = useTabsArtifactConfig();
  const variant = preferredTabsVariant(options.variant, tabsClassesMap);
  if (pending || error || !variant) return <TabsShowcasePageShell title="Tabs" />;
  const Example = examples[variant];
  return <Example />;
}
