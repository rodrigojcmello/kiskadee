# Official Preset Authoring Workflow

This workflow defines the dependency order for adding or substantially revising an official
Kiskadee preset. A component schema should not be treated as isolated from the color and surface
contracts that its examples consume.

For surface and boundary paint, use the advisory
[surface and contour composition guidance](surface-and-contour-composition.md).
It guides gradual review across presets without requiring an immediate migration.

## 1. Record Source Evidence

Create or update the preset-wide source evidence before authoring schema values:

```text
packages/presets/docs/design-systems/<preset>/
  source-evidence.md
  colors/
  components/
```

Record the official source, inspected areas, Light and Dark coverage, upstream gaps, and every
Kiskadee adaptation. Component-specific evidence belongs in `components/<component>.md`.

## 2. Generate And Approve Tonal Assets

Resolve official primitive colors through `@kiskadee/tonal-scale` and preserve the reproducible
recipe, generated bundle, diagnostics, and source-to-Kiskadee comparison under the preset evidence
directory.

Generation is not approval. Promote only the reviewed subset needed by the preset. Keep official
source values, generated values, and adaptation distances traceable.

## 3. Promote Layer 1 Primitive Colors

Move approved generated families into the preset's primitive color source. Layer 1 owns complete
tonal families without component meaning.

Do not import documentation JSON into runtime code and do not place literal colors in an official
component schema.

## 4. Define Layer 2 Global Semantics

Map the promoted primitives to system-wide roles such as Primary, Neutral, Positive, Destructive,
and Warning. Resolve every declared segment and theme independently.

At this stage the preset can answer questions such as “which primitive family is Primary?”, but it
still has not defined how a Card or Button uses Primary.

## 5. Define Layer 3 Component Intents

Map global semantics into component-specific roles such as `button.primary`, `button.neutral`, and
`card.neutral`. Layer 3 expresses component meaning; it does not define the surrounding surface or
automatically create component palettes.

## 5a. Classify And Resolve Base Colors

Before authoring palettes in an FRF preset, classify each solid base color:

- use `reference` for a family-relative `subtle`/`vivid` formula;
- use `exact` only for a fixed source decision already registered under an `evidenceId`;
- use `cap` for physical white, black, and their alpha variants, including transparency.

Apply the [theme-of-origin rule](tonal-color-contract.md#theme-of-origin) to every lookup, including physical caps and inputs to derived colors. Verify the destination before a locator becomes a HEX value.

Resolve these locators inside the preset. Do not publish provenance locators into the Schema and do
not bypass the strict resolver with literals or direct tonal lookup helpers.

## 6. Publish Canonical Surfaces

Before documenting components on preset-owned backgrounds, define continuous Rest surfaces through
Container and bounded presentations through Card:

1. Author the required Container Rest surfaces under
   `components.container.elements.e1.palettes[segment][theme].onSubtle.standard.boxColor` and matching
   supported contextual branches. Author `components.container.contentSurfaceContext` as a map
   or a derivation from `e1.boxColor`.
2. Set `components.card.surfaceSource: 'container'` and author Card borders, geometry, effects and
   interactive color deltas. Every Card surface must resolve to a Container Rest at the same
   coordinate. A Card linked to a derived Container receives its Rest context and derives the
   context for state-specific fills in CardAction.
3. Declare the recommended order through
   `components.container.options.canonicalSurfaces[segment][theme]`. Assign each entry a
   `contentSurfaceContext` in the manual form. In the derived form, the build classifies the
   referenced Rest surface and the preset marks the two compositing backdrops with `referenceFor`.
4. Include a resolved `onSubtle` entry. For demonstrations that need a vivid Primary canvas,
   include a suitable Primary entry that resolves to `onVivid`.

The canonical catalog resolves its surface swatches from the Container `onSubtle.standard` Rest branch via
the resolved Card recipe. At runtime, Card consumes its explicit or inherited `surfaceContext` and
selects the matching Card palette. The runtime `contentSurfaceContext` map tells descendants which
palette context to select; the matching field in `canonicalSurfaces` documents the catalog entry
and does not replace that map.

Core validates Card-to-Container and catalog references. Surface Builder resolves them in the
portable `generated/surface-contexts.json` beside the preset schema. Regenerate it with
`pnpm --filter @kiskadee/surface-builder build` and version it with its source. Web Builder then publishes scoped Container
and self-contained Card palette resources. Their resolved catalogs support Showcase selection.

Card is not a universal prerequisite for compiling another component. It becomes a delivery
prerequisite when the component's documentation or composition needs a preset-owned surrounding
surface. If an upstream design system has no formal Card component, document the surface adaptation
as a Kiskadee extension.

## 7. Author Component Surface Contexts

For each component, author the palettes it can render on the surrounding surfaces:

- `onSubtle` is required for every declared segment and theme;
- `onVivid` is optional;
- each authored surface context contains a required `standard` palette and optional `alternative`;
- when `onVivid` exists, its Standard palette must cover the same color-property, intent, and
  emphasis pairs as `onSubtle.standard`;
- unsupported `onVivid` must remain unsupported and must never fall back silently to `onSubtle`.

The canonical component palette path is
`segment -> theme -> surfaceContext -> colorVariant -> colorProperty -> intent -> emphasis -> state`.
The portable pre-build derives output per painted region from this coordinate. A region layered over another may additionally depend on the parent paint recipe. Retain a manual declaration only where the authored form requires it or where indeterminate paint needs the previous output. The generated region maps also include the color-variant level. Alternative
is sparse at property/intent/emphasis boundaries: an omitted leaf inherits the whole Standard
state map, while an authored leaf owns all states. Missing states retain that leaf's Rest.
Do not copy Neutral or another unchanged leaf solely to advertise an Alternative capability.
Button and Container can declare a source of build-time derivation for every available theme or
supply an authored map directly. See the [published handoff](../../../web-builder/docs/definitions/component-resources.md#palette-surface-configuration)
and the [Fluent example](../design-systems/fluent-2-microsoft/components/button.md#descendant-surface-context-derivation)
for the supported policy and its canonical reference surfaces.
Separator profiles share this palette grammar. Foreground profiles also carry the variant below
Surface Context, with inheritance by whole emphasis/state map; their Standard/Deep profile axis
remains independent. Contour catalogs retain their existing coordinate grammar.
Card uses one `options.border` boolean per segment, theme, consumed context and emphasis.

The surrounding canvas and the component treatment are independent contracts:

```text
Container Rest surface, selected directly or through Card
  -> supplies the actual background color

Component onVivid palette
  -> supplies the component colors that remain legible on that background
```

A preset needs both contracts for a complete vivid composition. A Container/Card surface without a matching
component `onVivid` palette produces an unsupported component context. A component `onVivid`
palette without a canonical Card surface can render on a host-provided background, but the Showcase
has no preset-authored canonical canvas to display.

## 8. Build And Inspect Artifacts

After schema authoring, inspect the generated outputs instead of assuming that a successful build
proves the composition:

- `manifest.json` must announce the intended component surface contexts;
- `components/container.kiskadee.json` must exist for Container surfaces;
- `components/card.kiskadee.json` must exist when canonical Card surfaces are declared;
- Card canonical entries must contain resolved Rest colors in authored order;
- component class maps use `c.<surfaceContext>.<colorVariant>`, with context `s`/`v` and
  variant `s`/`a`; `c.v.a` selects Alternative on a vivid surface when authored;
- every declared segment and theme must have the intended artifacts.

## 9. Validate In The Showcase

Validate at least:

- canonical subtle and vivid backgrounds;
- component `onSubtle` and `onVivid` treatments as separate capabilities;
- Light and Dark independently;
- Rest, Hover, Pressed, Focus, Selected, and Disabled according to the authored state contract;
- no transparent or host-default background where a canonical surface is expected;
- unsupported contexts are reported rather than visually approximated.

The Showcase is a consumer and validator. It must not invent missing preset colors, infer contrast
from luminance, or repair an incomplete Card or component schema.

## Delivery Gate

A component intended for both subtle and vivid documentation is complete only when this chain is
present:

```text
source evidence
  -> approved tonal asset
  -> Layer 1 primitive
  -> Layer 2 global semantic
  -> Layer 3 component intent
  -> Card canonical surface
  -> component onSubtle/onVivid palettes
  -> generated artifacts
  -> rendered Showcase validation
```

## Validation policy

Follow [Preset validation and testing](testing.md): validate shared contracts across presets,
test executable mechanisms with controlled inputs, and keep visual choices out of unit snapshots.
