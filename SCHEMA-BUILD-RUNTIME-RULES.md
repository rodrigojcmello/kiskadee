# Schema, Build Artifacts, and Runtime Rules

This document defines practical ownership rules that already exist in Kiskadee architecture, but were not explicit enough.

Cross-project authority and handoffs are defined canonically in
[Project governance and responsibility](docs/definitions/project-governance.md). This document
refines the Schema, Web artifact, and runtime-execution parts of that contract.

## 1) Architectural intent

Kiskadee optimizes for two goals at the same time:

- flexibility: design systems can change by segment, theme, semantic intent, emphasis, and state;
- performance: most visual work is precompiled into CSS/JSON artifacts, leaving runtime focused on composition and behavior.

## 2) Canonical data flow (Web)

1. `schema` (core contracts + preset instances) defines visual semantics.
2. `web-builder` compiles schema into artifacts.
3. artifacts are consumed by runtime/components/showcase.
4. runtime maps current props/state to already-generated classes.

Practical chain:

- `packages/core` -> contracts
- `packages/presets` -> DS-specific schema values
- `packages/web-builder` -> `*.css` + `*.json`
- `packages/fonts` -> optional online font providers + preset integrations
- `packages/components` + `packages/showcase` -> consume artifacts

## 3) What belongs in schema

### 3.0 Architectural rule records

Use this document for durable structural rules that should outlive a single implementation.

Rule records should include:

- context: where the rule applies;
- decision: the invariant;
- reason: why the invariant exists;
- consequence: what code/build/runtime should do because of it.

### 3.1 Schema elements

Use schema `elements` for tokenizable visual values that may vary by design system and/or context.
The exact location is defined by each component topology: some components use top-level
`components.<name>.elements`, while variant-driven components use
`components.<name>.variants.<variantName>.elements`, and when a variant has named modes,
`components.<name>.variants.<variantName>.modes.<modeName>.elements`.

Examples:

- color palettes (`boxColor`, `textColor`, `borderColor`)
- scalable dimensions (`padding`, `textSize`, `boxHeight`, `borderWidth`)
- static decorations (`borderStyle`, `textWeight`)
- optional visual effects (`shadow`, `activationFeedback`, stateful radius effects)

Rule:

- If it can vary by segment/theme/intent/emphasis/state, it belongs in schema elements.

Library-owned bounded transition recipes are governed by
[Transition speeds](docs/definitions/transition-speeds.md). Their executable timing belongs
to platform components, not preset Schema. This exception does not move appearance tokens
or existing effects into runtime.

### 3.1.1 Component topology: `elements` vs `variants`

Context:

- Some components have one stable visual topology, while others are variant-driven families whose
  variants have different structural needs.
- `button` has one stable topology.
- `tabs` is a variant-driven family (`line`, `box`, `segmented`, `dot`, `bridge`).
- `textField` is a variant-driven family (`standard`, `floating`).

Decision:

- Component topology is fixed per component contract.
- `components.button` must declare top-level `elements`.
- `components.tabs` must declare `variants`; top-level `elements` is not valid.
- `components.textField` must declare `variants`; top-level `elements` is not valid.
- Variant-driven components put tokenizable visual values under
  `components.<name>.variants.<variantName>.elements`, or under
  `components.<name>.variants.<variantName>.modes.<modeName>.elements` when that variant exposes
  named modes.
- Top-level `options` may still exist on a variant-driven component as shared runtime defaults, but
  top-level `elements` must not be used as shared/base styling.

Reason:

- There is no implicit inheritance or merge between top-level `elements` and variant-owned element
  branches such as `variants.<name>.elements` or `variants.<name>.modes.<mode>.elements`.
- Keeping the two shapes mutually exclusive avoids silent build ambiguity, where shared-looking
  top-level element values could be interpreted as base defaults by one layer and ignored by
- Variant structures are not interchangeable. For example, Tabs `line` and `box`, or TextField
  `standard` and `floating`, need independent element contracts and runtime class-map branches.

Consequence:

- The core contracts reject top-level `components.tabs.elements` and
  `components.textField.elements`.
- Web artifacts use a direct element map for Button and variant-indexed maps for Tabs/TextField.
- Tabs/TextField runtime should resolve classes only from the active variant branch.
- If shared values across variants become necessary, model them explicitly in preset factories or
  introduce a dedicated contract before relying on implicit schema inheritance.

### 3.1.2 Element `name`

Context:

- Schema element keys such as `e1`, `e2`, and `e3` are stable technical slot identifiers.
- Those short keys are intentionally compact for artifacts and runtime APIs, but they are hard to
  read when authoring preset schemas by hand.

Decision:

- Every declared schema element must include a human-readable `name`.
- Put `name` as the first property inside the element object.
- Keep the technical key stable even when the readable name explains the layer.
- Use short, component-local names such as `track`, `thumb`, `label`, `control`, or
  `button-text`.

Reason:

- The schema should remain readable without requiring comments beside every `e<n>` key.
- Comments drift away from the validated contract; `name` stays in the schema object and is checked
  by the component contract.
- The readable name is metadata for humans and tooling. It must not be used to replace the stable
  `e<n>` key in generated class maps or runtime state projection APIs.

Consequence:

- Component element contracts require `name` whenever an element object is declared.
- A non-visual but meaningful schema element should still be represented as `name` only.
- Web-builder style generation continues to use the `e<n>` key as the artifact identity.

An `e<n>` key identifies component authorship and an artifact entry; it does not require a
one-to-one correspondence with rendered nodes. The component contract declares the mapping and
which recipe responsibilities are substituted. See
[Alternate element recipes for one rendered part](./docs/definitions/composition-strategies.md#alternate-element-recipes-for-one-rendered-part).

### 3.1.3 Activation feedback ownership

Context:

- Activation feedback is shared across components, but each component may need a different default
  profile, origin, paint, layer, tone mapping, or profile size.
- For example, Button commonly uses `ripple` with pointer origin, while Switch commonly uses `halo`
  with center origin.

Decision:

- `global.effects.activationFeedback` defines the shared library: reusable profiles, motion defaults,
  and theme token buckets.
- `components.<name>.effects.activationFeedback` defines the component's default recipe.
- `effects.activationFeedback: true` on an element is compatibility-only and should not be used by
  new presets.
- `profiles` merge deeply by profile, so a component can override only `profiles.halo.size` without
  replacing other global profiles.
- Feedback tone (`subtle` or `vivid`) is selected through `visual.tone`, optionally by component
  emphasis. Component structural Sass must not hardcode semantic feedback colors or opacities.

Reason:

- Runtime components should execute resolved effect configuration instead of hardcoding component
  assumptions such as "Switch low means vivid" or "Switch always uses halo".

Consequence:

- Web-builder resolves activation feedback as `global -> component -> element compatibility`.
- Runtime adapters provide host refs and event/cancel behavior; schema decides profile, origin,
  paint, layer, size, and tone.

### 3.1.4 TextField width ownership

Context:

- TextField is an editable form control whose useful width depends on the surrounding form,
  expected value, grid, breakpoint, and consumer layout.
- Unlike Button, TextField content is often empty at rest, so its own label or value is not a
  reliable sizing source.
- The React TextField structural CSS already makes root, control, and input fill the available
  inline size of the parent container.

Decision:

- TextField width is owned by the parent layout container.
- TextField root elements must not declare `scales.boxWidth`.
- Do not add a TextField-specific runtime width mode unless there is concrete product evidence that
  container-owned sizing is insufficient.

Reason:

- A schema-emitted root width is always-on once generated and conflicts with the structural contract
  that TextField fills its container.
- A minimum or preferred width cannot be safely inferred by the component because field semantics
  such as email, zip code, address, search, and URL have different expected widths.
- Keeping width in the parent preserves responsive layout control without expanding the TextField
  runtime API.

Consequence:

- Presets should size TextFields by composing them inside form/grid wrappers, not by emitting
  `boxWidth` on TextField `e1`.
- Web artifacts should not include TextField root width classes.
- Showcase examples that need bounded fields must constrain their example blocks or wrappers.

### 3.1.5 Surface context ownership

Context:

- A component can appear on the theme's ordinary surface or on a locally strong surface such as a
  brand fill, without changing the global Light, Dark, or Darker theme.
- Emphasis describes the component's prominence. It must not be overloaded to mean that the same
  component is rendered over a different surrounding surface.

Decision:

- Component palettes include the orthogonal `surfaceContext` axis with `onSubtle` and `onVivid`.
- The canonical palette path is
  `segment -> theme -> surfaceContext -> colorVariant -> color property -> intent -> emphasis -> state`.
- `onSubtle` is required for every declared segment/theme palette. `onVivid` is optional.
  Each declared context requires `standard`; its Standard property/intent/emphasis coverage must
  match the other context. `alternative` is optional and has no cross-context parity requirement.
- Missing Alternative leaves inherit Standard. A leaf is the complete state map at
  property/intent/emphasis, or the direct state map of a color property. An authored Alternative
  leaf replaces that whole map: Standard Hover/Pressed/Selected do not leak into it.
  Core owns the pure build-safe inheritance helpers; builders materialize effective recipes before
  conversion. See [Shared color variants](packages/core/docs/definitions/color-variants.md).
- `onVivid` is selected explicitly by the visual component. It is not inferred from theme,
  background color, contrast, DOM ancestry, or runtime color measurement.
- p-react resolves an explicit `surfaceContext` prop first, then the nearest
  `SurfaceContextProvider`, then the `onSubtle` portability default. Components that create a
  semantic descendant surface resolve the effective recipe for each painted region and publish its
  generated result through the Provider covering that region.
- Surface Builder writes region maps and any indeterminate paint coordinates to one revision-bound
  `generated/surface-contexts.json` (v2) per preset. Web Builder publishes the selected segment and
  theme in the v5 palette descriptor. Consult [Surface Builder](packages/surface-builder/README.md)
  for the classification rule and [Web resources](packages/web-builder/docs/definitions/component-resources.md) for encoding.
- `contentSurfaceContext` uses the same context/variant axes and whole-state-map inheritance.
  Button normalizes qualified system intents such as `primary-alt` to semantic `primary` and
  `alternative`, while plain intents select `standard`. External `brand.*` names are normalized
  first and keep their namespace. Body, selection projections, connected groups and descendant
  context follow the effective intent and variant. Indicators retain Standard paint at the effective
  semantic intent, emphasis and ambient context. No extra paint anatomy is introduced.
- `on-primary` and similar design-system terms are documented source relationships that map to
  `onVivid`; they are not additional Kiskadee intents, themes, or emphasis levels.

Reason:

- `onSubtle` and `onVivid` components must coexist in the same page and even in the same local region.
- Keeping the axis independent preserves the meaning of intent and emphasis while allowing every
  supported appearance to adapt to a strong surrounding surface.
- Precompiling both contexts keeps platform artifacts deterministic and avoids runtime color logic.

Consequence:

- Web artifacts keep one file per segment/theme and publish separate compact color buckets for
  `onSubtle` and `onVivid` inside that file. Colors, Card borders and connected frame omissions
  nest the color-variant bucket (`s` Standard, `a` Alternative) below the context bucket.
- Omitted `surfaceContext` resolves to `onSubtle`. An explicitly requested unsupported `onVivid`
  context must not silently fall back to `onSubtle`.
- Theme and surface-context controls remain independent in inspection tools and consumer APIs.
- Provider inheritance carries the published semantic context recursively. Automatic color, contrast,
  luminance, or DOM-based surface detection remains forbidden.

### 3.1.6 External brand intent ownership

Context:

- Third-party brand colors are useful for narrow actions such as authentication or social sharing,
  but they are not part of a design system's primitive, semantic, or component color layers.
- A branded Button still needs the preset's emphasis, state, theme, and surface-context grammar.

Decision:

- Preset schemas author only their closed set of system intents.
- External Button intents use the qualified namespace `brand.<id>` and are projected at build time
  from portable brand tonal assets.
- Public Button consumers may select either a system intent or `brand.<id>`, while preset schema
  contracts continue to reject external intents.
- Qualified role parsing preserves the complete brand ID in `button.brand.<id>`. A final role
  segment is interpreted as paint only when it is exactly `solid` or `gradient`.
- A brand ID replaces only the color-family input. It does not introduce `kind`, `action`,
  `variant`, or `filled` axes and does not replace emphasis or surface context.
- The preset owns the component projection formula. The brand package owns seed identity,
  provenance, content polarity, functional references, and pack membership.
- Brand tonal assets never enter preset `colors.json`, the three color layers, or normal palette
  CSS.

Reason:

- Keeping brand identity external prevents every preset from duplicating the same third-party
  colors and avoids loading rarely used brands throughout an application.
- Reusing the preset formula preserves component behavior while keeping the official brand seed
  independent from the preset Primary color.
- A closed preset-authoring intent set prevents external resources from silently becoming part of
  the canonical design-system contract.

Consequence:

- `@kiskadee/tonal-scale/standalone` generates one portable Light/Dark family per official seed.
- `@kiskadee/brands` publishes definitions, packs, and standalone tonal assets.
- A preset projector converts those assets into `brand.*` component palettes without mutating the
  preset schema.
- A preset module declares that optional build capability through `buildExtensions.brandPacks`.
  Generic builders discover the declaration from the already-loaded preset module; they must not
  identify presets by metadata or import a concrete preset projector.
- The Web Builder emits optional pack artifacts, and consumers load them only through an explicit
  resource boundary.
- Missing packs, unsupported components, and branded intents outside a compatible boundary must
  fail visibly; they never fall back to a system intent.

### 3.1.7 Shared neutral separator recipes

Context:

- Neutral dividing lines recur as standalone content and inside components such as Dropdown.
- Their thickness and color belong to design-system identity, while orientation and surrounding
  space depend on the owning layout.

Decision:

- `global.separators.profiles` owns reusable neutral recipes containing `scales.boxWidth` and a
  Rest-only `palettes.boxColor.neutral.medium` value. Colors may reference the optional
  [shared contour catalog](docs/definitions/contour-profiles.md); width remains owned by the
  separator recipe. Contour references are resolved before Style Keys and metadata publication.
- A participating element references a profile through `separator`, using the same size and
  breakpoint grammar as `typography` and `iconSize`.
- Separator recipes contain no orientation, margin, padding, inset, intent, or public emphasis.
- Stateful, colored, or component-specific dividers remain local to their owning component and do
  not consume the shared neutral recipe.

Reason:

- One build-time recipe prevents neutral dividers from drifting without forcing every visual seam
  to become the public Separator component.
- Keeping spacing and orientation outside the recipe lets horizontal and vertical structures share
  one thickness value without mixing layout with visual identity.

Consequence:

- The Web Builder expands `separator` into existing atomic `boxWidth` and `boxColor` style keys.
- Participating Web slots explicitly emit `boxWidth` as `--k-bxw`; structural CSS interprets that
  token as block size or inline size according to orientation.
- No separator bucket, selector family, artifact, provider, hook, or browser lookup is introduced.
- Internal component dividers share the recipe data and atomic utilities, not the standalone
  Separator component's DOM or class map.

### 3.1.8 Element height reference

The [Core element height reference contract](packages/core/docs/definitions/element-height-reference.md)
defines optional `scales._boxHeight` inspection metadata on Button `e1` (horizontal) and `e8`
(stacked).
Presets author the expected height; Web Builder publishes it in the component's `inspection`
metadata without generating styles or expanding size support. Platform components retain their
existing layout, while Showcase can compare this reference with the rendered border box.

### 3.2 `components.<name>.options`

Use `options` for component-specific behavior/structure defaults that are not a DS color/scale token.

Examples:

- `tabs.options.indicatorPosition`
- `tabs.options.indicatorShape`

Rule:

- `options` values should map to structural behavior/classes at runtime (usually structural Sass selectors + small runtime branching).
- Resolve supported options per field in [precedence order](docs/definitions/composition-strategies.md#preset-defaults-and-instance-overrides).
  Preserve explicit booleans in metadata, including `false`. A boolean can control
  the presence of a node without rewriting its CSS.

### 3.2.1 Variant defaults vs variant-local options

Context:

- Variant-driven components may expose a recommended default variant for DS consumers.
- Variant-specific options may still exist for rules that only apply inside one variant branch.

Decision:

- `components.<name>.options.variant` is the place for the design system's recommended default variant.
- `components.<name>.variants.<variantName>.options` must not repeat the `variant` name.
- Inside a variant branch, the variant key itself is the source of truth for that branch identity.

Reason:

- Repeating `variant: "standard"` inside `variants.standard`, or `variant: "bridge"` inside
  `variants.bridge`, adds no new information and creates noisy artifacts.
- Keeping the default variant only at the component root makes it easier for tooling and
  convenience consumers to answer "which variant does this DS recommend?" from one place.

Consequence:

- Component metadata artifacts may expose `components.<name>.options.variant`-equivalent data as
  descriptive DS metadata.
- Variant-local `options` should contain only additional settings that are meaningful within that
  branch (for example Tabs `indicatorShape`, `separator`, `lowerCurve`).
- TextField now uses variant-local `options.mode` as the default named presentation for a given
  variant branch (for example `standard -> outline`, `floating -> notched`).

#### Tabs option contract

When a preset declares Tabs, [Core](packages/core/src/components/tabs.contract.zod.ts)
requires at least one published branch and checks that an explicit recommendation
names one of them. Both `density` and the optional `variant` belong at the component
root. Local `options` can set `tabWidth` on every branch. The remaining accepted
[options](packages/core/src/components/tabs.options.zod.ts) depend on the variant.

| Variant | Optional `indicatorShape` values | Other local options |
| --- | --- | --- |
| `line` | `square`, `rounded`, `roundedClip` | `indicatorPosition`, `indicatorWidth` |
| `dot` | `dot` | `indicatorPosition` |
| `box` | `square`, `rounded`, `pill` | `separator` |
| `segmented` | `segmented` | `separator` |
| `bridge` | `bridge` | `lowerCurve` |

Root options accompanying a recommendation must also fit that variant. When an
explicit consumer selects another branch, it can use only compatible root defaults.
An optional fixed shape in the preset does not imply that consumers can change it.

[Tabs element validation](packages/core/src/components/tabs.values.zod.ts) accepts
finite scale numbers or sparse size maps with numeric or breakpoint-specific values.
Unknown scale keys and malformed effect structures fail contract validation. This
validates the existing effect types independently of platform rendering support.

See [Web publication](packages/web-builder/docs/definitions/component-resources.md#tabs-options)
and the [React guide](packages/components/react/src/components/Tabs/Tabs.GUIDE.md#shared-configuration).

### 3.2.2 `variant` vs `mode`

Context:

- As the system grows, some components need two levels of named presentation decisions:
  a primary public family and a secondary named style inside that family.
- `TextField` is the current reference case:
  - primary families: `standard`, `floating`
  - secondary standard presentations: `outline`, `underline`, `borderless`
  - secondary floating presentations: `notched`, `inside`
- Future components may face the same pattern, where the second level is too important to be left
  unnamed, but too small to justify promoting every choice into a top-level variant.

Decision:

- Use `variant` for the primary public family of a component.
- Use `mode` for the secondary named presentation inside a variant.
- Do not use `sub-variant` as the canonical term in docs or APIs.
- A mode may be implemented by structural Sass, by small local runtime branching, or by both.
- A mode does not need to become a top-level variant only because its implementation uses slightly
  different structure or positioning rules.

Reason:

- The main distinction is conceptual, not whether the DOM or CSS changes a little.
- Promoting every small presentation difference into a top-level variant creates a noisy API and
  weakens the meaning of `variant`.
- Hiding every meaningful secondary presentation as an unnamed internal trick makes the system hard
  to reason about and hard to scale across dozens of components.
- `mode` gives the system a stable second-level term for named, documented presentations without
  forcing premature schema explosion.
- This is acceptable as long as the complexity stays local, small, and readable inside the
  component/runtime/structural Sass that owns the mode.

Rule:

- A choice should be a `variant` when it defines the primary public family or mental model of the
  component.
- A choice should be a `mode` when it is a named presentation inside a variant and we want it to
  be stable, documented, and reusable.
- A choice should remain implicit styling freedom when naming it would add more ceremony than
  clarity.
- Do not create a new top-level variant only to encode a tiny positional difference that the local
  component can absorb cleanly.
- If supporting a mode would require special-case build extraction, hidden schema semantics, or
  hard-to-follow runtime branching, re-evaluate whether that mode should instead become more
  explicit in the contract.

Consequence:

- Components may have a small amount of mode-specific structural Sass or runtime logic without that
  automatically implying a new top-level variant.
- When evaluating future components, the first question is not "did the structure change?" but
  "is this a primary family (`variant`), a named secondary presentation (`mode`), or just styling
  freedom?".
- `TextField` remains modeled as two real variants (`standard`, `floating`).

### 3.2.3 Canonical Card surface catalogs

Context:

- A preset may expose several Card surfaces, but not every valid Card intent/emphasis pair is a
  recommended surrounding surface.
- Consumers need the preset-authored order and need to know which surface context descendant
  components should use without inferring it from color or luminance.

Decision:

- `components.container.options.canonicalSurfaces[segment][theme]` declares an ordered list of
  references to Container `e1` Rest fills in `onSubtle.standard.boxColor`. Each entry has an
  author-selected intent and emphasis and may mark a compositing backdrop with `referenceFor`.
- A manual Container declares the catalog entry's `contentSurfaceContext`. A derived Container
  supplies it from its computed Rest map. Both forms keep the catalog and propagation map as
  separate outputs.
- Card uses the Container Rest color and context when `surfaceSource: 'container'` is set.
  CardAction derives the context of its effective fill deltas when linked to a derived Container.
  p-react Card and CardAction consume the published map and pass its resolved value to descendants.
- Surface Builder resolves each reference and its `rest` color. Web Builder publishes the
  Card-compatible catalog entries in the selected Card palette descriptors.
- Artifact consumers must preserve the authored order and must not reconstruct the list from
  palette density, luminance, or hardcoded intent/emphasis roles.

Reason:

- The schema remains the preset-owned source of truth while colors remain in the palette taxonomy.
- The generated artifact gives platform consumers a deterministic, already-resolved catalog.
- The published map keeps surface measurement in the pre-build and runtime resolution semantic.

Consequence:

- Manual Containers can omit `canonicalSurfaces`. For derived Containers, the catalog supplies
  both required opaque compositing references per participating segment and theme.
- A declared reference that lacks a solid `boxColor.<intent>.<emphasis>.rest` fails the build.
- A Card can still propagate `contentSurfaceContext` when it is not listed in the canonical catalog;
  the catalog controls recommendation and ordering, not runtime eligibility.
- Background-selection tools may offer arbitrary diagnostic colors separately, but those colors
  are not part of the canonical Card contract.
- `TextField.standard` may expose named modes such as `outline`, `underline`, and `borderless`.
- `TextField.floating` may expose named modes such as `notched` and `inside`.
- Those named presentations should be described and evaluated as modes, not as extra top-level
  variants by default.

### 3.3 `global`

Use `global` only for cross-component defaults/shared system behavior.

Examples:

- `global.radius`
- `global.effects.activationFeedback`
- global font stacks/focus tokens

Rule:

- If a value is shared by multiple components, use `global`.
- If a value is specific to one component, keep it in `components.<name>.options` or
  `components.<name>.effects`, depending on whether it is behavior/structure or an effect recipe.

### 3.3.1 Font recommendation vs resource ownership

Context:

- A preset's typography is part of its design-system recommendation, but font availability and
  online delivery have separate platform, privacy, and reliability concerns.
- Applications may prefer a Kiskadee-curated online source or supply the same family themselves.
- Registering many available families must not request every font or add them to an application's
  initial browser transfer.

Decision:

- `global.fonts` owns only serializable family stacks and semantic role selection.
- `@kiskadee/fonts` owns optional online provider adapters and preset-specific runtime descriptors.
- Kiskadee does not redistribute font binaries; local and corporate resources belong to the host.
- Preset schemas never import font resources or contain URLs, file paths, packages, or callbacks.
- Online integrations use explicit package subpaths. A dedicated lightweight catalog may expose
  metadata and lazy loaders, but reading it must not import or prepare every family descriptor.
- Registering a managed descriptor is inert. Only selecting its family may execute `prepare`.
- Official online sources must have documented public Web availability and free use; Google Fonts
  is the initial provider, not a permanent provider restriction.
- Showcase consumes the same public online integrations as any other application.

Reason:

- This preserves platform-neutral presets while centralizing reusable delivery adapters.
- Explicit subpaths let one package scale to many preset families without coupling their browser
  request graphs.
- Separating recommendation from availability preserves Kiskadee's performance-first model.

Consequence:

- Consumers may register a managed online integration or provide a family through native CSS,
  `@font-face`, packages, or framework tooling.
- Applications remain free to host or replace any font without modifying the preset or registering
  an online adapter.
- Importing and registering several descriptors remains network-inert; only selected adapters may
  cause browser requests.
- A preparation result may explain which local or online family satisfied an integration policy;
  it must not be presented as a per-glyph rendered-font inspection.

### 3.3.2 Shared typography profiles

Context:

- Text recipes recur across component slots, but authoring font family, weight, size, and line
  height independently in every element makes consistency difficult to preserve.
- Font-family availability and role selection are already separate from component styling.
- Browser code should continue composing generated classes instead of resolving design tokens.

Decision:

- `global.typography.profiles` owns complete preset-local typography recipes.
- A recipe selects a semantic font role and weight under `decorations`, and size, line height, and
  optional letter spacing under `scales`.
- Textual component elements reference profiles through a scale-aware `typography` map.
- A slot using `typography` must not also author `textFont`, `textWeight`, `textSize`, `textHeight`,
  or `textLetterSpacing` inline.
- Strong appearances are independent complete profiles, not runtime weight axes. Official preset
  catalogs do not publish `stronger` profiles in the current normalized vocabulary.
- Exact duplicate recipes are invalid within one preset. Equal metrics remain valid when font role,
  weight, or tracking presence differs.
- Profiles must not use `compact` or `relaxed` variants solely to preserve component geometry.
- Responsive profile changes may alter metrics but must preserve the font role and weight within
  the responsive sequence.
- Interaction states never select typography profiles.

Reason:

- The preset remains the source of truth for a coherent text scale without coupling visual recipes
  to HTML semantics or font delivery.
- Complete recipes prevent accidental partial combinations and keep weight changes deliberate.
- Build-time expansion preserves atomic CSS reuse and adds no browser lookup or provider.

Consequence:

- The Web Builder expands profile references into the existing `d` and `s` class-map buckets.
- Family and weight are hoisted to `d` only when invariant across every scale of the slot; metrics
  remain in `s`.
- `typography.kiskadee.json` is a lazy descriptive artifact for inspection. Each profile records
  the compact bucket key used by standalone `Text`.
- `global.kiskadee.json` carries only `classMap.text.e1.t`, which maps compact profile keys to the
  existing atomic utilities. It does not duplicate profile definitions, author-facing IDs, or
  usage metadata.
- Standalone `Text` resolves that `t` bucket directly. It does not reinterpret a profile as scale,
  create a profile-specific selector, or request `typography.kiskadee.json`.
- Component `scale` remains the complete public visual choice; components do not gain local
  typography override props in this contract.
- Font preparation remains driven only by selected font families, never by a profile.
- Component elements own padding, gap, margin, alignment, and height. Geometry may adapt to a
  shared profile, but it must not recreate a removed line-height through compensating padding.

### 3.3.3 Shared foreground profiles

Context:

- Repeated text colors need preset-owned identities just as repeated text metrics need typography
  profiles.
- Foreground strength depends on the consumed Surface Context, but profile resolution must remain a
  build concern rather than a browser token lookup.
- Standalone Text needs independent typography and color channels.

Decision:

- `global.foregrounds.profiles` is organized by color family. Every family owns a required complete
  `standard` recipe. Only chromatic families may publish an independent complete `deep` recipe;
  Neutral supports Standard only.
- Every profile theme publishes `onSubtle.standard` with exactly `high`, `medium`, `low`, and
  `lowest`; optional `onVivid.standard` has the same complete emphasis coverage. Each context may
  author sparse `alternative` emphasis leaves, inheriting omitted whole leaves from Standard. Every strength
  requires `rest` and may publish `hover`, `pressed`, `pending`, and `disabled` coordinates.
- Participating elements map local intents to structured `{ family, profile }` references through
  `foreground`. Profile names are `standard | deep`.
- Standalone Text requires `neutral` and may map canonical chromatic names directly. Those names
  are visual families, not component intents; `red`, for example, does not imply `destructive`.
- Achromatic Text colors stay under `neutral`; `black` is not a separate foreground name.
- Presets publish only source-backed family profiles. A missing family or profile remains
  unsupported and must not fall back to `neutral` or `standard` at runtime.
- An element using `foreground` must not also author `palettes.*.textColor`.
- `inherit` is reserved for the React API and is invalid as a schema profile, local intent, or
  reference.
- Standalone Text uses `high | medium | low | lowest` as foreground paint strength; `highest`
  remains unsupported. Its required preset-authored `components.text.options.emphasis` selects
  the default when the consumer omits emphasis. Explicit React emphasis takes precedence.
  This does not change own-surface emphasis semantics for Button and Card.
- React keeps profile selection flat through preset-owned local names: a preset can map `red` to
  `red.standard` and `red-deep` to `red.deep` without introducing a runtime profile lookup.
- Component text slots may address one coordinate with
  `fg('family.profile.theme.surfaceContext.[colorVariant.]strength[.state]')`. The consuming palette supplies the
  segment; the omitted color variant is Standard and other axes are explicit and validated.
- `fg.parentState()` means the slot reacts to the component state scope owner. It is valid only in
  `textColor`, is distinct from tonal references, and replaces legacy `{ ref: ... }` authoring for
  global foreground coordinates.
- Component emphasis does not imply the homonymous foreground strength. A component owns that
  mapping explicitly.

Consequence:

- The Web Builder expands profile references into ordinary `textColor` palettes before color
  conversion. Element-profile expansion projects only `rest`, so optional control states do not
  make Text interactive.
- After merging palette sources, the Builder resolves direct `fg` coordinates to final colors and
  `fg.parentState()` to the existing parent-state representation before Style Keys are created.
  An unresolved `fg:` token is a build error.
- The resolved colors continue through the existing `--`/`==`, `c.s`/`c.v`, manifest, class-map,
  and CSS pipeline. Generated artifacts contain final colors and never perform a foreground lookup.
- Manifest Surface Context capabilities are calculated from the expanded palettes.
- No foreground-specific bucket, Provider, CSS variable, semantic variable, or browser lookup is
  created.
- React Text keeps its global typography class and component color class independent. Pending or
  absent color artifacts produce inherited color rather than preserving a stale class.

### 3.3.4 Shared icon-size catalog

Context:

- Icon viewports recur across standalone Icon and icon-bearing component slots.
- The existing `s:sm:* | s:md:1 | s:lg:*` IDs already express reusable size levels, but their
  numeric values may differ by preset.
- Responsive component geometry must remain a component decision rather than behavior hidden in a
  global token.

Decision:

- `global.iconSizes` maps existing element-size IDs to positive pixel values owned by the preset.
- An icon-bearing slot references those levels through an `iconSize` map keyed by the component's
  own scale.
- A component may select icon levels responsively inside that map; the global catalog itself never
  contains breakpoint behavior.
- `iconSize` and direct `scales.boxWidth` or `scales.boxHeight` are mutually exclusive on the same
  element.
- Family and variant recommendation remain under `global.icons`; icon geometry is an independent
  concern.

Reason:

- Presets can share one coherent viewport ramp without assuming universal pixel values.
- Components preserve control over cases such as Fluent Button Medium using a larger icon below a
  desktop breakpoint.
- Build-time expansion preserves the existing atomic scale pipeline and avoids a browser resolver,
  provider, CSS variable, or new class-map bucket.

Consequence:

- The Web Builder validates references and expands each selected level into equal `boxWidth` and
  `boxHeight` scale values before normal style-key generation.
- Generated CSS remains one utility per style key, and component class maps continue to publish the
  resolved viewport under the existing `s` bucket.
- `global.kiskadee.json` publishes the small catalog as descriptive metadata for consumers such as
  the Showcase; styled components do not read it at runtime.
- When present, Tabs e4 authors `iconSize`. Each other specialized slot requires
  its own geometry audit before migration. Do not assume an identity mapping.

## 4) What belongs in structural Sass

Structural Sass is for layout/positioning/interaction structure, not theming.

Allowed in structural Sass:

- `display`, `position`, `flow`, `z-index`, geometry mechanics
- non-theme structural variants (`-t`, `-b`, `-q`, `-r`, `-c`)
- behavior-oriented transitions

Not allowed in structural Sass:

- DS semantic colors
- theme/segment-dependent values
- emphasis-dependent values

Rule:

- Visual identity must come from generated artifacts, not hardcoded Sass.

## 5) Build artifact model

Artifacts are precompiled by `@kiskadee/web-builder`.

### 5.0 Canonical tonal color ownership

Kiskadee uses one continuous primitive tonal scale. Its public positions are `KISKADEE_TONES`,
and every declared theme contains every position in that grid.

Ownership is intentionally split across packages:

- `@kiskadee/core` owns the grid, HEX/CSS scale types, normalization, validation, and exact tone
  lookup;
- `@kiskadee/tonal-scale` owns the color-generation algorithm and its visual invariants;
- `@kiskadee/presets` owns concrete static or dynamic scale instances;
- `@kiskadee/web-builder` validates, normalizes, deduplicates, and compiles authored values without
  generating or repairing a scale;
- `@kiskadee/runtime` invokes the same tonal generator for dynamic segments and publishes complete
  Light and Dark CSS-variable scales.

Static primitive values are stored as lowercase six- or eight-digit HEX. Dynamic primitive values
are CSS color references such as `var(--k-p-light-24)`. Tone lookup is exact: unsupported positions
are authoring errors and must never be rounded or snapped.

An FRF preset may author temporary `reference`, evidence-backed `exact`, and physical `cap`
locators, but `@kiskadee/presets` must resolve them before publishing its Schema. Locator
provenance, `evidenceId` registries, and documentation JSON are authoring inputs only. Core Schema,
the Web Builder, generated artifacts, and browser runtimes continue to receive concrete
`SolidColor` values and must not reproduce preset color lookup.

The former primitive `subtle` and `vivid` tracks no longer exist. Those words may still describe
activation-feedback profiles; that effect vocabulary is unrelated to primitive tonal storage.

Main outputs per design system:

- `core.kiskadee.css` / `core.kiskadee.json`
- `effects.kiskadee.css`
- `<segment>.<theme>.kiskadee.css` / `<segment>.<theme>.kiskadee.json`
- `global.kiskadee.json`
- `components/<component>.kiskadee.json`
- `typography.kiskadee.json` when the preset declares typography profiles
- `class-maps/core/<component>.kiskadee.json`
- `class-maps/<segment>.<theme>/<component>.kiskadee.json`
- `segments.json`, `manifest.json`, `schema.json`

Optional brand-pack outputs are deliberately separate:

- `brand-packs/<pack>/manifest.json`
- `brand-packs/<pack>/<segment>.<theme>.<hash>.kiskadee.css`
- `brand-packs/<pack>/class-maps/<segment>.<theme>/<component>.<hash>.kiskadee.json`

They are not referenced by normal preset `colors.json`, global CSS, or class maps.

### 5.1 Artifact responsibilities

Use each artifact for a different level of responsibility:

- `_debug/schema.json`: build-only serializable reference snapshot of the authored schema structure, excluding the
  `colors` tree. This is the best artifact for inspection, tooling, debugging, and answering
  "what did this preset author actually declare?"
- `manifest.json`: compact discovery metadata. Use it to list design systems, segments, themes,
  fonts, and high-level component capabilities without loading the full schema.
- `global.kiskadee.json`: shared defaults such as fonts, radius, activation feedback and density.
  Component-specific options/effects and size support live in `components/<component>.kiskadee.json`.
  Text's typography class map also lives in Text metadata; `global.components` is not published.
- `typography.kiskadee.json`: optional, lazy inspection metadata containing authored profile
  definitions, compact bucket keys, their atomic class lists, and profile usages. It is not part of
  normal component runtime loading.
- `class-maps/core/<component>.kiskadee.json` and
  `class-maps/<segment>.<theme>/<component>.kiskadee.json`: component-scoped class resolution
  artifacts. They mirror the component branch from the aggregate class-map files so runtime hooks
  can load only the class data they need.
- `segments.json`: compact segment identity, primary classification and per-theme vivid swatches
  for inspection UIs; no expanded semantic maps.
- `extra.<segment>.<theme>.kiskadee.json`: lightweight per-palette metadata that complements the
  class maps, such as resolved background information used by consumers like Showcase.
- `styles/<hash>.css`: component-scoped and shared-consumer utility stylesheets, referenced with
  integrity and source order. Token CSS remains global. Aggregate CSS is build-only inspection.

Rule:

- Builders preserve authored semantics. They may validate, normalize, lower, deduplicate, and
  package authoritative input, but must not infer or repair missing design-system meaning.
- Do not treat `manifest.json` as a substitute for `schema.json`.
- Do not treat `global.kiskadee.json` as the structural source of truth for variant branches.
- Aggregate `core.kiskadee.json` is a build-only inspection intermediate. Runtime loads component
  metadata and class maps; it does not use an aggregate fallback.
- Do not put semantic component defaults into component class-map artifacts. Class maps carry class
  names only; use component metadata artifacts for options, effects, and variant defaults.
- Partition generated CSS by exact component consumers while preserving shared utility reuse and
  cascade order. Follow `packages/web-builder/docs/definitions/component-resources.md`.
- Runtime components and Showcase controls must use the same component semantic metadata when
  deciding whether a component effect exists.
- Use component metadata for component defaults and global metadata only for shared foundations.
  `schema.json` is a build-only authoring snapshot, not a browser runtime input.
- Omit unsupported component effects from component metadata artifacts; do not emit explicit `false`
  values for absent effects.

### 5.1.1 Structural Utility Projection Registry

Context:

- A schema element may already author and emit the correct token-only scale utility while a
  different structural wrapper needs to apply only that utility conditionally.
- Reading a child class, copying a raw value into React or Sass, or applying the source element's
  complete class list would mix visual ownership with DOM composition.
- Style Emission Policy controls the CSS shape of the source utility; it does not redirect that
  utility to another structural owner.

Decision:

- The Web Builder owns an explicit Structural Utility Projection Registry.
- A registered projection reuses an already emitted token-only scale utility and publishes only its
  class reference under `element.p[artifactKey][scaleKey] = className`.
- `p` is optional, palette-independent, and omitted when no registry entry targets the element.
- `scaleKey` is `all` or an existing component scale key. Runtime combines `all` with the active
  scale and does not invent fallback.
- `p` never stores raw values, CSS declarations, options, state, intent, emphasis, theme, surface
  context, or semantic metadata.
- The Registry is Web-specific build infrastructure. It does not belong in Core or preset schema.
- Source and target stay in the same component, variant, and mode branch. Cross-component
  projections and projection chains are invalid.
- The target must not already emit the projected custom property from another token, mirrored, or
  compensated scale utility.
- The canonical Registry publishes Button's plain-icon label-height metric through `e2.p.lh` and
  Dropdown `e3/e10` width-gap subsets for independent empty leading tracks, retaining every normal
  source reference. Optional `Button.e6.boxWidth` is also published at `Button.e1.p.gd`; connected
  groups apply it to member roots for seam padding compensation only
  with a compatible divider and Rest-frame handoff. The artifact owner remains `e1`; no extra
  Registry entry is needed. The palette-aware frame/member subsets use a separate class-map
  projection, not the scale-only `p` bucket. Grid-aligned frame pieces share the base Rest recipe; the local
  piece is omitted while a selected member actually uses the normal High projection.
- Migration of Tabs fixed width remains a future candidate, not an active projection.

Reason:

- Presets remain the sole owners of visual values.
- Structural consumers receive a stable, auditable class reference without browser inspection or
  duplicated CSS.
- Keeping the Registry distinct from Style Emission Policy prevents CSS-shape decisions from
  silently becoming DOM-ownership decisions.

Consequence:

- A projection adds no CSS selector, utility rule, effect recipe, artifact file, provider, request,
  or browser module.
- Component-scoped core class maps are the publication surface for `p`; aggregates remain build-only.
- A missing registry entry must not fall back to raw schema data, a child class, or a hardcoded
  structural value.
- Future entries require build validation, atomic-class deduplication evidence, deterministic
  `all + scale` resolution, and component tests for the intended structural owner.
- The complete definition and eligibility test live in
  [Structural utility projections](packages/web-builder/docs/definitions/structural-utility-projections.md).

### 5.2 Segment and theme representation

In schema:

- segment/theme are keys under palettes.

In artifacts:

- segment + theme are primarily encoded in file name (`default.light.kiskadee.css`, `dynamic.dark.kiskadee.json`).
- `segments.json` keeps explicit segment metadata for tooling.

### 5.2.1 Surface context representation

In schema:

- `onSubtle` and optional `onVivid` are keys below each declared segment/theme palette.
  Each context contains required `standard` and optional `alternative` color recipes.

In web class-map artifacts:

- both contexts remain in the same segment/theme file so instances can coexist;
- `c.s` stores `onSubtle` semantic color classes;
- `c.v` stores `onVivid` semantic color classes when the preset authors them.

Runtime selects one precompiled bucket. It does not calculate contrast or synthesize a missing
context.

### 5.2.2 Optional brand-pack representation

Brand packs publish component-scoped stylesheet dependencies per pack, segment and theme, with
shared rules deduplicated by consumer set. Their class maps remain component-scoped.
The pack manifest binds exact `brand.*` intents, components, hashes, and resource paths.

The pack namespace includes the design system, pack, and projection hash so its classes cannot
collide with normal preset artifacts or another pack. A page without an explicit brand-pack
boundary must not request these resources.

The boundary loads CSS and the requested component class map before revealing its children. Its
cache key includes design system, pack, segment, theme, and requested components. Switching
segment or theme therefore loads the target palette before the visual change, while identical
requests reuse the same resource promise.

### 5.3 Emphasis representation

In palette JSON maps, emphasis is encoded in color buckets:

- `h` (high)
- `m` (medium)
- `l` (low)
- `ll` (lowest)

Runtime picks one of these buckets from component emphasis.

### 5.4 Default public component baseline

Public components should expose a canonical baseline whenever the design system supports it:

- default intent: `neutral`
- default emphasis: `medium`

Practical authoring rules:

- If a component has only one emphasis in a preset, that emphasis should be `medium`.
- Add `high` only when there is a genuinely stronger visual presentation of the same semantic family.
- Treat `low` and `lowest` as optional expansions, not mandatory completeness buckets.
- Non-visual runtime fallback logic may exist for resilience when the owning contract permits it;
  it must not supply substitute visual values or hide missing Schema authorship or generated tokens.

This keeps `neutral.medium` as the default mental model when a component is instantiated without explicit semantic or emphasis overrides.

Standalone Text is the foreground-only exception: its required preset-authored
`components.text.options.emphasis` selects the default strength, as defined in section 3.3.3.

## 6) Runtime execution responsibilities

This section describes the cross-project execution layer: responsibilities may be implemented by
`p-react`, Headless React, `@kiskadee/runtime`, or the consuming application according to the project
governance contract. It does not assign every item below to the specific `packages/runtime` project.

`@kiskadee/runtime` specifically owns shared browser infrastructure such as dynamic color
calculation/injection, explicit font preparation orchestration, and platform detection. It does not
own React component class resolution, headless behavior, or component DOM composition.

Runtime should compose, not invent design.

Runtime responsibilities:

- read generated class maps;
- resolve classes by `element + intent + emphasis + scale + state`;
- resolve an explicitly registered `p` projection as `all + active scale` when a structural owner
  activates it;
- apply control state classes (`selected`, `disabled`, forced interaction states, etc.);
- apply structural option classes from `components.<name>.options` defaults (or allowed props override);
- connect headless behavior/accessibility to visual layer.
- load optional precompiled resources at an explicit feature boundary when the application asks for
  them.

Runtime should not:

- generate new DS color decisions on the fly;
- author or replace Schema-owned visual values through hardcoded CSS/Sass, TypeScript constants,
  numeric prop defaults, or local token fallbacks;
- move theme/segment/emphasis logic out of artifacts.
- infer a structural projection from descendants, class strings, CSS declarations, or raw schema
  values;
- infer or automatically request a brand pack from the first `brand.*` component instance;
- fall back from a missing `brand.*` class to Primary, Neutral, or any other system intent.

These restrictions apply to styled components, Headless React, and shared runtime helpers.
Visual distances, including anchor offsets and collision clearances, retain Schema ownership even
when a positioning algorithm consumes them instead of CSS. They must be supplied through the
generated handoff; neither a numeric API default nor a documented local decision authorizes a
hardcoded replacement. Headless executes the supplied geometry without importing or interpreting
the Schema.

Algorithmic constants, measured browser geometry, and documented defaults for actual behavior
(such as controlled/uncontrolled state or keyboard flow) remain valid runtime concerns. They must
not be used to introduce visual tokens or compensate for missing generated values.

## 7) Decision matrix (quick rule)

Use this before implementing any new value:

1. Does it vary by segment/theme/intent/emphasis/state?
- Yes -> the component's canonical elements location (`components.button.elements` or
  `components.<name>.variants.<variantName>.elements` for variant-driven components, or
  `components.<name>.variants.<variantName>.modes.<modeName>.elements` when the active variant is
  mode-driven).
- No -> continue.

2. Is it shared by multiple components?
- Yes -> `global`.
- No -> continue.

3. Is it component-specific structural behavior/default?
- Yes -> `components.<name>.options` + structural Sass/runtime mapping.
- No -> continue.

4. Is it only layout mechanics with no DS identity?
- Yes -> structural Sass.

5. Does a different structural owner need one already emitted token-only scale utility
   independently?
- Yes -> apply the Structural Utility Projection Registry eligibility test. Do not add a registry
  entry when normal element resolution, Style Emission Policy, component options, or structural
  Sass already owns the problem.

## 8) Tabs indicator example (applied)

For Line, `components.tabs.variants.line.elements.e5` authors indicator color and
height. `indicatorShape` and `indicatorPosition` select presentation through the
[Tabs option contract](#tabs-option-contract).
Structural Sass (`k-tab-e5-*`) and runtime class composition apply the resolved choice.

This split keeps the component flexible while preserving build-time optimization.

### Segment inspection metadata

`segments.json` is a compact, versioned registry containing segment IDs/names, the default ID,
primary classification and vivid swatches by theme. It no longer expands Layer 2 semantic maps.
The manifest references it through `segmentMetadata`; resource revisions include its contents.
Classification comes from preset assets using Tonal Scale's public contract, never runtime hue
inference. Showcase owns rotation/grouping around the default segment; generator mathematics
and sector sequence remain owned by Tonal Scale. See the preset segment-color-model definition.
