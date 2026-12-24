/** @vitest-environment jsdom */
import type { ComponentClassMapArtifactJSON } from '@kiskadee/web-builder/types';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { createElement as h } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import {
  type ComponentClassMapScope,
  KiskadeeContext,
  type KiskadeeContextValue
} from './KiskadeeContext.tsx';
import { useComponentClassMap, useComponentClassMapResolution } from './useComponentClassMap.ts';

type TextFieldClassMap = Record<string, any>;

const coreClassMap = {
  standard: {
    outline: {
      e1: {},
      e3: {
        d: 'control-core',
        p: {
          connected: {
            all: 'control-projection-all',
            'md:1': 'control-projection-medium-core'
          },
          disclosure: {
            all: 'control-disclosure-all'
          }
        },
        s: {
          'md:1': 'control-size'
        },
        rr: {
          'md:1': 'control-radius'
        }
      },
      e4: {
        s: {
          'md:1': 'input-size'
        }
      }
    }
  }
} satisfies TextFieldClassMap;

const paletteClassMap = {
  standard: {
    outline: {
      e3: {
        c: {
          s: {
            s: {
              neutral: {
                m: 'control-color'
              }
            }
          }
        }
      },
      e4: {
        c: {
          s: {
            s: {
              neutral: {
                m: 'input-color'
              }
            }
          }
        }
      }
    }
  }
} satisfies TextFieldClassMap;

function createContextValue(
  designSystem = 'empty-e1-test',
  overrides: Partial<KiskadeeContextValue> = {}
): KiskadeeContextValue {
  return {
    classesMap: {},
    segment: 'default',
    theme: 'light',
    setSegment: () => {},
    setTheme: () => {},
    designSystem,
    setDesignSystem: () => {},
    artifactVersion: '1',
    loadComponentClassMap: async <T,>(
      componentName: string,
      scope: ComponentClassMapScope
    ): Promise<T | undefined> => {
      if (componentName !== 'textField') return undefined;

      const artifact: ComponentClassMapArtifactJSON<TextFieldClassMap> = {
        formatVersion: 3,
        component: 'textField',
        classMap: scope.kind === 'core' ? coreClassMap : paletteClassMap
      };

      return artifact as T;
    },
    ...overrides
  };
}

function Probe({ testId = 'merged-class-map' }: { testId?: string }) {
  const classMap = useComponentClassMap<TextFieldClassMap>('textField', undefined);
  const outline = classMap?.standard?.outline;

  return h('pre', { 'data-testid': testId }, JSON.stringify(outline ?? null));
}

function SelectionProjectionProbe() {
  const classMap = useComponentClassMap<Record<string, unknown>>('button', undefined);
  return h('pre', { 'data-testid': 'selection-projection-map' }, JSON.stringify(classMap ?? null));
}

it.each([
  true,
  false
])('merges Button selection projections beside element maps (core projection: %s)', async (withCoreProjection) => {
  const value = createContextValue(`selection-projection-${withCoreProjection}`, {
    loadComponentClassMap: async <T,>(componentName: string, scope: ComponentClassMapScope) => {
      if (componentName !== 'button') return undefined;
      return {
        formatVersion: 3,
        component: 'button',
        classMap:
          scope.kind === 'core'
            ? {
                e1: { s: { all: 'root-geometry' } },
                ...(withCoreProjection
                  ? { selectionRest: { e1: { e: { h: 'normal-shadow' } } } }
                  : {})
              }
            : {
                e1: { c: { s: { s: { neutral: { m: 'base-palette' } } } } },
                selectionRest: { e1: { c: { s: { s: { neutral: { h: 'normal-high' } } } } } }
              }
      } as T;
    }
  });
  render(h(KiskadeeContext.Provider, { value }, h(SelectionProjectionProbe)));
  await waitFor(() =>
    expect(screen.getByTestId('selection-projection-map').textContent).toContain('normal-high')
  );
  const merged = JSON.parse(screen.getByTestId('selection-projection-map').textContent ?? '{}');
  expect(merged.e1.s.all).toBe('root-geometry');
  expect(merged.e1.c.s.s.neutral.m).toBe('base-palette');
  expect(merged.selectionRest.e1.c.s.s.neutral.h).toBe('normal-high');
  expect(merged.selectionRest.e1.e?.h).toBe(withCoreProjection ? 'normal-shadow' : undefined);
});

function ResolutionProbe({ testId = 'class-map-resolution' }: { testId?: string }) {
  const { classMap, pending } = useComponentClassMapResolution<TextFieldClassMap>(
    'textField',
    undefined
  );
  const outline = classMap?.standard?.outline;

  return h(
    'pre',
    { 'data-testid': testId },
    JSON.stringify({ classMap: outline ?? null, pending })
  );
}

function readResolution(testId = 'class-map-resolution') {
  return JSON.parse(screen.getByTestId(testId).textContent ?? '{}') as {
    classMap: TextFieldClassMap | null;
    pending: boolean;
  };
}

afterEach(() => {
  cleanup();
});

describe('useComponentClassMap', () => {
  it('preserves core size and projection buckets while overlaying palette colors', async () => {
    render(
      h(
        KiskadeeContext.Provider,
        {
          value: createContextValue()
        },
        h(Probe)
      )
    );

    await waitFor(() => {
      expect(screen.getByTestId('merged-class-map').textContent).toContain('control-size');
    });

    const outline = JSON.parse(screen.getByTestId('merged-class-map').textContent ?? '{}');

    expect(outline.e1).toEqual({});
    expect(outline.e3).toEqual({
      d: 'control-core',
      s: {
        'md:1': 'control-size'
      },
      rr: {
        'md:1': 'control-radius'
      },
      p: {
        connected: {
          all: 'control-projection-all',
          'md:1': 'control-projection-medium-core'
        },
        disclosure: {
          all: 'control-disclosure-all'
        }
      },
      c: {
        s: {
          s: {
            neutral: {
              m: 'control-color'
            }
          }
        }
      }
    });
    expect(outline.e4).toEqual({
      s: {
        'md:1': 'input-size'
      },
      c: {
        s: {
          s: {
            neutral: {
              m: 'input-color'
            }
          }
        }
      }
    });
  });

  it('shares a resolved component map synchronously with later subscribers', async () => {
    const context = createContextValue('shared-snapshot-test');
    render(h(KiskadeeContext.Provider, { value: context }, h(Probe)));

    await waitFor(() => {
      expect(screen.getByTestId('merged-class-map').textContent).toContain('control-color');
    });

    render(
      h(
        KiskadeeContext.Provider,
        { value: context },
        h(Probe, { testId: 'late-subscriber-class-map' })
      )
    );

    expect(screen.getByTestId('late-subscriber-class-map').textContent).toContain('control-color');
  });

  it('does not resurrect a map from before a resolved empty artifact', async () => {
    const { rerender } = render(
      h(
        KiskadeeContext.Provider,
        { value: createContextValue('resolved-map-transition-a') },
        h(ResolutionProbe)
      )
    );

    await waitFor(() => {
      expect(readResolution().classMap).not.toBeNull();
    });

    const emptyLoader: NonNullable<KiskadeeContextValue['loadComponentClassMap']> = async () =>
      undefined;
    rerender(
      h(
        KiskadeeContext.Provider,
        {
          value: createContextValue('resolved-map-transition-b', {
            loadComponentClassMap: emptyLoader
          })
        },
        h(ResolutionProbe)
      )
    );

    await waitFor(() => {
      expect(readResolution()).toEqual({ classMap: null, pending: false });
    });

    const never = new Promise<undefined>(() => {});
    const pendingLoader: NonNullable<KiskadeeContextValue['loadComponentClassMap']> = async <
      T,
    >() => (await never) as T | undefined;
    rerender(
      h(
        KiskadeeContext.Provider,
        {
          value: createContextValue('resolved-map-transition-c', {
            loadComponentClassMap: pendingLoader
          })
        },
        h(ResolutionProbe)
      )
    );

    expect(readResolution()).toEqual({ classMap: null, pending: true });
  });

  it('preserves the previous map when a replacement provider has no loader', async () => {
    const { rerender } = render(
      h(
        KiskadeeContext.Provider,
        { value: createContextValue('loader-transition-present') },
        h(ResolutionProbe)
      )
    );

    await waitFor(() => {
      expect(readResolution().classMap).not.toBeNull();
    });

    rerender(
      h(
        KiskadeeContext.Provider,
        {
          value: createContextValue('loader-transition-absent', {
            loadComponentClassMap: undefined
          })
        },
        h(ResolutionProbe)
      )
    );

    expect(readResolution().classMap).not.toBeNull();
    expect(readResolution().classMap?.e3?.c?.s?.s?.neutral?.m).toBe('control-color');
    expect(readResolution().pending).toBe(false);
  });

  it('deduplicates the core and palette loads across concurrent subscribers', async () => {
    const scopes: ComponentClassMapScope[] = [];
    const loader: NonNullable<KiskadeeContextValue['loadComponentClassMap']> = async <T,>(
      componentName: string,
      scope: ComponentClassMapScope
    ) => {
      scopes.push(scope);
      if (componentName !== 'textField') return undefined;

      const artifact: ComponentClassMapArtifactJSON<TextFieldClassMap> = {
        formatVersion: 3,
        component: 'textField',
        classMap: scope.kind === 'core' ? coreClassMap : paletteClassMap
      };
      return artifact as T;
    };
    const context = createContextValue('concurrent-subscriber-dedupe', {
      loadComponentClassMap: loader
    });

    render(
      h(
        KiskadeeContext.Provider,
        { value: context },
        h(
          'div',
          null,
          h(Probe, { testId: 'concurrent-map-a' }),
          h(Probe, { testId: 'concurrent-map-b' })
        )
      )
    );

    await waitFor(() => {
      expect(screen.getByTestId('concurrent-map-a').textContent).toContain('control-color');
      expect(screen.getByTestId('concurrent-map-b').textContent).toContain('control-color');
    });

    expect(scopes).toHaveLength(2);
    expect(scopes.map((scope) => scope.kind).sort()).toEqual(['core', 'palette']);
  });

  it('retries a transient class-map failure for a later subscriber', async () => {
    const attempts: Record<ComponentClassMapScope['kind'], number> = {
      core: 0,
      palette: 0
    };
    const loader: NonNullable<KiskadeeContextValue['loadComponentClassMap']> = async <T,>(
      componentName: string,
      scope: ComponentClassMapScope
    ) => {
      attempts[scope.kind] += 1;
      if (attempts[scope.kind] === 1) {
        throw new Error(`Transient ${scope.kind} failure`);
      }
      if (componentName !== 'textField') return undefined;

      const artifact: ComponentClassMapArtifactJSON<TextFieldClassMap> = {
        formatVersion: 3,
        component: 'textField',
        classMap: scope.kind === 'core' ? coreClassMap : paletteClassMap
      };
      return artifact as T;
    };
    const context = createContextValue('transient-class-map-retry', {
      loadComponentClassMap: loader
    });
    const first = render(
      h(KiskadeeContext.Provider, { value: context }, h(Probe, { testId: 'failed-map' }))
    );

    await waitFor(() => {
      expect(attempts).toEqual({ core: 1, palette: 1 });
    });
    await Promise.resolve();
    first.unmount();

    render(h(KiskadeeContext.Provider, { value: context }, h(Probe, { testId: 'retried-map' })));

    await waitFor(() => {
      expect(screen.getByTestId('retried-map').textContent).toContain('control-color');
    });
    expect(attempts).toEqual({ core: 2, palette: 2 });
  });
});

it.each([
  'transport',
  'format',
  'component',
  'classMap'
] as const)('retries a partial %s error without remounting or refetching core', async (failure) => {
  const attempts = { core: 0, palette: 0 };
  const context = createContextValue(`mounted-class-map-retry-${failure}`, {
    loadComponentClassMap: async <T,>(component: string, scope: ComponentClassMapScope) => {
      attempts[scope.kind]++;
      const firstPalette = scope.kind === 'palette' && attempts.palette === 1;
      if (scope.kind === 'palette' && attempts.palette === 1 && failure === 'transport')
        throw new Error('offline');
      return {
        formatVersion:
          scope.kind === 'palette' && attempts.palette === 1 && failure === 'format' ? 2 : 3,
        component: firstPalette && failure === 'component' ? 'button' : component,
        classMap:
          firstPalette && failure === 'classMap'
            ? undefined
            : scope.kind === 'core'
              ? coreClassMap
              : paletteClassMap
      } as T;
    }
  });
  function RetryProbe() {
    const result = useComponentClassMapResolution<TextFieldClassMap>('textField', undefined);
    return h(
      'button',
      { type: 'button', onClick: result.retry },
      result.error ? 'error' : result.pending ? 'pending' : JSON.stringify(result.classMap)
    );
  }
  render(h(KiskadeeContext.Provider, { value: context }, h(RetryProbe)));
  await waitFor(() => expect(screen.getByRole('button').textContent).toBe('error'));
  screen.getByRole('button').click();
  await waitFor(() => expect(screen.getByRole('button').textContent).toContain('control-color'));
  expect(attempts).toEqual({ core: 1, palette: 2 });
});

it('retains core shadow classes when a palette provides a translucency catalog', async () => {
  const value = createContextValue('card-effects-merge', {
    loadComponentClassMap: async <T,>(component: string, scope: ComponentClassMapScope) =>
      ({
        formatVersion: 3,
        component,
        classMap: {
          e1: { e: scope.kind === 'core' ? { h: 'shadow' } : { tr: { 's.high': 'tint' } } }
        }
      }) as T
  });
  function CardEffects() {
    const map = useComponentClassMap<{ e1?: { e?: unknown } }>('card', undefined);
    return <output data-testid="card-effects">{JSON.stringify(map?.e1?.e)}</output>;
  }
  render(
    <KiskadeeContext.Provider value={value}>
      <CardEffects />
    </KiskadeeContext.Provider>
  );
  await waitFor(() => expect(screen.getByTestId('card-effects').textContent).toContain('tint'));
  expect(JSON.parse(screen.getByTestId('card-effects').textContent!)).toEqual({
    h: 'shadow',
    tr: { 's.high': 'tint' }
  });
});
