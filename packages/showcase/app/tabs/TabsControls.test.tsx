/** @vitest-environment jsdom */
import type { TabsVariant } from '@kiskadee/core';
import { act, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import { ShowcaseContentSelectControl } from '@/components/ShowcaseControls';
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
  const select = ({
    label,
    disabled,
    options,
    value,
    onValueChange
  }: {
    label: string;
    disabled?: boolean;
    options: { value: string }[];
    value: string;
    onValueChange: (value: string) => void;
  }) => (
    <select
      aria-label={label}
      disabled={disabled}
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
    >
      {options.map((item) => (
        <option key={item.value}>{item.value}</option>
      ))}
    </select>
  );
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
    ShowcaseSelectControl: select,
    ShowcaseContentSelectControl: select
  };
});

function Preview({ variant }: { variant: TabsVariant }) {
  const { controls, ...props } = useTabsSettings(variant);
  return (
    <>
      <aside>{controls}</aside>
      <ShowcaseContentSelectControl label="Emphasis" {...props.emphasisControl} />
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
    expect(
      host.querySelector('aside [aria-label="Emphasis"], aside [aria-label="Size"]')
    ).toBeNull();
    expect(defaults.sizes).toEqual([
      { value: 'sm', label: 'Small' },
      { value: 'md', label: 'Medium' }
    ]);
    await act(() => {
      select('Tab width', 'fixed');
      select('Indicator shape', 'roundedClip');
      host.querySelector<HTMLInputElement>('[aria-label="Alt"]')!.click();
    });
    await navigate('box');
    expect(props().tabWidth).toBe('fixed');
    expect(props().boxShape).toBeUndefined();
    expect(props().intent).toBeUndefined();
    expect(host.querySelector('[aria-label="Alt"]')).toBeNull();
    await navigate('segmented');
    const emphasis = () => host.querySelector<HTMLSelectElement>('[aria-label="Emphasis"]');
    expect(Array.from(emphasis()!.options, (option) => option.value)).toEqual(['low', 'medium']);
    expect(emphasis()!.value).toBe('medium');
    expect(host.querySelector('[aria-label="Alt"]')).toBeNull();
    await act(() => select('Emphasis', 'low'));
    expect(props().previewEmphasis).toBe('low');
    expect(props().emphasis).toBeUndefined();
    expect(props().emphasisControl.fieldIndicator).toEqual({ initialValue: 'medium' });
    expect(props().emphasisControl.optionReferences).toEqual({
      systemDefault: 'medium',
      presentation: 'dot'
    });
    await navigate('dot');
    expect(emphasis()?.disabled).toBe(true);
    expect(props().emphasis).toBeUndefined();
    expect(props().emphasisControl).toMatchObject({ disabled: true, options: [] });
    expect(props().previewEmphasis).toBeUndefined();
    expect(props().sizes).toEqual([
      { value: 'md', label: 'Medium' },
      { value: 'lg', label: 'Large' }
    ]);
    await navigate('bridge');
    expect(props().emphasisControl).toMatchObject({
      disabled: true,
      options: [{ value: 'low', label: 'Low' }],
      value: 'low'
    });
    expect(props().previewEmphasis).toBe('low');
    expect(props().sizes).toEqual([]);
    await navigate('line');
    expect(props()).toMatchObject({
      intent: 'neutral-alt',
      lineShape: 'roundedClip'
    });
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
