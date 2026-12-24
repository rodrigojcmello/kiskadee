# Separator

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-15 [`e6d8246c`](https://github.com/rodrigojcmello/kiskadee/commit/e6d8246c8f4c4611179802db70ac9e4349cbac3d) | `components/Separator/Separator.tsx` | 2026-09-26 [`b32fad02`](https://github.com/rodrigojcmello/kiskadee/commit/b32fad02ae071a2ac01581dfc4c14f8931abb5d7) |

**Latest substantive local change** 2026-09-26 [`b32fad02`](https://github.com/rodrigojcmello/kiskadee/commit/b32fad02ae071a2ac01581dfc4c14f8931abb5d7). Select the requested intent for line paint.

## Composition

[Core](../../../../packages/core/src/components/separator.ts) declares the e1
separator reference. The [shared expander](../../../../packages/surface-builder/src/palettes/expandElementSeparator.ts)
resolves the profile. The [Web emission policy](../../../../packages/web-builder/src/style-emission/web-build-policy.ts)
requires token-only width for separator consumers. The
[structural sheet](../../../../packages/components/react/src/components/Separator/Separator.structural.scss)
interprets `--k-bxw` as block thickness for a horizontal rule or inline thickness
for a vertical one. The parent determines the other dimension.

## Runtime and loading

[Separator](../../../../packages/components/react/src/components/Separator/Separator.tsx)
renders one native horizontal rule with explicit orientation semantics.
It reads component resources and surface context, then selects the intent,
emphasis and common scale classes through the
[class resolver](../../../../packages/components/react/src/components/Separator/Separator.class-names.ts).
Orientation changes the CSS match. It needs neither a dedicated Headless controller
nor a JavaScript measurement or optional animation module.

## Review notes

The standalone line uses its own token directly. Compare the
[connected Button group](../../../../packages/components/react/docs/definitions/button/connected-groups.md),
where a member also needs the divider's thickness for padding compensation.
Only that second owner motivates a structural utility projection. An internal
visual seam and an independent semantic rule can share a thickness recipe
without sharing the same DOM or accessibility role.
