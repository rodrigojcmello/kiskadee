# Select

Status: Fluent-inspired **Kiskadee extension**. Microsoft and Teams share the structure; brand
focus paint follows the active segment. This implementation is not an assertion that Fluent
provides sequential Previous/Next or loop controls.

## Sources and coverage

- [Fluent Dropdown](https://fluent2.microsoft.design/components/web/react/core/dropdown/usage)
  supports choosing an existing value; the Kiskadee headless Select owns that behavior.
- [Fluent Select](https://fluent2.microsoft.design/components/web/react/core/select/usage),
  [React Select styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-select/library/src/components/Select/useSelectStyles.styles.ts)
  and [React Dropdown styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-combobox/library/src/components/Dropdown/useDropdownStyles.styles.ts)
  distinguish the solid outlined shell from a transparent internal trigger.
- [Fluent Combobox](https://fluent2.microsoft.design/components/web/react/core/combobox/usage)
  includes editable/filterable scenarios, deliberately outside this Select delivery.
- [Windows ComboBox](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/combo-box)
  provides the Windows selection-control reference.
- [Figma Dropdown Outline Medium](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9159-2507)
  supplies the inspected solid-shell binding described below.
- The user supplied the community Figma SearchBox node `8995:7` in file
  `qdtPPQysSX0kHGGcDpEXzw`. Tool inspection did not resolve that node; no pixel measurements
  or official sequential behavior are attributed to it.

| Source area | Reference | Status | Coverage |
| --- | --- | --- | --- |
| Existing-value selection | Fluent Dropdown and Windows ComboBox links above | Official adapted | Behavior is supplied by Headless Select. |
| Community SearchBox | `qdtPPQysSX0kHGGcDpEXzw`, `8995:7` | Not inspected | No measurements or behavior are inferred. |
| Shared neutral control identity | Existing Button/TextField calibration; Card Low surface | Kiskadee extension | Explicitly selected visual adaptation, with solid Outline from 2026-10-30. |
| Outline shell fill | Figma Dropdown `9159:2507` and `9159:2515`, official React Select/Dropdown sources | Official adapted | Opaque and clear surface references. The Light Standard/Alt mapping is a Kiskadee extension. |
| Sequential navigation and dividers | User-approved Select refinement, 2026-09-29 | Kiskadee extension | No official Fluent sequential-control claim. |
| Field and list markers | Kiskadee Sandbox FL11, FL18, FL20 to FL22 | Kiskadee extension | [Badge recipes](badge.md#form-field-dots) supply the optional signals and reference labels. |

The approved source of contour and geometry calibration is the existing Kiskadee Fluent TextField
and low-neutral Button, including the user's Windows 11 screenshot comparisons documented in
[text-field.md](text-field.md). The 2026-10-30 Outline fill now follows Card Neutral Low, as
specified below. These are explicit adaptations rather than a literal copy of Fluent Web
appearance naming.

## Shared recipes

`field-visual-recipe.ts` supplies colors and standard typography/size helpers to both components.
`neutral-control-recipe.ts` continues to supply canonical Outline hover fill and bottom contrast.
The Select schema declares its elements independently and only neutral intent, with no
TextField validation or read-only states. Height is 24/32/40 for sm/md/lg.

**Kiskadee extension.** The [Light Outline color variants](text-field.md#light-outline-color-variants)
use the same fill mapping as TextField in Microsoft and Teams. The default Standard
control owns the opaque Card Low surface below. Alternative paints the light cap
of `primitive.black.v1` at 0% (`#ffffff00`) and forwards the host context. Both
use the existing `standard` structural variant and `outline` mode. Neither the popup
nor the trigger owns the control fill.

The [shared neutral lower edge](text-field.md#canonical-neutral-outlined-controls-2026-09-28)
uses neutral Vivid at 22.4% opacity in Light Standard and onSubtle Alt.
For both segments the native `e3` lower border paints this edge in Light Standard
on either host and Light Alt onSubtle. The browser joins it to the side borders
along the entire corner radius. A separate 1 px strip left a gap where the side
border met a transparent bottom border. Hover uses the existing Black v1 L22
(`#a3a3a3`, exact `textField.neutral`, `component.text-field`) on the same border.
The `e7` indicator uses the transparent light cap at Rest and inherits it on Hover
to avoid double painting. Focus and Pressed retain the brand indicator. The
corresponding `e3` states explicitly restore its Rest edge to suppress concurrent
Hover on that shell. The [TextField corner treatment](text-field.md#native-outline-border-with-bottom-indicator)
uses the same recipe. This is a Kiskadee rendering adaptation.
The [shared e12 divider](#one-divider-for-the-control) uses the same treatment
between the marker and disclosure and at the two sequential boundaries.

Light onVivid Alt follows the transparent TextField interaction recipe. The value,
chevron and sequential controls share the Outline input's `textField.neutral` Light
`subtle` reference at offset zero (L4, `#ededed`). The previous offset of +4
left the value below 4.5:1 when Hover lightened the Card behind the control.
The shell and individual step Hover fills use the light cap at 8%. All three focus
hosts use `primary.subtle +4`. External label and message follow the ambient surface
in both variants. The bottom indicator retains its focus geometry and the lateral
controls keep their individual focus rings. On vivid Alt `e3`, Focus, Pressed and Disabled
restore the transparent Rest fill when Hover is also active. Only outer
focus projects Focus on `e3`. With the default underline, the shell can stay
hovered while the trigger's focus line is visible. Focus and Pressed on `e3`
reset the white Hover edge to its 38% Rest opacity on vivid Alt. The transparent
Disabled resets on `e4` and the shared `e8` suppress inner Focus and step Hover respectively.

Light, Dark and Darker publish onSubtle and onVivid. Darker uses the existing Button black-surface
contour calibration and Card low D2 surface. It retains Dark text, disabled and indicator contrast
where the shared control family already uses the same values. Filled onVivid controls retain
foreground colors for their own fill, while external label/message follow the surrounding surface.

## Solid Outline surface — 2026-10-30

Status: **Kiskadee extension**, approved together with [Button Low](button.md#solid-low-control-surface--2026-10-30).
The [2026-10-31 Light/onVivid Button refinement](button.md#canonical-light-onvivid-hierarchy--2026-10-31)
leaves the Standard Select Outline surface solid in both contexts.
The official React Select and Dropdown outlined roots use solid `colorNeutralBackground1`
(Light `#ffffff`, Dark `#292929`); Dropdown's internal trigger remains transparent because its
root already owns the surface. This distinction is retained in Kiskadee: e3 owns the Outline
fill, while e4 does not add a second opaque layer.

The read-only Figma inspection used file `qdtPPQysSX0kHGGcDpEXzw`, Dropdown Outline Medium
`9159:2507`. Its Contents `I9159:2508;321038:8027` has an opaque
`Neutral/Background/1/Rest` binding. The separate Transparent example `9159:2515` binds its
Contents to `Neutral/Background/Transparent/Rest` with zero opacity. These observations establish
solid versus transparent source ownership, not official sequential controls or Kiskadee heights.

| Theme | Strict locator, evidence `component.card` | Approved primitive | Published Outline Rest |
| --- | --- | --- | --- |
| Light | `exact card.neutral L1` | `primitive.black.v1` | `#fbfbfb` |
| Dark | `exact card.neutral D6` | `primitive.black.v1` | `#202020` |
| Darker | `exact card.neutral D2` | `primitive.black.v1` | `#0e0e0e` |

These are the existing [Card Low positions](neutral-surface-calibration.md#solid-outlined-controls--2026-10-30)
from the unchanged approved `colors/n.black.v1.ts` asset. The near-white Light fill is a deliberate
calibrated adaptation, not the official physical white token. No new tonal asset or literal schema
color is introduced.

Standard Outline's value, placeholder, chevron and sequential controls use foregrounds and interaction
paint appropriate to their own solid surface, including when the surrounding context is onVivid.
External label/message colors retain the ambient context. Focus alone and Disabled reset
the shell to its solid Rest fill when those states overlap Hover. Dark and Darker also
restore Rest on Pressed. Disabled content and contour keep their terminal treatment.
Underline and Borderless are unchanged.

### Light Standard interaction feedback

**Kiskadee extension.** The approved Select comparison calls for visible feedback on touch
without relying on Hover. The shared `e3` shell uses these existing Black v1 tones in both
Microsoft and Teams, on either ambient surface.

| State | Locator | Light fill |
| --- | --- | --- |
| Rest | Exact `card.neutral` L1, `component.card` | `#fbfbfb` |
| Hover | Shared Button Low, exact `button.neutral` L2, `component.button` | `#f6f6f6` |
| Pressed or open | Exact `card.neutral` L3, `component.card` | `#f2f2f2` |

The [React Select](../../../../../components/react/docs/definitions/select.md#presentation-and-resource-ownership)
projects Pressed while the list is open, including keyboard opening. This keeps L3 when the
pointer moves from the field into the popup. Closing releases Pressed even if the focus
line remains visible. Each `e8` retains its independent hover and disabled treatment.
The TextField shares Rest and Hover and retains its own editing behavior. Transparent Alt
keeps its existing surface recipe.

## Unified sequential composition (2026-09-28)

User review approved moving the common surface/contour to e3 and removing separate shells and
margins from Previous/Next. This supersedes the initial three-box composition. Overall heights stay
24/32/40. The structural x1 lane overlaps e3's border using its emitted border-width token,
so e7 overlays the native bottom border rather than sitting one pixel above it. The original
indicator lived inside the trigger; the 2026-09-29 refinement below supersedes that paint ownership.
Fluent declares `focusIndicator: underline`; sibling focus never expands it. Shared shell hover applies across the
control row; trigger and lateral buttons retain independent focus ownership. The existing colors
and their TextField provenance are unchanged.

## Mode focus policy and optional dividers (2026-09-29)

All three modes explicitly select `underline` with `focusRingColorSource: component` in their
mode options. Mode describes the habitual shell; focus presentation is an independent policy.
Outline therefore keeps its native neutral border while using the lower indicator for real focus.
There is one trigger-focus presentation, without an additional outer ring. Previous and Next
retain their own individual focus indications and never simulate trigger focus.

Previous and Next share the `e8` step recipe, including typography, radius and conventional
padding. Hover fills and Disabled text colors are direct self-state palette values. Each endpoint
can therefore dim independently, and hovering the shared block does not activate both button fills.
Value, placeholder and other dependent slots retain ancestor-state Disabled references for the
global component condition. The lower edge follows the shared shell's Hover state.
The individual buttons keep their own interaction states.

The e3 control owns the single shared surface, native border and whole-block indicator paint area.
The e7 indicator is anchored to the full control bottom, overlaying the native lower border without
escaping the control's rounded paint boundary. Only its paint is clipped; keyboard focus outlines
on the separately focusable controls remain visible. This width is a **Kiskadee extension** for
sequential Select, rather than a claim about an official Fluent Previous/Next composition.

The component-owned focus color uses ordinary palettes on each presentation host: e7
`boxColor.focus` for underline, e4 `borderColor.focus` for inner and e3 `borderColor.focus` for
outer. These authored colors also support public presentation overrides. The trigger border keeps
zero native width and transparent Rest/Disabled paint; its Focus token does not add a Rest contour.
Structural focus gating activates only the chosen host, so default underline focus does not change
the native outer contour. e3/e4 own their projected focus state and therefore author direct Focus
colors, which emit self-state `--focus` selectors. e7 reacts to its x2 paint-scope ancestor and
retains `{ ref: ... }`, which emits ancestor-state `==focus` selectors. Reference-state selectors
cannot target the state owner itself. This distinction follows the existing interaction-state
contract and does not change the chosen color. All three hosts use the existing
`field-visual-recipe.ts` brand reference:
`primary.vivid` for onSubtle and
`primary.subtle + 4` on the Light track for onVivid. Microsoft and Teams keep their own resolved
brand identities. No additional focus-color field, primitive family, or literal color is introduced.
The Rest/hover bottom colors keep their documented shared neutral-control provenance.

For Light Outline Alt over a vivid host, the **global inner** presentation keeps
the global black stroke on e4. Its inside edge uses the existing e4 Focus color
at the global offset width (1 px). This Kiskadee adaptation separates the stroke
from the exposed Card without changing the transparent fill. The light edge
contrasts by at least 15:1 with black and 4.33:1 with the adjacent fill across
both segments' Primary and Primary Complementary Highest surfaces at Rest and Hover.
Component-colored focus, Outer and Underline keep their original presentation.

### One divider for the control

**Kiskadee extension.** Kiskadee Sandbox FL11, section 05, uses the FL15 option B
divider between the dot and the disclosure. The same e12 recipe applies at the
Previous/trigger and trigger/Next boundaries. Each line is 1 px wide, 14 px tall
and centered. The 14 px extent is shared across sizes. `showDividers` controls the
two sequential boundaries independently of the field signal.

The [field separator profile](separator.md#field-divider) supplies thickness and
paint. Select consumes the surface produced by the control. Light Standard Outline
therefore keeps the neutral line over its solid interior even on a vivid Card.
Transparent controls on vivid surfaces retain the light contour.

FL11 shows 12 px between the dot, divider, disclosure viewport and outside
edge. The approved field alignment adds `e14` with 3 px on each side of the
dot in Small, Medium and Large, matching [TextField](text-field.md#low-validation-emphasis).
The dot-to-divider distance becomes 11, 15 and 19 px. The logical gaps around
the disclosure retain the full end inset at each size (8, 12 and 16 px).
Open list references use [Dropdown's own spacing](dropdown.md#option-dot-spacing).
The marker group reserves space as the signal changes. Plain Selects keep
their original disclosure spacing. The default sequential buttons retain their placement.

**Kiskadee extension.** [Adaptive sequential actions](../../../../../components/react/docs/definitions/select.md#adaptive-sequential-actions)
implement Kiskadee Sandbox FL15, proposal B. In the cursor profile, the adjacent Previous
and Next actions temporarily replace the field marker. They share the same e12 before
the disclosure. In the Medium 32 px control the action centers are 24 px apart, with
36 px from Next to the disclosure center. The touch profile retains the end actions.
In all three modes `e9` (`compactStep`) authors only the compact action width and
the gap from the group to the disclosure. Both actions still use `e8` for their
typography, radius and paint. The size mappings preserve the approved FL15
appearance independently of the height of `e3`.

| Size | `e9.boxWidth` per action | `e9.marginRight` at the logical end of the pair |
| --- | --- | --- |
| Small | 18 px | 12 px |
| Medium | 24 px | 16 px |
| Large | 30 px | 20 px |

Hide the group gap when the disclosure is hidden. The independent `e6` disclosure
and `e12` divider keep their existing recipes.

## Validation and open gaps

Focused schema tests check mode focus policy, independently authored focus hosts, divider publication,
all themes/segments/surface contexts, and Light Outline fill, foreground and contour relationships
with TextField in Standard and Alt. Official sequential Select geometry and the supplied SearchBox
node remain uninspected upstream; these adaptations retain their **Kiskadee extension** status.

## Review corrections: geometry and placeholder paint

The positioner e13 authors an 8px anchor gap (`marginTop`) and 8px collision clearance on all four
padding sides in every mode. This relocates the existing adapter appearance into the preset; it is
an explicit **Kiskadee extension**, not newly verified official geometry. The Builder publishes tokens
rather than DOM margin/padding, and the visual adapter supplies them to Headless positioning.

Placeholder e11 normally authors `color-mix(in srgb, <existing resolved color> 62%, transparent)`
for Rest and Disabled. This preserves existing alpha multiplicatively, including translucent
disabled foregrounds. The enabled Light Outline Alt placeholder on vivid surfaces uses the
`primitive.black.v1` light cap at 85% instead. This **Kiskadee extension** keeps the text
legible through the white Hover overlay. Over Primary Highest in Microsoft and Teams
respectively, Hover contrast is 4.83:1 and 4.94:1 for the placeholder and 5.13:1 and
5.22:1 for the value. The TextField native placeholder retains its own opacity.
