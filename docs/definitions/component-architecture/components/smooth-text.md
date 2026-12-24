# SmoothText

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2025-11-27 [`0e87f4b0`](https://github.com/rodrigojcmello/kiskadee/commit/0e87f4b0ce60a405f1b4d46cd925666b84d7bda8) | `SmoothText/SmoothText.tsx` | 2026-05-31 [`efb0487f`](https://github.com/rodrigojcmello/kiskadee/commit/efb0487f44ab3597e83906435c6832c740e2b2d0) |

**Latest substantive local change** 2026-04-22 [`2b6c0592`](https://github.com/rodrigojcmello/kiskadee/commit/2b6c05927564dfa0376ff2c81aefd80fbdce37ef). Local CSS class emission change. Later directory move excluded.

## Composition

[SmoothText](../../../../packages/components/react/src/components/SmoothText/SmoothText.tsx)
owns its React snapshots and imports a local stylesheet. It can run independently of
the preset, the Text typography map and Headless. The
[stylesheet](../../../../packages/components/react/src/components/SmoothText/SmoothText.scss)
overlaps text in a grid, fades each layer with keyframes and optionally animates the
grid tracks for alignment using the shared theme duration and easing.

## Runtime and loading

An effect compares the font name and child identity. A change retains the outgoing
content, hides it from assistive technology and schedules removal with a timer.
Fast and slow use 240 and 480 ms in both JavaScript and Sass. There is no dynamic
animation import or layout measurement. A newly allocated child can trigger a swap
even when the visible label has not changed.

## Review notes

This is a concrete variation from the [four-speed vocabulary](../../transition-speeds.md).
The local sheet also has no reduced-motion branch. Compare [Crossfade](crossfade.md)
for explicit keying and cancellation while preserving text alignment behavior.
One case to reproduce before migration is changing only speed during an active swap.
Effect cleanup cancels the previous timer, but unchanged children and font skip
scheduling its replacement. Check that the outgoing node is actually removed.
