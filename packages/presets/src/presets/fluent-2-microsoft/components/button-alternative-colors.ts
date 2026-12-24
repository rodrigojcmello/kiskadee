import {
  type ColorProperty,
  fg,
  type InteractionStateColorMap,
  interactionStateKeys,
  primitive,
  type Schema,
  type SolidColor,
  type SystemButtonIntent
} from '@kiskadee/core';
import {
  absoluteCap,
  exactColor,
  type Fluent2MicrosoftColorResolver,
  referenceColor
} from '../fluent-2-microsoft.color.ts';
import {
  composeOpaqueSurface,
  DARK_SUBTLE_LOW_CONTOUR,
  FLUENT_BUTTON_ON_VIVID_RECIPE,
  FLUENT_BUTTON_PENDING_VISIBILITY,
  type FluentButtonFormulaTheme,
  omitFluentButtonPendingTextState
} from './button-color-formula.ts';

type Button = NonNullable<Schema<never>['components']['button']>;
type Emphasis = 'high' | 'medium' | 'low' | 'lowest';
type IntentPaint = Partial<
  Record<SystemButtonIntent, Partial<Record<Emphasis, InteractionStateColorMap>>>
>;
type Paint = Partial<Record<ColorProperty, IntentPaint>>;
type HighForegroundCoordinate =
  `${string}.standard.${FluentButtonFormulaTheme}.${'onSubtle' | 'onVivid'}.${'' | 'alternative.'}high`;

const themes = ['light', 'dark', 'darker'] as const;
const LOW_BOTTOM_ALPHA = 90;
const intents = ['primary', 'neutral', 'destructive', 'positive'] as const;

const complementaryRoles = {
  primary: 'button.primary.v2',
  positive: 'button.positive.v2',
  destructive: 'button.destructive.v2'
} as const;

const foregroundFamilies = { primary: 'blue', positive: 'green', destructive: 'red' } as const;

function sameRecipe(left: unknown, right: unknown): boolean {
  if (left === right) return true;
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object') return false;
  const a = left as Record<string, unknown>;
  const b = right as Record<string, unknown>;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key) && sameRecipe(a[key], b[key]))
  );
}

/** Preserve complete changed state maps while leaving unchanged recipes to Standard inheritance. */
function changedStateMaps<T>(standard: T, alternative: T): T | undefined {
  if (sameRecipe(standard, alternative)) return undefined;
  if (
    !alternative ||
    typeof alternative !== 'object' ||
    Object.keys(alternative).some((key) => interactionStateKeys.includes(key as never))
  )
    return alternative;
  const base = standard as Record<string, unknown> | undefined;
  return Object.fromEntries(
    Object.entries(alternative).flatMap(([key, value]) => {
      const changed = changedStateMaps(base?.[key], value);
      return changed === undefined ? [] : [[key, changed]];
    })
  ) as T;
}

function standardPaint(
  button: Button,
  element: 'e1' | 'e2' | 'e3' | 'e6',
  theme: FluentButtonFormulaTheme
): Paint {
  return button.elements[element]!.palettes!.default![theme]!.onVivid!.standard as Paint;
}

function withActivePaint(
  paint: InteractionStateColorMap,
  color: SolidColor
): InteractionStateColorMap {
  return { ...paint, pressed: color, selected: { ...paint.selected, rest: color, hover: color } };
}

/** Applies the preset's Button paint variants and Standard calibrations. */
export function createFluentButtonAlternativeColors(
  button: Button,
  c: Fluent2MicrosoftColorResolver
) {
  const result = structuredClone(button);
  const light = result.elements.e1!.palettes!.default!.light!;
  const transparentLowFills: IntentPaint = {};
  const transparent = c.resolve('default', 'l', absoluteCap(primitive('black', 'v1'), 'light', 0));
  for (const intent of intents) {
    const subtle = light.onSubtle.standard.boxColor![intent]!;
    const active = subtle.medium!.pressed as SolidColor;
    for (const emphasis of ['medium', 'low', 'lowest'] as const) {
      subtle[emphasis] = withActivePaint(subtle[emphasis]!, active);
    }
    const low = subtle.low!;
    low.pending = low.rest;
    low.disabled = transparent;
    transparentLowFills[intent] = { low: { ...low, rest: transparent, pending: transparent } };
    const vivid = light.onVivid!.standard;
    // Selected remains projected while unavailable. Terminal paint must override it.
    for (const fills of [subtle, vivid.boxColor![intent]!]) {
      const lowest = fills.lowest!;
      lowest.rest = transparent;
      lowest.pending = transparent;
      lowest.disabled = transparent;
    }
    vivid.borderColor![intent]!.medium!.disabled = transparent;
    vivid.borderColor![intent]!.low!.disabled = transparent;
    vivid.borderBottomColor![intent]!.low!.disabled = transparent;
  }
  light.onSubtle.alternative = { boxColor: transparentLowFills };

  for (const theme of themes) {
    const standardRoot = standardPaint(button, 'e1', theme);
    const standardLabel = standardPaint(button, 'e2', theme);
    const rootPaint: Paint = {
      boxColor: {},
      ...(theme !== 'light' ? { borderColor: {}, borderBottomColor: {} } : {})
    };
    const labelPaint: Paint = { textColor: {} };
    for (const intent of intents) {
      if (intent === 'neutral') continue;
      const role = complementaryRoles[intent];
      const resolve = (offset = 0, alpha?: number) =>
        c.resolve(
          'default',
          theme !== 'light' && offset === 0 ? 'd' : 'l',
          referenceColor(role, 'vivid', offset, alpha)
        );
      const base = standardRoot.boxColor![intent]!;
      rootPaint.boxColor![intent] = {
        high: {
          ...base.high!,
          rest: resolve(),
          hover: resolve(1),
          pressed: resolve(3),
          pending: resolve(0, FLUENT_BUTTON_PENDING_VISIBILITY.surface),
          selected: { rest: resolve(3), hover: resolve(3) }
        }
      };
      const disabled = standardLabel.textColor![intent]!.high!.disabled;
      const foreground = (coordinate: HighForegroundCoordinate): InteractionStateColorMap => ({
        rest: fg(coordinate),
        pending: fg.parentState(`${coordinate}.pending`),
        disabled
      });
      const label = { high: foreground('neutral.standard.light.onSubtle.high') };
      labelPaint.textColor![intent] = label;

      // The Light lower-emphasis fills are derived together below.
      if (theme === 'light') continue;

      const lowHover = resolve(0, FLUENT_BUTTON_ON_VIVID_RECIPE.low.hoverAlpha);
      const lowPressed = resolve(0, FLUENT_BUTTON_ON_VIVID_RECIPE.low.pressedAlpha);
      for (const emphasis of ['low', 'lowest'] as const) {
        rootPaint.boxColor![intent]![emphasis] = {
          ...base[emphasis]!,
          hover: lowHover,
          pressed: lowPressed,
          selected: { rest: lowPressed, hover: lowPressed }
        };
      }
      const borderAlpha = FLUENT_BUTTON_ON_VIVID_RECIPE.low.borderAlpha[theme];
      const disabledBorder = standardRoot.borderColor![intent]!.low!.disabled;
      rootPaint.borderColor![intent] = {
        low: {
          rest: resolve(0, borderAlpha),
          pending: resolve(0, (borderAlpha * FLUENT_BUTTON_PENDING_VISIBILITY.border) / 100),
          disabled: disabledBorder
        }
      };
      const bottom = resolve(0, LOW_BOTTOM_ALPHA);
      rootPaint.borderBottomColor![intent] = {
        low: {
          rest: bottom,
          // Explicit side resets retain the stronger bottom above the active borderColor shorthand.
          hover: bottom,
          pressed: bottom,
          selected: { rest: bottom, hover: bottom },
          pending: resolve(0, (LOW_BOTTOM_ALPHA * FLUENT_BUTTON_PENDING_VISIBILITY.border) / 100),
          disabled: disabledBorder
        }
      };
      const family = foregroundFamilies[intent];
      const lowestStates = foreground(`${family}.standard.${theme}.onVivid.alternative.high`);
      labelPaint.textColor![intent] = {
        ...label,
        medium: { ...standardLabel.textColor![intent]!.medium!, rest: lowestStates.rest },
        low: { ...standardLabel.textColor![intent]!.low!, rest: lowestStates.rest },
        lowest: lowestStates
      };
    }

    // Reuse Light's dark Neutral High interaction recipe while retaining onVivid terminals.
    const neutralSurface =
      button.elements.e1!.palettes!.default!.light!.onSubtle.standard.boxColor!.neutral!.high!;
    const neutralStandardSurface = standardRoot.boxColor!.neutral!.high!;
    const neutralPressed =
      theme === 'light'
        ? c.resolve('default', 'l', referenceColor('button.neutral', 'vivid', 1))
        : neutralSurface.pressed!;
    rootPaint.boxColor!.neutral = {
      high: {
        ...neutralSurface,
        hover:
          theme === 'light'
            ? neutralSurface.hover
            : c.resolve('default', 'd', exactColor('button.neutral', 14, 'component.button')),
        pressed: neutralPressed,
        pending: neutralStandardSurface.pending,
        disabled: neutralStandardSurface.disabled,
        selected: { ...neutralSurface.selected, rest: neutralPressed, hover: neutralPressed }
      }
    };
    const neutralLabel =
      button.elements.e2!.palettes!.default!.light!.onSubtle.standard.textColor!.neutral!.high!;
    const neutralStandardLabel = standardLabel.textColor!.neutral!.high!;
    labelPaint.textColor!.neutral = {
      high: {
        ...neutralLabel,
        pending: neutralStandardLabel.pending,
        disabled: neutralStandardLabel.disabled
      }
    };
    if (theme === 'light') {
      const layer = (polarity: 'light' | 'dark', alpha: number) =>
        c.resolve('default', 'l', absoluteCap(primitive('black', 'v1'), polarity, alpha));
      const mediumRestAlpha = 10;
      const mediumRest = layer('light', mediumRestAlpha);
      const mediumHover = layer('light', 8);
      const mediumPending = layer(
        'light',
        (mediumRestAlpha * FLUENT_BUTTON_PENDING_VISIBILITY.surface) / 100
      );
      const active = layer('dark', 10);
      const standard = light.onVivid!.standard;
      for (const intent of intents) {
        const fills = standard.boxColor![intent]!;
        const solidLow = standardRoot.boxColor![intent]!.low!;
        const solidLowActive = composeOpaqueSurface(active, solidLow.rest as SolidColor);
        fills.medium = {
          ...withActivePaint(fills.medium!, active),
          rest: mediumRest,
          hover: mediumHover,
          pending: mediumPending
        };
        rootPaint.boxColor![intent]!.low = {
          ...withActivePaint(fills.low!, active),
          rest: transparent,
          pending: transparent,
          disabled: transparent
        };
        fills.lowest = withActivePaint(fills.lowest!, active);
        fills.low = {
          ...withActivePaint(solidLow, solidLowActive),
          pending: solidLow.rest,
          disabled: transparent
        };
        standard.borderColor![intent]!.low = withActivePaint(
          standard.borderColor![intent]!.low!,
          transparent
        );
        standard.borderBottomColor![intent]!.low = withActivePaint(
          standard.borderBottomColor![intent]!.low!,
          transparent
        );
      }
    }
    if (theme === 'dark') {
      const root = result.elements.e1!.palettes!.default!.dark!.onSubtle;
      const lowRest = c.resolve('default', 'd', exactColor('card.neutral', 6, 'component.card'));
      const fills: IntentPaint = {};
      const borders: IntentPaint = {};
      const bottoms: IntentPaint = {};
      for (const intent of intents) {
        const standard = root.standard.boxColor![intent]!;
        const high = { ...rootPaint.boxColor![intent]!.high!, disabled: standard.high!.disabled };
        if (intent === 'neutral') {
          fills.neutral = {
            high: standard.high!,
            medium: standard.medium!,
            low: { ...standard.low!, rest: lowRest }
          };
          const gray = (tone: 35 | 40 | 45) =>
            c.resolve('default', 'd', exactColor('button.neutral', tone, 'component.button'));
          const pressed = gray(35);
          standard.high = {
            ...high,
            rest: gray(40),
            hover: gray(45),
            pressed,
            selected: { rest: pressed, hover: pressed }
          };
          const white = (alpha: number) =>
            c.resolve('default', 'd', absoluteCap(primitive('black', 'v1'), 'light', alpha));
          standard.medium = {
            ...standard.medium!,
            rest: white(10),
            hover: white(8),
            pending: white((10 * FLUENT_BUTTON_PENDING_VISIBILITY.surface) / 100)
          };
          continue;
        }
        fills[intent] = { high };
        const overlay = (alpha: number) =>
          c.resolve('default', 'd', referenceColor(complementaryRoles[intent], 'vivid', 0, alpha));
        fills[intent]!.medium = {
          ...standard.medium!,
          rest: overlay(18),
          hover: overlay(14),
          pressed: overlay(10),
          selected: { rest: overlay(10), hover: overlay(10) },
          pending: overlay(11)
        };
        for (const emphasis of ['low', 'lowest'] as const) {
          fills[intent]![emphasis] = {
            ...standard[emphasis]!,
            hover: overlay(8),
            pressed: overlay(12),
            selected: { rest: overlay(12), hover: overlay(12) }
          };
        }
        fills[intent]!.low!.rest = lowRest;
        const contour = (alpha: number) => ({
          rest: overlay(alpha),
          pending: overlay(alpha * 0.6),
          disabled: root.standard.borderColor![intent]!.low!.disabled
        });
        borders[intent] = { low: contour(DARK_SUBTLE_LOW_CONTOUR.perimeter) };
        bottoms[intent] = {
          low: {
            ...contour(DARK_SUBTLE_LOW_CONTOUR.bottom),
            hover: overlay(DARK_SUBTLE_LOW_CONTOUR.bottomHover)
          }
        };
      }
      root.alternative = { boxColor: fills, borderColor: borders, borderBottomColor: bottoms };
      for (const element of ['e2', 'e3'] as const) {
        const palette = result.elements[element]!.palettes!.default!.dark!.onSubtle;
        const text: IntentPaint = {};
        for (const intent of intents) {
          const base = palette.standard.textColor![intent]!;
          const high = { ...labelPaint.textColor![intent]!.high!, disabled: base.high!.disabled };
          if (element === 'e3') delete high.pending;
          if (intent === 'neutral') {
            text.neutral = { high: base.high! };
            base.high = high;
            continue;
          }
          text[intent] = { high };
          const family = foregroundFamilies[intent];
          for (const emphasis of ['medium', 'low', 'lowest'] as const) {
            const coordinate =
              emphasis === 'medium'
                ? (`${family}.standard.dark.onVivid.high` as const)
                : (`${family}.standard.dark.onVivid.alternative.high` as const);
            text[intent]![emphasis] = {
              rest: fg(coordinate),
              disabled: base[emphasis]!.disabled,
              ...(element === 'e2' ? { pending: fg.parentState(`${coordinate}.pending`) } : {})
            };
          }
        }
        palette.alternative = { textColor: text };
      }
    }
    result.elements.e1!.palettes!.default![theme]!.onVivid!.alternative = changedStateMaps(
      standardPaint(result, 'e1', theme),
      rootPaint
    );
    result.elements.e2!.palettes!.default![theme]!.onVivid!.alternative = changedStateMaps(
      standardLabel,
      labelPaint
    );
    result.elements.e3!.palettes!.default![theme]!.onVivid!.alternative = changedStateMaps(
      standardPaint(button, 'e3', theme),
      { textColor: omitFluentButtonPendingTextState(labelPaint.textColor!) as IntentPaint }
    );
  }
  return result;
}
