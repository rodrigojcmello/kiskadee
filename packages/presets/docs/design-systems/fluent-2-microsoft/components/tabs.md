# Fluent 2 Microsoft Tabs evidence

The [Tabs factory](../../../../src/presets/fluent-2-microsoft/components/tabs.schema.ts)
publishes Line as the recommendation, Box as a circular adaptation, and three
Kiskadee extensions in KIS-124 phases 5 and 6.

## Sources and coverage

The OpenPencil copy of *Microsoft Fluent 2 Web (Community)* uses the Tablist page
`8934:19`. The [preset's Figma reference](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=8934-19)
has file key `qdtPPQysSX0kHGGcDpEXzw`. The node IDs and colors below come from the inspected copy.
[Fluent 2 usage](https://fluent2.microsoft.design/components/web/react/core/tablist/usage),
[Tab styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-tabs/library/src/components/Tab/useTabStyles.styles.ts)
and [TabList styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-tabs/library/src/components/TabList/useTabListStyles.styles.ts)
provide the Web comparison.

| Source area | Node | Inspected | Status |
| --- | --- | --- | --- |
| Horizontal TabList | `9116:17888` | Text, leading icon plus text and icon only, Small and Medium | Official adapted |
| Horizontal Tab | `9116:18470` | Transparent and Subtle, both selection values and five states per size | Official adapted |
| Specs | `9116:19948` | Horizontal sizing and spacing | Official adapted |
| Circular tabs | Same horizontal sets | Subtle circular and Filled circular | Official adapted |
| Dot, Segmented and Bridge | Kiskadee Tabs | Horizontal variants using Fluent recipes | Kiskadee extension |
| Vertical presentation and overflow menu | Fluent usage | Outside the horizontal pilot | Deferred |

**Kiskadee extension.** On the Tablist page, the Horizontal Tab (`9116:18470`) and
Vertical Tab (`9116:17973`) sets each cross Selected Yes/No with Rest, Hover, Pressed,
Focus and Disabled. The [Showcase comparison](../../../../../showcase/app/tabs/TabsExamples.tsx)
uses one horizontal bar with six examples. Selected shows the selected Rest appearance.
The other five examples use unselected tabs. Line Standard can show identical Hover
and Pressed text because both states resolve to the same ink in the default Light palette.

## Family scope and total height

The [preset factory](../../../../src/presets/fluent-2-microsoft/components/tabs.schema.ts)
sets one nominal bar height per size. This is a **Kiskadee extension** under visual
evaluation for Fluent 2. Other presets keep their own proportions. Measure the outer `e1`
including padding and borders, excluding the content panel. The panel begins immediately
below `e1`. For Segmented and Bridge the inner tablist alone can miss part of the height.

| Kiskadee variant | Source relationship | Small (32 px) | Medium (44 px) |
| --- | --- | --- | --- |
| Line | Official adapted, Transparent / Subtle | 20 + 2 x 6 | 20 + 2 x 12 |
| Box | Official adapted, Subtle circular / Filled circular | 24 + 2 x 4 bar padding | 32 + 2 x 6 bar padding |
| Dot | Kiskadee extension | Same as Line | Same as Line |
| Segmented | Kiskadee extension | 20 + 2 x 5 + 2 x 1 border | 20 + 2 x 11 + 2 x 1 border |
| Bridge | Kiskadee extension | 20 + 2 x 5 + 2 top padding | 20 + 2 x 10 + 4 top padding |

The preset subtracts the frame and the taller of the label line and icon from the target
before splitting the remaining space above and below the content. Here the two content
heights match. All values are calculated when authoring the preset. The existing indicator
measurement is independent. On Blink for macOS, Bridge already overlaps the panel by
0.2 px to hide the seam. Chromium reported 31.8125 and 43.8125 CSS px for the outer bar.
This platform adjustment stays in structural CSS.

The Showcase keeps the selected example and explicit size when navigating between the
five routes. The default follows the preset density. Only Line and Box expose Alt,
based on their local trigger class maps. Dot, Segmented and Bridge have Standard paint.

All five use the [shared keyboard focus policy](../../../../../../CROSS-COMPONENT-RULES.md#focus-ring-color-and-geometry).
Both segments use the [theme focus color](../source-evidence.md#keyboard-focus-color),
black on Light and white on Dark and Darker. The inset stroke preserves the
bar height and the selection indicator remains independent of keyboard focus.

## Line geometry and state ownership

`options.variant` recommends Line. The bar `e1` is clear. The `neutral.medium` trigger
`e2` maps Standard to Transparent and Alt (`neutral-alt`) to Subtle. Both are clear at
rest. Only Alt adds a background on Hover and Pressed, whether selected or unselected.
The other elements reuse Standard through the existing palette resolution.

**Kiskadee extension.** Tabs uses a single density mapping, `regular: 's:md:1'`.
Medium is the default for both Desktop and Mobile. Explicit `size="sm"` still selects
Small. The preset-wide density map stays unchanged.

| Measurement in px | Small | Medium (default) | Status |
| --- | --- | --- | --- |
| Trigger height / vertical padding | 32 / 6 | 44 / 12 | Official exact |
| Horizontal trigger padding per side | 8 | 12 | Official adapted |
| Gap between adjacent text-only labels | 16 | 24 | Official exact |
| `e3` size / line height and `e4` icon | 14/20 and 20 | 14/20 and 20 | Official exact |
| Effective gap after `e4` | 4 | 8 | Official adapted |
| `e5` rounded bottom stroke height | 2 | 3 | Official exact |
| Explicit width modes, trigger / fixed stroke | 104 / 20 | 144 / 24 | Kiskadee extension |

The text-only bars (`9116:17938` Small and `9116:17896` Medium) add a 2 px inset on
each side of the title to the trigger's 6 / 10 px horizontal padding. Line folds both
insets into `e2`. The existing icon margin preserves the gap between an icon and its label.
Icon-only triggers consequently measure 36 / 44 px in Kiskadee and 32 / 40 px in the kit.
The content-width indicator spans the 20 px icon. The kit uses a 16 px stroke there.

Both widths follow content by default. The explicit widths reuse the existing Tabs
convention. Line uses the kit's 4 px Rest radius on `e2`, also reused by Dot. The
Web outline follows these corners independently of the Line stroke or Dot marker.

**Official adapted.** The selected Medium Focus samples for Transparent (`9116:18492`)
and Subtle (`9116:18566`) bind Corner radius/Small (2 px). The circular samples
(`9116:18782`, `9116:18834`) bind Corner radius/Circular. The kit layers a white
stroke inside the black stroke. Kiskadee retains the global width and offset and lets
the browser inset the outline along the trigger radius. There is no extra white stroke
or separate focus radius.

`e3` keeps `body-medium` at weight 400 through selection to prevent the kit's change to
weight 600 from moving adjacent tabs. The filled icon swap is deferred.
`e3` and `e4` use parent references for interaction, including Disabled.
Hover and Pressed strengthen unselected foregrounds. The selected label stays strong while
the selected icon uses compound brand steps. Focus uses the existing keyboard affordance
without a palette reset. The single measured `e5` retains the selected Rest accent. This
omits the kit's inactive gray hover/press previews and state-dependent stroke colors.
Horizontal overflow uses the existing scroller.

## Color and token provenance

The [promoted tonal assets](../colors/fluent-tonal-scale-evidence.md) supply
`tabs.neutral` through `neutral` (`n.black.v1`) and `primary` through `b.blue.v1`.
Teams remaps primary to `pb.indigo.v2`. Offsets below are ordinal functional references.
L/D numbers record current results. Distances are Delta E OK between the kit and Default.

| Kit role and state | Light source | Light lookup and result (distance) | Dark source | Dark lookup and result (distance) |
| --- | --- | --- | --- | --- |
| Neutral Foreground 2 Rest | Grey 26 #424242 | vivid -4, L65 #464646 (0.0151) | Grey 84 #D6D6D6 | vivid, D90 #D7D7D7 (0.0031) |
| Neutral Foreground 1 and active Foreground 2 | Grey 14 #242424 | vivid, L85 #252525 (0.0042) | White #FFFFFF | light cap D100 #FFFFFF (0) |
| Neutral Foreground Disabled | Grey 74 #BDBDBD | vivid -18, L16 #BABABA (0.0095) | Grey 36 #5C5C5C | vivid -11, D35 #5A5A5A (0.0072) |
| Neutral Background Subtle Hover | Grey 96 #F5F5F5 | subtle -2, L2 #F6F6F6 (0.0030) | Grey 22 #383838 | subtle +10, D18 #3C3C3C (0.0155) |
| Neutral Background Subtle Pressed | Grey 88 #E0E0E0 | subtle +3, L7 #E0E0E0 (0) | Grey 18 #2E2E2E | subtle +6, D10 #2D2D2D (0.0040) |
| Brand Foreground and Stroke Compound Rest | Brand 80 #0F6CBD | vivid, L50 #0064B4 (0.0263) | Brand 100 #479EF5 | vivid +8, D80 #79B9FF (0.0905) |
| Brand Foreground Compound Hover | Brand 70 #115EA3 | vivid +1, L55 #0059A1 (0.0165) | Brand 110 #62ABF5 | vivid +9, D85 #9BCAFF (0.1081) |
| Brand Foreground Compound Pressed | Brand 60 #0F548C | vivid +2, L60 #045091 (0.0164) | Brand 90 #2886DE | vivid +7, D75 #61A7F3 (0.1070) |

Transparent uses the physical light cap L0 at 0% in Light and the dark cap D0 at 0%
in Dark and Darker, following the kit's White/0 and Black/0. Subtle follows the
[Dropdown](dropdown.md) neutral interaction steps. Disabled matches the muted neutral
foreground. The Dark brand starts at the preset's high-strength foreground for readability.
The kit's Web Brand ramp differs from the approved seed. The selected icon steps one
position lighter on Dark Hover and one darker on Dark Pressed.

## Line color extensions

- **Darker** keeps Dark foregrounds and uses the darker Dropdown fills at subtle +7
  (D12 #313131) and +3 (D7 #242424).
- **Teams** uses the same compound formula. The onSubtle Rest, Hover and Pressed results
  are L45 #5B5FC7, L50 #5053B2, L55 #494CA1 and D80 #A4AEFF, D85 #B8C2FF, D75 #919BF7.
- **On vivid** uses the physical light cap at 68% for secondary content, except for
  the Light Line label at Rest (72% below). Active content uses 100% and disabled
  content uses 40%. Alt follows Button's subtle overlay treatment with light 8%
  then dark 10% in Light and dark 10% then 30% in Dark and Darker. The icon and stroke
  use a pale brand anchor on the destination theme's own track. The icon keeps its
  brand steps so ordinary Hover and Pressed cannot turn the selected icon white.

**Kiskadee extension.** Line's Light/onVivid label (`e3`) uses the physical light cap
L0 at 72% (#FFFFFFB8) for both Standard and Alt. This is the smallest whole-percent
adjustment from 68% (#FFFFFFAD) that reaches 4.5:1 on both published vivid surfaces
in both segments. These are calibration measurements after compositing the emitted
alpha over the actual fill. They do not impose a general preset validation rule.
The icon, other states and the other four variants keep their previous recipes.

| Segment | Surface | Fill | 68% | 72% |
| --- | --- | --- | --- | --- |
| Default | Primary Highest Card | #0059A1 | 4.18:1 | 4.51:1 |
| Default | Primary Complementary Highest canvas | #045091 | 4.69:1 | 5.06:1 |
| Teams | Primary Highest Card | #494CA1 | 4.39:1 | 4.74:1 |
| Teams | Primary Complementary Highest canvas | #424590 | 4.88:1 | 5.28:1 |

| On vivid selected icon | Rest / Hover / Pressed lookup | Default | Teams |
| --- | --- | --- | --- |
| Light | subtle +8/+9/+10 (L14/16/18) | #94C7FF / #85BFFF / #76B7FF | #B4BDFF / #AAB3FF / #A1ABFF |
| Dark and Darker | vivid +11/+12/+10 (D95/99/90) | #DEEDFF / #F9FCFF / #BADAFF | #E7EBFF / #FAFBFF / #CED5FF |

## Box and the circular kit appearances

**Official adapted.** The Small and Medium Subtle circular samples start at
`9116:18871` and `9116:18767`. Filled circular starts at `9116:18923` and `9116:18819`.
The layout references are `9116:17952` and `9116:17910`. The five interaction states
were inspected both with and without selection. Standard maps to Subtle circular and
Alt maps to Filled circular through `neutral-alt`. The selected `e5` uses `pill`.
The shared `e6` is optional and defaults off.

- **Official exact** for the inner Small 24 px and Medium 32 px capsule heights.
  Small uses `caption-medium` (12/16), 16 px icons and 4 px vertical padding. Medium
  uses `body-medium` (14/20), 20 px icons and 6 px vertical padding. Both use an
  effective 8 px icon gap. Horizontal trigger padding is 8/10 px per side.
- **Kiskadee extension** for the clear outer padding, the optional divider, and the
  shared family height. In the kit, a trailing action accounts for the extra height
  in the Small bar. This implementation does not require an extra action.
- **Official adapted** for the circular shape. The trigger and measured selection fill
  share a radius equal to half the inner height (12/16 px). This keeps the same
  capsule on Hover, Pressed, Focus and Disabled, in static and animated modes.
- **Kiskadee extension** for the optional Rounded and Square shapes, using the shared
  4 px tab radius and square corners respectively.
- **Deferred** for the kit's 6/8 px gaps between pills, selected outline and independent
  selected background shades for Hover and Pressed. The selected title retains weight
  400 as in Line.

### Box color mapping

The [palette factory](../../../../src/presets/fluent-2-microsoft/components/tabs.palette.ts)
uses the same neutral and primary assets as Line. Each lookup in this table is a
functional reference relative to that theme's primitive. Values in parentheses are
Delta E OK against the inspected Default kit swatch. Darker inherits Dark unless noted.

| Role | Light source | Light lookup and result | Dark source | Dark lookup and result |
| --- | --- | --- | --- | --- |
| Standard selected background, Brand Background 2 | Brand 160 #EBF3FC | subtle -1 L3 #E9F3FF (0.0046) | Brand 20 #082338 | subtle +3 D7 #122438 (0.0116) |
| Standard selected label, Brand Foreground 2 | Brand 70 #115EA3 | vivid +1 L55 #0059A1 (0.0165) | Brand 110 #62ABF5 | vivid +8 D80 #79B9FF (0.0469) |
| Same label on Hover | Brand 60 #0F548C | vivid +2 L60 #045091 (0.0164) | Brand 130 #96C6FA | vivid +9 D85 #9BCAFF (0.0134) |
| Same label on Pressed | Brand 30 #0A2E4A | vivid +4 L70 #123F6B (0.0749) | Brand 100 #479EF5 | vivid +7 D75 #61A7F3 (0.0355) |
| Alt selected background, Brand Background 1 | Brand 80 #0F6CBD | vivid L50 #0064B4 (0.0263) | Brand 70 #115EA3 | vivid -1 D35 #005BA4 (0.0112) |
| Alt inactive background, Neutral Background 3 | Grey 96 #F5F5F5 | subtle -2 L2 #F6F6F6 (0.0030) | Grey 8 #141414 | subtle -1 D3 #141414 (0) |
| Same background on Hover | Grey 92 #EBEBEB | subtle L4 #EDEDED (0.0060) | Grey 16 #292929 | subtle +2 D6 #202020 (0.0374) |
| Same background on Pressed | Grey 84 #D6D6D6 | subtle +5 L9 #D6D6D6 (0) | Grey 4 #0A0A0A | subtle -3 D1 #070707 (0.0162) |
| Disabled background | Grey 94 #F0F0F0 | subtle -1 L3 #F2F2F2 (0.0060) | Grey 8 #141414 | subtle -1 D3 #141414 (0) |

Standard reuses the Line icon and Subtle interaction fills. Inactive foregrounds
follow the shared secondary recipe, including the 68% cap on vivid surfaces.
Alt selects the physical white cap (L0/D100, #FFFFFF) for Neutral Foreground On Brand.
The disabled Alt fill in Dark already matches Rest and has no extra rule.

**Kiskadee extensions.** Teams follows the same formulas with `pb.indigo.v2`.
Soft fills resolve to L2 #EFF1FF / D6 #1C1D47 and strong fills to L45 #5B5FC7 /
D35 #4B4FAB. Soft selected labels use L50/55/65 (#5053B2, #494CA1, #3B3E7D) and
D80/85/75 (#A4AEFF, #B8C2FF, #919BF7). On vivid, Standard uses a dark cap at 20%
with a white selected label. Alt uses the light cap at 8% and 12% for Rest and Hover,
dark at 10% for Pressed, and an opaque light cap for selection with primary vivid ink.
Disabled fills use the light cap at 4%. The primary vivid positions are L50/D40
(#0064B4 on both) or Teams L45/D40 (#5B5FC7 / #5357B9).

## Kiskadee extensions beyond the kit

These three presentations are Kiskadee designs using Fluent colors and typography.
They are independent of Microsoft's documented Tablist appearances.

- **Dot** uses a clear surface and the shared secondary foregrounds. A bottom-centered point
  replaces the underline. Its 4/6 px diameter and 1/3 px edge inset fit in the
  existing vertical padding, including when the indicator moves to the top.
- **Segmented** uses one rounded 4 px frame with a 1 px outline. The 1 px divider
  (`e6`, 16/20 px high) defaults on. Both use neutral subtle +6 in Light (L10 #D1D1D1),
  +14 in Dark and Darker (D26 #484848) or a 32% light cap on vivid. Box uses the
  same optional divider. The inset surface follows the panel below on subtle and
  primary vivid on vivid. The selection uses Box's strong treatment.
- **Bridge** uses curved shoulders of 6/8 px and transparent inactive triggers
  with Line's Subtle interaction fills. The selected trigger switches directly
  to `e5`. Its fill follows [Card](card.md) Neutral Lowest Standard, using the light
  cap in Light, neutral subtle +5 (D9 #2A2A2A) in Dark and -1 (D3 #141414) in Darker.
  Selected text and icon use the onSubtle primary foreground even on a vivid host
  because their own surface is the panel. The Fluent Showcase example supplies that
  panel through the existing Neutral Lowest Container. Consumers own panel composition.

### Compound-state precedence

The selected reset rules below intentionally repeat selected Rest during Hover and
Pressed. Ordinary trigger interaction selectors could otherwise cover the selection
or change the foreground to an unsuitable color.

- Box and Segmented use a separate `e5` behind `e2`. A selected trigger clears
  regular Hover and Pressed backgrounds in both static and motion rendering. Only
  a filled Rest trigger also needs a selected Rest reset.
- Box Alt, Segmented and Bridge keep selected `e3` and `e4` ink over the selected
  shell. They reset ordinary Hover and Pressed ink only when it differs from the
  selected color. This is why the sparse-state audit reports selected submaps.
  All other interaction deltas, including the unselected Disabled fill, remain sparse.
