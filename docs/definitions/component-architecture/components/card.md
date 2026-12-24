# Card

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-06-14 [`2d5af9cd`](https://github.com/rodrigojcmello/kiskadee/commit/2d5af9cdb27603a2ea428a4dff0668e0744268d2) | `components/Card/Card.tsx` | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) |
| Headless | 2026-06-14 [`2d5af9cd`](https://github.com/rodrigojcmello/kiskadee/commit/2d5af9cdb27603a2ea428a4dff0668e0744268d2) | `components/card/Card.tsx` | 2026-10-05 [`73521aa5`](https://github.com/rodrigojcmello/kiskadee/commit/73521aa58cda1d55c78f146f38c71de672d8875b) |

**Latest substantive local change** 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b). Alternative paint, surface context and optional fill effects.

## Composition

[Card and CardAction](../../../../packages/components/react/src/components/Card/Card.tsx)
share [frame class selection](../../../../packages/components/react/src/components/Card/Card.class-names.ts).
The preset can link Rest paint to [Container](container.md). The [Surface Builder](../../../../packages/surface-builder/src/artifact.ts)
materializes the relationship before Web compilation. The component resolves the published
border decision for each emphasis and accepts an explicit instance override. The shared
[structural stylesheet](../../../../packages/components/react/src/components/Card/Card.structural.scss)
owns frame mechanics and clipping. Radius and shadow retain separate controls.

## Runtime and loading

[Headless Card](../../../../packages/headless/react/src/components/card/Card.tsx) supplies a passive div
or an action button. The bounds interaction path reads the rectangle for hit testing.
CardAction uses the boolean control hook and separates selection from transient feedback.
[Produced surface resolution](../../../../packages/components/react/src/shared/contexts/useProducedSurfaceContext.ts)
pairs the effective variant with its descendant context. Both roots read the same
[artifact](../../../../packages/components/react/src/components/Card/hooks/useCardArtifactConfig.ts).
The [effect planner](../../../../packages/web-builder/src/style-emission/translucency.ts)
conditionally switches fill emission to tokens. Backdrop blur can also work on a geometry-only
root. Both effects select classes without a JavaScript contrast pass or an effect module import.

## Review notes

Core shadow and palette effects must coexist during preload and normal resource loading.
Compare the [Showcase merge](../../../../packages/showcase/utils/merge-class-maps.ts) and
[React merge](../../../../packages/components/react/src/shared/contexts/useComponentClassMap.ts).
A previous missing effect bucket has regression coverage. Keep parity checks when new buckets
appear. Compare [Accordion](accordion.md) for expansion independent of toggle selection.
