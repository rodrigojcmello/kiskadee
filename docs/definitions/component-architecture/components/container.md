# Container

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-09-24 [`7fd127c2`](https://github.com/rodrigojcmello/kiskadee/commit/7fd127c2415512225f7152daa56d8c8941a42a3d) | `components/Container/Container.tsx` | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) |

**Latest substantive local change** 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b). Alternative surface selection and optional fill effects.

## Composition

[Core](../../../../packages/core/src/components/container.ts) allows an authored or derived
descendant map. Container can own canonical base and companion surfaces shared with
[Card](card.md). The [backdrop resolver](../../../../packages/surface-builder/src/regions.ts)
uses an opaque reference for compositing. An opaque Alternative can supply that reference
when the declared Standard is translucent. This does not replace the displayed Standard.
See [surface ownership](../../container-and-card-surfaces.md).

## Runtime and loading

[React](../../../../packages/components/react/src/components/Container/Container.tsx)
renders one passive div. It reads the palette classes, selects the effective variant
and provides the resulting context to children. Container has no dedicated Headless
control or component stylesheet. It uses shared transition and
[surface effect classes](../../../../packages/components/react/src/shared/class-resolution/translucency.ts).
Token emission is conditional on translucency support. The [builder](../../../../packages/web-builder/src/style-emission/translucency.ts)
can attach blur independently. No measurement or JavaScript animation is required.

## Review notes

Container is a useful example of a painted region without frame or interaction.
Changing only local alpha preserves the original context. For a completely unfilled
recipe, the authored zero-alpha paint and inherited context are separate decisions
from the effect. Compare the [Fluent example](../../../../packages/presets/docs/design-systems/fluent-2-microsoft/components/container.md).
