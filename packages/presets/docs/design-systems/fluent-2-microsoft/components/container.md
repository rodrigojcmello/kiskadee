# Fluent 2 Container surfaces and companion calibration

## Light Lowest variants

Kiskadee adaptation of the [Card calibration](card.md) following the Fluent Button Low
convention. In both Light contexts for Microsoft and Teams, Neutral and Primary Lowest
retain the physical white cap for Standard (`#ffffff`) and use the same cap at
zero alpha for Alternative (`#ffffff00`). Standard produces onSubtle and remains
visible on the Neutral Medium canvas. Alternative forwards the surrounding context.
The Light subtle reference stays on neutral.lowest and uses opaque Standard for
compositing. Dark and Darker keep their own recipes.

## Dark Blue Composition A

For the Microsoft segment, Primary Highest Rest now uses the approved blue.v1 Dark scale:
D18 (`#133d68`) for the Card and D10 (`#142d48`) for its complementary surface.
This visual trial supersedes the November 7 Dark Blue pair in both ambient contexts.
The Dark blue Showcase swatch consumes the Highest pair for canvas and example Cards. Teams retains the L60/L65
calibration pending its [separate decision](../../../technical-debt/presets/fluent-2-microsoft.md).

## Vivid primary surface trial — 2026-11-07

The user approved a Kiskadee calibration trial using the existing `card.primary` family:
Light Primary Highest uses exact L55 and Primary Complementary Highest L60; Dark uses the
Light track at L60 and L65 respectively. Darker retains D18 and D14. These are Container Rest
surfaces for both ambient contexts, also consumed by Card. Microsoft uses `b.blue.v1`; Teams
uses `pb.indigo.v2`. This supersedes the Primary Highest pair in the historical table below.
The source locator kinds remain `exact`, with evidence ID `component.container`; no tonal
assets or semantic mappings change. For the Microsoft segment the resulting pairs are
`#0059a1` / `#045091` in Light and `#045091` / `#0d477e` in Dark. See the
[theme/context decision](../colors/theme-surface-context-decision.md) for the Windows evidence
and the limits of the comparison. Button Low Light/onVivid subsequently adopted this same Card
base; see [Button evidence](button.md#light-onvivid-low-surface-alignment--2026-11-07). The Slider
Primary inner thumb can retain the former L50 blue instead of the new Light L55 surface; its
surface-equality check remains a deferred component calibration. Some Button text contrast checks
remain below their target. These are not evidence of an exact Windows appearance.

Status: user-approved Kiskadee adaptation, 2026-09-23. The companion colors below are not a
claim of exact Microsoft Fluent tokens or a complete official Container component. Fine visual
acceptance remains with the user.

## Source and migration

Container now authors the Rest colors previously published by Card. This is an ownership
migration: the existing segment, theme, input-context, intent and emphasis coordinates retain
their selected strict color locators and resulting colors. Card keeps its border, geometry,
effects and interaction-state changes. The existing [Card source evidence](card.md) and
[achromatic neutral calibration](neutral-surface-calibration.md) still explain the base Rest
choices. The Card artifact incorporates the corresponding Container Rest at build time.

The need for companion regions comes from the user-supplied Windows quick-settings screenshots:
[neutral](../evidence/container/windows-quick-settings-neutral-2026-09-21.png) and
[vivid blue](../evidence/container/windows-quick-settings-vivid-2026-09-22.png). A large panel
contains a distinct bottom region separated by a line. Windows Settings, Teams settings and
Explorer screenshots supplied
in the same design discussion show page/section backgrounds and bounded content regions as
separate roles. Pixel samples from those screenshots are composition evidence, not proof of an
official token name or exact token value. The previous Fluent UI Preview composition is useful
for contrast exploration but is not treated as a rule that every region must be a Card.

## Color and token provenance

Companion colors reuse the approved `card.neutral` and `card.primary` tonal assets through
evidence-backed exact locators. The Darker neutral medium companion uses the physical-black cap.
This moves the source of these Rest colors to Container without changing their values; Card still
uses the corresponding Container Rest at build time.

Dark also publishes the existing Primary Complementary Medium as a canonical canvas for the paired Primary Medium composition.

## Initial paired surfaces

The user approved these companion pairs. The base values already exist and are not
recalibrated. Each companion resolves through the preset's existing tonal asset and strict color
locator; the physical-black Darker cap uses the existing cap locator.

| Base -> companion | Light | Dark | Darker |
| --- | --- | --- | --- |
| `neutral.low` -> `neutralComplementary.low` | L1 -> L3 | D6 -> D5 | D2 -> D1 |
| `neutral.medium` -> `neutralComplementary.medium` | L3 -> L4 | D3 -> D2 | D1 -> physical black |
| `primary.low` -> `primaryComplementary.low` | L1 -> L3 | Not published | Not published |
| `primary.medium` -> `primaryComplementary.medium` | L3 -> L4 | D10 -> D9 | D5 -> D4 |
| `primary.highest` -> `primaryComplementary.highest` | L50 -> L55 | D35 -> D30 | D18 -> D14 |

`primaryComplementary.highest` is also published as a canonical Container canvas.
The Showcase can pair that darker continuous background with a `primary.highest`
supporting Card. This uses the same calibrated Rest color; it adds no new tone.

`neutralComplementary` uses the neutral tonal family and produces `onSubtle` for descendants.
`primaryComplementary.highest` uses the segment's Primary family and produces `onVivid` for
descendants. Companions are published in supported input contexts so they can be placed within
their suggested base Card. The Card may also select a companion as its own Rest fill and keeps
the base intent's frame. The pair is a recommendation, not a requirement or a restriction on
nested surfaces. A companion can repeat a color found in the base palette.

No other companion emphasis or preset is inferred from these examples. This calibration does not
change the base emphasis scale or any CardAction interaction recipe.

## Light Primary composition experiment — 2026-09-24

The user approved primary low and medium companions as a Kiskadee experiment inspired by
the earlier Figma tonal composition, not as reproductions of official neutral-blue tokens.
They reuse the approved segment Primary assets (blue v1 / indigo v2), with exact locators
registered under `component.container`. Low reuses the base medium Light tone. Medium now
follows the same one-position tonal step as Neutral medium: L3 -> L4, D10 -> D9 and D5 -> D4.
Light onVivid has a different Primary medium base, L9, so its companion follows L9 -> L10.
Primary low remains unpublished in Dark and Darker, as does its companion.
Both new companions produce `onSubtle`; primary highest continues producing `onVivid`.
The table describes onSubtle bases; existing onVivid base recipes remain unchanged. Only Light
Primary medium selects a different companion in onVivid to preserve the one-position relationship.
The Showcase groups Neutral and Primary examples separately and omits the border only on the
Primary highest composition. Visual acceptance remains user-owned.

The generated `primaryComplementary.medium` colors are:

| Segment | Light onSubtle (L4) | Light onVivid (L10) | Dark (D9) | Darker (D4) |
| --- | --- | --- | --- | --- |
| Microsoft / Blue v1 | `#e1efff` | `#add7ff` | `#142a43` | `#0b1929` |
| Teams / Indigo v2 | `#e9ecff` | `#cacdff` | `#24274f` | `#161736` |

Light `primaryComplementary.low` stays at L3: Blue `#e9f3ff`, Indigo `#eff1ff`.
These are generated asset values, not official Microsoft token values.

## Backdrop blur

**Kiskadee extension.** The approved comparison uses 4, 12 and 24 logical units
for Low, Medium and High on e1 across both segments and all themes. The pilot
pairs active blur with Medium translucency unless overridden. These trial radii
were selected for visual evaluation over the Showcase illustration and do not
claim upstream Fluent material fidelity.
