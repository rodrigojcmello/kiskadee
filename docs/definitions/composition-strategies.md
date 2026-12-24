# Composition Strategies

Status: canonical cross-package decision guide.

## Purpose and precedence

This document helps Kiskadee contributors choose the mechanism that best represents a concern
before designing its implementation. It routes decisions among established contracts; it does not
create a second source of authority for those contracts.

Use the following precedence:

1. [Project governance and responsibility](./project-governance.md) defines project authority,
   allowed inputs, published handoffs, and forbidden ownership.
2. The nearest domain definition defines the complete contract for a selected mechanism.
3. This guide helps select that mechanism and records why it fits.
4. Code and tests provide implementation evidence; they do not silently redefine the decision.

If this guide conflicts with a normative domain definition, resolve the conflict in the owning
definition before treating either interpretation as canonical.

Use the [categorized catalog](#strategy-catalog) to find an existing approach, then follow its
decision criteria and owning definition. For alternative Schema recipes applied to the same
rendered part, see [alternate element recipes](#alternate-element-recipes-for-one-rendered-part).
The [stable examples](#stable-examples) connect the strategies to implemented contracts; they are
precedents to evaluate, not templates that override a new component's semantics.

Consult the [component architecture inventory](component-architecture/README.md) for
implementation precedents, cross-family differences and history before designing a new
mechanism. Follow its maintenance checklist when a component or its composition changes.

For the source of a preset color, follow the [tonal origin contract](../../packages/presets/docs/definitions/tonal-color-contract.md#theme-of-origin) and the [official authoring workflow](../../packages/presets/docs/definitions/official-preset-authoring-workflow.md).

## Preset defaults and instance overrides

The Schema owns a preset's canonical decisions. Omitting a public override preserves the
decision for the current context. Supplying a prop affects only that instance. Showcase
controls start with the prop omitted unless an example explicitly demonstrates an override.
Keep capability discovery separate from selecting a default among available recipes.

Resolve each supported option independently, starting with the instance override,
then the active variant's local option, then a compatible component default, and
finally the documented framework fallback. Skip scopes the component does not
declare. An explicit `false` wins over a less specific `true`. An unsupported option
cannot introduce missing anatomy, geometry or paint. For example, Tabs can disable
a divider by default while keeping its e6 recipe available for an instance.
See the [Tabs handoff](../../packages/web-builder/docs/definitions/component-resources.md#tabs-options).

Before introducing a mode above an authored map, identify which independent decision
it represents. A switch that merely masks the map creates two competing defaults.
Keep an axis only when the decision varies along it. Different colors can share a
visibility rule.

For example, Card formerly allowed `defaultMode: 'always'` to mask a hidden Medium
border in `border.adaptive.default.light.onSubtle.neutral.medium`. Now
`border.default.light.onSubtle.medium = false` directly defines Rest visibility
for every supported intent. The consumer can request a visible border on one Card
with `border={true}`. The preset still owns each intent's color and available emphases.
See the [Card schema rules](../../packages/presets/docs/definitions/schema-rules/card.schema-rules.md).

For live selection, focus and activation, follow
[interaction state ownership](interaction-state-ownership.md). Preset defaults and
instance overrides configure the control. Its behavior owner resolves the current state.

## Strategies compose

Composition strategies are not mutually exclusive. One concern may require a public component, a
Headless primitive, Schema-authored DSPE values, generated artifacts, and platform structure at the
same time. Classify each responsibility separately and preserve one authority for each concern.

Two cautions apply throughout the decision:

- reuse across components does not automatically make something global; and
- rendering something inside another component does not automatically make it an internal slot.

The deciding factors are semantic identity, public use, data ownership, runtime behavior, and the
handoff required between projects.

## Decision sequence

Evaluate a proposal in this order:

1. Determine whether the concern has an independent semantic identity or public use.
2. Decide whether it is a new public component, composition of existing components, or anatomy of
   one existing component.
3. Separate behavior and accessibility from visual presentation.
4. Decide whether a presentation difference is a variant, mode, or component option.
5. Classify concrete visual values through the DSPE taxonomy.
6. If the same part needs mutually exclusive recipes, evaluate
   [alternate element recipes](#alternate-element-recipes-for-one-rendered-part) before adding a
   component, wrapper, or new Schema axis.
7. Check whether repeated visual data is a serializable profile or catalog rather than duplicated
   component authorship.
8. Check whether an optional visual treatment is an Effect.
9. Use a Provider only for contextual runtime selection that cannot belong to serialized Schema.
10. Assign platform composition and rendering mechanics to the owning platform project.
11. Evaluate SEP, SUP, or CSC only when the Web artifact relationship requires one of them.
12. Keep inspection controls and scenarios in Showcase when no framework contract is required.
13. Recheck authority, handoffs, consumers, and validation before implementation.

## Strategy catalog

The categories organize different decisions within one composition. Selecting an approach in one
category does not replace the decisions in the others. Reuse a documented approach when its
eligibility matches; record a new precedent in this guide when it teaches a durable distinction,
and keep the complete component or domain contract in its owning definition.

### Component identity and anatomy

| Strategy | Use when | Do not use when |
| --- | --- | --- |
| Existing component composition | Public components already express the intended semantic entities and only need consumer-owned assembly. | The framework must guarantee new shared semantics, behavior, or anatomy. |
| New public component | The entity has independent meaning, public use, anatomy, or a stable accessibility contract. | The concern is only a style recipe, optional treatment, or internal part of one parent. |
| Compound slot and Schema element | A part exists only inside its parent and the parent owns its lifecycle and composition. | The part must also be instantiated and understood independently. |

### Presentation and visual authorship

| Strategy | Use when | Do not use when |
| --- | --- | --- |
| Variant or mode | One public component identity has a named presentation family or a meaningful presentation branch. | The difference is only one behavioral switch or one visual value. |
| Component option | The contract must choose which behavior, structure, or canonical mode is active. | The property answers what visual value the active mode uses. |
| DSPE on an element | A component element owns concrete decorations, scales, palettes, or effects. | The value is runtime behavior, platform mechanics, or a resource import. |
| [Shared color variants](../../packages/core/docs/definitions/color-variants.md) | The same anatomy needs Standard and optional Alternative paint within an existing Surface Context. | The difference changes geometry, semantic intent, or the surrounding surface. |
| [Alternate element recipes for one rendered part](#alternate-element-recipes-for-one-rendered-part) | One part keeps its identity but needs explicitly selected element recipes or domain substitutions. This combines component options and ordinary DSPE elements. | Existing size, palette or state axes, or platform positioning alone, already express the difference correctly; or the parts have independent semantics. |
| Global profile or catalog | Consumers reference the same serializable visual recipe or limited shared catalog without sharing DOM or behavior. A complete source-backed recipe may begin with one consumer when its name and contract remain component-agnostic. | Reuse is merely speculative, the recipe is component-named or incomplete, or the concern requires a public entity. |
| Effect | A visual treatment is optional and additive without replacing semantic color or base geometry. | The content communicates independent information or is mandatory anatomy. |

### Behavior and runtime context

| Strategy | Use when | Do not use when |
| --- | --- | --- |
| Headless primitive or hook | The concern owns semantics, native behavior, focus, keyboard flow, state, or accessible event composition. | It is purely visual or platform-specific layout. |
| Provider | A subtree needs contextual runtime selection of a non-serializable resource or integration. | Static design-system values can be authored in Schema or passed directly by the consumer. |

### Platform mechanics and artifact handoff

| Strategy | Use when | Do not use when |
| --- | --- | --- |
| Structural CSS or native platform mechanics | The concern is DOM/native composition, layout, flow, stacking, clipping, or rendering mechanics. | It would invent design tokens, semantic colors, or preset policy. |
| [Shared structural primitive](../../STRUCTURAL-CSS.md#shared-structural-primitive-namespace) | Repeated platform mechanics need one internal implementation but do not form a public component, Schema element, or Effect. | Component-scoped structure can express the ownership clearly. |
| SEP, SUP, or CSC | A Web concern needs a defined emission shape, utility projection, or complementary spacing composition. | Ordinary generated class consumption already attaches the authored value to its owner. |

### Consumer demonstrations

| Strategy | Use when | Do not use when |
| --- | --- | --- |
| Showcase-only composition | The concern exists only to inspect, control, or demonstrate public framework behavior. | Applications need the behavior or presentation as a supported framework contract. |

## Distinguishing related strategies

### Component, slot, and profile

A component shares a public entity. A slot shares anatomy owned by a parent. A profile shares data.

Do not create a component merely to reuse paint, and do not reduce a public entity to a profile
because several host components render it. When a component uses a shared profile, the profile owns
the reusable recipe while the component still owns DOM, semantics, and composition.

### Variant, mode, and option

Use a variant for the primary public presentation family of one component identity. Use a mode for
a named presentation inside a variant when that second level is durable and meaningful. Use an
option for a behavioral or structural choice whose concrete values remain on participating Schema
elements.

Do not introduce a variant or mode solely because one scale value changes. Do not put numeric or
visual values directly in options.

### Alternate element recipes for one rendered part

A Schema element identifies authored visual responsibilities and their artifact identity. It
does not require a separate rendered node for every `e<n>` key. A component may explicitly map
alternative element recipes to the same logical part while keeping that part's semantics, state,
focus ownership and lifecycle contract. This is a composition of existing component options and
DSPE elements, not a new Schema property, global palette axis, public component or Web mechanism.

Use this approach when the part remains the same but a local presentation needs distinct recipes
that the ordinary axes cannot represent correctly, or needs to replace declared visual domains
without changing the semantic structure. A position difference by itself does not justify another
element: first check whether platform positioning and the existing palette contexts are sufficient.

The component contract must declare:

- the shared rendered part and the purpose of each participating Schema element;
- the option or presentation condition that selects a recipe;
- which visual domains are replaced and which explicitly remain from the base recipe;
- the required recipe coverage and behavior when it is unavailable; and
- the semantics, state and geometry invariants that the composition must preserve.

The established forms include:

| Form | Canonical example | Authored responsibilities and rendered result |
| --- | --- | --- |
| Whole-recipe selection | [Button indicator](../../packages/core/docs/definitions/button-indicator.md) | `e11` authors inside geometry and paint; `e12` authors outside geometry and paint. The placement option selects one complete recipe for one decorative indicator. |
| Explicit domain substitution | [Button Stacked](../../packages/components/react/docs/definitions/button/icon-composition.md) | On the same native parts, `e8` replaces root scales and radii, `e9` replaces label typography/decorations and scales, and `e10` replaces icon dimensions. The declared base decorations, palettes and effects remain where the local contract specifies. |

Both forms use ordinary element artifacts. On the Web, select the active classes for each declared
responsibility; do not attach conflicting base and alternative classes and let CSS emission order
choose the winner. Preset helpers may share authored values, but this does not introduce implicit
inheritance between Schema elements or permit runtime reconstruction of missing recipes.

Palette color variants are a shared axis, not alternate element recipes. `standard` is required
and `alternative` inherits missing whole state-map leaves from Standard. Components select their
published variant without duplicating anatomy, geometry or catalogs. Standard retains the ordinary
context coverage contract; sparse Alternative leaves do not require cross-context parity. See
[Shared color variants](../../packages/core/docs/definitions/color-variants.md).

Availability and fallback remain component-specific. A Button indicator without an available
active or explicitly documented fallback recipe stays absent; an unavailable Stacked recipe follows
the documented horizontal fallback. Neither example authorizes silently borrowing another recipe's values. The indicator preserves one span
across supported placement changes; platform details and node-lifecycle guarantees stay in the
component's contract.

Do not use alternate recipes for parts that must coexist with independent behavior, focus or
meaning; model those as real anatomy or independent components. Do not duplicate recipes merely
to bypass a valid size, intent, emphasis, state or Surface Context axis, create a global profile
for a component-local exception, or reinterpret those axes as presentation selectors.

Core owns the allowed Schema elements and their visual responsibilities; Presets author their
values; Builders publish normal artifacts and required coverage; platform components own the
rendered-node mapping and application of selected recipes within the component contract.
Selection alone does not require SEP, SUP or CSC. Those patterns remain independently applicable
when their own emission, structural-owner or additive-spacing conditions exist.

### Profile and Effect

A profile is a reusable serializable recipe. An Effect is an optional additive treatment activated
by a component or element. A global Effect may contain profiles, but that does not turn every global
profile into an Effect.

### Provider and Schema

A Provider selects contextual runtime resources or integrations for a subtree. It must not become a
parallel transport for static tokens, preset values, or generated artifacts that already have a
Schema-to-platform handoff.

### Structural mechanics and authored values

Structural CSS and native component projects decide how participating values are composed on their
platform. Presets remain responsible for concrete design-system values. Platform structure may
consume emitted variables and classes but must not synthesize missing visual authorship.

When an explicit host relation must reserve an independent passive component's inline size without
letting that component determine host height, the host may keep the relation wrapper in inline flow
while making its block-size contribution zero. The wrapper owns centering and visible overflow;
the nested component keeps its intrinsic geometry and semantic identity. Use this pattern only for
an official host-owned relation, not for arbitrary content in a generic slot. Do not replace it with
negative margins, clipping, automatic scaling, or a cross-component scale matrix.

For Web-specific artifact relationships, use the complete
[Schema-to-Web composition patterns](./schema-to-web-composition-patterns.md) definition before
introducing SEP, SUP, CSC, or another named mechanism.

## Decision questions for humans and AI

Answer these questions before proposing a contract:

1. Does the concern have independent meaning or a valid standalone use?
2. Must consumers instantiate, name, configure, or replace it directly?
3. Does it own semantics, focus, keyboard behavior, state, or accessible announcements?
4. Does it make sense only as anatomy of one parent component?
5. Is the difference still the same component identity with another presentation?
6. Does the decision choose an active behavior, or define the visual value used by that behavior?
   If one part needs alternate recipes, which authored domains must actually be substituted?
7. Is the value a reusable, serializable recipe without DOM or behavior?
8. Is the treatment optional and additive?
9. Must a non-serializable runtime choice apply consistently to a subtree?
10. Is the problem only a platform layout, stacking, clipping, or rendering mechanic?
11. Does the Web Builder need a special emission or class-consumption relationship?
12. Does the need exist in the framework, or only in Showcase inspection?
13. Which project is the authority, what handoff does it publish, and which consumers validate it?

Stop for architecture review when the answer creates a new authority, a new cross-project handoff,
a Provider, a dependency-direction change, or a named composition mechanism. Do not resolve an
unclear owner through a local fallback.

## Naming a new strategy

Name a new composition strategy only when all of these conditions hold:

- the problem recurs beyond one local implementation;
- existing strategies cannot express it without losing a stable distinction;
- its eligibility and non-eligibility rules can be stated clearly;
- authority, transformers, consumers, and artifacts remain explicit; and
- at least one canonical implementation can validate the contract.

Record the full term in [Kiskadee Nomenclature](./nomenclature.md) only after the meaning is stable
across packages. Do not create an abbreviation merely to shorten discussion.

## Bounded transition customization

When a component offers selectable transition speed, follow [Transition speeds](./transition-speeds.md).
Use the four named choices and platform-owned executable recipes; do not introduce arbitrary
public duration or spring objects, preset timing options, or a Provider for this concern.
The component owns local coordination; Headless retains expansion and accessibility authority.

## Bidirectional composition

Follow [Bidirectional layout](./bidirectional-layout.md) when composition uses logical start/end
regions or mixes interface and content direction. The application supplies HTML `dir`; platform
components preserve logical layout, semantic DOM order, and independent content direction.
TextField is the first implementation of this contract. No new direction Provider or preset-owned
direction policy is introduced.

## Decision record

A durable architecture decision should record:

- the problem and observable use cases;
- the selected strategy or combination of strategies;
- why plausible alternatives were rejected;
- the authority, handoff, transformers, and consumers;
- public API, Schema, artifact, runtime, and platform impact;
- source-evidence requirements for official presets; and
- validation that proves the producer-to-consumer flow.

## Stable examples

- `global.typography.profiles` shares serializable text recipes; textual component elements retain
  ownership of their local geometry and consume those profiles.
- `global.foregrounds.profiles` shares surface-relative text colors grouped by family and complete
  profile; elements can map local names to complete family-profile references or select one atomic
  coordinate with `fg()` / `fg.parentState()`, and the Builder lowers both forms into the ordinary
  color channel before Style Keys.
- `global.contours.profiles` shares solid contour colors independently of geometry and activation;
  see [Contour profiles](./contour-profiles.md).
- `global.separators.profiles` shares neutral line recipes; the public Separator component and
  internal component dividers do not share DOM.
- Activation Feedback is an optional shared Effect; components select a recipe and provide the host
  mechanics without re-authoring the global effect library.
- `tabs.options.tabWidth` selects a behavior while the participating Tabs element authors the
  fixed width value.
- The Icon Family Provider selects the effective family and variant for family-resolved icons in a
  subtree. `EssentialIconProvider` separately maps E-I concepts to `IconName`; neither moves preset
  recommendations or icon-size values out of Schema.
- Button plain-icon line-height fitting uses SUP because the icon viewport needs an existing
  label metric. Connected groups use `e1.p.gd` to consume `e6` thickness on member roots for seam
  padding compensation. The divider overlays the join. A separate palette-aware class-map
  projection supplies the Rest perimeter and member paint. Only an actual High selection
  projection hides its frame segment. See
  [connected groups](../../packages/components/react/docs/definitions/button/connected-groups.md).
  Dropdown group-label spacing uses CSC because one element owns both additive spacing values.
- Badge is an independent Rest-only component because its metadata remains meaningful outside any
  one host. `Button.Badge` is a compound relation: Button `e7` owns an inline relation gap, while
  Structural CSS owns logical-corner overlays. Badge preserves its identity and does not inherit
  Button interaction states in either composition. Inline placements consume Button's produced
  content surface; external placements consume Button's surrounding input surface, with an explicit
  Badge override retaining precedence. An optional shadow is a preset-authored static Effect
  available only to an unringed `Badge.Dot`, disabled by default; it does not make Badge interactive.
- Chip composes a primary content or selection control with an optional sibling Remove control.
  headless-react owns the non-nested interaction contract; p-react owns the Web structure; a nested
  Badge remains an independent passive component.
- Surface Context uses a Provider because independent descendants need a subtree-scoped semantic
  runtime input. The Provider receives the semantic value resolved from the published map.
  Presets can supply an authored map or declare a Button or Container paint source for the
  shared pre-build to derive.
  See
  [Theme and Surface Context](./theme-and-surface-context.md) for the independent recipe coordinates.
- Button's indicator and Stacked compositions use
  [alternate element recipes for one rendered part](#alternate-element-recipes-for-one-rendered-part).
  The indicator selects a complete inside/outside recipe; Stacked substitutes explicitly declared
  geometry and typography domains. Both retain the base parts' identity. Their local contracts
  document the different coverage, fallback and geometry requirements.
- Button paint alternatives use the shared `colorVariant` palette axis on the existing elements.
  Qualified intents such as `primary-alt` select Alternative without adding semantic intentions
  or anatomy. The indicator retains its Standard recipe; body alternatives do not automatically
  change its contrast. See [Shared color variants](../../packages/core/docs/definitions/color-variants.md).
- TextField owns logical content regions and passive `TextFieldIcon` / `TextFieldText` anatomy.
  The lateral regions select Lowest or Medium treatment; helpers keep their geometry without
  individual frames. `TextFieldAction` provides the isolated internal-action relation, while
  `connectedEndAction` places an existing native Button outside the input control at logical end.
  Both are local TextField composition, preserving Button identity, behavior, and visual choices
  through the produced surface contract. This follows the same ownership boundary as Accordion
  composing existing independent components, without introducing generic grouping mechanics.
  See [TextField internal content](../../packages/components/react/docs/definitions/text-field/text-field-content.md).

## Related definitions

- [State indicators](./state-indicators.md)
  and [Button selection emphasis](../../packages/components/react/docs/definitions/button/selection-emphasis.md)
  separate semantic selection from its chosen paint source. The Button-specific Builder projection
  reuses ordinary classes while preserving selection for accessibility, indicators and Group topology.
  `selectionIntent` chooses the selected color recipe independently of `selectionEmphasis` strength;
  both consume existing palette coordinates rather than adding a selected-color axis or duplicating
  recipes. The same effective paint drives content context and effects. The indicator follows the
  effective semantic intent and emphasis in Standard, independently of the body's color variant.
- [Project governance and responsibility](./project-governance.md)
- [Kiskadee Nomenclature](./nomenclature.md)
- [Schema-to-Web composition patterns](./schema-to-web-composition-patterns.md)
- [New Component Starting Definition](./new-component-starting-definition.md)
- [Schema, build artifacts, and runtime rules](../../SCHEMA-BUILD-RUNTIME-RULES.md)
- [Structural CSS](../../STRUCTURAL-CSS.md)
- [Global effects](./global-effects.md)
- [Icon consumption](./icon-consumption.md)

## Recommended size alignment in compositions

When a component is composed inside another component, prefer the same semantic size
for host and child (for example, Button `md` with inline Badge `md`). Presets should calibrate
component scales so these pairings are visually proportionate; matching size names do not imply
equal pixel dimensions. This is a recommendation, not mandatory inheritance: consumers may choose
a different child size when the composition warrants it. Density still chooses defaults through
existing global/component mappings; it does not propagate the host's resolved size to descendants.
Do not add preset-name conditions in shared examples to compensate for a miscalibrated scale.

Shared Showcase composition examples should follow preset density defaults. Do not pin host or
child sizes merely to demonstrate composition; use explicit sizes when comparing sizes or when
the example specifically requires one. Matching-size guidance does not override density defaults.

### Button external Badge corner geometry

The Button-owned overlay wrapper consumes the host radius, not the nested Badge radius.
For a circular corner of radius r, both logical insets are r * (1 - 1/sqrt(2)), placing the
Badge center on the 45-degree point of the contour. Square corners retain zero inset.
RTL changes the outward inline translation, not the logical geometry. Inline relations
continue to use e7 spacing. Stacked geometry supports Rounded and Square; the shared Core radius
resolver maps Pill requests to Rounded before capability checks. Numeric radii remain preset-owned.
