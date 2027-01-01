/** @vitest-environment jsdom */
import { act } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { KiskadeeContext, type KiskadeeContextValue } from '../contexts/KiskadeeContext.tsx';
import { useInteractionProfile } from './useInteractionProfile.ts';

const context: KiskadeeContextValue = {
  classesMap: {},
  segment: 'default',
  theme: 'light',
  designSystem: 'test',
  setSegment() {},
  setTheme() {},
  setDesignSystem() {}
};

function Consumer() {
  return <span>{useInteractionProfile()}</span>;
}

it('respects explicit legacy preferences during SSR and prioritizes the new profile', () => {
  const render = (interactionEnvironment: KiskadeeContextValue['interactionEnvironment']) =>
    renderToString(
      <KiskadeeContext.Provider value={{ ...context, interactionEnvironment }}>
        <Consumer />
      </KiskadeeContext.Provider>
    );
  expect(render({ isLikelyTouch: false })).toContain('cursor');
  expect(render({ isLikelyTouch: true })).toContain('touch');
  expect(render({ isLikelyTouch: true, profile: 'cursor' })).toContain('cursor');
  expect(render({ isLikelyTouch: false, profile: 'touch' })).toContain('touch');
});

it('hydrates with visible controls and shares one client decision across consumers and overrides', async () => {
  const matchMedia = vi.fn().mockReturnValue({ matches: true });
  vi.stubGlobal('navigator', { platform: 'Unknown', userAgent: 'Test', maxTouchPoints: 0 });
  vi.stubGlobal('matchMedia', matchMedia);
  const view = (value = context) => (
    <KiskadeeContext.Provider value={value}>
      <Consumer />
      <KiskadeeContext.Provider
        value={{ ...context, interactionEnvironment: { profile: 'cursor' } }}
      >
        <Consumer />
      </KiskadeeContext.Provider>
      <Consumer />
    </KiskadeeContext.Provider>
  );
  const container = document.createElement('div');
  const errors: unknown[] = [];
  let root: ReturnType<typeof hydrateRoot> | undefined;
  try {
    container.innerHTML = renderToString(view());
    expect(container.textContent).toBe('touchcursortouch');
    expect(matchMedia).not.toHaveBeenCalled();
    await act(async () => {
      root = hydrateRoot(container, view(), { onRecoverableError: (error) => errors.push(error) });
    });
    expect(errors).toEqual([]);
    expect(container.textContent).toBe('cursorcursorcursor');
    act(() => root?.render(view({ ...context, interactionEnvironment: { isLikelyTouch: true } })));
    expect(container.textContent).toBe('touchcursortouch');
    matchMedia.mockReturnValue({ matches: false });
    act(() => root?.render(view({ ...context, interactionEnvironment: { profile: 'touch' } })));
    expect(container.textContent).toBe('touchcursortouch');
    act(() => root?.render(view()));
    expect(container.textContent).toBe('cursorcursorcursor');
    expect(matchMedia).toHaveBeenCalledTimes(1);
  } finally {
    act(() => root?.unmount());
    vi.unstubAllGlobals();
  }
});
