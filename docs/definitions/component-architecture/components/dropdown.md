# Dropdown

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | `components/Dropdown/Dropdown.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | `components/dropdown/Dropdown.tsx` | 2026-08-22 [`baf247d1`](https://github.com/rodrigojcmello/kiskadee/commit/baf247d1099e17a3871e3a3cdb4a6b12717a916e) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Resolve panel and nested region contexts.

## Composition

- Pending revision. [Badge dot groups](../../../../packages/components/react/docs/definitions/dropdown/shared-dropdown-composition.md#badge-dot-groups) consume the optional e12 logical padding tokens once inside EndText e8. Existing text and shortcut layout stays independent.
- [Core](../../../../packages/core/src/components/dropdown.ts) defines the surface and item anatomy. [React](../../../../packages/components/react/src/components/Dropdown/Dropdown.tsx) offers a standalone root and separately reusable visual provider, surface and rows. [Headless](../../../../packages/headless/react/src/components/dropdown/Dropdown.tsx) handles open state, trigger and dismissal. Select and Autocomplete supply their own option semantics.
- [SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) mirrors panel padding and gates selected row paint. [SUP](../../../../packages/web-builder/docs/definitions/structural-utility-projections.md) reuses icon e3 and checkmark e10 width and gap utilities for empty alignment tracks. [CSC](../../schema-to-web-composition-patterns.md#canonical-example) lets e9 add its own margin when neither leading track is present. [Structural CSS](../../../../packages/components/react/src/components/Dropdown/Dropdown.structural.scss) owns placement and clipping.

## Runtime and loading

The resource boundary and visual provider resolve the Dropdown map and options. [Anchored overlay](../../../../packages/headless/react/src/internal/anchored-overlay.tsx) handles placement, portal and automatic updates. Scroll affordances use resize and mutation observers plus animation frames for continuous scrolling. [Presence](../../../../packages/components/react/src/components/Dropdown/effects/presence/DropdownPresence.loader.ts) loads separately. Exit coordination can retain the surface after logical closure.

## Review notes

Keep track alignment and group-label spacing distinct. One reuses another slot's utility, the other combines values on the same owner. For another popup, check whether the consumer needs the full interaction model or only the visual layer. Reusing both indiscriminately risks duplicating dismissal or selection handling.
