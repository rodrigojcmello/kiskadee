# Button

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2025-09-12 [`6bb64c55`](https://github.com/rodrigojcmello/kiskadee/commit/6bb64c550d32bc31b3fe4bf5cffe84077ba29716) | `components/Button.tsx` | 2026-12-13 [`ddbb8042`](https://github.com/rodrigojcmello/kiskadee/commit/ddbb80422c25a938edc878623a5e01ea0826e85a) |
| Headless | 2025-09-15 [`57da89da`](https://github.com/rodrigojcmello/kiskadee/commit/57da89dae56d68b3ab8cb6182b704e69aab0843f) | `button/Button.tsx` | 2026-10-23 [`d615b211`](https://github.com/rodrigojcmello/kiskadee/commit/d615b21180cdba3c7b7d1be36df57059ca99d9c9) |

**Latest substantive local change** 2026-12-13 [`ddbb8042`](https://github.com/rodrigojcmello/kiskadee/commit/ddbb80422c25a938edc878623a5e01ea0826e85a). Connected frame, seam and state handling.

The first visual entry was a click demo. The Headless integration followed in
`57da89da` and the package migration in `ab1f8d1e`. See `096a7426` for compound slots.
Use the connected group milestone when comparing seams rather than the demo date.

## Composition

[Button](../../../../packages/components/react/src/components/Button/Button.tsx)
combines a [Headless control](../../../../packages/headless/react/src/components/button/Button.tsx),
compound slots and an optional group. The control, its indicator and the group perimeter
have separate paint responsibilities. [Core](../../../../packages/core/src/components/button.ts)
defines the allowed targets. The preset supplies recipes including alternate stacked slots.
[SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) includes
compensated padding, mirrored frame properties and token-only icon and indicator metrics.

Two [registered projections](../../../../packages/web-builder/src/structural-utility-projection/web-structural-utility-projection-registry.ts)
reuse utilities across owners. The icon viewport can consume label line height via e2.p.lh.
Connected members use e1.p.gd from e6 for seam compensation. The
[structural stylesheet](../../../../packages/components/react/src/components/Button/Button.structural.scss)
keeps the divider fixed. The palette-specific [continuous frame](../../../../packages/components/react/docs/definitions/button/connected-groups.md)
uses separate paint projections. The group does not measure each label to distribute that pixel.

## Runtime and loading

[Selection paint](../../../../packages/components/react/src/components/Button/Button.selection.ts)
resolves emphasis, intent, variant and indicator separately from the external boolean
`controlState`. [Base wiring](../../../../packages/components/react/src/components/Button/hooks/useButtonBase.ts)
uses `toggle` for pressed semantics. Transient pointer feedback is separate from that value.
The component resolves descendant context for the effective paint, requests [Progress](progress.md)
for pending content and can host a passive [Badge](badge.md).
[Activation feedback](../../../../packages/components/react/src/components/Button/effects/activation-feedback/ButtonActivationFeedback.loader.ts)
loads through the shared module cache. See [optional loading tests](../../../../packages/components/react/src/components/Button/Button.optional-loading.test.tsx).

## Review notes

A connected frame can contain independent toggles. Grouping alone does not select one child
or require panels. Compare [CardAction](card.md) and [Chip.Select](chip.md) for internally
managed toggles, then [Tabs](tabs.md) for one selected key. Reuse state machinery only
where ownership, event order and terminal states agree.
