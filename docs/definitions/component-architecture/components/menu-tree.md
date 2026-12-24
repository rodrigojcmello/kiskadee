# MenuTree

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| Headless | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | `components/menu-tree/MenuTree.ts` | 2026-08-23 [`2aca1aab`](https://github.com/rodrigojcmello/kiskadee/commit/2aca1aab8b59fd26a257573b15e495b7006cc7a9) |

**Latest substantive local change** 2026-08-23 [`2aca1aab`](https://github.com/rodrigojcmello/kiskadee/commit/2aca1aab8b59fd26a257573b15e495b7006cc7a9). Typed command and selection groups.

## Composition

The [Headless data contract](../../../../packages/headless/react/src/components/menu-tree/MenuTree.ts)
describes a recursive tree of command, radio and checkbox groups. Commands include actions,
links and submenus. Icon payloads are generic and presenters receive a
[renderer](../../../../packages/components/react/src/shared/MenuTreeIconRenderer.ts).
The tree can carry callbacks. It is application data with no rendered root, preset palette,
generated styles, structural CSS or geometry.

## Runtime and loading

`validateMenuTree` walks the supplied groups, checks unique IDs across the tree and tracks
radio values per group. `defineMenuTree` throws on validation errors and returns the original
tree on success. Calling these helpers is explicit. No module loader or selection controller
runs as part of the model. Presenters resolve controlled and initial values, focus and layout.

## Review notes

[ButtonMenu](button-menu.md) turns a submenu into an anchored popup.
[BottomSheetMenu](bottom-sheet-menu.md) turns the same node into a page in a modal dialog.
The shared model preserves intent while each presentation owns its interaction details.
Keep the [tree validation tests](../../../../packages/headless/react/src/components/menu-tree/MenuTree.test.ts)
separate from presenter interaction tests, since valid input alone cannot establish focus
restoration or equivalent callback delivery.
