/** @vitest-environment jsdom */
import { stateActivator as cn } from '@kiskadee/core';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  KiskadeeContext,
  type KiskadeeContextValue
} from '../../shared/contexts/KiskadeeContext.tsx';
import { TabsBox, TabsBridge, TabsDot, TabsLine, TabsSegmented } from './index.ts';

afterEach(cleanup);
const context: KiskadeeContextValue = {
  designSystem: 'test',
  segment: 'default',
  theme: 'light',
  setSegment() {},
  setTheme() {},
  setDesignSystem() {},
  classesMap: { tabs: {} },
  componentArtifacts: { tabs: { formatVersion: 3, component: 'tabs' } }
};

it.each(
  Object.entries({ TabsBox, TabsBridge, TabsDot, TabsLine, TabsSegmented })
)('%s shares effective selection, disabled paint and focus with Headless', (_, Tabs) => {
  const onChange = vi.fn();
  const tree = render(
    <KiskadeeContext.Provider value={context}>
      <Tabs.Root onValueChange={onChange}>
        <Tabs.Bar aria-label="Account">
          <Tabs.Tab value="a" disabled label="Locked" />
          <Tabs.Tab value="b" label="Profile" />
          <Tabs.Tab value="c" label="Privacy" />
        </Tabs.Bar>
        <Tabs.Content value="b">Details</Tabs.Content>
        <Tabs.Content value="c">Settings</Tabs.Content>
      </Tabs.Root>
    </KiskadeeContext.Provider>
  );
  const [locked, profile, privacy] = tree.getAllByRole('tab');
  expect(locked!.classList.contains(cn.disabled)).toBe(true);
  expect(locked!.classList.contains(cn.nativeInteraction)).toBe(false);
  expect(profile!.classList.contains(cn.selected)).toBe(true);
  expect(tree.getByRole('tablist', { name: 'Account' })).toBeTruthy();
  expect(tree.getByRole('tabpanel').textContent).toBe('Details');
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(privacy!);
  expect(onChange.mock.calls).toEqual([['c']]);
  expect(privacy!.getAttribute('aria-selected')).toBe('true');
  expect(privacy!.classList.contains(cn.selected)).toBe(true);
  expect(profile!.classList.contains(cn.selected)).toBe(false);
  expect(tree.getByRole('tabpanel').textContent).toBe('Settings');
});
