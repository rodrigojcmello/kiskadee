/** @vitest-environment jsdom */
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { measureIndicatorRect } from './Tabs.measurements.ts';
import { useTabsIndicatorRect } from './useTabsIndicatorRect.ts';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function setup() {
  const targets = new Set<Element>();
  const callbacks: Array<() => void> = [];
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        callbacks.push(callback);
      }
      observe(target: Element) {
        targets.add(target);
      }
      unobserve(target: Element) {
        targets.delete(target);
      }
      disconnect() {
        targets.clear();
      }
    }
  );
  const frames = new Map<number, FrameRequestCallback>();
  let id = 0;
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
    frames.set(++id, callback);
    return id;
  });
  vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((index) => {
    frames.delete(index);
  });
  const flush = () =>
    act(() => {
      for (const [index, callback] of frames) {
        frames.delete(index);
        callback(0);
      }
    });
  const bar = document.createElement('div');
  bar.getBoundingClientRect = () => new DOMRect(10, 20, 280, 42);
  const append = (value: string) => {
    const tab = document.createElement('button');
    tab.setAttribute('role', 'tab');
    tab.dataset.tabValue = value;
    const content = document.createElement('span');
    content.className = 'k-tab-x1';
    tab.append(content);
    bar.append(tab);
    let labelWidth = 35;
    let x = 10;
    tab.getBoundingClientRect = () => new DOMRect(x, 20, 140, 42);
    content.getBoundingClientRect = () => new DOMRect(x + 4, 24, labelWidth, 18);
    return {
      tab,
      content,
      move: (left: number) => {
        x = left;
      },
      resize: (width: number) => {
        labelWidth = width;
      }
    };
  };
  return { bar, append, flush, frames, callbacks, targets };
}

it('measures the selected label inside a fixed trigger and retargets on selection', () => {
  const { bar, append, flush, callbacks, targets } = setup();
  const a = append('a"b\\c');
  const b = append('');
  const ref = { current: bar };
  const { result, rerender } = renderHook(
    (value: string) => useTabsIndicatorRect(ref, value, 'content'),
    { initialProps: 'a"b\\c' }
  );
  expect(result.current).toEqual({ x: 4, y: 4, width: 35, height: 18 });
  expect(targets.has(a.content)).toBe(true);
  a.resize(90);
  callbacks[0]!();
  flush();
  expect(result.current?.width).toBe(90);
  b.move(150);
  rerender('');
  expect(result.current?.x).toBe(144);
  expect(result.current).toEqual(
    measureIndicatorRect({ barElement: bar, selected: '', width: 'content' })
  );
  expect(targets.has(b.content)).toBe(true);
  expect(targets.has(a.content)).toBe(false);
  expect(callbacks).toHaveLength(1);
  rerender('missing');
  expect(result.current).toBeNull();
});

it('tracks sibling resizes, keyed moves and removals without relying on trigger size', async () => {
  const { bar, append, flush, callbacks, targets } = setup();
  const a = append('a');
  const b = append('b');
  const ref = { current: bar };
  const { result } = renderHook(() => useTabsIndicatorRect(ref, 'b', 'tab'));
  expect(targets.has(a.tab)).toBe(true);
  b.move(110);
  callbacks[0]!();
  flush();
  expect(result.current?.x).toBe(100);
  bar.prepend(b.tab);
  b.move(10);
  await Promise.resolve();
  flush();
  expect(result.current?.x).toBe(0);
  b.tab.remove();
  await Promise.resolve();
  flush();
  expect(targets.has(b.tab)).toBe(false);
  expect(result.current).toBeNull();
});

it.each([
  'bar',
  'segmented shell'
])('remeasures a position-only %s class change without tracking indicator motion', async (owner) => {
  const { bar, append, flush, frames } = setup();
  const selected = append('a');
  const indicator = document.createElement('span');
  bar.append(indicator);
  const host = owner === 'bar' ? bar : document.createElement('div');
  if (host !== bar) host.append(bar);
  host.className = 'k-tab';
  const ref = { current: bar };
  const { result, unmount } = renderHook(() => useTabsIndicatorRect(ref, 'a', 'tab'));
  expect(result.current?.x).toBe(0);

  selected.move(150);
  host.classList.add('align-end');
  await Promise.resolve();
  flush();
  expect(result.current?.x).toBe(140);

  indicator.style.transform = 'translateX(15px)';
  indicator.classList.add('moving');
  await Promise.resolve();
  expect(frames.size).toBe(0);

  unmount();
  host.classList.remove('align-end');
  await Promise.resolve();
  expect(frames.size).toBe(0);
});

it('batches scroll, resize and font changes, skips identical updates and cancels pending work', () => {
  const { bar, append, flush, callbacks, frames, targets } = setup();
  const fonts = new EventTarget();
  const owner = bar.ownerDocument;
  const original = Object.getOwnPropertyDescriptor(owner, 'fonts');
  Object.defineProperty(owner, 'fonts', { configurable: true, value: fonts });
  try {
    const a = append('a');
    const ref = { current: bar };
    const renders = vi.fn();
    const { result, unmount } = renderHook(() => {
      renders();
      return useTabsIndicatorRect(ref, 'a', 'tab');
    });
    const initialCount = renders.mock.calls.length;
    const invalidate = () => {
      bar.dispatchEvent(new Event('scroll'));
      window.dispatchEvent(new Event('resize'));
      fonts.dispatchEvent(new Event('loadingdone'));
    };
    invalidate();
    expect(frames.size).toBe(1);
    flush();
    expect(renders).toHaveBeenCalledTimes(initialCount);
    a.move(60);
    fonts.dispatchEvent(new Event('loadingdone'));
    flush();
    expect(result.current?.x).toBe(50);
    bar.scrollLeft = 20;
    bar.dispatchEvent(new Event('scroll'));
    flush();
    expect(result.current?.x).toBe(70);
    a.move(80);
    window.dispatchEvent(new Event('resize'));
    flush();
    expect(result.current?.x).toBe(90);
    invalidate();
    unmount();
    expect(targets.size).toBe(0);
    expect(frames.size).toBe(0);
    invalidate();
    callbacks[0]!();
    expect(frames.size).toBe(0);
  } finally {
    if (original) Object.defineProperty(owner, 'fonts', original);
    else Reflect.deleteProperty(owner, 'fonts');
  }
});
