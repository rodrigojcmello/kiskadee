# ContextMenu

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-22 [`baf247d1`](https://github.com/rodrigojcmello/kiskadee/commit/baf247d1099e17a3871e3a3cdb4a6b12717a916e) | `components/ContextMenu/ContextMenu.tsx` | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) |

**Latest substantive local change** 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4). Pass size through to the shared presenter.

## Composition

The [React adapter](../../../../packages/components/react/src/components/ContextMenu/ContextMenu.tsx)
wraps [Menu](menu.md) in Dropdown.VisualProvider. It clones a single supplied trigger,
merges child, Headless and forwarded refs, and calls the child's event handler first.
Cancellation stops the subsequent opening path. Content, groups, submenus, items and
TreeContent are aliases of [ButtonMenu](button-menu.md) parts. Visual resources, structural
CSS and style-emission policies belong to those underlying components.

## Runtime and loading

The [Headless trigger](../../../../packages/headless/react/src/components/menu/Menu.tsx#L786)
builds a virtual reference at the pointer position or, for the context key or Shift+F10,
at the trigger's lower inline-start corner. Only the keyboard path reads the element
rectangle for that point. The menu retains selection and focus behavior. ContextMenu imports
its adapters statically and shares Dropdown's optional presence loading.

## Review notes

The trigger is a justified specialization. It avoids a second interactive wrapper around the
consumer's element. The visual provider props are forwarded separately here and in ButtonMenu.
When adding a Dropdown option, check both adapters for drift and retain the
[event-composition coverage](../../../../packages/components/react/src/components/ContextMenu/ContextMenu.test.tsx).
