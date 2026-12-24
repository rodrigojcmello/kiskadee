# AdaptiveButtonMenu

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | `components/AdaptiveButtonMenu/AdaptiveButtonMenu.tsx` | 2026-08-22 [`e6d9d798`](https://github.com/rodrigojcmello/kiskadee/commit/e6d9d79862b5c0af6e83fee0b9a640c44996c38e) |

**Latest substantive local change** 2026-08-22 [`e6d9d798`](https://github.com/rodrigojcmello/kiskadee/commit/e6d9d79862b5c0af6e83fee0b9a640c44996c38e). Generic icon renderer shared by both presentations.

## Composition

The [React adapter](../../../../packages/components/react/src/components/AdaptiveButtonMenu/AdaptiveButtonMenu.tsx)
accepts one [MenuTree](menu-tree.md), projects Action and Trigger children to
[ButtonMenu](button-menu.md) or [BottomSheetMenu](bottom-sheet-menu.md), and forwards each
presenter's options separately. It owns no palette, class map, structural stylesheet or
independent Web emission override. Each presenter consumes its component resources.

## Runtime and loading

The [compact viewport hook](../../../../packages/components/react/src/shared/interaction/useIsCompactViewport.ts)
subscribes through `useSyncExternalStore` and `matchMedia`. A layout environment override takes
precedence. Compact layouts select the sheet unless presentation is explicit.
The root supports controlled and internal open state and holds the active presenter in a ref
until dismissal. Only one presenter mounts. Both presenter modules are statically imported.

## Review notes

This is a precedent for switching presentation while keeping one data model. The
[tests](../../../../packages/components/react/src/components/AdaptiveButtonMenu/AdaptiveButtonMenu.test.tsx)
cover viewport changes during an open cycle. A single mounted presenter does not prove
bundle isolation. Measure the eager dependency on the sheet's Motion code before choosing
this loading model for a dynamic Tabs entry point.
