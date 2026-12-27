import type { DerivedContainerComponent, Schema } from '@kiskadee/core';
import type { Fluent2MicrosoftColorResolver } from '../fluent-2-microsoft.color.ts';
import { createTabsPalettes } from './tabs.palette.ts';

type TabsComponent = NonNullable<Schema<never>['components']['tabs']>;
const sizes = (small: number, medium: number) => ({ 's:sm:1': small, 's:md:1': medium });

// Heights belong to the whole bar. Reserve outer padding or borders before
// centering the text and icon, without measuring a trigger at runtime.
const barHeight = sizes(32, 44);
function triggerScales(inline: ReturnType<typeof sizes>, outer = sizes(0, 0), smallContent = 20) {
  const block = sizes(
    (barHeight['s:sm:1'] - outer['s:sm:1'] - smallContent) / 2,
    (barHeight['s:md:1'] - outer['s:md:1'] - 20) / 2
  );
  return {
    boxWidth: sizes(104, 144),
    paddingLeft: inline,
    paddingRight: inline,
    paddingTop: block,
    paddingBottom: block
  };
}

export function createFluent2MicrosoftTabsSchema({
  c,
  container
}: {
  c: Fluent2MicrosoftColorResolver;
  container: DerivedContainerComponent;
}): TabsComponent {
  const palettes = createTabsPalettes(c, container);
  const bar = { name: 'bar', palettes: palettes('bar') };
  const inline = sizes(8, 12);
  const rounded = { rounded: 4 };
  const tab = {
    name: 'tab',
    scales: { ...triggerScales(inline), borderRadius: rounded },
    palettes: palettes('lineTab')
  };
  const label = {
    name: 'label',
    typography: { 's:sm:1': 'body-medium', 's:md:1': 'body-medium' }
  };
  const icon = {
    name: 'icon',
    iconSize: { 's:sm:1': 's:md:1', 's:md:1': 's:md:1' },
    scales: { marginRight: sizes(4, 8) },
    palettes: palettes('icon')
  };
  const indicator = { name: 'indicator', palettes: palettes('indicator') };
  const separator = {
    name: 'separator',
    scales: { boxWidth: 1, boxHeight: sizes(16, 20) },
    palettes: palettes('separator')
  };
  const boxInset = sizes(4, 6);
  // The trigger and moving fill share the inner capsule, excluding the bar insets.
  const boxRadius = {
    ...rounded,
    square: 0,
    pill: sizes(
      barHeight['s:sm:1'] / 2 - boxInset['s:sm:1'],
      barHeight['s:md:1'] / 2 - boxInset['s:md:1']
    )
  };
  const edge = 1;
  const bridgeTop = sizes(2, 4);
  const shoulder = sizes(6, 8);

  return {
    options: {
      variant: 'line',
      density: { regular: 's:md:1' },
      tabWidth: 'content',
      indicatorPosition: 'bottom',
      indicatorShape: 'rounded',
      indicatorWidth: 'content'
    },
    variants: {
      line: {
        elements: {
          e1: bar,
          e2: tab,
          e3: { ...label, palettes: palettes('lineLabel') },
          e4: icon,
          e5: { ...indicator, scales: { boxHeight: sizes(2, 3), boxWidth: sizes(20, 24) } }
        }
      },
      box: {
        options: { indicatorShape: 'pill', separator: false },
        elements: {
          e1: { ...bar, scales: { paddingTop: boxInset, paddingBottom: boxInset } },
          e2: {
            name: 'tab',
            scales: {
              ...triggerScales(
                sizes(8, 10),
                sizes(2 * boxInset['s:sm:1'], 2 * boxInset['s:md:1']),
                16
              ),
              borderRadius: boxRadius
            },
            palettes: palettes('boxTab')
          },
          e3: {
            ...label,
            typography: { 's:sm:1': 'caption-medium', 's:md:1': 'body-medium' },
            palettes: palettes('boxLabel')
          },
          e4: {
            ...icon,
            iconSize: { 's:sm:1': 's:sm:1', 's:md:1': 's:md:1' },
            scales: { marginRight: 8 },
            palettes: palettes('boxIcon')
          },
          e5: {
            name: 'indicator',
            scales: { borderRadius: boxRadius },
            palettes: palettes('boxSelection')
          },
          e6: separator
        }
      },
      dot: {
        options: { indicatorPosition: 'bottom', indicatorShape: 'dot' },
        elements: {
          e1: bar,
          e2: { ...tab, palettes: palettes('bar') },
          e3: { ...label, palettes: palettes('dotLabel') },
          e4: icon,
          e5: {
            ...indicator,
            scales: { boxHeight: sizes(4, 6), marginTop: sizes(1, 3), marginBottom: sizes(1, 3) }
          }
        }
      },
      segmented: {
        options: { indicatorShape: 'segmented', separator: true },
        elements: {
          e1: {
            name: 'bar',
            decorations: { borderStyle: 'solid' },
            scales: { borderWidth: edge, borderRadius: rounded },
            palettes: palettes('segmentedBar')
          },
          e2: {
            name: 'tab',
            scales: { ...triggerScales(inline, sizes(2 * edge, 2 * edge)), borderRadius: rounded },
            palettes: palettes('segment')
          },
          e3: { ...label, palettes: palettes('segmentContent') },
          e4: { ...icon, palettes: palettes('segmentContent') },
          e5: {
            name: 'indicator',
            scales: { borderRadius: rounded },
            palettes: palettes('segmentSelection')
          },
          e6: { ...separator, palettes: palettes('segmentDivider') }
        }
      },
      bridge: {
        options: { indicatorShape: 'bridge', lowerCurve: 'curved' },
        elements: {
          e1: {
            ...bar,
            scales: { paddingLeft: shoulder, paddingRight: shoulder, paddingTop: bridgeTop }
          },
          e2: {
            name: 'tab',
            scales: {
              ...triggerScales(sizes(10, 14), bridgeTop),
              borderRadius: { rounded: shoulder }
            },
            palettes: palettes('bridgeTab')
          },
          e3: { ...label, palettes: palettes('bridgeContent') },
          e4: { ...icon, palettes: palettes('bridgeContent') },
          e5: {
            name: 'selected-shell',
            scales: { borderRadius: { rounded: shoulder } },
            palettes: palettes('bridgeSelection')
          }
        }
      }
    }
  };
}
