# Chip

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-24 [`48416653`](https://github.com/rodrigojcmello/kiskadee/commit/48416653a04094bc593e4a636bc062d6732558d8) | `components/Chip/Chip.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2026-08-24 [`48416653`](https://github.com/rodrigojcmello/kiskadee/commit/48416653a04094bc593e4a636bc062d6732558d8) | `components/chip/HeadlessChip.tsx` | 2026-08-24 [`48416653`](https://github.com/rodrigojcmello/kiskadee/commit/48416653a04094bc593e4a636bc062d6732558d8) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Separate content and removal region outputs.

## Composition

[Chip](../../../../packages/components/react/src/components/Chip/Chip.tsx) requires one primary
Content or Select child and can add Remove. [Headless](../../../../packages/headless/react/src/components/chip/HeadlessChip.tsx)
keeps actions separate under a noninteractive owner. Select uses the boolean control hook.
Remove handles its own activation. A [Badge](badge.md) can be composed into the primary region.
[SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) exposes e4 and e6
icon dimensions. [Structural CSS](../../../../packages/components/react/src/components/Chip/Chip.structural.scss)
handles adjacency and alignment without measuring the label.

## Runtime and loading

The root reads component resources once for its compound slots. The primary region (e2)
and removal region (e5) resolve produced contexts independently. Each accounts for
root and local disabled state. Only the primary region can fall back to the older
component-level map. The selected value belongs to Select. There is no dedicated
asynchronous animation import in this family.

## Review notes

Compare [Button](button.md) and [CardAction](card.md) for selection ownership. Local
interaction state can affect the surface seen by nested icons even if the outer
component stays enabled. Preserve the distinction in [Chip tests](../../../../packages/components/react/src/components/Chip/Chip.test.tsx)
when consolidating region resolution.
