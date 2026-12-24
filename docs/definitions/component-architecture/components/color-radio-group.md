# ColorRadioGroup

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| Headless | 2025-12-01 [`d4ef3c23`](https://github.com/rodrigojcmello/kiskadee/commit/d4ef3c23ee068f6964132289ce277ab991eb6ca9) | `color-radio-group/ColorRadioGroup.tsx` | 2026-06-07 [`b2ff0254`](https://github.com/rodrigojcmello/kiskadee/commit/b2ff0254a33f204d546c66b978f3395810aba121) |

**Latest substantive local change** 2025-12-01 [`d4ef3c23`](https://github.com/rodrigojcmello/kiskadee/commit/d4ef3c23ee068f6964132289ce277ab991eb6ca9). Native color radio implementation. Later move and format only.

## Composition

[Headless ColorRadioGroup](../../../../packages/headless/react/src/components/color-radio-group/ColorRadioGroup.tsx) renders a fieldset, radio group and labeled native inputs. The item supplies its literal color. The swatch uses an inline background and optional classes for base and selected paint. The component accepts caller-owned class names and applies an inline fieldset reset. There is no separate preset resource, styled React adapter or Web Builder policy for this primitive.

## Runtime and loading

The group uses a supplied or generated name, derives input IDs from name and value, and accepts controlled or local selection. Local selection starts at the default value or the first enabled item. Native input changes update local state and call the value handler. No local lazy import, layout measurement or observer was found.

## Review notes

This duplicates much of [SwatchRadioGroup](swatch-radio-group.md), including state initialization and DOM structure. The direct color requirement and absence of a custom swatch renderer distinguish its contract. Both spread additional input props after setting per-item attributes. A caller passing `disabled={false}` to the group can therefore re-enable an item marked disabled. Verify group versus item precedence before considering extraction. This is a source inspection finding awaiting a behavioral test.
