import {
  type DerivedContainerComponent,
  type InteractionStateColorMap,
  primitive,
  type SolidColor
} from '@kiskadee/core';
import { bindPresetColorRole } from '../../../utils/presetColor.ts';
import {
  absoluteCap,
  type Fluent2MicrosoftColorResolver,
  referenceColor
} from '../fluent-2-microsoft.color.ts';
import { composeOpaqueSurface, resolveOnSubtleMediumFills } from './button-color-formula.ts';

type Theme = 'light' | 'dark' | 'darker';

const box = (medium: InteractionStateColorMap, low = medium) => ({
  boxColor: { neutral: { medium, low } }
});
const text = (medium: InteractionStateColorMap, low = medium) => ({
  textColor: { neutral: { medium, low } }
});

function tabsPaint(c: Fluent2MicrosoftColorResolver, theme: Theme, vivid: boolean) {
  const light = theme === 'light';
  const track = light ? 'l' : 'd';
  const cap = (polarity: 'light' | 'dark', alpha = 100) =>
    c.resolve('default', track, absoluteCap(primitive('black', 'v1'), polarity, alpha));
  const neutral = (reference: 'subtle' | 'vivid', offset = 0) =>
    c.resolve('default', track, referenceColor('tabs.neutral', reference, offset));
  const primary = (reference: 'subtle' | 'vivid', offset = 0) =>
    c.resolve('default', track, referenceColor('primary', reference, offset));

  // Keep the compound brand steps relative to the foreground anchor for this surface.
  const anchor = light ? (vivid ? 8 : 0) : vivid ? 11 : 8;
  const brand = (offset = 0) => primary(light && vivid ? 'subtle' : 'vivid', anchor + offset);

  const clear = cap(light ? 'light' : 'dark', 0);
  const rest = vivid ? cap('light', 68) : neutral('vivid', light ? -4 : 0);
  const active = vivid || !light ? cap('light') : neutral('vivid');
  const disabled = vivid ? cap('light', 40) : neutral('vivid', light ? -18 : -11);
  const accent = brand();
  const lowAccent = light ? primary('subtle', vivid ? 4 : 8) : primary('vivid', vivid ? 9 : 5);
  const interaction = vivid
    ? { hover: light ? cap('light', 8) : cap('dark', 10), pressed: cap('dark', light ? 10 : 30) }
    : {
        hover: neutral('subtle', light ? -2 : theme === 'dark' ? 10 : 7),
        pressed: neutral('subtle', theme === 'dark' ? 6 : 3)
      };

  // e2 owns interaction. The label and icon follow it even when the pointer is over padding.
  const foreground = {
    rest,
    hover: { ref: active },
    pressed: { ref: active },
    disabled: { ref: disabled }
  };
  const selectedIcon = {
    rest: { ref: accent },
    hover: { ref: brand(1) },
    pressed: { ref: brand(light ? 2 : -1) }
  };
  const clearBox = box({ rest: clear });
  const labelStates = { ...foreground, selected: { rest: { ref: active } } };
  const label = text(labelStates);
  const icon = text({ ...foreground, selected: selectedIcon });

  // An opaque selected shell can require a different ink from an ordinary hovered tab.
  const shellInk = (ink: SolidColor, base = foreground) => ({
    ...base,
    selected: {
      rest: { ref: ink },
      ...(ink !== base.hover.ref ? { hover: { ref: ink } } : {}),
      ...(ink !== base.pressed.ref ? { pressed: { ref: ink } } : {})
    }
  });
  // A lighter brand surface separates the selection from a vivid Light host.
  const strongInk = shellInk(light && vivid ? primary('vivid', 4) : cap('light'));
  const solidFill = light && vivid ? accent : primary('vivid', light ? 0 : -1);
  const softInk = {
    ...foreground,
    selected: {
      rest: { ref: primary('vivid', light ? 1 : 8) },
      hover: { ref: primary('vivid', light ? 2 : 9) },
      pressed: { ref: primary('vivid', light ? 4 : 7) }
    }
  };
  const disabledFill = vivid ? cap('light', 4) : neutral('subtle', -1);
  const filled = vivid
    ? { rest: cap('light', 8), hover: cap('light', 12), pressed: cap('dark', 10) }
    : {
        rest: neutral('subtle', light ? -2 : -1),
        hover: neutral('subtle', light ? 0 : 2),
        pressed: neutral('subtle', light ? 5 : -3)
      };

  // e5 paints the selection behind e2. Clear the ordinary interaction fills even
  // while hovering or pressing the selected trigger in the static renderer.
  const overlayTrigger = (base: { rest: SolidColor; hover: SolidColor; pressed: SolidColor }) => ({
    ...base,
    ...(base.rest !== disabledFill ? { disabled: disabledFill } : {}),
    selected: {
      ...(base.rest !== clear ? { rest: clear } : {}),
      hover: clear,
      pressed: clear
    }
  });
  const edge = vivid ? cap('light', 32) : neutral('subtle', light ? 6 : 14);
  // Segmented uses the neutral Lowest Card surface on the current theme track.
  const panel = light ? cap('light') : neutral('subtle', theme === 'dark' ? 5 : -1);
  // Both surface contexts use the same opaque panel, even if the frame is vivid.
  const segmentedPaint = () => {
    const primaryInk = {
      rest: accent,
      hover: selectedIcon.hover,
      pressed: selectedIcon.pressed,
      disabled: foreground.disabled
    };
    const buttonFills = resolveOnSubtleMediumFills(
      theme,
      (locator) => c.resolve('default', track, bindPresetColorRole('button.primary', locator)),
      (alpha) => cap('light', alpha),
      true
    );
    // Flatten the Dark overlay once so overlapping layers never compound its alpha.
    const fill = {
      low: { rest: composeOpaqueSurface(buttonFills.rest, panel) },
      medium: { rest: solidFill }
    };
    // Keep the short divider and the full-height frame backing the same color.
    const contour = light ? { ...fill, low: { rest: primary('subtle', 2) } } : fill;
    const trigger = {
      rest: panel,
      hover: light ? primary('subtle', -2) : composeOpaqueSurface(buttonFills.hover, panel)
    };
    const triggers = {
      low: overlayTrigger({
        ...trigger,
        pressed: composeOpaqueSurface(buttonFills.pressed, panel)
      }),
      medium: overlayTrigger({ ...trigger, pressed: interaction.pressed })
    };
    const content = {
      low: shellInk(brand(light ? 2 : 1), primaryInk),
      medium: shellInk(cap('light'), primaryInk)
    };
    return {
      segmentedBar: { standard: { borderColor: { neutral: contour } } },
      segmentDivider: { standard: { boxColor: { neutral: contour } } },
      segment: { standard: { boxColor: { neutral: triggers } } },
      segmentContent: { standard: { textColor: { neutral: content } } },
      segmentSelection: { standard: { boxColor: { neutral: fill } } }
    };
  };
  const slots = {
    bar: { standard: clearBox },
    lineTab: {
      standard: clearBox,
      alternative: box({ rest: clear, ...interaction })
    },
    // The Light Line label sits directly over the vivid Card. Keep other inks independent.
    lineLabel: {
      standard: light && vivid ? text({ ...labelStates, rest: cap('light', 72) }) : label
    },
    dotLabel: { standard: label },
    icon: { standard: icon },
    indicator: { standard: box({ rest: accent }, { rest: lowAccent }) },
    boxTab: {
      standard: box(overlayTrigger({ rest: clear, ...interaction })),
      alternative: box(overlayTrigger(filled))
    },
    boxLabel: { standard: text(strongInk, softInk) },
    boxIcon: { standard: text(strongInk, softInk) },
    boxSelection: {
      standard: box({ rest: solidFill }, { rest: primary('subtle', light ? 0 : 3) })
    },
    separator: { standard: box({ rest: edge }) },
    bridgeTab: { standard: box({ rest: clear, ...interaction }) },
    bridgeContent: {
      standard: text(strongInk, shellInk(primary('vivid', light ? 2 : 9)))
    }
  };
  return { slots, segmentedPaint };
}

export function createTabsPalettes(
  c: Fluent2MicrosoftColorResolver,
  container: DerivedContainerComponent
) {
  const paint = (theme: Theme) => {
    // Bridge joins the panel at both levels. Read its resolved paint for the actual host.
    const bridgeSelection = (surface: 'onSubtle' | 'onVivid') => {
      const palette = container.elements.e1.palettes.default?.[theme]?.[surface]?.standard.boxColor;
      // On a vivid Light host the normal Highest surface can match the canvas exactly.
      const inverse = theme === 'light' && surface === 'onVivid';
      const medium = inverse
        ? palette?.primaryComplementary?.medium
        : palette?.primary?.[theme === 'dark' ? 'medium' : 'highest'];
      const low = palette?.primaryComplementary?.[inverse ? 'low' : 'medium'];
      if (!medium || !low) throw new Error(`Missing Bridge panel colors for ${theme}.${surface}`);
      return { standard: box(medium, low) };
    };
    const subtle = tabsPaint(c, theme, false);
    const segmented = subtle.segmentedPaint();
    return {
      onSubtle: { ...subtle.slots, ...segmented, bridgeSelection: bridgeSelection('onSubtle') },
      onVivid: {
        ...tabsPaint(c, theme, true).slots,
        ...segmented,
        bridgeSelection: bridgeSelection('onVivid')
      }
    };
  };
  const light = paint('light');
  const dark = paint('dark');
  const darker = paint('darker');
  return <K extends keyof typeof light.onSubtle>(key: K) => ({
    default: {
      light: { onSubtle: light.onSubtle[key], onVivid: light.onVivid[key] },
      dark: { onSubtle: dark.onSubtle[key], onVivid: dark.onVivid[key] },
      darker: { onSubtle: darker.onSubtle[key], onVivid: darker.onVivid[key] }
    }
  });
}
