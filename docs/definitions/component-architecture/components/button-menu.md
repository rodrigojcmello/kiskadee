# ButtonMenu

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | `components/ButtonMenu/ButtonMenu.tsx` | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) |

**Latest substantive local change** 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4). Adopt the Button size API.

## Composition

The [React presenter](../../../../packages/components/react/src/components/ButtonMenu/ButtonMenu.tsx)
separates Action and Trigger children from popup content, renders a Button.Group and
places Headless [Menu](menu.md) inside Dropdown.VisualProvider. Headless render callbacks
attach behavior and refs to Button and Dropdown parts. Root and submenu panels share
`ButtonMenuPopupVisual` for Surface, ScrollArea and Items. The presenter consumes existing
styles and resources through those components. It adds no preset, local structural CSS,
SEP override, SUP entry or CSC rule.

## Runtime and loading

Menu owns open state, keyboard focus and dismissal. TreeContent recursively converts
[MenuTree](menu-tree.md) groups to the same parts available through JSX. A radio change
looks up the selected item to report its ID. The adapter imports the presenters statically.
Dropdown.Presence delegates animation loading to the
[Dropdown loader](../../../../packages/components/react/src/components/Dropdown/effects/presence/DropdownPresence.loader.ts).
Headless overlay infrastructure positions the popup.

## Review notes

[ContextMenu](context-menu.md) already reuses the visual content and changes only the
trigger and root composition. Root Content and SubContent retain similar presence and
render adapters. Before extracting more, compare their distinct ref and submenu event
contracts against the [ButtonMenu tests](../../../../packages/components/react/src/components/ButtonMenu/ButtonMenu.test.tsx).
