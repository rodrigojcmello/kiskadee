# SwatchRadioGroup

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| Headless | 2025-12-15 [`28216bad`](https://github.com/rodrigojcmello/kiskadee/commit/28216bada0a8a59cb0ea3322df20b684d27ded67) | `swatch-radio-group/SwatchRadioGroup.tsx` | 2026-06-07 [`b2ff0254`](https://github.com/rodrigojcmello/kiskadee/commit/b2ff0254a33f204d546c66b978f3395810aba121) |

**Latest substantive local change** 2025-12-15 [`28216bad`](https://github.com/rodrigojcmello/kiskadee/commit/28216bada0a8a59cb0ea3322df20b684d27ded67). Native swatch group introduced. Later move and format only.

## Composition

[Headless SwatchRadioGroup](../../../../packages/headless/react/src/components/swatch-radio-group/SwatchRadioGroup.tsx) wraps native radios in a fieldset and labeled items. It accepts a custom swatch renderer with the selected flag, or renders an optional color inline. The visible text is a separate slot. [The Showcase wrapper](../../../../packages/showcase/k-components/SwatchRadioGroup/SwatchRadioGroup.tsx) supplies [local styles](../../../../packages/showcase/k-components/SwatchRadioGroup/SwatchRadioGroup.module.scss). The wrapper belongs to the application. No dedicated preset artifact or production visual adapter was identified.

## Runtime and loading

Selection can be controlled or initialized with a default value or the first enabled item. The handler ignores a repeated selection, calls `onBeforeValueChange`, updates local state if applicable and emits `onValueChange`. Name and IDs are derived once per group and per item respectively. No component-local lazy loader or geometry observer was identified.

## Review notes

Compare the native group and input plumbing with [ColorRadioGroup](color-radio-group.md). A shared implementation would have to preserve callback order, optional labels, custom swatches and the repeated-selection guard. Both spread input props last, so an explicit group-level `disabled={false}` can override a disabled item. Verify that case before reuse. The [shared controllable-state hook](../../../../packages/headless/react/src/internal/controllable-state.ts) is a candidate for review where these semantics coincide.
