import {
  parseForegroundReferenceToken,
  resolveColorVariantPalette,
  resolveForegroundVariant
} from '@kiskadee/core';
import { describe, expect, it } from 'vitest';
import { schema } from '../fluent-2-microsoft.schema.ts';

const button = schema.components.button!;
const segments = ['default', 'teams'] as const;
const themes = ['light', 'dark', 'darker'] as const;
const intents = ['primary', 'neutral', 'destructive', 'positive'] as const;

function resolveForeground(value: unknown, segment: (typeof segments)[number]) {
  const token = typeof value === 'string' ? value : (value as { parentState: string }).parentState;
  const coordinate = parseForegroundReferenceToken(token)!;
  return resolveForegroundVariant(
    schema.global!.foregrounds!.profiles[coordinate.family]![coordinate.profile]!.palettes[
      segment
    ]![coordinate.theme]![coordinate.surfaceContext]!,
    coordinate.colorVariant
  )[coordinate.emphasis][coordinate.state ?? 'rest'] as string;
}

function composite(foreground: string, background: string) {
  const alpha = foreground.length === 9 ? Number.parseInt(foreground.slice(7, 9), 16) / 255 : 1;
  return `#${foreground
    .slice(1, 7)
    .match(/../g)!
    .map((channel, index) =>
      Math.round(
        Number.parseInt(channel, 16) * alpha +
          Number.parseInt(background.slice(1 + index * 2, 3 + index * 2), 16) * (1 - alpha)
      )
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`;
}

function contrast(first: string, second: string) {
  const luminance = (hex: string) => {
    const [r = 0, g = 0, b = 0] = hex
      .slice(1, 7)
      .match(/../g)!
      .map((channel) => {
        const value = Number.parseInt(channel, 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
    return r * 0.2126 + g * 0.7152 + b * 0.0722;
  };
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

describe('Fluent Button Low contextual surface', () => {
  it('pairs disabled Light fills and clears every contour on both hosts', () => {
    for (const segment of segments)
      for (const context of ['onSubtle', 'onVivid'] as const)
        for (const variant of ['standard', 'alternative'] as const) {
          const root = button.elements.e1!.palettes![segment]!.light![context]!;
          const paint = resolveColorVariantPalette(root, variant);
          const filled = context === 'onSubtle' ? '#0000000d' : '#ffffff0a';
          for (const intent of intents) {
            for (const level of ['high', 'medium', 'low', 'lowest'] as const) {
              const fill = paint.boxColor![intent]![level]!;
              const border = paint.borderColor![intent]![level]!;
              if (level === 'low' || level === 'lowest') {
                expect(fill.selected!.rest).not.toBe(fill.rest);
                expect(fill.pending).toBe(fill.rest);
                expect(fill.disabled).toBe('#ffffff00');
              }
              expect(fill.disabled ?? fill.rest).toBe(
                level === 'high' || level === 'medium' ? filled : '#ffffff00'
              );
              expect(border.disabled ?? border.rest).toBe('#ffffff00');
            }
            expect(paint.borderBottomColor![intent]!.low!.disabled).toBe('#ffffff00');
            for (const element of ['e2', 'e3'] as const) {
              const palette = button.elements[element]!.palettes![segment]!.light![context]!;
              const ink = resolveColorVariantPalette(palette, variant).textColor![intent]!;
              expect(ink.low!.disabled).toEqual(ink.lowest!.disabled);
              expect(ink.high!.disabled).toEqual(ink.medium!.disabled);
            }
          }
        }
  });

  it('reveals the Light and Dark subtle hosts at Rest and clears Disabled in Light', () => {
    for (const segment of segments)
      for (const theme of themes) {
        const expected =
          schema.components.container!.elements.e1.palettes![segment]![theme]!.onSubtle!.standard
            .boxColor!.neutral!.low!.rest;
        for (const intent of intents) {
          const fill =
            button.elements.e1!.palettes![segment]![theme]!.onSubtle!.standard.boxColor![intent]!
              .low!;
          if (theme !== 'darker') expect(fill.rest).toMatch(/^#[0-9a-f]{6}00$/);
          else expect(fill.rest).toBe(expected);
          expect(fill.disabled ?? fill.rest).toBe(theme === 'light' ? fill.rest : expected);
          expect(fill.hover).toMatch(/^#[a-f0-9]{6}$/);
          expect(fill.pressed).toMatch(/^#[a-f0-9]{6}$/);
          expect(fill.selected!.rest).toBe(fill.pressed);
        }
      }
  });

  it('keeps the solid Light subtle Low fill in Alt with the same interaction deltas', () => {
    for (const segment of segments) {
      const variants = button.elements.e1!.palettes![segment]!.light!.onSubtle;
      const alternate = resolveColorVariantPalette(variants, 'alternative');
      const surfaces =
        schema.components.container!.elements.e1.palettes![segment]!.light!.onSubtle.standard
          .boxColor!;
      const solid = surfaces.neutral!.low!.rest;
      const hosts = [surfaces.neutral!.lowest!.rest, solid, surfaces.primary!.low!.rest];
      for (const intent of intents) {
        const standardLow = variants.standard.boxColor![intent]!.low!;
        const alternateLow = alternate.boxColor![intent]!.low!;
        expect(alternateLow).toEqual({
          ...standardLow,
          rest: solid,
          pending: solid,
          disabled: '#ffffff00'
        });
        const text =
          button.elements.e2!.palettes![segment]!.light!.onSubtle.standard.textColor![intent]!.low!;
        const foreground = resolveForeground(text.rest, segment);
        for (const host of hosts) {
          expect(composite(standardLow.rest as string, host as string)).toBe(host);
          expect(composite(alternateLow.rest as string, host as string)).toBe(solid);
          expect(contrast(foreground, host as string)).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  it('keeps Standard Low content legible over the subtle reference surface', () => {
    for (const segment of segments)
      for (const theme of themes)
        for (const intent of intents) {
          const text =
            button.elements.e2!.palettes![segment]![theme]!.onSubtle!.standard.textColor![intent]!
              .low!;
          const fill =
            button.elements.e1!.palettes![segment]![theme]!.onSubtle!.standard.boxColor![intent]!
              .low!;
          for (const state of ['rest', 'hover', 'pressed', 'selected'] as const) {
            const foreground = resolveForeground(
              state === 'selected'
                ? (text.selected?.rest ?? text.rest)
                : (text[state] ?? text.rest),
              segment
            );
            const background = (state === 'selected' ? fill.selected!.rest : fill[state]) as string;
            expect
              .soft(
                contrast(
                  foreground,
                  composite(
                    background,
                    schema.components.container!.elements.e1.palettes![segment]![theme]!.onSubtle!
                      .standard.boxColor!.neutral!.low!.rest as string
                  )
                ),
                `${segment}/${theme}/${intent}/${state}`
              )
              .toBeGreaterThanOrEqual(4.5);
          }
        }
  });

  it('uses the vivid Light Card fill in Alt and darkens the Low backing surface when active', () => {
    for (const segment of segments) {
      const base = schema.components.container!.elements.e1.palettes![segment]!.light!.onSubtle!
        .standard.boxColor!.primary!.highest!.rest as string;
      expect(base).toBe(segment === 'default' ? '#0059a1' : '#494ca1');
      const variants = button.elements.e1!.palettes![segment]!.light!.onVivid!;
      const alternate = resolveColorVariantPalette(variants, 'alternative');
      for (const intent of intents) {
        const fill = variants.standard.boxColor![intent]!.low!;
        expect(fill.rest).toMatch(/^#[0-9a-f]{6}00$/);
        const alternateLow = alternate.boxColor![intent]!.low!;
        expect(alternateLow.rest).toBe(base);
        expect(fill.hover).toBe(composite('#ffffff14', base));
        expect(fill.pressed).toBe('#0000001a');
        expect(alternateLow.pressed).toBe(composite('#0000001a', base));
        expect(fill.disabled ?? fill.rest).toBe('#ffffff00');
        for (const recipe of [fill, alternateLow]) {
          expect(recipe.selected!.rest).toBe(recipe.pressed);
          expect(recipe.selected!.hover).toBe(recipe.pressed);
        }
      }
    }
  });

  it('uses the neutral Dark Card for the solid Alt Low on both subtle hosts', () => {
    for (const segment of segments) {
      const variants = button.elements.e1!.palettes![segment]!.dark!.onSubtle;
      const surfaces =
        schema.components.container!.elements.e1.palettes![segment]!.dark!.onSubtle.standard
          .boxColor!;
      const neutralCard = surfaces.neutral!.low!.rest as string;
      const primaryCard = surfaces.primary!.highest!.rest as string;
      const alternate = resolveColorVariantPalette(variants, 'alternative');
      expect(neutralCard).toBe('#202020');
      for (const intent of intents) {
        const standardFill = variants.standard.boxColor![intent]!.low!.rest as string;
        const alternateFill = alternate.boxColor![intent]!.low!.rest as string;
        for (const host of [neutralCard, primaryCard]) {
          expect(composite(standardFill, host)).toBe(host);
          expect(composite(alternateFill, host)).toBe(neutralCard);
        }
      }
    }
  });

  it('shares the Light active fill across Medium, Low and Lowest in both variants', () => {
    for (const segment of segments) {
      const light = button.elements.e1!.palettes![segment]!.light!;
      const host = schema.components.container!.elements.e1.palettes![segment]!.light!.onSubtle
        .standard.boxColor!.primary!.highest!.rest as string;
      for (const variant of ['standard', 'alternative'] as const) {
        const subtle = resolveColorVariantPalette(light.onSubtle, variant);
        const vivid = resolveColorVariantPalette(light.onVivid!, variant);
        for (const intent of intents) {
          const medium = subtle.boxColor![intent]!.medium!;
          expect(medium.pressed).not.toBe(medium.rest);
          for (const level of ['medium', 'low', 'lowest'] as const) {
            const fill = subtle.boxColor![intent]![level]!;
            const overlay = vivid.boxColor![intent]![level]!;
            for (const value of [fill.pressed, fill.selected!.rest, fill.selected!.hover])
              expect(value).toBe(medium.pressed);
            for (const value of [overlay.pressed, overlay.selected!.rest, overlay.selected!.hover])
              expect(composite(value as string, host)).toBe(composite('#0000001a', host));
          }
        }
      }
    }
  });

  it('darkens the actual vivid host for Light Medium Pressed and Selected', () => {
    for (const segment of segments) {
      const base = schema.components.container!.elements.e1.palettes![segment]!.light!.onSubtle!
        .standard.boxColor!.primary!.highest!.rest as string;
      for (const intent of intents) {
        const fill =
          button.elements.e1!.palettes![segment]!.light!.onVivid!.standard.boxColor![intent]!
            .medium!;
        expect(fill.rest).toBe('#ffffff1a');
        expect(fill.hover).toBe('#ffffff14');
        expect(fill.pressed).toBe('#0000001a');
        expect(fill.pending).toBe('#ffffff0f');
        expect(fill.selected!.rest).toBe(fill.pressed);
        expect(fill.selected!.hover).toBe(fill.pressed);
        const border =
          button.elements.e1!.palettes![segment]!.light!.onVivid!.standard.borderColor![intent]!
            .medium!;
        expect(border.rest).toBe('#ffffff1a');
        expect(border.pressed).toBe('#ffffff00');
        expect(border.selected!.rest).toBe('#ffffff00');
        expect(border.disabled).toBe('#ffffff00');
        expect(button.elements.e1!.scales!.borderWidth).toMatchObject({ 's:md:1': 1 });
        for (const host of [base, '#183c2f']) {
          const surface = composite(fill.pressed as string, host);
          expect(contrast('#ffffff', surface)).toBeGreaterThan(
            contrast('#ffffff', composite(fill.hover as string, host))
          );
          expect(contrast('#ffffff', surface)).toBeGreaterThan(contrast('#ffffff', host));
        }
      }
    }
  });

  it('keeps Lowest Light transparent at Rest and uses black 10% when active', () => {
    for (const segment of segments) {
      const canonicalHost = schema.components.container!.elements.e1.palettes![segment]!.light!
        .onSubtle!.standard.boxColor!.primary!.highest!.rest as string;
      for (const intent of intents) {
        const palette = button.elements.e1!.palettes![segment]!.light!.onVivid!.standard;
        const fill = palette.boxColor![intent]!.lowest!;
        const text =
          button.elements.e2!.palettes![segment]!.light!.onVivid!.standard.textColor![intent]!
            .lowest!;
        expect(fill.rest).toBe('#ffffff00');
        expect(fill.hover).toBe('#ffffff14');
        expect(fill.pressed).toBe('#0000001a');
        expect(fill.selected!.rest).toBe(fill.pressed);
        expect(fill.selected!.hover).toBe(fill.selected!.rest);
        expect(palette.borderColor![intent]!.lowest!.rest).toBe('#ffffff00');
        if (intent === 'neutral') expect(resolveForeground(text.rest, segment)).toBe('#ffffff');
        // Lowest retains host-relative paint even outside the canonical Card.
        for (const host of [canonicalHost, '#183c2f']) {
          expect(composite(fill.rest as string, host)).toBe(host);
          for (const state of ['rest', 'hover', 'pressed', 'selected'] as const) {
            const background = composite(
              (state === 'selected' ? fill.selected!.rest : fill[state]) as string,
              host
            );
            const foreground = resolveForeground(
              state === 'selected'
                ? (text.selected?.rest ?? text.rest)
                : (text[state] ?? text.rest),
              segment
            );
            expect
              .soft(
                contrast(composite(foreground, background), background),
                `${segment}/${intent}/${state}/${host}`
              )
              .toBeGreaterThanOrEqual(4.5);
          }
        }
      }
    }
  });

  it('keeps Low content and both indicators legible over the contextual vivid surface', () => {
    for (const segment of segments)
      for (const theme of themes) {
        const host = schema.components.container!.elements.e1.palettes![segment]![theme]!.onSubtle!
          .standard.boxColor!.primary!.highest!.rest as string;
        for (const intent of intents) {
          const fill =
            button.elements.e1!.palettes![segment]![theme]!.onVivid!.standard.boxColor![intent]!
              .low!;
          const text =
            button.elements.e2!.palettes![segment]![theme]!.onVivid!.standard.textColor![intent]!
              .low!;
          if (theme !== 'light') {
            expect(fill.rest).toBe('#ffffff00');
            expect(fill.hover).toBe('#0000001a');
            expect(fill.pressed).toBe('#0000004d');
          }
          expect(fill.selected!.rest).toBe(fill.pressed);
          for (const state of ['rest', 'hover', 'pressed', 'selected'] as const) {
            const background = composite(
              (state === 'selected' ? fill.selected!.rest : fill[state]) as string,
              host
            );
            const foreground = resolveForeground(
              state === 'selected'
                ? (text.selected?.rest ?? text.rest)
                : (text[state] ?? text.rest),
              segment
            );
            expect
              .soft(
                contrast(composite(foreground, background), background),
                `${segment}/${theme}/${intent}/${state}`
              )
              .toBeGreaterThanOrEqual(4.5);
            for (const id of ['e11', 'e12'] as const) {
              const indicator =
                button.elements[id]!.palettes![segment]![theme]!.onVivid!.standard.boxColor![
                  intent
                ]!.low!.selected!.rest;
              const indicatorHost = id === 'e11' ? background : host;
              expect
                .soft(
                  contrast(
                    composite(resolveForeground(indicator, segment), indicatorHost),
                    indicatorHost
                  ),
                  `${segment}/${theme}/${intent}/${state}/${id}`
                )
                .toBeGreaterThanOrEqual(3);
            }
          }
        }
      }
  });
});
