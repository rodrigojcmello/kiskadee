# Component Style Emission Overrides

This document records component/element style-emission policies that intentionally differ from the
default CSS shape. It is scoped to component contracts, not preset values.

The implementation source of truth is
`packages/web-builder/src/style-emission/web-build-policy.ts`.

For the general emission model, see
[`style-emission-policy.md`](./style-emission-policy.md).

## Reading This Document

An emission override changes how a schema property is written to CSS for a concrete
component/element. Examples:

- `direct`: writes only the CSS property.
- `mirrored`: writes a CSS custom property and the CSS property.
- `token`: writes only the CSS custom property.
- `compensated`: writes a base CSS custom property and a derived CSS property.

Some non-direct emission is default behavior, not an override. In the current builder,
`borderRadiusEmission` defaults to `mirrored`, so a component only needs an entry here when it
changes that default or when local runtime/structural behavior depends on the emitted variable in a
component-specific way.

## Badge

Current scope:

- `badge.elements.e1`, the text or number surface.
- `badge.elements.e3` and `badge.elements.e4`, the full-bleed and contained Mark viewports.
- `badge.elements.e6`, the optional separation treatment.

### Text or number surface `e1`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxHeight` | `token` | `direct` | `--k-bxh: <value>` | Badge structural CSS applies the authored nominal height as both `min-block-size` and `min-inline-size`, preserving circular single-character metadata while allowing longer content to grow into a pill. |

Core intentionally rejects `boxWidth` on `e1`, and presets author only the nominal height. The Web
structure reuses that one token on both logical axes instead of creating a duplicate width scale;
`inline-size` remains `fit-content` so text can grow without clipping.

### Mark viewports `e3` and `e4`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxWidth` | `token` | `direct` | `--k-bxw: <value>` | Badge structural CSS applies the icon-size profile to the fixed Mark viewport. |
| `boxHeight` | `token` | `direct` | `--k-bxh: <value>` | Badge structural CSS applies the icon-size profile to the fixed Mark viewport. |

### Separation treatment `e6`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxColor` | `token` | `direct` | `--k-bgc: <value>` | Structural CSS applies the authored backing only behind full-bleed artwork; other Badge anatomies keep a ring-only treatment. |
| `borderWidth` | `token` | `direct` | `--k-bdw: <value>` | Structural CSS uses the authored width as the spread of an external ring. |
| `borderColor` | `token` | `direct` | `--k-bdc: <value>` | Structural CSS paints the external ring without consuming the Badge surface box. |

Token-only `boxColor` is intentionally inert until the separation element belongs to a full-bleed
Mark; it must not fill text, Dot, or contained Mark surfaces. Width and color remain Schema-owned;
the zero-blur spread is only the Web painting mechanism and is distinct from Badge's optional
static Shadow Effect.

## Badge relation spacing

Button e7, TextField e11, Select e14 and Dropdown e12 share the
`badgeRelationEmission` policy. It emits `paddingLeft` and `paddingRight`
as `--k-pdl` and `--k-pdr` on the relation itself. Structural styles apply
logical padding, avoiding a second physical padding declaration. The ordinary
scale bucket handles explicit and adaptive sizes. The nested Dropdown e12
consumes its own tokens inside e8 so their insets add without replacing e8.
See [Badge spacing in fields and lists](../../../../docs/definitions/form-field-indicators.md#badge-spacing-in-fields-and-lists).

## Button

Current scope:

- `button.elements.e3`, the consumer-provided icon slot.
- `button.elements.e6`, the decorative divider shared by connected Button seams and optional
  disclosure composition.

### Icon `e3`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxWidth` | `token` | `direct` | `--k-bxw: <value>` | Button structural CSS applies the schema-owned icon width as logical `inline-size` without inheriting another element's token. |
| `boxHeight` | `token` | `direct` | `--k-bxh: <value>` | Button structural CSS applies the schema-owned icon height as logical `block-size` without inheriting another element's token. |

### Divider `e6`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxWidth` | `token` | `direct` | `--k-bxw: <value>` | Button structural CSS applies the authored line thickness as logical `inline-size`, without emitting an unrelated physical `width`. |
| `boxHeight` | `token` | `direct` | `--k-bxh: <value>` | Button structural CSS applies the authored line extent as logical `block-size` and centers it inside the composition. |

`boxColor` keeps the default `direct` policy. The divider color is therefore a normal atomic
utility and can deduplicate with any equal authored line color. There is no divider-specific CSS
bucket or generated artifact. Core also rejects `e6.effects`, so shadow and activation feedback
cannot create an effect bucket for the decorative line.

The disclosure icon remains `button.elements.e5`. Its contract no longer accepts `borderWidth` or
`borderColor`; divider geometry and color belong exclusively to `e6`.

## Tabs

[Web policy](../../src/style-emission/web-build-policy.ts) applies shared overrides
where an element publishes the corresponding property, then specializes the variants.
These policies do not select variants or turn dividers on or off.
[Options](component-resources.md#tabs-options) drive those decisions.

| Owner | Property | Emission | Consumer |
| --- | --- | --- | --- |
| All e2 | Box width | `token` | Fixed, adaptive and distributed width classes consume `--k-bxw` through the dedicated `w` bucket. |
| All e2 and e5 | Shadow | `token` | Structural classes apply elevation. |
| Line and Dot e2, Box e2 and e5 | Radius | `mirrored` | The geometry applies directly to the element and remains available as `--k-bdr`. The browser follows the trigger's corners when drawing the focus outline. |
| Other e2 and e5 | Radius | `token` | Structural CSS owns the indicator geometry, Segmented inner corners and Bridge shoulders. |
| Bridge e1 and e2 | Padding | `token` | The bar and overlapping shoulders combine edge spacing with the resolved radius. |
| Segmented e1 | Border color and width | `mirrored` | The shell uses border color as its backing and width to derive inner radii. |
| Segmented e1 | Padding | `compensated` | The frame accounts for its border in the emitted padding. |

The `w` width path remains independent of the [projection registry](structural-utility-projections.md).

### Bridge icon `e4`

The Web Builder expands the authored `iconSize` references before applying these
dimension overrides.

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxWidth` | `token` | `direct` | `--k-bxw: <value>` | Bridge structural CSS applies the schema-owned icon width as logical `inline-size` instead of inheriting the tab trigger width token. |
| `boxHeight` | `token` | `direct` | `--k-bxh: <value>` | Bridge structural CSS applies the schema-owned icon height as logical `block-size`. |

The override is intentionally variant-specific. Other Tabs variants keep direct icon dimensions
because their structural wrappers do not consume `--k-bxw` or `--k-bxh`.

## Slider

Current scope:

- `slider.variants.standard.elements.e8`, the visual track.
- `slider.variants.standard.elements.e12`, the visual mark.
- `slider.variants.standard.elements.e14`, the value indicator.

The policy applies at the `standard` variant level. The current Slider mode is `base`, but emission
policy resolution is variant-level here, so future `standard` modes should inherit the same mark
geometry contract unless a new policy is added.

### Track `e8`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxHeight` | `mirrored` | `direct` | `--k-bxh: <value>; height: <value>` | Slider structural CSS needs the rendered track thickness to clamp edge marks into the track geometry. |

### Mark `e12`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxWidth` | `mirrored` | `direct` | `--k-bxw: <value>; width: <value>` | Slider structural CSS needs the rendered mark width to clamp the first and last marks without hardcoding preset geometry. |

### Value indicator `e14`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxHeight` | `token` | `direct` | `--k-bxh: <value>` | The authored tooltip height is a minimum. Structural CSS lets enlarged text grow beyond it, while runtime uses the same token to reserve only that excess above the nominal lane. |

## Switch

Current scope:

- `switch.variants.standard.elements.e2`, the visual track.
- `switch.variants.standard.elements.e3`, the visual thumb.

The policy applies at the `standard` variant level. The current Switch mode is `base`, but emission
policy resolution is variant-level here, so future `standard` modes should inherit the same track
emission contract unless a new policy is added.

### Track `e2`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `borderWidth` | `mirrored` | `direct` | `--k-bdw: <value>; border-width: <value>` | The track can have a web border while the schema still describes cross-platform geometry. The generated padding compensation also needs a border-width variable. |
| `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft` | `compensated` | `direct` | `--k-pd*: <value>; padding-*: max(0px, calc(var(--k-pd*) - var(--k-bdw, 0px)))` | Schema padding represents the visual inset. On the web, border width would otherwise reduce the usable inner space or inflate rendered geometry differently from platforms that draw stroke inside the bounds. |

This pairing matters: compensated padding should be used with a mirrored border width on the same
element, so the generated padding rule has access to `--k-bdw`.

### Thumb `e3`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxWidth` | `mirrored` | `direct` | `--k-bxw: <value>; width: <value>` | The static Switch structure anchors the unselected thumb by its normal visual center so `thumbShrink` can animate `width` without sliding the thumb before or after the size transition. |

Why Switch needs it:

- Fluent 2 Microsoft uses a visible `1px` track border and still needs the thumb to sit on the
  intended inner geometry.
- iOS 27 Apple uses `borderWidth: 0`, but the same track contract keeps the generated artifacts
  structurally consistent across presets.
- The React Switch measures the rendered track padding and thumb size to compute travel distance, so
  the generated web padding must reflect the final visual inset, not a schema value inflated by web
  border-box behavior.

### Border Radius

`borderRadius` is not a Switch-specific emission override today.

The builder default is:

| Property family | Policy | CSS shape |
| --- | --- | --- |
| `borderRadius` / `borderRadiusRounded` / `borderRadiusPill` / `borderRadiusSquare` | `mirrored` | `--k-bdr: <value>; border-radius: <value>` |

Switch relies on that default as input:

- Track `e2` uses the generated radius class for all radius modes.
- Thumb `e3` uses generated radius classes directly for `pill` and `square`.
- For `rounded`, React Switch does not apply the generated rounded radius class to thumb `e3`.
  Structural CSS computes `--k-swt-tr` on track `e2` from the generated `--k-bdr`, `--k-bdw`, and
  `--k-pd*` variables, then `e3` consumes it by inheritance through `k-swt-e3a-*`.
- When the React Switch renders the `thumbShrink` effect, the internal `x5` visual uses the same
  track-derived rounded radius as `e3`. The effect changes visual dimensions, not the radius
  source.

This is still not a Switch-specific emission override. The web-builder emits the normal mirrored
radius class for the track, and React derives the final visual thumb radius from generated values in
structural CSS.

### Reviewed Properties Without Switch Overrides

These properties are intentionally not overridden for Switch today:

| Property family | Current behavior | Reason |
| --- | --- | --- |
| `boxHeight` | direct CSS `height` | The React Switch already centers vertical geometry through transform/runtime measurement; no height token is needed by structural CSS. |
| `boxColor`, `borderColor` | direct CSS color declarations | Switch structural CSS does not consume color variables. State styling is generated directly by the usual palette classes. |
| `textColor`, `marginLeft`, `shadow`, `boxWidthEmission: token` | no Switch-specific policy | No current Switch structural contract consumes these as token-only variables. |

### Not Style Emission

These Switch decisions are adjacent, but they are not style-emission policy:

- `components.switch.options.activationMotion`: preset-level runtime metadata exported through the
  generated Switch component artifact; React maps it to a Switch-local motion class/variable.
- `.s-wow .s-content`: Showcase-owned macro transition used for preset changes and visible geometry
  controls such as scale or radius; scoped to the content root and its DOM descendants.
- `stateActivator` classes such as `-s`, `-f`, `-k`, and `-a`: runtime state selector vocabulary,
  documented separately in the interaction-state model.

## TextField

Current scope:

- `textField.elements.e3`, the control shell shared by every structural branch.

### Control `e3`

| Property family | Policy | Default | CSS shape | Reason |
| --- | --- | --- | --- | --- |
| `boxHeight` | `token` | `direct` | `--k-bxh: <value>` | TextField structural CSS consumes the authored height as `min-block-size`, preserving the nominal control geometry while allowing enlarged text to grow without clipping. |
| `paddingTop`, `paddingBottom` | `token` | `direct` | `--k-pdt: <value>`, `--k-pdb: <value>` | The editing lane consumes inherited block spacing independently from lateral regions, so an intrinsic Button does not acquire the input's vertical padding. |
| `paddingLeft`, `paddingRight` | Explicit `direct` overrides | `direct` | `padding-left: <value>`, `padding-right: <value>` | The control retains its authored inline edge insets while block spacing is token-only. |

The schema value remains the design-system control height. The web structure changes only how that
height constrains layout: it is a minimum rather than a fixed block size.

The block-spacing policy uses the existing padding-family token mode with direct Left/Right
overrides. Generated classes remain on their e3 schema owner. An always-present structural editing
lane inherits the two block tokens, wraps the Input and any Floating clearance, and applies the
spacing once. The shell's lateral regions center their children without inheriting a layout inset.
Floating labels remain direct control children for the existing notch and absolute-positioning
contract. e4's own Inside `paddingTop` stays direct on the Input, so it cannot replace the inherited
e3 token or the lane's spacing. The handoff introduces no projection, raw runtime values, new
Schema element, or Button geometry change.

## Select

All `standard` modes consume the same Select element policies. e3 owns the common control surface;
e4 owns the trigger, e7 the bottom indicator, e8 both sequential buttons and e9 the optional
compact geometry. The marker and sequential controls share the e12 decorative divider.

| Element/property family | Policy | CSS shape | Reason |
| --- | --- | --- | --- |
| e3 `boxHeight` | `token` | `--k-bxh: <value>` | Structural CSS applies minimum logical height without fixing the block axis. |
| e3 `borderWidth` | `mirrored` | `--k-bdw: <value>; border-width: <value>` | The common shell preserves its border and publishes geometry for the internal control lane. |
| e3 `boxColor` | `mirrored` | `--k-bgc: <value>; background-color: <value>` | The surface retains its paint and exposes its own authored background to local rendering mechanics. |
| e3 `borderColor` | `mirrored` | `--k-bdc: <value>; border-color: <value>` | The shell retains its contour and exposes its authored focus contour to outer focus painting. |
| e4 `borderWidth`, `borderColor` | `token` | `--k-bdw: <value>; --k-bdc: <value>` | Trigger structure applies its authored contour and can paint an inner focus ring without copying global or sibling colors. |
| e4 `paddingLeft` | `mirrored` | `--k-pdl: <value>; padding-left: <value>` | The marker uses the trigger inset and the e3 border compensation to align both sides of its divider. |
| e7 `boxColor` | `token` | `--k-bgc: <value>` | The shared indicator layer paints the authored color and transitions it with its logical thickness. |
| e8 `paddingLeft`, `paddingRight` | `token` | `--k-pdl`, `--k-pdr` | Only the end actions consume the conventional horizontal insets. |
| e8 `marginRight` | `token` | `--k-mgr` | Apply the inward margin on opposite logical sides of the two actions. |
| e9 `boxWidth`, `marginRight` | `token` | `--k-bxw`, `--k-mgr` | The group provides the flex basis for each button and reserves a single gap before the disclosure. |
| e13 `marginTop`, `padding*` | `token` | `--k-mgt`, `--k-pdt/r/b/l` | Positioning middleware consumes the resolved gap and per-side clearance; DOM spacing must not duplicate it. |
| e12 `boxWidth`, `boxHeight` | `token` | `--k-bxw: <value>; --k-bxh: <value>` | Divider structure applies the separator profile's thickness and optional local extent as logical dimensions. |

The actions stretch inside e3. Each e8 isolates its optional margin from the e9 group's
margin. Neither compact measurement is derived from control height. Compact geometry uses
only sizes where both values have a finite numeric baseline. A constant can pair with
a size map. For recipes without density, a breakpoint map must supply `bp:all` before
additional breakpoints can override it. An incomplete pair leaves the end actions in place.
The optional e9 never adds supported sizes to the base mode. The adaptive class requires coverage of
every effective density to keep the interaction layout stable across breakpoints.

e12 separator references use the existing separator expansion pipeline and ordinary scale/palette
buckets. The line's color retains the default direct emission. There is no copied Separator
component artifact, special divider bucket or new cross-owner projection.

## Future Additions

Add other components to this file when a component/element needs a documented emission override or
when a default non-direct emission becomes part of a component-specific structural contract.
