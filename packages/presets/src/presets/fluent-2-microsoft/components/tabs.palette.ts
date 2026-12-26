import { type InteractionStateColorMap, primitive, type SolidColor } from '@kiskadee/core';
import {
  absoluteCap,
  type Fluent2MicrosoftColorResolver,
  referenceColor
} from '../fluent-2-microsoft.color.ts';

type Theme = 'light' | 'dark' | 'darker';

const box = (medium: InteractionStateColorMap) => ({ boxColor: { neutral: { medium } } });
const text = (medium: InteractionStateColorMap) => ({ textColor: { neutral: { medium } } });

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
  const onShell = (ink: SolidColor) =>
    text({
      ...foreground,
      selected: {
        rest: { ref: ink },
        ...(ink !== active ? { hover: { ref: ink }, pressed: { ref: ink } } : {})
      }
    });
  const solidContent = onShell(vivid ? primary('vivid') : cap('light'));
  const solidSelection = box({ rest: vivid ? cap('light') : primary('vivid', light ? 0 : -1) });
  const softSelection = box({ rest: vivid ? cap('dark', 20) : primary('subtle', light ? -1 : 3) });
  const softLabel = vivid
    ? label
    : text({
        ...foreground,
        selected: {
          rest: { ref: brand(light ? 1 : 0) },
          hover: { ref: brand(light ? 2 : 1) },
          pressed: { ref: brand(light ? 4 : -1) }
        }
      });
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
  const overlayTrigger = (base: { rest: SolidColor; hover: SolidColor; pressed: SolidColor }) =>
    box({
      ...base,
      ...(base.rest !== disabledFill ? { disabled: disabledFill } : {}),
      selected: {
        ...(base.rest !== clear ? { rest: clear } : {}),
        hover: clear,
        pressed: clear
      }
    });
  const edge = vivid ? cap('light', 32) : neutral('subtle', light ? 6 : 14);
  // Match the neutral Lowest Card surface on the current theme track.
  const panel = light ? cap('light') : neutral('subtle', theme === 'dark' ? 5 : -1);
  const segmentBase = vivid ? primary('vivid') : panel;
  return {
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
    indicator: { standard: box({ rest: accent }) },
    boxTab: {
      standard: overlayTrigger({ rest: clear, ...interaction }),
      alternative: overlayTrigger(filled)
    },
    boxLabel: { standard: softLabel, alternative: solidContent },
    boxIcon: { standard: icon, alternative: solidContent },
    boxSelection: { standard: softSelection, alternative: solidSelection },
    separator: { standard: box({ rest: edge }) },
    segmentedBar: { standard: { borderColor: { neutral: { medium: { rest: edge } } } } },
    segment: { standard: overlayTrigger({ rest: segmentBase, ...interaction }) },
    segmentContent: { standard: solidContent },
    segmentSelection: { standard: solidSelection },
    bridgeTab: { standard: box({ rest: clear, ...interaction }) },
    bridgeContent: { standard: onShell(primary('vivid', light ? 0 : 8)) },
    bridgeSelection: { standard: box({ rest: panel }) }
  };
}

export function createTabsPalettes(c: Fluent2MicrosoftColorResolver) {
  const paint = (theme: Theme) => ({
    onSubtle: tabsPaint(c, theme, false),
    onVivid: tabsPaint(c, theme, true)
  });
  const light = paint('light');
  const dark = paint('dark');
  const darker = paint('darker');
  return <K extends keyof ReturnType<typeof tabsPaint>>(key: K) => ({
    default: {
      light: { onSubtle: light.onSubtle[key], onVivid: light.onVivid[key] },
      dark: { onSubtle: dark.onSubtle[key], onVivid: dark.onVivid[key] },
      darker: { onSubtle: darker.onSubtle[key], onVivid: darker.onVivid[key] }
    }
  });
}
