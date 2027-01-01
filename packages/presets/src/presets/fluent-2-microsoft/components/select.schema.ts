import type { Color, ColorVariant, Schema, SelectElements, SelectMode } from '@kiskadee/core';
import { exactColor, type Fluent2MicrosoftColorResolver } from '../fluent-2-microsoft.color.ts';
import { badgeDotRelation } from './badge-dot-relation.ts';
import {
  applyLightOutlineVariants,
  createFieldVisualRecipe,
  fieldTypography,
  fieldSizes as sizes
} from './field-visual-recipe.ts';

const ref = (color: Color) => ({ ref: color });
const neutral = <T>(states: T) => ({ neutral: { medium: states } });

export function createFluent2MicrosoftSelectSchema({
  c
}: {
  c: Fluent2MicrosoftColorResolver;
}): NonNullable<Schema['components']['select']> {
  function themed(
    mode: SelectMode,
    theme: 'light' | 'dark' | 'darker',
    vivid: boolean,
    colorVariant: ColorVariant = 'standard'
  ): SelectElements {
    const r = createFieldVisualRecipe(c, theme, vivid);
    const borderless = mode === 'borderless';
    const outline = mode === 'outline';
    const solidOutline = outline && colorVariant === 'standard';
    const control = solidOutline ? createFieldVisualRecipe(c, theme) : r;
    const background = solidOutline
      ? control.outlineSurface
      : borderless
        ? r.borderlessSurface
        : r.transparent;
    const foreground = outline
      ? control.outlineForeground
      : borderless && vivid
        ? r.onSurfaceForeground
        : control.foreground;
    const placeholder =
      outline && vivid && colorVariant === 'alternative'
        ? r.lightCap(85)
        : `color-mix(in srgb, ${borderless && vivid ? r.onSurfaceForeground : control.placeholder} 62%, transparent)`;
    const text = (color: Color, disabled = r.disabledText) =>
      r.palette({ textColor: neutral({ rest: color, disabled: ref(disabled) }) });
    const innerDisabled =
      borderless && vivid ? r.neutral(theme === 'light' ? 16 : 35) : control.disabledText;
    const stroke = borderless || !outline ? r.transparent : control.outlineStroke;
    const bottom = outline
      ? control.neutralControl.bottom
      : { rest: r.underline, hover: r.underlineHover };
    const controlScales = {
      boxHeight: sizes(24, 32, 40),
      borderRadius: { rounded: mode === 'underline' ? 0 : 4, square: 0, pill: sizes(12, 16, 20) },
      paddingTop: outline ? sizes(3, 5, 8) : sizes(4, 6, 9),
      paddingBottom: outline ? sizes(3, 5, 8) : sizes(4, 6, 9),
      paddingLeft: outline ? sizes(7, 11, 15) : sizes(8, 12, 16),
      paddingRight: outline ? sizes(7, 11, 15) : sizes(8, 12, 16)
    };
    const shellPalette = r.palette({
      boxColor: neutral({
        rest: background,
        ...(outline
          ? {
              hover: control.neutralControl.hoverBackground,
              // Focus and Disabled clear Hover. Only a solid Light Select deepens while open.
              focus: background,
              pressed:
                solidOutline && theme === 'light'
                  ? c.resolve('default', 'l', exactColor('card.neutral', 3, 'component.card'))
                  : background,
              disabled: background
            }
          : {}),
        ...(outline || mode === 'underline' || (borderless && vivid)
          ? {}
          : { disabled: r.transparent })
      }),
      borderColor: neutral({
        rest: stroke,
        focus: control.brand,
        disabled: borderless ? r.transparent : control.disabledStroke
      }),
      borderBottomColor: neutral({
        rest: borderless ? r.transparent : bottom.rest,
        // Suppress concurrent Hover behind the active indicator.
        ...(!borderless ? { hover: bottom.hover, focus: bottom.rest, pressed: bottom.rest } : {}),
        disabled: borderless ? r.transparent : control.disabledStroke
      })
    });
    const innerScales = {
      borderRadius: controlScales.borderRadius,
      paddingTop: controlScales.paddingTop,
      paddingBottom: controlScales.paddingBottom,
      paddingLeft: controlScales.paddingLeft,
      paddingRight: controlScales.paddingRight,
      borderWidth: 0
    };
    return {
      e1: { name: 'root' },
      e2: {
        name: 'label',
        typography: fieldTypography,
        scales: { marginBottom: 4 },
        palettes: text(r.foreground)
      },
      e3: {
        name: 'control',
        decorations: { borderStyle: 'solid' },
        scales: {
          boxHeight: controlScales.boxHeight,
          borderWidth: outline ? 1 : 0,
          borderRadius: controlScales.borderRadius
        },
        palettes: shellPalette
      },
      e4: {
        name: 'trigger',
        decorations: { borderStyle: 'solid' },
        scales: innerScales,
        palettes: r.palette({
          boxColor: neutral({ rest: r.transparent }),
          borderColor: neutral({
            rest: r.transparent,
            focus: control.brand,
            disabled: ref(r.transparent)
          })
        })
      },
      e5: { name: 'value', typography: fieldTypography, palettes: text(foreground, innerDisabled) },
      e6: {
        name: 'chevron',
        scales: { boxWidth: sizes(12, 16, 20), boxHeight: sizes(12, 16, 20), marginLeft: 8 },
        palettes: text(foreground, innerDisabled)
      },
      e7: {
        name: 'indicator',
        scales: { boxHeight: 1 },
        palettes: r.palette({
          boxColor: neutral({
            ...control.neutralIndicators[mode],
            focus: ref(control.brand),
            pressed: ref(control.brand),
            disabled: ref(borderless ? r.transparent : control.disabledStroke)
          })
        })
      },
      e8: {
        name: 'step',
        typography: fieldTypography,
        scales: innerScales,
        palettes: r.palette({
          boxColor: neutral({
            rest: r.transparent,
            hover: control.neutralControl.hoverBackground,
            disabled: r.transparent
          }),
          textColor: neutral({ rest: foreground, disabled: innerDisabled })
        })
      },
      e9: {
        name: 'compactStep',
        scales: { boxWidth: sizes(18, 24, 30), marginRight: sizes(12, 16, 20) }
      },
      e10: {
        name: 'message',
        typography: { 's:all': 'caption-medium' },
        scales: { marginTop: 4 },
        palettes: text(r.underline)
      },
      e11: {
        name: 'placeholder',
        typography: fieldTypography,
        palettes: text(placeholder, `color-mix(in srgb, ${innerDisabled} 62%, transparent)`)
      },
      e13: {
        name: 'list-positioner',
        scales: {
          marginTop: 8,
          paddingTop: 8,
          paddingRight: 8,
          paddingBottom: 8,
          paddingLeft: 8
        }
      },
      e12: {
        name: 'divider',
        separator: { 's:all': 'field' },
        scales: { boxHeight: 14 }
      }
    };
  }
  function elements(mode: SelectMode): SelectElements {
    const result = themed(mode, 'light', false);
    for (const theme of ['light', 'dark', 'darker'] as const) {
      for (const vivid of [false, true]) {
        const source = themed(mode, theme, vivid);
        for (const key of Object.keys(source) as (keyof SelectElements)[]) {
          if (key === 'e1' || key === 'e9' || key === 'e12' || key === 'e13' || key === 'e14')
            continue;
          const target = result[key];
          const palette = source[key]?.palettes?.default?.[theme];
          if (!target || !palette) continue;
          target.palettes = {
            default: {
              ...target.palettes?.default,
              [theme]: { ...target.palettes?.default?.[theme], ...palette }
            }
          };
        }
      }
    }
    if (mode === 'outline') {
      applyLightOutlineVariants(
        result,
        themed(mode, 'light', false, 'alternative'),
        themed(mode, 'light', true, 'alternative'),
        ['e4', 'e5', 'e6', 'e7', 'e8', 'e11']
      );
    }
    result.e14 = badgeDotRelation('select', sizes(3, 3, 3));
    return result;
  }
  return {
    options: {
      variant: 'standard',
      mode: 'outline',
      focusIndicator: 'underline',
      focusRingColorSource: 'component',
      density: { compact: 's:md:1', regular: 's:md:1', spacious: 's:lg:1' }
    },
    variants: {
      standard: {
        modes: {
          outline: {
            options: { focusIndicator: 'underline', focusRingColorSource: 'component' },
            elements: elements('outline')
          },
          underline: {
            options: { focusIndicator: 'underline', focusRingColorSource: 'component' },
            elements: elements('underline')
          },
          borderless: {
            options: { focusIndicator: 'underline', focusRingColorSource: 'component' },
            elements: elements('borderless')
          }
        }
      }
    }
  };
}
