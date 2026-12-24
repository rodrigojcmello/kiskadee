# Autocomplete

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| Headless | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | `components/autocomplete/Autocomplete.tsx` | 2026-08-22 [`baf247d1`](https://github.com/rodrigojcmello/kiskadee/commit/baf247d1099e17a3871e3a3cdb4a6b12717a916e) |

**Latest substantive local change** 2026-08-22 [`baf247d1`](https://github.com/rodrigojcmello/kiskadee/commit/baf247d1099e17a3871e3a3cdb4a6b12717a916e). Expose available anchored dimensions.

## Composition

- [Headless Autocomplete](../../../../packages/headless/react/src/components/autocomplete/Autocomplete.tsx) exports an editable combobox with input, content, options and empty state. It keeps focus on the input while the active descendant identifies an option. Root options supply identity, disabled state and text. The consumer supplies the matching items.
- The [Showcase example](../../../../packages/showcase/app/text-field/components/TextFieldAutocompleteExample.tsx) filters a collection and composes TextField and Dropdown through render callbacks. Those components own their respective preset artifacts, CSS and effect support. Autocomplete has no independent styled component or preset emission policy in this path.

## Runtime and loading

[Controllable state](../../../../packages/headless/react/src/internal/controllable-state.ts) handles committed selection, input text and open state separately. Navigation uses [collection helpers](../../../../packages/headless/react/src/internal/collection.ts), an active key and option refs for scrolling. Committing a choice updates the input and closes the overlay. [Anchored overlay](../../../../packages/headless/react/src/internal/anchored-overlay.tsx) owns positioning and optional portal behavior. No local dynamic module load was identified in the primitive.

## Review notes

[Select](select.md) also tracks an active key, option refs and nearest-option scrolling. Compare the lifecycle of these two paths before promoting more shared helpers. Input editing, changing result sets and focus restoration remain Autocomplete concerns. Showcase filtering demonstrates consumer policy and should stay independent of the visual preset.
