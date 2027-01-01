# Showcase Content

Status: canonical Showcase definition.

## Purpose

Showcase Content (`s-content`) is the route-owned documentation and example canvas used to inspect
the active design system through its public Web component contract.

The boundary exists to keep a visual specimen honest: the route may orchestrate scenarios, but the
rendered design-system appearance must come from the same `p-react` components and generated
artifacts that an application consumes.

## Boundary

`s-content` includes:

- route headings and explanatory copy;
- component specimens and comparison surfaces;
- inline controls that change only the presentation of those specimens; and
- empty, unavailable, pending, and explanatory states rendered in the route canvas.

It excludes the top bar, lateral controls panel, and other Showcase application chrome. A portal
created by a `p-react` component remains output of that component even when its DOM is mounted
outside the route subtree.

## Visual composition rule

Every visual entity inside `s-content` must use a public `p-react` component and styles resolved from
the active Schema-generated artifacts.

This includes text, controls, surfaces, separators, icons, feedback, and other visible component
roles. A component-owned slot, such as `Button.Label` or the `Switch` label, remains owned by that
component; the route must not insert a second component merely to replace the slot's generated
typography or foreground.

Showcase may still own:

- semantic HTML landmarks and accessibility relationships;
- React state and scenario orchestration;
- grid, flex, ordering, alignment, responsive layout, width constraints, and positioning; and
- small composition gaps between independent `p-react` components.

Showcase must not author inside `s-content`:

- typography or foreground recipes;
- background, border, radius, or shadow paint;
- component dimensions or internal spacing;
- interaction-state visuals; or
- a local visual replacement for a missing framework capability.

`packages/showcase/k-components` and the visual wrappers under `ShowcaseControls` remain valid for
Showcase chrome, but they are not valid visual implementations inside `s-content`.

## Missing capabilities

When `p-react` cannot express a required visual role, the route must not conceal the gap with local
paint. The capability must first be modeled by its owning project, carried through the normal
Schema-to-artifact handoff when applicable, and then consumed by Showcase.

Migration may proceed by component family. During migration, each completed family must remove its
Showcase-local visual implementation rather than layering `p-react` underneath the old skin.

## Surface Context

All component routes inherit the shared canonical canvas background from `ShowcaseShell`, using
Button as the visual reference. The initial subtle scenario uses `neutral.low` with bordered `neutral.lowest` supporting Cards
when available; selection and Shell fallback derive from the same scenario. A route needs no background setup to inherit it.
Manual choices use the shared Showcase background scenario: canvas and supporting Card coordinates
are independent. The split swatch selects the first subtle canvas with the second subtle Card;
it does not change the initial default. Explicit specimen comparisons remain independent. See [Background Surface Catalogs](./background-surface-catalogs.md#shared-initial-canvas).

The Shell publishes the active canvas Surface Context through `SurfaceContextProvider`, around
content only, not the toolbar or side panel. Independent `p-react` descendants that support Surface
Context consume it normally; explicit specimens can establish a local boundary.

Use a passive `Card` only when the scenario intentionally introduces a distinct surface. Card owns
that surface and publishes its produced Content Surface Context to descendants. Never use
`CardAction` merely as decoration around another interactive control because that would create
nested interactive ownership.

A complete control such as `Switch` should render directly when the active preset supports it on the
surrounding surface. Do not add a local capsule, panel, or background merely to reproduce Showcase
chrome. If the specimen genuinely needs a separate supported surface, compose it inside a passive
`Card` and accept the Card geometry and paint published by the active preset.

## Initial adoption

The Button route is the first incremental adoption:

1. documentation text moves to `Text` or remains in a `p-react` component-owned text slot;
2. inline boolean controls move from Showcase wrappers to `Switch`; and
3. remaining visual wrappers migrate by component family without changing the top bar or lateral
   controls panel.

The Fluent Switch artifact publishes an explicit `onSubtle`/`onVivid` matrix. The Button route
composes its inline switches inside passive Card surfaces, and the Switch route uses the generated
canonical Card catalog for its specimen surfaces. The catalog resolves colors against `onSubtle`;
the rendered supporting Card consumes the selected background scenario and its surrounding
supported context for its boundary, as on Button, and publishes its authored Content Surface Context to the nested Switch. Switch specimens use preset
borders without shadows; selecting the canvas background does not force the Card to use the same
surface.

The Switch route uses the shared published background scenarios and supporting Cards. If a
required compact surface is absent from `p-react`, it must be modeled by the framework rather
than recreated with route CSS.

## Outline backgrounds

The [TextField](../../app/text-field/page.tsx) and [Select](../../app/select/SelectShowcase.tsx)
routes compare Standard and Alt directly on the selected canvas. The [comparison](../../components/ShowcaseBackground/OutlineBackgroundComparison.tsx)
uses the published Outline control (`e3`) classes for Neutral Medium on that surface. It appears
only when both recipes are present and distinct. The two examples are independent and leave other
modes and controls unchanged.

## Field indicators

[TextField](../../app/text-field/components/TextFieldIndicators.tsx) compares
required and edited fields, then shares an email address and order quantity
between Medium and Low where available. The local Alt switch changes the fill.
Low validation controls the contour. Only an input foreground recipe can
enable legacy dark surface samples. A Low validation contour alone cannot.

[Select](../../app/select/SelectIndicators.tsx) displays one shipping preference
with text badges (`text`) and dot badges (`dot`). Save updates the last saved value locally.
Reopen loads it as the new comparison reference. Both actions are demonstration
state and perform no network writes. See the [field rules](../../../../docs/definitions/form-field-indicators.md).

The Select route scopes its example card grid to the page. The nested Layout
inherits the grid and the 20 px row gap even when another route loads the base
Card stylesheet later. Verify Standard after navigating Select to Button and back.

Under Sequential navigation, [Select](../../app/select/SelectShowcase.tsx) compares
Always visible and Adaptive against one controlled value. The two dropdowns mark
Medium as the default. On the cursor profile, hover or tab into Adaptive to reveal
the FL15 actions. On touch both keep their end actions. See the
[presentation contract](../../../components/react/docs/definitions/select.md#adaptive-sequential-actions).

## Tabs inspection

The [Tabs index](../../app/tabs/ShowcaseTabs.tsx) follows the preset recommendation.
Each variant link opens a dedicated route with its own component entrypoint. Navigation
uses links, while the example bars switch local panels through the public Tabs components.
The file library and the smaller examples keep independent selections across variant routes.
The file library uses local illustrations and has no persistence or external storage.

**Emphasis** and **Size** live in the file library toolbar and affect only that preview.
Both Selects use their own density and offer the active variant's published options.
Keep the toolbar in place across variants. Disable a control with a single option and show
**Unavailable** when it has none. The sidebar retains the other shared settings.

The dropdown marks the effective default with the Select's `systemDefault` dot reference.
The checkmark identifies the current selection. Presets without styled references use
Select's accessible text fallback. Choosing the marked option clears the local override.
Both controls use that same effective default as `fieldIndicator.initialValue`. Each field
shows its own change dot while its value differs from the default. In Fluent the field dot
is blue and the dropdown's default dot stays purple.
There is no extra option for inheritance. See [field indicators](../../../../docs/definitions/form-field-indicators.md).

- Emphasis follows the React Tabs default of Medium when published, falling back to the
  first supported Standard level of the neutral trigger for the current surface.
  All five Fluent 2 Microsoft variants offer Low and Medium.
- Size uses the component density map when present, otherwise the global map. Resolve the
  automatic viewport band from that same map, even when the toolbar shows a different band.
  Pass a fixed toolbar override to Core for fallback and apply the variant's size support.
  Fluent 2 Microsoft Tabs supplies only a regular
  Medium mapping, so Desktop and Mobile both resolve to Medium. Choosing Small changes only
  the file library. The Sizes section keeps a separate bar for each supported size in scale order.

The [Interaction states preview](../../app/tabs/TabsExamples.tsx) and the smaller examples
use the default emphasis and density-based size. The six state triggers show Rest, Hover, Pressed, Focus,
Selected and Disabled together. `Tabs.Tab` projects Hover, Pressed and the visible keyboard
ring through `status`. The Focus target selector moves the ring from Focus (default)
to the selected tab, labeled Focus + Selected. The target persists across variants.
The selected key stays fixed and the last trigger uses `disabled`.
The inert example has one accessible description and a scrollable viewport,
so it takes no focus away from the live examples.

The [controls](../../app/tabs/TabsControls.tsx) retain compatible choices inside the Tabs
layout. Preset defaults resolve from the active variant whenever no override applies.
Reset tab settings clears the overrides, preserving selected panels and the environment.
The canvas and supporting Cards follow the [shared background scope](./background-surface-catalogs.md).
Each Fluent Bridge example pairs the selected trigger with a matching [Container
surface](../../../presets/docs/design-systems/fluent-2-microsoft/components/tabs.md#bridge-selection-and-panel)
using its own emphasis, theme and surrounding Card context.

## Related definitions

- [Kiskadee Nomenclature](../../../../docs/definitions/nomenclature.md)
- [Project governance and responsibility](../../../../docs/definitions/project-governance.md)
- [Composition strategies](../../../../docs/definitions/composition-strategies.md)
- [Background Surface Catalogs](./background-surface-catalogs.md)

## Preset transformation

Changing the surface context or selecting a different background swatch starts the same
content transition before applying the new canvas and supporting Card recipes.

The Shell marks the route canvas with `s-content`. Showcase owns the temporary `s-wow`
class on the stable content column so a canvas color update preserves it. The transition
applies to the canvas and its descendants, including specimen Cards. Application chrome and portals outside this subtree do not participate.

The prepared-selection commit starts the effect before layout measurements, after resources
are ready. Initial activation does not start it. Subsequent triggers replace the previous
expiration timer. The Showcase uses the 800 ms theme transition within a 900 ms activation
window. `no-transitions` still suppresses transitions. This presentation effect interpolates
preset values and does not author component paint or interaction-state recipes.

During a preset change, Card metadata consumers retain the last valid canonical surface
catalog while the next metadata snapshot is pending (or failed). A pending snapshot is not
an absent capability: it must not temporarily replace an example Card with a plain div and
remount its descendants. Once the new snapshot resolves, use its catalog; a confirmed absent
artifact clears the previous catalog. This preserves DOM continuity for preset transitions.

## Toolbar density control

Density is selected beside Segment in the shared toolbar, not in each route's side panel.
The labels are presentation aliases: Mobile = spacious, Tablet = regular, Desktop = compact.
They select component density and do not emulate a device or resize the viewport.

Automatic mode is implicit. The selected option reflects the current viewport and the same
sparse-map fallbacks as Web Builder: regular begins at bp:md:2 and compact at bp:lg:1.
A fixed map selects its only defined option at any width. All three options remain visible;
undefined densities are disabled, even when other options happen to map to identical sizes.

A manual selection remains per route for the current session. A circular-arrow button appears
to clear the override and resume automatic behavior. The state provider is shared by toolbar
and content; it does not apply the demonstration density to the administrative controls.
Manual segment/density changes and density reset invoke playWowTransition before updating
the selection. Automatic viewport changes do not trigger the demonstration effect.
Explicit component Size continues to override density. Routes without a density map keep the control visible with no active selection and all
three options disabled. On narrow screens the toolbar expands to fit the density control on a second row.

## Card composition band

The Card composition example spans the full scrollable content column. Its outer Card uses
`radius="square"` and `border={false}`; Showcase removes only the outer spacing and residual
border geometry. Public Separator components delimit the top and bottom. The inner composition
uses the Shell's shared content width and responsive gutters, while specimen Cards retain their
own surfaces and radius selection. Card grid queries measure section content width; only the full-width band measures the scroll column.
