# Layout

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-10-03 [`01acdcf4`](https://github.com/rodrigojcmello/kiskadee/commit/01acdcf4a2fe4c400cdf9f87a1d6d44d68c2b743) | `components/Layout/Layout.tsx` | 2026-10-03 [`01acdcf4`](https://github.com/rodrigojcmello/kiskadee/commit/01acdcf4a2fe4c400cdf9f87a1d6d44d68c2b743) |

**Latest substantive local change** 2026-10-03 [`01acdcf4`](https://github.com/rodrigojcmello/kiskadee/commit/01acdcf4a2fe4c400cdf9f87a1d6d44d68c2b743). Responsive layout component introduced.

## Composition

[Core](../../../../packages/core/src/components/layout.ts) separates frame spacing
(e1) from child flow (e2). [Web compilation](../../../../packages/web-builder/src/layout/compileLayoutArtifacts.ts)
requires token emission for spacing, builds per-property scale buckets (`sp`) and
publishes responsive grid-column classes (`gc`) in the core map.
[Structural CSS](../../../../packages/components/react/src/components/Layout/Layout.structural.scss)
maps the frame tokens onto logical sides. It translates e2's own top and left
padding tokens into row and column gaps. This is a local SEP use, with no
cross-owner projection or additive spacing calculation.

## Runtime and loading

[Layout](../../../../packages/components/react/src/components/Layout/Layout.tsx)
uses the component resource boundary and renders two divs without a Headless controller.
The [resolver](../../../../packages/components/react/src/components/Layout/Layout.class-names.ts)
selects explicit edges before axis defaults, chooses flex/grid modifiers and sets
per-breakpoint column counts as instance-local CSS variables for grid. It accepts
integers from 1 to 12 with published breakpoint classes. Generated media queries
evaluate the viewport. No resize listener or geometry observation is required.

## Review notes

The separate buckets are justified by independently selectable sides and counts.
A single component scale would couple otherwise independent user choices.
Use this as a comparison for responsive Tabs decisions driven by known breakpoints.
Whether a particular rendered label fits is a separate, content-dependent question.
