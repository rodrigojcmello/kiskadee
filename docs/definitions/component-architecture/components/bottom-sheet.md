# BottomSheet

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | `components/BottomSheet/BottomSheet.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | `components/bottom-sheet/BottomSheet.tsx` | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Use region metadata for descendant contexts.

## Composition

The [Core schema](../../../../packages/core/src/schema.ts) and
[Web metadata publisher](../../../../packages/web-builder/src/phase-8-write-extra-artifacts/writeExtraArtifacts.ts)
supply options and shadow. [React](../../../../packages/components/react/src/components/BottomSheet/BottomSheet.tsx)
loads the component resources, resolves instance options before preset defaults, and supplies
panel (e2) and item (e7) region contexts. The portalled panel starts onSubtle.
[SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) emits size,
inset and separator tokens. [Structural CSS](../../../../packages/components/react/src/components/BottomSheet/BottomSheet.structural.scss)
applies viewport caps, safe-area padding, item tracks and group boundaries. Adding a browser
safe-area inset differs from CSC, which combines two authored spacing values.

## Runtime and loading

[Headless](../../../../packages/headless/react/src/components/bottom-sheet/BottomSheet.tsx)
owns controlled or internal open state, dismiss reasons, portal placement, modal focus and
document scroll locking. The visual adapter imports Motion eagerly for vertical movement,
uses drag controls and compares scroll height with client height. A ResizeObserver and
window resize listener track overflow while open. Each opening resets the current snap point
from the configured initial height.

## Review notes

Modal visibility and snap height have distinct owners. The eager vertical transition is an
[explicit design decision](../../../../packages/components/react/docs/definitions/bottom-sheet/bottom-sheet-menu.md#motion-and-navigation).
Its cost also matters to static importers such as [AdaptiveButtonMenu](adaptive-button-menu.md).
Compare that path with the separately loaded horizontal page transition before extracting a
common animation policy.
