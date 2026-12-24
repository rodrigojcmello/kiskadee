# Card Contract

This document records the styled React `Card` and `CardAction` contract. It is the durable source
for component behavior; implementation and showcase code should follow this model. The
[surface ownership decision](../../../../../../docs/definitions/container-and-card-surfaces.md)
defines how their Rest backgrounds relate to Container.

## Scope

`@kiskadee/react-components` exports two Card components:

- `Card`: a static visual container that renders a `div`.
- `CardAction`: an interactive container that renders a native `button`.

`Card` is for grouping content. It does not add an interactive role and should
not be used as a clickable element by attaching ad hoc handlers to the static
container.

`CardAction` is for cases where the card itself is the action target. Because it
renders a native button, it owns keyboard activation, pointer activation, focus,
disabled behavior, and semantic button accessibility.

`CardAction` follows the Kiskadee cursor policy for generic controls: it uses the
default cursor, not `cursor: pointer`. Interactivity should be communicated by
hover, pressed, focus, pending, disabled, and shadow states. Disabled CardAction
instances may use the unavailable-state cursor.

Card and CardAction each keep one DOM root. Their Rest fill comes from the resolved Card artifact,
which incorporates the Container surface at build time. Neither renders a Container or loads its
artifact. A consumer can place a separate Container inside a static Card for a distinct internal
region.

Neither component adds content padding. Applications compose spacing through `Layout` or their
own content layout. CardAction resets native button padding to zero; this is browser normalization,
not a preset spacing value.

## Visual Props

Card visuals are selected through the normal Kiskadee component axes:

- `intent`: public semantic surface family, currently including `neutral` and
  `primary` in first-party presets that expose Card colors.
- `emphasis`: own-surface strength, such as `lowest`, `low`, `medium`, `high`,
  and `highest`.
- `radius`: local shape override. Current public values are `rounded` and
  `square`; `pill` is outside the current Card contract.
- `shadow`: static or stateful elevation, depending on component and schema
  support.
- `border`: Card or CardAction visibility override, independent of emphasis and shadow.
- `clipContent`: clips overflowing content to the component boundary. It adds no spacing. When the
  border is completely hidden, clipping also removes its geometry so a differently colored child
  region can reach the outer edge without a rim of the parent surface.

Static Card also accepts optional `neutralComplementary` and `primaryComplementary` surfaces when
the preset publishes them. The companion uses the base intent's border and frame. CardAction
continues to accept only intents with authored interactive state recipes.

`Card.shadow` accepts `boolean | ElementSizeValue`. A boolean chooses the
component default shadow behavior; an explicit size value selects a static
shadow level from the generated catalog.

`CardAction.shadow` is boolean because the interactive component follows the
component's stateful shadow recipe.

## Border And Shadow

Card borders and shadows are separate visual concerns.

On both Card and CardAction, omitted `border` follows the preset decision for the
segment, theme, consumed context and emphasis. Use true or false for a local override.

```tsx
<Card />
<Card border={false} />
<Card border />
<Card border={false} shadow />
<Card border shadow />
<CardAction border={false} shadow />
<CardAction border shadow />
```

The preset owns visibility in `options.border` and intent-specific colors in palettes.
The Web Builder publishes on/off classes and the resolved boolean in the palette-local
`b` bucket. React selects available classes without calculating colors or contrast.
Migrate the former explicit adaptive value by omitting the prop. CardAction keeps
interaction deltas when the preset hides its Rest border. Explicit `border={false}`
suppresses border paint in every state, independently of shadow.

The former `flushContent` option is replaced by `clipContent` on both components. Content spacing
is always composed independently; clipping does not remove consumer-authored padding.

## CardAction State

`CardAction` supports controlled and uncontrolled selected state:

- `controlState`
- `defaultControlState`
- `onControlStateChange`

When `CardAction` represents a selected card, it exposes the selected state
through `aria-pressed`.

`status="pending"` is a terminal visual projection. On CardAction it remains
actionable and does not add busy, disabled, or other ARIA semantics; operational
pending behavior is currently owned only by Button.

Disabled takes precedence over Pending. Both terminal visual states suppress native interaction
styling and transient projected states. They also suspend the Selected visual marker while
preserving `controlState` and `aria-pressed`. The surface and descendant context use the authored
terminal output or Rest fallback together. Leaving the terminal state restores the Selected
appearance if the control is still selected. Focus indication remains independent of shadow.

Use selected state only when the card itself is the selectable item. Do not make
`CardAction` selected only because a child control inside the card is on. In
that composition, the child control owns the selected/checked state and the
parent card may still use hover, pressed, focus, and shadow feedback to
communicate that the card is clickable.

`interactionLocked` blocks activation without applying disabled or read-only
visual states. It is for temporary interaction gates, such as async work in
flight.

`interactionStateSource="bounds"` is an opt-in composition mode for cases where
another interactive control is visually layered over a `CardAction` while the
card remains the larger clickable surface. It keeps the normal button
semantics, click handling, selected state, `disabled`, and `interactionLocked`
contracts unchanged, but projects hover and pressed visual state while the
pointer is within the card bounds even if the browser hit-test lands on the
overlaid control. Use it only for these overlay compositions. The child control
still owns its own checked/selected state and interaction feedback.

Bounds mode observes the primary pointer and projects Pressed only while that pointer remains
inside the Card after starting a press there. Pressed suppresses Hover, including native hover
styling. Leaving the bounds clears Pressed until the same active pointer re-enters; releasing it,
cancelling it, leaving the window, or losing window focus ends the press. Pointer transitions to
another element in the same window do not clear the bounds state. Overlaid controls must be DOM
siblings rather than interactive descendants of the native button.

## Showcase Surface Usage

When Showcase examples need bounded Card surfaces, they should render `Card`/`CardAction`.
Continuous regions such as page bands and internal footers use `Container`; local CSS must not
invent their colors.

Card and CardAction accept an `-alt` suffix on supported intents, for example
`intent="primary-alt"`. The base intent continues to select the frame family.
The fill, contour and descendant map use the same variant. A missing Alternative
class selects Standard for that coordinate.

Visual pickers use canonical Standard Rest from the loaded palette. Selecting
Alternative in a Card example leaves the canvas and supporting surfaces unchanged.

If two semantic Card combinations resolve to the same visible background, a
picker should show one visual option instead of duplicate swatches. For example,
in the current light theme, `neutral.low` and `primary.low` may both resolve to
the same white/base surface.

## Optional translucency

Use `translucencyEffect="low"`, `"medium"` or `"high"` for an opted-in root.
Use `backdropBlurEffect="low" | "medium" | "high"` to soften the scene behind the root.
Omitted or false blur leaves explicit translucency independent. With blur active,
omitting translucency uses the optional preset preference where available.
Pass `translucencyEffect={false}` to keep the original fill even with blur.
An opaque fill hides the blur. See [Backdrop blur](../../../../../../docs/definitions/global-effects.md#backdrop-blur).
The shared CSS bridge changes only background alpha and keeps the original output
context. See [Translucency](../../../../../../docs/definitions/global-effects.md#translucency).
