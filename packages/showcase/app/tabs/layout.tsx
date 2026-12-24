import type { ReactNode } from 'react';
import { TabsExampleSelection } from './ShowcaseTabs.shared';

export default function TabsLayout({ children }: { children: ReactNode }) {
  return <TabsExampleSelection>{children}</TabsExampleSelection>;
}
