/** @vitest-environment jsdom */
import type { DensityScaleMapJSON, TabsVariant } from '@kiskadee/core';
import { act, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { ShowcaseDensityProvider, useShowcaseDensity } from '@/app/ShowcaseDensityContext';
import { ShowcaseContentSelectControl } from '@/components/ShowcaseControls';
import { TabsSettingsProvider, useTabsSettings } from './TabsControls';

const density = vi.hoisted(() => ({
  densityMap: { c: 'sm:1', s: 'md:1' } as DensityScaleMapJSON,
  component: { r: 'md:1' } as DensityScaleMapJSON | undefined
}));
vi.mock('@kiskadee/react-components/resources', () => ({
  useKiskadee: () => ({ global: { density: density.densityMap } }),
  useSurfaceContext: () => 'onSubtle',
  useComponentMetadata: () => ({
    density: density.component,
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
      <ShowcaseContentSelectControl label="Size" {...props.sizeControl} />
      <output>{JSON.stringify(props)}</output>
    </>
  );
}

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
beforeEach(() => {
  density.densityMap = { c: 'sm:1', s: 'md:1' };
  density.component = { r: 'md:1' };
  vi.stubGlobal('innerWidth', 1440);
  vi.stubGlobal('matchMedia', () => ({ addEventListener() {}, removeEventListener() {} }));
});
afterEach(() => vi.unstubAllGlobals());

it('carries compatible overrides between remounted examples and resets to preset defaults', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const navigate = (variant: TabsVariant) =>
    act(() =>
      root.render(
        <ShowcaseDensityProvider>
          <TabsSettingsProvider>
            <Preview key={variant} variant={variant} />
          </TabsSettingsProvider>
        </ShowcaseDensityProvider>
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
    expect(defaults.sizeControl).toMatchObject({
      value: 'md',
      optionReferences: { systemDefault: 'md', presentation: 'dot' }
    });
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
    expect(props()).toMatchObject({ previewSize: 'sm', tabWidth: 'fixed' });
    expect(props().sizeControl.fieldIndicator).toEqual({ initialValue: 'md' });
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
    expect(props().previewSize).toBeUndefined();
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
    expect(props().sizeControl).toMatchObject({ disabled: true, options: [] });
    expect(props().sizeControl.optionReferences).toBeUndefined();
    expect(props().sizeControl.fieldIndicator).toBeUndefined();
    await navigate('line');
    expect(props()).toMatchObject({
      previewSize: 'sm',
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

it('follows density and variant support again after choosing the marked size', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const render = (variant: TabsVariant) =>
    act(() =>
      root.render(
        <ShowcaseDensityProvider>
          <TabsSettingsProvider>
            <Preview variant={variant} />
          </TabsSettingsProvider>
        </ShowcaseDensityProvider>
      )
    );
  const settings = () => JSON.parse(host.querySelector('output')!.textContent!);
  const choose = (value: string) =>
    act(() => {
      const input = host.querySelector<HTMLSelectElement>('[aria-label="Size"]')!;
      input.value = value;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  try {
    density.densityMap = { c: 'sm:1', r: 'md:1', s: 'lg:1' };
    density.component = undefined;
    await render('line');
    expect(settings().sizeControl.value).toBe('sm');
    await choose('md');
    expect(settings().previewSize).toBe('md');
    expect(settings().sizeControl.fieldIndicator).toEqual({ initialValue: 'sm' });
    expect(settings().sizeControl.optionReferences.systemDefault).toBe('sm');
    await choose('sm');
    expect(settings().previewSize).toBeUndefined();
    vi.stubGlobal('innerWidth', 390);
    await render('line');
    expect(settings().sizeControl).toMatchObject({
      value: 'md',
      optionReferences: { systemDefault: 'md', presentation: 'dot' }
    });
    await render('dot');
    expect(settings().sizeControl).toMatchObject({
      value: 'lg',
      fieldIndicator: { initialValue: 'lg' },
      optionReferences: { systemDefault: 'lg', presentation: 'dot' }
    });
  } finally {
    await act(() => root.unmount());
  }
});

it.each([
  { component: { r: 'md:1', s: 'sm:1' }, width: 390, override: 'compact' },
  { component: { r: 'md:1', c: 'sm:1' }, width: 1440, override: 'spacious' }
] as const)('uses local adaptive bands and falls back for a missing $override override', async ({
  component,
  width,
  override
}) => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const settings = () => JSON.parse(host.querySelector('output')!.textContent!);
  function Toolbar() {
    const { activeDensity, setDensityOverride } = useShowcaseDensity();
    return (
      <button type="button" onClick={() => setDensityOverride(override)}>
        {activeDensity}
      </button>
    );
  }
  const render = (width: number) => {
    vi.stubGlobal('innerWidth', width);
    return act(() =>
      root.render(
        <ShowcaseDensityProvider>
          <Toolbar />
          <TabsSettingsProvider>
            <Preview variant="line" />
          </TabsSettingsProvider>
        </ShowcaseDensityProvider>
      )
    );
  };
  try {
    density.component = component;
    await render(960);
    const toolbar = host.querySelector('button')!;
    expect(toolbar.textContent).toBe('spacious');
    expect(settings().sizeControl).toMatchObject({
      value: 'md',
      fieldIndicator: { initialValue: 'md' },
      optionReferences: { systemDefault: 'md' }
    });
    await render(width);
    expect(settings().sizeControl.value).toBe('sm');
    await act(() => toolbar.click());
    expect(toolbar.textContent).toBe(override);
    expect(settings().sizeControl.value).toBe('md');
  } finally {
    await act(() => root.unmount());
  }
});
