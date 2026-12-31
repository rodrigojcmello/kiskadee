# Badge

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-24 [`48416653`](https://github.com/rodrigojcmello/kiskadee/commit/48416653a04094bc593e4a636bc062d6732558d8) | `components/Badge/Badge.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Provide the mark region surface to contained artwork.

## Composition

Pending revision. The [optional field markers](../../form-field-indicators.md)
share the internal Dot rendering. The field checks the availability of the
passive resources before composing them inside an interactive host.
The Fluent preset adds the existing sm2 scale and muted e5 Alternative for required fields.

[Badge, Badge.Dot and Badge.Mark](../../../../packages/components/react/src/components/Badge/Badge.tsx)
are passive renderers. The text root accepts one string or number. Mark takes one icon.
Contained artwork uses an e4 viewport inside e5. Full-bleed uses e3 directly.
An optional e6 separation layer sits behind the artwork.
[SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) exposes height,
mark dimensions and ring paint as tokens. [Structural CSS](../../../../packages/components/react/src/components/Badge/Badge.structural.scss)
derives minimum dimensions, keeps text on one line and clips artwork separately from the ring.

## Runtime and loading

Each exported renderer requests Badge resources. [Class selection](../../../../packages/components/react/src/components/Badge/Badge.class-names.ts)
uses size, emphasis, intent and consumed context. The contained Mark supplies the e5
region context to the icon. A full-bleed child paints its own surface. No dedicated Headless
state machine, layout observer or optional motion import is needed.

## Review notes

[Button.Badge](button.md) owns positioning relative to Button. Badge owns its own size.
[Chip](chip.md) is another host. Keep host-specific gaps and corner placement with the host.
A count or status is passive even when placed inside an interactive control. See the
[Badge and Chip contract](../../badge-chip-contract.md).
