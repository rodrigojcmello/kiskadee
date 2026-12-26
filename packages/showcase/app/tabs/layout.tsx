import type { ReactNode } from 'react';
import { TabsExampleSelection } from './ShowcaseTabs.shared';
import { TabsSettingsProvider } from './TabsControls';

export const metadata = { title: 'Tabs · Kiskadee Showcase' };

export default function TabsLayout({ children }: { children: ReactNode }) {
  return (
    <TabsSettingsProvider>
      <TabsExampleSelection>{children}</TabsExampleSelection>
    </TabsSettingsProvider>
  );
}
