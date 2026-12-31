# TextField

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-04-28 [`e2afd8ad`](https://github.com/rodrigojcmello/kiskadee/commit/e2afd8ade18b2b608f0d67ce18b077e477a87eb7) | `TextField/TextField.runtime.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2026-04-28 [`e2afd8ad`](https://github.com/rodrigojcmello/kiskadee/commit/e2afd8ade18b2b608f0d67ce18b077e477a87eb7) | `text-field/HeadlessTextField.tsx` | 2026-10-23 [`d615b211`](https://github.com/rodrigojcmello/kiskadee/commit/d615b21180cdba3c7b7d1be36df57059ca99d9c9) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Region paint and contextual color resolution.

## Composition

- Pending revision. The opt-in [field marker](../../form-field-indicators.md) uses the accepted Headless value and the existing end region. Optional e11 applies preset insets independently of the dot's diameter. The dot alone in the default region does not start layout measurement. Light Outline Low reuses neutral control and line recipes with semantic messages.
- Pending revision. [Outline color variants](../../../../packages/components/react/src/components/TextField/README.md#outline-backgrounds) use the [shared field resolver](../../../../packages/components/react/src/shared/class-resolution/regionPaint.ts). The e3 variant follows the effective intent into the control and its nested regions. Validation status remains independent.
- [Core](../../../../packages/core/src/components/text-field.ts) and the [Web artifact](../../../../packages/web-builder/src/component-artifacts/textFieldComponentArtifact.ts) describe the field's structural families and mode options. [React exports](../../../../packages/components/react/src/components/TextField/index.ts) separate standard outline, underline and borderless controls plus floating inside and notched controls. Their shared runtime composes a native editing lane, label, supporting content and actions.
- [Headless](../../../../packages/headless/react/src/components/text-field/HeadlessTextField.tsx) manages controlled or local text, focus, interaction and slot state projection. [Content helpers](../../../../packages/components/react/src/components/TextField/README.md) let an independent Button occupy an action position. The caller owns custom actions.
- [SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) mirrors e3 fill and text and emits height as a token for minimum sizing. Mode-specific structural sheets and [shared content styles](../../../../packages/components/react/src/components/TextField/_TextField.content.scss) place the input and accessories.

## Runtime and loading

[The shared runtime](../../../../packages/components/react/src/components/TextField/TextField.runtime.tsx) uses a component resource boundary and conditionally imports floating rest typography. [Content layout](../../../../packages/components/react/src/components/TextField/TextField.content-layout.runtime.ts) uses rectangles, animation frames and resize/mutation observers. [Floating typography](../../../../packages/components/react/src/components/TextField/floatingRestTypography.runtime.ts) also tracks rendered geometry. These paths respond to content, direction and text growth.

## Review notes

Review overlap between the input-start, content and floating-label measurements on the same focused field. Shared observations are a candidate only if invalidation and cleanup coincide. For Tabs, this is a useful precedent for explicit visual entries with optional runtime enhancement. Measure entry, CSS and preset resource costs independently.
