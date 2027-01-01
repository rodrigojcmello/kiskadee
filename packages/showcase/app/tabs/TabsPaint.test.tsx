/** @vitest-environment jsdom */
import { stateActivator as state } from '@kiskadee/core';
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
  const select = ({
    label,
    value,
    disabled,
    options,
    onValueChange
  }: {
    label: string;
    value: string;
    disabled?: boolean;
    options: { value: string; label: string }[];
    onValueChange: (value: string) => void;
  }) => (
    <select
      aria-label={label}
      value={value}
      disabled={disabled}
      onChange={(event) => onValueChange(event.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
  return {
    ShowcaseRouteControls: group,
    ShowcaseControlGroup: group,
    ShowcaseControlPanel: group,
    ShowcaseSelectControl: select,
    ShowcaseContentSelectControl: select,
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

it('keeps the inert state comparison independent of the live tab selection', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  try {
    await act(async () =>
      root.render(
        <KiskadeeContext.Provider value={context}>
          <TabsLayout>
            <Line />
          </TabsLayout>
        </KiskadeeContext.Provider>
      )
    );
    const preview = host.querySelector('[aria-labelledby="tabs-states-title"] [role=img]');
    expect(preview?.getAttribute('aria-label')).toBeTruthy();
    const tabs = preview!.querySelectorAll<HTMLButtonElement>('[inert] [role=tab]');
    expect(tabs).toHaveLength(6);
    const [, hover, pressed, focus, selected, disabled] = tabs;
    expect(hover!.classList.contains(state.hover)).toBe(true);
    expect(pressed!.classList.contains(state.pressed)).toBe(true);
    expect(focus!.classList.contains(state.focusVisible)).toBe(true);
    expect(focus!.getAttribute('aria-selected')).toBe('false');
    expect(disabled!.disabled).toBe(true);

    const live = host.querySelectorAll<HTMLButtonElement>(
      '[aria-label="Asset library"] [role=tab]'
    );
    await act(async () => live[1]!.click());
    expect(live[1]!.getAttribute('aria-selected')).toBe('true');
    expect(selected!.getAttribute('aria-selected')).toBe('true');
    expect(focus!.classList.contains(state.focusVisible)).toBe(true);

    const target = host.querySelector<HTMLSelectElement>('select[aria-label="Focus target"]')!;
    expect(target.value).toBe('focus');
    const choose = async (value: string) => {
      target.value = value;
      await act(async () => {
        target.dispatchEvent(new Event('change', { bubbles: true }));
      });
    };
    await choose('selected');
    expect(focus!.classList.contains(state.focusVisible)).toBe(false);
    expect(selected!.classList.contains(state.focusVisible)).toBe(true);
    expect(selected!.textContent).toBe('Focus + Selected');
    expect(selected!.getAttribute('aria-selected')).toBe('true');
    expect(live[1]!.getAttribute('aria-selected')).toBe('true');
    await choose('focus');
    expect(focus!.classList.contains(state.focusVisible)).toBe(true);
    expect(selected!.classList.contains(state.focusVisible)).toBe(false);
    expect(selected!.textContent).toBe('Selected');
    expect(selected!.getAttribute('aria-selected')).toBe('true');
  } finally {
    act(() => root.unmount());
  }
});

it('scopes emphasis to the file library and keeps its selection when choosing or resetting defaults', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const palette = { s: { neutral: { m: 'medium', l: 'low' } } };
  const trigger = { c: { s: palette, v: palette } };
  const scoped = {
    ...context,
    classesMap: { ...context.classesMap, tabs: { segmented: { e2: trigger, e5: trigger } } }
  };
  try {
    await act(async () =>
      root.render(
        <KiskadeeContext.Provider value={scoped}>
          <TabsLayout>
            <Segmented />
          </TabsLayout>
        </KiskadeeContext.Provider>
      )
    );
    const items = host.querySelectorAll('[role=tab]');
    expect(host.querySelector('#tabs-sizes-title')).toBeTruthy();
    expect(host.querySelector('[inert] [role=tab]')).toBeTruthy();
    expect(host.querySelectorAll('[role=tab].medium')).toHaveLength(items.length);
    const shared = host.querySelectorAll<HTMLButtonElement>(
      '[aria-label="Asset library"] [role=tab]'
    )[1]!;
    await act(() => shared.click());
    const preview = host.querySelector<HTMLSelectElement>('select[aria-label="Emphasis"]')!;
    expect(host.querySelectorAll('select[aria-label="Emphasis"]')).toHaveLength(1);
    expect(host.querySelector('select[aria-label="Size"]')).toBeNull();
    expect(preview.disabled).toBe(false);
    expect(preview.value).toBe('medium');
    const choose = (value: string) =>
      act(() => {
        preview.value = value;
        preview.dispatchEvent(new Event('change', { bubbles: true }));
      });
    expect(Array.from(preview.options, (option) => option.value)).toEqual(['low', 'medium']);
    await choose('low');
    expect(shared.classList.contains('low')).toBe(true);
    expect(host.querySelectorAll('[role=tab].low')).toHaveLength(
      host.querySelectorAll('[aria-label="Asset library"] [role=tab]').length
    );
    await choose('medium');
    expect(host.querySelectorAll('[role=tab].medium')).toHaveLength(items.length);
    expect(shared.getAttribute('aria-selected')).toBe('true');
    await choose('low');
    const reset = Array.from(host.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Reset tab settings')
    );
    await act(() => reset!.click());
    expect(preview.value).toBe('medium');
    expect(shared.getAttribute('aria-selected')).toBe('true');
    expect(host.querySelectorAll('[role=tab].medium')).toHaveLength(items.length);
  } finally {
    act(() => root.unmount());
  }
});

it('keeps the Fluent Bridge panel joined to the preview selection on both surfaces', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const levels = { s: { neutral: { m: 'medium', l: 'low' } } };
  const trigger = { c: { s: levels, v: levels } };
  const panel = {
    s: { s: { primary: { hh: 'strong' }, primaryComplementary: { m: 'soft' } } },
    v: { s: { primaryComplementary: { m: 'inverse', l: 'pale' } } }
  };
  const scoped = {
    ...context,
    designSystem: 'fluent-2-microsoft',
    classesMap: {
      ...context.classesMap,
      container: { e1: { c: panel } },
      tabs: { bridge: { e2: trigger, e5: trigger } }
    }
  };
  try {
    const render = (surface: 'onSubtle' | 'onVivid') =>
      act(() =>
        root.render(
          <KiskadeeContext.Provider value={scoped}>
            <SurfaceContextProvider value={surface}>
              <TabsLayout>
                <Bridge />
              </TabsLayout>
            </SurfaceContextProvider>
          </KiskadeeContext.Provider>
        )
      );
    const panels = (paint: string) => host.querySelectorAll(`.${paint} [role=tabpanel]`);
    await render('onSubtle');
    const total = host.querySelectorAll('[role=tabpanel]').length;
    expect(panels('strong')).toHaveLength(total);
    const select = host.querySelector<HTMLSelectElement>('[aria-label="Emphasis"]')!;
    await act(() => {
      select.value = 'low';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    const local = panels('soft').length;
    expect(local).toBeGreaterThan(0);
    expect(local).toBeLessThan(total);
    await render('onVivid');
    expect(panels('pale')).toHaveLength(local);
    expect(panels('inverse')).toHaveLength(total - local);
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
    const preview = host.querySelector<HTMLSelectElement>('select[aria-label="Emphasis"]')!;
    expect(preview.disabled).toBe(true);
    expect(preview.value).toBe('medium');
    expect(host.querySelector('select[aria-label="Size"]')).toBeNull();
    const comparison = host.querySelector('section[aria-labelledby="tabs-sizes-title"]')!;
    expect(
      Array.from(comparison.querySelectorAll('[role=tablist]'), (bar) =>
        bar.getAttribute('aria-label')
      )
    ).toEqual(['Small tabs', 'Medium tabs']);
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
