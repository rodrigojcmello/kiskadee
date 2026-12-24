# Component comparison

[Inventory](README.md) · [Mechanisms](mechanisms.md) · [History](history.md) · [Findings](../../technical-debt/component-architecture.md)

Both tables use the same recent-first order. Open a family for source links and caveats.
A cell describes a mechanism seen in at least one supported path. It does not mean every
variant or preset uses it. A dash means no direct instance identified within the stated
scope, `n/a` means the family has no such owner and `?` is reserved for a pending check.

## Build and composition

- **Recipe** owns a [Schema entry](../../../packages/core/src/schema.ts). **Adapter** composes
  other families. **Helper** is a visual utility. **Headless** has no like-named styled folder.
- **Boundary** uses the shared component resource wrapper. **Explicit** resolves resources
  directly. **Via host** relies on composed families. **Peer** indicates a matching Headless
  folder, independent of use of other Headless primitives.
- **Structural** means local structural sheets, including older filenames in Tabs.
  **Local** identifies standalone helper CSS. **Shared** uses common styles without a local sheet.
- **Base** means no dedicated entry in the [Web policy](../../../packages/web-builder/src/style-emission/web-build-policy.ts).
  SEP marks an explicit entry, even when one property repeats the default. **Effect SEP**
  switches emission for eligible translucency hosts. SUP and CSC refer to documented
  projections and additive spacing. Mechanisms used by a child stay attributed to that child.

| Family | Owner | Generated resources | CSS | Special emission or composition | Peer | Distinctive use |
| --- | --- | --- | --- | --- | --- | --- |
| [Card](components/card.md) | Recipe | Boundary | Structural | Effect SEP | Yes | CardAction and linked Container Rest |
| [Container](components/container.md) | Recipe | Boundary | Shared | Effect SEP | — | Passive painted region |
| [Button](components/button.md) | Recipe | Boundary | Structural | SEP + SUP | Yes | Group frame, Badge relation, pending Progress |
| [Badge](components/badge.md) | Recipe | Boundary | Structural | SEP | — | Ring and contained or full-bleed mark |
| [BottomSheet](components/bottom-sheet.md) | Recipe | Boundary | Structural | SEP | Yes | Dialog with snap points and rows |
| [Chip](components/chip.md) | Recipe | Boundary | Structural | SEP | Yes | Content or Select plus optional Remove |
| [Dropdown](components/dropdown.md) | Recipe | Boundary | Structural | SEP + SUP + CSC | Yes | Independent leading tracks and group labels |
| [Select](components/select.md) | Recipe | Explicit | Structural | SEP | Yes | Field plus Dropdown visual rows |
| [Slider](components/slider.md) | Recipe | Boundary | Structural | SEP | Yes | Standard track, thumb and marks |
| [Switch](components/switch.md) | Recipe | Boundary | Structural | SEP | Yes | Track, thumb and optional control text |
| [Tabs](components/tabs.md) | Recipe | Boundary | Structural | SEP | Yes | Individual entries, shared JSON and local option defaults |
| [TextField](components/text-field.md) | Recipe | Boundary | Structural | SEP | Yes | Variant and mode-specific slots |
| [Accordion](components/accordion.md) | Recipe | Boundary | Structural | SEP | Yes | Card frame and action, Container body, Separator |
| [Text](components/text.md) | Recipe | Boundary | Structural | Base | — | Global typography and optional foreground |
| [Crossfade](components/crossfade.md) | Helper | n/a | Structural | n/a | — | Overlapping keyed snapshots |
| [Rotate](components/rotate.md) | Helper | n/a | Structural | n/a | — | Single transform host |
| [Layout](components/layout.md) | Recipe | Boundary | Structural | SEP | — | Responsive columns and independent spacing |
| [Separator](components/separator.md) | Recipe | Boundary | Structural | SEP | — | Thickness and independent extent |
| [Icon](components/icon.md) | Recipe | Boundary | Structural | Base | Yes | Standalone or inherited presentation |
| [Progress](components/progress.md) | Recipe | Boundary | Structural | Base | Yes | Standalone indicator and shared inner paint |
| [BottomSheetMenu](components/bottom-sheet-menu.md) | Adapter | Via host | Via host | n/a | — | MenuTree to sheet pages |
| [ButtonMenu](components/button-menu.md) | Adapter | Via host | Via host | n/a | — | Menu and Dropdown with Button trigger |
| [ContextMenu](components/context-menu.md) | Adapter | Via host | Via host | n/a | — | Context trigger and ButtonMenu content |
| [Menu](components/menu.md) | Headless | n/a | n/a | n/a | Yes | Nested commands, links, radio and checkbox groups |
| [MenuTree](components/menu-tree.md) | Headless | n/a | n/a | n/a | Yes | Typed menu data and validation |
| [Autocomplete](components/autocomplete.md) | Headless | n/a | n/a | n/a | Yes | Editable input and listbox |
| [AdaptiveButtonMenu](components/adaptive-button-menu.md) | Adapter | Via host | Via host | n/a | — | ButtonMenu or BottomSheetMenu |
| [RollingNumber](components/rolling-number.md) | Helper | n/a | Local | n/a | — | Per-digit stacks |
| [SmoothText](components/smooth-text.md) | Helper | n/a | Local | n/a | — | Text replacement with alignment |
| [SwatchRadioGroup](components/swatch-radio-group.md) | Headless | n/a | n/a | n/a | Yes | Native inputs with swatch renderer |
| [ColorRadioGroup](components/color-radio-group.md) | Headless | n/a | n/a | n/a | Yes | Native color radio inputs |

## Runtime and loading

The third column records layout or placement work. RO means a ResizeObserver exists in
the family, possibly behind a feature gate. CSS describes layout independent of direct
DOM measurement by that family. It does not rule out work inside a shared effect or child.

The fourth column identifies optional JS modules unless explicitly described as static,
eager or CSS. It excludes component metadata, class maps and consumer-provided imports.
A shared dependency can still cost bytes. These entries describe source paths, not a bundle trace.

| Family | State or input | Layout or placement | Enhancement path | Key boundary |
| --- | --- | --- | --- | --- |
| [Card](components/card.md) | Boolean on action | Bounds hit test | CSS classes | Optional effects independent of JS motion |
| [Container](components/container.md) | — | Shared CSS | CSS classes | Inherited or produced context |
| [Button](components/button.md) | External toggle, group defaults | CSS seams | Feedback | Pending Progress requested separately |
| [Badge](components/badge.md) | — | CSS | — | Host owns placement |
| [BottomSheet](components/bottom-sheet.md) | Visibility and snap | Overflow + RO | Eager Motion | Modal focus |
| [Chip](components/chip.md) | Boolean on Select | CSS | — | Independent Remove |
| [Dropdown](components/dropdown.md) | Open state and collection | Anchoring + RO | Presence | Track alignment |
| [Select](components/select.md) | Active vs committed value | Style read + RO | Via Dropdown | Separate overlay retry |
| [Slider](components/slider.md) | Numeric value | Track hit test + RO | Feedback | Label reservation |
| [Switch](components/switch.md) | Boolean | Thumb + RO | Motion, feedback, shrink | Independent effect gates |
| [Tabs](components/tabs.md) | Headless selected key and roving focus | Shared measurement + RO except Bridge | Cached Line, Box, Dot motion | Stable triggers, inactive panel children unmount |
| [TextField](components/text-field.md) | Value, focus and terminal state | Content + RO + frames | Floating typography | Observe content and direction |
| [Accordion](components/accordion.md) | Expansion keys | Panel height + RO | Panel motion | Retain children through collapse |
| [Text](components/text.md) | — | CSS | — | Inherited foreground bypasses inner lookup |
| [Crossfade](components/crossfade.md) | Snapshot key | CSS grid | Visual motion | No form-state retention |
| [Rotate](components/rotate.md) | Rotation target | CSS | Visual motion | Reduced motion gate |
| [Layout](components/layout.md) | Responsive props | CSS | — | Breakpoints |
| [Separator](components/separator.md) | — | CSS | — | Passive rule |
| [Icon](components/icon.md) | — | CSS | — | Artwork source separate |
| [Progress](components/progress.md) | Determinate or indeterminate | CSS | — | Standalone vs embedded semantics |
| [BottomSheetMenu](components/bottom-sheet-menu.md) | Page stack and choices | Scroll + frame | Page slide | Back focus needs review |
| [ButtonMenu](components/button-menu.md) | Menu contract | Via Menu | Via Dropdown | Trigger composition |
| [ContextMenu](components/context-menu.md) | Menu contract | Via Menu | Via Dropdown | Point trigger |
| [Menu](components/menu.md) | Active key and groups | Anchoring, point | — | Typeahead and submenus |
| [MenuTree](components/menu-tree.md) | Data only | — | — | No DOM |
| [Autocomplete](components/autocomplete.md) | Active vs committed key | Anchoring, option scroll | — | Input retains focus |
| [AdaptiveButtonMenu](components/adaptive-button-menu.md) | Presenter per open cycle | Media query | Both imports static | Switch at next open |
| [RollingNumber](components/rolling-number.md) | Formatted characters | CSS | CSS transition | Check key continuity |
| [SmoothText](components/smooth-text.md) | Previous and current child | CSS grid | CSS + timer | Check speed changes |
| [SwatchRadioGroup](components/swatch-radio-group.md) | Native radio and local key | — | — | Check disabled precedence |
| [ColorRadioGroup](components/color-radio-group.md) | Native radio and local key | — | — | Check disabled precedence |

## Cross-checks at the baseline

- 18 Schema families consume generated resources. 17 use the common boundary and Select
  has its own readiness path. Four visual adapters compose other families and four
  presentation helpers do not have a dedicated preset component.
- 13 families have entries in the default Web emission policy. Two further families
  switch fill emission through the effect plan. The remaining three use the base policy.
- Only Button and Dropdown own active registered structural utility projections.
  Dropdown also supplies the documented CSC example. A width token alone does not establish SUP.
