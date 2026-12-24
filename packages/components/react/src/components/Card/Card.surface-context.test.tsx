/** @vitest-environment jsdom */

import { stateActivator as cn } from '@kiskadee/core';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  KiskadeeContext,
  type KiskadeeContextValue
} from '../../shared/contexts/KiskadeeContext.tsx';
import {
  SurfaceContextProvider,
  useSurfaceContext
} from '../../shared/contexts/SurfaceContext.tsx';
import { Badge } from '../Badge/Badge.tsx';
import { Button } from '../Button/Button.tsx';
import { Card, CardAction } from './Card.tsx';

vi.mock('@kiskadee/react-headless', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  ...(await import('../../../../../headless/react/src/components/card/Card.tsx'))
}));

const badgeRelationClasses = {
  d: 'button-badge-relation',
  s: {
    'sm:1': 'button-badge-relation-small',
    'md:1': 'button-badge-relation-medium',
    'lg:1': 'button-badge-relation-large'
  }
};

const context: KiskadeeContextValue = {
  classesMap: {
    badge: {
      e1: {
        c: {
          s: { s: { attention: { m: 'badge-on-subtle' } } },
          v: { s: { attention: { m: 'badge-on-vivid' } } }
        }
      }
    },
    button: { e1: {}, e2: {}, e3: {}, e7: badgeRelationClasses },
    card: {
      e1: {
        c: {
          v: { s: { neutral: { ll: 'standard-lowest' } }, a: { neutral: { ll: 'opaque-lowest' } } }
        }
      }
    }
  },
  designSystem: 'test',
  segment: 'default',
  theme: 'light',
  setDesignSystem: () => {},
  setSegment: () => {},
  setTheme: () => {},
  global: {},
  componentArtifacts: {
    button: {
      formatVersion: 3,
      component: 'button',
      ...{
        contentSurfaceContext: {
          default: {
            light: {
              onVivid: {
                standard: {
                  primary: {
                    high: { rest: 'onSubtle' }
                  }
                }
              }
            }
          }
        }
      }
    },
    card: {
      formatVersion: 3,
      component: 'card',
      ...{
        contentSurfaceContext: {
          default: {
            light: {
              onSubtle: {
                standard: {
                  neutral: {
                    medium: {
                      rest: 'onSubtle',
                      selected: 'onVivid',
                      disabled: 'onVivid'
                    },
                    low: { rest: 'onSubtle', selected: 'onVivid' }
                  },
                  primary: {
                    high: { rest: 'onVivid' }
                  }
                }
              },
              onVivid: {
                alternative: { neutral: { lowest: { rest: 'onSubtle' } } },
                standard: {
                  neutral: {
                    lowest: { rest: 'inherit' },
                    low: { rest: 'onSubtle' }
                  },
                  primary: {
                    high: { rest: 'onVivid' }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

function SurfaceProbe({ testId }: { testId: string }) {
  return <output data-testid={testId}>{useSurfaceContext()}</output>;
}

afterEach(cleanup);

describe('Card Surface Context', () => {
  it.each([Card, CardAction])('switches paint and descendant context together', (Component) => {
    const tree = (intent: 'neutral' | 'neutral-alt') => (
      <KiskadeeContext.Provider value={context}>
        <SurfaceContextProvider value="onVivid">
          <Component data-testid="card" intent={intent} emphasis="lowest">
            <SurfaceProbe testId="child" />
          </Component>
        </SurfaceContextProvider>
      </KiskadeeContext.Provider>
    );
    const result = render(tree('neutral'));
    expect(result.getByTestId('card').className).toContain('standard-lowest');
    expect(result.getByTestId('child').textContent).toBe('onVivid');
    result.rerender(tree('neutral-alt'));
    expect(result.getByTestId('card').className).toContain('opaque-lowest');
    expect(result.getByTestId('child').textContent).toBe('onSubtle');
  });
  it.each([
    Card,
    CardAction
  ])('keeps clipped content on one root without forwarding the visual prop', (Component) => {
    const result = render(
      <KiskadeeContext.Provider value={context}>
        <Component clipContent data-testid="card">
          <span data-testid="child">Content</span>
        </Component>
      </KiskadeeContext.Provider>
    );
    const card = result.getByTestId('card');

    expect(card.tagName).toBe(Component === Card ? 'DIV' : 'BUTTON');
    expect(card.className).toContain('k-crd-e1a');
    expect(card.hasAttribute('clipContent')).toBe(false);
    expect(card.firstElementChild).toBe(result.getByTestId('child'));
  });

  it('composes recursively through nested Cards, Button, and Badge without forced alternation', () => {
    const result = render(
      <KiskadeeContext.Provider value={context}>
        <SurfaceContextProvider value="onSubtle">
          <Card intent="primary" emphasis="high">
            <SurfaceProbe testId="outer-card-surface" />
            <Card intent="neutral" emphasis="low">
              <SurfaceProbe testId="inner-subtle-card-surface" />
              <Card intent="primary" emphasis="high">
                <SurfaceProbe testId="inner-vivid-card-surface" />
                <Button intent="primary" emphasis="high">
                  <Button.Label>Continue</Button.Label>
                  <Button.Badge placement="inline-end">
                    <Badge data-testid="nested-badge">1</Badge>
                  </Button.Badge>
                </Button>
              </Card>
            </Card>
          </Card>
        </SurfaceContextProvider>
      </KiskadeeContext.Provider>
    );

    expect(result.getByTestId('outer-card-surface').textContent).toBe('onVivid');
    expect(result.getByTestId('inner-subtle-card-surface').textContent).toBe('onSubtle');
    expect(result.getByTestId('inner-vivid-card-surface').textContent).toBe('onVivid');
    expect(result.getByTestId('nested-badge').className).toContain('badge-on-subtle');
  });

  it('publishes the resolved uncontrolled selected state from CardAction', () => {
    const result = render(
      <KiskadeeContext.Provider value={context}>
        <CardAction defaultControlState={false}>
          <SurfaceProbe testId="action-surface" />
        </CardAction>
      </KiskadeeContext.Provider>
    );
    const action = result.getByRole('button');

    expect(result.container.firstElementChild).toBe(action);
    expect(result.getByTestId('action-surface').textContent).toBe('onSubtle');
    fireEvent.click(action);
    expect(result.getByTestId('action-surface').textContent).toBe('onVivid');
  });

  it('publishes the disabled output for a natively disabled CardAction', () => {
    const result = render(
      <KiskadeeContext.Provider value={context}>
        <CardAction disabled>
          <SurfaceProbe testId="disabled-action-surface" />
        </CardAction>
      </KiskadeeContext.Provider>
    );

    expect(result.getByRole<HTMLButtonElement>('button').disabled).toBe(true);
    expect(result.getByTestId('disabled-action-surface').textContent).toBe('onVivid');
  });

  it.each([
    'pending',
    'disabled'
  ] as const)('keeps selected semantics while %s surface and descendants use Rest fallback', (terminal) => {
    const content = (active: boolean) => (
      <KiskadeeContext.Provider value={context}>
        <CardAction
          controlState
          emphasis="low"
          disabled={active && terminal === 'disabled'}
          status={active && terminal === 'pending' ? 'pending' : undefined}
        >
          <SurfaceProbe testId="selected-terminal-surface" />
        </CardAction>
      </KiskadeeContext.Provider>
    );
    const result = render(content(false));
    const action = result.getByRole('button');
    expect(action.classList.contains(cn.selected)).toBe(true);
    expect(result.getByTestId('selected-terminal-surface').textContent).toBe('onVivid');
    result.rerender(content(true));
    expect(action.classList.contains(cn.selected)).toBe(false);
    expect(action.getAttribute('aria-pressed')).toBe('true');
    expect(result.getByTestId('selected-terminal-surface').textContent).toBe('onSubtle');
    result.rerender(content(false));
    expect(action.classList.contains(cn.selected)).toBe(true);
    expect(result.getByTestId('selected-terminal-surface').textContent).toBe('onVivid');
  });

  it('lets Headless suppress forced transient classes when CardAction is disabled', () => {
    const result = render(
      <KiskadeeContext.Provider value={context}>
        <CardAction disabled status="hover">
          Action
        </CardAction>
      </KiskadeeContext.Provider>
    );
    const action = result.getByRole('button');
    expect(action.classList.contains(cn.disabled)).toBe(true);
    expect(action.classList.contains(cn.hover)).toBe(false);
    expect(action.classList.contains(cn.nativeInteraction)).toBe(false);
  });
});

it('isolates nested translucency and preserves the produced surface, borders and shadow', () => {
  const value: KiskadeeContextValue = {
    ...context,
    classesMap: {
      card: {
        e1: {
          e: { tr: { 's.medium': 'soft', 'v.medium': 'strong' }, h: 'elevation' },
          b: { s: { s: { primary: { h: { on: 'edge', off: 'clear', adaptive: true } } } } }
        }
      }
    }
  };
  const view = render(
    <KiskadeeContext.Provider value={value}>
      <Card intent="primary" emphasis="high" shadow translucencyEffect="medium" data-testid="outer">
        <SurfaceProbe testId="surface" />
        <Card data-testid="inner" />
        <CardAction data-testid="action" translucencyEffect="medium">
          Action
        </CardAction>
      </Card>
    </KiskadeeContext.Provider>
  );
  const outer = view.getByTestId('outer');
  expect(outer.className.split(' ')).toEqual(
    expect.arrayContaining(['edge', 'soft', 'k-tlca', 'elevation'])
  );
  expect(outer.hasAttribute('translucencyEffect')).toBe(false);
  expect(view.getByTestId('surface').textContent).toBe('onVivid');
  expect(view.getByTestId('inner').classList.contains('k-tlca')).toBe(false);
  expect(view.getByTestId('action').classList.contains('strong')).toBe(true);
});

it.each([
  Card,
  CardAction
])('applies blur defaults only when requested and lets the instance override them', (Component) => {
  const value: KiskadeeContextValue = {
    ...context,
    classesMap: {
      card: {
        e1: {
          e: {
            bb: { low: 'blur', 's.auto': 'soft' },
            tr: { 's.medium': 'soft', 's.high': 'strong' }
          }
        }
      }
    }
  };
  const tree = (blur: false | 'low', level?: false | 'high') => (
    <KiskadeeContext.Provider value={value}>
      <Component data-testid="target" backdropBlurEffect={blur} translucencyEffect={level}>
        Title
      </Component>
    </KiskadeeContext.Provider>
  );
  const view = render(tree('low'));
  const el = view.getByTestId('target');
  expect(el.hasAttribute('backdropBlurEffect')).toBe(false);
  expect(el.className.split(' ')).toEqual(expect.arrayContaining(['blur', 'soft']));
  view.rerender(tree('low', 'high'));
  expect(el.classList.contains('strong')).toBe(true);
  expect(el.classList.contains('soft')).toBe(false);
  view.rerender(tree('low', false));
  expect(el.classList.contains('k-tlca')).toBe(false);
  expect(el.classList.contains('blur')).toBe(true);
  view.rerender(tree(false));
  expect(el.classList.contains('blur')).toBe(false);
  expect(el.classList.contains('k-tlc')).toBe(true);
});
