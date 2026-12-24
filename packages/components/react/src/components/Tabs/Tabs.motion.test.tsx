/** @vitest-environment jsdom */
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  KiskadeeContext,
  type KiskadeeContextValue
} from '../../shared/contexts/KiskadeeContext.tsx';
import { TabsBox, TabsDot, TabsLine } from './index.ts';
import { useResolvedTabsLineRootState } from './line/Tabs.line.root-state.tsx';
import { tabsLineStructural } from './line/Tabs.line.structural.ts';
import { createMotionBar } from './Tabs.motion-bar.tsx';
import { createTabsComponent } from './Tabs.runtime.tsx';
import type { TabsLineRootProps } from './Tabs.types.ts';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
const context: KiskadeeContextValue = {
  designSystem: 'test',
  segment: 'default',
  theme: 'light',
  setSegment() {},
  setTheme() {},
  setDesignSystem() {},
  classesMap: { tabs: {} },
  componentArtifacts: { tabs: { component: 'tabs', formatVersion: 3 } }
};

it.each(
  Object.entries({ TabsLine, TabsDot, TabsBox })
)('%s keeps trigger nodes and focus when switching renderer', async (_, Tabs) => {
  const view = (motion: 'auto' | 'none') => (
    <KiskadeeContext.Provider value={context}>
      <Tabs.Root defaultValue={'a"b'} indicator={{ motion }}>
        <Tabs.Bar aria-label="Example">
          <Tabs.Tab value={'a"b'} label="First" />
          <Tabs.Tab value="other" label="Second" />
        </Tabs.Bar>
      </Tabs.Root>
    </KiskadeeContext.Provider>
  );
  const tree = render(view('none'));
  const [a, b] = tree.getAllByRole('tab');
  act(() => a!.focus());
  tree.rerender(view('auto'));
  await waitFor(() => expect(tree.getByRole('tablist').classList.contains('k-tab-m')).toBe(true));
  expect(document.activeElement).toBe(a);
  expect(a!.isConnected).toBe(true);
  fireEvent.click(b!);
  expect(b!.getAttribute('aria-selected')).toBe('true');
  tree.rerender(view('none'));
  expect(tree.getByRole('tablist').classList.contains('k-tab-m')).toBe(false);
  expect(tree.getAllByRole('tab')[1]).toBe(b);
});

it('gates motion, shares pending loads, keeps the static path on failure and retries', async () => {
  const media = Object.assign(new EventTarget(), { matches: true });
  vi.stubGlobal('matchMedia', () => media);
  const report = vi.spyOn(console, 'error').mockImplementation(() => {});
  const load = vi
    .fn(async () => ({ default: () => <span data-testid="loaded" /> }))
    .mockRejectedValueOnce(new Error('missing module'));
  const Tabs = createTabsComponent<TabsLineRootProps>({
    displayName: 'TestLine',
    structural: tabsLineStructural,
    BarComponent: createMotionBar(load),
    useResolvedRootState: useResolvedTabsLineRootState
  });
  const tree = render(
    <KiskadeeContext.Provider value={context}>
      {[1, 2].map((i) => (
        <Tabs.Root key={i} defaultValue="a" indicator={{ motion: 'auto' }}>
          <Tabs.Bar>
            <Tabs.Tab value="a" label="First" />
          </Tabs.Bar>
        </Tabs.Root>
      ))}
    </KiskadeeContext.Provider>
  );
  const prefer = async (reduced: boolean) =>
    act(async () => {
      media.matches = reduced;
      media.dispatchEvent(new Event('change'));
    });
  expect(load).not.toHaveBeenCalled();
  await prefer(false);
  expect(load).toHaveBeenCalledTimes(1);
  expect(report).toHaveBeenCalledWith(
    expect.stringContaining('optional module'),
    expect.any(Error)
  );
  expect(tree.container.querySelectorAll('[data-visible=true]')).toHaveLength(2);
  await prefer(true);
  await prefer(false);
  expect(load).toHaveBeenCalledTimes(2);
  expect(tree.getAllByTestId('loaded')).toHaveLength(2);
  await prefer(true);
  expect(tree.queryAllByTestId('loaded')).toHaveLength(0);
  await prefer(false);
  expect(load).toHaveBeenCalledTimes(2);
});
