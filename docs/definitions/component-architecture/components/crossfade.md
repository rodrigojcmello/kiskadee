# Crossfade

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | `components/Crossfade/Crossfade.tsx` | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) |

**Latest substantive local change** 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453). Keyed visual replacement introduced.

## Composition

[Crossfade](../../../../packages/components/react/src/components/Crossfade/Crossfade.tsx)
is a React presentation helper. The caller supplies a transition key, duration and easing.
It has no Headless state, component palette or generated effect target.
[Structural CSS](../../../../packages/components/react/src/components/Crossfade/Crossfade.structural.scss)
places two wrappers in one grid cell. Both contribute to intrinsic size.

## Runtime and loading

A key change retains one outgoing snapshot, marked inert and hidden from assistive
technology. The same key updates the current child without requesting a fade.
The [loader shared with Rotate](../../../../packages/components/react/src/shared/visual-motion/visualMotion.loader.ts)
observes reduced motion and caches the optional
[Motion module](../../../../packages/components/react/src/shared/visual-motion/visualMotion.effect.ts).
While unavailable, the incoming layer is immediately visible. Completion removes the
outgoing layer. Cancellation stops both animations. No DOM geometry read is required.

## Review notes

[Accordion](../../../../packages/components/react/src/components/Accordion/Accordion.tsx)
uses this helper for glyph replacement independently of panel height animation.
[The helper contract](../../../../packages/components/react/docs/definitions/visual-helpers/visual-helpers-contract.md)
excludes focus and child-state retention. Reusing it for Tabs content would require
separate panel lifetime, ID and focus handling. Compare [SmoothText](smooth-text.md)
before creating a third replacement mechanism.
