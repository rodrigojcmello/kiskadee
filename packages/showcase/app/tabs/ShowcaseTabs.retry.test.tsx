/** @vitest-environment jsdom */
import {
  type ComponentClassMapScope,
  KiskadeeContext,
  type KiskadeeContextValue
} from '@kiskadee/react-components/resources';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import ShowcaseTabs from './ShowcaseTabs';
import { TabsShowcasePageShell } from './ShowcaseTabs.shared';

vi.mock('next/dynamic', () => ({ default: () => () => <div>Preset example</div> }));
vi.mock('next/navigation', () => ({ usePathname: () => '/tabs/line' }));
vi.mock('@kiskadee/react-components/icon', () => ({
  FamilyResolvedIcon: () => null,
  Icon: () => null
}));
vi.mock('@/utils/showcase-text-profiles', () => ({
  useShowcaseTextProfiles: () => ({ body: 'body-medium' })
}));
vi.mock('@/components/ShowcaseControls', () => ({
  ShowcaseRouteControls: () => null,
  ShowcaseSelectControl: () => null
}));

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

it.each([
  ['default', 'metadata'],
  ['default', 'core'],
  ['default', 'palette'],
  ['explicit', 'metadata'],
  ['explicit', 'core'],
  ['explicit', 'palette']
])('recovers the %s route from a %s error without remounting', async (route, failure) => {
  const attempts = { metadata: 0, core: 0, palette: 0 };
  const context: KiskadeeContextValue = {
    designSystem: `tabs-retry-${route}-${failure}`,
    segment: 'default',
    theme: 'light',
    classesMap: {},
    setDesignSystem() {},
    setSegment() {},
    setTheme() {},
    async loadComponentArtifact<T>(component: string) {
      if (component !== 'tabs') return { formatVersion: 3, component } as T;
      if (++attempts.metadata === 1 && failure === 'metadata') throw new Error('offline');
      return { formatVersion: 3, component, options: { variant: 'line' } } as T;
    },
    async loadComponentClassMap<T>(component: string, { kind }: ComponentClassMapScope) {
      if (component !== 'tabs') return { formatVersion: 3, component, classMap: {} } as T;
      if (++attempts[kind] === 1 && kind === failure) throw new Error('offline');
      return { formatVersion: 3, component, classMap: { line: { e1: {} } } } as T;
    }
  };
  const container = document.createElement('div');
  const root = createRoot(container);
  try {
    await act(async () =>
      root.render(
        <KiskadeeContext.Provider value={context}>
          {route === 'default' ? (
            <ShowcaseTabs />
          ) : (
            <TabsShowcasePageShell title="Tabs / Line" activeVariant="line">
              Line example
            </TabsShowcasePageShell>
          )}
        </KiskadeeContext.Provider>
      )
    );
    const retry = container.querySelector<HTMLButtonElement>('[role="alert"] button');
    expect(retry?.textContent).toBe('Retry');
    await act(async () => retry!.click());
    expect(container.querySelector('[role="alert"]')).toBeNull();
    expect(container.textContent).toContain(
      route === 'default' ? 'Preset example' : 'Line example'
    );
    expect(attempts).toEqual({
      metadata: failure === 'metadata' ? 2 : 1,
      core: failure === 'core' ? 2 : 1,
      palette: failure === 'palette' ? 2 : 1
    });
  } finally {
    act(() => root.unmount());
  }
});
