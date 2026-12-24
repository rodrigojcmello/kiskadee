# BottomSheetMenu

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | `components/BottomSheetMenu/BottomSheetMenu.tsx` | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) |

**Latest substantive local change** 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4). Button group size API migration.

## Composition

The [presenter](../../../../packages/components/react/src/components/BottomSheetMenu/BottomSheetMenu.tsx)
maps a [MenuTree](menu-tree.md) to a Button.Group trigger and a [BottomSheet](bottom-sheet.md)
dialog. Commands, links, checkboxes and radio groups use sheet items. Submenus push pages.
The presenter reuses Button and BottomSheet resources and structure without a separate
preset recipe, stylesheet or projection registry entry.

## Runtime and loading

The root controls sheet visibility or keeps its own open state. The navigator keeps a page stack,
per-page scroll offsets and keyed radio and checkbox values for uncontrolled rows. It refreshes
the current path on tree changes. An animation frame restores scroll and focuses the page title.
The optional [slide module](../../../../packages/components/react/src/components/BottomSheetMenu/effects/page-transition/BottomSheetPageTransition.loader.ts)
loads through the shared lazy cache when the sheet is open and slide is enabled.
Direct page rendering remains available while loading. Vertical motion belongs to BottomSheet.

## Review notes

**Contract discrepancy.** The [navigation definition](../../../../packages/components/react/docs/definitions/bottom-sheet/bottom-sheet-menu.md#motion-and-navigation)
says Back restores the parent trigger's focus. The
[page-change effect](../../../../packages/components/react/src/components/BottomSheetMenu/BottomSheetMenu.tsx#L473)
calls `titleRef.current?.focus()` for both directions. Verify the focus destination after
returning from a child page and settle the intended behavior before reusing this pattern.
The page stack, Back affordance and scroll restoration go beyond ordinary tab switching.
