# Select

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-10-02 [`738783f0`](https://github.com/rodrigojcmello/kiskadee/commit/738783f0ae5c0b9f6e73a1475292adba125bd529) | `components/Select/Select.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2025-11-26 [`cd08bbf4`](https://github.com/rodrigojcmello/kiskadee/commit/cd08bbf45943db42a85a61e397cad50e96de5e29) | `select/Select.tsx` | 2026-10-02 [`738783f0`](https://github.com/rodrigojcmello/kiskadee/commit/738783f0ae5c0b9f6e73a1475292adba125bd529) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Resolve control and inner region contexts.

The original Headless control predates the styled React entry by several months.
The `6b5f50cb` move kept the Select source intact. Sequential navigation arrived in
`39a8e1f3` and optional looping in `0af9d4cc` before styled Select landed.

## Composition

- Pending revision. [Field indicators and option references](../../../../packages/components/react/docs/definitions/select.md#field-indicator-and-option-references) share the comparison rule with TextField. The trigger uses e14 for dot insets and e12 for the divider. The list uses Dropdown.EndText and groups only actual dots inside Dropdown.BadgeDotGroup.
- Pending revision. [Outline color variants](../../../../packages/components/react/docs/definitions/select.md#presentation-and-resource-ownership) use the [shared field resolver](../../../../packages/components/react/src/shared/class-resolution/regionPaint.ts). The e3 variant applies to the trigger and its selected value. The open list retains its own surface.
- [Core](../../../../packages/core/src/components/select.ts) defines the control. The [Web artifact](../../../../packages/web-builder/src/component-artifacts/selectComponentArtifact.ts) supplies options by mode. [React](../../../../packages/components/react/src/components/Select/Select.tsx) resolves an explicit mode, the preset mode, then outline. Control and inner region contexts are resolved separately.
- [Headless Select](../../../../packages/headless/react/src/components/select/Select.tsx) owns the combobox, active option, committed value, open state and optional previous/next buttons. These buttons move among enabled values without opening the list. Dropdown supplies visual rows, checkmarks, scrolling and presence through render callbacks.
- [SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) exposes control height as a token and mirrors shell paint on e3. [Structural CSS](../../../../packages/components/react/src/components/Select/Select.structural.scss) composes the control, inner shell and dividers. Dropdown's own projections stay with Dropdown.

## Runtime and loading

Select resolves its own metadata and map explicitly and has a separate readiness path for Dropdown. It can keep Headless content while resources load and offer retry on failure. [Positioning](../../../../packages/components/react/src/components/Select/useSelectPositioning.ts) reads e13 margin and four padding tokens with computed style, tracks resize and passes offset and collision padding to the overlay. The numbers remain preset-authored. Optional motion loads through Dropdown.

## Review notes

The two resource paths differ from a simple component boundary. Preserve usable selection, focus and error recovery when comparing loader strategies. [The ownership decision](../../../../packages/headless/react/src/components/select/docs/definitions/select-dropdown-boundary.md) explains why Select and Autocomplete can share positioning and collection helpers while keeping different selection rules. Compare active-option scrolling with [Autocomplete](autocomplete.md) before extracting anything further.
