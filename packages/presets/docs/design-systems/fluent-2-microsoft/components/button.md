# Fluent 2 Microsoft Button Evidence

## Scope of contrast checks

Fluent Button tests protect authored colors, state precedence, variant inheritance,
transparency and indicator placement. Keep the Surface Builder's 3:1 classification
for descendant contexts independent of foreground legibility. A minimum ratio for
labels, icons or indicators is not a validity requirement of this preset. Treat the
measurements below as design evidence. Assess accessibility separately against the
applicable criteria and the actual host, typography and role of each element.

## Shared active fills in Light (2026-12-13)

**Kiskadee extension.** For the four system intents in both segments and variants,
Medium, Low and Lowest share the same Pressed and Selected treatment. Selected Hover
keeps this fill so the ordinary Hover state cannot weaken selection.

On subtle Cards, all three use the intent's Medium Pressed tone. Low retains its
contour. The Neutral Medium foreground measured 4.47:1 against the shared fill
in both segments. Pressed and Selected now use the existing Neutral Standard
High Rest foreground for labels and icons at all three levels on subtle Cards.
On vivid Cards, all three use the physical black cap at
10% without a visible active contour. Low Standard composes that layer over
its solid Card base. The other fills use the actual host.

## Disabled on Light surfaces (2026-12-13)

**Kiskadee extension.** Both segments and both variants share two Disabled treatments
for the four system intents. High and Medium use the physical black cap at 5% on
subtle surfaces and the white cap at 4% on vivid surfaces. Low and Lowest reveal
the host and share the Lowest disabled label and icon color in each context.
All contours, including the Low bottom edge, are transparent.

Low and Lowest explicitly clear Disabled using the physical light cap of
`primitive.black.v1` at zero alpha. Pending explicitly restores each Rest fill,
including the solid Standard Low. These overrides take precedence over persistent selection.
Both pass the ambient context to descendants in Disabled. This supersedes the
earlier Light Disabled fills and contours recorded below.

## Pressed and Selected on vivid Light Cards (2026-12-05)

**Kiskadee extension.** The owner approved a common direction for Pressed and Selected
across the four Light/onVivid system intents in both segments. Each active fill darkens
the relevant Rest or Hover treatment while retaining the emphasis hierarchy.

| Emphasis | Pressed and Selected fill |
| --- | --- |
| High | The existing darker tone of the solid fill. Neutral High Alternative uses the Light neutral Vivid reference +1 (`#1d1d1d`, L90). |
| Medium | Physical black cap at 10% over the actual Card. Rest and Hover use white at 10% and 8%. |
| Low | Physical black cap at 10%. Alternative overlays the actual Card. Standard composes the overlay over its solid Primary Highest Card fill. |
| Lowest | Physical black cap at 10% over the actual Card. |

The physical caps use `primitive.black.v1`. The solid Low Standard uses the
Light Primary Highest Card reference documented below. High keeps the established
intent-specific foregrounds. In the approved visual trial, Medium, Low, and Lowest
inherit their Rest ink in Pressed and Selected in both variants. Their chromatic labels
and icons use the existing `blue|red|green.standard.light.onVivid.alternative.high`
foreground. Neutral keeps inverse white. The Primary Medium inside indicator still
uses the Light Blue Deep foreground. The inherited ink falls below the 4.5:1 text
contrast check in some combinations. Primary Medium reaches about 3.92:1 in its active
states on the Microsoft reference Card.

Medium Pending keeps the existing visibility factor and uses 60% of the new Rest alpha.
The Low perimeter and bottom contour use the physical light cap at alpha zero in
Pressed and Selected in both variants. Selected Hover explicitly clears the two
contours so the base Hover cannot restore the edge. The contour width stays in the
authored scale. Connected groups retain their shared Rest perimeter over active Low members.

Selected Hover retains the active fill where the lower-emphasis maps already reset
Hover. Primary Medium now publishes the same onVivid descendant context at Rest and
Selected. Strong selection still consumes the existing High projection. This recipe
supersedes the complementary Primary Medium Pressed/Selected pilot in Light and keeps
that pilot's Dark and Darker coverage. Portable BrandPacks keep their authored formula.

## Low fill over vivid Light and subtle Dark Cards (2026-12-05)

**Kiskadee extension.** Light Low follows the filled Standard and transparent Alternative
convention used by Light Card Lowest. Dark retains its previous mapping. Both segments use the reference
Card fills displayed in the Showcase Intents section.

| Context | Standard Rest | Alternative Rest |
| --- | --- | --- |
| Light/onVivid | Primary Highest Card, `exact card.primary L55`. Microsoft `#0059a1`, Teams `#494ca1`. | Physical light cap at alpha zero |
| Dark/onSubtle | Existing physical dark cap at alpha zero | Neutral Low Card, `exact card.neutral D6` (`#202020` in both segments). |

Light Standard uses the previously authored solid fill. Dark uses the same
neutral fill on the neutral and chromatic Cards, since both supply onSubtle. The
Card positions reuse `component.card` evidence and the approved primary and
`primitive.black.v1` tonal assets. Pending follows Rest in each variant. The
Light active-state recipe above covers Pressed and Selected. Disabled follows the
Light treatment above and retains the neutral terminal fill in Dark.
Transparent Low Rest passes through the ambient context. Filled Low Rest publishes the
context of its solid fill. These are system-intent recipes. Portable BrandPacks keep
the paint authored by their projector.

## Light onSubtle Low fill

**Kiskadee extension.** In Microsoft and Teams, all four system intents use the
Neutral Low Card fill for Standard (`exact card.neutral L1`, `#fbfbfb`, evidence
`component.card`). Alternative uses the physical light cap of `primitive.black.v1`
at zero alpha. This reverses the original Low trial to align with Card Lowest.
Button Lowest remains transparent at Rest.

Both variants share label, icon, contours, Hover, Pressed, Selected and Disabled
recipes. Pending follows Rest. Surface Builder publishes `onSubtle` for Standard
Low Rest and `inherit` for Alternative. BrandPack projections retain their solid recipe.

## Light onSubtle neutral bottom contour

**Kiskadee extension.** In Microsoft and Teams, Neutral Low Standard and Alternative
use the [shared control recipe](text-field.md#canonical-neutral-outlined-controls-2026-09-28)
for the lower edge. Rest uses neutral Vivid at 22.4% opacity. Over the Standard fill
it approximates the previous gray. The transparent Alternative lets the host contribute
to the edge. The other sides retain their own contour. Pending retains 60% of the
Rest alpha, and the standalone Hover and Disabled recipes remain unchanged.

The connected group retains its Rest frame over ordinary selections, including those
with a different intent. A Primary selection can therefore tint the lower edge blue.
Members promoted to High still suppress their frame segment. The
[internal divider](#connected-button-divider) retains an independent opaque color.

## Shared Light onVivid paint below High (2026-12-05)

**Kiskadee extension.** The owner approved sharing Medium, Low and Lowest content between
Standard and Alternative in Light/onVivid for the four system intents in Microsoft and Teams.
Both variants use the Standard physical-white contours, including the Low bottom edge and
the state-specific opacities. Medium and Lowest share the Standard fills. Low uses the
variant-specific fill recipes above. At Rest, Standard High keeps its white fill and
original intent ink.

Enabled labels and icons below High use the existing
`blue|red|green.standard.light.onVivid.alternative.high` Foreground. Its complementary
Vivid reference resolves to L18 in the
[approved tonal assets](../colors/fluent-tonal-scale-evidence.md#muted-darks-and-complementary-promotion).
Primary resolves to `#40befe` in Microsoft and `#b5a2f4` in Teams. Destructive uses
`#fe8a80` and Positive uses `#5ecd59` in both segments. Neutral keeps its inverse-white
Foreground. The lower-emphasis active Light states use the same Rest ink. Chromatic
labels in Pending use the alternate Foreground's Pending reference. Disabled keeps
the existing neutral paint and icons omit a Pending text delta.

The complementary text over the shared fills falls below the 4.5:1 contrast check in
several states. For example, Microsoft Primary measures 2.50:1 at Medium Rest and 3.40:1
at Low Rest on the canonical vivid Card. This decision supersedes the Light/onVivid
lower-emphasis recipes recorded below.

## Dark Primary High decision

On 2026-11-23 the owner retained the four authored Button emphasis levels. On the dark
neutral and blue surfaces reviewed (both supply `onSubtle`), Primary High uses classic
brand blue in Standard and the brighter complementary blue in Alternative. Neutral High
uses dark gray in Standard and carries the near-white treatment in Alternative. The existing
white High on Light/onVivid serves a different surface combination.

A fifth level solely for a white primary fill would add a priority distinction the reviewed
compositions did not require. Revisit the choice if a concrete composition calls for it.
Other presets can choose white for their own [Primary High recipe](../../../definitions/button-variants.md#white-buttons-on-dark-surfaces).

## Dark Button refinement (2026-11-22)

**Kiskadee extension.** These Dark recipes supersede the older Dark descriptions below.
The Primary High Standard fill retains the documented Brand-70 to D40 mapping. On a subtle
surface its optional alternative uses the same complementary High fill and dark label as
the vivid alternative. Dark/onSubtle Alt now follows the Light/onVivid accent families across all four system intents.
After comparing the two variants on the blue Dark Card, the owner moved the near-white
Neutral High (`#d7d7d7` with dark content) to Alternative. Standard keeps white content
over the neutral Dark scale: D40 (`#626262`) at Rest, D45 (`#6a6a6a`) on Hover, and
D35 (`#5a5a5a`) on Pressed and Selected. Selected Hover explicitly keeps the selected
fill. This separates High from the Neutral Medium overlay on dark neutral and blue Cards.
For Neutral Medium, Standard uses 10% white at Rest and 8% on Hover. Alternative
publishes the previous Medium fill with 14% white at Rest and its existing state maps.
Neutral Lowest inherits Standard. Neutral Low uses the fill trial above.
The chromatic alternatives use their
complementary vivid anchor for High fill and lower labels, and tinted overlays on the Dark host.

For the Dark/onSubtle Standard Medium trial, Primary, Destructive and Positive tint the physical
white cap with 75% of their resolved foreground tone. Neutral keeps the white cap.
Both use 14%, 10% and 6% opacity for Rest, Hover and Pressed/Selected. On vivid, Medium uses the white-cap 14%/10% fill
and the existing pressed treatment (including Primary complementary selection). Standard
High stays white and Standard Low stays transparent at Rest.

Dark/onSubtle Medium adds an 8% physical white perimeter around the tinted Rest fill.
Low reveals the host surface at Rest. Its perimeter uses 12% opacity, with a 20% bottom
edge at Rest and 24% on Hover. Standard uses white; the chromatic Alt uses its complementary
intent color. In Dark/onSubtle Alternative, chromatic Medium keeps its 10% Selected fill
during Hover so the 14% unselected Hover fill cannot replace it. These Button-local contours apply across system intents.

Dark/onSubtle Medium labels and icons use the existing strong foregrounds for composited fills.
Chromatic Standard consumes the family's Dark Deep/onVivid High ink and Alternative consumes
its Dark Standard/onVivid High ink. Neutral consumes Dark Standard/onSubtle High in both
variants. The underlying Card still supplies onSubtle. The brighter ink keeps enabled labels
legible on both Neutral Low and Primary Highest in the Microsoft and Teams segments.

The Dark Primary Lowest Standard label and icon on vivid use the blue deep alternative High
foreground. The preset selects the Light complementary primary vivid reference minus two
tonal steps. The blue segment yields `#78cdff` (4.67:1 against `#045091`); the Teams segment
yields `#c6b5ff`. The saturated alternative High fill remains at its original vivid anchor.
These colors follow the approved Button visual refinement in the Dark Showcase captures.
The Container/Card surface selection and the portable contrast threshold are independent.

## Descendant Surface Context derivation

**Kiskadee extension.** The Fluent Button derives descendant context in Light, Dark and Darker
for Microsoft and Teams. The `e1.boxColor` recipes supply both the Button fill and the build input
for classifying that surface. The definition below applies to every theme in the Button palette.

```ts
contentSurfaceContext: {
  derive: { element: 'e1', property: 'boxColor' }
}
```

Container marks `neutral.lowest` in Light and `neutral.low` in Dark and Darker as the `onSubtle`
backdrop. It marks `primary.highest` as the `onVivid` backdrop in each theme. Surface Builder
composites translucent Button fills over these colors. The contrast calculation compares the resulting
fill against absolute white in Light and absolute black in Dark and Darker, regardless of backdrop.
A ratio of at least 3:1 produces `onVivid`. A lower ratio produces `onSubtle`.

| Theme | `onSubtle` backdrop, both segments | `onVivid` backdrop, Microsoft | `onVivid` backdrop, Teams | Contrast reference |
| --- | --- | --- | --- | --- |
| Light | `#ffffff` | `#0059a1` | `#494ca1` | `#ffffff` |
| Dark | `#202020` | `#045091` | `#424590` | `#000000` |
| Darker | `#0e0e0e` | `#133d68` | `#34386f` | `#000000` |

For example, the white Primary High Rest fill on a vivid surface produces `onSubtle` in Light
and `onVivid` in Dark and Darker. A clear fill inherits the surrounding context. The ratio
classifies the Button surface for its descendants. Label and icon contrast against that surface
requires separate checks. In the Microsoft Dark simulation over the vivid backdrop, the new
context for a Neutral Medium Button in Pending changed the text contrast of a Novelty Low Badge
from 6.60:1 to 3.74:1. Custom backdrops can differ from the canonical backdrop used to classify
a translucent fill. The runtime Provider carries only the context label.

The initial Light pilot changed 33 of 192 state lookups in each segment relative to the manual map.
This includes 4 Rest, 4 Selected, 9 Pending and 16 Disabled lookups. For example, Microsoft
Primary High Pending on a subtle backdrop now produces `onSubtle` after composition over white.
The translucent Disabled fill for Primary High on a vivid backdrop now produces `onVivid`.

Surface Builder publishes the readable map in `surface-contexts.json` and Web Builder publishes
the compact selected palette for React. Inline Badge and Button.Progress read the produced
surface, while external Badge keeps the surrounding context. Stacked and Group members use the
resolved Button paint coordinate. Strong selection uses its High Rest coordinate, including the
active variant. See the [resource contract](../../../../../web-builder/docs/definitions/component-resources.md#palette-surface-configuration).

## Light onVivid Low surface alignment — 2026-11-07

Status: **Kiskadee extension**, user-approved visual refinement. On the Light theme's vivid
surface, Low Rest now uses the same `card.primary` exact L55 as the primary vivid Card:
Microsoft `b.blue.v1` resolves to `#0059a1`, and Teams `pb.indigo.v2` to `#494ca1`.
The white Standard overlays and the then-current intent-specific Alternative overlays were composed
over that new opaque base for Hover, Pressed and Selected; Disabled keeps the same overlay
policy. Selected Hover explicitly retains the Pressed fill. BrandPack projection uses the
same segment Card base. This is a fixed reference surface rather than sampling arbitrary hosts.
Dark/Darker, other emphases, text, borders and interaction semantics are unchanged.

## Neutral High alternative on vivid — 2026-11-07

Status: **Kiskadee extension**, user-approved visual trial. In both segments and all three
themes, Neutral High onVivid Alternative reuses the existing Light/onSubtle Neutral High body:
`#252525` Rest, `#353535` Hover and `#464646` Pressed/Selected. These are resolved by the
existing `button.neutral` family recipe, not new colors or an official Fluent appearance.
Selected Hover explicitly keeps the Selected body, preventing Hover from replacing it.
In Light, the December recipe above replaces the Pressed/Selected tone.

Label and icon use the existing `neutral.standard.light.onVivid.high` Foreground (white at
Rest), with its existing selected-state treatment. Pending and Disabled retain the corresponding
onVivid Standard body and content recipes; icon Pending remains omitted by the existing contract.
The [derivation policy](#descendant-surface-context-derivation) classifies the Rest and terminal
fills in each theme. Medium, Low and Lowest inherit Neutral Standard. Existing
indicator recipes remain unchanged. White content was measured above 4.5:1
on the dark body; distinction between that body and a blue host, and the existing indicator,
remain subject to visual review and further contrast calibration.

## Shared foreground calibration - 2026-11-07

Status: **Kiskadee extension**, user-approved visual calibration. This supersedes the white High
content experiment of 2026-11-05. Both Standard and Alternative onVivid text paints use shared
Foreground references, including parent-owned interaction/terminal states.
The December Light/onVivid decision above supersedes the Light recipes described here below High.

Alternative High label/icon content selects `neutral.standard.light.onSubtle.high` (currently
#252525), including the existing Pending coordinate. Alternative Lowest selects the corresponding
`blue|red|green.standard.<theme>.onVivid.alternative.high` recipe, currently the L18 complementary
anchor. Chromatic High's background remains the complementary Vivid fill. Neutral High has
the separate dark Alternative trial described above.

Alternative Low's bottom contour uses complementary Vivid at 70% opacity in Light and 90% in
Dark/Darker for Rest, Hover, Pressed and Selected. This softens the earlier opaque experiment
while staying stronger than the sides (30% in Light and 85% in Dark/Darker). Rest-equal active bottom-side rules intentionally override the active borderColor
shorthand, keeping the bottom line stronger than the other sides. Pending retains the 60% border
visibility rule and Disabled keeps its existing neutral contour. This contour uses the ordinary
palette resolver, not a Foreground reference in a border property. It shares High's background
anchor; its equality with Lowest text today follows the current Foreground calibration.

Lowest onVivid uses the family Standard High Foreground in Standard and the family
Alternative High in Alternative, in the active theme. Primary is Blue, Positive Green and
Destructive Red; Neutral keeps the inverse white foreground. Enabled interactions retain
that family instead of switching to white. Pending uses the shared 70% visibility coordinate;
Disabled preserves the neutral terminal recipe. Medium and Low reuse that same color for each
intent and variant in Rest, Hover and Focus. Medium Primary retains the neutral dark foreground
in Pressed and Selected, because those states have a light complementary fill; Alternative
inherits this override. Pending and Disabled retain the previous Low/Medium recipes. Button
surfaces, borders, geometry and High remain unchanged.

This is an experimental user-requested visual calibration. Complementary Low foregrounds can
fall below 4.5:1 against the canonical vivid surface (for example, Primary in Light at about
3.40:1 in Rest after the L55 alignment).
These shared typography colors do not guarantee contrast over every host.

This file records source evidence and color decisions for the Button currently authored in
`packages/presets/src/presets/fluent-2-microsoft/components/button.schema.ts`.

## Shared color variants - 2026-11-02

Status: **Kiskadee extension**. The user approved optional `standard` and `alternative`
Button paint through the shared `colorVariant` axis. It defaults to `standard`.
The complete existing standard recipe, including the Primary Medium complementary pilot
below, remains unchanged. This adds no official Fluent appearance, tonal asset, generator
change, semantic intent or Headless behavior. Rendered visual acceptance remains user-owned.
This section records the original introduction of the axis. The current Light/onVivid
paint below High follows the December decision above.

The [approved complementary promotion](../colors/fluent-tonal-scale-evidence.md#muted-darks-and-complementary-promotion)
is the color source. Its original Windows selected-tile reference establishes provenance;
it does not supply this complete Button treatment. Existing base-family and complementary
asset approvals are reused without regeneration.

| Button intent | Semantic variant / promoted family | Light Vivid / generated HEX | Dark Vivid / generated HEX |
| --- | --- | --- | --- |
| Primary, Default | `primary.v2` / `b.blue.v1.c` | L18 / `#40befe` | D80 / `#40befe` |
| Primary, Teams | `primary.v2` / `pb.indigo.v2.c` | L18 / `#b5a2f4` | D80 / `#b5a2f4` |
| Positive, both segments | `greenLike.v2` / `g.green.v1.c` | L18 / `#5ecd59` | D80 / `#5ecd59` |
| Destructive, both segments | `redLike.v2` / `r.red.v1.c` | L18 / `#fe8a80` | D80 / `#fe8a80` |
| Neutral, both segments | Existing `neutral.v1` / `n.black.v1` | Existing achromatic recipe | Existing achromatic recipe |

Alternative paint is authored only for `onVivid`, in all three themes and both segments.
All complementary component lookups deliberately use the physical Light track, including
Dark and Darker appearances. `C` below means the corresponding intent's complementary
family; every C lookup is a strict `reference` locator. `C vivid +1/+3` resolves to L20/L24,
`C subtle` to L4. These are explicit Kiskadee recipe decisions, not upstream state offsets.

| Emphasis | Rest and Hover | Pressed and Selected | Label and icon |
| --- | --- | --- | --- |
| High | Opaque `C vivid` / `C vivid +1` | Opaque `C vivid +3` | Neutral Standard Light onSubtle High |
| Medium | Inherited Standard | Inherited Standard | Inherited Standard |
| Low | Existing Rest base; C vivid overlays at Light 8%, Dark/Darker 10% for Hover | C vivid overlay at Light 12%, Dark/Darker 30% | Inherited Standard foreground |
| Lowest | Transparent Rest; the same C overlays as Low for Hover | The same C overlays as Low | Shared family Standard Alternative High throughout enabled interactions |

Low Light retains its existing opaque `exact(card.primary, L50, component.card)` base and
flattens C interaction paint over it during authorship. Dark/Darker Low and all Lowest
interaction paint remain translucent. Low's perimeter uses C at the existing 30/85/85%
theme alphas; the lower contour uses C at 70% in Light and 90% in Dark/Darker across enabled interaction states. Medium contours inherit Standard. Existing
terminal colors remain in their established neutral treatment. Pending keeps the existing
60% surface/contour and 70% label visibility factors; the icon omits the label's Pending
delta so spinner artwork keeps its normal strength.

Selected equals Pressed. Every alternative chromatic surface has an explicit Selected Hover
reset so the weaker base Hover cannot replace persistent selection. No Focus surface or
content delta is introduced. Lowest retains its shared family foreground across enabled states.
Published descendant context follows the [derivation policy](#descendant-surface-context-derivation).
The context contract has no transient Pressed branch. Directly owned Pressed content changes color
while descendants consume the context for the current mapped state.

The shared palette coordinate is
`palettes[segment][theme][surfaceContext][colorVariant]`. The existing `e1`, `e2` and `e3`
publish the chromatic alternatives directly in `onVivid.alternative`; their `standard`
recipes remain unchanged. Neutral High has the separately documented dark Alternative; its other
levels inherit Standard.
The divider `e6`, icon region `e4`, and disclosure `e5` need no alternative paint.
Geometry, effects, typography and icon sizes continue to come from their existing owners.

Descendant context uses the same `standard`/`alternative` axis in the published map
`contentSurfaceContext[segment][theme][surfaceContext][colorVariant]`. An omitted Alternative
paint leaf inherits the whole Standard state map. An authored leaf owns its states and uses its
own Rest for absent states. Surface Builder applies the [derivation policy](#descendant-surface-context-derivation)
to resolved recipes before publishing any theme's map.

The indicator retains only its original inside/outside recipes on `e11`/`e12`. Both always
consume Standard paint, independently of the Button color variant. No alternative indicator,
additional anatomy, indicator contrast recalibration or indicator-specific color option is
published. Portable BrandPacks retain their Standard recipes; no complementary BrandPack
family is synthesized.

Focused tests cover the complete onVivid body matrix, inherited Neutral, sparse descendant
contexts, retained active label/icon contrast and the absence of alternative indicator data.
Standard preservation was checked during migration against temporary pre-migration snapshots;
those audit snapshots are not repository fixtures or a persistent regression test.
These checks establish the authored candidate's technical bounds; they do not promise
contrast over every arbitrary surface merely labeled `onVivid`. Final visual acceptance
remains user-owned.

## Complementary Primary Medium on vivid — 2026-11-01

Status: **Kiskadee extension**, approved as a three-component preset pilot after visual
approval of the generated complementary candidates. The user-supplied
[Windows 11 quick-settings reference](../evidence/switch/windows-11-quick-settings-on-vivid.png)
informs the light active accent; it does not define a complete upstream Fluent Button matrix.
The December active-state recipe above supersedes this Button pilot in Light.

Only Primary Medium in `onVivid` adopts the complementary fill, in Microsoft and Teams and
all three published themes. The strict locator is `reference(button.primary.v2, vivid)` on
the physical Light track. Layer 2 resolves that variant to the generated Blue complementary
`b.blue.v1.c` (`L18 #40BEFE`) or Teams complementary `pb.indigo.v2.c` (`L18 #B5A2F4`).
These are approved Kiskadee derivations, not literal copies of a Microsoft token. The shared
base families use Muted Darks; the complementary assets retain their own Balanced profile.

Pressed and Selected use that same opaque anchor. Selected Hover explicitly retains the
complementary fill so the base Hover recipe cannot weaken persistent selection. Rest, Hover,
Pending and Disabled retain their existing recipes. The previously transparent Medium active
contour and its geometric border width remain unchanged. The shared portable-brand formula
is not changed, and no complement is invented for a BrandPack or a Neutral intent.

The directly owned label and icon use `neutral.standard.light.onSubtle.high.rest` through
parent-state foreground references during Pressed and Selected. Disclosure retains its existing
inheritance from the label recipe. This dark foreground remains legible over both complementary
fills. The inside selected indicator uses the same dark polarity for this surface; its external
recipe stays unchanged. High Rest remains white, and `selectionEmphasis="medium|high"` continues
to consume normal High paint according to the existing selection contract.

Primary Medium publishes `selected: onSubtle` to descendants. The existing surface-context
contract has no transient Pressed branch: an unselected Button's nested consumer retains the
Rest context during a pointer press, although the directly owned label/icon/Disclosure receive
the authored dark Pressed foreground. This pilot does not extend the Provider or runtime contract.
Focus, Activation Feedback, availability precedence and geometry keep their existing mechanisms.

This section supersedes the earlier Black10% Medium Pressed/Selected treatment only for this
Primary/onVivid scope. Other intents, emphases and `onSubtle` recipes retain their authored
formulas; the globally promoted tonal base update remains a separate color-source change.

## Canonical Light onVivid hierarchy — 2026-10-31

Status: **Kiskadee extension**, refined through user review of the Surface contexts comparison.
The system-intent scope is Light/onVivid and all four intents in both Microsoft and Teams.
Portable brands inherit the same Light formula within their existing Microsoft/default pack
coverage; its three default theme palettes remain the complete published pack set. No Teams
BrandPack palette is added or implied.

High, all onSubtle recipes, Dark/Darker, geometry, effects, focus, Select and TextField retain
their existing behavior.

The original surface-hierarchy decision used a real opaque Low surface. The December
decision above retains that recipe in Alternative at Rest. Low Rest resolved to the preset's
canonical Primary Light surface, the same existing role used by `Card primary/highest` in this
example: Microsoft Blue `#0064b4` or Teams Purple `#5053b2`. No new color or global surface role
is introduced. This deliberately matches the canonical Primary host; it does not promise equality
to every arbitrary ancestor marked onVivid.

Medium Pressed/Selected were initially tried with that same opaque canonical base. The user then
approved a Black10% overlay instead, to darken the actual supporting surface without forcing a
fixed Blue/Purple fill. This is an intentional component-local translucency exception permitted
by the advisory [surface and contour guidance](../../../definitions/surface-and-contour-composition.md),
not a new global requirement. Medium Rest remains White14% and Hover remains White10%.

A further user-approved Medium Light/onVivid refinement makes the Pressed/Selected contour
transparent while preserving the Black10% surface. Selected Hover explicitly retains the same
transparent contour instead of restoring the base Hover border. Rest/Hover retain the White10%
contour, Pending retains its 6% treatment and Disabled retains 7%. Only paint changes: border
width and its padding compensation remain, so the Button's dimensions do not change.

The connected Group now retains its shared Rest frame over ordinary Pressed and Selected
members, including those whose individual Medium contour clears.

The visual review also calibrates the state hierarchy and lower contour without changing layout:

| Light/onVivid emphasis | Rest | Hover | Pressed and Selected | Surface publication |
| --- | --- | --- | --- | --- |
| High | Existing recipe | Existing recipe | Existing recipe | Unchanged |
| Medium | White 14% overlay | White 10% overlay | Black 10% overlay | Pressed/Selected deliberately retain translucent paint |
| Low | Canonical Primary vivid | White 8% composed over the canonical base | White 12% composed over the canonical base | All three fills are opaque |
| Lowest | Transparent | White 8% overlay | White 12% overlay | Retains translucent interaction paint and no contour |

Low's interaction composites are resolved by preset authorship/build, not by measuring or reading
browser backgrounds. The dedicated `lightBaseSurface` input uses strict `exact card.primary L50`
with `component.card` evidence; white overlay inputs use the existing physical light cap. The
separate existing `canonicalSurface` input for Dark/Darker Medium calibration is unchanged.
Medium's Pressed/Selected publication uses strict `cap primitive.black.v1 dark 10%`; Selected
Hover retains the same overlay instead of reverting to White10% Hover. It does not use the
canonical-base input or a zero-alpha reset. Lowest uses the existing Neutral inverse foreground
for contrast, and the inherited Lowest geometry remains unchanged. Low Disabled also publishes an
opaque composite of its existing White4% treatment over that same canonical base, preserving
its appearance on the reference Card. Pending retains its existing visibility rules.

Low keeps its 30% White perimeter. Its Rest lower contour rises from 38% to 45% White, while
Neutral Low's Hover lower contour changes from 100% to 50% White. All Light Low intents use
that same 50% Hover lower contour. This is a Button-local
override: the shared helper and TextField calibration are not changed. These percentages are
user-approved Kiskadee visual calibration, not official Fluent token values.

Selected remains equal to Pressed. Medium, Low and Lowest author an explicit Light/onVivid
Selected Hover reset so base Hover cannot weaken or replace the selected surface. These sparse
Rest-equal compound overrides preserve persistent selection; no general Focus surface delta is
added. The earlier transparent Low approach and subsequent 3%-to-12% calibration are retained
below as historical steps, superseded only in the Light scope described here.

## Context-relative Low on vivid surfaces — 2026-10-31

Status: **Kiskadee extension**, an earlier user-reviewed step. The subsequent
[canonical Light hierarchy](#canonical-light-onvivid-hierarchy--2026-10-31) supersedes its
Light surface and contour decisions. The Dark/Darker restoration remains active.
The user compared the Button emphasis scale in the Showcase Surface contexts example. Low must remain close to its surrounding surface;
applying the onSubtle near-white fill to onVivid made it visually stronger than intended.

The correction is limited to Button Low in `onVivid`, across both segments, all three themes,
all intents, horizontal/Stacked layouts and portable brand projections. Low `onSubtle` retains
the approved solid Card Neutral Low fill L1/D6/D2 and its existing content/interaction recipes.
Select Outline remains solid in both contexts; its emphasis review is separate.

| Consumed context | Low Rest surface | Descendant context | Content and indicator reference |
| --- | --- | --- | --- |
| `onSubtle` | Solid Card Neutral Low, unchanged | `onSubtle` for system intents | Existing own-surface foregrounds and inside-indicator recipe |
| `onVivid` | Existing physical light cap at zero alpha | `inherit` | Existing Neutral inverse foreground, onVivid contour and inside-indicator recipe |

The reference example in `packages/showcase/app/button/Button.tsx` uses a `Card` with
`intent="primary"` and `emphasis="highest"` for its vivid host. That Card resolves
`exact card.primary L50/D35/D18` (`component.card`) in Light/Dark/Darker, respectively.
Button Low does not copy those colors: its transparent Rest lets the actual host remain visible,
so it also matches other vivid host colors. `onVivid` communicates a contrast context, not the
ancestor's exact color. No CSS color inspection, hardcoded Primary surface or new API is needed.

Low onVivid restores its previous context-specific Hover/Pressed overlays, Selected-equals-Pressed
surface and contour. Its label and icon instead use the existing
`neutral.standard.light.onVivid.high.rest` inverse foreground for every intent. The prior
chromatic Deep foreground reached only approximately 4.0–4.4:1 over the Light Hover/Pressed
overlays; the shared neutral inverse keeps content legible without introducing a new color.
Portable brands resolve the same existing physical light cap. Pending retains 70% content
visibility and Disabled retains the original 40% inverse foreground treatment.

A further user-approved visual calibration on 2026-10-31 changes only Light/onVivid Low's
Pressed fill from 3% to 12% White; Selected uses the same 12% fill because it reuses Pressed.
Hover remains 8% White for an unselected Button. Selected Hover explicitly retains the 12%
Selected fill, resetting the weaker base Hover during that compound state. This is a **Kiskadee extension**, not an official Fluent token value;
Rest, borders, content, Pending/Disabled, Dark/Darker and the rest of the recipe are unchanged.

The inside indicator again contrasts with that vivid surface; the outside indicator is unchanged.
No Rest-equal surface rule is added merely to complete the state matrix, and focus remains
independently indicated. The FRF input for transparent Rest is the existing
`cap primitive.black.v1 light 0%`; the inverse foreground resolves the existing light cap at
full opacity. Existing cap/reference locators supply the other onVivid paints. No tonal asset,
global profile, Card recipe, geometry or other Button emphasis changes.

This supersedes only the onVivid portion of the [2026-10-30 decision](#solid-low-control-surface--2026-10-30).
The earlier onSubtle approval remains active. The source appearances and their official/adapted
classification below remain evidence; this context-relative correction is a Kiskadee decision.

## Solid Low control surface — 2026-10-30

Status: **Kiskadee extension**, explicitly approved by the user on 2026-10-30. At that stage,
Button Low received its own solid neutral surface, matching Card Neutral Low rather than
exposing its parent's fill, in both contexts. This decision remains active for `onSubtle`;
its onVivid portion is superseded by the [2026-10-31 correction](#context-relative-low-on-vivid-surfaces--2026-10-31).
The original scope covered all four intents, both segments, horizontal/Stacked layouts and
portable BrandPack projections. The border remained part of Low; other emphases and Button
geometry were unchanged.

The inspected upstream appearances remain distinct:

| Source | Inspected paint | Status |
| --- | --- | --- |
| Figma Secondary Light `11045:3981` | Opaque `Neutral/Background/1/Rest` | Official exact source evidence |
| Figma Outline Light `11045:4016` | `Neutral/Background/Transparent/Rest`, zero opacity | Official exact source evidence |
| Fluent React default/Secondary | Solid `colorNeutralBackground1`, Light `#ffffff`, Dark `#292929` | Official exact source evidence |
| Fluent React Outline | `colorTransparentBackground` | Official exact source evidence |

The Figma instances belong to file `qdtPPQysSX0kHGGcDpEXzw` linked below. The
[official Button styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/library/src/components/Button/useButtonStyles.styles.ts)
confirm that Secondary and Outline do not share the same Rest surface. Kiskadee Low intentionally
combines a solid calibrated neutral fill with its existing contour; it is not a literal mapping of
the upstream Outline appearance.

| Theme | Strict locator | Approved primitive | Published Rest fill |
| --- | --- | --- | --- |
| Light | `exact card.neutral L1`, evidence `component.card` | `primitive.black.v1` | `#fbfbfb` |
| Dark | `exact card.neutral D6`, evidence `component.card` | `primitive.black.v1` | `#202020` |
| Darker | `exact card.neutral D2`, evidence `component.card` | `primitive.black.v1` | `#0e0e0e` |

The source chain is the approved [achromatic Card calibration](neutral-surface-calibration.md#solid-outlined-controls--2026-10-30)
and the unchanged `colors/n.black.v1.ts` asset. No new primitive, tonal sample or literal schema
color is introduced. These are the existing Card Low positions, not an exact reproduction of
`colorNeutralBackground1`.

The 2026-10-30 implementation used the onSubtle interaction, contour and foreground recipe in
both ambient contexts. These details now apply only to Low `onSubtle`, following the correction above.
Hover/Pressed remain opaque, and Selected continues to use Pressed. Disabled explicitly restores
the solid Rest fill, suppressing any active Hover/Pressed while its foreground and contour retain
their Disabled treatment. Internal foregrounds use Neutral Standard or the intent's Deep profile
on their own surface. System-intent Low publishes `onSubtle` for descendants; the inside indicator
follows this solid surface, while the outside indicator continues to contrast with the ambient
context. Portable BrandPack paint does not yet carry this descendant-context handoff; see Open Gaps.
For chromatic Low in Dark/Darker, Pressed and Selected switch the label/icon foreground from
Deep to the existing `<family>.standard.<theme>.onSubtle.high.rest` coordinate. These are explicit
parent-state deltas: the brighter standard foreground maintains contrast over Low's opaque
Pressed/Selected fill, where the previous Deep color measured approximately 3.8–4.1:1. Rest,
Hover and Pending keep Deep; Neutral is unchanged. This is a local Button Low contrast adaptation,
not a change to the shared foreground profiles or the selected-surface rule. Portable brands use
their existing dark-track `vivid + 8` family reference for the corresponding Low Pressed/Selected
foreground contrast adaptation; no additional brand palette or runtime color calculation is added.

If the portable Brand foreground offset leaves the public tonal grid, capped brands use the
existing physical light cap instead; no silent tonal clamping is performed.

Other emphases retain their current context and state recipes. TextField, Select Underline and
Select Borderless are outside this change.

This decision originally superseded the transparent Low Rest and ambient onVivid Low recipes
below. The onVivid recipe was restored on 2026-10-31; only the onSubtle solid surface remains.
The Select counterpart is documented in [select.md](select.md#solid-outline-surface--2026-10-30).

## Historical Low contour adaptation — 2026-09-19

Status: Kiskadee extension approved by the user, based on the Windows 11 Settings
[Set up button screenshot](../evidence/button/windows-11-settings-2026-09-19.png).
The light perimeter and slightly stronger lower edge replace the uniform Low contour.
The new Figma copy `EGN3fcri4MMrR4aTeHQOfF` is read-only reference and was not edited
or used to calibrate the lower edge.

All four intents and portable brand projections use the same formula. On Light/onSubtle,
the existing Vivid family reference is composited using perceptual targets 0.06 for the
perimeter and 0.13 for the bottom (previous uniform target: 0.30). These are authored
calibration targets, not extracted Windows token values. No tonal assets change.
Dark/Darker onSubtle retain the 0.18 perimeter target and use 0.22 for the bottom.
OnVivid uses physical white: Light 30%/38%, Dark/Darker 85%/100% for perimeter/bottom.
Dark and onVivid treatments are adaptations, not evidence from the Light screenshot.

Only Low receives `borderBottomColor`. Hover/focus inherit Rest; existing pressed/selected
onVivid Light deltas remain, including the reset of the bottom accent. Pending keeps the
existing 60% contour visibility factor. Disabled matches the perimeter, removing the accent.
Other emphases, geometry, focus rings and border widths remain unchanged.

## Sources

- Figma Light reference:
  [Fluent 2 Button Light](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=11045-3896&t=VKTTOhGXjS8MYP2E-11)
  - file key: `qdtPPQysSX0kHGGcDpEXzw`
  - page node: `11045:3896`
  - inspected Primary state group: `11045:3945`
  - inspected Secondary state group: `11045:3976`
  - inspected Outline state group: `11045:4011`
  - inspected Subtle state group: `11045:4046`
  - inspected Transparent state group: `11045:4081`
- Figma Dark reference:
  [Fluent 2 Button Dark](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9026-2684&t=VKTTOhGXjS8MYP2E-11)
  - file key: `qdtPPQysSX0kHGGcDpEXzw`
  - page node: `9026:2684`
  - inspected Primary state group: `9026:2787`
  - inspected Secondary state group: `9026:2818`
  - inspected Outline state group: `9026:2853`
  - inspected Subtle state group: `9026:2888`
  - inspected Transparent state group: `9026:2923`
- Figma size reference:
  [Fluent 2 Button Small, Medium, and Large](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=11045-3920&t=fXuzziRQhFGGOlep-11)
  - file key: `qdtPPQysSX0kHGGcDpEXzw`
  - size comparison node: `11045:3920`
  - Small instance: `11045:3921`
  - Medium instance: `11045:3922`
  - Large instance: `11045:3923`
- Official Fluent documentation:
  - [Button usage](https://fluent2.microsoft.design/components/web/react/core/button/usage)
  - [Color tokens](https://fluent2.microsoft.design/color-tokens/)
  - [Fluent React Button styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/library/src/components/Button/useButtonStyles.styles.ts)
  - [Fluent React SplitButton styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/library/src/components/SplitButton/useSplitButtonStyles.styles.ts)
  - [Fluent React Tab indicator styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-tabs/library/src/components/Tab/useTabStyles.styles.ts)
  - [Fluent React ToggleButton styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/library/src/components/ToggleButton/useToggleButtonStyles.styles.ts)
  - [Fluent stroke widths](https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/strokeWidths.ts),
    [spacing](https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/spacings.ts), and
    [radii](https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/borderRadius.ts)
  - [WinUI Button theme resources](https://github.com/microsoft/microsoft-ui-xaml/blob/main/controls/dev/CommonStyles/Button_themeresources.xaml)
  - [WinUI common theme resources](https://github.com/microsoft/microsoft-ui-xaml/blob/main/controls/dev/CommonStyles/Common_themeresources_any.xaml)
- Product observation:
  - Microsoft Teams meeting actions observed on 2026-10-23 place visible labels below their
    icons. The user-provided screenshot motivates the stacked composition; its pixel measurements,
    exact emphasis, and icon sizes were not used as official Fluent recipe evidence.
  - Microsoft Teams observed on 2026-10-24 uses a short external line below the active More
    action. This motivates the optional Button state indicator, without defining its exact
    dimensions, interaction-state semantics, or an official Fluent Button appearance.
  - a Microsoft sign-in flow observed on 2026-07-31 kept its Primary Button recognizable while
    making the accepted action translucent during asynchronous processing;
  - this observation motivates Kiskadee's pending representation, but is not treated as evidence
    that Fluent publishes a documented `pending` Button API or token.
  - Windows 11 Quick Settings observed on 2026-08-29 uses a translucent light control fill plus a
    lighter perimeter over a vivid blue surface. This calibrates a candidate physical Light
    `onVivid` control treatment; it does not identify a Kiskadee emphasis or intent, nor establish
    a Fluent Web Button variant.
- Preset-wide tonal evidence:
  [`../colors/fluent-tonal-scale-evidence.md`](../colors/fluent-tonal-scale-evidence.md)
- Exact primitive de-para:
  [`../colors/figma-to-kiskadee.json`](../colors/figma-to-kiskadee.json)

## Source Coverage

| Source area | Node or reference | Inspected | Status |
| --- | --- | --- | --- |
| Light Button component set | `11045:3896` | Primary, Secondary, Outline, Subtle, Transparent | Official adapted |
| Dark Button component set | `9026:2684` | Primary, Secondary, Outline, Subtle, Transparent | Official adapted |
| Button sizes | `11045:3920` | Small, Medium, Large | Official adapted |
| Split Button structure | Official Button usage and React source | Adjacent actions, connected corners, and internal stroke | Official adapted |
| Microsoft sign-in pending treatment | Product observation, 2026-07-31 | Translucent Primary action while processing | Kiskadee extension; motivational evidence only |
| Windows 11 Quick Settings control tiles | Product observation plus WinUI theme resources, 2026-08-29 | Light translucent fill and elevation-style stroke over vivid blue | Kiskadee extension calibrated from Microsoft product and WinUI token grammar |
| Surfaced icon region | No equivalent Fluent Button API was found | Light icon canvas inside a vivid Button | Kiskadee extension |
| On-vivid Button appearance | Figma component set and official Button usage | No inverted/on-brand appearance exists | Kiskadee extension |
| Fluent inverted color aliases | Official color-token table | Background, foreground, stroke, subtle-state, and disabled aliases | Official adapted as source material |
| Third-party brand Buttons | Brand-owner evidence and standalone Kiskadee tonal assets | Apple, Google, Microsoft, Facebook, Instagram, TikTok | Kiskadee extension |
| Passive Badge relation | No equivalent Fluent Button slot was used as source evidence | Inline label relation and external logical-corner overlays | Kiskadee extension |
| Stacked icon and label | Microsoft Teams meeting toolbar screenshot, 2026-10-23 | Icon-above-label product presentation; no numeric recipe extracted | Kiskadee extension; motivational evidence only |
| Optional Button state indicator | Microsoft Teams screenshot, 2026-10-24; official Tab and ToggleButton implementation | External active-action line and related Fluent token grammar; no equivalent Button recipe | Kiskadee extension; motivational evidence only |
| Independent selection intent | Approved Kiskadee Button composition contract | Selected paint may consume another existing Button intent; no new upstream recipe or color extraction | Kiskadee extension |

## Local Evidence

- [`windows-11-quick-settings-on-vivid-2026-08-29.png`](../evidence/button/windows-11-quick-settings-on-vivid-2026-08-29.png)
- [`teams-stacked-actions-2026-10-23.png`](../evidence/button/teams-stacked-actions-2026-10-23.png)
- [`teams-button-indicator-2026-10-24.png`](../evidence/button/teams-button-indicator-2026-10-24.png)

![Windows 11 Quick Settings controls over a vivid blue surface](../evidence/button/windows-11-quick-settings-on-vivid-2026-08-29.png)

## Official Size Contract

| Fluent size | Figma node | Height | Text | Line height | Weight | Horizontal inset |
| --- | --- | --- | --- | --- | --- | --- |
| Small | `11045:3921` | 24 px | 12 px | 16 px | Regular | 8 px |
| Medium (default) | `11045:3922` | 32 px | 14 px | 20 px | Semibold | 12 px |
| Large | `11045:3923` | 40 px | 16 px | 22 px | Semibold | 16 px |

The Figma Small and Large instances include internal content wrappers that are taller than their
text line boxes: 20 px around a 16 px Small label and 24 px around a 22 px Large label. Kiskadee's
Button contract has a container and a label but no separate content-wrapper element, so those
internal offsets are flattened into the container padding. This preserves the official text metrics
and final heights without adding a Fluent-specific runtime wrapper.

The Web Builder then applies its standard one-pixel border compensation. The emitted results are
24 px for `s:sm:1`, 32 px for the fixed `s:md:1`, and 40 px for `s:lg:1`.

The label selects preset-wide typography profiles instead of declaring text primitives inline:

| Kiskadee selection | Normalized profile | Weight | Status |
| --- | --- | --- | --- |
| `s:sm:1` | `caption-medium` | body Regular | Official adapted |
| `s:md:1` | `body-medium-strong` | body Semibold | Official adapted |
| `s:lg:1` | `label-large` | body Semibold | Kiskadee extension preserving control-label font ownership |

This closes the former shared-weight gap: Small no longer inherits the old element-wide Medium
weight, while Medium and Large now use the official Semibold recipes.

### Height reference metadata (2026-10-22)

`e1.scales._boxHeight` records the nominal 24/32/40 px Small/Medium/Large heights from the size
reference above and the 48 px Large 2 height authored by Kiskadee. The Large 2 reference follows
its existing text recipe: 22 px line height plus 13 px top and bottom authored insets, with the
Builder's border compensation preserving the 48 px outer box. These values are inspection metadata
under the
[Core height reference contract](../../../../../core/docs/definitions/element-height-reference.md),
not emitted visual scales. They do not change Button padding, typography, icon viewports, borders
or rendered height. Every supported Button size in this preset has a declared reference regardless
of whether it comes from upstream evidence or a Kiskadee extension; that distinction belongs here
in the evidence documentation.

The metadata, the Showcase ruler and the Large 2 reference are a **Kiskadee extension**; the three
upstream reference values retain their existing source provenance. The same reference is shown
beside text-only, text-with-icon and icon-only compositions. Differences caused by the current
intrinsic content geometry remain visible for inspection rather than being corrected or promoted
to a new expected value.

## Icon Slot

The official Fluent React Button implementation provides a dedicated icon slot. Its published
styles use a 20 px icon for Small and Medium Buttons, a 24 px icon for Large Buttons, a 4 px
icon-to-label gap in Small, and a 6 px gap in Medium and Large. Kiskadee authors those metrics on
Button `e3` instead of styling SVG children directly:

| Kiskadee scale | Icon box | Gap before label | Status |
| --- | --- | --- | --- |
| `s:sm:1` | 16 px | 4 px | Kiskadee adaptation |
| `s:md:1` | 20 px | 6 px | Official adapted |
| `s:lg:1` | 24 px | 6 px | Official adapted |

The numeric viewports live once in `global.iconSizes`. Button `e3.iconSize` maps each Button scale
to that catalog: Small selects icon Small, Medium selects icon Medium, and Large selects icon Large. The density
mapping selects the entire Medium or Large recipe, including its icon. Icon color
reuses the complete label palette for the active theme, surface context, intent, emphasis, and
state. This makes an icon and its adjacent label one content relationship while keeping the SVG
asset itself free of preset colors and dimensions.

On 2026-10-22, Small was intentionally changed from the upstream 20 px icon to the existing
16 px catalog level. With the current 16 px text line and unchanged vertical insets, ordinary
Small Buttons now retain their 24 px nominal height with or without an icon. This is a Kiskadee
adaptation, not a correction to the upstream evidence. Medium, Large and Large 2 mappings remain
unchanged. Plain-icon fitting now compares their 24 px icon viewport with the authored 22 px
label line through SEP/SUP and Structural CSS. The resulting -1 px block margins preserve the
artwork while restoring the 40 px Large and 48 px Large 2 heights. Small and Medium require no
compensation. This Kiskadee composition adaptation leaves root padding and borders unchanged and
does not use `_boxHeight` or measured deltas. Surfaced icon panels retain their separate geometry.

Fluent publishes icon-leading Button examples, so this preset declares `iconLayout: inline` and
`iconPlacement: leading` as its defaults. Kiskadee additionally exposes `edge` composition and
logical trailing placement as framework extensions for layouts such as full-width social actions.
The 4/6 px source-derived gap is still owned by `e3`; the Web Builder exposes it as a structural
token so `leading` and `trailing` can use the same schema value without hardcoding direction in
React or Sass.

## Kiskadee Extension: Stacked Icon And Label

Status: **Kiskadee extension**, approved on 2026-10-23. The Microsoft Teams meeting toolbar
[screenshot](../evidence/button/teams-stacked-actions-2026-10-23.png) demonstrates the use of an icon
above a visible label. It is motivational product evidence, not a source of exact Fluent Web
Button metrics, a new official variant, or an inferred state/emphasis mapping. No Figma node or
additional official numeric source was used for this recipe.

`iconLayout="stacked"` reuses the existing Button interaction, foregrounds, surfaces, effects, and
semantic surface output. Both icon and label are required. The optional `e8`, `e9`, and `e10`
recipes replace horizontal geometry on the existing root, label, and icon nodes; they do not add
another button or create a separate navigation component. The preset default remains `inline`.

| Button size | Icon catalog reference | Icon viewport | Label profile | Block inset per side | Inline inset per side | Icon-label gap | Nominal height |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Small | `s:md:1` | 20 px | `caption-small` (10/14 px) | 4 px | 8 px | 4 px | 46 px |
| Medium | `s:lg:1` | 24 px | `caption-small` (10/14 px) | 6 px | 12 px | 4 px | 54 px |
| Large | `s:lg:2` | 28 px | `body-medium` (14/20 px) | 8 px | 16 px | 4 px | 68 px |
| Large 2 | `s:lg:3` | 32 px | `body-medium` (14/20 px) | 12 px | 20 px | 4 px | 80 px |

These values are authored Kiskadee choices using the existing global icon-size catalog and
typography profiles. The block and inline insets are authored before the established one-pixel
border compensation. The natural border-box height is the icon viewport plus the label line,
the gap, and both authored block insets. The inline icon fitting compensation and `e3` horizontal
gap do not participate in this composition.

Schema mapping:

- `e8` owns the complete stacked root geometry: padding, the locally shared one-pixel border map,
  and corner recipes. Rounded (4 px) and Square (0 px) share their local authoring with `e1`.
  Stacked does not publish a Pill recipe.
- `e9` owns the stacked typography and its 4 px `marginTop` relation to the icon. Label palettes
  and effects still come from `e2`.
- `e10` selects the icon-size catalog entries above. Icon palettes and effects still come from
  `e3`.

`e8.scales._boxHeight` publishes the four nominal heights for inspection only. It does not emit
CSS, constrain the Button, or derive the actual dimensions. It is attached to `e8` because this
element already owns real stacked root geometry; no element exists solely to store a reference.
The ordinary `e1` height references and horizontal recipes remain unchanged.

The earlier approved Medium refinement reduces its stacked label by one existing typography step,
from `caption-medium` (12/16 px) to `caption-small` (10/14 px). Its 24 px icon, 6 px block insets,
12 px inline insets, and 4 px gap remain unchanged. The natural border-box height consequently
changes from 56 px to 54 px; the inspection reference follows that resulting geometry rather
than constraining it.

On 2026-10-25, the user approved matching the Small stacked label to Medium's `caption-small`
(10/14 px). Its 20 px icon, 4 px block insets, 8 px inline insets, and 4 px gap remain unchanged.
The resulting natural height changes from 48 px to 46 px, and its inspection reference follows
that result. No fixed height is emitted. Medium, Large, Large 2,
and all horizontal recipes retain their existing typography and geometry.

On 2026-10-26, the user approved restricting Stacked to Rounded and Square as a Kiskadee
composition rule. The framework resolves a global Pill default to the authored Rounded recipe;
an explicit Pill request receives the same normalization. Rounded and Square retain their
existing values. This replaces the earlier Stacked Pill recipe without adding a preset option,
changing horizontal Button corners, or deriving a radius from `_boxHeight`.

The label remains a single line without automatic truncation, and the Button width follows the
content. A square shape is not guaranteed. The recipe is shared across both segments, all three
themes, both surface contexts, and existing intents/emphases without additional palettes.
Surfaced icons, Disclosure, and inline Badge compositions retain their horizontal contracts in
this delivery; overlay Badges and Progress retain their existing behavior.

Preset regression checks cover the catalog/profile/inset height formula, shared border and fixed
corner recipes, absence of Stacked Pill, absence of duplicate palettes, and unchanged horizontal nominal
heights. Generated-artifact and rendered behavior checks belong to the consuming pipeline and
Showcase validation.

## Kiskadee Extension: Optional State Indicator

Status: **Kiskadee extension**, approved on 2026-10-24. The Teams
[active More action](../evidence/button/teams-button-indicator-2026-10-24.png) motivates a short
horizontal line. The official Fluent Tab implementation has a separate active indicator, while
ToggleButton communicates its checked state through its fill, border, and foreground. Neither
source defines this Button recipe. The screenshot is preserved without extracting numeric values
or treating an expanded menu as proof of a particular Kiskadee control state.

`e11 (button-indicator)` is the complete inside recipe; `e12 (button-indicator-outside)` is the
complete outside recipe. These optional Schema elements supply alternative recipes for one
decorative runtime span, not two rendered indicators. Its painted line occupies the bottom
inside or outside the Button, centered on the inline axis, in both horizontal and stacked layouts.
`options.indicatorPlacement: inside` and `options.selectionEmphasis: lowest` are this preset's
defaults for every layout. Selection emphasis `low` and `high` request the indicator; `lowest`
and `medium` omit it. The former independent `indicator` prop and `indicatorScope` policy are
removed. A request still requires authored anatomy and a selected, available control.
Positioning is an overlay: the
line does not participate in content layout, reference height, or border compensation. It also
does not alter the independent focus ring. The outside placement requires consumer-owned space
where an ancestor would otherwise clip the projected line.

| Scale or property | Small | Medium | Large | Large 2 | Existing Fluent token grammar |
| --- | --- | --- | --- | --- | --- |
| `boxWidth` | 24 px | 30 px | 36 px | 36 px | Fixed Kiskadee values, manually selected as 1.5 times the ordinary icon viewport |
| `boxHeight` | 2 px | 2 px | 2 px | 2 px | `strokeWidthThick` |
| `marginBottom`, inside gap | 2 px | 2 px | 2 px | 2 px | `spacingVerticalXXS` |
| `marginTop`, outside gap | 2 px | 2 px | 2 px | 2 px | `spacingVerticalXXS` |
| `marginLeft` / `marginRight`, each | 2 px | 2 px | 2 px | 2 px | `spacingHorizontalXXS` |
| Rounded/Pill radius | 2 px | 2 px | 2 px | 2 px | `borderRadiusSmall` |
| Square radius | 0 px | 0 px | 0 px | 0 px | `borderRadiusNone` |

These are approved Kiskadee choices from the existing Fluent dimension vocabulary, not an
official Button size table. The same geometry applies across both segments, all themes,
contexts, intentions, emphases, and icon layouts. There is no new `_boxHeight` reference.

On 2026-10-25 the first manual width-calibration experiment used the ordinary plain icon-only
Buttons measured 32, 44, 56 and 64 CSS px at Small, Medium, Large and Large 2 respectively,
including their compensated padding and borders. Its 28, 40, 52 and 60 px lines left two pixels
at each side of those boxes, but the user found them too long. The next experiment manually
selects the fixed widths above as 1.5 times the ordinary `e3` icon viewports: 16, 20, 24 and
24 px. Large and Large 2 share a 36 px line because they use the same ordinary artwork size.
The reference remains the ordinary Button, including when the indicator is used on Stacked;
it does not use the larger `e10` viewport or introduce a separate width axis by layout.
These are literal values in the schema, with no derivation helper, build calculation, DOM probe
or runtime measurement. A wider text Button keeps the same nominal line; a narrow label such as
I lets CSS limit the line to the actual available box with the authored safety insets. Horizontal
margins and the two vertical gaps remain independent attributes even though all currently use
two pixels. The multiplier is authoring rationale only; no multiplication is performed by the
schema factory, Builder or runtime, and no alternate width mode is introduced.

### Signal And Surface Provenance

The signal follows semantic Primary in both default and Teams. It never changes to red or green
because of Button intent. An opaque inverse foreground replaces the brand signal where the
Button or ambient surface requires it. Neutral High in Dark/Darker is the only intent-specific
branch. Its Dark Standard and Alternative surfaces require a shared contrasting signal.

One authoring helper creates the ordinary `e11.palettes` and `e12.palettes` matrices, and one shared
local scale object supplies both complete geometries. Each palette uses the existing
segment/theme/consumed-context/intent/emphasis hierarchy. Both recipes consume the Button's
ambient context: the inside recipe additionally accounts for its actual host polarity, while
the outside recipe accounts for the surrounding surface. No `placements` branch, extra palette
axis, Provider change, or modification to the Button's descendant `contentSurfaceContext` remains.

The two ordinary recipes share one rendered indicator. A single palette using produced context
inside and ambient context outside cannot preserve contrast in the current surface matrix. For example,
Neutral High in Darker would select the same `onVivid` cell over the inside selected surface
`#a3a3a3` (relative luminance 0.366253) and outside ambient `#133d68` (0.044754). A 3:1 line requires
luminance at most 0.088751 inside but at least 0.234262 outside; those ranges do not intersect.
Changing that output to `onSubtle` also collides with the dark neutral ambient surface. The two
standard recipes express these distinct paint targets without altering any descendant context.

| Position and consumed context | Button emphasis or condition | Atomic coordinate | Existing locator provenance |
| --- | --- | --- | --- |
| Outside, `onSubtle` | All | `blue.standard.<theme>.onSubtle.high.rest` | Semantic Primary `reference(vivid)` in Light; `reference(vivid +8)` in Dark/Darker |
| Outside, `onVivid` | All | `neutral.standard.<theme>.onVivid.high.rest` | Physical `primitive.black.v1` light cap, opaque |
| Inside, `onSubtle` | High, except Neutral Dark/Darker | `neutral.standard.light.onVivid.high.rest` | Physical light cap, opaque |
| Inside, `onSubtle` | Neutral High in Dark | Physical black D0 | Absolute cap of `primitive.black.v1`, at least 3.04:1 on Standard and 10.12:1 on Alternative |
| Inside, `onSubtle` | Neutral High in Darker | `blue.deep.light.onSubtle.high.rest` | Existing semantic Primary exact L65, `global.foreground.deep` |
| Inside, `onSubtle` | Medium, Low, Lowest | `blue.standard.<theme>.onSubtle.high.rest` | Semantic Primary `reference(vivid)` in Light; `reference(vivid +8)` in Dark/Darker |
| Inside, `onVivid` | High | `blue.standard.light.onSubtle.high.rest` | Semantic Primary `reference(vivid)` on the physical Light track |
| Inside, `onVivid` | Medium, Low, Lowest | `blue.deep.light.onVivid.high.rest` | Semantic Primary `reference(subtle +2)` on the physical Light track |

The `blue` profile already follows the segment's semantic Primary: the default Blue asset or
the Teams Purple asset. All neutral inverse coordinates use the current shared achromatic asset.
The approved foreground [source chain](text.md) and preset-wide
[tonal evidence](../colors/fluent-tonal-scale-evidence.md) remain authoritative. No primitive
asset, functional reference, exact decision, or runtime color calculation is introduced here.

The initial Standard Light Primary proposal for inside Neutral High Dark/Darker gave only
2.91/2.39 contrast in default and 2.59/2.13 in Teams against their selected surfaces. The existing
Deep Light coordinate remains in Darker. Against the revised Dark Standard Selected
gray it reached only 1.37:1. The black cap covers both variants and High projection.

### State And Validation Boundary

Each palette entry authors only `selected.rest`, using `fg.parentState()` with the listed Rest
coordinate or a direct `ref` for the Dark black cap. Selected belongs to the Button ancestor, not to the passive indicator. Missing
Hover, Focus, or Pressed deltas preserve the selected paint. Disabled and Pending suppress the
indicator structurally without removing the Button's selected control state; no terminal-state
color or independent indicator behavior is authored.

Preset regression checks cover the complete matrix for both placements, both segments, three
themes, two contexts, four intents, and four emphases; sparse ancestor-state references; the
single brand signal and unchanged horizontal height references. For contrast audits,
use the selected Button surface inside and the ambient surface outside. Browser checks
remain responsible for overlay positioning, clipping, focus coexistence, and rendered geometry.

### Selection Emphasis Scale

Status: **Kiskadee extension**. The Button publishes the common `lowest | low | medium | high`
selection-emphasis contract, with `lowest` as the default for horizontal and Stacked layouts.
`lowest` reuses the existing per-emphasis Selected recipe; `low` adds the authored indicator.
`medium` uses ordinary High Rest/Hover/Focus/Pressed paint; `high` adds the same High-coordinate
indicator. The semantic selection remains active in all four cases. High is used literally even
when the base emphasis is Highest. The base intent remains the default unless `selectionIntent`
explicitly chooses another published Button intent.

The scale reuses the existing Foreground Reference locators and Button palettes; it introduces no
new primitive, tonal position or palette axis. High ordinary-state indicator contrast was measured
in 384 inside/outside coordinates across both segments, all three themes, both contexts, all four
intents and Rest/Hover/Focus/Pressed. Each meets 3:1 over the effective High surface inside or
the canonical ambient surface outside. This extends the existing Selected-surface audit without
changing either indicator's color recipe or adding indicator Rest paint.

### Independent Selection Intent

Status: **Kiskadee extension**. `selectionIntent` chooses the color family used by those same four
selection presentations. The platform prop takes precedence over `options.selectionIntent`, then
the base intent. This preset leaves the option omitted; its existing default appearance is
unchanged. Neutral-to-Primary, Primary-to-Neutral and other published intent combinations are
consumer choices, not an official Fluent Button variant or a new preset palette matrix.

The selected surface, content, produced Surface Context, effects and indicator consume the existing
recipe for the effective paint intent and emphasis. The Group keeps its base Rest-frame contract,
and all dividers adjoining selected members stay hidden. No color, seed, foreground locator,
geometry or typography recipe is added by this capability. Brand selections retain the existing
BrandPack requirements. System-intent coverage fallback and ordinary High fallback follow the
[shared selection contract](../../../../../core/docs/definitions/button-selection.md).

The Rich Text Editor inspection adds independent Button intent and Selection intent controls beside
the two emphasis controls. Its Neutral base and Primary selection defaults demonstrate existing
Fluent recipes; the controls allow every published system-intent pair without a curated list.

## Badge Relation

Button `e7` (`button-badge-relation`) is an independently authored Kiskadee extension for passive
Badge metadata next to a label. Its Small gap is 4 px and its Medium/Large gap is 6 px, matching the
current content rhythm without reusing the icon slot or its generated classes. Web Builder emits
both logical-side padding values as structural tokens; p-react selects the correct side for
`inline-start` and `inline-end`.

External Badge positions do not consume `e7`. Structural CSS anchors the wrapper to one of four
logical corners and displaces it by half of the rendered Badge size, so no component-by-scale
position table is introduced. Badge remains an independent Rest-only component in both relations.

## Connected Button Divider

**Kiskadee extension.** In Light/onSubtle, the Neutral divider (`e6`) preserves the
former opaque Low bottom color independently of the shared translucent contour.
The exact `textField.neutral` locator at L12 (`component.text-field` evidence) resolves
to `#cbcbcb` in [n.black.v1](../../../../src/presets/fluent-2-microsoft/colors/n.black.v1.ts).
This keeps the divider stable as the adjacent fills change. Chromatic dividers reuse
their respective balanced Low bottom strokes. On vivid surfaces every intent uses the physical
white cap at 45%. All four emphases share this treatment. It also applies to an
enabled disclosure divider. Dark and Darker keep their neutral fallback.

Fluent documents Split Button as two related adjacent actions. Its React implementation flattens
the connected corners, removes the menu Button's shared-side border, and uses the primary action's
remaining border as the visual seam. Primary uses `colorNeutralStrokeOnBrand`; Outline and
Secondary retain the base stroke; Subtle and Transparent change the seam with interaction state.
That source establishes the connected structure, but it does not map exactly to Kiskadee's shared
`Button.Group` contract.

Kiskadee therefore authors `e6` as a separate **Kiskadee extension**. The divider is a decorative,
Rest-only line reused between connected Buttons and optionally before a disclosure. It does not
inherit either adjacent Button's Hover or Pressed state because two sibling actions can be in
different states simultaneously.

The first Fluent mapping deliberately reuses the approved NeutralStroke2 tonal positions from the
preset's neutral Separator evidence:

| Theme | Source relationship | Primitive and tone | Generated value | Status |
| --- | --- | --- | --- | --- |
| Light | NeutralStroke2 adaptation | Fluent Neutral `primitive.black.v2`, L7 | `#dce0ed` | Kiskadee extension |
| Dark | NeutralStroke2 adaptation | Fluent Neutral `primitive.black.v2`, D30 | `#4b4e58` | Kiskadee extension |
| Darker | No upstream theme | Fluent Neutral `primitive.black.v2`, D12 | `#2e313a` | Kiskadee extension |

The original schema authored that neutral Rest line once as `neutral.medium.rest` in each theme and surface
context. Button composition uses this branch as the divider fallback for every Button intent and
emphasis. This avoids duplicating an identical decorative value across 16 intent/emphasis paths
while preserving the Core contract's ability to accept explicit overrides if future official
evidence requires them. This first-cut mapping is not presented as an exact implementation of
Fluent's appearance-specific or stateful SplitButton stroke.

`boxWidth` is 1 px at every published Button scale. `boxHeight` retains its independent divider size: 20 px at
Small, 20 px at Medium, and 24 px at Large. The divider owns no margin, padding, gap,
opacity, or semantics; structural Button composition centers it without changing adjacent content
spacing.

## Responsive Default Size

The official Fluent Web evidence inspected here defines the medium 32 px Button, but it does not
define a responsive Web rule that changes Button size between mobile and desktop. Kiskadee adds
that behavior as a **Kiskadee extension**: the adaptive selection maps spacious to fixed `s:lg:1` below the desktop breakpoint and compact
to fixed `s:md:1` at
`bp:lg:1` (1152 px).

| Range | Text | Line height | Schema padding | Emitted height | Status |
| --- | --- | --- | --- | --- | --- |
| Mobile through tablet | 16 px | 22 px | 9 px vertical / 16 px horizontal | 40 px | Kiskadee extension |
| Desktop, `bp:lg:1` and above | 14 px | 20 px | 6 px vertical / 12 px horizontal | 32 px | Official adapted |

The Web Builder continues compensating the one-pixel border during emission, so the rendered
vertical padding is 8 px in Large and 5 px in Medium. All explicit sizes remain fixed. Only the
Builder-generated adaptive `a` selection switches recipes. This is a Kiskadee density extension;
it does not claim that Fluent Web prescribes the same viewport policy.

## Pending State

Fluent's inspected Figma Button set and public React Button contract do not publish a distinct
pending state. Kiskadee therefore authors pending as an explicit framework extension: the action
has already been accepted, remains focusable, and recedes visually while the application owns the
asynchronous lifecycle.

The Microsoft sign-in observation above establishes that this visual language exists in Microsoft
product UI. It does not establish a reusable Fluent token, a documented API, or an exact opacity
value. The active preset consequently derives pending from the already approved Rest colors instead
of introducing a new literal source color:

| Slot | Pending mapping |
| --- | --- |
| `e1` filled surface | Existing Rest alpha multiplied by 60% |
| `e1` authored border | Existing Rest alpha multiplied by 60% |
| `e2` label | Existing Rest alpha multiplied by 70% |
| `e3` icon | Inherits Rest with no pending delta |
| Optional Button shadow | Collapses to zero |
| `Button.Progress` | Keeps the independent Progress palette |

Low and Lowest retain their respective Rest surface in Pending. Light explicitly
restores that value to override a persistent Selected fill.
Medium and High emit the reduced surface value. The same multiplicative
rule applies to `onSubtle` and `onVivid`; for example, an already translucent on-vivid Medium
surface becomes quieter rather than being replaced by a more opaque absolute alpha.

The treatment is authored per color slot, never with `opacity` on the Button root. This keeps an
arbitrary spinner rendered through `Button.Icon` fully legible and prevents a composed
`Button.Progress` from being dimmed together with the Button. The label still recedes, preserving
the product-observed sense that the accepted action is temporarily unavailable. Pending remains a
sparse terminal delta: Focus can keep its accessibility ring, while hover and pressed no longer
leak into properties omitted by the pending recipe.

## Kiskadee Extension: Surfaced Icon Region

Fluent's inspected Button component and public React contract provide an icon slot, but do not
publish an equivalent full-height light panel inside a vivid Button. Kiskadee exposes this
composition as an explicit framework extension through `iconTreatment="surface"`.

The extension preserves multicolor social marks by separating their local canvas from the outer
Button surface. It does not infer a brand presentation, recolor arbitrary artwork, or add opacity
or filters to the icon. The consumer still selects the artwork rendered by `Button.Icon`.

The icon region uses one `neutral.medium.rest` profile independent of the outer Button intent and
emphasis:

| Region role | Fluent source token | Source value | Kiskadee mapping |
| --- | --- | --- | --- |
| Background | `NeutralBackground1.Rest` | `#ffffff` | `button.neutral` Light L0 |
| Foreground | `NeutralForeground1.Rest` | `#21242d` | `button.neutral` Light L85 |

Light, Dark, and Darker intentionally resolve the region from the physical Light track. The local
canvas must remain visually light even when the surrounding theme is Dark or Darker; this is a
Kiskadee composition decision, not an official Fluent dark-token substitution.

`e4` publishes only Rest colors. Hover, Pressed, Pending, and Disabled continue to be communicated
by the Button root and label while the icon canvas and arbitrary artwork stay stable. The region
uses the Button's three existing scales: its inline padding combines with the `e3` icon viewport to
form a 32 px Small, 48 px Medium, and 60 px Large panel. The Small panel follows the 2026-10-22
icon adaptation without changing its existing padding. The Medium and Large totals retain the
earlier Kiskadee visual calibration. The region inherits the same root geometry and derives its outer radius as `e1 radius -
e1 border width`, keeping the inner canvas concentric without duplicating radius or border-width
tokens in `e4`. Fluent defaults `iconSurfaceCorners` to `edge`: only the corners adjacent to the
outer Button edge remain rounded, while the two corners facing the label are straight. This is a
Kiskadee composition decision and not an official Fluent appearance axis.

## Surface Contexts

Kiskadee authors Button colors under the independent `surfaceContext` axis:

- `onSubtle` is the existing Button appearance on an ordinary, physically subtle surface;
- `onVivid` is the Button appearance intended for a locally strong, physically vivid surface, such
  as a Primary vivid fill, without changing the global Light, Dark, or Darker theme.

Fluent's Button component set and official Button documentation do not expose an inverted or
on-brand Button appearance. Every `onVivid` combination is therefore a **Kiskadee
extension**. The extension is not visually arbitrary: it composes the official Fluent
`BrandBackgroundInverted`, `BrandForegroundOnLight`, `SubtleBackgroundInverted`,
`NeutralForegroundOnBrand`, `NeutralStrokeOnBrand2`, and inverted disabled-token relationships.
Those aliases are source material, not evidence that Fluent ships the resulting Button variant.

`on-primary` is an upstream/application relationship that maps to Kiskadee `onVivid`. It is not a
new theme, intent, or emphasis. The surrounding surface remains a consumer decision; neither the
schema nor the React component detects its color.

Button publishes the semantic surface produced for independent inline descendants without
inspecting rendered color. High is input-sensitive. In Light, the blue Primary High Rest on
`onSubtle` publishes `onVivid`, while its white Standard High Rest on `onVivid` publishes
`onSubtle`. This lets an inline Badge pick the appropriate paint for the local Button fill.
The [derivation policy](#descendant-surface-context-derivation) also classifies
Selected, Pending and Disabled fills from their own effective paint.

### On-vivid High

Primary High adapts the official inverted Brand state rhythm. Other intents replace only the color
family and remain Kiskadee extensions.

| State | Official Primary source | Source value | Kiskadee on-vivid mapping |
| --- | --- | --- | --- |
| Rest background | `BrandBackgroundInverted.Rest` | White | neutral L0 |
| Hover background | Brand-160 | `#d9f1ff` | current intent L4 |
| Pressed background | Brand-140 | `#96cfff` | current intent L12 |
| Selected background | Brand-150 | `#b8e0ff` | current intent L12, intentionally collapsed to Pressed |
| Rest foreground | Brand-80 | `#0064b4` | current intent Light vivid +0 |
| Hover foreground | Brand-70 | `#0055a4` | current intent Light vivid +1 |
| Pressed foreground | Brand-50 | `#003881` | current intent Light vivid +3 |
| Selected foreground | Brand-60 | `#004694` | current intent Light vivid +3, intentionally collapsed to Pressed |

The active generated Fluent Blue values are L4 `#e1efff`, L12 `#a4cfff`, L50 `#0064b4`, L55
`#0059a1`, and L65 `#0d477e`. The upstream-only Selected references remain recorded in the table
to preserve provenance, but the emitted Selected values now equal Pressed. Non-Primary intents use
the same positions in their approved primitive family. The recipe deliberately uses the physically
Light track for on-vivid High in Light, Dark, and Darker because the local Button surface itself is
light.

### On-vivid Medium, Low, And Lowest

The remaining onVivid emphases are **Kiskadee extensions** of Fluent's inverted/on-brand grammar.
The active Light mapping is the [canonical hierarchy](#canonical-light-onvivid-hierarchy--2026-10-31),
refined by the user after reviewing the Surface contexts example. Low's fixed Primary base is an
existing preset role, shared by the Microsoft and Teams identity mappings.

| Light emphasis | Rest | Hover | Pressed | Selected | Contour |
| --- | --- | --- | --- | --- | --- |
| Medium | White 14% overlay | White 10% overlay | Black 10% overlay | Same as Pressed | White 10% Rest/Hover; transparent Pressed/Selected; Pending6%/Disabled7% |
| Low | Solid canonical Primary | Opaque canonical Primary + White 8% | Opaque canonical Primary + White 12% | Same as Pressed | White 30% perimeter; lower Rest45%, Neutral Hover50%; 7% Pressed/Selected |
| Lowest | Transparent | White 8% overlay | White 12% overlay | Same as Pressed | Transparent |

Low Rest is opaque even when it visually matches the surrounding canonical Card. Its Hover and
Pressed/Selected colors are opaque preset composites. Lowest remains the presentation whose Rest
has no own fill or contour and whose interaction paint remains translucent. Medium's
Pressed/Selected state deliberately uses a Black10% overlay to darken the actual supporting
surface, replacing the earlier opaque canonical-base trial. High is unchanged. No new semantic emphasis or public API is introduced by these local recipes.

WinUI's `ControlElevationBorderBrush` remains the source reference for a vertical contour rhythm;
Kiskadee's single-color contour channels and the current 30/45/50% Low calibration are adaptations.
The original Light Low 38% lower edge and Neutral 100% Hover remain historical reference values,
not the active Button recipe. TextField still consumes its own unchanged shared-helper recipe.

Focus has no component-owned surface delta; the global Button focus ring remains independent.
Selected equals Pressed, and Selected Hover explicitly retains that selected fill in Medium,
Low and Lowest. These overrides are intentional compound-state resets, not a completed state
matrix. Pending retains its existing visibility treatment. Low's existing Light Disabled White4%
paint is now composed opaquely over the canonical base; Medium retains its White4% overlay.
Disabled inverse content remains 40%. Medium keeps its existing 6% Pending and 7% Disabled
contours, but its Pressed/Selected/Selected Hover contour is transparent. Low retains its
existing 7% Pressed/Selected/Disabled contour treatment. Dark/Darker terminal recipes are unchanged. Lowest retains no contour, including during interaction.

Dark and Darker retain the role-aware Medium candidate while using the same darker state
progression: `subtle +8/+6/+4` sources are alpha-calibrated against the canonical Primary vivid
surface at Delta E OK `0.04/0.032/0.024`. Their foreground now uses the same global Deep physical
Light coordinate as the Light theme: chromatic `subtle +2` and Neutral Standard High white. The explicit
Light source track remains intentional because `onVivid` describes a component on a locally strong
surface, not the global theme orientation. Disabled remains neutral across every theme.

### Selected State Simplification

Official Fluent Button sources commonly make Selected slightly lighter than Pressed. Kiskadee
intentionally collapses `selected.rest` onto the resolved Pressed value for every Button intent,
emphasis, theme, and surface context in this preset. This is an **Official adapted** state rhythm:
the upstream Selected values remain documented as source evidence, while the emitted schema uses
one terminal active-state value. The simplification keeps the reusable intent formula ordinal and
avoids a separate Selected offset for every tonal family.

Selected remains explicit in the schema because the Button supports a persistent Selected state.
Only its visual value is shared with Pressed; Selected is not removed or inferred at runtime.

### Four-strength foreground migration

**Kiskadee extension:** foreground Medium becomes High, Low becomes Medium, and a new Low
is inserted before Lowest. Button's own surface emphases retain their existing names and recipes.
Neutral publishes only Standard; no alias preserves the removed Deep Rest recipe. Consequently,
Neutral High on physically light Dark/Darker surfaces changes from absolute black to #252525,
Neutral lower labels select Standard Medium (#616161 Light / #b4b4b4 Dark), and lower onVivid
neutral labels become white. Disabled foreground colors remain unchanged as optional Standard
states. Chromatic consumers preserve their existing color by renaming Deep Medium to Deep High.

For Neutral High onSubtle in Dark/Darker, Selected continues consuming the existing
`neutral.standard.light.onSubtle.high.pressed` coordinate (#010101), while Rest now consumes
Standard High (#252525). This retained Selected delta follows the preset's documented
Selected-to-Pressed adaptation above; it does not introduce a second Neutral profile.


### Global Foreground Consumption

The canonical Fluent Button no longer authors colors directly in `e2.textColor`, `e3.textColor`,
or `e4.textColor`. Those slots select atomic coordinates from `global.foregrounds`:

```ts
fg('red.deep.light.onSubtle.high')
fg.parentState('red.deep.light.onSubtle.high.pending')
```

Web Builder resolves the first form to an inline HEX and the second to the existing parent-state
reference before Style Keys are generated. Therefore the emitted artifacts keep their current
`--` and `==` selector grammar, chromatic buckets, manifests, and runtime behavior. There is no
foreground lookup in React or the browser.

Button intent maps to a visual family without changing the Button API:

| Button intent | Global foreground family |
| --- | --- |
| `primary` | `blue` |
| `neutral` | `neutral` |
| `destructive` | `red` |
| `positive` | `green` |

The selected coordinate is intentionally independent from Button emphasis:

- `onSubtle` High uses the global physical-white coordinate, except Neutral Dark/Darker, which uses
  `neutral.standard.light.onSubtle.high`, the shared neutral #252525 coordinate;
- chromatic `onSubtle` Medium, Low, and Lowest all use the family's Deep coordinate for the current
  theme; Neutral uses Standard Medium (the previous Standard Low);
- `onVivid` High uses each family's Standard Light `onSubtle.high` coordinates and their Hover,
  Pressed, and Pending states;
- chromatic `onVivid` Medium and Dark/Darker Lowest use the family's Deep Light `onVivid.high`;
  Neutral uses the equivalent neutral coordinate;
- Light `onVivid` Lowest uses the existing Neutral inverse foreground after the canonical hierarchy
  refinement, keeping contrast over its White8%/12% interaction overlays;
- since 2026-10-31, `onVivid` Low uses `neutral.standard.light.onVivid.high` for every
  intent, preserving the existing Pending/Disabled visibility factors for contrast over its overlays;
- disabled labels use the preserved Neutral Standard Medium/Lowest disabled coordinates;
- High Selected points to the global Pressed coordinate; Focus remains absent and inherits Rest.

`e2` publishes the complete label map. `e3` reuses it without Pending so an icon or spinner stays
at Rest strength. `e4` consumes Neutral Standard over its physically light icon-region surface.
`e5` keeps the canonical `e2` fallback instead of duplicating paint.

The global profile publishes `high`, `medium`, `low`, and `lowest`, but Button is not required to choose
the homonymous strength. For example, Button Medium, Low, and Lowest intentionally converge on
`red.deep.light.onVivid.high`. Button emphasis still controls the complete control appearance;
the global coordinate only standardizes the foreground color.

## Kiskadee Extensions: Primary Medium, Low, And Lowest

Fluent 2 does not define Primary Button equivalents for Kiskadee's `primary.medium`, `primary.low`,
or `primary.lowest` emphases. Kiskadee still provides them because tonal, outlined, and borderless
primary actions are common across the design systems supported by the framework. These are
intentional framework extensions, not claims of upstream Fluent fidelity. Consumers that need
maximum fidelity to Fluent should treat the documented source de-para below as the upstream
reference. The active shared recipe preserves the official Primary Rest identity but deliberately
normalizes the remaining states across intents.

The extension uses the approved Blue primitive through `button.primary`. Light uses pale Blue
surfaces with a dark Blue foreground. Dark uses a low-lightness Blue-tinted surface with a lighter
Blue foreground; using a physically light filled surface in Dark would compete visually with the
official high-emphasis action. Its state rhythm follows the `primary.medium` pattern already
exercised by the Kiskadee Material 3 preset, recalibrated against the Fluent Blue scale.

| Theme/state | Kiskadee role/tone | Generated HEX |
| --- | --- | --- |
| Light Rest | `button.primary` L4 | `#e1efff` |
| Light Hover | `button.primary` L6 | `#d3e7ff` |
| Light Focus | Inherits Light Rest | `#e1efff` |
| Light Pressed | `button.primary` L8 | `#c1deff` |
| Light Selected | Same as Light Pressed | `#c1deff` |
| Light enabled foreground | `button.primary` L65 | `#0d477e` |
| Dark Rest | `button.primary` subtle D4 | `#0b1929` |
| Dark Hover | subtle +2 positions, D6 | `#102134` |
| Dark Focus | Inherits Dark Rest | `#0b1929` |
| Dark Pressed | subtle +4 positions, D8 | `#13273e` |
| Dark Selected | Same as Dark Pressed | `#13273e` |
| Dark enabled foreground | `button.primary` D75 | `#61a7f3` |

### Adaptive Disabled Policy

Fluent supplies opaque disabled background tokens, mapped by Kiskadee to L3 in Light and D3 in
Dark. Kiskadee intentionally replaces those opaque fills with a surface-relative overlay across
the Button matrix:

- Light uses the `button.neutral` L100 absolute-black cap at 5% opacity;
- Dark and Darker use the `button.neutral` D100 absolute-white cap at 5% opacity;
- High, Medium, and Low use the overlay because their disabled states retain a visible fill;
- in Light, those three emphases use neutral L20 (`#a7abb6`) at 82% for the foreground;
- in Dark and Darker, those three emphases retain the solid neutral D35 foreground;
- Lowest remains fully transparent and keeps the solid L16/D35 foreground because its disabled
  state intentionally has no fill.

Over white, the Light overlay composes to approximately `#f2f2f2`, retaining the appearance of the
opaque L3 `#f0f2f7`. Over the Light neutral L3 surface, it composes to approximately `#e4e6eb`
instead of disappearing into the background. The on-vivid Dark overlay follows the same
surface-relative principle on dark and absolute-black surfaces. After the adaptive Button
background is composed, the Light foreground resolves to approximately `#b5b8c1` on white,
`#b2b6c0` on Light neutral L3, and `#aeb4c1` on Light primary. Disabled borders remain transparent.

This policy is a Kiskadee extension, not an official Fluent behavior. It was adopted after visual
comparison against the opaque mapping on white, neutral, and Primary surfaces: the opaque fill was
acceptable on white but either disappeared into a matching neutral surface or looked detached on a
colored surface. The translucent overlay preserved the disabled shape while allowing the surface
color to influence it.

Medium exposes Selected explicitly in every theme for every intent. Selected reuses that family's
Medium Pressed reference in Light, Dark, and Darker. Its disabled state follows the same adaptive
background and foreground policy as High and Low.

Low and Lowest reuse the Medium foreground but use a deliberately light interaction rhythm. The
states move toward the physically lighter end of each theme scale. Both are transparent at Rest,
and Focus inherits that transparent Rest surface; the external focus ring remains the focus
affordance. Selected shares L4 with Pressed in Light and D22 with Pressed in Dark/Darker. Low adds
a one-pixel role-colored border; Lowest keeps every border state transparent.

| Theme/state | Low and Lowest background | Low border | Enabled foreground |
| --- | --- | --- | --- |
| Light Rest and Focus | transparent | vivid L50, normalized 56% `#0064b48e` | L65 `#0d477e` |
| Light Hover | L2 `#f1f7ff` | vivid L50, normalized 56% `#0064b48e` | L65 `#0d477e` |
| Light Selected | L4 `#e1efff`, same as Pressed | vivid L50, normalized 56% `#0064b48e` | L65 `#0d477e` |
| Light Pressed | L4 `#e1efff` | vivid L50, normalized 56% `#0064b48e` | L65 `#0d477e` |
| Dark Rest and Focus | transparent | vivid D40, normalized 57% `#0064b492` | D75 `#61a7f3` |
| Dark Hover | D14 `#14375b` | vivid D40, normalized 57% `#0064b492` | D75 `#61a7f3` |
| Dark Selected | D22 `#104375`, same as Pressed | vivid D40, normalized 57% `#0064b492` | D75 `#61a7f3` |
| Dark Pressed | D22 `#104375` | vivid D40, normalized 57% `#0064b492` | D75 `#61a7f3` |
| Darker Rest and Focus | transparent | vivid -1, D35, normalized 20% `#005ba433` | D75 `#61a7f3` |
| Darker Hover | D14 `#14375b` | vivid -1, D35, normalized 20% `#005ba433` | D75 `#61a7f3` |
| Darker Selected | D22 `#104375`, same as Pressed | vivid -1, D35, normalized 20% `#005ba433` | D75 `#61a7f3` |
| Darker Pressed | D22 `#104375` | vivid -1, D35, normalized 20% `#005ba433` | D75 `#61a7f3` |

Disabled Low uses the same adaptive 5% neutral overlay and Light L20-at-82%/Dark D35 foreground as
Medium and High, without a visible border. Lowest remains fully transparent and borderless when
disabled, preserving its intentionally minimal appearance.
The enabled Low border keeps the current intent family's vivid reference and solves only its alpha.
The solver composites that color over the canonical Neutral surface and chooses the nearest alpha
byte to a shared perceptual-distance target: Delta E OK `0.30` over Light L0, and `0.18` over Dark
D5 or Darker D0. Darker starts one ordinal position below the Dark vivid reference, matching its
High Rest shift before opacity is resolved. The schema still publishes a static eight-digit HEX;
no consumer platform performs this calculation at runtime.

| Theme | Primary | Neutral | Destructive | Positive |
| --- | --- | --- | --- | --- |
| Light | 56% `#0064b48e` | 44% `#21242d71` | 50% `#c50f1f80` | 56% `#107c108e` |
| Dark | 57% `#0064b492` | 24% `#d3d6df3e` | 53% `#b6302f86` | 56% `#08720990` |
| Darker | 20% `#005ba433` | 9% `#c1c5cf17` | 19% `#a8292930` | 20% `#00690234` |

This normalization replaces the rejected fixed-50% rule. A single alpha made Neutral substantially
more prominent than the chromatic intents, especially when its contrast-mirrored Dark vivid was
composited over D5. Lowering that alpha globally would have made Primary and Positive even more
subtle. Two opaque alternatives remain rejected: matching the foreground at L65/D75 was too
dominant, while moving to L14/D50 was too light. The perceptual targets are a Kiskadee adaptation,
not upstream Fluent tokens.

## Color And Token Provenance

The [2026-10-30 solid Low surface](#solid-low-control-surface--2026-10-30) remains active in
`onSubtle`. The current [Light/onVivid hierarchy](#canonical-light-onvivid-hierarchy--2026-10-31)
uses the existing canonical Primary base and physical light-cap composites, while Dark/Darker
retain their context-specific provenance. Historical exact/alpha mappings below preserve their
source chain; the current user-calibrated decisions take precedence where explicitly scoped.

The complete Button recipe is FRF. Medium and High surfaces use `subtle`/`vivid` references;
source-calibrated Low states, foreground stops, and disabled stops use the closed
`component.button` exact catalog; physical light/dark foregrounds, overlays, and transparency use
caps. Pending visibility, perceptually balanced on-vivid alpha, and the Low border are derived only
after those inputs resolve. The Brand projector consumes the same locators and changes only the
terminal that reads the portable Brand scale.

## Canonical Kiskadee Intent Recipe

The active schema generates `primary`, `neutral`, `destructive`, and `positive` from one tonal
recipe. The intent changes the Layer 3 color role while theme, emphasis, state positions, disabled
policy, and border formula remain identical. The only authored intent-specific value is the
explicit Dark/Darker Neutral High foreground polarity documented below. Low border alpha can differ
by intent because the shared formula measures each resolved vivid color against the same canonical
surface; those values are derived rather than authored exceptions. This keeps new segments
diagnostic without fixing their colors to the current Fluent assets.

Medium and High are expressed as ordinal offsets from each family's functional reference. The
offset is an index movement through the irregular public grid, not numeric tone arithmetic.
Consequently, `L30 + 1` means L35 and `L55 + 1` means L60.

| Theme/emphasis | Rest | Hover | Pressed | Selected |
| --- | --- | --- | --- | --- |
| Light Medium | subtle +0 | subtle +2 | subtle +4 | same as Pressed |
| Light High | vivid +0 | vivid +1 | vivid +3 | same as Pressed |
| Light Low/Lowest | transparent | L2 | L4 | same as Pressed |
| Dark Medium | subtle +0 | subtle +2 | subtle +4 | same as Pressed |
| Dark High | vivid +0 | vivid +1 | vivid -2 | same as Pressed |
| Dark Low/Lowest | transparent | D14 | D22 | same as Pressed |
| Darker Medium | subtle +0 | subtle +2 | subtle +4 | same as Pressed |
| Darker High | vivid -1 | vivid +0 | vivid -3 | same as Pressed |
| Darker Low/Lowest | transparent | D14 | D22 | same as Pressed |

Medium, Low, and Lowest foregrounds use the intent role at L65 in Light and D75 in Dark/Darker.
High uses the white neutral cap, L0 or D100, except for Neutral High in Dark/Darker, which uses the
absolute-black D0 cap. Low uses the intent family's vivid reference, shifted by -1 only in Darker,
with opacity normalized against the canonical theme surface. Lowest is borderless. Focus is
intentionally absent from every palette map, so it inherits Rest while the global focus ring remains
the accessibility affordance. Selected stays explicit even though it equals Pressed because the
schema must declare that the component supports the persistent Selected state.

### Neutral High Foreground Polarity

Black is the explicit exception to the shared High foreground rule. Its contrast-mirrored Dark
`vivid` reference is a physically light neutral: D90 `#d3d6df`. Darker shifts that surface one
public position to D85 `#c1c5cf`. White text would make both appearances visually unreadable, so
Neutral High uses the absolute-black D0 cap in Dark and Darker. Light retains the white L0 cap over
the physically dark L85 surface.

This is a fixed preset decision, not a runtime contrast calculation. The authored recipe resolves
the selected cap to a final HEX before the schema artifact is published. Primary, Destructive, and
Positive High continue to use white in Dark and Darker.

The recipe is currently canonical for this preset, but it is not claimed as an official Fluent
cross-intent formula. Primary High is the upstream-calibrated reference; all other intent/emphasis
combinations are Kiskadee extensions used to evaluate the reusable contract.

## Kiskadee Extension: Brand Color Packs

Fluent does not publish a Button matrix for third-party authentication or social brands. The
optional `auth` and `social` Brand Color Packs are therefore a **Kiskadee extension**, not an
official Fluent appearance. Brand seed provenance and pack membership are defined by
[`@kiskadee/brands`](../../../../../brands/docs/definitions/brand-color-packs.md); official Fluent
Button evidence continues to own only the component formula.

The projection covers every brand currently published by `@kiskadee/brands`:

| Pack | Intents | Seed relationship | Status |
| --- | --- | --- | --- |
| `auth` | `brand.apple`, `brand.google`, `brand.microsoft` | Official monochrome, official action background, or documented logo accent | Kiskadee extension |
| `social` | `brand.chat-gpt`, `brand.claude`, `brand.gemini`, `brand.facebook`, `brand.you-tube`, `brand.whats-app`, `brand.instagram`, `brand.tik-tok`, `brand.messenger`, `brand.telegram`, `brand.snapchat`, `brand.x`, `brand.pinterest`, `brand.reddit`, `brand.linked-in`, `brand.discord`, `brand.twitch`, `brand.threads`, `brand.mastodon`, `brand.git-hub`, `brand.vimeo`, `brand.substack` | Official logo accent, documented gradient stop, or monochrome identity | Kiskadee extension |

`brand.microsoft` deliberately uses Fluent Brand-80 `#0064b4`, the preset's approved Primary vivid
reference, instead of the Microsoft logo accent `#00a4ef`. The Brand Pack still remains optional
and external to Fluent's primitive color layers; this projection aligns the Microsoft Button with
the Fluent formula without claiming an official Microsoft authentication appearance.

These colors do not enter Fluent's primitive `colors.json`, its three color layers, global CSS, or
normal Button class map. Each official seed generates an independent standalone Light/Dark tonal
family and is not harmonized with Fluent Blue. This preserves brand identity while the component
projection reuses the complete Fluent recipe:

- High starts from the brand family's `vivid` reference;
- Medium starts from its `subtle` reference;
- Hover, Pressed, and Selected use the same ordinal public-grid shifts as system intents;
- Low, Lowest, disabled, Light, Dark, Darker, `onSubtle`, and `onVivid` keep the same shared
  formula;
- pending uses the same per-slot visibility factors as system intents; the label recedes while the
  icon omits the pending delta so brand artwork or a spinner remains at Rest strength;
- the brand's static `contentPolarity` resolves the enabled on-subtle High foreground for both the
  Button label and icon during build;
- a cap-safe Dark `vivid` reference marked `contrast-mirror` reverses that foreground polarity
  during the same build projection; absolute-black identities therefore use dark content on their
  light Dark/Darker Rest surface rather than white-on-light content;
- the logo's `brand` or `monochrome` presentation remains explicit in JSX and never changes the
  color formula or Button contract.

Brand Packs do not yet publish entries in `global.foregrounds`. Their build-only projector
therefore keeps the complete pre-migration Button color formula, including label colors. This
compatibility boundary is deliberate: migrating Brand Pack labels requires a foreground catalog
owned by each pack and must not synthesize global Fluent families from third-party seeds. The
canonical four Fluent intents use atomic global foreground references; Brand Pack artifacts remain
byte-for-byte on their existing projection path in this phase.

The Kiskadee Showcase uses `monochrome` for `onSubtle` High because that Button surface is vivid,
and the official `brand` presentation for `onSubtle` Medium, Low, and Lowest because those Button
surfaces are subtle or transparent. On `onVivid`, High uses `brand` because its Button surface is
white or physically light, while Medium, Low, and Lowest use the foreground-following `monochrome`
presentation over the strong surrounding surface. This is an example-composition recommendation,
not an additional Fluent appearance or runtime restriction. Consumers may explicitly use either
presentation in either surface context when brand guidance requires it; brands without a colored
asset remain monochrome.

YouTube is the source-backed polarity case within that recommendation. Its official monochromatic
guidance shows White on YouTube Red and other dark surfaces, and Black on White. Accordingly,
`brand.you-tube` on-subtle High resolves White text at build time; its monochromatic logo inherits
that same White foreground through `currentColor`. The logo placement is source-derived, while
applying the same polarity to the adjacent label is a documented Kiskadee composition decision.

Reddit follows the same source-backed Light polarity. Its official icon guidance requires the Snoo
head to appear over OrangeRed, either inside the conversation-bubble device or over a full-bleed
OrangeRed field. Accordingly, `brand.reddit` on-subtle High resolves White text at build time and
its monochromatic logo inherits White through `currentColor`. Applying that icon relationship to
the adjacent label is a documented Kiskadee composition decision.

Apple, ChatGPT, TikTok, X, Threads, and GitHub preserve their exact black seed at the absolute cap.
Their standalone artifacts publish a separate cap-safe functional `vivid` reference so High
remains usable; the seed itself is not moved or recolored. Multicolor identities deliberately use
one documented accent or gradient stop as a single-color seed because gradient Button backgrounds
are outside this delivery.

The Web Builder publishes these appearances only under `brand-packs/<pack>/`. A
`BrandPackBoundary` must explicitly load a pack and its Button class map before rendering
`intent="brand.<id>"`. Pages without a boundary request no brand resources. Missing packs and
unsupported brand intents never fall back to Primary or Neutral.

## Fluent Neutral Source Evidence

The following relationship records how Fluent's neutral appearances relate to Kiskadee's emphasis
vocabulary. It is preserved as upstream evidence and does not override the active shared recipe.

| Kiskadee emphasis | Fluent relationship | Decision |
| --- | --- | --- |
| `neutral.high` | No direct equivalent | Kiskadee extension. |
| `neutral.medium` | No direct equivalent | Kiskadee extension. |
| `neutral.low` | `Secondary (default)` | Closest official Fluent relationship. |
| `neutral.lowest` | `Outline`, `Subtle`, and `Transparent` | Closest structural relationship pending separate appearance capabilities. |

Fluent differentiates the three low-prominence appearances through border presence and
foreground/state behavior. The current Kiskadee contract does not claim that one shared emphasis
can reproduce all three exactly.

### Neutral Low: Fluent Secondary

Light mappings:

| State | Source background / border / foreground | Kiskadee background / border / foreground |
| --- | --- | --- |
| Rest and Focus | `#ffffff` / `#ccd1dd` / `#21242d` | L0 / L10 / L85 |
| Hover | `#f0f5ff` / `#c3c7d3` / `#21242d` | L2 / L12 / L85 |
| Pressed | `#dbe0ec` / `#afb3bf` / `#21242d` | L7 / L18 / L85 |
| Selected | `#e6ebf7` / `#b9bdc9` / `#21242d` | L5 / L16 / L85 |
| Disabled | `#ebf0fc` / `#dbe0ec` / `#b9bdc9` | L100 at 5% / transparent / L20 at 82% |

Dark mappings:

| State | Source background / border / foreground | Kiskadee background / border / foreground |
| --- | --- | --- |
| Rest and Focus | `#262932` / `#626671` / `#ffffff` | D9 / D45 / D100 |
| Hover | `#393d47` / `#717580` / `#ffffff` | D20 / D50 / D100 |
| Pressed | `#1c1f28` / `#676b76` / `#ffffff` | D6 / D45 / D100 |
| Selected | `#343842` / `#6c707b` / `#ffffff` | D16 / D50 / D100 |
| Disabled | `#11141c` / `#3e424c` / `#585c66` | D100 at 5% / transparent / D35 |

### Neutral Lowest: Borderless Collapse

The enabled foreground follows Fluent `NeutralForeground1`: L85 in Light and D100 in Dark. The
background is transparent at Rest and Focus. Hover, Pressed, and Selected reuse the official
`SubtleBackground` sequence: L2/L7/L5 in Light and D16/D10/D12 in Dark. Disabled is fully
transparent with L16/D35 foreground. Every border state is transparent.

### Retired Intent-Specific Neutral Mapping

An earlier implementation tuned Neutral independently: Medium used L5/L7/L10 and D16/D20/D10;
High used L85/L90/L95 and D85/D90/D75; Low and Lowest followed the Secondary/Subtle source tables
above. That approach was retired because it hid whether visual differences came from the Button
contract or the neutral tonal scale. The active schema now applies the canonical surface and state
recipe unchanged to `button.neutral`; only the explicit Dark/Darker High foreground polarity differs.
These historical positions remain here only to preserve the design evidence.

## Kiskadee Extensions: Destructive And Positive

Fluent 2 exposes Cranberry for danger semantics and Green for success semantics, but it does not
define complete Button families matching Kiskadee's four emphasis levels. The Fluent preset now
provides `destructive` and `positive` Buttons as explicit Kiskadee extensions so components can use
the same semantic and emphasis contract across design systems. These appearances must not be
presented as upstream Fluent Button variants.

The extensions preserve the approved official families rather than deriving new component colors:

| Intent | Fluent semantic source | Approved primitive |
| --- | --- | --- |
| `destructive` | Cranberry Primary `#c50f1f` | `r.red.v1` through `button.destructive` |
| `positive` | Green Primary `#107c10` | `g.green.v1` through `button.positive` |

Both intents use the canonical functional-reference recipe without semantic-specific tonal
compensation. Their absolute positions differ because Cranberry and Green own distinct vivid and
subtle references, but their ordinal state offsets are identical to Primary and Neutral. Focus
inherits Rest. High uses the white neutral cap in every theme. Medium, Low, Lowest, borders, and
disabled states follow the same recipe.

The promoted generator `0.4.1` moderates eligible support-family chroma on the Dark track relative
to the unchanged Primary Blue. Consequently, Destructive High now begins at Cranberry vivid D40
`#b6302f` instead of preserving the Light seed `#c50f1f` in Dark. This correction belongs to the
primitive tonal asset: the shared Button recipe and its ordinal state offsets remain unchanged.

## Kiskadee Darker Theme

Fluent 2 provides Light and Dark references but no separate `darker` Button theme. Kiskadee adds
`darker` as an explicit framework extension for interfaces rendered on an absolute-black surface.
It reuses the Dark tonal scale and moves the High base plus its state sequence one public position
toward the physically darker end. Medium, Low, Lowest backgrounds, text, and the shared disabled
mapping remain identical to Dark; the Low border follows the same one-position vivid shift, then
normalizes its opacity against the absolute-black D0 surface.

| Applies to | Dark High Rest/Hover/Focus/Pressed/Selected | Darker High Rest/Hover/Focus/Pressed/Selected |
| --- | --- | --- |
| Every intent | vivid +0 / +1 / inherited Rest / -2 / same as Pressed | vivid -1 / +0 / inherited Rest / -3 / same as Pressed |

The one-slot rule is relative to the canonical Kiskadee grid, not a fixed numeric subtraction.
This keeps the state rhythm intact when neighboring public tones use different numeric intervals.

## Background De-para

The generated colors are selected by the preset-wide OKLab nearest-tone mapping. Light and Dark
are resolved independently rather than mirroring the numeric positions.

| Theme/state | Fluent source | Source HEX | Kiskadee role/tone | Generated HEX | Delta E OK |
| --- | --- | --- | --- | --- | --- |
| Light Rest | `BrandBackground.Rest` / Brand-80 | `#0064b4` | `button.primary` L50 | `#0064b4` | `0` |
| Light Hover | `BrandBackground.Hover` / Brand-70 | `#0055a4` | `button.primary` L55 | `#0059a1` | `0.012877` |
| Light Pressed | `BrandBackground.Pressed` / Brand-40 | `#002b6b` | vivid +3, L65 | `#0d477e` | `0.087973` |
| Light Selected | `BrandBackground.Selected` / Brand-60 | `#004694` | vivid +3, L65; intentionally same as Pressed | `#0d477e` | `0.037307` |
| Light Focus | `BrandBackground.Rest` / Brand-80 | `#0064b4` | `button.primary` L50 | `#0064b4` | `0` |
| Light Disabled | `NeutralBackgroundDisabled.Rest` / Grey-94 | `#ebf0fc` | `button.neutral` L3 | `#f0f2f7` | `0.011744` |
| Dark Rest | `BrandBackground.Rest` / Brand-70 | `#0055a4` | vivid D40 | `#0064b4` | `0.046895` |
| Dark Hover | `BrandBackground.Hover` / Brand-80 | `#0064b4` | vivid +1, D45 | `#106bbc` | `0.023423` |
| Dark Pressed | `BrandBackground.Pressed` / Brand-40 | `#002b6b` | vivid -2, D30 | `#045090` | `0.120551` |
| Dark Selected | `BrandBackground.Selected` / Brand-60 | `#004694` | vivid -2, D30; intentionally same as Pressed | `#045090` | `0.030390` |
| Dark Focus | `BrandBackground.Rest` / Brand-70 | `#0055a4` | inherits vivid D40 | `#0064b4` | `0.046895` |
| Dark Disabled | unbound Figma instance color | `#141414` | `button.neutral` D3 | `#131416` | `0.004340` |

The Disabled rows preserve the official Fluent sources and their nearest opaque Kiskadee tonal
matches. The active Button schema intentionally substitutes the adaptive policy documented above:
L100 absolute black at 5% in Light and D100 absolute white at 5% in Dark/Darker for High, Medium,
and Low. This component-level exception must not be interpreted as a revised preset-wide mapping
for `NeutralBackgroundDisabled.Rest`.

## Foreground De-para

| Theme/state | Fluent source | Source HEX | Kiskadee role/tone | Generated HEX | Delta E OK |
| --- | --- | --- | --- | --- | --- |
| Light enabled | `NeutralForegroundOnBrand.Rest` / White | `#ffffff` | `button.neutral` L0 | `#ffffff` | `0` |
| Light disabled | `NeutralForegroundDisabled.Rest` / Grey-74 | `#b9bdc9` | `button.neutral` L16 | `#b6bac5` | `0.009860` |
| Dark enabled | `NeutralForegroundOnBrand.Rest` / White | `#ffffff` | `button.neutral` D100 | `#ffffff` | `0` |
| Dark disabled | unbound Figma instance color | `#5c5c5c` | `button.neutral` D35 | `#555965` | `0.022414` |

The Dark disabled instance exposes fixed colors rather than local variable aliases. Those two
values are preserved here as component evidence and mapped with the same Delta E OK method used by
the preset-wide primitive de-para.

All Light High, Medium, and Low disabled Buttons use a surface-relative foreground. Neutral L20
(`#a7abb6`) at 82% replaces the solid L16 foreground for these filled states. After the adaptive 5%
black Button background is composed, the text resolves to approximately `#b5b8c1` on white, close
to the official solid L16 reference `#b6bac5`, while preserving 18% surface influence. It resolves
to approximately `#b2b6c0` on Light neutral L3 and `#aeb4c1` on Light primary. This avoids the
excessive darkening produced by low-opacity absolute black on colored surfaces. Lowest keeps solid
L16 because it has no disabled fill, and all Dark/Darker disabled foregrounds remain solid D35.

## Three-Layer Mapping

1. Layer 1 primitives:
   - generator `b.blue.v1` is promoted as Core role `primitive.blue.v1`;
   - generator `n.black.v1` is promoted as Core role `primitive.black.v1` for grayscale and
     physical caps;
   - generator `n.black.v2` is promoted as Core role `primitive.black.v2` for tinted-neutral
     semantics;
   - generator `r.red.v1` is promoted as Core role `primitive.red.v1`;
   - generator `g.green.v1` is promoted as Core role `primitive.green.v1`.
2. Layer 2 global semantics and reusable foregrounds:
   - `primary.v1` points to `primitive.blue.v1` in Light and Dark;
   - `neutral.v1` points to `primitive.black.v2` in Light and Dark;
   - `redLike.v1` points to `primitive.red.v1` in Light and Dark;
   - `greenLike.v1` points to `primitive.green.v1` in Light and Dark.
   - `global.foregrounds` publishes Standard for Neutral and Standard/Deep for the approved chromatic families,
     including the promoted neutral state stops.
3. Layer 3 Button intents:
   - `button.primary` points to global `primary`;
   - `button.neutral` points to global `neutral`;
   - `button.destructive` points to global `redLike`;
   - `button.positive` points to global `greenLike`.
   - canonical Button text slots map those intent names to `blue`, `neutral`, `red`, and `green`
     foreground coordinates without reopening primitive selection.

The Munsell sector prefix remains in generated-artifact provenance. Core currently addresses the
primitive through its natural appearance name, so `b.blue.v1` becomes `primitive.blue.v1` without
changing the asset scales.

## Neutral High Light interaction adaptation — 2026-09-20

User-approved Kiskadee adaptation: Neutral High on Light/onSubtle retains its Vivid Rest,
but uses Vivid offsets -2 for Hover and -4 for Pressed/Selected. The near-black Rest has
insufficient darkening headroom, so these states lighten instead. This applies to both
Default and Teams. Focus remains Rest-derived; Pending, Disabled, other intents and
Dark/Darker/onVivid retain their recipes. No tonal assets or runtime behavior change.

## Schema Mapping

- `BUTTON_DEFAULT_TONAL_RECIPE` remains the source of Default Button surface and border positions.
  Canonical text foregrounds are selected separately from `global.foregrounds`.
- `BUTTON_ON_VIVID_RECIPE` owns the on-strong-surface formula. The active Light recipe uses
  Medium White14%/10% Rest/Hover and Black10% Pressed/Selected overlays. Low has a solid
  canonical Primary Rest and opaque White8%/12% interaction composites; Lowest retains transparent
  Rest and White8%/12% overlays. Low's perimeter is White30%, its lower Rest contour is White45%,
  and its local Neutral Hover lower contour is White50%. Medium Pressed/Selected/Selected Hover
  contours are transparent, without removing border width; Medium Pending6%/Disabled7% and
  Low's existing contour recipes are preserved. Dark/Darker retain their existing Medium, Low and Lowest recipes. Canonical
  text uses global coordinates; Light onVivid Low/Lowest use the existing Neutral inverse
  foreground without adding a new profile.
- `createButtonIntent()` applies that recipe to `button.primary`, `button.neutral`,
  `button.destructive`, or `button.positive`; it does not calculate foreground contrast.
- `createOnVividButtonIntent()` resolves the same four Layer 3 roles through the Light physical
  track and official Fluent inverted-token rhythm; it does not inspect the surrounding surface.
- Every Button `selected.rest` remains explicit but resolves from the corresponding Pressed value
  across all themes, contexts, intents, and emphases. High text selects the foreground profile's
  `pressed` state directly.
- Pending is a Kiskadee extension derived from each resolved Rest color. Authored fills and borders
  retain 60% of their Rest alpha, global label coordinates retain 70%, the icon omits pending so
  spinners remain at Rest strength, and the optional shadow resolves to zero.
- `e4` is the optional Kiskadee icon-region surface. It uses `neutral.medium.rest` with the physical
  Light L0 background and L85 foreground in every theme and surface context. Its outer corners
  derive from the inherited `e1` radius and border width.
- `components.button.options.iconTreatment` remains `plain`; the surfaced treatment is an explicit
  per-instance extension and implies edge composition.
- `components.button.options.iconSurfaceCorners` defaults to `edge`, keeping the region's two
  label-facing corners straight while its outer corners remain concentric with `e1`.
- `e5` owns only the disclosure icon, viewport, color, and content spacing; it no longer owns an
  optional internal border.
- `e6` owns the decorative Button divider with intent-specific Light paint, 1 px
  `boxWidth`, and icon-matched `boxHeight`. Its dimensions are structural tokens and its color
  remains an atomic utility.
- `components.button.options.groupDivider` defaults to `true`, so connected Button groups render
  `e6` at each internal seam. `disclosureDivider` defaults to `false`, preventing a single menu
  Button from visually implying two separately clickable actions.
- In onSubtle, High/Medium `e1.boxColor.*.*.disabled` surfaces use the adaptive neutral overlay:
  L100 absolute black at 5% in Light and D100 absolute white at 5% in Dark/Darker. Low retains its
  solid Rest fill as an explicit terminal reset from 2026-10-30; Lowest remains transparent.
  Low onVivid instead retains its existing context-specific Disabled overlay and content treatment.
  This is an explicit Kiskadee extension; the official opaque mappings remain documented above.
- `e2.textColor` and `e3.textColor` are authored exclusively with `fg()` and
  `fg.parentState()` coordinates. `e3` removes Pending from the shared map; no direct color remains
  in canonical Button text authoring.
- Filled `e2.textColor.*.*.disabled` foregrounds consume `neutral.standard` Medium L20 at 82% in Light and
  solid D35 in Dark/Darker. Lowest consumes the solid L16/D35 coordinate because it has no disabled
  fill.
- Every intent exposes High, Medium, Low, and Lowest in Light, Dark, and Darker.
- Low uses `e1.borderColor` for the perimeter and `e1.borderBottomColor` for the stronger lower
  edge in all four intents. Light/onSubtle uses the `0.06` Delta E OK perimeter target and
  `0.13` for chromatic bottom edges. The [Neutral lower edge](#light-onsubtle-neutral-bottom-contour)
  has its own shared Rest and Hover colors. Dark keeps its physical-white overrides.
  Darker retains the `0.18/0.22` targets. Both Disabled channels are transparent.
  Medium retains its Light/onVivid White10% Rest/Hover contour and its Pending6%/Disabled7%
  treatment; Pressed, Selected and Selected Hover use transparent contour paint. Low onSubtle
  retains its solid neutral fill. Light Low onVivid uses its Button-local White45% lower Rest and Neutral
  White50% lower Hover contour; it does not change the shared neutral-control helper.
  Dark/Darker Low onVivid retain their existing context-specific white contours.
  Pending retains 60% of each channel's Rest alpha. Other emphases do not author side overrides;
  all Lowest borders remain transparent.
- Official Fluent Button surfaces omit `focus` when Focus is visually identical to Rest. The base
  Rest class remains active and the global focus ring provides the focus affordance without
  generating a duplicate surface rule.
- When Hover and focus-visible coexist, the omitted surface override preserves Hover and adds the
  focus ring. An explicit `focus` value is reserved for a documented component-owned visual delta.
- Every emphasis and intent omits component-owned Focus palette deltas. The optional Button shadow
  also omits Focus; the external ring remains independent and Hover can coexist with it.
- Selected Rest equals Pressed by preset decision. Light/onVivid Medium, Low and Lowest emit
  explicit Selected Hover resets to preserve the selected fill against their base Hover recipe.
  Other Selected hover and pressed substates are not inferred.
- The optional Kiskadee Button shadow now selects the shared Fluent levels; its current mapping
  and source boundary are documented below.
- `e6` contains only Rest. No duplicate or inferred Hover, Pressed, Focus, Selected, Pending, or
  Disabled palette state is emitted.

## Adaptations

- Kiskadee preserves its canonical tonal grid, so non-exact Fluent stops use the nearest generated
  L/D position and expose the adaptation distance above.
- Fluent's lighter Selected state remains source evidence, but the active Button formula maps
  `selected.rest` to Pressed across the complete matrix as an intentional Official adapted
  simplification.
- Dark support in this schema covers Primary, Neutral, Destructive, and Positive Button intents.
  It does not imply Dark support for the preset's other components.
- Darker is a Kiskadee-only Button theme derived from Dark; it is not an upstream Fluent mode.
- Every Neutral appearance in the active schema is a Kiskadee extension using the shared surface
  and state recipe. Neutral High explicitly uses the D0 foreground cap in Dark/Darker because its
  contrast-mirrored `vivid` surface is physically light. The official Secondary, Outline, Subtle,
  and Transparent values remain documented as source evidence rather than active surface tuning.
- The surfaced icon region is a Kiskadee extension. Its color provenance is Fluent-derived, but the
  combined internal panel is not presented as an official Fluent Button appearance.
- Primary Medium, Low, and Lowest are Kiskadee extensions. Only Primary High maps to an official
  Fluent Primary Button appearance.
- Destructive and Positive use official Fluent semantic color families, but all four Button
  emphasis appearances are Kiskadee extensions rather than official Fluent variants.
- The Light `onVivid` Medium stroke language is a Kiskadee extension calibrated from Windows 11
  Quick Settings and official WinUI control resources. Low uses the solid neutral surface in
  onSubtle, the solid canonical Primary surface in Light/onVivid, and its retained transparent
  treatment in Dark/Darker onVivid. The product observation defines physical surface grammar;
  the current state/contour calibration is a user-approved Kiskadee decision.

## Open Gaps

- BrandPack artifacts transport CSS/class maps without `contentSurfaceContext`. Portable brands
  inherit the Light formula within the existing Microsoft/default pack palettes only; Teams
  BrandPack coverage remains absent. This refinement does not add a descendant-context handoff
  or expand the pack's published palette set.

- The Windows 11 Quick Settings observation calibrates only a physically Light translucent control
  treatment. Dark and Darker `onVivid` Medium retain their existing role-aware candidates. Low's
  context-relative onVivid recipe is a user-approved Kiskadee adaptation, not an additional
  upstream Fluent appearance.

- Revisit whether Outline, Subtle, and Transparent need separate structural capabilities instead
  of sharing `neutral.lowest`.
- Exercise the shared recipe with additional segments before introducing any intent-specific
  surface-position exception. A mismatch must first be classified as a recipe defect or a
  tonal-scale defect.
- Migrate the existing Switch on-primary appearance from its overloaded Low emphasis to the shared
  `surfaceContext="onVivid"` contract in a separate component-scoped change.

## Exact pill geometry (2026-09-10)

Kiskadee adaptation: horizontal Button pill radius is authored per size as half the nominal surface height,
without oversized CSS sentinel values. Square and rounded retain their existing recipes.
Button external Badge anchors consume the Button radius in structural CSS; Badge radius
remains independent. Separation outlines follow the actual Badge surface.

The [side-by-side Windows comparison](../evidence/button/windows-outline-comparison-2026-09-19.png) prompted increasing the Light/onSubtle bottom target from 0.10 to 0.12, then to 0.13 at the user's request. This modest visual calibration applies to every Low intent; the perimeter, Dark and onVivid mappings remain unchanged.

## Shared neutral control bottom contour (2026-09-28)

**Kiskadee extension**, user-approved: Low neutral now shares Rest/Hover bottom colors with
Outline TextField through `neutral-control-recipe.ts`, for Light/Dark and both surface contexts.
See [the shared recipe and locator provenance](text-field.md#canonical-neutral-outlined-controls-2026-09-28).
Other intents/emphases, Pressed/Selected treatment, geometry and focus behavior are preserved;
Pending visibility derives from the new Rest. Darker remains unchanged until TextField coverage.
The same authoring recipe supplies Outline TextField with Button's existing Hover background.


## Optional global shadow recipe (2026-10-03)

Status: **Kiskadee extension**. The optional Button elevation is not claimed as an upstream
Fluent Button appearance. The [official React Button source](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/library/src/components/Button/useButtonStyles.styles.ts)
uses its own focus treatment, including Shadow 02 for Primary; that treatment does not justify
copying the previous generic single-layer Rest/Hover geometry.

Button now references the [inspected Fluent shadow catalog](../source-evidence.md#shadow-scale):
Rest selects Shadow 02 (`s:sm:1`), Hover selects Shadow 04 (`s:md:1`), and Pressed, Pending and
Disabled explicitly remove the optional effect. This small elevation progression is a Kiskadee
choice. Both layers retain the catalog's physical `primitive.black.v1` dark-cap locators and
source alpha; no component color or new primitive asset is authored.

The recipe applies equally to the published intents/emphases. Focus and Selected do not add a
shadow delta. Focus indication stays in the external ring, so Hover can coexist with it. Pending
removal is an intentional Kiskadee terminal-state adaptation, independent from palette opacity.
