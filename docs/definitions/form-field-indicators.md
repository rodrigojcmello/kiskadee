# Form field indicators

**Status.** Canonical cross-platform design guidance for a Kiskadee extension.
React TextField and Select implement the optional field dot. Select also supports
references in the list. Presets can author optional spacing around dots.
The application supplies the comparison reference.

## Purpose

Help someone review a long form, find the values they changed and restore one choice
without resetting everything else. A settings screen can also show the platform
default and the last saved preference so the person can choose either deliberately.

TextField and Select are the first design examples. The same meanings can apply to
other fields, including Switch, Radio and Checkbox. Placement, grouping and support
for each control still require a component-specific design. For a radio group, for
example, consider comparing the group's single selected key.

## What counts as a change

Compare the current value with the **initial value for this editing session**. The
form owner chooses that reference and knows when a new session begins. The field
can use the same comparison in a creation form and an edit form.

| Value | Meaning | When it changes |
| --- | --- | --- |
| Initial | Value supplied when the record or new form was ready for editing | Opening another record, reopening the form or explicitly starting a fresh comparison |
| Current | Effective value accepted by the control's value owner | Editing, choosing or restoring a value |
| Last saved | Most recent value the application confirms it persisted | Successful save, including autosave |
| System default | Value the platform recommends for this setting, if known | A change in the platform's default |

A manual save, submit or autosave by itself leaves the initial reference intact.
The marker answers "What did I change here?" Restoring the initial value removes the
change indication, even if the user edited the field several times. A save failure
or a pending request belongs to the application's persistence feedback.

An explicitly empty initial value is a real reference. While a record is loading,
an unknown value supplies no comparison. Avoid treating the first server response as
a user edit. Compare the underlying value, such as a stable option key. Reordering
options or translating a label should leave the result unchanged.

### Enabling the feature

Make the marker opt-in. Omission or explicit deactivation leaves the field without
the dot. When enabled, the field can still indicate requiredness and validation
without a comparison value. The application can supply an editing reference
independently of any system default. Hiding a marker has no effect on the value,
submission rules, validation feedback or focus.

- **Long edit form.** Enable review against the loaded data. Someone revisiting a
  profile can see exactly which entries they changed, including removals.
- **New registration.** Consider leaving change tracking off when nearly every
  field will be filled. If enabled, use the actual starting values, including
  blank fields and preselected choices. Filling an optional field can then count
  as a change too.
- **Settings.** Mark a platform default only when supplied. A saved city on a
  profile is personal data. It can be an editing reference without being a
  system default.

## One marker on the field

For an eligible field with the marker enabled, use the **first matching row**.
Color names illustrate the Fluent 2 studies. Each preset supplies its own accessible
paint for the same meanings.

| Priority | Condition | Typical appearance | Meaning |
| --- | --- | --- | --- |
| 1 | Active error | Red | The value needs correction. |
| 2 | Active warning | Orange or yellow | The value needs attention. |
| 3 | Change tracking enabled and current differs from initial | Blue | The value changed during this session. |
| 4 | Required | Gray | The field is required, whether empty or filled. |
| 5 | No condition above | No dot | There is nothing to mark. |

Only the visual signal is shared. A required field stays required when the dot is
blue. A validation result temporarily takes priority over a change. Once it clears,
derive the marker again from the current facts. Successful validation has no
dedicated green state. A blue or gray dot makes no claim that validation has run.

Apply the host's eligibility and terminal-state rules first. Keep disabled,
read-only and interaction locks consistent with the [state indicator contract](state-indicators.md#ownership-and-availability)
and [TextField intent rules](../../packages/core/docs/definitions/text-field-intents.md).
Preserve the underlying data while a visual treatment is suppressed.

### Examples with the marker and change tracking enabled

| Field | Initial value | Current value or action | Result |
| --- | --- | --- | --- |
| Required name | Empty | Still empty, no error yet | Gray |
| Required country | Brazil | Brazil, preselected | Gray |
| Optional address complement | Empty | Entered an apartment number | Blue |
| Optional address complement | Empty | Cleared that entry again | No dot |
| Optional city | Curitiba | Cleared the previously saved city | Blue |
| Required name | Ana | Cleared the name before validation | Blue |
| Required name | Ana | Missing-value error reported | Red |
| Required name | Ana | Restored Ana and cleared the error | Gray |
| Email | Empty | Entered an incomplete address and received an error | Red |
| Email | Empty | Corrected the address and cleared the error | Blue |
| Budget | 100 | Entered 12 and received a non-blocking warning | Orange |
| Budget | 100 | Warning cleared, value still differs, autosave succeeded | Blue |

**Validation guidance.** We strongly recommend checking that required fields have
values before accepting submission. Minimum length, format and other domain rules are
separate decisions. An optional address complement may be empty, while an optional
email may still need a format check when filled. The application chooses validation
timing, including typing, blur and submission. The dot neither runs validators nor
decides whether submission succeeds.

## Select and option references

The field marker and the open list answer different questions. Keep the closed
value readable and present option references within the dropdown.

| Signal in the list | Meaning |
| --- | --- |
| Checkmark | Current confirmed selection |
| Purple dot or `Default` badge | System default |
| Blue dot or `Last saved` badge | Last saved value |

An option can carry a reference and the checkmark together. Choosing another option
moves the checkmark. A highlighted option during keyboard navigation is not yet a
confirmed choice. Show only references the application knows. If both references
point to one option, preserve both meanings without duplicating the option.

For example, the platform default is **Rail** and the form opens with **Air** saved.
On an optional field, Air starts checked with no field dot. Rail keeps the purple
reference and Air the blue one. Choosing **Road** checks Road and makes the field
dot blue. After autosave, the saved reference moves to Road and the field dot stays
blue. Returning to Air clears that dot because Air was the initial selection.

Prefer explicit badge text when showing both references. A compact design can
use dots where their meaning is clear. Avoid adding a synthetic first option
for the default, appending reference text to the closed value, or treating the
first option, a suggested highlight or an uncontrolled initial value as evidence
of a system default. Keep an actual dynamic setting, such as following device
density, distinct from a reference label. In React, Select's `defaultValue`
initializes uncontrolled selection and `suggestedValue` guides the initial list
highlight. Neither establishes a system default.

## Presentation and accessibility

- Preserve the [single owner of each live value](interaction-state-ownership.md).
  The application supplies business meaning, references and validation. The
  behavior layer exposes the resolved state. The platform renders it through the
  component's supported recipes. A second editable copy of the value can drift.
- For TextField and Select, use a single, stable position inside the control at its
  [logical end](bidirectional-layout.md).
  Keep labels, values, carets, action hit areas, size and focus geometry stable.
  In the Select study the divider separates the dot from the disclosure arrow.
  Keep the dot visible on ordinary hover. In the opt-in [adaptive sequential
  presentation](../../packages/components/react/docs/definitions/select.md#adaptive-sequential-actions),
  the cursor profile temporarily replaces the dot with grouped navigation arrows on
  hover or visible keyboard focus. Keep the description, value, reference and
  disclosure position stable. The touch profile keeps actions at the ends.
- Follow the [geometry and accessibility rules](state-indicators.md#geometry-and-accessibility).
  The decorative dot has no focus stop or independent action. Communicate required,
  invalid, changed and reference information through the host's semantics and
  accessible text. Provide visible wording or another cue wherever color alone
  would be ambiguous. Keep validation messages associated with the field.
- Preserve the field's own [focus indication](../../CROSS-COMPONENT-RULES.md#focus-ring-color-and-geometry).
  Selection, validation, requiredness and change tracking have separate lifetimes.
  Focus, hovering and opening the list do not change the editing reference.

## Badge spacing in fields and lists

The field decides where to put the signal. Badge owns its intrinsic diameter,
shape and paint. The host preset can add space on either side of the dot
without changing the Badge or the host's normal padding. A larger dot therefore
does not automatically increase the gap. Avoid deriving spacing from a fixed
ratio of the dot's width or from a measurement made in the browser.

| Host and element | Applies to | What stays independent |
| --- | --- | --- |
| Button `e7` | The side of an inline Badge next to the label | Corner overlays, Badge size and paint |
| TextField `e11` | Both sides of the field dot inside the end region | `e8` spacing for other content and actions |
| Select `e14` | Both sides of the closed field dot | The only Select divider recipe remains `e12`. The arrow keeps its own inset. |
| Dropdown `e12` | One group of dots inside `e8` | Generic end text, shortcuts, text badges and spacing between dots |

These element numbers belong to their respective components. The
[Core relation type](../../packages/core/src/components/badge-relation.zod.ts)
has a name and two required size maps, `scales.paddingLeft` and
`scales.paddingRight`. They apply at logical start and end, respectively,
so RTL mirrors asymmetric spacing. Author values for the **host's sizes**.
For the three optional dot relations, both maps must be nonempty, and each
value must be finite and nonnegative. Zero is valid on either side. The
[Button relation](badge-chip-contract.md#badge-in-button) retains its own
positive spacing requirement and its one-sided application.

An omitted dot relation adds no space. It does not suppress the signal.
An enabled marker retains its space while hidden, so editing does not move
the value, the caret or the disclosure arrow. A field with indicators turned
off reserves no marker lane.

In a list, only actual dots receive the additional spacing. Keep the normal
`Dropdown.EndText` insets, then apply the relation once around all the dots in
that option. When the system default and last saved value coincide, this rule
keeps both labels accessible and leaves the gap between the dots unchanged.
Text badges and fallback text use `e8` alone. See the
[Dropdown composition](../../packages/components/react/docs/definitions/dropdown/shared-dropdown-composition.md#badge-dot-groups).

## Fluent 2 design decisions

The [OpenPencil sandbox](new-component-starting-definition.md#referring-to-openpencil-studies)
records experiments. Earlier captions can reflect superseded interpretations.
The following choices are Kiskadee extensions.

| Study | Decision |
| --- | --- |
| FL11, FL14 | Earlier studies compared against the last save or system default. The field now compares against the initial value for this session. |
| FL25, FL26 | Keep review independent of saving. A new session can load the saved value as its initial reference. |
| FL15, FL18 | Reserve stable space for the end controls. Keep the marker inside the field. |
| FL20 | Separate current selection, last saved and system default. Text badges and dots are presentation alternatives. |
| FL11, FL27 and FL28 | Align the closed field dots with 3 px of additional space on each side. At Medium this leaves 15 px to the outside edge of TextField or to the divider in Select. The disclosure retains 12 px on both sides. |
| FL27, FL29 | Preserve error and warning meanings at both emphasis levels. Blue indicates a difference from the initial value, including after correction. |
| FR1 to FR3 | A label-side dot resembled a notification. Crowding the marker and navigation arrows made the controls hard to distinguish. |
| FL23, FL24 and FR4 to FR6 on the rejected page | Asterisks competed with the review marker. Green success displaced the change signal and could make an unchecked field look unfinished. |

### Outline fill and validation emphasis

The subtle treatment called **Alt** in the FL27 validation comparison is now
**Low emphasis**. Treat the [filled and unfilled convention](../../packages/presets/docs/definitions/surface-and-contour-composition.md#unfilled-and-filled-variants)
as an independent [color variant](../../packages/core/docs/definitions/color-variants.md)
choice. Outline is a structural mode. The following is the target for editable
Fluent 2 Light fields on subtle surfaces at rest, where these recipes are supported.

| Validation emphasis | Standard fill | Alt fill | Contour and bottom edge | Dot and message |
| --- | --- | --- | --- | --- |
| Medium | White or near-white | Transparent | Error or warning color | Error or warning color |
| Low | White or near-white | Transparent | Neutral resting contour | Error or warning color |

Low changes the prominence of validation. It leaves the intent, message, focus
behavior and validity intact. React TextField supports the four combinations
in Fluent Light Outline. Other Fluent themes and modes keep Medium validation.
Select exposes the semantic validation status for its marker and trigger.
Its neutral shell and message retain the existing Select recipes.

## Adopting the React pattern

The [Core resolver](../../packages/core/src/field-indicator.ts) compares scalar
values. The [React implementation](../../packages/components/react/src/shared/fields/FieldIndicator.tsx)
uses the value accepted by Headless. It never copies the value into marker state.
No form provider, Schema field or persistence callback is required.

| React prop | Result |
| --- | --- |
| Omitted `fieldIndicator` or `false` | No marker or reserved space. Native field semantics and messages still work. |
| `fieldIndicator` set to `true` | Display required and validation feedback without tracking edits. |
| `fieldIndicator={{ initialValue }}` | Also track edits. Supply a string for TextField, a string key or `null` for Select. An omitted or undefined reference means unknown. |
| `fieldIndicator={{ initialValue, labels }}` | Override any of the accessible descriptions `required`, `changed`, `warning` and `error`. |
| Select `optionReferences` | Supply `systemDefault`, `lastSaved` and translated `labels` independently. Choose `presentation` of `text` (default) or `dot` for the list badges. |

Use `required` for requiredness and `validationStatus` for an active error or warning.
Provide visible instructions and feedback, including a text equivalent when color
alone would be ambiguous. The marker adds a description to the field, preserving
the existing message and external description IDs. The colored dot is decorative.
Disabled fields and read-only TextFields suppress the signal while retaining the
comparison reference. A field with the feature enabled reserves the same slot
when the signal clears.

For concrete examples see [TextField](../../packages/components/react/src/components/TextField/README.md#field-indicator)
and [Select](../../packages/components/react/docs/definitions/select.md#field-indicator-and-option-references).
The marker uses the passive Badge Dot surface in the actual content context.
Check the dot recipe for the specific intent, emphasis and surface. A missing
color leaves the field description available without a visible dot or divider.
For each option reference, fall back to a text badge or its plain translated
label. Only painted dots receive group spacing. Optional resource failures
never insert controls inside a trigger or option.

## Adoption checklist

Before adopting the pattern on a component, document its supported signals,
opt-in behavior, placement, terminal states and accessible wording. Verify creation,
loading, editing, clearing, restoring, saving, reopening, validation transitions,
keyboard use, both layout directions and marker-disabled behavior. Use the examples
above as acceptance cases across supported presets and platforms.
