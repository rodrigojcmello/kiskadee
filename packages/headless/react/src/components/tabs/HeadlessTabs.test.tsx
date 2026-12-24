/** @vitest-environment jsdom */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HeadlessTabs } from './HeadlessTabs';

afterEach(() => {
  cleanup();
});

describe('HeadlessTabs', () => {
  it('respects controlled value in compound API', () => {
    render(
      <HeadlessTabs.Root value="b">
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">Tab A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b">Tab B</HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="a">Panel A</HeadlessTabs.Content>
        <HeadlessTabs.Content value="b">Panel B</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );

    const tabA = screen.getByRole('tab', { name: 'Tab A' });
    const tabB = screen.getByRole('tab', { name: 'Tab B' });
    const panelB = screen.getByRole('tabpanel');

    expect(tabA.getAttribute('aria-selected')).toBe('false');
    expect(tabB.getAttribute('aria-selected')).toBe('true');
    expect(tabB.getAttribute('aria-controls')).toContain('tabs-');
    expect(panelB.textContent).toBe('Panel B');
    expect(screen.queryByText('Panel A')).toBeNull();
  });

  it('supports compound API for custom composition', () => {
    render(
      <HeadlessTabs.Root defaultValue="second">
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="first">First</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="second">Second</HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="first">One</HeadlessTabs.Content>
        <HeadlessTabs.Content value="second">Two</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );

    expect(screen.getByRole('tablist')).toBeTruthy();
    expect(screen.getAllByRole('tab').length).toBe(2);
    expect(screen.getByRole('tabpanel').textContent).toBe('Two');
    expect(screen.queryByText('One')).toBeNull();
  });

  it('applies classNames mapping to root/bar/tab/content/indicator', () => {
    const { container } = render(
      <HeadlessTabs.Root
        classNames={{
          e1: 'tabs-root',
          e2: 'tabs-list',
          e3: 'tabs-trigger',
          e3a: 'tabs-trigger-active',
          e4: 'tabs-panel',
          e5: 'tabs-indicator'
        }}
        defaultValue="b"
      >
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">Tab A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b">Tab B</HeadlessTabs.Tab>
          <HeadlessTabs.Indicator />
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="a">Panel A</HeadlessTabs.Content>
        <HeadlessTabs.Content value="b">Panel B</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );

    expect(container.querySelector('.tabs-root')).toBeTruthy();
    expect(screen.getByRole('tablist').className).toBe('tabs-list');
    expect(screen.getByRole('tab', { name: 'Tab A' }).className).toBe('tabs-trigger');
    expect(screen.getByRole('tab', { name: 'Tab B' }).className).toBe('tabs-trigger-active');
    expect(screen.getByRole('tabpanel').className).toBe('tabs-panel');
    expect(container.querySelector('.tabs-indicator')).toBeTruthy();
  });

  it('throws when compound components are used outside HeadlessTabs.Root', () => {
    expect(() => render(<HeadlessTabs.Bar>orphan</HeadlessTabs.Bar>)).toThrow(
      'Tabs components must be used within a Tabs.Root'
    );
    expect(() => render(<HeadlessTabs.Tab value="x">orphan</HeadlessTabs.Tab>)).toThrow(
      'Tabs components must be used within a Tabs.Root'
    );
    expect(() => render(<HeadlessTabs.Content value="x">orphan</HeadlessTabs.Content>)).toThrow(
      'Tabs components must be used within a Tabs.Root'
    );
    expect(() => render(<HeadlessTabs.Indicator />)).toThrow(
      'Tabs components must be used within a Tabs.Root'
    );
  });

  it('moves the tab stop with manual focus and returns it to the selection on exit', () => {
    render(
      <HeadlessTabs.Root defaultValue="second">
        <HeadlessTabs.Bar aria-label="Sections">
          <HeadlessTabs.Tab value="first">First</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="second">Second</HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="first" tabIndex={-1}>
          One
        </HeadlessTabs.Content>
        <HeadlessTabs.Content value="second">Two</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );

    const firstTab = screen.getByRole('tab', { name: 'First' });
    const secondTab = screen.getByRole('tab', { name: 'Second' });

    expect(screen.getByRole('tablist', { name: 'Sections' })).toBeTruthy();
    expect(firstTab.tabIndex).toBe(-1);
    expect(secondTab.tabIndex).toBe(0);
    const panel = screen.getByRole('tabpanel', { name: 'Second' });
    expect(panel.tabIndex).toBe(0);
    expect(panel.id).toBe(secondTab.getAttribute('aria-controls'));
    expect(panel.getAttribute('aria-labelledby')).toBe(secondTab.id);
    act(() => secondTab.focus());
    fireEvent.keyDown(secondTab, { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(firstTab);
    expect(firstTab.tabIndex).toBe(0);
    expect(secondTab.tabIndex).toBe(-1);
    expect(screen.getByRole('tabpanel')).toBe(panel);
    act(() => panel.focus());
    expect(firstTab.tabIndex).toBe(-1);
    expect(secondTab.tabIndex).toBe(0);
    fireEvent.click(firstTab);
    expect(screen.getByRole('tabpanel', { name: 'First' }).tabIndex).toBe(-1);
  });

  it('selects focused tab in automatic activation mode', () => {
    render(
      <HeadlessTabs.Root defaultValue="second" activationMode="automatic">
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="first">First</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="second">Second</HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="first">One</HeadlessTabs.Content>
        <HeadlessTabs.Content value="second">Two</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );

    const firstTab = screen.getByRole('tab', { name: 'First' });
    const secondTab = screen.getByRole('tab', { name: 'Second' });

    expect(secondTab.getAttribute('aria-selected')).toBe('true');
    fireEvent.focus(firstTab);
    expect(firstTab.getAttribute('aria-selected')).toBe('true');
    expect(secondTab.getAttribute('aria-selected')).toBe('false');
  });
});

describe('HeadlessTabs selection and interaction', () => {
  const tab = (name: string) => screen.getByRole('tab', { name });

  it('initializes from the first enabled tab without reporting a user change', () => {
    const onChange = vi.fn();
    render(
      <HeadlessTabs.Root onValueChange={onChange}>
        <h2 id="sections">Sections</h2>
        <HeadlessTabs.Bar aria-labelledby="sections">
          <HeadlessTabs.Tab value="a" disabled>
            A
          </HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b">B</HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="a">First</HeadlessTabs.Content>
        <HeadlessTabs.Content value="b">Second</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );
    expect(screen.getByRole('tablist', { name: 'Sections' })).toBeTruthy();
    expect(tab('A').tabIndex).toBe(-1);
    expect(tab('B').tabIndex).toBe(0);
    expect(tab('B').getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').textContent).toBe('Second');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('never selects an unavailable item when all tabs start disabled', () => {
    const onChange = vi.fn();
    render(
      <HeadlessTabs.Root onValueChange={onChange}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a" disabled>
            A
          </HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b" disabled>
            B
          </HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="a">First</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );
    for (const trigger of screen.getAllByRole('tab')) {
      expect(trigger.tabIndex).toBe(-1);
      fireEvent.click(trigger);
      fireEvent.keyDown(trigger, { key: 'Enter' });
      expect(trigger.getAttribute('aria-selected')).toBe('false');
    }
    expect(screen.queryByRole('tabpanel')).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('waits for a controlled value before changing the selected panel', () => {
    const onChange = vi.fn();
    const tree = (value: string) => (
      <HeadlessTabs.Root value={value} onValueChange={onChange}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b">B</HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="a">First</HeadlessTabs.Content>
        <HeadlessTabs.Content value="b">Second</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );
    const view = render(tree('a'));
    fireEvent.click(tab('B'));
    expect(onChange.mock.calls).toEqual([['b']]);
    expect(screen.getByRole('tabpanel').textContent).toBe('First');
    view.rerender(tree('b'));
    expect(tab('B').getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').textContent).toBe('Second');
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('notifies once per automatic activation and skips disabled tabs', () => {
    const onChange = vi.fn();
    render(
      <HeadlessTabs.Root defaultValue="a" activationMode="automatic" onValueChange={onChange}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b" disabled>
            B
          </HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="c">C</HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
      </HeadlessTabs.Root>
    );
    act(() => tab('A').focus());
    fireEvent.keyDown(tab('A'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(tab('C'));
    expect(tab('C').getAttribute('aria-selected')).toBe('true');
    expect(onChange.mock.calls).toEqual([['c']]);
    fireEvent.keyDown(tab('C'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(tab('A'));
    expect(onChange.mock.calls).toEqual([['c'], ['a']]);
  });

  it.each(['Enter', ' '])('moves focus vertically without committing until %j', (key) => {
    const onChange = vi.fn();
    render(
      <HeadlessTabs.Root defaultValue="a" orientation="vertical" onValueChange={onChange}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b">B</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="c" disabled>
            C
          </HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
      </HeadlessTabs.Root>
    );
    act(() => tab('A').focus());
    fireEvent.keyDown(tab('A'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(tab('A'));
    fireEvent.keyDown(tab('A'), { key: 'End' });
    expect(document.activeElement).toBe(tab('B'));
    fireEvent.keyDown(tab('B'), { key: 'Home' });
    expect(document.activeElement).toBe(tab('A'));
    fireEvent.keyDown(tab('A'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(tab('B'));
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.keyDown(tab('B'), { key });
    expect(onChange.mock.calls).toEqual([['b']]);
    expect(tab('B').getAttribute('aria-selected')).toBe('true');
  });

  it('follows current DOM order after moving keyed items', () => {
    const tree = (items: string[]) => (
      <HeadlessTabs.Root defaultValue="A">
        <HeadlessTabs.Bar>
          {items.map((item) => (
            <HeadlessTabs.Tab key={item} value={item}>
              {item}
            </HeadlessTabs.Tab>
          ))}
        </HeadlessTabs.Bar>
      </HeadlessTabs.Root>
    );
    const view = render(tree(['A', 'B', 'C']));
    act(() => tab('A').focus());
    view.rerender(tree(['A', 'C', 'B']));
    fireEvent.keyDown(tab('A'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(tab('C'));
    expect(tab('A').getAttribute('aria-selected')).toBe('true');
  });

  it.each(['removed', 'disabled'])('recovers focus when the selected tab is %s', (state) => {
    const tree = (changed: boolean) => (
      <HeadlessTabs.Root defaultValue="b">
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">A</HeadlessTabs.Tab>
          {(!changed || state !== 'removed') && (
            <HeadlessTabs.Tab value="b" disabled={changed}>
              B
            </HeadlessTabs.Tab>
          )}
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="a">First</HeadlessTabs.Content>
        <HeadlessTabs.Content value="b">Second</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );
    const view = render(tree(false));
    act(() => tab('B').focus());
    view.rerender(tree(true));
    expect(document.activeElement).toBe(tab('A'));
    expect(tab('A').tabIndex).toBe(0);
    expect(tab('A').getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').textContent).toBe('First');
  });

  it('ignores activation after a manually focused tab becomes disabled', () => {
    const onChange = vi.fn();
    const tree = (disabled: boolean) => (
      <HeadlessTabs.Root defaultValue="a" onValueChange={onChange}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b" disabled={disabled}>
            B
          </HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
      </HeadlessTabs.Root>
    );
    const view = render(tree(false));
    act(() => tab('B').focus());
    view.rerender(tree(true));
    expect(document.activeElement).toBe(tab('A'));
    fireEvent.keyDown(tab('B'), { key: 'Enter' });
    fireEvent.keyDown(tab('B'), { key: ' ' });
    fireEvent.click(tab('B'));
    expect(tab('A').getAttribute('aria-selected')).toBe('true');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('lets consumers cancel tab focus activation, click and keyboard navigation', () => {
    const onChange = vi.fn();
    const cancel = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
    render(
      <HeadlessTabs.Root defaultValue="a" activationMode="automatic" onValueChange={onChange}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a" onKeyDown={cancel}>
            A
          </HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b" onFocus={cancel} onClick={cancel}>
            B
          </HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
      </HeadlessTabs.Root>
    );
    act(() => tab('A').focus());
    fireEvent.keyDown(tab('A'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(tab('A'));
    act(() => tab('B').focus());
    fireEvent.click(tab('B'));
    expect(cancel).toHaveBeenCalledTimes(3);
    expect(tab('A').getAttribute('aria-selected')).toBe('true');
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('Controlled Tabs reconciliation', () => {
  it('requests an unavailable value replacement once without stealing external focus', () => {
    const change = vi.fn();
    const tree = (disabled: boolean) => (
      <>
        <button type="button">Outside</button>
        <HeadlessTabs.Root value="a" onValueChange={(v) => change(v)}>
          <HeadlessTabs.Bar>
            <HeadlessTabs.Tab value="a" disabled={disabled}>
              A
            </HeadlessTabs.Tab>
            <HeadlessTabs.Tab value="b">B</HeadlessTabs.Tab>
          </HeadlessTabs.Bar>
          <HeadlessTabs.Content value="a">First</HeadlessTabs.Content>
        </HeadlessTabs.Root>
      </>
    );
    const view = render(tree(false));
    const outside = screen.getByRole('button', { name: 'Outside' });
    act(() => outside.focus());
    view.rerender(tree(true));
    view.rerender(tree(true));
    expect(change.mock.calls).toEqual([['b']]);
    expect(document.activeElement).toBe(outside);
    expect(screen.getByRole('tabpanel').textContent).toBe('First');
    expect(screen.getByRole('tab', { name: 'B' }).tabIndex).toBe(0);
  });

  it('does not request an automatic selection twice when the consumer defers acceptance', () => {
    const change = vi.fn();
    const click = vi.fn();
    render(
      <HeadlessTabs.Root value="a" activationMode="automatic" onValueChange={change}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b" onClick={click}>
            B
          </HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
      </HeadlessTabs.Root>
    );
    const b = screen.getByRole('tab', { name: 'B' });
    fireEvent.mouseDown(b);
    act(() => b.focus());
    fireEvent.click(b, { detail: 1 });
    expect(change.mock.calls).toEqual([['b']]);
    expect(click).toHaveBeenCalledTimes(1);
    expect(b.getAttribute('aria-selected')).toBe('false');
    fireEvent.mouseDown(b);
    fireEvent.click(b, { detail: 1 });
    expect(change).toHaveBeenCalledTimes(2);
  });

  it('does not announce an automatic repair again when focus follows it', () => {
    const change = vi.fn();
    const tree = (disabled: boolean) => (
      <HeadlessTabs.Root value="a" activationMode="automatic" onValueChange={change}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a" disabled={disabled}>
            A
          </HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b">B</HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
      </HeadlessTabs.Root>
    );
    const view = render(tree(false));
    act(() => screen.getByRole('tab', { name: 'A' }).focus());
    view.rerender(tree(true));
    expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'B' }));
    expect(change.mock.calls).toEqual([['b']]);
  });
});

it('retains the manual focus key when the bar replaces the trigger nodes', () => {
  const change = vi.fn();
  const tree = (key: string) => (
    <HeadlessTabs.Root defaultValue="a" onValueChange={change}>
      <HeadlessTabs.Bar>
        <div key={key}>
          <HeadlessTabs.Tab value="a">A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b">B</HeadlessTabs.Tab>
        </div>
      </HeadlessTabs.Bar>
    </HeadlessTabs.Root>
  );
  const view = render(tree('initial'));
  act(() => screen.getByRole('tab', { name: 'B' }).focus());
  view.rerender(tree('enhanced'));
  expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'B' }));
  expect(screen.getByRole('tab', { name: 'A' }).getAttribute('aria-selected')).toBe('true');
  expect(change).not.toHaveBeenCalled();
});

describe('Deferred tab registration and pointer activation', () => {
  it('keeps the initial key until items register, then reconciles an emptied list', () => {
    const change = vi.fn();
    const tree = (items: string[]) => (
      <HeadlessTabs.Root defaultValue="b" onValueChange={change}>
        <HeadlessTabs.Bar>
          {items.map((value) => (
            <HeadlessTabs.Tab key={value} value={value}>
              {value}
            </HeadlessTabs.Tab>
          ))}
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="a">First</HeadlessTabs.Content>
        <HeadlessTabs.Content value="b">Second</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );
    const view = render(tree([]));
    view.rerender(tree(['a', 'b']));
    expect(screen.getByRole('tabpanel').textContent).toBe('Second');
    expect(change).not.toHaveBeenCalled();
    view.rerender(tree([]));
    expect(screen.queryByRole('tabpanel')).toBeNull();
    view.rerender(tree(['a', 'b']));
    expect(screen.getByRole('tabpanel').textContent).toBe('First');
  });

  it('allows a click alone to cancel automatic pointer activation without disabling keyboard focus', () => {
    const change = vi.fn();
    const click = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
    render(
      <HeadlessTabs.Root activationMode="automatic" defaultValue="a" onValueChange={change}>
        <HeadlessTabs.Bar>
          <HeadlessTabs.Tab value="a">A</HeadlessTabs.Tab>
          <HeadlessTabs.Tab value="b" onClick={click}>
            B
          </HeadlessTabs.Tab>
        </HeadlessTabs.Bar>
        <HeadlessTabs.Content value="a">First</HeadlessTabs.Content>
        <HeadlessTabs.Content value="b">Second</HeadlessTabs.Content>
      </HeadlessTabs.Root>
    );
    const [a, b] = screen.getAllByRole('tab');
    fireEvent.mouseDown(b!);
    act(() => b!.focus());
    fireEvent.mouseUp(b!);
    fireEvent.click(b!, { detail: 1 });
    expect(click).toHaveBeenCalledTimes(1);
    expect(change).not.toHaveBeenCalled();
    expect(screen.getByRole('tabpanel').textContent).toBe('First');
    act(() => a!.focus());
    fireEvent.keyDown(a!, { key: 'ArrowRight' });
    expect(change.mock.calls).toEqual([['b']]);
    expect(screen.getByRole('tabpanel').textContent).toBe('Second');
  });
});
