# Fluent 2 Card Evidence

## Optional translucency pilot — 2026-12-15

Kiskadee extension inspired by the Worktrace 04T gradient composition. These are
experimental values, independent of Microsoft's published tokens. Both segments
opt Card and Container into root fill attenuation, initially off. Low/Medium/High
remove 10/20/30% of the original alpha for Light onSubtle, 8/16/24% for Dark
and Darker onSubtle, and 5/10/15% for onVivid across themes. Original paints,
border decisions, shadow and descendant context maps stay unchanged.
See the [effect contract](../../../../../../docs/definitions/global-effects.md#translucency).

> **2026-11-07 trial:** Primary Highest Rest now follows the approved Light L55 / Dark L60
> Container pair; Darker remains D18. In Light, Hover moves to L60 and Selected to L65 so Hover
> remains distinct from the new Rest and the previous state ordering is preserved. Pressed stays
> L75. Dark interaction states retain their D-track recipes. These are Kiskadee adaptations,
> not official Fluent token equivalences; see [Container calibration](container.md).

> Rest fill ownership and the initial companion pairs: [Container calibration](container.md).
> The Card mapping below remains the evidence for the migrated base colors, borders and states.

> Current neutral mapping: [2026-09-19 achromatic calibration](neutral-surface-calibration.md).
> It supersedes the earlier tinted-neutral and Light contour values below; those sections retain historical provenance.

> Current theme/context decision: [2026-11-01 evidence and preservation boundary](../colors/theme-surface-context-decision.md).
> The Light vivid blue remains distinct from Dark. Windows' Dark shell beside Light apps does not
> redefine Light/onVivid; no surface, companion, border or state recipe changes in that decision.

This file records the source evidence and schema decisions for the Fluent 2 Card
mapping in `packages/presets/src/presets/fluent-2-microsoft/components/card.schema.ts`.

## Approved Primary extension — 2026-09-19

Status: Kiskadee extension, explicitly approved by the user. Light Primary Low and
High use exact L1 and L5, matching Neutral's positions in both surface contexts.
Microsoft uses `b.blue.v1`; Teams uses `pb.indigo.v2`. These are Rest-only additions,
with onSubtle descendant content and borders hidden by default. Primary Medium onSubtle now uses exact L3 instead of L4, explicitly approved to
align its position with Neutral Medium and separate it from High L5. This supersedes
the historical Brand/Background/2/Rest to L4 adaptation below. The onVivid Medium
mapping, Highest, interactions and Dark/Darker remain unchanged.
This is a tonal-position equivalence, not a claim of additional upstream Fluent Card variants.

## Sources

- Card component set:
  [Microsoft Fluent 2 Web Community](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9230-4927&t=Uzju4AUhin0NMCn2-11)
- Theme sticker sheet:
  [Microsoft Fluent 2 Web Community](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9738-4934&t=Uzju4AUhin0NMCn2-11)
- Dark surface example:
  [Microsoft Fluent 2 Web Community](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9738-5044&t=Uzju4AUhin0NMCn2-11)
- Exact primitive de-para:
  [`../colors/figma-to-kiskadee.json`](../colors/figma-to-kiskadee.json)
- Approved generated assets:
  [`b.blue.v1.json`](../colors/generated/colors/b.blue.v1.json),
  [`n.black.v1.json`](../colors/generated/colors/n.black.v1.json), and
  [archived `n.black.v2.json`](../colors/candidate-vivid-lights/colors/n.black.v2.json)

## Source Coverage

| Source area | Node or reference | Inspected | Status |
| --- | --- | --- | --- |
| Card component set | `9230:4927` | Filled, Filled alt, Outline, and Subtle treatments | Official adapted |
| Theme sticker sheet | `9738:4934` | Six surface aliases and their Light/Dark variable bindings | Official exact |
| Kiskadee tonal mapping | `figma-to-kiskadee.json`, generator `0.5.0` | Blue, pure grayscale, and Fluent tinted-neutral Light/Dark positions | Official adapted |
| Absolute-black Darker surface | Black primitive, outside the six sticker-sheet surfaces | `cap(primitive.black.v1, dark)` | Kiskadee extension |
| Ambient surface boundary | Kiskadee Button Showcase review, 2026-08-29 | Rest separation for light and vivid Cards on `onSubtle` and `onVivid` parents | Kiskadee extension |

## Canonical Surface Evidence

The inspected `9738:4934` node is named `Theme Sticker Sheet`. It does not label
its examples as a formal "canonical surfaces" API, but it deliberately composes
the same six surface aliases in Light and Dark. Kiskadee therefore treats this
set as the source-backed Fluent surface catalog for component documentation and
Showcase validation.

The outer sheet uses `Neutral/Background/2/Rest`. Its five inner regions use
`Neutral/Background/1/Rest`, `Brand/Background/2/Rest`,
`Neutral/Background/4/Rest`, `Neutral/Background/3/Rest`, and
`Brand/Background/1/Rest`.

The official aliases and HEX values below are exact Figma variable bindings.
The Kiskadee columns are the nearest positions in the approved generator
`0.5.0` Blue and achromatic assets. A non-zero Delta E is an explicit tonal
adaptation, not an assertion that the generated ramp reproduces the Fluent
primitive exactly.

| Fluent surface alias | Official Light | Kiskadee Light | Delta E OK | Official Dark | Kiskadee Dark | Delta E OK |
| --- | --- | --- | ---: | --- | --- | ---: |
| `Neutral/Background/1/Rest` | White `#ffffff` | `n.black.v1` L0 `#ffffff` | `0` | Grey-16 `#262932` | `n.black.v2` D9 `#262a33` | `0.003411` |
| `Neutral/Background/2/Rest` | Grey-98 `#f5faff` | `n.black.v2` L1 `#f9fbff` | `0.006035` | Grey-12 `#1c1f28` | `n.black.v2` D6 `#1d1f28` | `0.001777` |
| `Neutral/Background/3/Rest` | Grey-96 `#f0f5ff` | `n.black.v2` L2 `#f4f6fe` | `0.006273` | Grey-8 `#11141c` | `n.black.v2` D3 `#11131c` | `0.003815` |
| `Neutral/Background/4/Rest` | Grey-94 `#ebf0fc` | `n.black.v2` L3 `#eef2fc` | `0.006822` | Grey-4 `#070a11` | `n.black.v2` D2 `#0b0d15` | `0.016366` |
| `Brand/Background/2/Rest` | Brand-160 `#d9f1ff` | `b.blue.v1` L4 `#e1efff` | `0.010752` | Brand-20 `#001241` | `b.blue.v1` D4 `#0b1929` | `0.056666` |
| `Brand/Background/1/Rest` | Brand-80 `#0064b4` | `b.blue.v1` L50 `#0064b4` | `0` | Brand-70 `#0055a4` | `b.blue.v1` D35 `#005ba4` | `0.017032` |

This mapping is alias-specific. The Blue generated `vivid` reference is
L50/D40, but the official Dark `Brand/Background/1/Rest` maps to D35.
Similarly, the achromatic functional references do not replace the individual
Neutral Background mappings above.

`Neutral/Background/3/Rest` and `Neutral/Background/4/Rest` are distinct
semantic aliases, not distinct primitive color identities. Both belong to the
single Fluent tinted-neutral family `n.black.v2`; their different Card
appearances are expressed by positions within that family. Kiskadee does not
create `n.black.v3` or `n.black.v4` from those alias names.

The complete `n.black.v2` tonal scale and all six inspected sticker-sheet
aliases remain preserved as source evidence, but an alias does not
automatically become another public Card emphasis. In particular,
`Neutral/Background/3/Rest` and `Neutral/Background/4/Rest` are adjacent stops
with no sufficiently distinct Card role. The Card therefore publishes
Background 3 as its stronger neutral Rest surface and keeps Background 4 only
where the upstream component assigns it a concrete state, such as Disabled.
This avoids turning primitive-ramp density into duplicate component options.

Absolute Black is part of Fluent's official Neutral primitive ramp but is not
one of the six surfaces shown by `9738:4934`. Kiskadee may expose it as the
Darker canonical surface through the pure-grayscale `n.black.v1` L100/D0 cap
`#000000`; that use is a **Kiskadee extension**.

## Color And Token Provenance

The Light, Dark, and Darker surface/state matrices below form the closed `component.card` exact
catalog because Fluent selects these aliases independently rather than through one shared family
formula. Physical transparent boundaries and the 15% vivid-context boundary use `cap: light`.

The inspected Card component set uses radius `4` and 1px inside strokes.

### Official Light State Colors

The following Figma colors are source evidence. The L positions and generated
HEX values are the active Kiskadee adaptations.

| Treatment | Rest | Hover | Pressed | Selected | Disabled |
| --- | --- | --- | --- | --- | --- |
| Filled | `#ffffff` -> `n.black.v1` L0 `#ffffff` | `#f0f5ff` -> `n.black.v2` L2 `#f4f6fe` | `#dbe0ec` -> `n.black.v2` L7 `#dce0ed` | `#e6ebf7` -> `n.black.v2` L5 `#e4e9f5` | `#ebf0fc` -> `n.black.v2` L3 `#eef2fc` |
| Filled alt | `#f5faff` -> `n.black.v2` L1 `#f9fbff` | `#ebf0fc` -> `n.black.v2` L3 `#eef2fc` | `#d6dbe7` -> `n.black.v2` L8 `#d6dbe7` | `#e1e6f2` -> `n.black.v2` L6 `#e0e5f1` | `#ebf0fc` -> `n.black.v2` L3 `#eef2fc` |
| Subtle | transparent | `#f0f5ff` -> `n.black.v2` L2 `#f4f6fe` | `#dbe0ec` -> `n.black.v2` L7 `#dce0ed` | `#e6ebf7` -> `n.black.v2` L5 `#e4e9f5` | `#ebf0fc` -> `n.black.v2` L3 `#eef2fc` |

Outline has a transparent background and uses the following stroke sequence:

| State | Official stroke | Kiskadee stroke |
| --- | --- | --- |
| Rest | `#ccd1dd` | `n.black.v2` L10 `#cdd1de` |
| Hover | `#c3c7d3` | `n.black.v2` L12 `#c6cbd7` |
| Pressed | `#afb3bf` | `n.black.v2` L18 `#aeb2be` |
| Selected | `#b9bdc9` | `n.black.v2` L16 `#b6bac6` |
| Disabled | `#dbe0ec` | `n.black.v2` L7 `#dce0ed` |

The official Filled selected state also uses stroke `#b9bdc9`. Filled and
Filled alt use `Shadow 04` at Rest, Pressed, Selected, and Disabled and
`Shadow 08` at Hover and Draggable. The Light Draggable fill remains
`#ffffff`. Outline has no base shadow except while Draggable.

### Official Dark State Colors

The Dark Card states were inspected independently in the Figma component set.
They are not derived by reversing the Light sequence.

| Treatment | Rest | Hover | Pressed | Selected | Disabled |
| --- | --- | --- | --- | --- | --- |
| Filled | `#262932` -> `n.black.v2` D9 `#262a33` | `#393d47` -> `n.black.v2` D20 `#3b3e48` | `#1c1f28` -> `n.black.v2` D6 `#1d1f28` | `#343842` -> `n.black.v2` D16 `#353842` | `#11141c` -> `n.black.v2` D3 `#11131c` |
| Filled alt | `#1c1f28` -> `n.black.v2` D6 `#1d1f28` | `#2f333c` -> `n.black.v2` D12 `#2e313a` | `#11141c` -> `n.black.v2` D3 `#11131c` | `#2b2e37` -> `n.black.v2` D10 `#292c35` | `#11141c` -> `n.black.v2` D3 `#11131c` |
| Subtle | transparent | `#343842` -> `n.black.v2` D16 `#353842` | `#2b2e37` -> `n.black.v2` D10 `#292c35` | `#2f333c` -> `n.black.v2` D12 `#2e313a` | `#11141c` -> `n.black.v2` D3 `#11131c` |

Dark Outline remains transparent and uses:

| State | Official stroke | Kiskadee stroke | Emission decision |
| --- | --- | --- | --- |
| Rest | `#626671` | `n.black.v2` D45 `#656973` | Explicit Rest |
| Hover | `#717580` | `n.black.v2` D50 `#6d717c` | Explicit Hover |
| Pressed | `#676b76` | `n.black.v2` D45 `#656973` | Rest-equal after adaptation; omitted |
| Selected | `#6c707b` | `n.black.v2` D50 `#6d717c` | Explicit Selected |
| Disabled | `#3e424c` | `n.black.v2` D22 `#3e414b` | Explicit Disabled |

Focus is visually Rest-equal in both themes and is omitted from the palette.
The global focus ring remains the accessibility affordance.

### Kiskadee Ambient Surface Adaptation

### Independent static border (2026-09-05)

This user-approved **Kiskadee extension** supersedes the availability restriction in the
historical mapping below, without changing surfaces or interactive border deltas.
Every published combination now provides a Rest border recipe. Non-vivid-producing Cards
reuse their theme's existing Neutral/Primary Lowest border locator. Primary Highest reuses
the approved physical white cap at 15% alpha in both consumed contexts. No new source color
or tonal mapping is introduced.

At that stage, `options.border` defaults were true only for Lowest onSubtle and Primary Highest onVivid.
The map is authored explicitly by segment, theme, context, intent and emphasis for readability;
replacing the former generated boolean map does not change any defaults or source recipes.
All other published defaults are false. Static Card can override the default independently
of shadow. CardAction keeps the previous Rest visibility and all existing state declarations;
the build represents an off Rest with a transparent atomic border class. Transparent RGB
channels are immaterial to paint. The historical onVivid behavior below describes defaults,
not the newly available manual recipes.

The inspected Fluent Card source does not define a complete Card-on-vivid matrix. Kiskadee adds an
explicit `onVivid` input palette so the Card can preserve its own surface identity while adapting
the Rest boundary to the surrounding semantic surface.

| Consumed context | `neutral.low` Card | `primary.highest` Card |
| --- | --- | --- |
| `onSubtle` | Existing source-backed neutral border | Transparent border; the vivid fill provides separation |
| `onVivid` | Transparent border; the light Card provides separation | Absolute white at 15% alpha; the two vivid surfaces need a subtle boundary |

The `onVivid` box recipes intentionally reuse the same Light, Dark, and Darker Card surfaces and
state deltas as `onSubtle`. Context does not turn a white/base Card into a vivid Card or vice versa.
Only the border recipe adapts:

- `primary.highest` uses `cap(primitive.black.v1, light, 15%)`, resolving to
  `#ffffff26` in every theme;
- every other `onVivid` Rest border uses the same physical light cap at 0% alpha;
- Hover, Pressed, Selected, and Disabled border deltas are intentionally un-authored in this
  extension, so the Rest boundary remains active while those states continue to be expressed by
  the existing box-color deltas.

This is a **Kiskadee extension**. The values resolve at schema build time through the approved pure
grayscale primitive. The React runtime does not inspect DOM color or calculate contrast.

## Kiskadee Mapping

The Card component set itself is neutral: the rows are component treatments, not
public Kiskadee intents. Kiskadee does not expose an `outline` Card axis; Card
must be described through `segment`, `intent`, and `emphasis`.

The Fluent Card treatments therefore map to Kiskadee as:

| Fluent Card treatment | Kiskadee bucket | Reason |
| --- | --- | --- |
| Filled | `neutral.low` | White/base Card surface. |
| Filled alt | `neutral.medium` | Light tonal Card surface. |
| Outline | `neutral.low` border behavior | Kiskadee has no `outline` axis; this is the same low/base bucket with the border visible. |
| Subtle | `neutral.lowest` | No own surface at rest. |

This is intentionally lossy for the Filled-vs-Outline split. A Fluent Filled
Card has no visible stroke, while Outline is transparent with a stroke. In the
current Kiskadee Card contract the closest representation is:

- use `neutral.low` for the base/outline family;
- keep the schema border on `neutral.low` so the outline reading is available;
- use `border={false}` on static Card when a raised Filled Card should rely
  on shadow instead of a visible border;
- use `neutral.lowest` for the no-surface/no-border rest treatment.

The complete implemented bucket matrix is:

| Intent and emphasis | Source relationship | Status |
| --- | --- | --- |
| `neutral.lowest` | Subtle | Official adapted |
| `neutral.low` | Filled background with Outline border behavior | Official adapted |
| `neutral.medium` | Filled alt | Official adapted |
| `neutral.high` | `Neutral/Background/3/Rest` | Official adapted surface alias; interaction deltas are Kiskadee extensions |
| `neutral.highest` | Absolute Black, emitted only in Darker | Kiskadee extension |
| `primary.lowest` | Transparent Primary treatment | Kiskadee extension |
| `primary.low` | Base Primary treatment | Kiskadee extension |
| `primary.medium` | `Brand/Background/2/Rest` | Official adapted surface alias; interaction deltas are Kiskadee extensions |
| `primary.high` | Not emitted | Fluent has no distinct Primary surface between its subtle and vivid aliases |
| `primary.highest` | `Brand/Background/1/Rest` | Official adapted vivid/on-vivid surface alias; interaction deltas are Kiskadee extensions |

Primary Card buckets and the canonical Highest state progressions are Kiskadee
semantic surface adaptations. Their colors resolve through documented tonal
positions rather than schema HEX literals. The source-backed Rest aliases
remain distinct from the framework-authored interactive deltas.

Card emphasis is intentionally sparse. `primary.medium` represents the source's
subtle Brand surface and `primary.highest` represents its vivid/on-vivid Brand
surface. Fluent does not provide a distinct intermediate Brand surface with a
comparable role to `neutral.high`, so `primary.high` is omitted instead of
inventing another blue or assigning the vivid surface to a misleading bucket.
Another preset may publish `primary.high` when its source provides a real
intermediate surface.

For Dark and Darker, `primary.medium` intentionally uses D10 `#142d48` instead
of the nearest-neighbor D4 `#0b1929` recorded for
`Brand/Background/2/Rest`. The `muted-darks` D4 match preserves the official
surface lightness but loses too much blue chroma to retain the source's
dark-blue identity in a Card. This visual adaptation was approved for Light,
Dark, and Darker during the KIS-68 review and keeps the state progression local
to the approved `b.blue.v1` asset:

| State | Dark/Darker position | Generated HEX | Status |
| --- | --- | --- | --- |
| Rest | D10 | `#142d48` | Approved Kiskadee visual adaptation |
| Hover | D16 | `#143a61` | Kiskadee extension |
| Pressed | D8 | `#13273e` | Kiskadee extension |
| Selected | D12 | `#153251` | Kiskadee extension |
| Disabled | `n.black.v2` D3 | `#11131c` | Existing shared disabled treatment |

Light and Dark intentionally omit `neutral.highest` rather than exposing
`Neutral/Background/4/Rest` as a near-duplicate of `neutral.high`. Darker adds
`neutral.highest` with the absolute-black `n.black.v1` D0 cap `#000000`, a
visually distinct Kiskadee extension outside the six official sticker-sheet
aliases.

The Card consumes the ambient `surfaceContext`, while intent and emphasis select the Container
Rest surface it uses. The Fluent schema publishes the same base Rest recipes under both input
contexts and uses Card's contextual branch for the boundary adaptation described above.

**Kiskadee extension.** Container opts in to `contentSurfaceContext: { derive: { element: 'e1',
property: 'boxColor' } }` in Microsoft and Teams. Surface Builder classifies the effective Rest
fill once and resolves the ordered `canonicalSurfaces` entries from the same map. Card inherits
the Rest color and classification through `surfaceSource: 'container'`. CardAction derives
Selected, Pending and Disabled contexts from its own effective fill deltas. Transparent fills
inherit the consumed context and missing state deltas keep Rest.

The Light Lowest update supersedes earlier Rest descriptions for Neutral and Primary.
Both default and Teams use the [Container pair](container.md#light-lowest-variants)
in both contexts. With Standard white, Lowest remains distinct from Neutral Medium
on the default Medium canvas. Choose Alt to reveal the host. CardAction preserves all previously authored interaction colors
in both variants. Borders, elevation and the optional Translucency effect are independent.

The catalog marks `neutral.lowest` (opaque Standard) in Light and `neutral.low` in Dark and Darker as subtle
compositing backdrops. All three themes mark `primary.highest` as the vivid compositing backdrop.
These roles select the physical color used to composite translucent fills. The derived
classification compares the resulting fill against white in Light and black in Dark and Darker
using the [same 3:1 rule as Button](button.md#descendant-surface-context-derivation).

In Light, the Microsoft and Teams Primary Highest fills remain `onVivid`. In Dark and Darker,
both `primary.highest` and `primaryComplementary.highest` classify as `onSubtle` in both
segments. For example, Microsoft Primary Highest is `#045091` in Dark (2.56:1 against black)
and `#133d68` in Darker (1.90:1). The migration keeps the fills and reference markers. No
current catalog entry reaches the vivid cutoff in either dark theme, so the global Showcase
**On vivid** control is unavailable there.

Web Builder publishes the ordered catalog and context map in the selected Card palette
resource. React resolves the map and publishes the resulting value through
`SurfaceContextProvider`.

Kiskadee exposes one Card shadow recipe for the root surface. The Fluent preset
emits only Rest as `Shadow 04` (`s:md:1`) and Hover as `Shadow 08`
(`s:lg:1`). Pressed, Focus, and Disabled omit redundant declarations and
inherit Rest through sparse-state semantics. The complete Fluent shadow scale
stays available through `fixedLevels` for Showcase and static Card examples.

## Validation

- The focused Fluent Card schema test passes with the existing five assertions.
- `pnpm --filter @kiskadee/web-builder build` and
  `pnpm --filter @kiskadee/web-builder run build-sync-generate` complete successfully.
- The Hover, Pressed, and Disabled sparse-state audits report no Rest-equal deltas.
- `pnpm --filter @kiskadee/react-components build` and
  `pnpm --filter @kiskadee/showcase build` complete successfully.
- Generated Fluent CSS confirms the Rest matrix: neutral Low is `#cdd1de` on `onSubtle` and
  transparent on `onVivid`; Primary Highest is transparent on `onSubtle` and `#ffffff26` on
  `onVivid`.
- Switching the Showcase to `onVivid` emits no missing-surface-context warning for Card. Desktop
  and 390px mobile checks show no horizontal overflow or framework error overlay.

## Light onVivid Surface Differentiation (2026-09-07)

This user-approved Kiskadee adaptation applies only to Light onVivid Low/Medium surfaces.
The onSubtle Rest and interaction colors retain their previous positions.
The original Fluent aliases remain provenance, not claims of exact matching for this adjustment.
The goal is a visible white -> lightly tinted -> tonal progression on vivid backgrounds,
without changing onSubtle or turning onVivid into another theme. The filled Lowest is Standard at the physical light cap
(`#ffffff`) for both intents; Dark and Darker stay unchanged.

The existing approved primitive assets are reused through `exactColor` with evidence id
`component.card`; the fixed Light positions below are an explicit visual adaptation.
Rest, Hover, Pressed, and Selected move by the same ordinal tone offset within each recipe
(Low +1, Neutral Medium +3, Primary Medium +4). Disabled retains the existing neutral L3,
Focus keeps the shared ring, and no Rest-equal override is introduced.

| Recipe | Approved family | Rest | Hover | Pressed | Selected |
| --- | --- | --- | --- | --- | --- |
| Neutral Low | n.black.v2 | L2 `#f4f6fe` | L4 `#e9edfa` | L9 `#d2d6e2` | L7 `#dce0ed` |
| Neutral Medium | n.black.v2 | L6 `#e0e5f1` | L7 `#dce0ed` | L12 `#c6cbd7` | L10 `#cdd1de` |
| Primary Medium | b.blue.v1 | L8 `#c1deff` | L12 `#a4cfff` | L16 `#85bfff` | L14 `#94c7ff` |

### Medium follow-up (2026-09-07)

User screenshot review requests one darker tonal position for both Medium cards in Light onVivid.
This is a Kiskadee extension using the same approved assets and `exactColor` / `component.card`:
Neutral (`n.black.v2`) moves Rest L6 -> L7 `#dce0ed`; Primary (`b.blue.v1`) moves
Rest L8 -> L9 `#b9daff`. Each interactive state also advances one ordinal scale position:
Neutral Hover L8 `#d6dbe7`, Pressed L14 `#bec2ce`, Selected L12 `#c6cbd7`;
Primary Hover L14 `#94c7ff`, Pressed L18 `#76b7ff`, Selected L16 `#85bfff`.
These values supersede the Medium rows above. Disabled, focus ownership, Low, Lowest,
onSubtle, Dark and Darker remain unchanged. No Rest-equal state override is added.


## Shared Neutral Contours

The shared `global.contours` catalog supplies Card boundaries and Separator lines.
The [current neutral calibration](neutral-surface-calibration.md) supersedes the original
2026-09-07 tinted-neutral mapping. On 2026-09-20 the user approved physical black alpha
contours for Light/onSubtle, allowing the background hue to remain visible through the line.
This is a Kiskadee adaptation; it does not assert upstream Fluent token equivalence.

| Coordinate | Locator | Resolved output |
| --- | --- | --- |
| Light, onSubtle, lowest | physical black cap (L100), 5% | `#0000000d` |
| Light, onSubtle, low | physical black cap (L100), 9.5% | `#00000018` |
| Light, onSubtle, medium | physical black cap (L100), 23% | `#0000003b` |
| Dark/Darker, onSubtle, medium | exact neutral D45 | `#6a6a6a` |
| Dark/Darker, onSubtle, low | physical white cap 12% | `#ffffff1f` |
| All themes, onVivid, medium | physical white cap 15% | `#ffffff26` |
| All themes, onVivid, low | physical white cap 8% | `#ffffff14` |
| Light, onVivid, lowest | physical white cap 8% | `#ffffff14` |

Light neutral Card Rest borders select Low onSubtle and Medium onVivid, independently of
Card fill emphasis. Dark neutral Card Rest borders retain 15% white and Darker retains
10% white. Primary Highest selects the theme's onVivid Medium; other primary borders and
component-specific interaction recipes remain unchanged. Border visibility is unchanged.
The Light Primary Rest refinement below supersedes that historical exception for
non-Highest Primary Cards in onSubtle.

Separator selects each matching shared emphasis. Changing the catalog therefore updates
both Separator and referencing Card borders after artifact generation, without duplicating
paint recipes in either component. Physical endpoints use the existing `primitive.black.v1`
asset and FRF cap locators; no tonal asset or global semantic mapping changes.

Color recipes do not activate borders or shadows. Activation defaults, shadows, and Card
interaction deltas are unchanged; neutral optional borders follow the revised onVivid recipe.

### Translucent Light Primary Card boundary (2026-09-24)

Status: user-authorized Kiskadee calibration trial; visual acceptance remains with the user.
The existing Light Primary Rest outline used the solid segment brand at L50: Microsoft
`#0064b4` and Teams `#5053b2`. That made it substantially stronger than the Light
Neutral Card Rest boundary, which uses physical black at 9.5% alpha. The new shared
`global.contours.profiles.primary.standard` coordinate uses the same approved L50
segment-primary color at 14% alpha: Microsoft `#0064b424`, Teams `#5053b224`.
Over white, the Microsoft result is approximately `#dbe9f4`, close in luminance
contrast to black at 9.5% over white (`#e7e7e7`), while preserving a blue tint.
This is a perceptual starting point, not a claim that Fluent specifies a 14% Card stroke.

Card Primary Lowest, Low, Medium and High in Light/onSubtle reference this coordinate
at Rest. Primary Highest keeps its existing onVivid neutral contour. The onVivid
input context, Dark/Darker, border visibility, shadows, surfaces and interaction
state colors remain unchanged. The global profile is shared data; other components
change only if they explicitly reference it.
The optional Light Primary Separator now references this contour onSubtle; its
onVivid companion is documented in [Separator evidence](separator.md#optional-primary-composition-line-2026-09-24).

### Border visibility by emphasis (2026-12-14)

The approved Kiskadee policy shares Rest visibility across intents for each segment,
theme, consumed context and emphasis. Boundary colors remain intent-specific.
On Light/onSubtle, Neutral and Primary Lowest/Low/Medium/High display their authored
borders, while Primary Highest remains borderless. On Light/onVivid, subtle Cards
remain borderless and Primary Highest displays its white-alpha boundary.
Darker/onVivid Highest now shows the existing Neutral boundary in Microsoft and
Teams, matching Primary visibility. All other visibility choices are preserved.
CardAction shares the Rest decision and retains its interaction deltas for a
later dedicated review. This is a Kiskadee composition policy, not an upstream
Fluent Card border specification.

### Experimental dark neutral Card border (2026-09-07)

User-approved Kiskadee experiment, not an upstream Fluent equivalence between Dark and
onVivid. Neutral Card Rest borders in Dark/Darker, in both surface contexts, reuse
`contour:neutral.standard.light.onVivid.medium`. This existing contour resolves through
`absoluteCap(primitive('black', 'v1'), 'light', 15)`: the physical white endpoint at 15%
alpha (`#ffffff26`). No new primitive asset, tonal position, or global contour change is
introduced. Primary borders, visibility defaults and interactive state deltas are unchanged.
The source is the user's September 7 screenshot review and explicit request to experiment
with the Light/onVivid recipe on dark Cards. Visual acceptance remains pending.


### Darker surface recalibration (2026-09-07)

User-approved Kiskadee adaptation following the screenshot review of the black Showcase
canvas. Darker now has an independent opaque surface recipe instead of inheriting Dark.
This is not an upstream Fluent theme. Light/Dark, borders and shadow recipes are unchanged.
Primary Medium was already opaque; this adjustment introduces no alpha or compositing.

All positions use the existing `component.card` exact-color evidence and approved
`card.neutral` / `card.primary` family mappings on the D track. Neutral Highest Rest and
Neutral Medium Pressed use the physical black cap. No primitive asset changes are needed.

| Intent / emphasis | Rest | Hover | Pressed | Selected | Disabled |
| --- | --- | --- | --- | --- | --- |
| Neutral Lowest / Primary Lowest | neutral D3 | D7 | D2 | D5 | D1 |
| Neutral Low | neutral D2 | D5 | D1 | D4 | D1 |
| Neutral Medium | neutral D1 | D3 | black cap | D2 | not authored |
| Neutral Highest | black cap | neutral D2 | not authored | D1 | D1 |
| Primary Medium | primary D5 | D9 | D3 | D7 | neutral D1 |
| Primary Highest | primary D18 | D22 | D8 | D14 | neutral D1 |

The same surface recipe applies in both consumed contexts. Unpublished emphasis buckets
remain unpublished. Visual acceptance of this darker calibration remains pending.

Generated Rest colors after recalibration: Neutral Lowest / Primary Lowest `#11131c`
(previously `#262a33`), Neutral Low `#0b0d15` (previously `#1d1f28`), Neutral Medium
`#05060d` (previously `#11131c`), Primary Medium `#0e1d2e` (previously `#142d48`),
and Primary Highest `#133d68` (previously `#005ba4`). Neutral Highest stays `#000000`.


### Background source comparison and retention decision (2026-09-07)

Status: user-approved retention of the current backgrounds. This comparison does not
change palettes, the border experiment, or the public component contract.

The Figma node was inspected directly through the Plugin API, including the active mode,
fill opacity, and variable alias chain:

- [Button Dark reference](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9026-2684),
  frame `9026:2684`: `Neutral/Background/1/Rest` (`VariableID:8936:883`), Dark mode
  `8936:72`, aliases `Colors/Neutral/Grey-16` (`VariableID:8947:114613`).
  The resolved solid fill is `#262932`, opacity 100%, with a blue tint.
- [Fluent React dark tokens](https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/alias/darkColor.ts):
  `colorNeutralBackground1` uses Grey-16 `#292929`, an achromatic gray. Background 2 is
  `#1f1f1f`; Background 3 is `#141414`. The corresponding Figma/Web role therefore has
  a confirmed chromatic difference; its cause/version history was not established.
- [WinUI solid theme resources](https://github.com/microsoft/microsoft-ui-xaml/blob/main/controls/dev/CommonStyles/Common_themeresources_any.xaml):
  Dark `SolidBackgroundFillColorBase` is `#202020`, Secondary is `#1c1c1c`, and Tertiary
  is `#282828`. These are different surface roles, not one universal Fluent background.
- [Fluent materials](https://fluent2.microsoft.design/material): Mica is affected by the
  desktop wallpaper when active. A tinted Windows screenshot does not establish a tinted
  solid background token.

| Surface | Color | CIELAB L* from sRGB |
| --- | --- | --- |
| Figma Button Dark frame | `#262932` | 16.64 |
| Kiskadee Dark Neutral Lowest | `#262a33` | 17.02 |
| Kiskadee Dark default canvas, Neutral Low | `#1d1f28` | 11.92 |
| Fluent React Neutral Background 1 | `#292929` | 16.59 |
| WinUI Dark solid base | `#202020` | 12.25 |

The verified Kiskadee Dark surfaces are coherent with the Figma reference within the
custom tonal scale's approximation. Lowest is close to the Figma fill; the default
Showcase canvas deliberately uses the darker Low surface. It is not brighter than the
inspected Figma background and is close in lightness to WinUI's solid base.

Decision: retain the current backgrounds, including the approved darker calibration and
absolute-black Darker default. Keep `card.neutral` mapped through `black.v2`; do not switch
to achromatic `black.v1` merely to match the Web screenshot. Primary Medium/Highest still
use the blue family, and physical black/white endpoints use `black.v1` caps. This conclusion
is scoped to the inspected backgrounds, not a blanket claim of complete preset fidelity.
Future comparisons must distinguish hue from lightness and compare platform, theme,
material and surface role before proposing changes. Default canvas selection remains a
centralized Showcase policy; available surface colors remain preset-owned.


### Moderated dark Primary borders (2026-09-07)

User-approved trial inspired by the official
[Fluent React Dark brand stroke tokens](https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/alias/darkColor.ts).
`colorBrandStroke2` uses Brand-50 (the source's example color is `#004c87`), in contrast
to the stronger Brand-100 `colorBrandStroke1`. This is evidence for a quieter brand border,
not evidence that Fluent Card prescribes these exact Primary recipes.

Kiskadee adapts that intent through the existing approved `card.primary` mapping to
`primitive.blue.v1`, D track, using `exactColor` with evidence ID `component.card`:

| Theme | Previous Rest | Adapted Rest | Generated solid color |
| --- | --- | --- | --- |
| Dark | D35 | D24 | `#0e467b` |
| Darker | D35 | D16 | `#143a61` |

D24 is a moderated candidate inspired by BrandStroke2, not an exact upstream color match.
D16 is a further Kiskadee adaptation for the darker surfaces. Both apply to Primary Lowest
and Medium Rest borders in onSubtle and onVivid. No alpha, new primitive, or global token
change is introduced. Light, surface fills, Neutral borders, Primary Highest's contour,
visibility defaults, and Hover/Pressed/Selected/Disabled recipes remain unchanged.
Visual acceptance of these candidate borders remains pending.


### Darker neutral Card border opacity (2026-09-07)

User requested a quieter neutral Card boundary on Darker's darker surfaces. All published
Neutral Rest borders in Darker now use physical white at 10% alpha (`#ffffff1a`), via
`absoluteCap(primitive('black', 'v1'), 'light', 10)`. This component-local cap supersedes the
15% Light/onVivid contour reuse for Darker only, in both consumed surface contexts.
Dark keeps its 15% contour. Global contours, Primary borders, surface fills, border visibility
and interactive state deltas are unchanged. This is a user-approved Kiskadee adaptation.

The user visually approved the preceding Primary border calibration (Dark D24 / Darker D16);
retain those blue borders. The new Neutral opacity adjustment awaits visual evaluation.


## Content spacing ownership (2026-10-03)

Status: **Kiskadee extension**. Card and CardAction are surfaces without content padding.
The former 16px root padding is removed; consumer Layout composition now supplies interior
spacing. The existing source-backed surface, border, radius and shadow choices remain independent
from the content layout, and no `flush` recipe is needed.

## Subtle neutral interaction refinement — 2026-10-09

Status: user-authorized Kiskadee extension. This supersedes the historical Light
neutral Hover/Pressed mapping above, following feedback that Accordion headers
looked excessively dark while pressed. CardAction and Accordion consume the same
recipe; no Accordion-specific colors are introduced.

For both Light surface contexts, use existing `component.card` exact locators in
`card.neutral` (approved achromatic `primitive.black.v1`):

| Emphasis | Rest (unchanged) | Hover | Pressed |
| --- | --- | --- | --- |
| Lowest | physical light cap Standard / transparent Alternative | L1 `#fbfbfb` | L2 `#f6f6f6` |
| Low | L1 | L2 `#f6f6f6` | L3 `#f2f2f2` |
| Medium | L3 | L4 `#ededed` | L5 `#e9e9e9` |
| High | L5 | L6 | L7 |

The authored progression uses one adjacent tonal step for hover and two for pressed,
with no dependency on other emphasis names. Existing assets and exact locator
provenance are retained. This is deliberate softer feedback, not a claim of exact
upstream Fluent token fidelity. Selected, Disabled, borders, shadows, Primary,
Dark and Darker are unchanged. Final visual acceptance remains user-owned.

The follow-up refinement includes High in the same Light neutral progression: L5
at Rest, L6 on Hover and L7 on Pressed. Both surface contexts inherit this recipe.

## Backdrop blur

**Kiskadee extension.** The approved comparison uses 4, 12 and 24 logical units
for Low, Medium and High on e1 across both segments and all themes. The pilot
pairs active blur with Medium translucency unless overridden. These trial radii
were selected for visual evaluation over the Showcase illustration and do not
claim upstream Fluent material fidelity.
