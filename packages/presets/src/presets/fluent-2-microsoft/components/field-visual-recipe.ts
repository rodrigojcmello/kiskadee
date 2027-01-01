import { type ElementPalettes, type KiskadeeTone, primitive } from '@kiskadee/core';
import {
  absoluteCap,
  exactColor,
  type Fluent2MicrosoftColorResolver,
  referenceColor
} from '../fluent-2-microsoft.color.ts';
import { FLUENT_BUTTON_ON_VIVID_RECIPE } from './button-color-formula.ts';
import { createBalancedLowBorder } from './button-perceptual-alpha.ts';
import { createNeutralControlRecipe } from './neutral-control-recipe.ts';

export const fieldTypography = {
  's:sm:1': 'caption-medium',
  's:md:1': 'body-medium',
  's:lg:1': 'body-large'
} as const;
export const fieldSizes = (small: number, medium: number, large: number) => ({
  's:sm:1': small,
  's:md:1': medium,
  's:lg:1': large
});

type FieldSlots<K extends string> = Partial<Record<K, { palettes?: ElementPalettes }>>;

// The solid shell always owns a subtle interior. Only the clear shell consumes the vivid host.
// Each component names its own interior slots. External labels and messages stay ambient.
export function applyLightOutlineVariants<K extends string>(
  elements: FieldSlots<'e3' | K>,
  clearSubtle: FieldSlots<'e3'>,
  clearVivid: FieldSlots<'e3' | K>,
  interior: readonly K[]
) {
  const shell = elements.e3?.palettes?.default?.light;
  const boxColor = clearSubtle.e3?.palettes?.default?.light?.onSubtle.standard.boxColor;
  if (!shell || !boxColor) throw new Error('Missing Light Outline fill');
  shell.onSubtle.alternative = { boxColor };
  for (const key of ['e3', ...interior] as const) {
    const light = elements[key]?.palettes?.default?.light;
    const alternative = clearVivid[key]?.palettes?.default?.light?.onVivid?.standard;
    if (!light || !alternative) throw new Error(`Missing Light Outline paint for ${key}`);
    light.onVivid = { standard: light.onSubtle.standard, alternative };
  }
}

// Authoring-only recipes: consumers retain independent schema elements and runtime behavior.
export function createFieldVisualRecipe(
  c: Fluent2MicrosoftColorResolver,
  theme: 'light' | 'dark' | 'darker',
  vivid = false
) {
  const dark = theme !== 'light';
  const track = dark ? 'd' : 'l';
  const palette = <T>(onSubtle: T) => ({
    default: { [theme]: { [vivid ? 'onVivid' : 'onSubtle']: { standard: onSubtle } } }
  });
  const neutral = (tone: KiskadeeTone) =>
    c.resolve('default', track, exactColor('textField.neutral', tone, 'component.text-field'));
  const transparent = c.resolve(
    'default',
    track,
    absoluteCap(primitive('black', 'v1'), 'light', 0)
  );
  const white = c.resolve('default', track, absoluteCap(primitive('black', 'v1'), 'light'));
  const neutralVivid = c.resolve(
    'default',
    track,
    referenceColor('textField.neutral', 'vivid', theme === 'darker' ? -1 : 0)
  );
  const onSurfaceForeground = dark ? white : neutralVivid;
  const foreground = vivid
    ? c.resolve('default', 'l', referenceColor('textField.neutral', 'subtle', 4))
    : onSurfaceForeground;
  // The transparent Light Outline interior must also contrast with its white Hover overlay.
  const outlineForeground =
    vivid && !dark
      ? c.resolve('default', track, referenceColor('textField.neutral', 'subtle'))
      : foreground;
  const lightCap = (alpha: number) =>
    c.resolve('default', track, absoluteCap(primitive('black', 'v1'), 'light', alpha));
  const brand = c.resolve(
    'default',
    vivid ? 'l' : track,
    referenceColor('primary', vivid ? 'subtle' : 'vivid', vivid ? 4 : 0)
  );
  const error = c.resolve('default', track, referenceColor('textField.error', 'vivid'));
  const warning = c.resolve('default', track, referenceColor('textField.warning', 'vivid'));
  const disabledText = vivid
    ? lightCap(FLUENT_BUTTON_ON_VIVID_RECIPE.disabled.foregroundAlpha)
    : neutral(dark ? 35 : 16);
  const disabledStroke = vivid
    ? lightCap(FLUENT_BUTTON_ON_VIVID_RECIPE.low.lightBorderAlpha.disabled)
    : neutral(dark ? 24 : 7);
  const outlineStroke = vivid
    ? lightCap(FLUENT_BUTTON_ON_VIVID_RECIPE.low.borderAlpha[theme])
    : createBalancedLowBorder({
        color: neutralVivid,
        surface:
          theme === 'darker'
            ? c.resolve('default', track, absoluteCap(primitive('black', 'v1'), 'dark'))
            : dark
              ? neutral(5)
              : white,
        targetDeltaE: dark ? 0.18 : 0.06
      });
  const neutralControl = createNeutralControlRecipe(c, theme, vivid);
  const outlineSurface = c.resolve(
    'default',
    track,
    exactColor('card.neutral', theme === 'light' ? 1 : theme === 'dark' ? 6 : 2, 'component.card')
  );
  const borderlessSurface = c.resolve(
    'default',
    track,
    exactColor('card.neutral', theme === 'darker' ? 2 : 3, 'component.card')
  );
  const stroke = vivid ? outlineStroke : neutral(dark ? 40 : 10);
  const strokeHover = vivid ? white : neutral(dark ? 50 : 12);
  const underline = vivid ? lightCap(75) : neutral(dark ? 80 : 50);
  const underlineHover = vivid ? white : neutral(dark ? 85 : 55);
  const neutralIndicators = {
    // The native lower border completes the rounded corners. On Light subtle surfaces
    // leave the indicator clear until activation so the translucent edge is painted once.
    outline:
      !dark && !vivid
        ? { rest: transparent }
        : { rest: neutralControl.bottom.rest, hover: { ref: neutralControl.bottom.hover } },
    underline: { rest: underline, hover: { ref: underlineHover } },
    borderless: { rest: transparent }
  };
  const placeholder = vivid ? foreground : neutral(dark ? 75 : 40);
  const filled = dark ? borderlessSurface : neutral(2);
  return {
    palette,
    neutral,
    transparent,
    white,
    lightCap,
    onSurfaceForeground,
    foreground,
    outlineForeground,
    brand,
    error,
    warning,
    disabledText,
    disabledStroke,
    outlineStroke,
    outlineSurface,
    neutralControl,
    neutralIndicators,
    borderlessSurface,
    stroke,
    strokeHover,
    underline,
    underlineHover,
    placeholder,
    filled
  };
}
