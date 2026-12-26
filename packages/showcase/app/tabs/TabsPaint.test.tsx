/** @vitest-environment jsdom */
import {
  KiskadeeContext,
  type KiskadeeContextValue,
  SurfaceContextProvider
} from '@kiskadee/react-components/resources';
import { act, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import Box from './box/page';
import Bridge from './bridge/page';
import Dot from './dot/page';
import TabsLayout from './layout';
import Line from './line/page';
import Segmented from './segmented/page';

vi.mock('next/navigation', () => ({ usePathname: () => '/tabs/line' }));
vi.mock('next/image', () => ({ default: () => null }));
vi.mock('@kiskadee/react-components/icon', () => ({
  Icon: () => null,
  FamilyResolvedIcon: () => null
}));
vi.mock('@/utils/showcase-text-profiles', () => ({
  useShowcaseTextProfiles: () => ({ body: 'body-medium' })
}));
vi.mock('@/components/ShowcaseBackground/ShowcaseExampleCard', () => ({
  ShowcaseExampleCard: ({ children }: { children: ReactNode }) => children
}));
vi.mock('@/components/ShowcaseControls', () => {
  const group = ({ children }: { children: ReactNode }) => children;
  return {
    ShowcaseRouteControls: group,
    ShowcaseControlGroup: group,
    ShowcaseControlPanel: group,
    ShowcaseSelectControl: () => null,
    ShowcaseSegmentedControl: () => null,
    ShowcaseBooleanControl: ({
      label,
      onCheckedChange
    }: {
      label: string;
      onCheckedChange: (value: boolean) => void;
    }) =>
      label === 'Alt' ? (
        <button type="button" onClick={() => onCheckedChange(true)}>
          Alt
        </button>
      ) : null
  };
});

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const surfaces = { s: { neutral: { m: 'standard' } }, a: { neutral: { m: 'alternative' } } };
const element = { c: { s: surfaces, v: surfaces } };
const variants = { line: Line, dot: Dot, box: Box, segmented: Segmented, bridge: Bridge };
const border = (on: string) => ({ on, off: '', adaptive: false });
const tile = {
  c: {
    s: { s: { primary: { h: 'high' }, neutral: { ll: 'plain' } } },
    v: { s: { primary: { m: 'medium' }, neutral: { ll: 'plain' } } }
  },
  b: {
    s: { s: { primary: { h: border('high-border') } } },
    v: { s: { primary: { m: border('medium-border') } } }
  }
};
const context: KiskadeeContextValue = {
  designSystem: 'test',
  segment: 'default',
  theme: 'light',
  setSegment() {},
  setDesignSystem() {},
  setTheme() {},
  classesMap: {
    card: { e1: tile },
    tabs: Object.fromEntries(
      Object.keys(variants).map((key) => [key, { e2: element, e5: element }])
    )
  },
  componentArtifacts: {
    tabs: {
      component: 'tabs',
      formatVersion: 3,
      options: { variant: 'line' },
      sizeSupport: { sizes: ['md:1', 'sm:1'] }
    },
    card: {
      component: 'card',
      formatVersion: 3,
      capabilities: {
        colorVariants: {
          standard: {
            'default.light': {
              onSubtle: { primary: ['high'], neutral: ['lowest'] },
              onVivid: { primary: ['medium'], neutral: ['lowest'] }
            }
          }
        }
      }
    }
  }
};

it('keeps the active link painted when the surrounding surface changes', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  try {
    for (const [surface, paint] of [
      ['onSubtle', 'high'],
      ['onVivid', 'medium']
    ] as const) {
      await act(async () =>
        root.render(
          <KiskadeeContext.Provider value={context}>
            <SurfaceContextProvider value={surface}>
              <TabsLayout>
                <Line />
              </TabsLayout>
            </SurfaceContextProvider>
          </KiskadeeContext.Provider>
        )
      );
      const current = host.querySelector('a[aria-current="page"]');
      expect(current?.getAttribute('href')).toBe('/tabs/line');
      expect(current?.querySelector(`.${paint}.${paint}-border`)).toBeTruthy();
      expect(host.querySelector('a[href="/tabs/box"] .plain')).toBeTruthy();
    }
  } finally {
    act(() => root.unmount());
  }
});

it.each(
  Object.entries(variants)
)('applies published Alt to all %s examples including Sizes', async (_, Page) => {
  const host = document.createElement('div');
  const root = createRoot(host);
  try {
    await act(async () =>
      root.render(
        <KiskadeeContext.Provider value={context}>
          <TabsLayout>
            <Page />
          </TabsLayout>
        </KiskadeeContext.Provider>
      )
    );
    const items = host.querySelectorAll('[role=tab]');
    expect(items.length).toBeGreaterThan(0);
    expect(host.querySelector('#tabs-sizes-title')).toBeTruthy();
    expect(host.querySelectorAll('[role=tab].standard')).toHaveLength(items.length);
    const toggle = Array.from(host.querySelectorAll('button')).find(
      (el) => el.textContent === 'Alt'
    );
    expect(toggle).toBeTruthy();
    await act(async () => toggle!.click());
    expect(host.querySelectorAll('[role=tab].alternative')).toHaveLength(items.length);
  } finally {
    act(() => root.unmount());
  }
});
