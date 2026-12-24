# Component history

[Inventory](README.md) · [Comparison](matrix.md)

Ordered by the latest **substantive local change** through `4081b52a` (2026-12-24).
Each hash links to the corresponding Git revision. Age is elapsed calendar days from
the earliest listed source to that snapshot. It will not silently change with today's date.
A prototype counts for provenance. See the notes below before estimating maintenance risk.

**Pending revision, KIS-124 phases 3A–3D.** [Tabs](components/tabs.md) now shares
Headless selection, uses roving focus, publishes variant defaults, supports
Alternative paint and keeps measured triggers stable while motion loads.
Individual entry points isolate the visual imports. The dated tables below
retain the original snapshot until integration.

| Family | Last substantive change | First React | First Headless | Age in days | Change inspected |
| --- | --- | --- | --- | ---: | --- |
| [Card](components/card.md) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) | 2026-06-14 [`2d5af9cd`](https://github.com/rodrigojcmello/kiskadee/commit/2d5af9cdb27603a2ea428a4dff0668e0744268d2) | 2026-06-14 [`2d5af9cd`](https://github.com/rodrigojcmello/kiskadee/commit/2d5af9cdb27603a2ea428a4dff0668e0744268d2) | 193 | Alternative paint, surface context and optional fill effects. |
| [Container](components/container.md) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) | 2026-09-24 [`7fd127c2`](https://github.com/rodrigojcmello/kiskadee/commit/7fd127c2415512225f7152daa56d8c8941a42a3d) | — | 91 | Alternative surface selection and optional fill effects. |
| [Button](components/button.md) | 2026-12-13 [`ddbb8042`](https://github.com/rodrigojcmello/kiskadee/commit/ddbb80422c25a938edc878623a5e01ea0826e85a) | 2025-09-12 [`6bb64c55`](https://github.com/rodrigojcmello/kiskadee/commit/6bb64c550d32bc31b3fe4bf5cffe84077ba29716) | 2025-09-15 [`57da89da`](https://github.com/rodrigojcmello/kiskadee/commit/57da89dae56d68b3ab8cb6182b704e69aab0843f) | 468 | Connected frame, seam and state handling. |
| [Badge](components/badge.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2026-08-24 [`48416653`](https://github.com/rodrigojcmello/kiskadee/commit/48416653a04094bc593e4a636bc062d6732558d8) | — | 122 | Provide the mark region surface to contained artwork. |
| [BottomSheet](components/bottom-sheet.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | 126 | Use region metadata for descendant contexts. |
| [Chip](components/chip.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2026-08-24 [`48416653`](https://github.com/rodrigojcmello/kiskadee/commit/48416653a04094bc593e4a636bc062d6732558d8) | 2026-08-24 [`48416653`](https://github.com/rodrigojcmello/kiskadee/commit/48416653a04094bc593e4a636bc062d6732558d8) | 122 | Separate content and removal region outputs. |
| [Dropdown](components/dropdown.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | 131 | Resolve panel and nested region contexts. |
| [Select](components/select.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2026-10-02 [`738783f0`](https://github.com/rodrigojcmello/kiskadee/commit/738783f0ae5c0b9f6e73a1475292adba125bd529) | 2025-11-26 [`cd08bbf4`](https://github.com/rodrigojcmello/kiskadee/commit/cd08bbf45943db42a85a61e397cad50e96de5e29) | 393 | Resolve control and inner region contexts. |
| [Slider](components/slider.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2026-06-29 [`50fe3c59`](https://github.com/rodrigojcmello/kiskadee/commit/50fe3c59b81334ee6263a031e7ff3cdb63f905a2) | 2026-06-29 [`50fe3c59`](https://github.com/rodrigojcmello/kiskadee/commit/50fe3c59b81334ee6263a031e7ff3cdb63f905a2) | 178 | Resolve effective region paint and thumb context. |
| [Switch](components/switch.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2026-05-09 [`1a8a4c0a`](https://github.com/rodrigojcmello/kiskadee/commit/1a8a4c0a6449a7f32faf4f960f244d25a13268de) | 2026-05-08 [`0627db66`](https://github.com/rodrigojcmello/kiskadee/commit/0627db66dd40fbe36755886741ae2d4fd57df94d) | 230 | Resolve region paint and surface context. |
| [Tabs](components/tabs.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2025-09-13 [`c8faa32e`](https://github.com/rodrigojcmello/kiskadee/commit/c8faa32e4d7791435d3e858df0be87022fa5b818) | 2025-09-13 [`da06debe`](https://github.com/rodrigojcmello/kiskadee/commit/da06debe3a27710c5d6765507819e4ecbfa25bc6) | 467 | Bar and trigger context integration. Headless selection predates it. |
| [TextField](components/text-field.md) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) | 2026-04-28 [`e2afd8ad`](https://github.com/rodrigojcmello/kiskadee/commit/e2afd8ade18b2b608f0d67ce18b077e477a87eb7) | 2026-04-28 [`e2afd8ad`](https://github.com/rodrigojcmello/kiskadee/commit/e2afd8ade18b2b608f0d67ce18b077e477a87eb7) | 240 | Region paint and contextual color resolution. |
| [Accordion](components/accordion.md) | 2026-11-21 [`2a91f3ad`](https://github.com/rodrigojcmello/kiskadee/commit/2a91f3ad7bdc58dbcc28627cc5ddbd79223c88f3) | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | 76 | Separator emphasis follows the surrounding frame context. |
| [Text](components/text.md) | 2026-11-05 [`9cde7ac4`](https://github.com/rodrigojcmello/kiskadee/commit/9cde7ac40c6002ab5b279797353763ce811d9b5c) | 2025-09-12 [`6bb64c55`](https://github.com/rodrigojcmello/kiskadee/commit/6bb64c550d32bc31b3fe4bf5cffe84077ba29716) | — | 468 | Choose foreground variant from published coverage. |
| [Crossfade](components/crossfade.md) | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | — | 76 | Keyed visual replacement introduced. |
| [Rotate](components/rotate.md) | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | — | 76 | Single transform host introduced. |
| [Layout](components/layout.md) | 2026-10-03 [`01acdcf4`](https://github.com/rodrigojcmello/kiskadee/commit/01acdcf4a2fe4c400cdf9f87a1d6d44d68c2b743) | 2026-10-03 [`01acdcf4`](https://github.com/rodrigojcmello/kiskadee/commit/01acdcf4a2fe4c400cdf9f87a1d6d44d68c2b743) | — | 82 | Responsive layout component introduced. |
| [Separator](components/separator.md) | 2026-09-26 [`b32fad02`](https://github.com/rodrigojcmello/kiskadee/commit/b32fad02ae071a2ac01581dfc4c14f8931abb5d7) | 2026-08-15 [`e6d8246c`](https://github.com/rodrigojcmello/kiskadee/commit/e6d8246c8f4c4611179802db70ac9e4349cbac3d) | — | 131 | Select the requested intent for line paint. |
| [Icon](components/icon.md) | 2026-09-14 [`89a4689f`](https://github.com/rodrigojcmello/kiskadee/commit/89a4689f6ad2904a49bb632b3b0e1b4aea2fd5ec) | 2026-07-27 [`361c55b9`](https://github.com/rodrigojcmello/kiskadee/commit/361c55b94a70a843947149fcf652a8879e7111ef) | 2026-07-27 [`361c55b9`](https://github.com/rodrigojcmello/kiskadee/commit/361c55b94a70a843947149fcf652a8879e7111ef) | 150 | Component resource boundary. |
| [Progress](components/progress.md) | 2026-09-14 [`89a4689f`](https://github.com/rodrigojcmello/kiskadee/commit/89a4689f6ad2904a49bb632b3b0e1b4aea2fd5ec) | 2026-08-02 [`57ac81a8`](https://github.com/rodrigojcmello/kiskadee/commit/57ac81a8166b800e8a6b8faefd9e629a5cd6f2e2) | 2026-08-02 [`57ac81a8`](https://github.com/rodrigojcmello/kiskadee/commit/57ac81a8166b800e8a6b8faefd9e629a5cd6f2e2) | 144 | Component resource boundary. |
| [BottomSheetMenu](components/bottom-sheet-menu.md) | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | — | 126 | Button group size API migration. |
| [ButtonMenu](components/button-menu.md) | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | — | 131 | Adopt the Button size API. |
| [ContextMenu](components/context-menu.md) | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) | 2026-08-22 [`baf247d1`](https://github.com/rodrigojcmello/kiskadee/commit/baf247d1099e17a3871e3a3cdb4a6b12717a916e) | — | 124 | Pass size through to the shared presenter. |
| [Menu](components/menu.md) | 2026-08-23 [`2aca1aab`](https://github.com/rodrigojcmello/kiskadee/commit/2aca1aab8b59fd26a257573b15e495b7006cc7a9) | — | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | 131 | Grouped commands and selection structures. |
| [MenuTree](components/menu-tree.md) | 2026-08-23 [`2aca1aab`](https://github.com/rodrigojcmello/kiskadee/commit/2aca1aab8b59fd26a257573b15e495b7006cc7a9) | — | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | 126 | Typed command and selection groups. |
| [Autocomplete](components/autocomplete.md) | 2026-08-22 [`baf247d1`](https://github.com/rodrigojcmello/kiskadee/commit/baf247d1099e17a3871e3a3cdb4a6b12717a916e) | — | 2026-08-15 [`663c3224`](https://github.com/rodrigojcmello/kiskadee/commit/663c3224147c090c2bd87709f99aecd2eaa2c453) | 131 | Expose available anchored dimensions. |
| [AdaptiveButtonMenu](components/adaptive-button-menu.md) | 2026-08-22 [`e6d9d798`](https://github.com/rodrigojcmello/kiskadee/commit/e6d9d79862b5c0af6e83fee0b9a640c44996c38e) | 2026-08-20 [`7569d3b0`](https://github.com/rodrigojcmello/kiskadee/commit/7569d3b0dd3de189a3a67e08453296d8f69e7c84) | — | 126 | Generic icon renderer shared by both presentations. |
| [RollingNumber](components/rolling-number.md) | 2026-08-19 [`e1323323`](https://github.com/rodrigojcmello/kiskadee/commit/e1323323b185ccf9dea4637bce7bfc2a8fef008f) | 2026-07-05 [`2bcb32c2`](https://github.com/rodrigojcmello/kiskadee/commit/2bcb32c2846d0fea47e909334e52350ec5351119) | — | 172 | Formatted character rendering. |
| [SmoothText](components/smooth-text.md) | 2026-04-22 [`2b6c0592`](https://github.com/rodrigojcmello/kiskadee/commit/2b6c05927564dfa0376ff2c81aefd80fbdce37ef) | 2025-11-27 [`0e87f4b0`](https://github.com/rodrigojcmello/kiskadee/commit/0e87f4b0ce60a405f1b4d46cd925666b84d7bda8) | — | 392 | Local CSS class emission change. Later directory move excluded. |
| [SwatchRadioGroup](components/swatch-radio-group.md) | 2025-12-15 [`28216bad`](https://github.com/rodrigojcmello/kiskadee/commit/28216bada0a8a59cb0ea3322df20b684d27ded67) | — | 2025-12-15 [`28216bad`](https://github.com/rodrigojcmello/kiskadee/commit/28216bada0a8a59cb0ea3322df20b684d27ded67) | 374 | Native swatch group introduced. Later move and format only. |
| [ColorRadioGroup](components/color-radio-group.md) | 2025-12-01 [`d4ef3c23`](https://github.com/rodrigojcmello/kiskadee/commit/d4ef3c23ee068f6964132289ce277ab991eb6ca9) | — | 2025-12-01 [`d4ef3c23`](https://github.com/rodrigojcmello/kiskadee/commit/d4ef3c23ee068f6964132289ce277ab991eb6ca9) | 388 | Native color radio implementation. Later move and format only. |

## Contracts and preset work

A second view of the 18 Schema families, ordered by the newest of the three columns.
The first two dates are **touches**, including mechanical updates. They cover current
component-named TypeScript files under Core components and preset component folders,
including split Tabs recipes and Button helpers, excluding tests. A dash here means no
dedicated source matched. Shared palette generators, root schemas and builder-wide
changes can affect more families than a path filter can show.

For example, Button's December 24 preset change reversed the Light Low fill choice.
Its most recent local React change was December 13. Tabs also received preset work
after the bar's surface integration. Neither event resets the age of its Headless code.

| Family | Core contract touch | Preset touch | Local React or Headless milestone |
| --- | --- | --- | --- |
| [Button](components/button.md) | 2026-11-17 [`3458e158`](https://github.com/rodrigojcmello/kiskadee/commit/3458e158c03804c9006e2c854747cff66896bda6) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) | 2026-12-13 [`ddbb8042`](https://github.com/rodrigojcmello/kiskadee/commit/ddbb80422c25a938edc878623a5e01ea0826e85a) |
| [Card](components/card.md) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) |
| [Container](components/container.md) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) | 2026-12-24 [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) |
| [Badge](components/badge.md) | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [BottomSheet](components/bottom-sheet.md) | 2026-11-02 [`1a1ef199`](https://github.com/rodrigojcmello/kiskadee/commit/1a1ef1998fa1e4b7d573a90827ac9cba315e32ac) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [Chip](components/chip.md) | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [Dropdown](components/dropdown.md) | 2026-11-02 [`1a1ef199`](https://github.com/rodrigojcmello/kiskadee/commit/1a1ef1998fa1e4b7d573a90827ac9cba315e32ac) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [Icon](components/icon.md) | 2026-11-02 [`1a1ef199`](https://github.com/rodrigojcmello/kiskadee/commit/1a1ef1998fa1e4b7d573a90827ac9cba315e32ac) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-09-14 [`89a4689f`](https://github.com/rodrigojcmello/kiskadee/commit/89a4689f6ad2904a49bb632b3b0e1b4aea2fd5ec) |
| [Progress](components/progress.md) | 2026-11-02 [`1a1ef199`](https://github.com/rodrigojcmello/kiskadee/commit/1a1ef1998fa1e4b7d573a90827ac9cba315e32ac) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-09-14 [`89a4689f`](https://github.com/rodrigojcmello/kiskadee/commit/89a4689f6ad2904a49bb632b3b0e1b4aea2fd5ec) |
| [Slider](components/slider.md) | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [Switch](components/switch.md) | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [Tabs](components/tabs.md) | 2026-09-09 [`024426a8`](https://github.com/rodrigojcmello/kiskadee/commit/024426a89b473833693dc342a7b4ebfe637529d4) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [TextField](components/text-field.md) | 2026-10-23 [`d615b211`](https://github.com/rodrigojcmello/kiskadee/commit/d615b21180cdba3c7b7d1be36df57059ca99d9c9) | 2026-11-23 [`b0921eeb`](https://github.com/rodrigojcmello/kiskadee/commit/b0921eeb99635280194799517035c54d10d7d1d0) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [Select](components/select.md) | 2026-10-02 [`738783f0`](https://github.com/rodrigojcmello/kiskadee/commit/738783f0ae5c0b9f6e73a1475292adba125bd529) | 2026-11-02 [`1a1ef199`](https://github.com/rodrigojcmello/kiskadee/commit/1a1ef1998fa1e4b7d573a90827ac9cba315e32ac) | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| [Accordion](components/accordion.md) | 2026-10-15 [`2ccd3b4e`](https://github.com/rodrigojcmello/kiskadee/commit/2ccd3b4e9c2e776437edd382297eb277d411a213) | 2026-10-15 [`2ccd3b4e`](https://github.com/rodrigojcmello/kiskadee/commit/2ccd3b4e9c2e776437edd382297eb277d411a213) | 2026-11-21 [`2a91f3ad`](https://github.com/rodrigojcmello/kiskadee/commit/2a91f3ad7bdc58dbcc28627cc5ddbd79223c88f3) |
| [Text](components/text.md) | 2026-11-05 [`9cde7ac4`](https://github.com/rodrigojcmello/kiskadee/commit/9cde7ac40c6002ab5b279797353763ce811d9b5c) | 2026-10-23 [`d615b211`](https://github.com/rodrigojcmello/kiskadee/commit/d615b21180cdba3c7b7d1be36df57059ca99d9c9) | 2026-11-05 [`9cde7ac4`](https://github.com/rodrigojcmello/kiskadee/commit/9cde7ac40c6002ab5b279797353763ce811d9b5c) |
| [Layout](components/layout.md) | 2026-10-03 [`01acdcf4`](https://github.com/rodrigojcmello/kiskadee/commit/01acdcf4a2fe4c400cdf9f87a1d6d44d68c2b743) | — | 2026-10-03 [`01acdcf4`](https://github.com/rodrigojcmello/kiskadee/commit/01acdcf4a2fe4c400cdf9f87a1d6d44d68c2b743) |
| [Separator](components/separator.md) | 2026-08-15 [`e6d8246c`](https://github.com/rodrigojcmello/kiskadee/commit/e6d8246c8f4c4611179802db70ac9e4349cbac3d) | 2026-09-20 [`fa74165b`](https://github.com/rodrigojcmello/kiskadee/commit/fa74165b4867d6e191543e6e0f83ca48fdd58156) | 2026-09-26 [`b32fad02`](https://github.com/rodrigojcmello/kiskadee/commit/b32fad02ae071a2ac01581dfc4c14f8931abb5d7) |

## Reading the dates

- Use the first source as a historical lower bound on age in this repository. It is
  neither a release date nor proof that old code survives. A dash means no matching layer.
- Family records preserve the latest file touch separately. A move or formatter run can
  update that date without changing the implementation. The table uses Git history order
  for ties and alphabetizes families in the same commit.
- A local change affects implementation, API, visual mechanics or resource consumption in
  the family's React or Headless files. Tests, documentation, generated output, Showcase,
  preset-only adjustments and repo-wide changes outside these folders are excluded.
  A review, an architecture rewrite and a local change are different events. No uniform
  historical sign-off log was found. This inventory records the inspection revision only.

## Cases where age alone misleads

- **Tabs** first appeared one day after Button. Its visual implementation returned in
  February 2026 after a removal. The last change in November updated surface handling.
  That change provides no evidence that keyboard handling or module boundaries were reviewed.
- **Select** had a Headless implementation in 2025 and a visual family in October 2026.
  Its two ages describe different responsibilities.
- **Text** began as a placeholder. The current typography implementation arrived in August 2026.
- **Button** is one of the oldest families and one of the most recently modified.
  **Container** is younger and shares Card's most recent change. Compare mechanisms by
  their own history before choosing a precedent.

## Method and reproduction

Inspected 1,547 commits reachable from the snapshot in a non-shallow checkout. Matched
implementation paths under `packages/components/react/src` and `packages/headless/react/src`,
including earlier flat files, folders before the `components/` move, and
`packages/react-headless/src`. Checked source at the first candidate revisions.
MenuTree uses its TypeScript model. Other families use React source as first evidence.
Reviewed diffs for the recent milestones. For example, `b2ff0254` formatted radio groups,
`efb0487f` moved SmoothText and `6b5f50cb` moved Headless files. Commit subjects alone
would misdate Accordion and Progress.

To check a family, compare paths across file moves, then inspect the exact blob and diff.
For example, from the repository root:

```sh
git log --reverse --format='%h %as %s' 4081b52a -- packages/components/react/src/components/Tabs.tsx packages/components/react/src/Tabs packages/components/react/src/components/Tabs
git show c8faa32e:packages/components/react/src/components/Tabs.tsx
git show 414c3f30 -- packages/components/react/src/components/Tabs
```

The dates use the author date in each commit's own timezone. Calendar age is an observation
for prioritizing inspections. A confirmed contract difference takes priority over age.
