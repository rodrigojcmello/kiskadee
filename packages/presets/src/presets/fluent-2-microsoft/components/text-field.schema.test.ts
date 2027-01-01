import { type ElementPalettes, resolveColorVariantPalette } from '@kiskadee/core';
import { describe, expect, it } from 'vitest';
import { readSurfaceCompanion } from '../../surface-companion.test-support.ts';
import red from '../colors/r.red.v1.ts';
import orange from '../colors/yr.orange.v1.ts';
import { schema } from '../fluent-2-microsoft.schema.ts';

const field = schema.components.textField!;
const modes = [
  ...Object.values(field.variants!.standard!.modes),
  ...Object.values(field.variants!.floating!.modes)
];

function contrastRatio(first: string, second: string) {
  const luminance = (hex: string) => {
    const [red = 0, green = 0, blue = 0] = hex
      .slice(1, 7)
      .match(/../g)!
      .map((channel) => {
        const value = Number.parseInt(channel, 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function compositeForeground(foreground: string, background: string) {
  const alpha = foreground.length === 9 ? Number.parseInt(foreground.slice(7, 9), 16) / 255 : 1;
  return `#${foreground
    .slice(1, 7)
    .match(/../g)!
    .map((channel, index) => {
      const backgroundChannel = background.slice(1 + index * 2, 3 + index * 2);
      return Math.round(
        Number.parseInt(channel, 16) * alpha + Number.parseInt(backgroundChannel, 16) * (1 - alpha)
      )
        .toString(16)
        .padStart(2, '0');
    })
    .join('')}`;
}

it('keeps Light Outline Alt legible over the vivid Card and canvas, including Hover', () => {
  const select = schema.components.select!.variants.standard.modes.outline!.elements;
  const input = field.variants.standard!.modes.outline!.elements.e4!;
  for (const segment of ['default', 'teams'] as const) {
    const hosts =
      schema.components.container!.elements.e1.palettes[segment]!.light!.onSubtle.standard.boxColor;
    const alt = (element: { palettes?: ElementPalettes<typeof segment> } | undefined) =>
      resolveColorVariantPalette(element!.palettes![segment]!.light!.onVivid!, 'alternative');
    const fill = alt(select.e3).boxColor!.neutral!.medium!;
    const value = alt(select.e5).textColor!.neutral!.medium!.rest as string;
    const placeholder = alt(select.e11).textColor!.neutral!.medium!.rest as string;
    const edge = alt(select.e4).borderColor!.neutral!.medium!.focus as string;
    const ring = schema.themeTokens!.palettes![segment]!.light!.focusColor as string;
    expect(alt(input).textColor!.neutral!.medium!.rest).toBe(value);
    expect(contrastRatio(ring, edge)).toBeGreaterThanOrEqual(3);
    for (const host of [hosts.primary!.highest!, hosts.primaryComplementary!.highest!]) {
      for (const surface of [fill.rest, fill.hover]) {
        const background = compositeForeground(surface as string, host.rest as string);
        for (const ink of [value, placeholder]) {
          expect(
            contrastRatio(compositeForeground(ink, background), background)
          ).toBeGreaterThanOrEqual(4.5);
        }
        expect(contrastRatio(edge, background)).toBeGreaterThanOrEqual(3);
      }
    }
  }
});

describe('Fluent TextField internal content', () => {
  it('keeps neutral informational icons legible and subdued on the inspected vivid backgrounds', () => {
    const profiles = schema.global!.foregrounds!.profiles;
    for (const segment of ['default', 'teams'] as const) {
      const vividIcon = profiles.neutral!.standard.palettes[segment]!.light!.onVivid!.standard
        .medium.rest as string;
      const buttonForeground = profiles.neutral!.standard.palettes[segment]!.light!.onVivid!
        .standard.high.rest as string;
      for (const theme of ['light', 'dark', 'darker'] as const) {
        const background = schema.components.button!.elements!.e1!.palettes![segment]![theme]!
          .onSubtle!.standard.boxColor!.primary!.high!.rest as string;
        const iconContrast = contrastRatio(compositeForeground(vividIcon, background), background);
        expect(iconContrast).toBeGreaterThanOrEqual(3);
        expect(iconContrast).toBeLessThan(contrastRatio(buttonForeground, background));
        for (const mode of modes) {
          const icon = mode.elements.e9!.palettes![segment]![theme]!.onSubtle!.standard.textColor!
            .neutral!.lowest!.rest as string;
          const surface = mode.elements.e8!.palettes![segment]![theme]!.onSubtle!.standard.boxColor!
            .neutral!.medium!.rest as string;
          expect(contrastRatio(icon, surface)).toBeGreaterThanOrEqual(3);
        }
      }
    }
  });

  it('uses existing Deep chromatic foregrounds for readable surfaced-region content without changing Lowest', () => {
    for (const mode of modes) {
      for (const segment of ['default', 'teams'] as const) {
        for (const theme of ['light', 'dark', 'darker'] as const) {
          const track = theme === 'light' ? 'light' : 'dark';
          for (const context of ['onSubtle', 'onVivid'] as const) {
            const frame =
              mode.elements.e8!.palettes![segment]![theme]![context]!.standard.boxColor!.neutral!
                .medium!.rest;
            for (const [intent, family, asset] of [
              ['error', 'red', red],
              ['warning', 'orange', orange]
            ] as const) {
              const foreground =
                schema.global!.foregrounds!.profiles[family]!.deep!.palettes[segment]![theme]!
                  .onSubtle.standard.high.rest;
              for (const slot of ['e9', 'e10'] as const) {
                const paint =
                  mode.elements[slot]!.palettes![segment]![theme]![context]!.standard.textColor![
                    intent
                  ]!;
                expect(paint.medium!.rest).toBe(`fg:${family}.deep.${theme}.onSubtle.high`);
                expect(paint.lowest!.rest).toBe(
                  asset.scales[track][asset.functionalReferences[track].vivid]
                );
                expect(contrastRatio(foreground as string, frame as string)).toBeGreaterThanOrEqual(
                  4.5
                );
              }
            }
          }
        }
      }
    }
  });

  it('authors independent region spacing and global icon/typography references in every mode', () => {
    for (const mode of modes) {
      const { e4, e8, e9, e10 } = mode.elements;
      expect(e8!.scales!.paddingLeft).toEqual(e8!.scales!.marginRight);
      expect(Object.values(e8!.scales!.paddingLeft!)).toEqual(
        Object.keys(e4!.typography!).map(() => 8)
      );
      expect(e10!.typography).toEqual(e4!.typography);
      for (const [size, reference] of Object.entries(e9!.iconSize)) {
        expect(typeof reference).toBe('string');
        expect(schema.global!.iconSizes!).toHaveProperty(String(reference));
        expect(e4!.typography).toHaveProperty(size);
      }
    }
  });

  it('keeps passive palettes sparse and validation-colored while terminal presentation uses neutral Rest', () => {
    for (const mode of modes) {
      for (const slot of ['e9', 'e10'] as const) {
        for (const segment of ['default', 'teams'] as const) {
          for (const theme of ['light', 'dark', 'darker'] as const) {
            for (const context of ['onSubtle', 'onVivid'] as const) {
              const paint =
                mode.elements[slot]!.palettes![segment]![theme]![context]!.standard.textColor!;
              for (const intent of ['neutral', 'error', 'warning'] as const) {
                for (const emphasis of ['lowest', 'medium'] as const) {
                  expect(Object.keys(paint[intent]![emphasis]!)).toEqual(['rest']);
                }
              }
              expect(paint.error!.medium!.rest).not.toEqual(paint.neutral!.medium!.rest);
              expect(paint.warning!.medium!.rest).not.toEqual(paint.neutral!.medium!.rest);
            }
          }
        }
      }
    }
  });

  it('authors a neutral region surface without frame geometry or changes to text prefixes', () => {
    for (const mode of modes) {
      const { e8, e9, e10, e11 } = mode.elements;
      expect(e11).not.toHaveProperty('palettes');
      expect(Object.keys(e11!.scales).sort()).toEqual(['paddingLeft', 'paddingRight']);
      expect(e8!.scales).not.toHaveProperty('boxHeight');
      expect(e8!.scales).not.toHaveProperty('boxWidth');
      expect(e8!.scales).not.toHaveProperty('borderRadius');
      expect(e8!.scales).not.toHaveProperty('paddingRight');
      expect(e8!.scales!.borderWidth).toBe(1);
      for (const segment of ['default', 'teams'] as const) {
        for (const theme of ['light', 'dark', 'darker'] as const) {
          const frame = e8!.palettes![segment]![theme]!;
          expect(frame.onVivid!.standard).toEqual(frame.onSubtle!.standard);
          for (const paint of Object.values(frame.onSubtle!.standard)) {
            for (const intent of ['neutral', 'error', 'warning'] as const) {
              expect(Object.keys(paint![intent]!)).toEqual(['lowest', 'medium']);
              for (const emphasis of ['lowest', 'medium'] as const) {
                expect(Object.keys(paint![intent]![emphasis]!)).toEqual(['rest']);
              }
              expect(paint![intent]!.lowest!.rest).toBe('#ffffff00');
              expect(paint![intent]!.medium!.rest).toEqual(paint!.neutral!.medium!.rest);
            }
          }
          const foreground = e10!.palettes![segment]![theme]!;
          for (const intent of ['neutral', 'error', 'warning'] as const) {
            expect(foreground.onVivid!.standard.textColor![intent]!.medium).toEqual(
              foreground.onSubtle!.standard.textColor![intent]!.medium
            );
          }
        }
        expect(
          e9!.palettes![segment]!.light!.onSubtle!.standard.textColor!.neutral!.lowest!.rest
        ).toBe('#737373');
        expect(
          e10!.palettes![segment]!.light!.onSubtle!.standard.textColor!.neutral!.lowest!.rest
        ).toBe('#616161');
        for (const theme of ['light', 'dark', 'darker'] as const) {
          for (const emphasis of ['lowest', 'medium'] as const) {
            expect(
              e9!.palettes![segment]![theme]!.onVivid!.standard.textColor!.neutral![emphasis]!.rest
            ).toBe('fg:neutral.standard.light.onVivid.medium');
            expect(
              e9!.palettes![segment]![theme]!.onSubtle!.standard.textColor!.neutral![emphasis]!.rest
            ).toBe(theme === 'light' ? '#737373' : '#a3a3a3');
          }
        }
      }
    }
  });

  it('publishes the actual mode surface for descendants across segments and themes', () => {
    const fieldOutput = readSurfaceCompanion('fluent-2-microsoft').textField;
    for (const [variant, config] of Object.entries(field.variants!)) {
      for (const [modeName, mode] of Object.entries(config.modes)) {
        expect(mode.contentSurfaceContext).toBeUndefined();
        expect(mode.contentRegionSurfaceContext).toBeUndefined();
        const { e3, e8 } = fieldOutput.variants[variant].modes[modeName].regions;
        for (const segment of ['default', 'teams'] as const) {
          for (const theme of ['light', 'dark', 'darker'] as const) {
            const transparent =
              modeName === 'underline' || (modeName === 'outline' && theme !== 'light');
            for (const context of ['onSubtle', 'onVivid'] as const) {
              for (const intent of ['neutral', 'error', 'warning'] as const) {
                const output = e3.output[segment]![theme]![context]!;
                expect(output.standard[intent]!.medium!.rest).toBe(
                  transparent ? 'inherit' : 'onSubtle'
                );
                if (theme === 'light' && modeName === 'outline') {
                  expect(output.standard[intent]!.low!.rest).toBe('onSubtle');
                  expect(output.alternative![intent]!.low!.rest).toBe('inherit');
                  expect(output.alternative![intent]!.medium!.rest).toBe('inherit');
                } else expect(output.alternative).toBeUndefined();
                expect(e8.output[segment]![theme]![context]!.standard[intent]!.lowest!.rest).toBe(
                  'inherit'
                );
                expect(e8.output[segment]![theme]![context]!.standard[intent]!.medium!.rest).toBe(
                  'onSubtle'
                );
              }
            }
          }
        }
      }
    }
  });
});

describe('Fluent TextField Light onSubtle', () => {
  it('publishes all five compositions with complete light palettes for both segments', () => {
    expect(modes).toHaveLength(5);
    for (const mode of modes) {
      for (const slot of ['e2', 'e3', 'e4', 'e5'] as const) {
        for (const segment of ['default', 'teams'] as const) {
          const palettes = mode.elements[slot]!.palettes![segment]!;
          expect(palettes.light?.onSubtle?.standard).toBeDefined();
          expect(palettes.light?.onVivid?.standard).toBeDefined();
          expect(palettes.dark?.onSubtle?.standard).toBeDefined();
          expect(palettes.dark?.onVivid?.standard).toBeDefined();
          expect(palettes.darker?.onSubtle?.standard).toBeDefined();
          expect(palettes.darker?.onVivid?.standard).toBeDefined();
          for (const paint of Object.values(palettes.light!.onSubtle!.standard)) {
            for (const intent of ['neutral', 'error', 'warning']) {
              expect(
                (paint as Record<string, { medium: { rest: string } }>)[intent]!.medium.rest
              ).toMatch(/^#[0-9a-f]{6,8}$/i);
            }
          }
        }
      }
    }
  });

  it('keeps neutral surfaces stable while focused brand color follows the active segment', () => {
    const elements = field.variants!.standard!.modes.underline!.elements;
    const line = elements.e6!.palettes!;
    const defaultPaint = line.default!.light!.onSubtle!.standard.boxColor!.neutral!.medium!;
    const teamsPaint = line.teams!.light!.onSubtle!.standard.boxColor!.neutral!.medium!;
    expect(defaultPaint.rest).toBe('#616161');
    expect(defaultPaint.hover).toEqual({ ref: '#585858' });
    expect(teamsPaint.rest).toBe(defaultPaint.rest);
    expect(defaultPaint.focus).toEqual({ ref: '#0064b4' });
    expect(teamsPaint.focus).toEqual({ ref: '#5b5fc7' });
    expect(defaultPaint.disabled).toEqual({ ref: '#e0e0e0' });
    expect(
      elements.e3!.palettes!.default!.light!.onSubtle!.standard.boxColor!.neutral!.medium
    ).toEqual({
      rest: '#ffffff00'
    });
  });

  it('keeps validation out of input text and preserves the Rest-only placeholder contract', () => {
    for (const mode of modes) {
      const control = mode.elements.e3!.palettes!.default!.light!.onSubtle!.standard;
      const input = mode.elements.e4!.palettes!.default!.light!.onSubtle!.standard.textColor!;
      const message = mode.elements.e5!.palettes!.default!.light!.onSubtle!.standard.textColor!;
      for (const intent of ['neutral', 'error', 'warning'] as const) {
        expect(Object.keys(control.textColor![intent]!.medium!)).toEqual(['rest']);
        expect(input[intent]!.medium!.rest).toEqual(input.neutral!.medium!.rest);
      }
      expect(message.error!.medium!.rest).not.toBe(message.neutral!.medium!.rest);
      expect(message.warning!.medium!.rest).not.toBe(message.neutral!.medium!.rest);
    }
  });

  it('keeps Borderless neutral edges transparent and resets the transient indicator', () => {
    const elements = field.variants!.standard!.modes.borderless!.elements;
    const border = elements.e3!.palettes!.default!.light!.onSubtle!.standard.borderColor!;
    const line = elements.e6!.palettes!.default!.light!.onSubtle!.standard.boxColor!;
    expect(border.neutral!.medium!.rest).toBe('#ffffff00');
    expect(border.neutral!.medium!.focus).toBeUndefined();
    expect(elements.e3!.scales!.borderWidth).toBe(1);
    for (const intent of ['neutral', 'error', 'warning'] as const) {
      const state = line[intent]!.medium!;
      expect(state.rest).toBe('#ffffff00');
      expect(state.focus).not.toEqual({ ref: state.rest });
      expect(state.pressed).toEqual(state.focus);
      expect(state.disabled).toEqual(intent === 'neutral' ? { ref: state.rest } : undefined);
      expect(state.readOnly).toEqual(intent === 'neutral' ? { ref: state.rest } : undefined);
    }
  });

  it('uses Medium geometry on Desktop and keeps the Outline bottom indicator independent', () => {
    expect(field.options!.density!.compact).toBe('s:md:1');
    for (const mode of Object.values(field.variants!.standard!.modes)) {
      expect(mode.elements.e3!.scales!.boxHeight).toEqual({
        's:sm:1': 24,
        's:md:1': 32,
        's:lg:1': 40
      });
    }
    const outline = field.variants!.standard!.modes.outline!.elements;
    const underline = field.variants!.standard!.modes.underline!.elements;
    expect(outline.e6!.scales).toEqual(underline.e6!.scales);
    const shell = outline.e3!.palettes!.default!.light!.onSubtle!.standard;
    const rest = shell.borderBottomColor!.neutral!.medium!.rest;
    expect(compositeForeground(rest as string, '#fbfbfb')).toBe('#cbcbcb');
    expect(outline.e6!.scales!.boxHeight).toBe(1);
    expect(shell.borderColor!.neutral!.medium!.rest).not.toBe(rest);
    expect(field.options!.mode).toBe('outline');
    expect(field.variants!.standard!.options!.mode).toBe('outline');
  });

  it('retains neutral Outline contours on focus while preserving validation edges', () => {
    const elements = field.variants!.standard!.modes.outline!.elements;
    for (const segment of ['default', 'teams'] as const) {
      const border = elements.e3!.palettes![segment]!.light!.onSubtle!.standard.borderColor!;
      const line = elements.e6!.palettes![segment]!.light!.onSubtle!.standard.boxColor!;
      expect(border.neutral!.medium!.focus).toBeUndefined();
      expect(border.neutral!.medium!.hover).toBeUndefined();
      expect(border.neutral!.medium!.pressed).toBeUndefined();
      expect(line.neutral!.medium!.focus).not.toEqual(border.neutral!.medium!.focus);
      for (const intent of ['error', 'warning'] as const) {
        expect(border[intent]!.medium!.rest).toBe(line[intent]!.medium!.rest);
        expect(border[intent]!.medium!.focus).toBeUndefined();
      }
    }
  });
  it('keeps Standard sizes and explicitly shifts Floating heights to larger buttons', () => {
    const standardSizes = ['s:sm:1', 's:md:1', 's:lg:1'];
    for (const mode of Object.values(field.variants!.standard!.modes)) {
      expect(Object.keys(mode.elements.e4!.typography!)).toEqual(standardSizes);
    }
    for (const mode of Object.values(field.variants!.floating!.modes)) {
      expect(Object.keys(mode.elements.e4!.typography!)).toEqual(['s:md:1', 's:lg:1']);
      expect(mode.elements.e3!.scales!.boxHeight).toEqual({ 's:md:1': 40, 's:lg:1': 48 });
    }
    const button = schema.components.button!;
    expect(Object.keys(button.elements!.e2!.typography!)).toEqual([...standardSizes, 's:lg:2']);
    expect(button.elements!.e1!.scales!.paddingTop).toMatchObject({ 's:lg:2': 13 });
    expect(button.elements!.e1!.scales!.paddingBottom).toMatchObject({ 's:lg:2': 13 });
  });
});

// Cross-component visual contracts intentionally share resolved colors, not runtime components.
describe('Fluent TextField canonical surfaces', () => {
  it('reuses the Card neutral medium surface for Borderless', () => {
    for (const segment of ['default', 'teams'] as const) {
      const fieldPaint =
        field.variants!.standard!.modes.borderless!.elements.e3!.palettes![segment]!.light!
          .onSubtle!.standard;
      const cardPaint =
        schema.components.container!.elements!.e1!.palettes![segment]!.light!.onSubtle!.standard;
      expect(fieldPaint.boxColor!.neutral!.medium!.rest).toEqual(
        cardPaint.boxColor!.neutral!.medium!.rest
      );
    }
  });
  it('shares both Button Low fills without changing the onSubtle contour', () => {
    for (const segment of ['default', 'teams'] as const) {
      const fieldPaint =
        field.variants!.standard!.modes.outline!.elements.e3!.palettes![segment]!.light!.onSubtle!;
      const button = schema.components.button!.elements!.e1!.palettes![segment]!.light!.onSubtle!;
      expect(fieldPaint.standard.borderColor!.neutral!.medium!.rest).toEqual(
        button.standard.borderColor!.neutral!.low!.rest
      );
      for (const variant of ['standard', 'alternative'] as const) {
        const paint = resolveColorVariantPalette(fieldPaint, variant);
        expect(paint.borderColor).toEqual(fieldPaint.standard.borderColor);
        expect(paint.borderBottomColor).toEqual(fieldPaint.standard.borderBottomColor);
        expect(paint.boxColor!.neutral!.medium!.rest).toBe(
          button[variant]!.boxColor!.neutral!.low!.rest
        );
      }
    }
  });
});

describe('Fluent Outline bottom contour', () => {
  it('paints the translucent edge only once while preserving validation and terminal contours', () => {
    for (const segment of ['default', 'teams'] as const) {
      const outline = field.variants!.standard!.modes.outline!.elements;
      const bottom = outline.e3!.palettes![segment]!.light!.onSubtle!.standard.borderBottomColor!;
      const indicator = outline.e6!.palettes![segment]!.light!.onSubtle!.standard.boxColor!;
      expect(bottom.neutral!.medium!.rest).toBe('#25252539');
      expect(indicator.neutral!.medium!.rest).toBe('#ffffff00');
      expect(indicator.neutral!.medium!.hover).toBeUndefined();
      for (const intent of ['error', 'warning'] as const) {
        expect(bottom[intent]!.medium!.rest).toEqual(indicator[intent]!.medium!.rest);
      }
      for (const intent of ['neutral', 'error', 'warning'] as const) {
        for (const state of ['disabled', 'readOnly'] as const) {
          expect(bottom[intent]!.medium![state]).toEqual(indicator[intent]!.medium![state]);
        }
      }
      expect(bottom.neutral!.medium!.hover).toEqual({ ref: '#a3a3a3' });
      expect(bottom.neutral!.medium!.focus).toEqual({ ref: bottom.neutral!.medium!.rest });
      expect(bottom.neutral!.medium!.pressed).toEqual(bottom.neutral!.medium!.focus);
      expect(indicator.neutral!.medium!.focus).toBeDefined();
      expect(indicator.neutral!.medium!.pressed).toEqual(indicator.neutral!.medium!.focus);
      expect(bottom.error!.medium!.hover).toBeUndefined();
      expect(bottom.warning!.medium!.hover).toBeUndefined();
      for (const mode of ['underline', 'borderless'] as const) {
        expect(
          field.variants!.standard!.modes[mode]!.elements.e3!.palettes![segment]!.light!.onSubtle!
            .standard.borderBottomColor
        ).toBeUndefined();
      }
    }
  });
});

describe('Fluent TextField Dark onSubtle', () => {
  it('uses its calibrated contours and canonical Card surfaces while preserving focus and terminal states', () => {
    for (const segment of ['default', 'teams'] as const) {
      const standard = field.variants!.standard!.modes;
      const outline = standard.outline!.elements;
      const paint = outline.e3!.palettes![segment]!.dark!.onSubtle!.standard;
      expect(paint.borderColor!.neutral!.medium!.rest).toBe('#d7d7d73e');
      expect(
        standard.borderless!.elements.e3!.palettes![segment]!.dark!.onSubtle!.standard.boxColor!
          .neutral!.medium!.rest
      ).toEqual(
        schema.components.container!.elements!.e1!.palettes![segment]!.dark!.onSubtle!.standard
          .boxColor!.neutral!.medium!.rest
      );
      const line =
        outline.e6!.palettes![segment]!.dark!.onSubtle!.standard.boxColor!.neutral!.medium!;
      expect(line.rest).toBe('#b4b4b4');
      expect(line.hover).toEqual({ ref: '#d7d7d7' });
      expect(line.focus).not.toEqual(line.hover);
      expect(line.disabled).toEqual(line.readOnly);
      for (const mode of modes) {
        expect(
          mode.elements.e4!.palettes![segment]!.dark!.onSubtle!.standard.textColor!.neutral!.medium!
            .rest
        ).toBe('#ffffff');
      }
    }
  });
});

describe('Fluent validation family anchors', () => {
  it('keeps the Light Outline Low shell neutral while preserving the validation message', () => {
    const { e3, e5, e6 } = field.variants.standard!.modes.outline!.elements;
    for (const segment of ['default', 'teams'] as const) {
      for (const context of ['onSubtle', 'onVivid'] as const) {
        const message = e5!.palettes![segment]!.light![context]!.standard.textColor!;
        for (const variant of ['standard', 'alternative'] as const) {
          const control = resolveColorVariantPalette(
            e3!.palettes![segment]!.light![context]!,
            variant
          );
          const line = resolveColorVariantPalette(e6!.palettes![segment]!.light![context]!, variant)
            .boxColor!;
          for (const paint of [
            control.boxColor!,
            control.borderColor!,
            control.borderBottomColor!,
            control.textColor!,
            line
          ]) {
            const neutral = paint.neutral!.medium!;
            expect(paint.neutral!.low).toEqual(neutral);
            const { disabled, readOnly, ...editable } = neutral;
            expect(paint.error!.low).toEqual(editable);
            expect(paint.warning!.low).toEqual(editable);
          }
          for (const intent of ['error', 'warning'] as const) {
            expect(message[intent]!.low!.rest).toBe(message[intent]!.medium!.rest);
            if (context === 'onSubtle') {
              expect(message[intent]!.low!.rest).toBe(line[intent]!.medium!.rest);
            }
            expect(line[intent]!.low!.rest).not.toBe(line[intent]!.medium!.rest);
          }
        }
      }
    }
  });

  it('keeps Low and Medium validation text legible on Light vivid Card surfaces', () => {
    const { e5 } = field.variants.standard!.modes.outline!.elements;
    for (const segment of ['default', 'teams'] as const) {
      // Card uses the Container's effective Rest paint, independently of the field fill.
      const hosts =
        schema.components.container!.elements.e1.palettes[segment]!.light!.onSubtle.standard
          .boxColor;
      const messages = e5!.palettes![segment]!.light!.onVivid!;
      for (const variant of ['standard', 'alternative'] as const) {
        const ink = resolveColorVariantPalette(messages, variant).textColor!;
        for (const emphasis of ['low', 'medium'] as const) {
          expect(ink.error![emphasis]!.rest).not.toBe(ink.warning![emphasis]!.rest);
          for (const intent of ['error', 'warning'] as const) {
            const textColor = ink[intent]![emphasis]!.rest as string;
            for (const host of [hosts.primary!.highest!, hosts.primaryComplementary!.highest!]) {
              const background = host.rest as string;
              expect(
                contrastRatio(compositeForeground(textColor, background), background)
              ).toBeGreaterThanOrEqual(4.5);
            }
          }
        }
      }
    }
  });

  it('uses each family Vivid reference for contours and messages in both themes and segments', () => {
    for (const theme of ['light', 'dark'] as const) {
      for (const segment of ['default', 'teams'] as const) {
        for (const [intent, asset] of [
          ['error', red],
          ['warning', orange]
        ] as const) {
          const expected = asset.scales[theme][asset.functionalReferences[theme].vivid];
          for (const mode of modes) {
            const control = mode.elements.e3!.palettes![segment]![theme]!.onSubtle!.standard;
            const message = mode.elements.e5!.palettes![segment]![theme]!.onSubtle!.standard;
            expect(control.borderColor![intent]!.medium!.rest).toBe(expected);
            expect(message.textColor![intent]!.medium!.rest).toBe(expected);
          }
        }
      }
    }
  });
});

it('publishes terminal visual states only under neutral', () => {
  const visit = (node: unknown) => {
    if (!node || typeof node !== 'object') return;
    for (const [key, value] of Object.entries(node)) {
      if (key === 'error' || key === 'warning') {
        for (const states of Object.values(value as Record<string, Record<string, unknown>>)) {
          expect(states.disabled).toBeUndefined();
          expect(states.readOnly).toBeUndefined();
        }
      }
      visit(value);
    }
  };
  visit(field.variants);
});

describe('Fluent TextField onVivid', () => {
  it('preserves the transparent Outline recipe in Light Alt and Dark Standard', () => {
    const control = field.variants!.standard!.modes.outline!.elements.e3!;
    for (const segment of ['default', 'teams'] as const) {
      for (const theme of ['light', 'dark'] as const) {
        const paint = resolveColorVariantPalette(
          control.palettes![segment]![theme]!.onVivid!,
          theme === 'light' ? 'alternative' : 'standard'
        );
        expect(paint.borderColor!.neutral!.medium!.rest).toBe(
          theme === 'light' ? '#ffffff4d' : '#ffffffd9'
        );
        expect(paint.boxColor!.neutral!.medium!.rest).toBe('#ffffff00');
        expect(paint.textColor!.neutral!.medium!.rest).not.toEqual(
          control.palettes![segment]![theme]!.onSubtle!.standard.textColor!.neutral!.medium!.rest
        );
      }
    }
  });
  it('keeps filled Card surfaces paired with their own input foreground', () => {
    const elements = field.variants!.standard!.modes.borderless!.elements;
    for (const theme of ['light', 'dark'] as const) {
      const control = elements.e3!.palettes!.default![theme]!;
      const input = elements.e4!.palettes!.default![theme]!;
      expect(control.onVivid!.standard.boxColor!.neutral!.medium!.rest).toEqual(
        control.onSubtle!.standard.boxColor!.neutral!.medium!.rest
      );
      expect(input.onVivid!.standard.textColor!.neutral!.medium!.rest).toEqual(
        input.onSubtle!.standard.textColor!.neutral!.medium!.rest
      );
      expect(input.onVivid!.standard.textColor!.neutral!.medium!.disabled).toEqual(
        input.onSubtle!.standard.textColor!.neutral!.medium!.disabled
      );
    }
  });
});

it('keeps external Outline labels on vivid while the input follows its surface', () => {
  const standard = field.variants!.standard!.modes.outline!.elements;
  const floating = field.variants!.floating!.modes.inside!.elements;
  const color = (element: Pick<NonNullable<typeof standard.e2>, 'palettes'> | undefined) =>
    element!.palettes!.default!.light!.onVivid!.standard.textColor!.neutral!.medium!.rest;
  expect(color(standard.e2)).not.toEqual(color(standard.e4));
  expect(color(standard.e7)).toEqual(color(standard.e2));
  expect(color(standard.e4)).toBe(color(floating.e2));
  const altInput =
    standard.e4!.palettes!.default!.light!.onVivid!.alternative!.textColor!.neutral!.medium!.rest;
  expect(altInput).not.toBe(color(standard.e2));
  expect(altInput).not.toBe(color(standard.e4));
  expect(color(floating.e2)).not.toEqual(color(standard.e2));
});

it('preserves the transparent-field hover and bottom contours across themes and contexts', () => {
  const fieldElements = field.variants!.standard!.modes.outline!.elements;
  for (const segment of ['default', 'teams'] as const) {
    for (const theme of ['light', 'dark'] as const) {
      for (const context of ['onSubtle', 'onVivid'] as const) {
        const variant = theme === 'light' ? 'alternative' : 'standard';
        const fieldPaint = resolveColorVariantPalette(
          fieldElements.e3!.palettes![segment]![theme]![context]!,
          variant
        );
        const line = resolveColorVariantPalette(
          fieldElements.e6!.palettes![segment]![theme]![context]!,
          variant
        ).boxColor!.neutral!.medium!;
        const button =
          schema.components.button!.elements!.e1!.palettes![segment]![theme]![context]!.standard;
        // Transparent fields retain their ambient overlays; solid Low Buttons use their own fill.
        const hover =
          context === 'onVivid'
            ? theme === 'light'
              ? '#ffffff14'
              : '#0000001a'
            : button.boxColor!.neutral!.low!.hover;
        const bottom =
          context === 'onVivid'
            ? theme === 'light'
              ? '#ffffff61'
              : '#ffffffd9'
            : theme === 'dark'
              ? '#b4b4b4'
              : button.borderBottomColor!.neutral!.low!.rest;
        const bottomHover =
          context === 'onVivid'
            ? '#ffffff'
            : theme === 'dark'
              ? '#d7d7d7'
              : button.borderBottomColor!.neutral!.low!.hover;
        expect(fieldPaint.boxColor!.neutral!.medium!.hover).toEqual({ ref: hover });
        const edge = fieldPaint.borderBottomColor!.neutral!.medium!;
        expect(edge.rest).toEqual(bottom);
        expect(edge.hover).toEqual({ ref: bottomHover });
        if (theme === 'light' && context === 'onSubtle') {
          expect(line.rest).toBe('#ffffff00');
          expect(line.hover).toBeUndefined();
        } else {
          expect(line.rest).toEqual(bottom);
          expect(line.hover).toEqual({ ref: bottomHover });
        }
        expect(fieldPaint.boxColor!.neutral!.medium!.focus).toEqual({
          ref: fieldPaint.boxColor!.neutral!.medium!.rest
        });
      }
    }
  }
});
