/** @vitest-environment jsdom */
import type { TabsVariant } from '@kiskadee/core';
import { act, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import { TabsSettingsProvider, useTabsSettings } from './TabsControls';

vi.mock('@kiskadee/react-components/resources', () => ({
  useSurfaceContext: () => 'onSubtle',
  useComponentMetadata: () => ({
    sizeSupport: {
      variants: {
        line: { sizes: ['md:1', 'sm:1'] },
        box: { sizes: ['sm:1', 'md:1'] },
        dot: { sizes: ['lg:1', 'md:1'] }
      }
    }
  })
}));
vi.mock('@kiskadee/react-components/tabs/config', () => ({
  useTabsArtifactConfig: () => ({
    options: { tabWidth: 'content' },
    tabsClassesMap: {
      line: { e2: { c: { s: { a: { neutral: { m: 'alt' } } } } } },
      box: { e6: {} },
      bridge: { e2: { c: { s: { s: { neutral: { l: 'soft' } } } } } },
      segmented: { e2: { c: { s: { s: { neutral: { m: 'standard', l: 'soft' } } } } } }
    }
  })
}));
vi.mock('@/components/ShowcaseControls', () => {
  const group = ({ children }: { children: ReactNode }) => children;
  return {
    ShowcaseControlGroup: group,
    ShowcaseControlPanel: group,
    ShowcaseSegmentedControl: () => null,
    ShowcaseBooleanControl: ({
      label,
      checked,
      onCheckedChange
    }: {
      label: string;
      checked: boolean;
      onCheckedChange: (value: boolean) => void;
    }) => (
      <input
        type="checkbox"
        aria-label={label}
        checked={checked}
        onChange={() => onCheckedChange(!checked)}
      />
    ),
    ShowcaseSelectControl: ({
      label,
      options,
      value,
      onValueChange
    }: {
      label: string;
      options: { value: string }[];
      value: string;
      onValueChange: (value: string) => void;
    }) => (
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      >
        {options.map((item) => (
          <option key={item.value}>{item.value}</option>
        ))}
      </select>
    )
  };
});

function Preview({ variant }: { variant: TabsVariant }) {
  const { controls, ...props } = useTabsSettings(variant);
  return (
    <>
      {controls}
      <output>{JSON.stringify(props)}</output>
    </>
  );
}

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

it('carries compatible overrides between remounted examples and resets to preset defaults', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const navigate = (variant: TabsVariant) =>
    act(() =>
      root.render(
        <TabsSettingsProvider>
          <Preview key={variant} variant={variant} />
        </TabsSettingsProvider>
      )
    );
  const props = () => JSON.parse(host.querySelector('output')!.textContent!);
  const select = (name: string, value: string) => {
    const input = host.querySelector<HTMLSelectElement>(`[aria-label="${name}"]`)!;
    input.value = value;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  try {
    await navigate('line');
    const defaults = props();
    expect(defaults.tabWidth).toBeUndefined();
    expect(defaults.sizes).toEqual([
      { value: 'sm', label: 'Small' },
      { value: 'md', label: 'Medium' }
    ]);
    await act(() => {
      select('Tab width', 'fixed');
      select('Indicator shape', 'roundedClip');
      select('Size', 'sm');
      host.querySelector<HTMLInputElement>('[aria-label="Alt"]')!.click();
    });
    await navigate('box');
    expect(props()).toMatchObject({ size: 'sm', tabWidth: 'fixed' });
    expect(props().boxShape).toBeUndefined();
    expect(props().intent).toBeUndefined();
    expect(host.querySelector('[aria-label="Alt"]')).toBeNull();
    await navigate('segmented');
    const emphasis = () => host.querySelector<HTMLSelectElement>('[aria-label="Emphasis"]');
    expect(Array.from(emphasis()!.options, (option) => option.value)).toEqual(['low', 'medium']);
    expect(emphasis()!.value).toBe('medium');
    expect(host.querySelector('[aria-label="Alt"]')).toBeNull();
    await act(() => select('Emphasis', 'low'));
    expect(props().emphasis).toBe('low');
    await navigate('dot');
    expect(emphasis()).toBeNull();
    expect(props().emphasis).toBeUndefined();
    expect(props().previewControl).toMatchObject({ disabled: true, options: [] });
    expect(props().previewEmphasis).toBeUndefined();
    expect(props().size).toBeUndefined();
    expect(props().sizes).toEqual([
      { value: 'md', label: 'Medium' },
      { value: 'lg', label: 'Large' }
    ]);
    await navigate('bridge');
    expect(props().previewControl).toMatchObject({
      disabled: true,
      options: [{ value: 'low', label: 'Low' }],
      value: 'low'
    });
    expect(props().previewEmphasis).toBe('low');
    expect(props().sizes).toEqual([]);
    expect(host.querySelector('[aria-label="Size"]')).toBeNull();
    await navigate('line');
    expect(props()).toMatchObject({ size: 'sm', intent: 'neutral-alt', lineShape: 'roundedClip' });
    await act(() => select('Indicator shape', 'rounded'));
    await navigate('box');
    expect(props().boxShape).toBe('rounded');
    await navigate('segmented');
    expect(emphasis()!.value).toBe('low');
    await act(() => host.querySelector('button')!.click());
    expect(emphasis()!.value).toBe('medium');
    await navigate('line');
    expect(props()).toEqual(defaults);
  } finally {
    await act(() => root.unmount());
  }
});
