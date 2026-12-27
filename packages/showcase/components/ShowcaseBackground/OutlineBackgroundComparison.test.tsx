/** @vitest-environment jsdom */
import type { ClassNameByElementJSON, SurfaceContext } from '@kiskadee/core';
import {
  KiskadeeContext,
  type KiskadeeContextValue,
  SurfaceContextProvider
} from '@kiskadee/react-components/resources';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it } from 'vitest';
import { OutlineBackgroundComparison } from './OutlineBackgroundComparison';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

it.each([
  'select',
  'textField'
] as const)('compares only distinct %s Outline shells on the active canvas', async (component) => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const standard = { neutral: { m: 'filled' } };
  const alternate = { neutral: { m: 'clear' } };
  const other = { c: { s: { s: standard, a: alternate } } };
  async function render(e3: ClassNameByElementJSON, surface: SurfaceContext = 'onSubtle') {
    const context: KiskadeeContextValue = {
      designSystem: 'fluent-2-microsoft',
      segment: 'default',
      theme: 'light',
      setSegment() {},
      setTheme() {},
      setDesignSystem() {},
      classesMap: {
        [component]: { standard: { outline: { e3, e4: other }, underline: { e3: other } } }
      }
    };
    await act(() =>
      root.render(
        <KiskadeeContext.Provider value={context}>
          <SurfaceContextProvider value={surface}>
            <OutlineBackgroundComparison component={component} className="comparison">
              {({ intent }) => <output>{intent}</output>}
            </OutlineBackgroundComparison>
          </SurfaceContextProvider>
        </KiskadeeContext.Provider>
      )
    );
    return Array.from(host.querySelectorAll('output'), (node) => node.textContent);
  }

  try {
    const shell = { c: { s: { s: standard }, v: { s: standard, a: alternate } } };
    expect(await render(shell)).toEqual([]);
    expect(await render(shell, 'onVivid')).toEqual(['neutral', 'neutral-alt']);
    expect(await render({ c: { s: { s: standard, a: standard } } })).toEqual([]);
  } finally {
    act(() => root.unmount());
  }
});
