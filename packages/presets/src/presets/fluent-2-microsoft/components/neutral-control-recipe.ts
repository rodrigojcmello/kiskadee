import { primitive } from '@kiskadee/core';
import { bindPresetColorRole } from '../../../utils/presetColor.ts';
import {
  absoluteCap,
  exactColor,
  type Fluent2MicrosoftColorResolver,
  referenceColor
} from '../fluent-2-microsoft.color.ts';
import {
  FLUENT_BUTTON_DEFAULT_TONAL_RECIPE,
  FLUENT_BUTTON_ON_VIVID_RECIPE
} from './button-color-formula.ts';

// Shared authoring recipe for Outline TextField, neutral Low Button and Outline Select.
export function createNeutralControlRecipe(
  c: Fluent2MicrosoftColorResolver,
  theme: 'light' | 'dark' | 'darker',
  vivid: boolean
) {
  const dark = theme !== 'light';
  const track = dark ? 'd' : 'l';
  const cap = (alpha: number, polarity: 'light' | 'dark' = 'light') =>
    c.resolve('default', track, absoluteCap(primitive('black', 'v1'), polarity, alpha));
  return {
    hoverBackground: vivid
      ? cap(
          dark
            ? FLUENT_BUTTON_ON_VIVID_RECIPE.low.hoverAlpha
            : FLUENT_BUTTON_ON_VIVID_RECIPE.low.lightSurfaceAlpha.hover,
          dark ? 'dark' : 'light'
        )
      : c.resolve(
          'default',
          track,
          bindPresetColorRole('button.neutral', FLUENT_BUTTON_DEFAULT_TONAL_RECIPE[theme].low.hover)
        ),
    bottom: {
      // Light on subtle matches the former solid edge on Neutral Low and reveals selected fills.
      rest: vivid
        ? cap(dark ? 85 : 38)
        : c.resolve(
            'default',
            track,
            dark
              ? exactColor('textField.neutral', 80, 'component.text-field')
              : referenceColor('textField.neutral', 'vivid', 0, 22.4)
          ),
      hover: vivid
        ? cap(100)
        : c.resolve(
            'default',
            track,
            exactColor('textField.neutral', dark ? 90 : 22, 'component.text-field')
          )
    }
  };
}
