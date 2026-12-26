# Fluent 2 Microsoft Source Evidence

The [2026-11-07 vivid surface trial](components/container.md#vivid-primary-surface-trial--2026-11-07)
supersedes the retained Light surface pair described in the historical decision below. Theme and
Surface Context remain independent; Darker and the Button recipes are not recalibrated in this trial.

This file records source evidence and preset-level decisions for
`packages/presets/src/presets/fluent-2-microsoft/`.

## Theme and Surface Context decision - 2026-11-01

The approved [Theme and Surface Context decision](colors/theme-surface-context-decision.md)
retains the current Fluent palette and independent Light/Dark/Darker and onSubtle/onVivid recipes.
The Figma composition uses Brand80 `#0064B4` in Light and Brand70 `#0055A4` in Dark; the user's
Windows captures instead show a Dark shell beside Light apps. Those are distinct source contexts,
not evidence that Light/onVivid must become Dark. The record preserves the screenshot comparisons,
Web/WinUI roles, unpromoted fixed-position generator experiment and local-theme alternative.
Future Dark/onVivid calibration remains separate; selecting Dark alone does not promise exact
Windows reproduction. This is a **Kiskadee extension**, with source-exact observations identified
individually in the decision record. No palette or formula changes accompany this documentation.

## Shared Button color variants - 2026-11-02

Status: **Kiskadee extension**. Button publishes optional onVivid body paint through the shared
`colorVariant` axis using the already promoted complementary assets. Default and Teams cover
Light, Dark and Darker for Primary, Positive and Destructive. Neutral High now also has the
[dark Alternative trial](components/button.md#neutral-high-alternative-on-vivid--2026-11-07);
its other levels inherit Standard. The complete existing Standard recipe, including the earlier
complementary pilot and `e11`/`e12` indicators, remains unchanged. Indicators always consume
Standard. No generator, asset, global semantic mapping or contrast recalibration is included.
See the [Button recipe, locator provenance and calibration boundary](components/button.md#shared-color-variants---2026-11-02).

## Complementary onVivid pilot - 2026-11-01

The approved [Muted Darks and complementary promotion](colors/fluent-tonal-scale-evidence.md#muted-darks-and-complementary-promotion)
uses generator 0.20.1. Original families use Muted Darks and associated companions use Balanced.
Layer 2 exposes the companions through existing semantic v2 mappings, including explicit Teams
coverage. Component recipes opt into those mappings; global intent defaults remain unchanged.
The pilot is limited to Button Primary Medium Pressed/Selected and Neutral active Switch/Slider
recipes in onVivid. See each component's evidence for foregrounds, state precedence and limitations.
All other recipe changes are the expected propagation of the shared approved base scales.

## Current neutral calibration

The user-authorized [achromatic surface calibration](components/neutral-surface-calibration.md)
applies across Microsoft and Teams identities. It records original screenshots, rounded Light
roles and the explicit preservation policy for Dark/Darker. The [generator link](colors/generator-link.md)
loads the current recipe. The approved 2026-09-20 contour refinement uses physical black
at 5/9.5/23% alpha for Light/onSubtle Lowest/Low/Medium; shared neutral Card Rest borders
consume Low. Dark/Darker and onVivid global recipes are preserved. The component-scoped
[2026-10-30 solid outlined control refinement](components/neutral-surface-calibration.md#solid-outlined-controls--2026-10-30)
reuses existing Card Low positions in Button Low and Select Outline without changing these assets
or global catalogs. The [2026-10-31 Light/onVivid Button refinement](components/button.md#canonical-light-onvivid-hierarchy--2026-10-31)
keeps the neutral Low onSubtle surface and uses the existing canonical Primary base for Light
Low Rest. Medium Pressed/Selected use a user-approved physical Black10% overlay over the actual
supporting surface, an intentional local translucency exception. Medium Pressed/Selected and
Selected Hover also use transparent contour paint without changing border geometry; Rest/Hover,
Pending and Disabled keep their existing contours. Low interactions are opaque White8%/12% composites;
Lowest retains White8%/12% overlays without a contour. These user-calibrated component recipes
leave Card, global catalogs, Dark/Darker and Select Outline unchanged.

## Primary Sources

- Figma community file:
  [Microsoft Fluent 2 Web Community](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9230-4927&t=Uzju4AUhin0NMCn2-11)
  - file key: `qdtPPQysSX0kHGGcDpEXzw`
  - top-level page: `1:840`, `Cover`
- Official documentation:
  [Fluent 2 typography](https://fluent2.microsoft.design/typography)
- Official color-token documentation:
  [Fluent 2 color tokens](https://fluent2.microsoft.design/color-tokens2/)
- Official implementation:
  [Fluent UI Web font-family tokens](https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/fonts.ts)
- Microsoft licensing reference:
  [Windows typography](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography)
- Kiskadee fallback source:
  [Open Sans on Google Fonts](https://fonts.google.com/specimen/Open+Sans) and the
  [official Open Sans repository](https://github.com/googlefonts/opensans)
- Official interface-icon source:
  [Microsoft Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons)

## Source Notes

- Fluent 2 officially defines a single brand color ramp that is reused in both
  light and dark themes. In Kiskadee we expose two ramps per theme to give a bit
  more flexibility when choosing tones for different use cases.
- In Fluent 2 the focus ring is rendered inside the component. Kiskadee normally
  places its shared outline outside the control. [Tabs](components/tabs.md#family-scope-and-total-height)
  keep the trigger ring inside the scrolling bar to avoid clipping.
- The Figma file exposes exact Brand, Neutral, and Shared primitive ramps as
  local variables. Kiskadee preserves those source values as evidence, then
  maps each upstream stop to the nearest position in its own canonical L/D
  scale. The mapping is explicit because the two grids and theme orientations
  are not identical.
- Fluent publishes `colorNeutralForeground1` through `colorNeutralForeground4` for Light and Dark,
  plus `colorNeutralForegroundOnBrand`. The current four-strength Kiskadee hierarchy preserves
  the previous normal/secondary/quiet colors as High/Medium/Lowest and adds an intermediate Low.
  Neutral publishes **Standard only**; chromatic families publish Standard and Deep. These public
  strength/profile axes are Kiskadee extensions rather than Fluent token names.
- New neutral Low uses strict `reference(neutral, vivid -14)` in Light (L24 #9b9b9b) and
  `reference(neutral, vivid -6)` in Dark/Darker (D60 #828282). Neutral onVivid uses physical white
  at 46%; chromatic Low uses 46% onSubtle / 58% onVivid of the unchanged anchor. Existing approved
  primitive assets and generator identity remain unchanged.
- Text explicitly declares `options.emphasis: 'high'`. Other components choose atomic foreground
  coordinates independently; their surface emphases are unchanged. Neutral Deep consumers migrate
  to Standard, accepting the documented Rest-color differences rather than keeping another gray
  recipe. Component disabled foreground coordinates survive within Standard. See [Text evidence](components/text.md).

## Preset-Wide Color And Token Provenance

Fluent 2 Microsoft is an FRF preset. Every authored solid base color is classified before schema
publication:

- `reference` follows a participating family's `subtle` or `vivid` pointer plus an ordinal offset;
- `exact` preserves a fixed source or Kiskadee adaptation listed in the preset-owned evidence
  registry and the matching component catalog;
- `cap` selects the physical light or dark endpoint of `primitive.black.v1`, including alpha-zero
  transparency.

The strict resolver reduces all three locators to `SolidColor` inside `packages/presets`. Core
Schema, Web Builder, generated artifacts, p-react, and runtime do not receive locator provenance or
documentation JSON. The Fluent policy test rejects literal colors, legacy/direct color lookups,
unregistered exact decisions, and unlisted post-processing paths across the whole productive
preset.

Button pending visibility, perceptually balanced Medium alpha, and the Low border calculation are
documented deterministic post-processors. They operate only after their reference/exact/cap inputs
have resolved and do not introduce another color source. The Brand Button projector consumes the
same locator recipe; only its terminal reads the portable Brand scale.

The eight promoted TypeScript primitive assets are checked against the approved JSON bundle,
functional-reference HEX values, and manifest SHA-256 entries in a Node-only test. The approved
generator provenance remains `0.5.0`; this FRF migration does not regenerate those assets.

### Keyboard focus color

The [Tablist samples](components/tabs.md#line-geometry-and-state-ownership) bind the
outer keyboard stroke to `Neutral/Stroke/Focus/2/Rest` (`8936:1010`, `StrokeFocus2.Rest`).
The OpenPencil copy of the Fluent 2 Web kit resolves the Mode collection (`8936:882`)
through these Global primitives. Both segments use the physical caps of the approved
[n.black.v1 asset](../../../src/presets/fluent-2-microsoft/colors/n.black.v1.ts).

| Theme | Source mode and primitive | Locator | Source and output |
| --- | --- | --- | --- |
| Light | Light `8936:71`, Colors/Neutral/Black `8947:114605` | dark cap, L100 | #000000 |
| Dark | Dark `8936:72`, Colors/Neutral/White `8947:114655` | light cap, D100 | #FFFFFF |
| Darker | Kiskadee extension using the Dark alias | light cap, D100 | #FFFFFF |

The [preset](../../../src/presets/fluent-2-microsoft/fluent-2-microsoft.schema.ts)
publishes these values as `themeTokens.palettes[segment][theme].focusColor`. This
also affects controls outside Tabs that use global focus. The kit's secondary
stroke remains outside the shared single-ring treatment.

## Typography Evidence

Fluent 2 identifies Segoe UI as its primary Web typeface and the Fluent UI Web token source
publishes this base stack:

```text
Segoe UI
Segoe UI Web (West European)
-apple-system
BlinkMacSystemFont
Roboto
Helvetica Neue
sans-serif
```

The same token source publishes `Consolas, Courier New, Courier, monospace` for monospaced text.
Kiskadee maps the base stack to `body`; `heading` reuses `body`; and the monospace stack maps to
`code`. This is **Official adapted** because Kiskadee translates upstream tokens into semantic
font roles.

Segoe UI is proprietary and Microsoft's Fabric Assets license limits its downloadable assets to
specific Microsoft-integrated applications. The preset therefore does not redistribute or
automatically download Segoe.

Kiskadee inserts `Open Sans` after the two Segoe aliases and before Fluent's platform fallbacks.
This is a **Kiskadee extension**, not an official Microsoft fallback. It was selected as the public
portable alternative after visual review; Open Sans remains independently published by its
authors and is available through Google Fonts.

The optional `@kiskadee/fonts/presets/fluent-2-microsoft` integration probes the two Segoe aliases
through the browser FontFace API. An installed Segoe produces no Google request. When Segoe is
unavailable, or the probe API is unavailable, the integration prepares the Open Sans stylesheet
from Google Fonts. The preset schema still contains no URL or loader. Without that integration,
applications may provide either family themselves or let the browser continue through the stack.

The preset-level typography catalog follows the official Fluent Web ramp rather than repeating
font properties inside every component element. Kiskadee uses normalized function-and-size IDs;
the upstream names remain evidence rather than schema aliases:

| Fluent Web token | Kiskadee profile | Role | Weight | Size / line height | Status |
| --- | --- | --- | --- | --- | --- |
| Badge Tiny readable adaptation | `caption-tiny-strong` | body | Semibold | 6 / 6 px | Kiskadee extension |
| Badge Extra-small readable adaptation | `caption-extra-small-strong` | body | Semibold | 8 / 8 px | Kiskadee extension |
| Caption 2 | `caption-small` | body | Regular | 10 / 14 px | Official adapted |
| Caption 2 Strong | `caption-small-strong` | body | Semibold | 10 / 14 px | Official adapted |
| Caption 1 | `caption-medium` | body | Regular | 12 / 16 px | Official adapted |
| Caption 1 Strong | `caption-medium-strong` | body | Semibold | 12 / 16 px | Official adapted |
| Body 1 | `body-medium` | body | Regular | 14 / 20 px | Official adapted |
| Body 1 Strong | `body-medium-strong` | body | Semibold | 14 / 20 px | Official adapted |
| Body Large | `body-large` | body | Regular | 16 / 22 px | Kiskadee extension |
| Subtitle 2 | `subtitle-small` | heading | Semibold | 16 / 22 px | Official adapted |
| Subtitle 1 | `subtitle-large` | heading | Semibold | 20 / 26 px | Official adapted |
| Title 3 | `heading-small` | heading | Semibold | 24 / 32 px | Official adapted |
| Title 2 | `heading-medium` | heading | Semibold | 28 / 36 px | Official adapted |
| Title 1 | `heading-large` | heading | Semibold | 32 / 40 px | Official adapted |
| Large Title | `display-small` | heading | Semibold | 40 / 52 px | Official adapted |
| Display | `display-large` | heading | Semibold | 68 / 92 px | Official adapted |

Fluent also publishes Caption 1 Stronger, Body 1 Stronger, and Subtitle 2 Stronger at Bold. These
three entries are **Deferred** because the normalized Kiskadee catalog intentionally omits the
`stronger` modifier in this version.

The upstream Badge implementation applies Caption Strong and then overrides Tiny to 4/4 px and
Extra-small to 6/6 px. Those source values remain evidence, but direct browser inspection showed
that they do not communicate number or short-text metadata reliably. Kiskadee therefore raises the
two reusable recipes to 6/6 px and 8/8 px. This is a documented Kiskadee legibility adaptation;
Badge remains profile-only instead of introducing component-local font metrics. The profiles use
component-agnostic names even though Badge is their first consumer.

`label-large` is a **Kiskadee extension** at body Semibold 16/22. It deliberately shares the
numeric metrics of `subtitle-small` while keeping the Button label on the `body` role, so an
application may assign a distinct heading family without changing control labels.

`body-large` is a **Kiskadee extension** at body Regular 16/22. It supplies the Large Dropdown label
without conflating ordinary menu text with the Semibold Button-oriented `label-large` profile.

Component elements select these profiles by Kiskadee scale and, where needed, breakpoint. The
catalog owns font role, weight, size, line height, and optional tracking; component schemas own
padding, gap, margin, alignment, height, palettes, and interaction states. The official shared
ramp takes precedence over component-local line boxes: the former `caption-1-relaxed` Slider
exception was removed instead of encoding component geometry as a typography profile.

The responsive default Button selects `label-large` below `bp:lg:1` and `body-medium-strong` from
that breakpoint onward. Small selects `caption-medium`; Large selects `label-large`.
The responsive default Dropdown similarly selects `body-large` below `bp:lg:1` and `body-medium`
from that breakpoint onward; explicit Large remains on `body-large`.

## Interface Icon Evidence

Microsoft publishes Fluent UI System Icons as its familiar, friendly, and modern interface-icon
collection. The upstream repository provides Regular and Filled variants and explicit direction
metadata for mirrored and direction-specific glyphs.

Kiskadee recommends family `fluent-system` with variant `regular` for the Fluent 2 Microsoft
preset. This is **Official adapted**: the family and Regular style are official, while Kiskadee maps its
canonical semantic names to upstream glyphs and normalizes their presentation through the shared
Icon contract. The schema records only family and variant IDs; it does not import the React
package or embed glyphs.

## ProgressBar Evidence

ProgressBar evidence is recorded at static node `9121:5771` and animated node `9121:5796`. Those
variants establish the 2px/4px scales, circular geometry, and Default/Success/Warning/Error
semantic anchors. The source does not expose a Progress emphasis axis, so Kiskadee publishes one
canonical `medium` profile per intent. Fluent's Dark Orange Warning anchor is temporarily mapped
to the existing `primitive.orange.v1`; no new Orange v2 asset is introduced for this preset.

## Color Scale Evidence

The color investigation and generated candidate system live under
[`colors/fluent-tonal-scale-evidence.md`](./colors/fluent-tonal-scale-evidence.md). That evidence includes:

- exact Figma Brand, Neutral, Cranberry, Orange, Marigold, Green, Light green,
  and Berry ramps;
- semantic alias provenance from Badge, Presence Badge, Field, Input, Message
  Bar, and Persona nodes;
- the reproducible Kiskadee tonal recipe and verified canonical bundle;
- a per-stop OKLab de-para for both Light and Dark.

Generator `0.5.0` is the promoted tonal baseline. Seven generated assets remain
backed by explicit Fluent seeds: Blue, tinted Neutral, Cranberry/Red, Orange,
Marigold/Yellow, Green, and Berry/Purple. The preset additionally promotes the
Kiskadee-owned pure grayscale.

- **Official adapted**: Fluent Neutral `Grey-14 #21242d` is `n.black.v2`.
  `Neutral/Background/3/Rest` and `Neutral/Background/4/Rest` are positions in
  that same primitive family, not separate Black variants.
- **Kiskadee extension**: immutable `n.black.v1` supplies pure grayscale,
  absolute white/black caps, and the absolute-black Darker surface.

The harmony-derived Teal, Lime, Indigo, Magenta, and Brown assets remain review
inputs until separately approved.

## Shadow Scale

The inspected Figma file does not provide a single centralized shadow reference
page in the nodes used for this preset. The `Shadow <number>` names are local
Figma effect styles, not labels copied from a visible documentation table on
the canvas.

A direct local effect-style query for names containing `Shadow` returned exactly
six styles:

- `Shadow 02`
- `Shadow 04`
- `Shadow 08`
- `Shadow 16`
- `Shadow 28`
- `Shadow 64`

No additional local effect styles named `Shadow 12`, `Shadow 20`, `Shadow 32`,
or similar were found in the file. The shadow scale was therefore rebuilt from
two sources in the same file:

- local Figma effect styles whose names expose the full scale;
- component instances that apply those effect styles in real Fluent UI
  contexts.

This split is intentional. The component links prove where the shadows are used,
while the local effect styles fill gaps where a style exists but no inspected
component instance uses it directly.

| Kiskadee level | Fluent effect style | Source component evidence | Figma node evidence | Layers |
| --- | --- | --- | --- | --- |
| `s:sm:1` | `Shadow 02` | Card media icon backplate | Card component set `9230:4927`, descendant `Media icon backplate` | `0 0 2 #0000001F`, `0 1 2 #00000024` |
| `s:md:1` | `Shadow 04` | Card Filled rest, pressed, selected, disabled, and Subtle rest | Card component set `9230:4927`, variants such as `9230:4928` and `9230:4952` | `0 0 2 #0000001F`, `0 2 4 #00000024` |
| `s:lg:1` | `Shadow 08` | Toolbar, contextual floating toolbar, Tooltip, Card hover/draggable | `9383:31035`, `9383:24619`, `9460:10273`, Card variants such as `9230:4940` and `9230:4976` | `0 0 2 #0000001F`, `0 4 8 #00000024` |
| `s:lg:2` | `Shadow 16` | Toast and Dropdown list content | `9472:13071`, `9472:14307`, Dropdown list content under `9183:4601` | `0 0 2 #0000001F`, `0 8 16 #00000024` |
| `s:lg:3` | `Shadow 28` | No usage found in the inspected component nodes | Local effect style only | `0 0 8 #00000033`, `0 14 28 #0000003D` |
| `s:lg:4` | `Shadow 64` | Dialog and overlay Drawer | `9345:42130`, overlay drawer under `9183:11317` | `0 0 8 #00000033`, `0 32 64 #0000003D` |

`Shadow 28` is preserved because it is part of the local Fluent effect-style
scale even though it was not applied by the inspected component nodes. A
search across the inspected component links found no direct node usage for that
effect style.

Kiskadee maps those styles to the global outer shadow levels in order:

- `s:sm:1` -> `Shadow 02`
- `s:md:1` -> `Shadow 04`
- `s:lg:1` -> `Shadow 08`
- `s:lg:2` -> `Shadow 16`
- `s:lg:3` -> `Shadow 28`
- `s:lg:4` -> `Shadow 64`

The source styles are two-layer shadows. The preset should preserve both layers
instead of flattening them to the larger offset layer.

## Component Evidence

- [BottomSheet](components/bottom-sheet.md)
- [Button](components/button.md)
- [Card](components/card.md)
- [Layout (Kiskadee extension)](components/layout.md)
- [Icon](components/icon.md)
- [Progress](components/progress.md)
- [Slider](components/slider.md)
- [Switch](components/switch.md)
- [Dropdown and Menu](components/dropdown.md)
- [Separator](components/separator.md)
- [Badge](components/badge.md)
- [Chip](components/chip.md)
- [Tabs](components/tabs.md)
- [Text](components/text.md)
- [TextField](components/text-field.md)

## Control Cursor Preference

**Kiskadee extension**: the preset explicitly selects `pointer` with `web` scope. This is
a framework convention, not a cursor value extracted from the upstream design kit. Native
targets retain their platform cursor. See [cursor policy](../../definitions/cursor-policy.md).

## Kiskadee density adaptation

Density selection is a **Kiskadee extension**, not an upstream operating-system rule. The preset
reuses its existing fixed recipes through a global compact/spacious mapping and explicit component
exceptions. A single-density component keeps its medium reference; no unsupported recipe is
synthesized. Explicit public `size` selections remain independent of viewport width. See the
[adaptive density contract](../../../../../docs/definitions/adaptive-density.md).

## Controlled chroma asset promotion (0.12.0)

The existing Fluent recipe was regenerated and promoted with user authorization.
See [tonal evidence](./colors/fluent-tonal-scale-evidence.md) for all color and
reference changes. This remains a Kiskadee tonal adaptation; upstream source
colors, semantic roles and component formulas were not redefined.

## Teams simple segment (2026-09-14)

Status: Official adapted primary; Kiskadee extension for derived neutrals.
Microsoft brandTeams[80] supplies #5B5FC7. The shared catalog retains the default
blue generation reference and existing semantic colors. See
[Teams mappings and approval](./colors/fluent-tonal-scale-evidence.md#teams-shared-catalog-promotion--2026-09-14)
and [recipe](./colors/tonal-system.recipe.json). Both neutrals use Subtle.
The user approved preset application; final rendered acceptance remains user-owned.

## Accordion first delivery (2026-10-05)

See [Accordion evidence](components/accordion.md). Light-only Low/Medium combine
Fluent behavior with a Windows-inspired framed composition. The emphasis mapping
and timing calibration are Kiskadee extensions; existing surface colors remain
owned by Card/Container.

## Foreground color variants - 2026-11-05

The [foreground alternatives](colors/foreground-alternatives.md) record documents the approved
Blue/Red/Green onVivid text recipes, existing complementary semantic roles, four emphasis levels,
and independent Standard/Deep profiles. This is a Kiskadee extension, using existing tonal assets.
