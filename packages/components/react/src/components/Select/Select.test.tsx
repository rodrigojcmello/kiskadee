// @vitest-environment jsdom
import { DEFAULT_ESSENTIAL_ICONS, defineIconFamily } from '@kiskadee/icons/interface';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { compile } from 'sass';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { EssentialIconProvider } from '../../shared/contexts/EssentialIconContext.tsx';
import { IconFamilyProvider } from '../../shared/contexts/IconFamilyContext.tsx';
import {
  KiskadeeContext,
  type KiskadeeContextValue
} from '../../shared/contexts/KiskadeeContext.tsx';
import { SurfaceContextProvider } from '../../shared/contexts/SurfaceContext.tsx';
import { Badge } from '../Badge/Badge.tsx';
import { Select } from './Select.tsx';

const base: KiskadeeContextValue = {
  classesMap: {},
  designSystem: 'select-test',
  segment: 'default',
  theme: 'light',
  setDesignSystem() {},
  setSegment() {},
  setTheme() {}
};
const options = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Blocked', disabled: true },
  { value: 'c', label: 'Charlie' }
];
afterEach(cleanup);
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
const view = (context = base, props: Partial<React.ComponentProps<typeof Select>> = {}) => (
  <KiskadeeContext.Provider value={context}>
    <Select label="Workspace" options={options} sequential defaultValue="a" {...props} />
  </KiskadeeContext.Provider>
);
function mountSelectStyles() {
  const source = import.meta.url;
  const sheet = document.createElement('style');
  sheet.textContent = compile(new URL('./Select.structural.scss', source).pathname).css;
  document.head.append(sheet);
  return sheet;
}
describe('Select presentation and unstyled fallback', () => {
  it('separates the global inner stroke only on a focused Alt trigger exposed to vivid paint', () => {
    const colors = { neutral: { m: 'field' } };
    const e3 = { c: { v: { s: colors, a: colors }, s: { s: colors, a: colors } } };
    const context = {
      ...base,
      classesMap: { select: { standard: { outline: { e3, e4: {}, e7: {} } } } }
    };
    const tree = (props: Partial<React.ComponentProps<typeof Select>>) =>
      view(context, {
        surfaceContext: 'onVivid',
        intent: 'neutral-alt',
        focusIndicator: 'inner',
        focusRingColorSource: 'global',
        ...props
      });
    const sheet = mountSelectStyles();
    try {
      const result = render(tree({}));
      const trigger = screen.getByRole('combobox');
      const edge = () => getComputedStyle(trigger).outline;
      expect(edge()).toBe('none');
      fireEvent.focus(trigger);
      fireEvent.keyDown(trigger, { key: 'Shift' });
      expect(getComputedStyle(trigger).boxShadow).toContain('var(--k-focus-color)');
      expect(edge()).toContain('var(--k-bdc)');
      expect(edge()).toContain('var(--k-focus-offset)');
      for (const props of [
        { intent: 'neutral' },
        { surfaceContext: 'onSubtle' },
        { focusRingColorSource: 'component' },
        { focusIndicator: 'outer' },
        { focusIndicator: 'underline' }
      ] as const) {
        result.rerender(tree(props));
        expect(edge()).toBe('none');
      }
    } finally {
      sheet.remove();
    }
  });

  it('works without schema, Dropdown or icons and skips disabled options', () => {
    render(view());
    expect(screen.getByRole('combobox').className).toBe('');
    expect(
      (screen.getByRole('button', { name: 'Previous option' }) as HTMLButtonElement).disabled
    ).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Next option' }));
    expect(screen.getByRole('combobox').textContent).toContain('Charlie');
    expect(
      (screen.getByRole('button', { name: 'Next option' }) as HTMLButtonElement).disabled
    ).toBe(true);
  });
  it('can hide disclosure without changing selection or keyboard opening', async () => {
    const result = render(view(base, { showChevron: false, loop: true }));
    const trigger = screen.getByRole('combobox');
    expect(trigger.textContent).toBe('Alpha');
    fireEvent.click(screen.getByRole('button', { name: 'Previous option' }));
    expect(trigger.textContent).toBe('Charlie');
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(await screen.findByRole('listbox')).toBeTruthy();
    fireEvent.keyDown(trigger, { key: 'Escape' });
    result.rerender(view(base, { showChevron: true }));
    expect(trigger.textContent).toContain('▾');
  });
  it('wraps only with loop and handles zero/one enabled option', () => {
    const result = render(view(base, { loop: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Previous option' }));
    expect(screen.getByRole('combobox').textContent).toContain('Charlie');
    for (const items of [[], [options[0]!, options[1]!]]) {
      result.rerender(view(base, { loop: true, options: items }));
      if (items.length) {
        fireEvent.click(screen.getByRole('button', { name: 'Next option' }));
        expect(screen.getByRole('combobox').textContent).toContain('Alpha');
      }
      for (const name of ['Previous option', 'Next option'])
        expect((screen.getByRole('button', { name }) as HTMLButtonElement).disabled).toBe(true);
    }
  });
  it('keeps a styled trigger functional when Dropdown and icons are absent', async () => {
    render(view({ ...base, classesMap: { select: { standard: { outline: { e4: {} } } } } }));
    const trigger = screen.getByRole('combobox');
    expect(trigger.className).toContain('k-sel-e4');
    expect(screen.getByRole('button', { name: 'Next option' }).textContent).toBe('Next option');
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    const list = await screen.findByRole('listbox');
    expect(list.className).not.toContain('k-ddn');
    fireEvent.click(screen.getByRole('option', { name: 'Charlie' }));
    expect(trigger.textContent).toContain('Charlie');
  });
  it('keeps active navigation separate from selection and cancels with Escape', async () => {
    render(view());
    const trigger = screen.getByRole('combobox');
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    await screen.findByRole('listbox');
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    expect(trigger.textContent).toContain('Alpha');
    expect(screen.getByRole('option', { name: 'Alpha' }).getAttribute('aria-selected')).toBe(
      'true'
    );
    expect(screen.getByRole('option', { name: 'Charlie' }).getAttribute('aria-selected')).toBe(
      'false'
    );
    fireEvent.keyDown(trigger, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    expect(document.activeElement).toBe(trigger);
    expect(trigger.textContent).toContain('Alpha');
  });
  it('reports controlled changes without changing the committed value', () => {
    const change = vi.fn();
    render(view(base, { value: 'a', onValueChange: change }));
    fireEvent.click(screen.getByRole('button', { name: 'Next option' }));
    expect(change).toHaveBeenCalledWith('c', expect.objectContaining({ reason: 'next' }));
    expect(screen.getByRole('combobox').textContent).toContain('Alpha');
  });
  it('preserves uncontrolled selection across a styled-to-unstyled preset change', () => {
    const styled = {
      ...base,
      classesMap: {
        select: {
          standard: {
            outline: { e4: { s: { 'md:1': 'test-shell' } }, e7: { s: { all: 'test-indicator' } } }
          }
        }
      }
    };
    const result = render(view(styled));
    fireEvent.click(screen.getByRole('button', { name: 'Next option' }));
    result.rerender(view({ ...base, designSystem: 'absent-select' }));
    expect(screen.getByRole('combobox').textContent).toContain('Charlie');
    expect(screen.getByRole('combobox').className).toBe('');
  });
  it('does not project trigger focus when a sequential control receives focus', () => {
    render(
      view({ ...base, classesMap: { select: { standard: { outline: { e4: {}, e7: {} } } } } })
    );
    const trigger = screen.getByRole('combobox');
    fireEvent.focus(screen.getByRole('button', { name: 'Next option' }));
    expect(trigger.className.split(' ')).not.toContain('-f');
    fireEvent.focus(trigger);
    expect(trigger.className.split(' ')).toContain('-f');
  });
  it('resolves focus options from props, mode, component and general defaults', () => {
    const context = {
      ...base,
      componentArtifacts: {
        select: {
          formatVersion: 3,
          component: 'select',
          options: {
            mode: 'outline',
            focusIndicator: 'outer',
            focusRingColorSource: 'global',
            showDividers: true
          },
          modes: ['outline', 'underline'],
          modeOptions: {
            outline: {
              focusIndicator: 'inner',
              focusRingColorSource: 'component',
              showDividers: false
            }
          }
        }
      },
      classesMap: {
        select: {
          standard: {
            outline: { e3: {}, e4: {}, e7: {}, e12: {} },
            underline: { e3: {}, e4: {}, e7: {}, e12: {} }
          }
        }
      }
    };
    const result = render(view(context));
    const control = () => screen.getByRole('combobox').closest('.k-sel-e3')!;
    expect(control().classList.contains('k-sel-e3b')).toBe(true);
    expect(control().classList.contains('k-sel-e3d')).toBe(true);
    expect(control().querySelectorAll('.k-sel-e12').length).toBe(0);
    result.rerender(view(context, { mode: 'underline' }));
    expect(control().classList.contains('k-sel-e3c')).toBe(true);
    expect(control().classList.contains('k-sel-e3d')).toBe(false);
    expect(control().querySelectorAll('.k-sel-e12').length).toBe(2);
    result.rerender(
      view(context, {
        focusIndicator: 'underline',
        focusRingColorSource: 'global',
        showDividers: true
      })
    );
    expect(control().classList.contains('k-sel-e3a')).toBe(true);
    expect(control().classList.contains('k-sel-e3d')).toBe(false);
    expect(control().querySelectorAll('.k-sel-e12').length).toBe(2);
    result.rerender(view({ ...base, classesMap: context.classesMap }));
    expect(control().classList.contains('k-sel-e3a')).toBe(true);
    expect(control().classList.contains('k-sel-e3d')).toBe(false);
    expect(control().querySelectorAll('.k-sel-e12').length).toBe(0);
  });
  it.each([
    'underline',
    'inner',
    'outer'
  ] as const)('keeps %s focus exclusive to the trigger', (focusIndicator) => {
    render(
      view(
        {
          ...base,
          classesMap: {
            select: { standard: { outline: { e3: {}, e4: {}, e7: {}, e8: {} } } }
          }
        },
        { focusIndicator }
      )
    );
    const trigger = screen.getByRole('combobox');
    const control = trigger.closest('.k-sel-e3')!;
    const paint = control.querySelector('.k-sel-x2')!;
    expect(trigger.querySelector('.k-sel-e7')).toBeNull();
    expect(paint.querySelector('.k-sel-e7')).toBeTruthy();
    fireEvent.focus(screen.getByRole('button', { name: 'Next option' }));
    expect(trigger.className.split(' ')).not.toContain('-f');
    expect(control.className.split(' ')).not.toContain('-f');
    expect(paint.className.split(' ')).not.toContain('-f');
    fireEvent.focus(trigger);
    fireEvent.keyDown(trigger, { key: 'Shift' });
    expect(trigger.className.split(' ')).toContain('-f');
    expect(control.className.split(' ')).toContain(focusIndicator === 'outer' ? '-f' : 'k-sel-e3');
    expect(paint.classList.contains('-f')).toBe(focusIndicator === 'underline');
    fireEvent.blur(trigger);
    expect(paint.classList.contains('-f')).toBe(false);
    expect(control.classList.contains('-f')).toBe(false);
  });
  it('holds Pressed on the open shell independently of focus and confirmed selection', async () => {
    const context = {
      ...base,
      classesMap: { select: { standard: { outline: { e3: {}, e4: {}, e7: {}, e8: {} } } } }
    };
    render(view(context, { defaultValue: null }));
    const trigger = screen.getByRole('combobox');
    const shell = trigger.closest('.k-sel-e3')!;
    const check = (open: boolean, selected: boolean) => {
      expect(trigger.getAttribute('aria-expanded')).toBe(String(open));
      expect(trigger.hasAttribute('aria-pressed')).toBe(false);
      expect(shell.classList.contains('-p')).toBe(open);
      expect(shell.querySelector('.-p')).toBeNull();
      for (const node of [shell, trigger]) expect(node.classList.contains('-s')).toBe(selected);
    };
    trigger.focus();
    check(false, false);
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    await screen.findByRole('listbox');
    check(true, false);
    fireEvent.keyDown(trigger, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    expect(document.activeElement).toBe(trigger);
    check(false, false);
    fireEvent.click(trigger);
    fireEvent.click(await screen.findByRole('option', { name: 'Alpha' }));
    check(false, true);
    fireEvent.click(trigger);
    check(true, true);
    fireEvent.click(trigger);
    check(false, true);
    fireEvent.click(screen.getByRole('button', { name: 'Next option' }));
    expect(trigger.textContent).toContain('Charlie');
    check(false, true);
  });

  it('projects the controlled open state only when enabled, even if an open request is declined', () => {
    const context = {
      ...base,
      classesMap: { select: { standard: { outline: { e3: {}, e4: {} } } } }
    };
    const onOpenChange = vi.fn();
    const result = render(view(context, { open: false, onOpenChange }));
    const trigger = screen.getByRole('combobox');
    const shell = trigger.closest('.k-sel-e3')!;
    fireEvent.click(trigger);
    expect(onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'trigger' }));
    expect(shell.classList.contains('-p')).toBe(false);
    result.rerender(view(context, { open: true, onOpenChange }));
    expect(shell.classList.contains('-p')).toBe(true);
    result.rerender(view(context, { open: true, onOpenChange, disabled: true }));
    expect(shell.classList.contains('-p')).toBe(false);
  });

  it('keeps Pressed transient only for the published incompatible Select coordinate', () => {
    const elements = { e3: {}, e4: {} };
    const context = {
      ...base,
      classesMap: { select: { standard: { outline: elements, underline: elements } } },
      componentArtifacts: {
        select: {
          formatVersion: 3,
          component: 'select',
          capabilities: {
            transientPressed: [
              { mode: 'outline', input: 'onSubtle', variant: 'standard', selected: true }
            ]
          }
        }
      }
    };
    const result = render(view(context, { value: 'a', open: true }));
    const trigger = screen.getByRole('combobox');
    const shell = trigger.closest('.k-sel-e3')!;
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(shell.classList.contains('-s')).toBe(true);
    expect(shell.classList.contains('-p')).toBe(false);
    for (const props of [
      { value: null },
      { mode: 'underline' },
      { surfaceContext: 'onVivid' }
    ] as const) {
      result.rerender(view(context, { open: true, value: 'a', ...props }));
      expect(shell.classList.contains('-p')).toBe(true);
    }
  });

  it('projects real selection, not a suggestion, and clears Selected via none', async () => {
    render(
      view(
        { ...base, classesMap: { select: { standard: { outline: { e3: {}, e4: {}, e7: {} } } } } },
        {
          defaultValue: null,
          suggestedValue: 'a',
          options: [{ value: 'clear', kind: 'none', label: 'No workspace' }, ...options]
        }
      )
    );
    const trigger = screen.getByRole('combobox');
    expect(trigger.classList.contains('-s')).toBe(false);
    expect(trigger.textContent).toContain('Select an option');
    fireEvent.click(trigger);
    await screen.findByRole('listbox');
    expect(screen.getByRole('option', { name: 'Alpha' }).getAttribute('aria-selected')).toBe(
      'false'
    );
    fireEvent.click(screen.getByRole('option', { name: 'Alpha' }));
    expect(trigger.classList.contains('-s')).toBe(true);
    fireEvent.click(trigger);
    fireEvent.click(await screen.findByRole('option', { name: 'No workspace' }));
    expect(trigger.classList.contains('-s')).toBe(false);
    expect(trigger.textContent).toContain('Select an option');
  });
  it('does not synthesize dividers without authored e12 or without styling', () => {
    const result = render(
      view(
        { ...base, classesMap: { select: { standard: { outline: { e3: {}, e4: {} } } } } },
        { showDividers: true }
      )
    );
    expect(document.querySelector('.k-sel-e12')).toBeNull();
    result.rerender(view(base, { showDividers: true }));
    expect(document.querySelector('.k-sel-e12')).toBeNull();
  });
  it('projects endpoint Disabled from Headless without disabling the whole control', () => {
    render(
      view({
        ...base,
        classesMap: { select: { standard: { outline: { e3: {}, e4: {}, e8: {} } } } }
      })
    );
    const previous = screen.getByRole('button', { name: 'Previous option' });
    const next = screen.getByRole('button', { name: 'Next option' });
    expect(previous.classList.contains('-d')).toBe(true);
    expect(next.classList.contains('-d')).toBe(false);
    expect(screen.getByRole('combobox').classList.contains('-d')).toBe(false);
    fireEvent.click(next);
    expect(previous.classList.contains('-d')).toBe(false);
    expect(next.classList.contains('-d')).toBe(true);
  });
  it('disables all three controls globally', () => {
    render(view(base, { disabled: true }));
    for (const control of screen.getAllByRole('button').concat(screen.getByRole('combobox')))
      expect((control as HTMLButtonElement).disabled).toBe(true);
  });
  it('diagnoses declared artifact load failures instead of hiding them as unsupported', async () => {
    render(
      view({
        ...base,
        designSystem: 'select-failure',
        loadComponentArtifact: async () => {
          throw new Error('Network failed');
        }
      })
    );
    expect(await screen.findByRole('alert')).toBeTruthy();
  });
});

describe('adaptive sequential presentation', () => {
  const family = defineIconFamily({
    id: 'select-test-icons',
    label: 'Select test icons',
    glyphs: {
      'chevron-left': () => <svg />,
      'chevron-end': () => <svg />,
      'chevron-down': () => <svg />
    }
  });
  const common = {
    e3: {},
    e4: {},
    e6: {},
    e7: {},
    e12: {},
    e8: { s: { all: 'shared-type' }, c: { s: { s: { neutral: { m: 'step-paint' } } } } }
  };
  const select = {
    standard: {
      outline: { ...common, e9: { s: { all: 'compact-width compact-gap' } } },
      underline: common,
      borderless: { ...common, e9: { s: { 'sm:1': 'small-width small-gap' } } }
    }
  };
  const example = (
    profile: 'cursor' | 'touch',
    props: Partial<React.ComponentProps<typeof Select>> = {},
    styled = true
  ) => (
    <IconFamilyProvider families={[family]} family={family.id}>
      <EssentialIconProvider icons={DEFAULT_ESSENTIAL_ICONS}>
        {view(
          {
            ...base,
            classesMap: styled ? { select } : {},
            interactionEnvironment: { profile }
          },
          { sequentialPresentation: 'adaptive', ...props }
        )}
      </EssentialIconProvider>
    </IconFamilyProvider>
  );
  const order = () =>
    Array.from(
      document.querySelectorAll('button'),
      (node) => node.getAttribute('data-direction') ?? node.getAttribute('role')
    );

  it('shares step styling and only activates compact geometry at a published size', () => {
    const classNames = { e8: 'shared-step', e9: 'group-override' };
    const ends = ['previous', 'combobox', 'next'];
    const result = render(example('cursor', { classNames, mode: 'underline' }));
    expect(order()).toEqual(ends);
    expect(document.querySelector('.group-override')).toBeNull();
    const steps = () => document.querySelectorAll('button.shared-step.shared-type.step-paint');
    expect(steps()).toHaveLength(2);
    result.rerender(example('cursor', { classNames, mode: 'borderless', size: 'md' }));
    expect(order()).toEqual(ends);
    result.rerender(example('cursor', { classNames, mode: 'borderless', size: 'sm' }));
    expect(order()).toEqual(['combobox', 'previous', 'next']);
    expect(
      document.querySelectorAll('.group-override.small-width.small-gap > button.shared-step')
    ).toHaveLength(2);
    expect(steps()).toHaveLength(2);
    result.rerender(example('cursor', { classNames }));
    expect(
      document.querySelectorAll('.compact-width.compact-gap > button.shared-step')
    ).toHaveLength(2);
    expect(steps()).toHaveLength(2);
  });

  it('keeps ordinary steps by default and only groups for a styled cursor profile', () => {
    const result = render(example('cursor', { sequentialPresentation: undefined }));
    const ends = ['previous', 'combobox', 'next'];
    expect(order()).toEqual(ends);
    result.rerender(example('touch'));
    expect(order()).toEqual(ends);
    fireEvent.click(screen.getByRole('button', { name: 'Next option' }));
    const trigger = screen.getByRole('combobox');
    result.rerender(example('cursor'));
    expect(order()).toEqual(['combobox', 'previous', 'next']);
    expect(screen.getByRole('combobox')).toBe(trigger);
    expect(trigger.textContent).toContain('Charlie');
    expect(trigger.querySelector('button')).toBeNull();
    result.rerender(example('cursor', {}, false));
    expect(order()).toEqual(ends);
    expect(screen.getByRole('combobox').textContent).toContain('Charlie');
    result.rerender(example('cursor', { sequential: false, loop: true }));
    expect(order()).toEqual(['combobox']);
    expect(document.querySelector('.k-sel-e12')).toBeNull();
  });

  it('preserves bounded and looping behavior, trigger focus ownership and one divider', () => {
    const props = { showDividers: true, fieldIndicator: { initialValue: 'a' } };
    const result = render(example('cursor', props));
    const trigger = screen.getByRole('combobox');
    const previous = screen.getByRole<HTMLButtonElement>('button', { name: 'Previous option' });
    const next = screen.getByRole<HTMLButtonElement>('button', { name: 'Next option' });
    expect(previous.disabled).toBe(true);
    expect(document.querySelectorAll('.k-sel-e12')).toHaveLength(1);
    fireEvent.focus(next);
    expect(trigger.closest('.k-sel-e3')?.querySelector('.k-sel-x2.-f')).toBeNull();
    fireEvent.click(next);
    expect(trigger.textContent).toContain('Charlie');
    expect(next.disabled).toBe(true);
    expect(screen.getByRole('combobox', { description: 'Changed' })).toBe(trigger);
    expect(screen.queryByRole('listbox')).toBeNull();
    result.rerender(example('cursor', { ...props, loop: true, showChevron: false }));
    expect(document.querySelector('.k-sel-e12')).toBeNull();
    expect(next.disabled).toBe(false);
    fireEvent.click(next);
    expect(trigger.textContent).toContain('Alpha');
    expect(trigger.hasAttribute('aria-describedby')).toBe(false);
    result.rerender(example('cursor', { ...props, disabled: true }));
    expect(previous.disabled && next.disabled).toBe(true);
  });
});

describe('Select field indicator and option references', () => {
  const accent = { h: 'accent', m: 'accent' };
  const colors = {
    primary: accent,
    novelty: accent,
    attention: accent,
    warning: accent,
    neutral: accent
  };
  const badge = { c: { s: { s: colors } } };
  const styled: KiskadeeContextValue = {
    ...base,
    classesMap: {
      select: { standard: { outline: { e3: {}, e4: {}, e6: {}, e12: {} } } },
      dropdown: {
        e1: {},
        e2: {},
        e4: {},
        e8: { d: 'generic-end-spacing' },
        e10: {},
        e12: { s: { 'md:1': 'dot-spacing', 'lg:1': 'dot-spacing-large' } }
      },
      badge: {
        e1: { ...badge, rr: { all: 'rounded-reference' }, rp: { all: 'pill-reference' } },
        e2: badge,
        e5: badge
      }
    }
  };
  const marker = () =>
    screen
      .getByRole('combobox')
      .querySelector('[data-field-indicator]')
      ?.getAttribute('data-field-indicator');

  it('adds logical spacing to the marker using Select size without moving the divider into it', () => {
    const sheet = mountSelectStyles();
    try {
      const e14 = { s: { 'md:1': 'marker-medium', 'lg:1': 'marker-large' } };
      const context = {
        ...styled,
        classesMap: {
          ...styled.classesMap,
          select: { standard: { outline: { e3: {}, e4: {}, e6: {}, e12: {}, e14 } } }
        }
      };
      const result = render(view(context, { fieldIndicator: true, size: 'md', dir: 'ltr' }));
      const trigger = screen.getByRole('combobox');
      const dot = trigger.querySelector('.k-fmi')!;
      expect(dot.classList).toContain('marker-medium');
      expect(dot.hasAttribute('data-field-indicator')).toBe(false);
      expect(getComputedStyle(dot).paddingInlineStart).toBe('var(--k-pdl)');
      expect(getComputedStyle(dot).paddingInlineEnd).toBe('var(--k-pdr)');
      result.rerender(
        view(context, { fieldIndicator: true, size: 'lg', dir: 'rtl', required: true })
      );
      expect(trigger.querySelector('[data-field-indicator="required"]')).toBe(dot);
      expect(dot.classList).toContain('marker-large');
      expect(dot.classList).not.toContain('marker-medium');
      expect(getComputedStyle(dot).paddingInlineStart).toBe('var(--k-pdl)');
      expect(getComputedStyle(dot).paddingInlineEnd).toBe('var(--k-pdr)');
      expect(dot.nextElementSibling).toBe(trigger.querySelector('.k-sel-e12'));
      result.rerender(
        view(
          { ...context, classesMap: { ...context.classesMap, badge: undefined } },
          { fieldIndicator: true }
        )
      );
      expect(dot.classList).not.toContain('k-sel-e14');
      result.rerender(view(styled, { fieldIndicator: true, required: true }));
      expect(trigger.querySelector('.k-fmi')).toBe(dot);
      expect(dot.classList).not.toContain('k-sel-e14');
      expect(getComputedStyle(dot).paddingInlineStart).toBe('0');
      expect(getComputedStyle(dot).paddingInlineEnd).toBe('0');
    } finally {
      sheet.remove();
    }
  });

  it('preserves descriptions and validation semantics with or without the marker', () => {
    const form = (
      fieldIndicator: boolean,
      validationStatus?: 'error' | 'warning',
      disabled = false
    ) => (
      <>
        <span id="hint">Workspace hint</span>
        {view(styled, {
          required: true,
          fieldIndicator: fieldIndicator && { labels: { error: 'Invalid' } },
          validationStatus,
          disabled,
          'aria-describedby': 'hint',
          message: 'Use an active workspace.'
        })}
      </>
    );
    const result = render(form(false, 'error'));
    const trigger = screen.getByRole('combobox');
    expect(trigger.getAttribute('aria-required')).toBe('true');
    expect(trigger.getAttribute('aria-invalid')).toBe('true');
    expect(
      screen.getByRole('combobox', { description: 'Workspace hint Use an active workspace.' })
    ).toBe(trigger);
    expect(trigger.querySelector('.k-sel-x3')).toBeNull();
    result.rerender(form(true, 'error'));
    expect(marker()).toBe('error');
    expect(
      screen.getByRole('combobox', {
        description: 'Workspace hint Invalid Use an active workspace.'
      })
    ).toBe(trigger);
    result.rerender(form(true, 'warning'));
    expect(marker()).toBe('warning');
    expect(trigger.hasAttribute('aria-invalid')).toBe(false);
    result.rerender(form(true));
    expect(marker()).toBe('required');
    result.rerender(form(true, undefined, true));
    expect(marker()).toBeUndefined();
  });

  it('tracks confirmed edits and clearing from an explicitly empty reference, not the active option', async () => {
    const settings = {
      fieldIndicator: { initialValue: null },
      defaultValue: null,
      suggestedValue: 'a',
      options: [{ value: 'none', label: 'Clear', kind: 'none' as const }, ...options]
    };
    const result = render(view(styled, settings));
    const trigger = screen.getByRole('combobox');
    const divider = trigger.querySelector('.k-sel-e12')!;
    expect(divider.classList.contains('k-sel-e12a')).toBe(true);
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    await screen.findByRole('listbox');
    fireEvent.keyDown(trigger, { key: 'End' });
    expect(marker()).toBeUndefined();
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(trigger.textContent).toContain('Charlie');
    expect(marker()).toBe('changed');
    expect(divider.classList.contains('k-sel-e12a')).toBe(false);
    expect(
      document.getElementById(trigger.getAttribute('aria-describedby')!)?.textContent
    ).toBeTruthy();
    fireEvent.click(trigger);
    fireEvent.click(await screen.findByRole('option', { name: 'Clear' }));
    expect(marker()).toBeUndefined();
    expect(trigger.querySelector('.k-sel-e12')).toBe(divider);
    result.rerender(view(styled, { ...settings, showChevron: false }));
    fireEvent.click(screen.getByRole('button', { name: 'Next option' }));
    expect(marker()).toBe('changed');
    expect(trigger.querySelector('.k-sel-e12')).toBeNull();
  });

  it('omits the divider lane without Badge and retains accessible descriptions and list references', async () => {
    const sheet = mountSelectStyles();
    try {
      render(
        view(
          { ...styled, classesMap: { ...styled.classesMap, badge: undefined } },
          {
            fieldIndicator: { initialValue: 'c' },
            optionReferences: { lastSaved: 'a', presentation: 'dot' }
          }
        )
      );
      const trigger = screen.getByRole('combobox', { description: 'Changed' });
      expect(getComputedStyle(trigger.querySelector('.k-sel-x3')!).display).toBe('none');
      fireEvent.click(trigger);
      const fallback = await screen.findByRole('option', { name: /Alpha.*Last saved/ });
      expect(fallback.querySelector('.generic-end-spacing')).not.toBeNull();
      expect(fallback.querySelector('.k-ddn-e12')).toBeNull();
    } finally {
      sheet.remove();
    }
  });

  it('uses only accepted controlled values, independently of saved references and validation', () => {
    const tree = (value: string | null, validationStatus?: 'error') =>
      view(styled, {
        value,
        fieldIndicator: { initialValue: 'a' },
        optionReferences: { lastSaved: 'c' },
        validationStatus
      });
    const result = render(tree('a'));
    fireEvent.click(screen.getByRole('button', { name: 'Next option' }));
    expect(marker()).toBeUndefined();
    result.rerender(tree('c', 'error'));
    expect(marker()).toBe('error');
    result.rerender(tree('c'));
    expect(marker()).toBe('changed');
    result.rerender(tree(null));
    expect(marker()).toBe('changed');
    result.rerender(tree('a'));
    expect(marker()).toBeUndefined();
  });

  it.each([
    'text',
    'dot',
    undefined
  ] as const)('keeps both %s references on one row, separate from the checked value', async (presentation) => {
    render(
      view(styled, {
        optionReferences: {
          systemDefault: 'a',
          lastSaved: 'a',
          presentation,
          labels: { systemDefault: 'Preset', lastSaved: 'Saved' }
        }
      })
    );
    const trigger = screen.getByRole('combobox');
    fireEvent.click(trigger);
    const row = await screen.findByRole('option', { name: /Alpha.*Preset.*Saved/ });
    expect(screen.getAllByRole('option')).toHaveLength(3);
    expect(row.getAttribute('aria-selected')).toBe('true');
    expect(row.querySelectorAll('.k-ddn-e8 [data-option-reference]')).toHaveLength(2);
    expect(row.querySelector('.k-ddn-e8.generic-end-spacing')).not.toBeNull();
    expect(row.querySelectorAll('.k-ddn-e12')).toHaveLength(presentation === 'dot' ? 1 : 0);
    if (presentation === 'dot') {
      expect(row.querySelectorAll('.k-ddn-e8 > .dot-spacing .k-bdg-e5')).toHaveLength(2);
      expect(within(row).getByRole('img', { name: 'Preset' }).title).toBe('Preset');
      expect(within(row).getByRole('img', { name: 'Saved' }).title).toBe('Saved');
    } else {
      expect(within(row).getByText('Preset')).toBeTruthy();
      expect(within(row).getByText('Saved')).toBeTruthy();
    }
    expect(row.querySelectorAll('.rounded-reference')).toHaveLength(presentation === 'dot' ? 0 : 2);
    expect(row.querySelectorAll('.pill-reference')).toHaveLength(0);
    expect(row.querySelectorAll('button')).toHaveLength(0);
    expect(trigger.textContent).not.toMatch(/Preset|Saved/);
    fireEvent.click(screen.getByRole('option', { name: 'Charlie' }));
    expect(marker()).toBeUndefined();
    fireEvent.click(trigger);
    expect(
      (await screen.findByRole('option', { name: /Alpha.*Preset.*Saved/ })).getAttribute(
        'aria-selected'
      )
    ).toBe('false');
    expect(screen.getByRole('option', { name: 'Charlie' }).getAttribute('aria-selected')).toBe(
      'true'
    );
  });

  it.each([
    base,
    { ...base, classesMap: { select: styled.classesMap.select } }
  ])('exposes references as text without Dropdown and preserves typeahead', async (context) => {
    render(
      view(context, {
        optionReferences: { systemDefault: 'a', lastSaved: 'c' },
        options: [options[0]!, { value: 'c', label: <b>Charlie</b>, textValue: 'Workspace C' }]
      })
    );
    const trigger = screen.getByRole('combobox');
    fireEvent.click(trigger);
    expect(await screen.findByRole('option', { name: /Alpha.*Default/ })).toBeTruthy();
    expect(screen.getByRole('option', { name: /Charlie.*Last saved/ })).toBeTruthy();
    fireEvent.keyDown(trigger, { key: 'Escape' });
    fireEvent.keyDown(trigger, { key: 'w' });
    expect(trigger.textContent).toContain('Charlie');
    expect(trigger.textContent).not.toContain('Last saved');
  });
});

describe('Select list resource, viewport and portal handoff', () => {
  const styled: KiskadeeContextValue = {
    ...base,
    classesMap: {
      select: { standard: { outline: { e3: {}, e4: {}, e7: {} } } },
      dropdown: { e1: {}, e2: {}, e4: {}, e10: {} }
    }
  };
  it.each([
    { panel: 'painted', expectedClass: 'badge-on-subtle' },
    { panel: 'border-only', expectedClass: 'badge-on-vivid' },
    { panel: 'headless', expectedClass: 'badge-on-vivid' }
  ])('gives an option Badge $expectedClass in a $panel list on a vivid host', async ({
    panel,
    expectedClass
  }) => {
    const context = {
      ...styled,
      componentArtifacts: {
        dropdown: {
          formatVersion: 3,
          component: 'dropdown',
          capabilities: panel === 'painted' ? { panelFill: true } : {}
        }
      },
      classesMap: {
        ...styled.classesMap,
        dropdown:
          panel === 'headless'
            ? undefined
            : {
                ...styled.classesMap.dropdown,
                e1: {
                  c: {
                    s: {
                      s: {
                        neutral: { m: panel === 'painted' ? 'panel-background' : 'panel-border' }
                      }
                    }
                  }
                }
              },
        badge: {
          e1: {
            c: {
              s: { s: { attention: { m: 'badge-on-subtle' } } },
              v: { s: { attention: { m: 'badge-on-vivid' } } }
            }
          }
        }
      }
    };
    render(
      <SurfaceContextProvider value="onVivid">
        {view(context, {
          options: [
            options[0]!,
            { value: 'new', textValue: 'New', label: <Badge data-testid="option-badge">New</Badge> }
          ]
        })}
      </SurfaceContextProvider>
    );
    fireEvent.click(screen.getByRole('combobox'));
    const option = await screen.findByRole('option', { name: 'New' });
    expect(within(option).getByTestId('option-badge').classList).toContain(expectedClass);
  });
  it('composes a native scroll viewport for long lists and keeps option semantics', async () => {
    render(
      view(styled, {
        options: Array.from({ length: 80 }, (_, i) => ({ value: String(i), label: `Option ${i}` }))
      })
    );
    fireEvent.click(screen.getByRole('combobox'));
    const list = await screen.findByRole('listbox');
    const viewport = list.querySelector('.k-ddn-e1 > .k-ddn-x3 > .k-ddn-x4');
    expect(viewport).toBeTruthy();
    expect(viewport!.querySelectorAll('[role="option"]')).toHaveLength(80);
    fireEvent.click(screen.getByRole('option', { name: 'Option 79' }));
    expect(screen.getByRole('combobox').textContent).toContain('Option 79');
  });
  it.each([
    false,
    true
  ])('preserves explicit and inherited RTL with styled=%s', async (useStyle) => {
    const ctx = useStyle ? styled : base;
    const result = render(<div dir="rtl">{view(ctx)}</div>);
    fireEvent.click(screen.getByRole('combobox'));
    expect((await screen.findByRole('listbox')).getAttribute('dir')).toBe('rtl');
    result.rerender(<div dir="ltr">{view(ctx, { dir: 'rtl' })}</div>);
    expect(screen.getByRole('listbox').getAttribute('dir')).toBe('rtl');
  });
  it.each([
    'core',
    'palette'
  ] as const)('reports and retries a failed Dropdown %s map', async (failedKind) => {
    let failed = true;
    const load = vi.fn(async (component: string, request: { kind: string }) => {
      if (component === 'dropdown' && request.kind === failedKind && failed)
        throw new Error('Map failed');
      return {
        formatVersion: 3,
        component,
        classMap: component === 'select' ? styled.classesMap.select : styled.classesMap.dropdown
      };
    });
    render(
      view({
        ...base,
        designSystem: `dropdown-map-failure-${failedKind}`,
        componentArtifacts: {
          select: { formatVersion: 3, component: 'select', options: {}, modes: ['outline'] },
          dropdown: { formatVersion: 3, component: 'dropdown' }
        },
        loadComponentClassMap: load
      })
    );
    await waitFor(() => expect(screen.getByRole('combobox').className).toContain('k-sel-e4'));
    expect(await screen.findByRole('alert')).toHaveProperty(
      'textContent',
      expect.stringContaining('Dropdown')
    );
    expect(document.querySelector('.k-ddn-e1')).toBeNull();
    failed = false;
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
    fireEvent.click(screen.getByRole('combobox'));
    expect((await screen.findByRole('listbox')).querySelector('.k-ddn-e1')).toBeTruthy();
  });
});

it('projects cursor preferences to the trigger and both sequential actions and removes overrides', () => {
  const result = render(view({ ...base, controlCursor: { value: 'default', scope: 'web' } }));
  const owners = [
    screen.getByRole('combobox'),
    screen.getByRole('button', { name: 'Previous option' }),
    screen.getByRole('button', { name: 'Next option' })
  ];
  for (const owner of owners) expect(owner.style.getPropertyValue('--k-cc')).toBe('default');
  result.rerender(view({ ...base, controlCursor: { value: 'pointer', scope: 'web' } }));
  for (const owner of owners) expect(owner.style.getPropertyValue('--k-cc')).toBe('pointer');
  expect((owners[1] as HTMLButtonElement).disabled).toBe(true);
  result.rerender(view());
  for (const owner of owners) expect(owner.style.getPropertyValue('--k-cc')).toBe('');
});
