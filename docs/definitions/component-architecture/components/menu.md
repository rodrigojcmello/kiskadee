# Menu

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| Headless | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | `components/menu/Menu.tsx` | 2026-08-23 [`2aca1aab`](https://github.com/rodrigojcmello/kiskadee/commit/2aca1aab8b59fd26a257573b15e495b7006cc7a9) |

**Latest substantive local change** 2026-08-23 [`2aca1aab`](https://github.com/rodrigojcmello/kiskadee/commit/2aca1aab8b59fd26a257573b15e495b7006cc7a9). Grouped commands and selection structures.

## Composition

The [Headless primitive](../../../../packages/headless/react/src/components/menu/Menu.tsx)
composes Headless Dropdown for the root popup and the
[anchored overlay](../../../../packages/headless/react/src/internal/anchored-overlay.tsx)
tree for nested popups. Commands and links use menu items, independent toggles use
checkbox items and mutually exclusive choices use radio items. Each has a
[matching group boundary](../../../../packages/headless/react/docs/concepts/menu-grouping.md).
[ButtonMenu](button-menu.md) and [ContextMenu](context-menu.md) supply presentation.
Menu owns no visual Schema, structural CSS, class map or Web emission policy.

## Runtime and loading

The root keeps a registry of rendered items, active key, submenu references and focus requests.
It shares [controlled state](../../../../packages/headless/react/src/internal/controllable-state.ts)
and [collection navigation](../../../../packages/headless/react/src/internal/collection.ts).
Typeahead uses a timed buffer. Direction affects submenu opening and keyboard return.
Context triggers use point references. Anchoring, focus and registration run in the browser.
The primitive imports these dependencies statically and does not load preset assets.

## Review notes

Menu demonstrates how one surface can contain groups with different selection rules.
Group membership determines the role and selection behavior. A menu's active focus key,
checked values and current submenu are separate state. A generic selection helper could
share storage mechanics only if it preserves those distinctions and the
[keyboard tests](../../../../packages/headless/react/src/components/menu/Menu.test.tsx).
