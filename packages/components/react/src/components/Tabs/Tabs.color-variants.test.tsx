/** @vitest-environment jsdom */
import type { ContentSurfaceContextMap, TabsVariant } from '@kiskadee/core';
import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import {
  KiskadeeContext,
  type KiskadeeContextValue
} from '../../shared/contexts/KiskadeeContext.tsx';
import { useSurfaceContext } from '../../shared/contexts/SurfaceContext.tsx';
import { TabsBox, TabsBridge, TabsDot, TabsLine, TabsSegmented } from './index.ts';

afterEach(cleanup);

function Probe() {
  return <span data-testid="content">{useSurfaceContext()}</span>;
}

const variants = {
  line: TabsLine,
  box: TabsBox,
  dot: TabsDot,
  segmented: TabsSegmented,
  bridge: TabsBridge
};
function renderTabs(variant: TabsVariant, intent: string, hasAlt: boolean) {
  const Tabs = variants[variant];
  function element(name: string) {
    return {
      c: {
        s: {
          s: { primary: { m: 'other' }, neutral: { m: name } },
          a: {
            primary: { m: 'wrong' },
            neutral: hasAlt ? { m: `${name}-alt` } : { h: 'wrong-level' }
          }
        },
        v: { s: { neutral: { m: `${name}-vivid` } }, a: { neutral: { m: `${name}-vivid-alt` } } }
      }
    };
  }
  const elements = {
    e1: element('bar'),
    e2: element('tab'),
    e3: element('label'),
    e4: element('icon'),
    e5: element('indicator'),
    e6: element('separator')
  };
  const bar: ContentSurfaceContextMap = {
    default: {
      light: {
        onSubtle: {
          standard: { neutral: { medium: { rest: 'onSubtle' } } },
          alternative: { neutral: { medium: { rest: 'onVivid' } } }
        }
      }
    }
  };
  const output: ContentSurfaceContextMap = {
    default: {
      light: {
        onVivid: {
          standard: { neutral: { medium: { rest: 'onVivid' } } },
          alternative: { neutral: { medium: { rest: 'onVivid' } } }
        },
        onSubtle: { standard: { neutral: { medium: { rest: 'onSubtle' } } } }
      }
    }
  };
  const against = {
    [JSON.stringify(['onSubtle', 'alternative', 'neutral', 'medium', 'rest'])]: {
      default: {
        light: {
          onVivid: {
            standard: { neutral: { medium: { rest: 'onVivid' } } },
            alternative: { neutral: { medium: { rest: 'onVivid', selected: 'onSubtle' } } }
          }
        }
      }
    }
  };
  const regions = { e1: { output: bar }, e2: { output, against } };
  const context: KiskadeeContextValue = {
    designSystem: 'test',
    segment: 'default',
    theme: 'light',
    setSegment() {},
    setTheme() {},
    setDesignSystem() {},
    classesMap: { tabs: { [variant]: elements } },
    componentArtifacts: {
      tabs: { formatVersion: 3, component: 'tabs', ...{ variants: { [variant]: { regions } } } }
    }
  };
  return render(
    <KiskadeeContext.Provider value={context}>
      <Tabs.Root intent={intent} defaultValue="a" separator>
        <Tabs.Bar aria-label="Views">
          <Tabs.Tab value="a">
            <Probe />
          </Tabs.Tab>
          <Tabs.Tab value="b" icon={<span>!</span>} label="Second" />
        </Tabs.Bar>
        <Tabs.Content value="a">Details</Tabs.Content>
      </Tabs.Root>
    </KiskadeeContext.Provider>
  );
}

it.each(
  Object.keys(variants) as TabsVariant[]
)('%s selects Alternative paint and matching parent/child contexts', (variant) => {
  const tree = renderTabs(variant, 'neutral-alt', true);
  for (const name of [
    'bar-alt',
    'tab-vivid-alt',
    'label-vivid-alt',
    'icon-vivid-alt',
    'indicator-vivid-alt'
  ]) {
    expect(tree.container.querySelector(`.${name}`), name).toBeTruthy();
  }
  if (variant === 'box' || variant === 'segmented')
    expect(tree.container.querySelector('.separator-vivid-alt')).toBeTruthy();
  expect(tree.getByTestId('content').textContent).toBe('onSubtle');
});

it.each([
  ['neutral', true],
  ['neutral-alt', false]
] as const)('uses the correct Standard intent when requesting %s with Alt coverage %s', (intent, hasAlt) => {
  const tree = renderTabs('line', intent, hasAlt);
  for (const name of ['bar', 'tab', 'label', 'icon', 'indicator'])
    expect(tree.container.querySelector(`.${name}`), name).toBeTruthy();
  expect(tree.getByTestId('content').textContent).toBe('onSubtle');
});
