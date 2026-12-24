/** @vitest-environment jsdom */
import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import {
  KiskadeeContext,
  type KiskadeeContextValue
} from '../../shared/contexts/KiskadeeContext.tsx';
import { TabsBridge, TabsSegmented } from './index.ts';
import { resolveTabsOptions } from './useTabsArtifactConfig.ts';

afterEach(cleanup);
const tabs = {
  component: 'tabs',
  formatVersion: 3,
  options: {
    variant: 'line',
    indicatorWidth: 'content',
    tabWidth: 'adaptive',
    indicatorShape: 'roundedClip'
  },
  variants: {
    segmented: { options: { separator: false, tabWidth: 'fixed' } },
    bridge: { options: { lowerCurve: 'flush-all' } }
  }
} as const;
const context: KiskadeeContextValue = {
  designSystem: 'test',
  segment: 'default',
  theme: 'light',
  setSegment() {},
  setTheme() {},
  setDesignSystem() {},
  classesMap: { tabs: { segmented: { e6: { d: 'separator' } } } },
  componentArtifacts: { tabs }
};

it('keeps root preferences and filters unrelated values when reading local options', () => {
  expect(resolveTabsOptions(tabs)).toEqual(tabs.options);
  expect(resolveTabsOptions(tabs, 'segmented')).toEqual({
    variant: 'line',
    separator: false,
    tabWidth: 'fixed'
  });
  expect(resolveTabsOptions(tabs, 'box')).toEqual({ variant: 'line', tabWidth: 'adaptive' });
  expect(
    resolveTabsOptions({ component: 'tabs', options: { separator: false } }, 'segmented').separator
  ).toBe(false);
});

it('preserves local false and allows a per-instance override without losing the divider recipe', () => {
  const tree = (override?: boolean) => (
    <KiskadeeContext.Provider value={context}>
      <TabsSegmented.Root separator={override} tabWidth={override ? 'content' : undefined}>
        <TabsSegmented.Bar>
          <TabsSegmented.Tab value="a" label="A" />
          <TabsSegmented.Tab value="b" label="B" />
        </TabsSegmented.Bar>
      </TabsSegmented.Root>
    </KiskadeeContext.Provider>
  );
  const result = render(tree());
  expect(result.container.querySelector('.separator')).toBeNull();
  expect(result.getAllByRole('tab')[0]!.classList.contains('k-tab-e2a')).toBe(true);
  result.rerender(tree(true));
  expect(result.container.querySelectorAll('.separator')).toHaveLength(1);
  expect(result.getAllByRole('tab')[0]!.classList.contains('k-tab-e2a')).toBe(false);
  result.rerender(tree());
  expect(result.container.querySelector('.separator')).toBeNull();
});

it('uses the published Bridge curve until the instance overrides it', () => {
  const tree = (override?: 'curved') => (
    <KiskadeeContext.Provider value={context}>
      <TabsBridge.Root lowerCurve={override}>
        <TabsBridge.Bar>
          <TabsBridge.Tab value="a" label="A" />
        </TabsBridge.Bar>
      </TabsBridge.Root>
    </KiskadeeContext.Provider>
  );
  const result = render(tree());
  expect(result.container.querySelector('.k-tab-e1b-a')).toBeTruthy();
  result.rerender(tree('curved'));
  expect(result.container.querySelector('.k-tab-e1b-a')).toBeNull();
});
