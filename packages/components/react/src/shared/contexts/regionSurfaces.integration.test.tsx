/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { Chip } from '../../components/Chip/Chip.tsx';
import { Select } from '../../components/Select/Select.tsx';
import { TextFieldIcon, TextFieldText } from '../../components/TextField/TextField.content.tsx';
import { createTextFieldComponent } from '../../components/TextField/TextField.runtime.tsx';
import {
  textFieldStandardBorderlessStructural,
  textFieldStandardOutlineStructural
} from '../../components/TextField/TextField.structural.ts';
import { KiskadeeContext, type KiskadeeContextValue } from './KiskadeeContext.tsx';
import { SurfaceContextProvider, useSurfaceContext } from './SurfaceContext.tsx';

const base: KiskadeeContextValue = {
  designSystem: 'test',
  segment: 'default',
  theme: 'light',
  classesMap: {},
  setDesignSystem() {},
  setSegment() {},
  setTheme() {}
};
const Borderless = createTextFieldComponent({
  displayName: 'TestBorderless',
  layout: 'standard',
  structural: textFieldStandardBorderlessStructural
});
const Outline = createTextFieldComponent({
  displayName: 'TestOutline',
  layout: 'standard',
  structural: textFieldStandardOutlineStructural
});
function Observer({ name }: { name: string }) {
  return <span data-testid={name}>{useSurfaceContext()}</span>;
}
afterEach(cleanup);

const fieldShell = {
  c: {
    v: {
      s: { neutral: { m: 'solid' }, error: { m: 'solid-error' } },
      a: { neutral: { m: 'clear' }, error: { m: 'clear-error' } }
    }
  }
};
const fieldSurfaceWithAltOutput = (rest: 'onSubtle' | 'inherit') => ({
  output: {
    default: {
      light: {
        onVivid: {
          standard: { neutral: { medium: { rest: 'onSubtle' } } },
          alternative: { neutral: { medium: { rest } } }
        }
      }
    }
  }
});
const fieldSurface = fieldSurfaceWithAltOutput('inherit');

it('uses the TextField shell variant for the input, validation and nested content', () => {
  const elements = {
    e3: fieldShell,
    e4: fieldShell,
    e8: {
      c: {
        s: { s: { neutral: { ll: 'region-solid' } } },
        v: { a: { neutral: { ll: 'region-clear' } } }
      }
    },
    e10: { c: { v: { a: { neutral: { ll: 'suffix-on-vivid' } } } } }
  };
  const regionMap = (rest: 'onSubtle' | 'onVivid') => ({
    default: { light: { onVivid: { alternative: { neutral: { lowest: { rest } } } } } }
  });
  const regions = {
    e3: fieldSurface,
    e8: {
      output: regionMap('onSubtle'),
      against: {
        '["onVivid","alternative","neutral","medium","rest"]': regionMap('onVivid')
      }
    }
  };
  const context = {
    ...base,
    classesMap: { textField: { standard: { outline: elements } } },
    componentArtifacts: {
      textField: {
        formatVersion: 3,
        component: 'textField',
        variants: { standard: { modes: { outline: { regions } } } }
      }
    }
  };
  const tree = (intent?: 'neutral-alt' | 'error-alt', readOnly = false) => (
    <KiskadeeContext.Provider value={context}>
      <SurfaceContextProvider value="onVivid">
        <Outline
          label="Name"
          defaultValue="Initial"
          intent={intent}
          readOnly={readOnly}
          validationStatus={intent === 'error-alt' ? 'error' : undefined}
          endContent={
            <>
              <TextFieldText>Suffix</TextFieldText>
              <Observer name="scope" />
            </>
          }
        />
      </SurfaceContextProvider>
    </KiskadeeContext.Provider>
  );
  const view = render(tree());
  const input = view.getByRole('textbox');
  fireEvent.change(input, { target: { value: 'Edited' } });
  expect(view.getByTestId('scope').textContent).toBe('onSubtle');
  view.rerender(tree('neutral-alt'));
  expect(view.getByDisplayValue('Edited')).toBe(input);
  expect(input.classList).toContain('clear');
  expect(input.closest('.k-txf-e3-b')?.classList).toContain('clear');
  expect(view.getByTestId('scope').textContent).toBe('onVivid');
  expect(view.getByText('Suffix').classList).toContain('suffix-on-vivid');
  expect(view.getByText('Suffix').closest('.region-clear')).not.toBeNull();
  view.rerender(tree('error-alt'));
  expect(input.classList).toContain('clear-error');
  expect(input.getAttribute('aria-invalid')).toBe('true');
  view.rerender(tree('error-alt', true));
  expect(input.classList).toContain('clear');
  expect(input.getAttribute('aria-invalid')).toBe('true');
});

it.each([
  ['onVivid', 'onSubtle', 'alt', 'standard'],
  ['onSubtle', 'onVivid', 'standard', 'alt']
] as const)('resolves sparse TextField colors when the region changes %s to %s', (shell, region, frame, ink) => {
  const layer = (name: string) => ({
    c: {
      s: { s: { neutral: { m: `${name}-standard` } } },
      v: { a: { neutral: { m: `${name}-alt` } } }
    }
  });
  const elements = { e3: fieldShell, e8: layer('frame'), e9: layer('icon'), e10: layer('text') };
  const regions = {
    e3: {
      output: {
        default: { light: { onVivid: { alternative: { neutral: { medium: { rest: shell } } } } } }
      }
    },
    e8: {
      output: {},
      against: {
        '["onVivid","alternative","neutral","medium","rest"]': {
          default: {
            light: {
              [shell]: {
                [frame === 'alt' ? 'alternative' : 'standard']: {
                  neutral: { medium: { rest: region } }
                }
              }
            }
          }
        }
      }
    }
  };
  const context = {
    ...base,
    classesMap: { textField: { standard: { outline: elements } } },
    componentArtifacts: {
      textField: {
        formatVersion: 3,
        component: 'textField',
        variants: { standard: { modes: { outline: { regions } } } }
      }
    }
  };
  const view = render(
    <KiskadeeContext.Provider value={context}>
      <SurfaceContextProvider value="onVivid">
        <Outline
          label="Amount"
          intent="neutral-alt"
          endContentEmphasis="medium"
          endContent={
            <>
              <TextFieldIcon data-testid="icon">
                <svg />
              </TextFieldIcon>
              <TextFieldText>USD</TextFieldText>
              <Observer name="scope" />
            </>
          }
        />
      </SurfaceContextProvider>
    </KiskadeeContext.Provider>
  );
  expect(view.getByRole('textbox').closest('.clear')).not.toBeNull();
  expect(view.getByTestId('scope').textContent).toBe(region);
  expect(view.getByText('USD').closest(`.frame-${frame}`)).not.toBeNull();
  expect(view.getByText('USD').classList).toContain(`text-${ink}`);
  expect(view.getByTestId('icon').classList).toContain(`icon-${ink}`);
});

it.each([
  ['inherit', 'onVivid', 'line-on-vivid'],
  ['onSubtle', 'onSubtle', 'line-on-subtle']
] as const)('resolves all three Select dividers for Alt output %s', (output, surface, line) => {
  const divider = {
    s: { all: 'divider-geometry' },
    c: {
      s: { s: { neutral: { m: 'line-on-subtle' } } },
      v: { s: { neutral: { m: 'standard-vivid' } }, a: { neutral: { m: 'line-on-vivid' } } }
    }
  };
  const outline = { e3: fieldShell, e4: fieldShell, e12: divider };
  const underline = { e3: { c: { v: { s: fieldShell.c.v.s } } }, e4: fieldShell };
  const regions = { e3: fieldSurfaceWithAltOutput(output) };
  const value = {
    ...base,
    classesMap: {
      select: { standard: { outline, underline } },
      badge: {
        e5: {
          c: {
            s: { s: { primary: { h: 'dot-onSubtle' } } },
            v: { s: { primary: { h: 'dot-onVivid' } } }
          }
        }
      }
    },
    componentArtifacts: {
      select: {
        formatVersion: 3,
        component: 'select',
        variants: { standard: { modes: { outline: { regions }, underline: { regions } } } }
      }
    }
  };
  const tree = (intent?: 'neutral-alt', mode: 'outline' | 'underline' = 'outline') => (
    <KiskadeeContext.Provider value={value}>
      <SurfaceContextProvider value="onVivid">
        <Select
          label="Workspace"
          sequential
          showDividers
          fieldIndicator={{ initialValue: 'a' }}
          intent={intent}
          mode={mode}
          defaultValue="a"
          options={[
            { value: 'a', label: 'First' },
            { value: 'b', textValue: 'Second', label: <Observer name="selected" /> }
          ]}
        />
      </SurfaceContextProvider>
    </KiskadeeContext.Provider>
  );
  const view = render(tree());
  fireEvent.click(view.getByRole('button', { name: 'Next option' }));
  const trigger = view.getByRole('combobox');
  expect(view.getByTestId('selected').textContent).toBe('onSubtle');
  expect(view.container.querySelectorAll('.k-sel-e12.line-on-subtle')).toHaveLength(3);
  view.rerender(tree('neutral-alt'));
  expect(view.getByRole('combobox')).toBe(trigger);
  expect(trigger.classList).toContain('clear');
  expect(trigger.closest('.k-sel-e3')?.classList).toContain('clear');
  expect(view.getByTestId('selected').textContent).toBe(surface);
  expect(trigger.querySelector(`.k-fmi .dot-${surface}`)).not.toBeNull();
  expect(view.container.querySelectorAll(`.k-sel-e12.divider-geometry.${line}`)).toHaveLength(3);
  view.rerender(tree('neutral-alt', 'underline'));
  expect(view.container.querySelector('.k-sel-e12')).toBeNull();
  expect(trigger.classList).toContain('solid');
  expect(view.getByTestId('selected').textContent).toBe('onSubtle');
});

it('publishes independent sibling surfaces for the Chip badge and Remove icon', () => {
  const value = {
    ...base,
    componentArtifacts: {
      chip: {
        formatVersion: 3,
        component: 'chip',
        regions: {
          e2: {
            output: {
              default: {
                light: {
                  onVivid: {
                    standard: {
                      primary: {
                        lowest: { rest: 'inherit', selected: 'onSubtle' }
                      }
                    }
                  }
                }
              }
            }
          },
          e5: {
            output: {
              default: {
                light: {
                  onVivid: {
                    standard: {
                      primary: {
                        lowest: { rest: 'onVivid' }
                      }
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
  const view = render(
    <KiskadeeContext.Provider value={value}>
      <SurfaceContextProvider value="onVivid">
        <Chip intent="primary" emphasis="lowest">
          <Chip.Select>
            <Chip.Badge>
              <Observer name="badge" />
            </Chip.Badge>
          </Chip.Select>
          <Chip.Remove aria-label="Remove">
            <Observer name="remove" />
          </Chip.Remove>
        </Chip>
      </SurfaceContextProvider>
    </KiskadeeContext.Provider>
  );
  expect(view.getByTestId('badge').textContent).toBe('onVivid');
  fireEvent.click(view.getByRole('button', { name: 'onVivid' }));
  expect(view.getByTestId('badge').textContent).toBe('onSubtle');
  expect(view.getByTestId('remove').textContent).toBe('onVivid');
});

it.each([
  { root: false, select: true, remove: false },
  { root: false, select: false, remove: true },
  { root: true, select: false, remove: false }
])('matches each Chip action surface to its effective disabled state: %o', ({
  root,
  select,
  remove
}) => {
  const region = {
    output: {
      default: {
        light: {
          onSubtle: {
            standard: {
              neutral: { high: { rest: 'onVivid', selected: 'onVivid', disabled: 'onSubtle' } }
            }
          }
        }
      }
    }
  };
  const value = {
    ...base,
    componentArtifacts: {
      chip: { formatVersion: 3, component: 'chip', regions: { e2: region, e5: region } }
    }
  };
  const view = render(
    <KiskadeeContext.Provider value={value}>
      <Chip intent="neutral" emphasis="high" disabled={root}>
        <Chip.Select aria-label="Select" controlState disabled={select}>
          <Observer name="select-content" />
        </Chip.Select>
        <Chip.Remove aria-label="Remove" disabled={remove}>
          <Observer name="remove-content" />
        </Chip.Remove>
      </Chip>
    </KiskadeeContext.Provider>
  );
  for (const [action, locallyDisabled] of [
    ['Select', select],
    ['Remove', remove]
  ] as const) {
    const button = view.getByRole('button', { name: action }) as HTMLButtonElement;
    expect(button.disabled).toBe(root || locallyDisabled);
    expect(within(button).getByTestId(`${action.toLowerCase()}-content`).textContent).toBe(
      button.disabled ? 'onSubtle' : 'onVivid'
    );
  }
});

it('uses the shell paint coordinate to resolve a translucent TextField region', () => {
  const elements = {
    e3: { c: { v: { s: { neutral: { m: 'shell-medium', h: 'shell-high' } } } } },
    e8: {
      c: {
        s: { s: { neutral: { m: 'paint-on-subtle' } } },
        v: { s: { neutral: { m: 'paint-on-vivid' } } }
      }
    },
    e10: {
      c: {
        s: { s: { neutral: { m: 'ink-on-subtle' } } },
        v: { s: { neutral: { m: 'ink-on-vivid' } } }
      }
    }
  };
  const regionMap = (rest: 'onVivid' | 'onSubtle') => ({
    default: { light: { onSubtle: { standard: { neutral: { medium: { rest } } } } } }
  });
  const regions = {
    e3: {
      output: {
        default: {
          light: {
            onVivid: {
              standard: {
                neutral: {
                  medium: { rest: 'onSubtle' },
                  high: { rest: 'onSubtle' }
                }
              }
            }
          }
        }
      }
    },
    e8: {
      output: regionMap('onSubtle'),
      against: {
        '["onVivid","standard","neutral","high","rest"]': regionMap('onVivid')
      }
    }
  };
  const value = {
    ...base,
    classesMap: { textField: { standard: { borderless: elements } } },
    componentArtifacts: {
      textField: {
        formatVersion: 3,
        component: 'textField',
        variants: { standard: { modes: { borderless: { regions } } } }
      }
    }
  };
  const tree = (emphasis: 'medium' | 'high') => (
    <KiskadeeContext.Provider value={value}>
      <SurfaceContextProvider value="onVivid">
        <Borderless
          label="Name"
          emphasis={emphasis}
          endContentEmphasis="medium"
          endContent={
            <>
              <TextFieldText>Suffix</TextFieldText>
              <Observer name="suffix" />
            </>
          }
          connectedEndAction={() => <Observer name="connected" />}
        />
      </SurfaceContextProvider>
    </KiskadeeContext.Provider>
  );
  const view = render(tree('medium'));
  expect(view.getByTestId('suffix').textContent).toBe('onSubtle');
  expect(view.getByTestId('connected').textContent).toBe('onVivid');
  view.rerender(tree('high'));
  expect(view.getByTestId('suffix').textContent).toBe('onVivid');
  expect(view.getByText('Suffix').classList).toContain('ink-on-vivid');
  expect(view.getByTestId('suffix').closest('[data-text-field-content]')?.classList).toContain(
    'paint-on-subtle'
  );
});

it('keeps the Select value inside the trigger surface and a list option inside its own painted row', async () => {
  Element.prototype.scrollIntoView = vi.fn();
  const map = (surface: 'onSubtle' | 'onVivid', rest: 'onSubtle' | 'onVivid' | 'inherit') => ({
    output: { default: { light: { [surface]: { standard: { neutral: { medium: { rest } } } } } } }
  });
  const value = {
    ...base,
    classesMap: {
      select: { standard: { outline: { e3: {}, e4: {} } } },
      dropdown: { e1: {}, e2: {} }
    },
    componentArtifacts: {
      select: {
        component: 'select',
        formatVersion: 3,
        variants: {
          standard: {
            modes: {
              outline: {
                regions: {
                  e3: map('onVivid', 'onSubtle'),
                  e4: map('onSubtle', 'inherit')
                }
              }
            }
          }
        }
      },
      dropdown: {
        component: 'dropdown',
        formatVersion: 3,
        regions: { e1: map('onVivid', 'onSubtle'), e2: map('onSubtle', 'onVivid') }
      }
    }
  };
  const view = render(
    <KiskadeeContext.Provider value={value}>
      <SurfaceContextProvider value="onVivid">
        <Select
          label="Workspace"
          defaultValue="a"
          options={[{ value: 'a', textValue: 'Example', label: <Observer name="value" /> }]}
        />
      </SurfaceContextProvider>
    </KiskadeeContext.Provider>
  );
  const trigger = view.getByRole('combobox');
  expect(within(trigger).getByTestId('value').textContent).toBe('onSubtle');
  fireEvent.click(trigger);
  const option = await view.findByRole('option');
  expect(within(option).getByTestId('value').textContent).toBe('onVivid');
});
