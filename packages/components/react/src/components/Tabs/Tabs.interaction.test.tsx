/** @vitest-environment jsdom */
import { stateActivator as cn } from '@kiskadee/core';
import { act, cleanup, fireEvent, render } from '@testing-library/react';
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

const variants = Object.entries({ TabsBox, TabsBridge, TabsDot, TabsLine, TabsSegmented });

it.each(
  variants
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
  act(() => profile!.focus());
  fireEvent.keyDown(profile!, { key: 'ArrowRight' });
  expect(document.activeElement).toBe(privacy);
  expect(privacy!.classList.contains('k-foc')).toBe(true);
  expect(privacy!.classList.contains(cn.selected)).toBe(false);
  expect(profile!.getAttribute('aria-selected')).toBe('true');
  expect(tree.getByRole('tabpanel').textContent).toBe('Details');
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(privacy!);
  expect(onChange.mock.calls).toEqual([['c']]);
  expect(privacy!.getAttribute('aria-selected')).toBe('true');
  expect(privacy!.classList.contains(cn.selected)).toBe(true);
  expect(privacy!.classList.contains('k-foc')).toBe(true);
  expect(profile!.classList.contains(cn.selected)).toBe(false);
  expect(tree.getByRole('tabpanel').textContent).toBe('Settings');
  expect(tree.getByRole('tabpanel').classList.contains('k-foc')).toBe(true);
});

it.each(variants)('%s projects status without moving focus or selecting a tab', (_, Tabs) => {
  const onChange = vi.fn();
  const tree = render(
    <KiskadeeContext.Provider value={context}>
      <Tabs.Root defaultValue="current" activationMode="automatic" onValueChange={onChange}>
        <Tabs.Bar aria-label="Previews">
          <Tabs.Tab value="hover" status="hover" label="Hover" />
          <Tabs.Tab value="pressed" status="pressed" label="Pressed" />
          <Tabs.Tab value="focus" status="focus" label="Focus" />
          <Tabs.Tab value="current" label="Current" />
          <Tabs.Tab value="locked" disabled status="focus" label="Locked" />
        </Tabs.Bar>
      </Tabs.Root>
    </KiskadeeContext.Provider>
  );
  const [hover, pressed, focus, current, locked] = tree.getAllByRole('tab');
  expect(hover!.classList.contains(cn.hover)).toBe(true);
  expect(pressed!.classList.contains(cn.pressed)).toBe(true);
  for (const token of [cn.focus, cn.focusVisible, cn.activator, 'k-foc']) {
    expect(focus!.classList.contains(token)).toBe(true);
  }
  expect(tree.container.querySelector('[status]')).toBeNull();
  expect(tree.container.contains(document.activeElement)).toBe(false);
  expect(current!.tabIndex).toBe(0);
  expect(focus!.tabIndex).toBe(-1);
  expect(focus!.getAttribute('aria-selected')).toBe('false');
  expect(locked!.classList.contains(cn.disabled)).toBe(true);
  expect(locked!.classList.contains(cn.focus)).toBe(false);
  expect(locked!.classList.contains(cn.focusVisible)).toBe(false);
  expect(onChange).not.toHaveBeenCalled();

  fireEvent.click(focus!);
  expect(onChange.mock.calls).toEqual([['focus']]);
  expect(focus!.classList.contains(cn.selected)).toBe(true);
  expect(focus!.classList.contains(cn.focusVisible)).toBe(true);
});
