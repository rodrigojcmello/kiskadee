# Slider Feature Inventory

This file is the first durable specification for the styled React `Slider`.
It records the current behavior, schema slots, artifact options, and known deferrals
so future Slider work can start from a shared document instead of chat history.

Use this document like `switch/switch-features.md`: it is a component contract
inventory, not a Showcase-only usage guide.

## Scope

This document covers the public styled component exported by
`@kiskadee/react-components`.

- Public component: `Slider`.
- Public hook: `useSliderArtifactConfig`.
- Public props/type exports: `SliderProps`, `SliderStatus`,
  `SliderActivationFeedback`,
  `SliderClassNames`, `SliderMark`, `SliderThumbIcon`, `SliderThumbIconDetails`,
  `SliderMarks`, `SliderSelectionMode`, `SliderValueAnimationOption`,
  `SliderSnapAnimationOption`, `SliderThumbStepBehaviorOption`,
  `SliderThumbCrossingOption`, `SliderMarkPlacementOption`,
  `SliderEdgeLabelPlacementOption`, `SliderEdgeLabelAlignmentOption`,
  `SliderThumbEdgeOption`, `SliderFillOriginOption`, `SliderFillOriginMarkOption`,
  `SliderClassesMap`, `SliderModeClassesMap`, `SliderVariantClassesMap`, and
  `SliderArtifactConfig`.
- Shared value helper: `RollingNumber`.
- Headless primitive: `HeadlessSlider` from `@kiskadee/react-headless`.
- Current layout scope: horizontal only.
- Current topology: `variant: "standard"` and `mode: "base"`.

Vertical Slider is intentionally out of V1. A vertical control is not only a
rotated horizontal track; it needs separate placement rules for labels, lateral
edge content, value indicators, marks, summaries, and helper content.

This document does not redefine broad architecture. For cross-cutting rules,
prefer the canonical docs:

- [`component-architecture.md`](../component-architecture.md)
- [`schema-option-overrides.md`](../schema-option-overrides.md)
- [`component-style-emission-overrides.md`](../../../../../web-builder/docs/definitions/component-style-emission-overrides.md)
- [`style-emission-policy.md`](../../../../../web-builder/docs/definitions/style-emission-policy.md)

## Public API

### Value And Behavior Props

`Slider` inherits its state and accessibility model from the headless slider
primitive.

| Prop | Current rule |
| --- | --- |
| `selectionMode` | Selects `single` or `range`. If omitted, arrays in `value` or `defaultValue` imply `range`; otherwise the Slider is `single`. |
| `value` | Controlled value. A single Slider uses `number`; a range Slider uses `[number, number]`. |
| `defaultValue` | Initial uncontrolled value. Values are normalized to bounds and step. |
| `onValueChange` | Called when the committed semantic value changes. It is not called for no-op changes, disabled controls, or read-only controls. |
| `min` / `max` | Numeric bounds. Defaults are `0` and `100`. If `max <= min`, headless normalizes `max` to `min + step`. |
| `step` | Numeric value grid. Defaults to `1`; invalid or non-positive values fall back to `1`. |
| `disabled` | Blocks pointer and keyboard value changes and removes thumb tab stops. |
| `readOnly` | Keeps the control focusable/readable but blocks value changes. |
| `required` | Projects required semantics. It does not inject a visual required or optional indicator. |
| `status` | Optional projected visual status. Supported values come from `SliderStatus`: `hover`, `pressed`, `focus`, `pending`, `disabled`, and `readOnly`. `pending` is visual-only for Slider and does not block value changes or add ARIA semantics. `selected` and `filled` are excluded because Slider selection is numeric range state, not a boolean state. |
| `formatValue` | Formats visible value summary and value indicators. Receives the thumb value and thumb index. |
| `getAriaValueText` | Formats `aria-valuetext` for each thumb. |
| `aria-label` / `aria-labelledby` | When no visible `label` is rendered, these inherited props are forwarded to the rendered thumb instead of naming only the wrapper. |
| `thumbAriaLabels` | Optional per-thumb accessible labels: `{ start, end }`. Use this for range sliders when each thumb needs a distinct name. |
| `thumbAriaLabelledBy` | Optional per-thumb accessible label references: `{ start, end }`. This takes precedence over `thumbAriaLabels` for the matching thumb. |
| `thumbCrossing` | Optional per-instance override for range pointer dragging. Supports `"prevent"` and `"swap"`. |

The rendered thumb is a focusable `span` with `role="slider"`,
`aria-orientation="horizontal"`, and `aria-valuemin`, `aria-valuemax`,
`aria-valuenow`, and `aria-valuetext`. Range mode renders two independent
slider thumbs. When a visible `label` exists, each thumb falls back to that
label through `aria-labelledby` unless a per-thumb naming prop overrides it.

`thumbCrossing` affects range sliders only. With `"prevent"`, each thumb is
blocked by the other thumb. With `"swap"`, pointer drag can cross the other
thumb; when that happens, the active thumb switches to the opposite side of the
range and continues following the pointer. The public `value` and
`onValueChange` contract remains ordered as `[lower, upper]`. Keyboard behavior
still uses the `"prevent"` model because `start` and `end` are semantic lower
and upper values, not fixed physical thumb identities. For the same reason,
`thumbAriaLabels.start` and `thumbAriaLabels.end` name the current lower and
upper values.

Range thumbs expose dynamic ARIA limits that match the keyboard contract. The
lower thumb uses the current upper value as `aria-valuemax`; the upper thumb
uses the current lower value as `aria-valuemin`. Single-value sliders continue
to expose the global `min` and `max`.

### Visual And Artifact Props

| Prop | Current rule |
| --- | --- |
| `size` | Selects generated size classes. Default: `md`. |
| `emphasis` | Selects the color emphasis bucket. Default: `medium`. |
| `intent` | Selects the Slider intent. Default: `neutral`. |
| `radius` | Per-instance override for generated radius classes. Supported values are `rounded`, `square`, and `pill`. |
| `variant` | Current public variant. Default comes from the component artifact, falling back to `standard`. |
| `mode` | Current public mode inside `standard`. Default comes from the component artifact, falling back to `base`. |
| `label` | Optional field label shown above the control row. |
| `labelAdornment` | Optional inline adornment after the label, such as an info affordance. |
| `optionalIndicator` | Optional label-adjacent content rendered only when explicitly provided. The recommended text pattern is `"(optional)"`; localization remains consumer-owned. |
| `helperText` | Optional helper copy below the control row. |
| `marks` | Scale content and visual marker configuration. Supports `"none"`, `"step"`, or an explicit array of `{ value, label?, icon? }`. `label` is the only source for scale labels, including `min` and `max`. `icon` is supported only on exact `min` and `max` marks. |
| `markInterval` | Optional visual interval for generated marks when `marks="step"`. If omitted, generated marks use the semantic `step`. |
| `edgeMarks` | Controls whether rendered marks include edge marks at `min` and `max`. Supports `"include"` and `"exclude"`. |
| `markPlacement` | Controls where visual marks (`e15`) and the optional origin mark (`e18`) sit relative to the track. Supports `"track"`, `"above"`, and `"below"`. |
| `markLabelPlacement` | Controls where `e16` mark labels sit relative to the track. Supports `"adaptive"`, `"above"`, and `"below"`. |
| `edgeLabelPlacement` | Controls whether edge labels render as track labels, endpoint labels, or adapt by layout. Supports `"markLabels"`, `"endpoints"`, and `"adaptive"`. Default: `"markLabels"`. |
| `edgeLabelAlignment` | Controls how `min`/`max` labels align when rendered as track labels. Supports `"inside"`, `"center"`, and `"adaptive"`. Default: `"inside"`. |
| `thumbEdge` | Controls the horizontal value plane at the track edges. Supports `"overflow"` and `"contain"`. Default: `"contain"`. |
| `fillOrigin` | Controls the active track origin in single-value sliders. Supports `"min"`, `"center"`, or a finite numeric value inside the range. Range sliders ignore it. |
| `fillOriginMark` | Controls whether the neutral origin is rendered as a separate mark (`e18`). Supports `"none"` and `"auto"`. |
| `valueDisplay` | Controls selected value display: `"none"`, `"tooltip"`, `"summary"`, `"both"`, or `"auto"`. |
| `valueSummaryPlacement` | Controls where the read-only summary (`e3`) appears when rendered. Supports `"headerEnd"` and `"controlEnd"`. |
| `valueSummaryWidth` | Optional pixel width reservation for the read-only summary when `valueSummaryPlacement="controlEnd"`. |
| `valueAnimation` | Optional per-instance override for how selected values are visually rendered. Supports `"none"` and `"rolling"`. |
| `snapAnimation` | Optional per-instance override for thumb position settling after pointer release. Supports `"none"` and `"smooth"`. |
| `thumbStepBehavior` | Controls how the thumb behaves relative to the semantic `step`. Supports `"snap"`, `"hold"`, and `"stops"`. |
| `thumbIcon` | Optional decorative icon rendered inside each thumb. Accepts a React node or a render function that receives the current visual thumb value. |
| `onInteractionValueChange` | Runtime callback for pointer-drag preview values. Does not replace `onValueChange`, which remains the committed-value channel. |
| `activationFeedback` | Optional per-instance override for the schema/artifact activation feedback effect. Supports `false` to disable and `"active"` for static preview. |
| `className` | Merged into the root `e1` slot. |
| `classNames` | Escape hatch for schema element slots `e1` through `e20`. |

`valueDisplay="tooltip"` renders a value indicator near each thumb. The value
indicator includes a fixed structural arrow with a slightly rounded tip that
points toward the track.
`valueDisplay="summary"` renders an out-of-track value summary.
`valueDisplay="both"` renders both surfaces.
`valueDisplay="auto"` renders the summary continuously and shows a tooltip-style
indicator for the active thumb during pointer/touch drag.
`valueSummaryPlacement="headerEnd"` keeps the summary in the header row at the
logical end of the field label. `valueSummaryPlacement="controlEnd"` renders
the same read-only summary at the logical end of the control row, after the
track and endpoint content. This is not an editable input contract.
`valueSummaryWidth` accepts a number in pixels and is consumed as a minimum
inline size only for `controlEnd`, preventing track shifts when the summary
changes between values such as `0%`, `10%`, and `100%`. If omitted, the summary
keeps its natural content width.

`formatValue` owns the value text. `valueAnimation` only changes how selected
values are presented on the visual value surfaces. With `valueAnimation="rolling"`,
the styled Slider uses the shared `RollingNumber` helper for value indicators
and summaries when `formatValue` returns a string or number. If `formatValue`
returns a complex React node, the value is rendered statically. Mark labels,
edge labels, helper text, and accessible value text are not animated by this
option.

### Value Presentation Contract

Slider value presentation is split across three separate contracts:

- `formatValue` owns visible value formatting for selected values.
- `getAriaValueText` owns accessible value text for each thumb.
- `valueDisplay` owns which visual value surface is rendered.
- `valueSummaryPlacement` owns where the read-only summary surface is rendered.
- `valueSummaryWidth` optionally reserves the control-end summary column.

Do not use mark labels, edge labels, or endpoint labels as selected-value
surfaces. Those labels describe the scale. Selected values belong to either the
summary surface (`e3`) or the thumb value indicator (`e14`).

Both selected-value surfaces use tabular numerals structurally so same-length
numeric updates do not resize the summary/tooltip and shift the track. This is
rendering stability, not a schema typography token.

The implemented `valueDisplay` modes are:

- `"none"`: render no selected-value surface.
- `"summary"`: render only the out-of-track value summary in `e3`.
- `"tooltip"`: render persistent tooltip-style value indicators in `e14`.
- `"both"`: render summary and tooltip-style indicators at the same time.
- `"auto"`: render summary continuously and render a tooltip-style indicator
  only for the active thumb during pointer/touch drag.

`valueDisplay="auto"` means:

- always render the summary surface (`e3`);
- during pointer/touch thumb interaction, also render a tooltip-style value
  indicator (`e14`) for the active thumb;
- in range mode, render the active thumb indicator only while dragging so the
  inactive thumb does not cover or duplicate the value being manipulated;
- after pointer release or cancellation, remove the tooltip-style indicator and
  keep the summary surface;
- keyboard changes keep the summary surface in the first implementation unless
  a future accessibility review defines a focused keyboard tooltip behavior.

`auto` is an interaction presentation mode, not a formatter and not a motion
option. It must keep using `formatValue` for the displayed text,
`getAriaValueText` for assistive text, `valueAnimation` for text animation, and
`snapAnimation` for position settling.

`valueAnimation="rolling"` applies to whichever selected-value surface is
currently rendered. In `auto`, this means the summary can roll continuously and
the active tooltip can roll during drag, as long as `formatValue` returns a
string or number. Complex React nodes still render statically.

The resolution order for `valueDisplay` remains:

1. `Slider` prop;
2. `components.slider.options.valueDisplay` from the loaded artifact/preset;
3. local default from the styled Slider.

Do not add a separate prop such as `showTooltipOnDrag`. The interaction rule is
part of the selected `valueDisplay` mode, while tooltip geometry, summary
position, and input composition remain separate contracts. Summary position is
controlled by `valueSummaryPlacement`; editable input composition remains a
future Slider + TextField concern.

`onInteractionValueChange` exposes the same transient pointer-drag value used
by the thumb, active track, tooltip, and summary preview. It is a runtime React
callback, not a schema/artifact option. Consumers can use it for external
previews, icon swaps, or temporary readouts without treating the value as
committed. `onValueChange` remains the committed-value callback.

`thumbStepBehavior` owns the relation between pointer drag and the semantic `step`
grid:

- `thumbStepBehavior="snap"` keeps the thumb free during drag and moves it to the
  nearest semantic `step` on release. This is the default and preserves the
  original behavior.
- `thumbStepBehavior="hold"` keeps the thumb free during drag and leaves the visual
  thumb where it was released. The semantic value, ARIA value, summary, tooltip,
  and `onValueChange` still use the nearest `step`. The held visual preview is
  associated with that committed semantic value; a controlled parent that
  rejects the commit or later provides another value clears the preview.
- `thumbStepBehavior="stops"` moves the thumb on the semantic `step` grid during
  drag, so there is no release correction.

`snapAnimation` owns only the visual transition used by `thumbStepBehavior="snap"`.
It is separate from `valueAnimation`: `snapAnimation` moves the thumb, tooltip,
and active track after pointer release, while `valueAnimation` animates the
text shown inside value surfaces. Programmatic or externally controlled `value`
changes do not automatically enter the settling state in this contract.

### Activation Feedback

Slider activation feedback is a schema/artifact effect, following the same
global/component recipe model used by Switch. The styled prop is only a local
override:

- omitted: use the current design system artifact;
- `false`: disable the effect for this instance;
- `"active"`: force a static preview state.

The effect host is `e10`, the thumb wrapper. `e11` remains the thumb inner and
must not own the effect state. This is important for presets such as Fluent 2,
where the wrapper and inner thumb can have independent borders, fills, and
radius values.

Range sliders render two physical `e10` instances. The generated base
activation-feedback classes are shared by the slot, but the active structural
class `k-afxa` is applied per rendered thumb instance. A track click uses the
thumb index chosen by `HeadlessSlider`, so only the thumb that will move gets
the activation feedback. Keyboard value changes do not trigger activation
feedback; the effect represents physical pointer/touch interaction.

## Schema And Artifact Contract

### Elements

Slider uses twenty canonical schema element slots:

| Element | Meaning |
| --- | --- |
| `e1` | Root field wrapper and projected state scope. |
| `e2` | Optional field label. |
| `e3` | Optional value summary. |
| `e4` | Control row that groups lateral edge content and track and owns the minimum control lane height. |
| `e5` | Internal lateral edge content wrapper. |
| `e6` | Internal lateral edge icon. |
| `e7` | Internal lateral edge label/value. |
| `e8` | Track / rail. |
| `e9` | Active track / selected interval. |
| `e10` | Thumb / handle wrapper. |
| `e11` | Thumb inner. |
| `e12` | Optional thumb-with-icon host geometry override. |
| `e13` | Optional thumb-with-icon inner geometry override. |
| `e14` | Value indicator / tooltip. |
| `e15` | Mark / visual step marker. |
| `e16` | Mark label. |
| `e17` | Helper text. |
| `e18` | Origin mark / neutral tick. |
| `e19` | Optional thumb icon. |
| `e20` | Optional indicator rendered with the field label. |

Current Slider topology is variant-driven:

- `variant`: `standard`
- `mode`: `base`

The current schema option values are:

- `valueDisplay`: `none`, `tooltip`, `summary`, `both`, `auto`
- `valueAnimation`: `none`, `rolling`
- `snapAnimation`: `none`, `smooth`
- `thumbCrossing`: `prevent`, `swap`
- `marks`: `none`, `step`
- `edgeMarks`: `include`, `exclude`
- `markPlacement`: `track`, `above`, `below`
- `markLabelPlacement`: `adaptive`, `above`, `below`
- `edgeLabelPlacement`: `markLabels`, `endpoints`, `adaptive`
- `edgeLabelAlignment`: `inside`, `center`, `adaptive`
- `thumbEdge`: `overflow`, `contain`
- `fillOrigin`: `min`, `center`, or a finite number
- `fillOriginMark`: `none`, `auto`

`snapAnimation`, `thumbCrossing`, `marks`, `edgeMarks`, `markPlacement`,
`markLabelPlacement`, `edgeLabelPlacement`, `edgeLabelAlignment`,
`thumbEdge`, `fillOrigin`, and `fillOriginMark` are top-level
component options because they describe behavioral or visual defaults for the
component. Consumers can still override them per instance.

`components.slider.effects.activationFeedback` defines the component-level
activation feedback recipe. When present, the web builder treats `e10` as the
Slider activation-feedback host and emits the effect buckets consumed by the
styled runtime.

`components.slider.effects.shadow` can target `e10` for the thumb wrapper and
`e14` for tooltip-style value indicators. Shadow remains a preset-authored
visual effect, not structural Sass.

### Schema-Owned Layout Spacing

Slider structural CSS may consume schema-emitted variables, but spacing values
belong to schema scales:

- `e3.marginLeft` separates the field label from the value summary.
- `e4.boxHeight` defines the minimum control lane height. Structural CSS consumes
  it as a token so endpoint text can grow while icons and the track remain
  centered in the resulting lane.
- `e4.marginTop` separates the header row from the control row.
- `e4.paddingTop` reserves an above-track layout lane when persistent mark labels
  render above the track. If persistent tooltips also reserve above-track space,
  structural CSS uses the larger of the two reserves instead of adding them.
- `e4.paddingBottom` reserves a below-track layout lane when persistent mark
  labels render below the track. This keeps below-track labels from colliding
  with helper text or the next block.
- `e5.marginLeft` and `e5.marginRight` separate lateral edge content from the
  track.
- `e5.paddingLeft` defines the internal lateral edge content gap. Structural CSS
  consumes it as the `column-gap` between edge items so both `icon -> label` and
  `label -> icon` compositions use the same schema-owned spacing.
- `e8.boxWidth` is consumed structurally as the minimum useful track width.
- `e12.boxWidth` and `e12.boxHeight` optionally replace the `e10` host
  dimensions when `thumbIcon` is present.
- `e13.boxWidth` and `e13.boxHeight` optionally replace the `e11` inner
  dimensions when `thumbIcon` is present.
- `e14.boxHeight` sets the minimum value indicator height. The rendered indicator
  may grow when its typography needs more block space.
- `e14.marginTop` reserves the above-track lane for persistent tooltip-style
  value indicators. It is emitted as a token and consumed by the control row; it
  does not apply CSS `margin-top` to the tooltip itself. Runtime preserves that
  authored reserve at the nominal indicator height and adds only the rendered
  growth beyond the authored `boxHeight`. If mark labels also reserve
  above-track space, structural CSS uses the larger of the two reserves instead
  of adding them.
- `e14.paddingLeft` and `e14.paddingRight` set the value indicator horizontal
  padding.
- Tooltip-style value indicators are positioned by fixed structural arrow
  geometry. The arrow overlaps the tooltip body by `2px` and keeps a fixed `2px`
  visual clearance from the thumb. Structural CSS also compensates the emitted
  `e10.borderWidth` token because absolute children position from the thumb
  padding box, not from its border box. This clearance is intentionally not
  customizable through schema.
- `e15.marginTop` offsets visual marks below the track when
  `markPlacement="below"`.
- `e15.marginBottom` offsets visual marks above the track when
  `markPlacement="above"`.
- `e16.marginTop` offsets mark labels below the track.
- `e16.marginBottom` offsets mark labels above the track.
- `e17.marginTop` separates helper text from the control row.
- `e18.marginTop` offsets the origin mark below the track when
  `markPlacement="below"`.
- `e18.marginBottom` offsets the origin mark above the track when
  `markPlacement="above"`.
- `e19.boxWidth` and `e19.boxHeight` define the decorative thumb icon slot.
- `e20.marginLeft` separates the optional indicator from the field label. It is
  emitted as a token and consumed structurally as logical inline-start spacing.

Do not add gap-like Slider scale attributes for these relationships. Use
margin, padding, or existing box scales, then let structural CSS consume the
generated token in the specific DOM relationship.

Tooltip-style value indicators (`e14`) remain overlay geometry. Persistent
tooltips in `valueDisplay="tooltip"` and `"both"` reserve an above-track lane
through `e14.marginTop`; transient tooltips in `valueDisplay="auto"` do not
reserve that lane and may overlap the field label or summary during drag. Mark
label placement remains a separate token source owned by `e4.paddingTop` and
`e4.paddingBottom`. Above the track, tooltip reserve and mark-label reserve are
unified with `max(...)`, so combining both does not create stacked vertical
space. Below the track, only mark labels reserve space.

### Radius Ownership

Slider radius follows the shared Kiskadee radius model: `rounded`, `pill`, and
`square` are semantic modes selected globally or per instance, while the schema
defines the physical radius value for each element inside each mode.

Runtime precedence is:

1. `Slider` prop `radius`;
2. preset `global.radius`;
3. `DEFAULT_SLIDER_RADIUS`.

The styled Slider currently resolves the selected radius mode for:

- `e8`: track;
- `e9`: active track;
- `e10`: thumb wrapper;
- `e11`: thumb inner;
- `e12`: thumb-with-icon host geometry override;
- `e13`: thumb-with-icon inner geometry override;
- `e14`: value indicator / tooltip;
- `e15`: mark.
- `e19` is not radius-aware; it is an icon slot centered inside the thumb.
- `e20` is not radius-aware; it is label-adjacent text content.

Do not add per-element radius props such as `trackRadius`, `thumbRadius`, or
`tooltipRadius` only to support showcase experimentation. If a preset wants the
component mode to be `pill` but one Slider element should remain square, the
preset should encode that directly in the element schema by setting that
element's `pill` border radius value to `0`. Likewise, a preset can make the
thumb fully circular, the tooltip softly rounded, and the track square while
still exposing only one public radius mode.

Example:

```ts
e8: {
  // Track is square even when the component radius mode is pill.
  scales: {
    borderRadius: {
      rounded: 2,
      pill: 0,
      square: 0
    }
  }
}

e10: {
  // Thumb wrapper remains circular in pill mode.
  scales: {
    borderRadius: {
      rounded: 12,
      pill: 999,
      square: 0
    }
  }
}
```

This keeps the public contract small: consumers select the radius mode, and the
design system decides what that mode means for each Slider element. Reopen a
per-element radius API only if multiple components need the same runtime
override pattern and schema-owned mode values are not enough.

### Component Artifact

`web-builder` may emit `components/slider.kiskadee.json` with:

- component options: `variant`, `valueDisplay`, `valueSummaryPlacement`,
  `valueAnimation`, `snapAnimation`, `thumbStepBehavior`, `thumbCrossing`,
  `marks`, `markInterval`, `edgeMarks`, `markPlacement`, `markLabelPlacement`,
  `edgeLabelPlacement`, `edgeLabelAlignment`, `thumbEdge`, `fillOrigin`, and
  `fillOriginMark`;
- component effects: currently `activationFeedback`;
- variant-local options: currently `standard.options.mode`.

Fallback order for component options:

1. current loaded Slider component artifact;
2. previous loaded Slider component artifact during a provider swap;
3. local defaults from `Slider.class-names.ts`.

The generated class map remains the source of truth for visual styling. The
React component resolves classes from `classesMap.slider` and
`useComponentClassMap("slider", ...)`, then composes structural classes around
that generated map.

## Rendering Model

The styled `Slider` composes the headless slider primitive:

```txt
HeadlessSlider.Root
  optional header
    optional HeadlessSlider.FieldLabel
      optional HeadlessSlider.OptionalIndicator
    optional HeadlessSlider.ValueSummary
  HeadlessSlider.ControlRow
    optional start HeadlessSlider.Endpoint derived from min mark
      optional HeadlessSlider.EndpointIcon from min mark icon
      optional HeadlessSlider.EndpointLabel from min mark label
    HeadlessSlider.Track
      HeadlessSlider.ActiveTrack
      optional HeadlessSlider.OriginMark
      optional HeadlessSlider.Mark list
      optional HeadlessSlider.MarkLabel list
      HeadlessSlider.Thumb index=0
        HeadlessSlider.ThumbInner
        optional HeadlessSlider.ThumbIcon
      optional HeadlessSlider.Thumb index=1
        HeadlessSlider.ThumbInner
        optional HeadlessSlider.ThumbIcon
      optional HeadlessSlider.ValueIndicator list
    optional end HeadlessSlider.Endpoint derived from max mark
  optional HeadlessSlider.HelperText
```

Rules to preserve:

- The root is a field wrapper, not a native form input.
- Each thumb owns its own accessible slider semantics.
- The track owns pointer capture and maps pointer position to a value. Only the
  primary pointer with the primary button can begin and continue interaction;
  other pointer identities cannot take over an active drag.
- Grabbing a thumb preserves the signed horizontal distance between the pointer
  and its rendered center throughout movement and release. Clicking the track
  uses zero offset and positions the nearest thumb at the pointer. The offset
  belongs to the gesture, survives range-thumb swaps, and resets on release or
  cancellation. Bounds, crossing prevention, and step snapping still apply.
- `label` names the control and is connected to thumbs through
  `aria-labelledby`.
- `optionalIndicator` is opt-in content inside the field label. It participates
  in the accessible name and is never inferred from `required`.
- When `label` is omitted, the styled component must not leave the thumbs
  pointing at a non-rendered label. Consumers can provide `aria-label`,
  `aria-labelledby`, `thumbAriaLabels`, or `thumbAriaLabelledBy`.
- `helperText` is connected through `aria-describedby`.
- Edge icons come from exact `min` and `max` marks. They are decorative by
  default, render laterally through `e6`, and should be paintable through
  `currentColor`.
- Thumb icons come from the `thumbIcon` prop. They are decorative by default,
  render inside each thumb through `e19`, and should be paintable through
  `currentColor`. The native slider semantics, visible `label`,
  `thumbAriaLabels`, and `thumbAriaLabelledBy` still own accessibility.
- The presence of `thumbIcon` activates `e12` over the same DOM node as `e10`
  and `e13` over the same DOM node as `e11` when the preset declares those
  elements. The render function result does not toggle geometry during drag.
- Presets that omit `e12` or `e13` keep the corresponding `e10` or `e11`
  dimensions without fallback arithmetic in the component.
- Sandbox 3 is the initial geometry experiment. Its `e12` and `e13` dimensions
  are the same at each scale and are `8px` larger than the corresponding base
  thumb: `26`, `28`, `30`, `32`, and `36px` from `s:sm:3` through `s:lg:1`.
- Marks are visual; they do not become separate interactive controls.
- `classNames.e10` stays attached to each rendered thumb wrapper.
- `classNames.e11` stays attached to each rendered thumb inner.
- `classNames.e12` conditionally overlays the rendered thumb wrapper when the
  preset provides icon-thumb host geometry.
- `classNames.e13` conditionally overlays the rendered thumb inner when the
  preset provides icon-thumb inner geometry.
- `classNames.e19` stays attached to optional decorative thumb icons rendered
  inside each thumb. The icon slot must not affect thumb measurement, focus,
  activation feedback, or motion geometry.
- `classNames.e20` stays attached to the optional indicator rendered inside the
  field label.
- `classNames.e15` stays attached to each rendered mark.

## Values, Drag, And Step

Slider values are normalized to `min`, `max`, and `step`.

Pointer interaction uses two phases:

- during drag, the active thumb visually follows the cursor continuously within
  bounds;
- on pointer release, the committed value is rounded to the nearest `step`.

This keeps stepped sliders from feeling locked while still committing values to
the same grid used by keyboard interaction and controlled state.

Keyboard interaction is step-based:

- `ArrowRight` and `ArrowUp` increment by one step.
- `ArrowLeft` and `ArrowDown` decrement by one step.
- `PageUp` increments by ten steps.
- `PageDown` decrements by ten steps.
- `Home` moves to the lower bound, or to the other thumb in range mode when
  needed to preserve ordering.
- `End` moves to the upper bound, or to the other thumb in range mode when
  needed to preserve ordering.

Range mode emits ordered values. The pointer-drag crossing behavior is selected
by `thumbCrossing`:

- `thumbCrossing="prevent"` blocks each thumb at the other thumb;
- `thumbCrossing="swap"` lets the active pointer drag cross the other thumb and
  swaps the active semantic side when the values cross.

Clicking the track chooses the nearest thumb, keeping the previous active thumb
when distances tie.

## Marks And Labels

The track line is `e8`. The thumb wrapper is `e10`, and its visual inner layer
is `e11`. Visual markers on the line are `e15`. Optional text attached to
marker values is `e16`.

`marks="step"` generates automatic visual marks between `min` and `max`, capped
at 101 generated marks. By default these marks use the semantic `step`.
`markInterval` can override only the visual mark interval:

```tsx
<Slider step={1} marks="step" markInterval={25} />
```

In this example the Slider value remains semantically granular by `1`, while
the visual marks render at `0`, `25`, `50`, `75`, and `100`.

`edgeMarks` controls whether the rendered visual mark set (`e15`) includes
boundary values:

- `edgeMarks="include"` renders visual marks at `min`, intermediate steps, and
  `max`.
- `edgeMarks="exclude"` renders only intermediate visual marks.

`edgeMarks` is resolved from the component prop first, then from the
schema/artifact option, then from the default `"include"`. It applies after mark
normalization and affects visual marks only. Labels and icons declared on exact
`min` and `max` marks are still available to lateral edge composition and
`edgeLabelPlacement`.

Marks do not define the semantic value grid. `step` defines semantic values and
also defines the stops used by `thumbStepBehavior="stops"`. When a Slider uses large
steps with `thumbStepBehavior="stops"`, authors should usually render matching
marks for clarity, but the component does not require that relationship.

`markPlacement` controls the physical placement of visual marks (`e15`):

- `markPlacement="track"` keeps the mark centered on the track plane;
- `markPlacement="above"` moves the mark above the track using
  `e15.marginBottom`;
- `markPlacement="below"` moves the mark below the track using
  `e15.marginTop`.

This does not create a second mark element. Dots, ticks, and off-track marks are
all still rendered through `e15`, so presets keep one mark color, size, radius,
and selected-state contract. The separate `e18` origin mark exists only for the
neutral origin marker described below.

`markLabelPlacement` controls only mark labels (`e16`):

- `markLabelPlacement="below"` places labels below the track using
  `e16.marginTop`;
- `markLabelPlacement="above"` places labels above the track using
  `e16.marginBottom`;
- `markLabelPlacement="adaptive"` uses the [shared interaction profile](../responsive-composition.md#shared-interaction-profile).
  The `touch` profile places labels above the track so a finger leaves them visible.
  The `cursor` profile places them below at any viewport width.

This option does not affect lateral edge labels (`e7`), value summaries (`e3`),
or value indicators/tooltips (`e14`).

`edgeLabelPlacement` controls how scale labels are presented around exact
`min` and `max` marks:

- `edgeLabelPlacement="markLabels"` renders those edge labels as track labels
  (`e16`). This is the default;
- `edgeLabelPlacement="endpoints"` renders those edge labels as lateral
  edge labels (`e7`) and does not render intermediate mark labels;
- `edgeLabelPlacement="adaptive"` resolves at runtime from the shared
  `isCompactViewport` layout environment. Compact viewports use `markLabels`;
  non-compact viewports use `endpoints`.

`endpoints` is an exclusive lateral scale mode: visual marks still render, but
intermediate `marks[].label` values do not render as `e16`. This prevents mixing
lateral edge labels with track labels in the same Slider.

`edgeLabelAlignment` controls how edge labels align when
`edgeLabelPlacement` resolves to `markLabels`:

- `edgeLabelAlignment="center"` keeps the current centered geometry;
- `edgeLabelAlignment="inside"` aligns the `min` label start to the track
  start and the `max` label end to the track end. This is the default;
- `edgeLabelAlignment="adaptive"` resolves at runtime from the shared
  `isCompactViewport` layout environment. Compact viewports use `inside`;
  non-compact viewports use `center`.

This is not collision handling for all labels. Intermediate mark labels remain
centered on their marks. If a design system chooses `center` and needs extra
room for large edge labels, reserve that space outside the Slider, such as on a
wrapper or card content container.

Intermediate mark labels always render as track labels (`e16`). `marks` remains
the single source for scale labels and edge icon content:

```tsx
<Slider
  min={0}
  max={100}
  marks={[
    { value: 0, label: '0%', icon: '-' },
    { value: 25, label: '25%' },
    { value: 50, label: '50%' },
    { value: 75, label: '75%' },
    { value: 100, label: '100%', icon: '+' }
  ]}
/>
```

Explicit marks accept:

```ts
type SliderMark = {
  value: number;
  label?: ReactNode;
  icon?: ReactNode;
};
```

`marks[].icon` is consumed only when `value` is exactly `min` or `max`.
Intermediate mark icons are intentionally ignored by the styled `Slider`.
The edge icon always renders laterally in `e6`. The edge label follows
`edgeLabelPlacement`: `endpoints` renders it laterally in `e7`,
`markLabels` renders it on the track in `e16`, and `auto` chooses between those
two placements from the shared compact viewport environment.

Only marks inside `[min, max]` render. A mark is projected as selected when it
falls inside the active interval. In single mode, that interval is the resolved
`fillOrigin` to the current thumb value. The default origin is `min`; a
preset or instance can use `"center"` or a finite numeric origin for
center-biased controls. In range mode, the interval is thumb `0` to thumb `1`.
Selected marks also receive the projected `selected` state classes on `e15`, so
presets can style `e15.selected.rest` independently from the unselected mark
color.

`thumbEdge` controls where the thumb can visually sit at the range
boundaries. The component default is `contain`:

- `thumbEdge="overflow"` maps `min` and `max` directly to the track
  edges. A centered thumb can visually overflow the rail, which is the classic
  web slider geometry.
- `thumbEdge="contain"` maps `min` and `max` to the track edges after
  reserving half of the measured thumb width. This is useful for platforms
  where the thumb, not the mark, should own the end stop and stay fully inside
  the rail.

The value contract does not change. This option only changes the visual
coordinate plane used by pointer mapping, marks, labels, tooltips, and thumbs.
The active track uses that same visual plane for intermediate values, but if
the selected interval touches `min` or `max`, the fill is clamped to the
absolute rail edge. This keeps a contained thumb inside the rail without
leaving a selected-track gap at the first or last value.

`fillOrigin` affects single-value sliders only:

- `fillOrigin="min"` fills the active track from `min` to the value;
- `fillOrigin="center"` fills from the midpoint to the value;
- a finite numeric value fills from that value to the current thumb.

`fillOriginMark="auto"` renders `e18` when the resolved active origin is not `min`.
That mark uses the same placement option as `e15` but has a separate schema slot
so a preset can give it a neutral color or shape. `fillOriginMark="none"` never
renders it. This is for neutral-origin sliders such as center-biased controls;
ordinary step marks remain `e15`.

### Selected Mark Color

`e15` owns mark color. The normal mark color comes from `e15.boxColor.rest`.
The selected mark color comes from `e15.boxColor.selected.rest`.

Use this distinction for the two common visual treatments:

- To hide selected marks on the active range, set `e15.selected.rest` to the
  same color as the active track (`e9.rest`).
- To keep selected marks visible on the active range, set `e15.selected.rest`
  to a contrasting color, such as white on a dark active track.

Example:

```ts
boxColor: {
  primary: {
    medium: {
      rest: markOnInactiveTrack,
      selected: {
        rest: markOnActiveTrack
      }
    }
  }
}
```

Selected mark state is projected on the mark element itself. Slider hover,
focus, and pressed states are projected on the Slider root. Because of that,
avoid adding root-inherited mark interaction colors such as `hover: ref(...)`,
`focus: ref(...)`, or `pressed: ref(...)` on `e15` unless the preset explicitly
wants root interaction to recolor all marks. Those inherited rules can override
`e15.selected.rest` while the Slider root is hovered. If a preset only needs a
stable mark color, prefer `rest`, `selected.rest`, and `disabled`.

Visual mark shape belongs to preset schema, not to React logic. A preset can
make `e15` look like a dot, a vertical tick, or another simple marker by
changing generated width, height, border, radius, and color. React still treats
all of those as the same `e15` mark element.

## Geometry, Radius, And Focus

The current structural branch is horizontal `standard/base`.

Preserve these rules:

- `e8` is the positioning plane for `e9`, `e10`, `e15`, `e16`, and `e18`.
- `e9` fills the active range through `--k-sld-start` and `--k-sld-end`.
- `e10` centers on `--k-sld-value`, owns focus semantics, and acts as the
  positioning container for the value indicator.
- `e11` is centered inside `e10` and is pointer-inert.
- `e12` and `e13` are conditional geometry overlays on `e10` and `e11`; they
  do not add DOM layers or own palettes, borders, radius, shadows, or effects.
- `e14` centers inside the corresponding thumb container and is pointer-inert.
  Its authored `boxHeight` remains a minimum so enlarged text can grow the
  tooltip body, and the persistent lane tracks that rendered block size through
  `ResizeObserver`.
  It owns a fixed-size structural arrow through `::after`; the arrow inherits
  the tooltip background, has a fixed softened tip, overlaps the tooltip body by
  `2px`, and includes a fixed `2px` visual clearance from the thumb. The formula
  compensates `e10.borderWidth` when the thumb has a border. Arrow geometry is
  not schema-customizable yet. `e14.marginTop` is a lane-reserve token and does
  not move the tooltip. In `valueDisplay="auto"`, a structural modifier hides
  `e14` unless the matching thumb is currently dragging.
- `e15` uses `--k-sld-mark` for its value position.
- `e16` uses `--k-sld-mark` for its label position.
- `e18` uses `--k-sld-mark` for the resolved active origin position.
- `e19` centers optional thumb icons inside `e10` and is pointer-inert.
- `e20` renders inline with `e2` and consumes schema-owned logical spacing.
- Keyboard-visible focus is drawn on each thumb through global focus variables.

Edge marks and Slider layout spacing need generated geometry variables so the
structural CSS can avoid hardcoding preset sizes. The web-builder policy emits:

- `slider.variants.standard.elements.e8.boxHeight` into `--k-bxh`;
- `slider.variants.standard.elements.e4.boxHeight` into `--k-bxh` for the
  control lane only;
- `slider.variants.standard.elements.e8.boxWidth` into `--k-bxw`;
- `slider.variants.standard.elements.e12.boxWidth` and `.boxHeight` into
  `--k-bxw` and `--k-bxh` for the icon-thumb host override;
- `slider.variants.standard.elements.e13.boxWidth` and `.boxHeight` into
  `--k-bxw` and `--k-bxh` for the icon-thumb inner override;
- Slider layout margins into `--k-mgt`, `--k-mgr`, `--k-mgb`, or `--k-mgl`
  when structural CSS needs conditional spacing;
- `slider.variants.standard.elements.e5.paddingLeft` into `--k-pdl` for the
  endpoint internal content gap;
- `slider.variants.standard.elements.e15.boxWidth` into `--k-bxw`.
- `slider.variants.standard.elements.e18.boxWidth` into `--k-bxw`.

Structural CSS uses those variables to clamp `e15`/`e18` by the larger of half
the track height and half the mark width, position mark labels, separate
endpoint content, and apply header/helper spacing only when the related DOM
composition exists.

For the durable web-builder rule, see:

- [`component-style-emission-overrides.md`](../../../../../web-builder/docs/definitions/component-style-emission-overrides.md)
- [`style-emission-policy.md`](../../../../../web-builder/docs/definitions/style-emission-policy.md)

## Cursor And Touch Policy

Current rules:

- Interactive roots use `cursor: default`.
- The track and thumbs use `cursor: grab` locally because they are direct drag
  targets.
- During pointer drag, the root projects `data-slider-dragging` and the track
  and thumbs use `cursor: grabbing`.
- Disabled and read-only roots use `cursor: not-allowed` and inherit that cursor
  through descendants.
- The root disables text selection and browser tap highlight.
- The track and thumbs use `touch-action: none` so drag remains owned by the
  Slider interaction model.

## Current Internal Structural Names

These names are implementation details, but they are useful when auditing
generated markup, structural CSS, or regressions.

| Name | Meaning |
| --- | --- |
| `k-sld` | Slider structural namespace/root. |
| `k-sld-e1-a` | Root field wrapper. |
| `k-sld-x1-a` | Internal header wrapper for label and value summary. |
| `k-sld-e2-a` | Field label. |
| `k-sld-e3-a` | Value summary. |
| `k-sld-e3a-a` | Value summary placed at the end of the control row. |
| `k-sld-e4-a` | Control row; consumes `e4.boxHeight` as the minimum lane height. |
| `k-sld-e4a-a` | Control row with an above-track mark label reserve lane. |
| `k-sld-e4b-a` | Control row with a below-track mark label reserve lane. |
| `k-sld-e4c-a` | Control row with an above-track persistent value indicator reserve source. |
| `k-sld-e4d-a` | Control row that owns the value summary as its final inline item. |
| `k-sld-x2-a` | Control group that keeps endpoint content and the track centered inside the growing lane. |
| `k-sld-e5-a` | Internal lateral edge content wrapper. |
| `k-sld-e6-a` | Internal lateral edge icon. |
| `k-sld-e7-a` | Internal lateral edge label/value. |
| `k-sld-e8-a` | Track / rail. |
| `k-sld-e9-a` | Active track / selected interval. |
| `k-sld-e10-a` | Thumb / handle wrapper. |
| `k-sld-e11-a` | Thumb inner. |
| `k-sld-e12-a` | Thumb-with-icon host geometry override applied to `e10`. |
| `k-sld-e13-a` | Thumb-with-icon inner geometry override applied to `e11`. |
| `k-sld-e14-a` | Value indicator / tooltip. |
| `k-sld-e14b-a` | Value indicator visible only while its thumb is dragging. |
| `k-sld-e15-a` | Mark / visual step marker. |
| `k-sld-e15a-a` | Mark placed above the track. |
| `k-sld-e15b-a` | Mark placed below the track. |
| `k-sld-e16-a` | Mark label. |
| `k-sld-e16c-a` | Start edge mark label aligned inside the track. |
| `k-sld-e16d-a` | End edge mark label aligned inside the track. |
| `k-sld-e17-a` | Helper text. |
| `k-sld-e18-a` | Origin mark / neutral tick. |
| `k-sld-e18a-a` | Origin mark placed above the track. |
| `k-sld-e18b-a` | Origin mark placed below the track. |
| `k-sld-e19-a` | Optional thumb icon. |
| `k-sld-e20-a` | Optional indicator rendered with the field label. |

The structural branch registry currently uses `a` for the single public Slider
structure. The suffix does not create a public variant or mode.

## Public Contracts Vs Internal Details

### Public Contracts

- `Slider` as the single public styled component.
- `useSliderArtifactConfig` as the component-local artifact hook.
- `SliderProps` public props listed in this document.
- Headless slider semantics: focusable thumbs with `role="slider"`,
  controlled/uncontrolled value, `disabled`, `readOnly`, and keyboard support.
- Schema elements `e1` through `e20`.
- Current schema options and values for `variant`, `mode`, `valueDisplay`,
  `valueSummaryPlacement`, `valueAnimation`, `snapAnimation`, `thumbStepBehavior`,
  `thumbCrossing`, `marks`, `markInterval`, `edgeMarks`, `markPlacement`, `markLabelPlacement`,
  `edgeLabelPlacement`, `edgeLabelAlignment`, `thumbEdge`,
  `fillOrigin`, and `fillOriginMark`.
- Generated artifacts and class maps as the source of truth for visual tokens.
- Current horizontal-only contract.

### Internal Details

- Exact structural class names.
- Internal header wrapper `x1`.
- Drag preview state shape and pointer-capture implementation details.
- The current cap for generated step marks.
- The current edge-mark clamp formula, as long as the public visual behavior and
  emission contract remain intact.

Internal details can change, but only if the public behavior and schema/artifact
contracts remain intact or are explicitly migrated.

## Surface Context

The styled Slider consumes the nearest Card or Container surface context through
`useSurfaceContext`. Its element class selection reads the
published `onSubtle` or `onVivid` palette directly; the runtime does not derive
colors for an unpublished context. The default input context outside a painted
ancestor remains `onSubtle`.

## Deferred Areas

These areas are intentionally not part of the current contract:

- vertical orientation;
- chart or histogram overlays behind the track;
- built-in numeric inputs attached to one or both thumbs;
- special collision handling when two range value indicators overlap;

Those features are valid follow-up candidates, but they should be added through
schema/artifact decisions rather than one-off React-only props.
