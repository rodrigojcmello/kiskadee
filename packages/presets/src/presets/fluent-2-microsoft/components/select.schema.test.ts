import { resolveColorVariantPalette, validateSchemaComponentContracts } from '@kiskadee/core';
import { expect, it } from 'vitest';
import { schema } from '../fluent-2-microsoft.schema.ts';

const paint = (value: unknown): unknown =>
  JSON.parse(JSON.stringify(value), (_key, entry) =>
    entry && typeof entry === 'object' && 'ref' in entry ? entry.ref : entry
  );
const select = schema.components.select!;

it('shares a single field divider across modes without recoloring other separators', () => {
  const { field, subtle } = schema.global!.separators!.profiles;
  for (const mode of Object.values(select.variants.standard.modes)) {
    const divider = mode.elements.e12!;
    expect(divider.separator).toEqual({ 's:all': 'field' });
    expect(divider.scales?.boxHeight).toBe(14);
  }
  expect(field!.scales.boxWidth).toBe(1);
  for (const segment of ['default', 'teams'] as const) {
    const colors = field!.palettes[segment]!;
    const original = subtle!.palettes[segment]!;
    for (const theme of ['light', 'dark', 'darker'] as const) {
      for (const context of ['onSubtle', 'onVivid'] as const) {
        const ink = colors[theme]![context]!.standard.boxColor.neutral.medium.rest;
        const shared = original[theme]![context]!.standard.boxColor.neutral.medium.rest;
        if (theme === 'light' && context === 'onSubtle') {
          expect(ink).toBe('#2525252b');
          expect(ink).not.toBe(shared);
        } else expect(ink).toEqual(shared);
      }
    }
  }
});

it('keeps the rounded Light Outline edge on the shell until the indicator activates', () => {
  const { e3, e7 } = select.variants.standard.modes.outline!.elements;
  for (const segment of ['default', 'teams'] as const) {
    const button =
      schema.components.button!.elements!.e1!.palettes![segment]!.light!.onSubtle!.standard
        .borderBottomColor!.neutral!.low!;
    for (const context of ['onSubtle', 'onVivid'] as const) {
      for (const variant of ['standard', 'alternative'] as const) {
        const shell = resolveColorVariantPalette(e3!.palettes![segment]!.light![context]!, variant);
        const edge = shell.borderBottomColor!.neutral!.medium!;
        const line = resolveColorVariantPalette(e7!.palettes![segment]!.light![context]!, variant)
          .boxColor!.neutral!.medium!;
        if (variant === 'alternative' && context === 'onVivid') {
          expect(line.rest).toBe(edge.rest);
          expect(line.hover).toEqual({ ref: edge.hover });
        } else {
          expect(edge.rest).toBe(button.rest);
          expect(edge.hover).toBe(button.hover);
          expect(edge.focus).toBe(edge.rest);
          expect(edge.pressed).toBe(edge.rest);
          expect(line.rest).toBe('#ffffff00');
          expect(line.hover).toBeUndefined();
        }
        expect(line.focus).toEqual({ ref: shell.borderColor!.neutral!.medium!.focus });
        expect(line.pressed).toEqual(line.focus);
        expect(line.disabled).toEqual({ ref: edge.disabled });
      }
    }
  }
});

it('publishes independent Select elements across modes, themes and segments', () => {
  expect(select.options?.mode).toBe('outline');
  for (const mode of ['outline', 'underline', 'borderless'] as const) {
    const configuredMode = select.variants.standard.modes[mode]!;
    expect(configuredMode.options).toEqual({
      focusIndicator: 'underline',
      focusRingColorSource: 'component'
    });
    const elements = configuredMode.elements;
    for (const segment of ['default', 'teams'] as const)
      for (const theme of ['light', 'dark', 'darker'] as const)
        for (const surface of ['onSubtle', 'onVivid'] as const) {
          expect(elements.e3!.palettes![segment]![theme]![surface]!.standard).toBeDefined();
          const field = schema.components.textField!.variants!.standard!.modes[mode]!.elements;
          if (mode !== 'outline')
            expect(
              paint(elements.e3!.palettes![segment]![theme]![surface]!.standard.boxColor?.neutral)
            ).toEqual(
              paint(
                field.e3!.palettes![segment]![theme]![surface]!.standard.boxColor?.neutral &&
                  Object.fromEntries(
                    Object.entries(
                      field.e3!.palettes![segment]![theme]![surface]!.standard.boxColor!.neutral!
                    ).map(([k, v]) => [
                      k,
                      Object.fromEntries(
                        Object.entries(v!).filter(([state]) => state !== 'readOnly')
                      )
                    ])
                  )
              )
            );
          expect(elements.e3!.scales?.boxHeight).toEqual(field.e3!.scales?.boxHeight);
        }
  }
});

it('pairs solid Standard Outline surfaces with their own interior colors in both ambient contexts', () => {
  const elements = select.variants.standard.modes.outline!.elements;
  const underline = select.variants.standard.modes.underline!.elements;
  const field = schema.components.textField!.variants!.standard!.modes.outline!.elements;
  for (const segment of ['default', 'teams'] as const)
    for (const theme of ['light', 'dark', 'darker'] as const) {
      const expectedSurface =
        schema.components.container!.elements!.e1!.palettes![segment]![theme]!.onSubtle!.standard
          .boxColor!.neutral!.low!.rest;
      for (const context of ['onSubtle', 'onVivid'] as const) {
        const background =
          elements.e3!.palettes![segment]![theme]![context]!.standard.boxColor!.neutral!.medium!;
        expect(background.rest).toBe(expectedSurface);
        for (const state of ['focus', 'disabled'] as const)
          expect(background[state]).toBe(background.rest);
        if (theme === 'light') {
          expect(background.pressed).toBe(
            schema.components.container!.elements!.e1!.palettes![segment]!.light!.onSubtle!.standard
              .boxColor!.neutral!.medium!.rest
          );
          expect(background.pressed).not.toBe(background.hover);
        } else expect(background.pressed).toBe(background.rest);
        expect(background.hover).toBe(
          paint(
            field.e3!.palettes![segment]![theme]!.onSubtle!.standard.boxColor!.neutral!.medium!
              .hover
          )
        );
        expect(background.hover).not.toBe(background.rest);
        expect(background.rest).toMatch(/^#[0-9a-f]{6}$/i);
        expect(background.hover).toMatch(/^#[0-9a-f]{6}$/i);
        for (const external of ['e2', 'e10'] as const)
          expect(elements[external]!.palettes![segment]![theme]![context]!.standard).toEqual(
            underline[external]!.palettes![segment]![theme]![context]!.standard
          );
      }
      for (const interior of ['e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e11'] as const)
        expect(elements[interior]!.palettes![segment]![theme]!.onVivid!.standard).toEqual(
          elements[interior]!.palettes![segment]![theme]!.onSubtle!.standard
        );
    }
});

it('keeps Light Outline fill, foreground and interaction ink aligned across fields', () => {
  const selectSlots = select.variants.standard.modes.outline!.elements;
  const fieldSlots = schema.components.textField!.variants!.standard!.modes.outline!.elements;
  for (const segment of ['default', 'teams'] as const) {
    for (const context of ['onSubtle', 'onVivid'] as const) {
      const selectPaint = selectSlots.e3!.palettes![segment]!.light![context]!;
      const inputPaint = fieldSlots.e3!.palettes![segment]!.light![context]!;
      for (const variant of ['standard', 'alternative'] as const) {
        const control = resolveColorVariantPalette(selectPaint, variant);
        const input = resolveColorVariantPalette(inputPaint, variant);
        const fill = control.boxColor!.neutral!.medium!;
        expect(fill.rest).toBe(variant === 'standard' ? '#fbfbfb' : '#ffffff00');
        expect(fill.hover).not.toBe(fill.rest);
        for (const state of ['focus', 'disabled'] as const) {
          expect(fill[state]).toBe(fill.rest);
        }
        if (variant === 'alternative') expect(fill.pressed).toBe(fill.rest);
        for (const intent of ['neutral', 'error', 'warning'] as const) {
          const inputFill = input.boxColor![intent]!.medium!;
          expect(inputFill.rest).toBe(fill.rest);
          for (const state of ['focus', 'hover'] as const) {
            expect(inputFill[state]).toEqual({ ref: fill[state] });
          }
          expect(inputFill.pressed).toEqual({ ref: inputFill.rest });
          if (intent === 'neutral') {
            expect(inputFill.disabled).toEqual({ ref: fill.rest });
            expect(inputFill.readOnly).toEqual(inputFill.disabled);
            expect(input.borderColor!.neutral!.medium!.rest).toBe(
              control.borderColor!.neutral!.medium!.rest
            );
          } else {
            for (const edge of ['borderColor', 'borderBottomColor'] as const) {
              expect(input[edge]![intent]!.medium).toEqual(
                inputPaint.standard[edge]![intent]!.medium
              );
              expect(input[edge]![intent]!.low!.rest).toEqual(input[edge]!.neutral!.medium!.rest);
            }
          }
        }
        const inputInk = resolveColorVariantPalette(
          fieldSlots.e4!.palettes![segment]!.light![context]!,
          variant
        ).textColor!.neutral!.medium!;
        for (const slot of ['e5', 'e6', 'e8'] as const) {
          const ink = resolveColorVariantPalette(
            selectSlots[slot]!.palettes![segment]!.light![context]!,
            variant
          ).textColor!.neutral!.medium!;
          expect(ink.rest).toBe(inputInk.rest);
          expect(paint(ink.disabled)).toBe(paint(inputInk.disabled));
        }
        const line = resolveColorVariantPalette(
          fieldSlots.e6!.palettes![segment]!.light![context]!,
          variant
        ).boxColor!.neutral!.medium!;
        const selectLine = resolveColorVariantPalette(
          selectSlots.e7!.palettes![segment]!.light![context]!,
          variant
        ).boxColor!.neutral!.medium!;
        expect(line.rest).toBe(selectLine.rest);
        expect(line.focus).toEqual(selectLine.focus);
        expect(selectLine.focus).toEqual({ ref: control.borderColor!.neutral!.medium!.focus });
      }
    }
  }
});

it('pairs disabled Borderless content with its own fill on vivid surfaces', () => {
  const value = select.variants.standard.modes.borderless!.elements.e5!;
  const field = schema.components.textField!.variants!.standard!.modes.borderless!.elements.e4!;
  for (const theme of ['light', 'dark', 'darker'] as const) {
    expect(
      value.palettes!.default![theme]!.onVivid!.standard.textColor!.neutral!.medium!.disabled
    ).toEqual(
      field.palettes!.default![theme]!.onVivid!.standard.textColor!.neutral!.medium!.disabled
    );
  }
});

it('publishes component focus paint on each independent presentation host', () => {
  for (const mode of ['outline', 'underline', 'borderless'] as const) {
    const elements = select.variants.standard.modes[mode]!.elements;
    expect(elements.e4!.scales?.borderWidth).toBe(0);
    for (const segment of ['default', 'teams'] as const)
      for (const theme of ['light', 'dark', 'darker'] as const)
        for (const surface of ['onSubtle', 'onVivid'] as const) {
          const outer =
            elements.e3!.palettes![segment]![theme]![surface]!.standard.borderColor!.neutral!
              .medium!;
          const inner =
            elements.e4!.palettes![segment]![theme]![surface]!.standard.borderColor!.neutral!
              .medium!;
          const indicator =
            elements.e7!.palettes![segment]![theme]![surface]!.standard.boxColor!.neutral!.medium!;
          expect(outer.focus).toBeDefined();
          expect(outer.focus).toEqual(paint(indicator.focus));
          expect(inner.focus).toEqual(paint(indicator.focus));
          expect(indicator.focus).toEqual({ ref: outer.focus });
          expect(paint(inner.rest)).toEqual(paint(inner.disabled));
          expect(paint(inner.rest)).toEqual(
            paint(
              elements.e4!.palettes![segment]![theme]![surface]!.standard.boxColor!.neutral!.medium!
                .rest
            )
          );
        }
  }
});

it('owns hover and individually disabled paint on sequential buttons', () => {
  for (const mode of Object.values(select.variants.standard.modes)) {
    const elements = mode!.elements;
    for (const segment of ['default', 'teams'] as const)
      for (const theme of ['light', 'dark', 'darker'] as const)
        for (const context of ['onSubtle', 'onVivid'] as const) {
          const contentDisabled = paint(
            elements.e5!.palettes![segment]![theme]![context]!.standard.textColor!.neutral!.medium!
              .disabled
          );
          const colors = elements.e8!.palettes![segment]![theme]![context]!.standard;
          expect(typeof colors.boxColor!.neutral!.medium!.hover).toBe('string');
          expect(colors.textColor!.neutral!.medium!.disabled).toEqual(contentDisabled);
        }
  }
});

it('validates every published mode against the slot-specific Core grammar', () => {
  const recipe = select;
  expect(() => validateSchemaComponentContracts({ components: { select: recipe } })).not.toThrow();
  for (const mode of Object.values(recipe.variants.standard.modes)) {
    const { e3, e9 } = mode!.elements;
    const sizes = Object.keys(e3!.scales!.boxHeight!).sort();
    expect(Object.keys(e9!.scales.boxWidth).sort()).toEqual(sizes);
    expect(Object.keys(e9!.scales.marginRight).sort()).toEqual(sizes);
    for (const key of ['e4', 'e8', 'e9'] as const) {
      expect(mode!.elements[key]!.scales).not.toHaveProperty('boxHeight');
    }
  }
});

it('owns placeholder attenuation and anchored geometry in every mode', () => {
  const recipe = select;
  for (const mode of Object.values(recipe.variants.standard.modes)) {
    expect(mode!.elements.e13!.scales).toEqual({
      marginTop: 8,
      paddingTop: 8,
      paddingRight: 8,
      paddingBottom: 8,
      paddingLeft: 8
    });
    for (const segment of Object.values(mode!.elements.e11!.palettes!))
      for (const theme of Object.values(segment!))
        for (const context of Object.values(theme!)) {
          for (const palette of Object.values(context!)) {
            const colors = palette.textColor!.neutral!.medium!;
            if (
              mode === recipe.variants.standard.modes.outline &&
              palette === segment!.light?.onVivid?.alternative
            ) {
              expect(colors.rest).toBe('#ffffffd9');
            } else {
              expect(colors.rest).toMatch(/^color-mix\(in srgb, .+ 62%, transparent\)$/);
            }
            expect(paint(colors.disabled)).toMatch(/^color-mix\(in srgb, .+ 62%, transparent\)$/);
          }
        }
  }
});
