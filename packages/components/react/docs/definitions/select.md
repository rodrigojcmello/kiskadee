# Select presentation

Import `Select` and `SelectProps` from `@kiskadee/react-components/select`.
The component accepts Headless selection/open props plus `label`, `message`, `mode`, `intent`, `size`,
`radius`, `surfaceContext`, `sequential` and `sequentialPresentation`. `previousLabel`/`nextLabel` localize the sequential
controls. Options accept React labels and optional `textValue` for textual navigation.

## Visual anatomy

These diagrams explain the current Web composition. They are schematic illustrations, not pixel
specifications or screenshots of a preset. Colored boundaries, tinted regions and leader lines are
annotations; they do not introduce additional borders, interaction states or Schema elements.

### Control and sequential regions

![Select control anatomy: root, label, common surface, trigger, value, chevron, bottom indicator, Previous, Next, message, alternate placeholder and two divider occurrences](select/select-control-anatomy.png)

[Scalable SVG source](select/select-control-anatomy.svg).

The root e1 contains the label, common control surface and supporting message. e3 owns the surface
shared by the three interactive regions. The e4 trigger opens the list. Previous and Next are
independent buttons that share e8. The compact group uses e9 geometry.
The bottom indicator e7 spans e3 even though only trigger focus can activate its focus presentation.
e12 supplies the two sequential dividers and the optional field-marker divider. e11 replaces e5
when no value is selected; they are alternative contents of the same trigger lane.

Internal wrappers x1 and x2 organize the interactive lane and clip bottom paint.
The optional x3 reserves space for the field marker and its divider.
The optional e14 relation belongs to the marker inside x3. Its two logical
insets leave the e12 divider and the e6 disclosure outside the padded area.

### Open list and independent Dropdown presentation

![Open Select: a separate Select field and portalled Headless listbox, with Dropdown surface, option item, principal label and selected checkmark](select/select-open-dropdown.png)

[Scalable SVG source](select/select-open-dropdown.svg).

The element IDs are scoped to their components: Select e1 and Dropdown e1 are different elements,
as are Select e4 (trigger) and Dropdown e4 (option label). The list composes Dropdown.Surface (e1),
Dropdown.Item (e2), Dropdown.Label (e4) and Dropdown.Checkmark (e10). Dropdown.Items and Dropdown.Group
organize these slots without creating additional Select elements.

Dropdown.Surface publishes its generated panel context and Dropdown.Item applies its own
regional output to rich option labels. A geometry-only panel preserves its backdrop and a
headless list preserves the inherited context. The same rule applies during presence animations.
Inside a styled closed Select the rich selected value or placeholder receives the trigger
surface (`e4`) over the control (`e3`). External labels and messages use the surrounding context.

Headless Select.Content supplies the portalled listbox and anchored positioning. Select e13 supplies
its anchor gap and collision clearances through generated scale tokens.
Headless retains selection, candidate, keyboard and ARIA semantics. p-react maps confirmed selection
to Dropdown Selected and checkmark visibility, and highlighted candidates to Hover independently.
The illustrated neutral selected fill does not prescribe a color for all presets.

### Reading the attributes

Keep three questions separate: what the Schema accepts, what the Web composition consumes, and
what a particular preset actually authors. The [Core slot-specific style grammar](../../../../core/docs/definitions/select.md#slot-specific-style-grammar)
lists the supported fields for each element; e1-e11 no longer share a generic attribute bag.

The common surface e3 owns nominal height. Trigger and lateral controls stretch inside it.
Direct generated CSS applies the step's vertical padding, radius and typography. The
[Select emission policy](../../../../web-builder/docs/definitions/component-style-emission-overrides.md#select)
exposes its horizontal insets and inward margin to structural CSS.
e12 references a separator profile for thickness/color and accepts only a local `boxHeight` scale.
For concrete authorship, inspect the
[Fluent recipe](../../../../presets/src/presets/fluent-2-microsoft/components/select.schema.ts)
or [Sandbox recipe](../../../../presets/src/presets/sandbox/components/select.schema.ts).

## Presentation and resource ownership

Select requests Standard neutral paint by default. Use `intent="neutral-alt"` for the
[alternative color variant](../../../../core/docs/definitions/color-variants.md).
The resolved mode's e3 surface determines availability for the active palette and surrounding
context. The trigger, inner controls and selected value follow the same variant. Unsupported
coordinates keep Standard. An open Dropdown still supplies its own option surfaces.

```tsx
<Select label="Workspace" mode="outline" options={options} intent="neutral-alt" />
```

Fluent 2 Microsoft Light uses a solid Standard and a transparent Alt at rest in Outline.
This matches [TextField Outline](../../src/components/TextField/README.md#outline-backgrounds).
Sequential buttons, list navigation and the selected value keep their behavior when paint changes.

Schema slot ownership is specified in the [Core contract](../../../../core/docs/definitions/select.md).
All three modes share the standard structural composition. The trigger is the interaction
activator for its value and chevron. Sequential buttons each own native interaction and focus.
The root projects only global disabled presentation. Real selection is consumed through
`useSelectState()` and projected as Selected on the control and trigger; suggestions do not
activate it. Dropdown maps Headless `highlighted` to Hover independently of Selected.
While the list is open, the enabled shell e3 projects Pressed from Headless `isOpen`
unless the palette reports a [surface exception](../../../../web-builder/docs/definitions/component-resources.md#palette-surface-configuration)
for the current mode, host context, color variant and selection. In that case, Pressed
lasts only for the native press so the open field keeps its stable content context.
Use the actual open state even when the host controls it. Closing releases this projection
independently of focus and the confirmed value. The trigger keeps `aria-expanded` and its
own focus treatment. The steps and dropdown options retain their own interaction states.
The step render state projects each endpoint's own Disabled class without recomputing destinations
or disabling the shared shell. Native disabled semantics and step event behavior remain Headless.

Resource loading keeps the Headless root mounted. Missing recipes render no structural or recipe
classes; supplied consumer classes remain supported. Raw lists do not instantiate Dropdown.
When Select is styled but Dropdown is absent, the list remains headless. Load errors are surfaced
with retry instead of being interpreted as absence.

The outer control e3 owns the common surface, contour, radius and minimum height. The x1 lane
contains trigger e4 and optional Previous/Next actions sharing e8. The x2 paint layer clips e7 at the outer
border edge, across all three lanes, without clipping the control's external keyboard indicators.
Only actual trigger focus projects Focus on this paint host. Laterals keep separate native rings.
Missing e7 is supported without synthesizing a recipe. No preset name is consulted.

`focusIndicator` accepts `underline`, `inner`, or `outer`. `focusRingColorSource` accepts `global`
or `component`. Each resolves explicit prop, mode artifact option, component artifact option, then
general default (`underline` and `global`). Underline uses e7 on trigger focus. Inner reuses e4's
contour on highlighted focus, increasing only thickness beyond the existing native border.
Outer paints around e3 on highlighted trigger focus; e3 is not activated by focus-within.
These are alternative presentations, not cumulative rings. Component color comes from the
normal palette, including Focus, of the painter (e7 boxColor, e4 borderColor, or e3 borderColor).
Global color substitutes `--k-focus-color` on that same painter. There is no third color source.
When Alternative keeps the host and the control on a vivid surface, global Inner focus
also uses e4's own Focus border color along the inside edge of that stroke. The edge
uses the global offset width. It adds contrast to the single trigger presentation
without changing layout or activating the shell's Outer or Underline presentation.
Actual trigger focus is tracked only for presentation; selection and candidate state stay Headless.

`showChevron` defaults to true and controls only the disclosure glyph (e6). It is independent of
`sequential` and `loop`, applies with or without a preset, and does not disable trigger opening,
keyboard interaction or accessible naming. `showDividers` defaults to false. When enabled,
the layout with actions at the ends renders the authored e12 twice, as aria-hidden decorations
between controls. Without e12 or a visual recipe no replacement is rendered.

The nullable selection and explicit none-option migration are documented in the
[Headless contract](../../../../headless/react/docs/definitions/select-selection-and-candidates.md).
The legacy Showcase control used by header/sidebar retains its string-only adapter and ignores
nullable clearing requests; s-content uses this public component without a legacy fallback.

## Adaptive sequential actions

```tsx
<Select label="Emphasis" options={levels} sequential loop sequentialPresentation="adaptive" />
```

`sequentialPresentation` is a React presentation option. It only applies with `sequential`.
`loop` independently controls wrapping. Both presentations use the same Headless buttons,
labels, disabled rules, selection and listbox interactions.

| Presentation | Cursor profile | Touch profile |
| --- | --- | --- |
| `always` (default) | Previous, trigger, Next | Previous, trigger, Next |
| `adaptive` | Trigger followed by the grouped actions | Previous, trigger, Next |

The [shared interaction profile](responsive-composition.md#shared-interaction-profile)
selects the layout. Unstyled controls, missing navigation glyphs or missing compact geometry
for the requested size retain the end actions.
Changing viewport width or the last input device does not change the profile.

In the cursor layout the trigger spans the control. The group containing both buttons is a sibling
of the trigger. Hover anywhere in the lane or visible keyboard focus on any of the three
controls reveals the available navigation pair. The buttons remain in keyboard order at rest,
with no hidden pointer targets. If neither action is enabled, the pair stays hidden.
The indicator's accessible description stays associated with the trigger while the arrows
temporarily occupy the marker's space. The original marker returns on exit.

The x1 grid shares its middle track with the trigger via subgrid. The e9 group reserves the
authored `boxWidth` for each action and applies `marginRight` once at the logical end of the
pair when the disclosure is present. The value and disclosure keep their positions.
Both layouts use the same e8 state palette, typography, radius and mirrored inward margin.
The conventional layout uses e8 width and horizontal padding. Compact flex sizing uses the
e9 width instead. The control height never sets either compact measurement.
When the pair or marker is visible, the same e12 separates it from the disclosure, independently
of `showDividers`. Hiding the disclosure removes this divider and leaves both actions available.
See [FL15 and the Fluent measurements](../../../../presets/docs/design-systems/fluent-2-microsoft/components/select.md#one-divider-for-the-control).

When migrating [existing Select recipes](../../../../core/docs/definitions/select.md#sequential-button-recipes),
regenerate the Web artifacts together with the preset. The React props keep their names.
`classNames.e8` now applies to both buttons and `classNames.e9` targets the optional compact
group. Target a single action through its `data-direction` attribute (`previous` or `next`).

## Field indicator and option references

The [field indicator](../../../../../docs/definitions/form-field-indicators.md)
uses the confirmed Headless selection. Pass `null` for an initially empty field.
Highlighting a candidate leaves the marker, checkmark and references unchanged.

```tsx
<Select
  label="Shipping method"
  options={methods}
  value={method}
  onValueChange={setMethod}
  fieldIndicator={{ initialValue: openingMethod }}
  optionReferences={{
    systemDefault: 'rail',
    lastSaved: savedMethod,
    presentation: 'text',
    labels: { systemDefault: 'Default', lastSaved: 'Last saved' }
  }}
/>
```

Set `required`, `validationStatus` and `message` independently of the marker.
The combobox exposes requiredness, invalidity for errors and associated
descriptions. The application decides whether a submission is allowed.
The field reserves its logical end before the chevron. The optional e12
divider appears there with a visible signal or grouped actions and the disclosure. The trigger
mirrors its inset as a spacing token. The marker divider uses the full inset,
including the outer control border, on each side. This replaces the ordinary
chevron margin only when the divider lane is available. The same e12 class
paints all three dividers against the surface produced by the control.
An Alt shell keeps its own paint when that surface provides only Standard
for the divider. The marker never changes the sequential presentation.

List references match option keys. Omit either reference when unknown.
Both presentations use Badge. The default `text` presentation displays the reference
labels with Rounded corners. Use `dot` for compact dots with
accessible names and provide a visible legend. Both references can share a
row with the checkmark. They occupy Dropdown.EndText. Resolve each reference
against the actual option surface. If its High dot ink is unavailable, use
a Medium text badge where both surface and text colors exist, or plain text
otherwise. Only painted dots share a single trailing
[Dropdown.BadgeDotGroup](dropdown/shared-dropdown-composition.md#badge-dot-groups).
This keeps the option's typeahead string and the closed trigger label intact. Applications may
use option references without enabling a field marker, and vice versa.

## List resources, scrolling and geometry

Select waits for both Dropdown metadata and its resolved class map before using Dropdown styling.
A declared map or metadata load failure exposes an alert and retries both resource paths; actual
absence keeps the raw listbox. Styled lists compose Surface > ScrollArea > Items > Group, retaining
Headless option semantics inside the native scrolling viewport. Dropdown Presence transfers the
measured available height to its surface cap.

The positioner receives e13's token-only classes. `useSelectPositioning` reads `--k-mgt` and the four
`--k-pd*` tokens after mounting, on class changes and on resize (including adaptive density changes).
The measured values feed Headless offset and per-side collision padding; no CSS margin or padding
is applied to the portal. Missing e13 adds no replacement distance. Headless carries the trigger's
effective direction to the portal for both styled and raw lists.

Placeholder e11 consumes its preset-owned textColor, including any alpha. There is no structural
opacity multiplier; Rest and Disabled attenuation belong to the preset palette.
