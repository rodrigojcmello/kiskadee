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

**Kiskadee extension.** All five variants publish Medium (default) and Low under
`neutral`. Emphasis changes selection paint independently of size and density.
Line and Box also offer Alt at either level. The Showcase keeps compatible choices
and the selected example when navigating between routes.

All five use the [shared keyboard focus policy](../../../../../../CROSS-COMPONENT-RULES.md#focus-ring-color-and-geometry).
Both segments use the [theme focus color](../source-evidence.md#keyboard-focus-color),
black on Light and white on Dark and Darker. The inset stroke preserves the
bar height and the selection indicator remains independent of keyboard focus.

## Line geometry and state ownership

`options.variant` recommends Line. The bar `e1` is clear. The `neutral` trigger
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
without a palette reset. At Medium, the measured `e5` retains the selected Rest accent. This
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

### Line and Dot emphasis

**Kiskadee extension.** Low changes only the color of the underline or dot (`e5`).
The icon keeps the Medium brand steps. Text, trigger interaction fills, focus and
indicator geometry stay the same. The darker themes soften the marker against
the dark surface by using a lower step on the Dark ramp.

| Theme and host | Medium / Low primary lookup | Default | Teams |
| --- | --- | --- | --- |
| Light onSubtle | vivid / subtle +8 | #0064B4 / #94C7FF | #5B5FC7 / #B4BDFF |
| Light onVivid | subtle +8 / subtle +4 | #94C7FF / #C1DEFF | #B4BDFF / #D2D8FF |
| Dark and Darker onSubtle | vivid +8 / vivid +5 | #79B9FF / #408DDD | #A4AEFF / #7880E2 |
| Dark and Darker onVivid | vivid +11 / vivid +9 | #DEEDFF / #9BCAFF | #E7EBFF / #B8C2FF |

## Box and the circular kit appearances

**Official adapted.** The Small and Medium Subtle circular samples start at
`9116:18871` and `9116:18767`. Filled circular starts at `9116:18923` and `9116:18819`.
The layout references are `9116:17952` and `9116:17910`. The five interaction states
were inspected both with and without selection. Inactive Standard triggers follow
Subtle circular and Alt follows Filled circular through `neutral-alt`. The selected `e5` uses `pill`.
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
The table covers onSubtle. **Kiskadee extension.** Emphasis controls the selected
capsule and its ink in both Standard and Alt. Medium takes the strong fill from
Filled circular. Low uses the pale Button Primary Medium color in Light and the
Subtle circular recipe in Dark and Darker.

| Role | Light source | Light lookup and result | Dark source | Dark lookup and result |
| --- | --- | --- | --- | --- |
| Low selected background, Brand Background 2 | Brand 160 #EBF3FC | subtle L4 #E1EFFF (0.0183) | Brand 20 #082338 | subtle +3 D7 #122438 (0.0116) |
| Low selected label and icon, Brand Foreground 2 | Brand 70 #115EA3 | vivid +1 L55 #0059A1 (0.0165) | Brand 110 #62ABF5 | vivid +8 D80 #79B9FF (0.0469) |
| Same label on Hover | Brand 60 #0F548C | vivid +2 L60 #045091 (0.0164) | Brand 130 #96C6FA | vivid +9 D85 #9BCAFF (0.0134) |
| Same label on Pressed | Brand 30 #0A2E4A | vivid +4 L70 #123F6B (0.0749) | Brand 100 #479EF5 | vivid +7 D75 #61A7F3 (0.0355) |
| Medium selected background, Brand Background 1 | Brand 80 #0F6CBD | vivid L50 #0064B4 (0.0263) | Brand 70 #115EA3 | vivid -1 D35 #005BA4 (0.0112) |
| Alt inactive background, Neutral Background 3 | Grey 96 #F5F5F5 | subtle -2 L2 #F6F6F6 (0.0030) | Grey 8 #141414 | subtle -1 D3 #141414 (0) |
| Same background on Hover | Grey 92 #EBEBEB | subtle L4 #EDEDED (0.0060) | Grey 16 #292929 | subtle +2 D6 #202020 (0.0374) |
| Same background on Pressed | Grey 84 #D6D6D6 | subtle +5 L9 #D6D6D6 (0) | Grey 4 #0A0A0A | subtle -3 D1 #070707 (0.0162) |
| Disabled background | Grey 94 #F0F0F0 | subtle -1 L3 #F2F2F2 (0.0060) | Grey 8 #141414 | subtle -1 D3 #141414 (0) |

Standard reuses the Line Subtle interaction fills. Inactive foregrounds
follow the shared secondary recipe, including the 68% cap on vivid surfaces.
Medium uses the physical white cap (L0/D100, #FFFFFF) for Neutral Foreground On Brand.
The disabled Alt fill in Dark already matches Rest and has no extra rule.

**Kiskadee extensions.** Teams follows the same formulas with `pb.indigo.v2`.
Soft fills resolve to L4 #E9ECFF / D6 #1C1D47 and strong fills to L45 #5B5FC7 /
D35 #4B4FAB. Soft selected labels use L50/55/65 (#5053B2, #494CA1, #3B3E7D) and
D80/85/75 (#A4AEFF, #B8C2FF, #919BF7).

On a vivid Light host, Medium switches to primary subtle +8 (#94C7FF or Teams
#B4BDFF) with primary vivid +4 ink (#123F6B or Teams #3B3E7D) to separate the
capsule from the surrounding brand color. Low keeps its pale fill. On vivid
surfaces, inactive Alt triggers use the light cap at 8% and 12% for Rest and
Hover and the dark cap at 10% for Pressed. Disabled fills use the light cap at 4%.

## Kiskadee extensions beyond the kit

These three presentations are Kiskadee designs using Fluent colors and typography.
They are independent of Microsoft's documented Tablist appearances.

- **Dot** uses a clear surface and the shared secondary foregrounds. A bottom-centered point
  replaces the underline. Its 4/6 px diameter and 1/3 px edge inset fit in the
  existing vertical padding, including when the indicator moves to the top.
- **Segmented** uses one rounded 4 px frame with a 1 px outline. The 1 px divider
  (`e6`, 16/20 px high) defaults on. It shares dimensions with Box and follows the
  [Segmented selection color](#segmented-selection-color).
- **Bridge** uses curved shoulders of 6/8 px and transparent inactive triggers
  with Line's Subtle interaction fills. The selected trigger switches directly
  to `e5`. The selected shell and content panel form one continuous surface.

### Bridge selection and panel

**Kiskadee extension.** The preset reads the [Container](container.md) Standard Rest
fill for the current host and segment when authoring `e5`. Consumers compose the
panel. The [Showcase](../../../../../showcase/app/tabs/TabsExamples.tsx) uses the
same Container coordinates for the selected level, including local preview changes.

| Host | Medium Container | Low Container | Default Medium / Low | Teams Medium / Low |
| --- | --- | --- | --- | --- |
| Light onSubtle | primary.highest | primaryComplementary.medium | #0059A1 / #E1EFFF | #494CA1 / #E9ECFF |
| Light onVivid | primaryComplementary.medium | primaryComplementary.low | #B1D5FF / #E9F3FF | #C7CEFF / #EFF1FF |
| Dark, either host | primary.medium | primaryComplementary.medium | #142D48 / #142A43 | #282B50 / #24274F |
| Darker, either host | primary.highest | primaryComplementary.medium | #133D68 / #0B1929 | #34386F / #161736 |

On a vivid Light Card, primary Highest can match the host exactly. Both levels
therefore use lighter surfaces there. Medium uses the same selected ink as Box
Medium. Low uses primary vivid +2 in Light and +9 in Dark and Darker. In Dark,
the two panel fills are close, so the change from white to tinted ink carries
most of the distinction. Both segments stay on their Dark track.

### Segmented selection color

**Kiskadee extension.** The [iOS 7 segmented control](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/TransitionGuide/Art/segmented_control_7_2x.png)
inspired the continuous outline. Both levels use the existing `neutral` intent.
Standard Medium is the default and preserves the former Alt selection. Low uses
the [Button Primary Medium](button.md) Rest surface. Following the [Segmented design
recommendation](../../../../../components/react/src/components/Tabs/Tabs.GUIDE.md#segmented),
the frame (`e1.borderColor`) and dividers (`e6.boxColor`) share an opaque color close
to the selected fill (`e5.boxColor`). They match it exactly except in Light Low.

| Level and theme | Selected fill | Selected label and icon |
| --- | --- | --- |
| Low Light | Primary subtle, L4 #E1EFFF or Teams L4 #E9ECFF | Primary vivid +2, L60 #045091 or Teams L55 #494CA1 |
| Low Dark | Button overlay on neutral D9, #373F47 or Teams #3C3D47 | Primary vivid +9, D85 #9BCAFF or Teams #B8C2FF |
| Low Darker | Primary subtle, D4 #0B1929 or Teams D3 #121428 | Primary vivid +9, D85 #9BCAFF or Teams #B8C2FF |
| Medium Light | Primary vivid, L50 #0064B4 or Teams L45 #5B5FC7 | Light cap L0 #FFFFFF |
| Medium Dark and Darker | Primary vivid -1, D35 #005BA4 or Teams #4B4FAB | Light cap D100 #FFFFFF |

The [shared Button formula](../../../../src/presets/fluent-2-microsoft/components/button-color-formula.ts)
uses the approved primary families above. In Dark, Button tints the physical white cap
with its D75 foreground at 75% and applies 14% opacity. The resulting #89BDF624 or
Teams #ADB4F924 is composited once over the inactive panel (#2A2A2A) during preset
authoring. This prevents repeated alpha blending at the seams. Light and Darker already
have opaque fills.

**Light Low contour.** The approved frame and dividers use Primary subtle +2
(L6 #D3E7FF, Teams #DEE3FF) to define the pale L4 selection. At high magnification
the short divider can reveal a small step where the measured indicator falls
between device pixels.

Unselected Hover uses the same primary tint in Low and Medium. Light uses subtle -2
(L2 #F1F7FF, Teams #F4F6FF). Dark uses the Button Medium 10% Hover tint over neutral
D9 (#34393F, Teams #37383F). Darker uses Button Medium Hover at subtle +2
(D6 #102134, Teams D5 #181943).

Unselected Low Pressed uses the Button Primary Medium onSubtle Pressed fill, which
also supplies that Button's Selected Rest. The same recipe applies in both ambient
contexts. Medium Pressed retains its neutral fill. Pressing an already selected tab
keeps the selection visible.

| Low Pressed | Button source | Microsoft | Teams |
| --- | --- | --- | --- |
| Light | Primary subtle +4 | L8 #C1DEFF | L8 #D2D8FF |
| Dark | D75 tint at 6%, composited once over neutral D9 | #89BDF60F over #2A2A2A → #303336 | #ADB4F90F over #2A2A2A → #323236 |
| Darker | Primary subtle +4 | D8 #13273E | D7 #1E1F50 |

Inactive content uses the onSubtle compound brand steps from Line's icon for Rest,
Hover and Pressed at both levels. Both use neutral Disabled ink and the opaque inactive
Rest surface of Neutral Lowest (white in Light, neutral D9 in Dark and D3 in Darker).
The frame determines the bar's surface context, so changing emphasis can switch the
context used by its children. Both contexts publish the same self-contained recipe
to keep the fill, label and divider aligned with the outer frame.

### Compound-state precedence

The selected reset rules below intentionally repeat selected Rest during Hover and
Pressed. Ordinary trigger interaction selectors could otherwise cover the selection
or change the foreground to an unsuitable color.

- Box and Segmented use a separate `e5` behind `e2`. A selected trigger clears
  regular Hover and Pressed backgrounds in both static and motion rendering. Only
  a filled Rest trigger also needs a selected Rest reset.
- Box Medium, Segmented and Bridge keep selected `e3` and `e4` ink over the selected
  shell. They reset ordinary Hover and Pressed ink only when it differs from the
  selected color. This is why the sparse-state audit reports selected submaps.
  All other interaction deltas, including the unselected Disabled fill, remain sparse.
