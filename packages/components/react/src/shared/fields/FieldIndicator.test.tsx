// @vitest-environment jsdom
import { cleanup, render, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { Badge } from '../../components/Badge/index.ts';
import { KiskadeeContext, type KiskadeeContextValue } from '../contexts/KiskadeeContext.tsx';
import { SurfaceContextProvider } from '../contexts/SurfaceContext.tsx';
import {
  FieldIndicator,
  getOptionReferences,
  OptionReferences,
  useFieldIndicator
} from './FieldIndicator.tsx';

const base: KiskadeeContextValue = {
  designSystem: 'field-indicator-test',
  theme: 'light',
  segment: 'default',
  setDesignSystem() {},
  setSegment() {},
  setTheme() {},
  classesMap: {
    badge: {
      e5: {
        c: {
          s: { s: { neutral: { h: 'ordinary' } }, a: { neutral: { h: 'muted' } } },
          v: { s: { neutral: { h: 'inverted' } } }
        }
      }
    }
  }
};

function Example({ enabled = true }: { enabled?: boolean }) {
  const marker = useFieldIndicator({ fieldIndicator: enabled, value: '', required: true });
  return marker && <FieldIndicator marker={marker} />;
}

afterEach(cleanup);

it('uses muted neutral only for a required field on a surface with an alternative', () => {
  const view = render(
    <KiskadeeContext.Provider value={base}>
      <Badge.Dot intent="neutral" />
      <Example />
    </KiskadeeContext.Provider>
  );
  expect(view.container.querySelector('.k-fmi .muted')).not.toBeNull();
  expect(view.container.querySelector(':scope > .ordinary')).not.toBeNull();
});

it('matches the exact field intent and surface, keeping its description without an available dot', () => {
  const context = {
    ...base,
    classesMap: {
      badge: {
        e5: {
          c: {
            s: { s: { primary: { h: 'ordinary' } }, a: { primary: { h: 'field' } } },
            v: { s: { primary: { m: 'wrong-emphasis' } } }
          }
        }
      }
    }
  };
  const tree = (surfaceContext: 'onSubtle' | 'onVivid') => (
    <KiskadeeContext.Provider value={context}>
      <Badge.Dot intent="primary" />
      <FieldIndicator
        marker={{ status: 'changed', descriptionId: 'review', description: 'Edited' }}
        surfaceContext={surfaceContext}
        relationClassName="field-gap"
      />
    </KiskadeeContext.Provider>
  );
  const view = render(tree('onSubtle'));
  expect(view.container.querySelector(':scope > .ordinary')).not.toBeNull();
  expect(view.container.querySelector('.field-gap .field')).not.toBeNull();
  view.rerender(tree('onVivid'));
  expect(view.container.querySelector('.k-fmi[data-unavailable]')).not.toBeNull();
  expect(view.container.querySelector('.field-gap, .k-fmi .k-bdg-e5')).toBeNull();
  expect(view.getByText('Edited').id).toBe('review');
});

it('falls back per reference on the option surface and applies group spacing only to painted dots', () => {
  const text = { c: { s: { s: { novelty: { m: 'label' } } } } };
  const context = {
    ...base,
    classesMap: {
      badge: {
        e1: text,
        e2: text,
        e5: {
          c: {
            s: {
              s: { novelty: { m: 'wrong-emphasis' }, primary: { h: 'ordinary' } },
              a: { primary: { h: 'saved-dot' } }
            },
            v: { s: { novelty: { h: 'default-dot' } } }
          }
        }
      }
    }
  };
  const tree = (surface: 'onSubtle' | 'onVivid', lastSaved?: string) => (
    <KiskadeeContext.Provider value={context}>
      <SurfaceContextProvider value={surface}>
        <OptionReferences
          references={getOptionReferences({ systemDefault: 'air', lastSaved }, 'air')}
          presentation="dot"
          dotGroup={({ children }) => <span data-testid="group">{children}</span>}
        />
      </SurfaceContextProvider>
    </KiskadeeContext.Provider>
  );
  const view = render(tree('onSubtle'));
  expect(view.getByText('Default').closest('.k-bdg-e1')).not.toBeNull();
  expect(view.queryByTestId('group')).toBeNull();
  view.rerender(tree('onSubtle', 'air'));
  expect(view.getByTestId('group').contains(view.getByText('Default'))).toBe(false);
  expect(view.getByRole('img', { name: 'Last saved' }).classList).toContain('saved-dot');
  view.rerender(tree('onVivid', 'air'));
  expect(view.getByRole('img', { name: 'Default' }).classList).toContain('default-dot');
  expect(view.getByText('Last saved').closest('.k-bdg')).toBeNull();
});

it('loads no disabled feature and keeps failed optional resources out of the focus order', async () => {
  const load = vi.fn(async () => {
    throw new Error('Badge unavailable');
  });
  const tree = (enabled: boolean) => (
    <KiskadeeContext.Provider value={{ ...base, loadComponentArtifact: load }}>
      <Example enabled={enabled} />
      {enabled && (
        <OptionReferences references={getOptionReferences({ systemDefault: 'road' }, 'road')} />
      )}
    </KiskadeeContext.Provider>
  );
  const view = render(tree(false));
  expect(load).not.toHaveBeenCalled();
  view.rerender(tree(true));
  await waitFor(() => expect(load).toHaveBeenCalledWith('badge'));
  expect(view.getByText('Default')).toBeTruthy();
  expect(view.queryByRole('button')).toBeNull();
  expect(view.container.querySelector('.k-fmi[data-unavailable]')).not.toBeNull();
});
