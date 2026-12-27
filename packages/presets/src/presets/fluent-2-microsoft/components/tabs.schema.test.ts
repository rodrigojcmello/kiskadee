import {
  compileDensityMap,
  elementSizeValues,
  resolveColorVariantPalette,
  resolveDensityScale,
  type ScaleBySize,
  withAlpha
} from '@kiskadee/core';
import { parseDensityScaleMap } from '@kiskadee/core/density-contract';
import { assert, expect, it } from 'vitest';
import { schema } from '../fluent-2-microsoft.schema.ts';
import { composeOpaqueSurface } from './button-color-formula.ts';

const tabs = schema.components.tabs!;
const line = tabs.variants.line!;
const { e2: trigger, e3: label, e4: icon, e5: indicator } = line.elements;
const segments = ['default', 'teams'] as const;

it('uses one default size across densities while allowing explicit size overrides', () => {
  const density = compileDensityMap(
    parseDensityScaleMap(tabs.options?.density ?? schema.global?.density)
  );
  const regular = resolveDensityScale('regular', density);
  expect(resolveDensityScale('compact', density)).toBe(regular);
  expect(resolveDensityScale('spacious', density)).toBe(regular);
  expect(label!.typography).toHaveProperty(`s:${regular}`);
});

const sizes = elementSizeValues.filter((size) => Object.hasOwn(label!.typography!, size));

it.each(sizes)('keeps all five outer bars aligned at size %s', (size) => {
  const pixels = (scale?: ScaleBySize | number) => {
    if (scale === undefined) return 0;
    const value = typeof scale === 'number' ? scale : scale[size];
    assert(typeof value === 'number');
    return value;
  };
  const icons = schema.global!.iconSizes!;
  let lineHeight: number | undefined;
  for (const variant of ['line', 'box', 'dot', 'segmented', 'bridge'] as const) {
    const elements = tabs.variants[variant]!.elements;
    const { e1, e2, e3, e4 } = elements;
    const profile = (e3!.typography as Record<string, string>)[size];
    const iconSize = (e4!.iconSize as Record<string, keyof typeof icons>)[size];
    const { scales: text } = schema.global!.typography!.profiles[profile];
    expect(icons[iconSize]).toBe(text.textHeight);

    const bar = e1!.scales;
    const padding =
      bar && 'paddingTop' in bar
        ? pixels(bar.paddingTop) + (variant === 'bridge' ? 0 : pixels(bar.paddingBottom))
        : 0;
    const border = bar && 'borderWidth' in bar ? pixels(bar.borderWidth) : 0;
    const row =
      text.textHeight + pixels(e2!.scales!.paddingTop) + pixels(e2!.scales!.paddingBottom);
    if (variant === 'box') {
      const box = tabs.variants.box!.elements;
      const radii = box.e2!.scales!.borderRadius!;
      expect(box.e5!.scales!.borderRadius).toEqual(radii);
      expect(pixels(radii.pill) * 2).toBe(row);
      expect(pixels(radii.rounded)).toBeGreaterThan(pixels(radii.square));
      expect(pixels(radii.rounded)).toBeLessThan(pixels(radii.pill));
    }
    const outerHeight = row + padding + 2 * border;
    if (variant === 'line') lineHeight = outerHeight;
    else expect(outerHeight, variant).toBe(lineHeight);
    expect(pixels(e2!.scales!.paddingLeft)).toBe(pixels(e2!.scales!.paddingRight));
    if ('e6' in elements && elements.e6) {
      expect(pixels(elements.e6.scales!.boxHeight)).toBeLessThanOrEqual(row);
    }
  }
  expect(pixels(indicator!.scales!.boxHeight)).toBeLessThanOrEqual(
    pixels(trigger!.scales!.paddingBottom)
  );
});

it('keeps Box and Segmented selection visible under the trigger in both interaction states', () => {
  const box = tabs.variants.box!;
  const segmented = tabs.variants.segmented!;
  for (const segment of segments) {
    for (const theme of ['light', 'dark', 'darker'] as const) {
      for (const context of ['onSubtle', 'onVivid'] as const) {
        const selection = box.elements.e5!.palettes![segment]![theme]![context]!;
        for (const variant of ['standard', 'alternative'] as const) {
          const fill = resolveColorVariantPalette(selection, variant).boxColor!.neutral!;
          expect(fill.low!.rest).not.toBe(fill.medium!.rest);
        }
        const tabs = box.elements.e2!.palettes![segment]![theme]![context]!;
        const segmentTab = segmented.elements.e2!.palettes![segment]![theme]![context]!;
        const clear = tabs.standard.boxColor!.neutral!.medium!.rest;
        for (const paint of [tabs.standard, tabs.alternative!, segmentTab.standard]) {
          for (const level of ['medium', 'low'] as const) {
            const fill = paint.boxColor!.neutral![level]!;
            expect(fill.selected?.rest ?? fill.rest).toEqual(clear);
            for (const state of ['hover', 'pressed'] as const) {
              expect(fill[state]).not.toEqual(clear);
              expect(fill.selected?.[state]).toEqual(clear);
            }
          }
        }
      }
    }
  }
});

it('uses an opaque Button Medium surface for Low and the primary fill for Medium', () => {
  const { e1, e2, e3, e4, e5, e6 } = tabs.variants.segmented!.elements;
  const button = schema.components.button!.elements.e1!;
  for (const segment of segments) {
    for (const theme of ['light', 'dark', 'darker'] as const) {
      const {
        rest: tint,
        hover: buttonHover,
        pressed: buttonPressed,
        selected
      } = button.palettes![segment]![theme]!.onSubtle!.standard.boxColor!.primary!.medium!;
      const primary =
        tabs.variants.box!.elements.e5!.palettes![segment]![theme]!.onSubtle.standard.boxColor!
          .neutral!.medium!.rest;
      const base = e2!.palettes![segment]![theme]!.onSubtle.standard.boxColor!.neutral!;
      const panel = base.medium!.rest;
      assert(
        typeof panel === 'string' && typeof tint === 'string' && typeof buttonHover === 'string'
      );
      const low = composeOpaqueSurface(tint, panel);
      const lowEdge = theme === 'light' ? buttonHover : low;
      const hover =
        theme === 'light'
          ? segment === 'teams'
            ? '#f4f6ff'
            : '#f1f7ff'
          : composeOpaqueSurface(buttonHover, panel);
      expect(low).not.toBe(primary);
      expect(base.low!.hover).toBe(hover);
      expect(base.low!.hover).not.toBe(low);
      assert(typeof buttonPressed === 'string');
      expect(buttonPressed).toBe(selected!.rest);
      const pressed = composeOpaqueSurface(buttonPressed, panel);
      expect(base.low).toEqual({ ...base.medium, pressed });
      expect(base.medium!.pressed).not.toEqual(pressed);
      for (const context of ['onSubtle', 'onVivid'] as const) {
        const frame = e1!.palettes![segment]![theme]![context]!;
        expect(frame.alternative).toBeUndefined();
        expect(e2!.palettes![segment]![theme]![context]!.standard.boxColor!.neutral).toEqual(base);
        for (const emphasis of ['low', 'medium'] as const) {
          const color = emphasis === 'low' ? low : primary;
          const contour = emphasis === 'low' ? lowEdge : primary;
          expect(color).toMatch(/^#[0-9a-f]{6}$/i);
          expect(frame.standard.borderColor!.neutral![emphasis]!.rest).toBe(contour);
          expect(
            e6!.palettes![segment]![theme]![context]!.standard.boxColor!.neutral![emphasis]!.rest
          ).toBe(contour);
          expect(
            e5!.palettes![segment]![theme]![context]!.standard.boxColor!.neutral![emphasis]!.rest
          ).toBe(color);
          const ink =
            e3!.palettes![segment]![theme]![context]!.standard.textColor!.neutral![emphasis]!;
          expect(
            e4!.palettes![segment]![theme]![context]!.standard.textColor!.neutral![emphasis]
          ).toEqual(ink);
          expect(ink.selected!.rest).not.toEqual({ ref: color });
          if (theme === 'light') expect(ink.rest).toBe(primary);
          if (emphasis === 'medium') expect(ink.selected!.rest).toEqual({ ref: '#ffffff' });
          else expect(ink.selected!.rest).not.toEqual({ ref: '#ffffff' });
        }
      }
    }
  }
});

it('joins each Bridge selection to the matching primary panel', () => {
  const shell = tabs.variants.bridge!.elements.e5!;
  const panel = schema.components.container!.elements.e1;
  for (const segment of segments) {
    for (const theme of ['light', 'dark', 'darker'] as const) {
      for (const context of ['onSubtle', 'onVivid'] as const) {
        const paint = shell.palettes![segment]![theme]![context]!.standard;
        const surface = panel.palettes[segment]![theme]![context]!.standard;
        const fills = paint.boxColor!.neutral!;
        if (theme === 'light' && context === 'onVivid') {
          expect(fills.low!.rest).toBe(surface.boxColor.primaryComplementary!.low!.rest);
          expect(fills.medium!.rest).toBe(surface.boxColor.primaryComplementary!.medium!.rest);
          expect(fills.medium!.rest).not.toBe(surface.boxColor.primary!.highest!.rest);
        } else {
          expect(fills.low!.rest).toBe(surface.boxColor.primaryComplementary!.medium!.rest);
          expect(fills.medium!.rest).toBe(
            surface.boxColor.primary![theme === 'dark' ? 'medium' : 'highest']!.rest
          );
        }
        expect(fills.low!.rest).not.toBe(fills.medium!.rest);
      }
    }
  }
});

it('changes only the indicator when switching Line and Dot emphasis', () => {
  for (const variant of [line, tabs.variants.dot!])
    for (const segment of segments)
      for (const theme of ['light', 'dark', 'darker'] as const)
        for (const surface of ['onSubtle', 'onVivid'] as const) {
          const { e1, e2, e3, e4, e5 } = variant.elements;
          for (const layer of [e1!, e2!]) {
            const colors = layer.palettes![segment]![theme]![surface]!.standard.boxColor!.neutral!;
            expect(colors.low).toEqual(colors.medium);
          }
          for (const layer of [e3!, e4!]) {
            const colors = layer.palettes![segment]![theme]![surface]!.standard.textColor!.neutral!;
            expect(colors.low).toEqual(colors.medium);
          }
          const marker = e5!.palettes![segment]![theme]![surface]!.standard.boxColor!.neutral!;
          expect(marker.low!.rest).not.toBe(marker.medium!.rest);
        }
});

it('adds interaction fills only in Alt and keeps keyboard focus independent', () => {
  for (const segment of segments)
    for (const theme of ['light', 'dark', 'darker'] as const)
      for (const surface of ['onSubtle', 'onVivid'] as const) {
        const palette = trigger!.palettes![segment]![theme]![surface]!;
        const standard = palette.standard.boxColor!.neutral!.medium!;
        const alt = resolveColorVariantPalette(palette, 'alternative').boxColor!.neutral!.medium!;
        assert(typeof standard.rest === 'string');
        expect(standard.rest).toBe(withAlpha(standard.rest, 0));
        expect(alt.rest).toBe(standard.rest);
        for (const state of ['hover', 'pressed'] as const) {
          expect(standard[state]).toBeUndefined();
          expect(alt[state]).toBeTypeOf('string');
          expect(alt[state]).not.toBe(alt.rest);
          if (alt.selected) expect(alt.selected[state]).toBe(alt[state]);
        }
        expect(alt.hover).not.toBe(alt.pressed);
        for (const paint of [standard, alt]) {
          expect(paint.focus).toBeUndefined();
          expect(paint.selected?.focus).toBeUndefined();
        }
      }
});

it('keeps the selected icon distinct from neutral interaction colors on vivid surfaces', () => {
  for (const segment of segments) {
    for (const theme of ['light', 'dark', 'darker'] as const) {
      const paint = icon!.palettes![segment]![theme]!.onVivid!.standard.textColor!.neutral!.medium!;
      const line =
        indicator!.palettes![segment]![theme]!.onVivid!.standard.boxColor!.neutral!.medium!;
      expect(paint.selected!.rest).toEqual({ ref: line.rest });
      for (const state of ['hover', 'pressed'] as const) {
        expect(paint.selected![state]).toHaveProperty('ref');
        expect(paint.selected![state]).not.toEqual(paint[state]);
      }
    }
  }
});

it('pairs the selected icon and underline with the segment brand while keeping text neutral', () => {
  const dropdown = schema.components.dropdown!.elements;
  for (const segment of segments) {
    const ink = icon!.palettes![segment]!.light!.onSubtle.standard.textColor!.neutral!.medium!;
    const text = label!.palettes![segment]!.light!.onSubtle.standard.textColor!.neutral!.medium!;
    const bar = indicator!.palettes![segment]!.light!.onSubtle.standard.boxColor!.neutral!.medium!;
    const source = dropdown.e3!.palettes![segment]!.light!.onSubtle.standard;
    expect(ink.selected).toMatchObject(source.textColor!.neutral!.medium!.selected!);
    expect(ink.selected!.rest).toEqual({ ref: bar.rest });
    expect(text.selected!.rest).toEqual({ ref: source.textColor!.neutral!.medium!.rest });
    expect(text.selected!.rest).toEqual(text.hover);
    expect(text.selected!.rest).not.toEqual(ink.selected!.rest);
    const neutral = schema.global!.foregrounds!.profiles.neutral!.standard.palettes[segment]!;
    expect(text.disabled).toEqual({ ref: neutral.light!.onSubtle.standard.lowest.disabled });
    expect(ink.disabled).toEqual(text.disabled);
  }
});
