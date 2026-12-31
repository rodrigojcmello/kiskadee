# Select presentation

Import `Select` and `SelectProps` from `@kiskadee/react-components/select`.
The component accepts Headless selection/open props plus `label`, `message`, `mode`, `intent`, `size`,
`radius`, `surfaceContext` and `sequential`. `previousLabel`/`nextLabel` localize the sequential
controls. Options accept React labels and optional `textValue` for textual navigation.

## Visual anatomy

These diagrams explain the current Web composition. They are schematic illustrations, not pixel
specifications or screenshots of a preset. Colored boundaries, tinted regions and leader lines are
annotations; they do not introduce additional borders, interaction states or Schema elements.

### Control and sequential regions

![Select control anatomy: root, label, common surface, trigger, value, chevron, bottom indicator, Previous, Next, message, alternate placeholder and two divider occurrences](select/select-control-anatomy.png)

[Scalable SVG source](select/select-control-anatomy.svg).

The root e1 contains the label, common control surface and supporting message. e3 owns the surface
shared by the three interactive regions; e4 opens the list, while e8/e9 confirm adjacent values.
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

The common surface e3 owns nominal height. Trigger and lateral controls stretch inside it rather
than consuming individual height tokens. Direct generated CSS applies their authored padding,
radius and typography; these do not require a custom-property read in structural Sass.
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
The step render state projects each endpoint's own Disabled class without recomputing destinations
or disabling the shared shell. Native disabled semantics and step event behavior remain Headless.

Resource loading keeps the Headless root mounted. Missing recipes render no structural or recipe
classes; supplied consumer classes remain supported. Raw lists do not instantiate Dropdown.
When Select is styled but Dropdown is absent, the list remains headless. Load errors are surfaced
with retry instead of being interpreted as absence.

The outer control e3 owns the common surface, contour, radius and minimum height. The x1 lane
contains trigger e4 and optional Previous/Next e8/e9. The x2 paint layer clips e7 at the outer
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
keyboard interaction or accessible naming. `showDividers` defaults to false and renders the
authored e12 twice, as aria-hidden decorations between sequential controls. Without e12 or a
visual recipe no replacement is rendered. The Showcase switches affect all sequential examples.

The nullable selection and explicit none-option migration are documented in the
[Headless contract](../../../../headless/react/docs/definitions/select-selection-and-candidates.md).
The legacy Showcase control used by header/sidebar retains its string-only adapter and ignores
nullable clearing requests; s-content uses this public component without a legacy fallback.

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
divider appears there only with a visible signal and disclosure. The trigger
mirrors its inset as a spacing token. The marker divider uses the full inset,
including the outer control border, on each side. This replaces the ordinary
chevron margin only when the divider lane is available. The same e12 class
paints all three dividers against the surface produced by the control.
An Alt shell keeps its own paint when that surface provides only Standard
for the divider. Previous and Next keep their existing placement and behavior.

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
