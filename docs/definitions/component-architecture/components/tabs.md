# Tabs

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2025-09-13 [`c8faa32e`](https://github.com/rodrigojcmello/kiskadee/commit/c8faa32e4d7791435d3e858df0be87022fa5b818) | `components/Tabs.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2025-09-13 [`da06debe`](https://github.com/rodrigojcmello/kiskadee/commit/da06debe3a27710c5d6765507819e4ecbfa25bc6) | `tabs/Tabs.tsx` | 2026-05-17 [`6b5f50cb`](https://github.com/rodrigojcmello/kiskadee/commit/6b5f50cbfd1a5f9b0966c91cd33bd14568256be8) |

**Pending revision, KIS-124 phases 3A–3D.** This update covers selection, option
publication, indicator lifetime and variant-specific imports.
The history table records the last committed touches at the inventory baseline.
The previous visual milestone was bar and trigger context integration in `414c3f30`.

The first visual Tabs was removed in `044afbdc`. The new visual entry arrived in
`5be9456c` (2026-02-24). The variant runtime followed in `c1906920`,
Segmented in `3c3a95ca` and Bridge in `f0fd6d8c`. The per-variant structural
descriptors landed in `49c657d4`. The Headless accessibility-label change
(`0e36c808`, 2026-04-25) preceded its May directory move. The November surface
change does not date the selection, measurement or motion mechanisms.

## Composition

The [package entries](../../../../packages/components/react/package.json) bind five
variant descriptors to a [shared runtime](../../../../packages/components/react/src/components/Tabs/Tabs.runtime.tsx).
Use an explicit variant entry when the design is known. The
[family export](../../../../packages/components/react/src/components/Tabs/index.ts)
remains available. The [Showcase](../../../../packages/showcase/app/tabs/ShowcaseTabs.tsx)
loads the preset's recommended presentation for the general route. Explicit routes
keep their own variant. The application owns this orchestration.

[Core](../../../../packages/core/src/components/tabs.options.zod.ts) validates options
against variant capabilities. [Web publication](../../../../packages/web-builder/src/component-artifacts/tabsComponentArtifact.ts)
carries sparse local options alongside root defaults. Each supported field follows
[option precedence](../../composition-strategies.md#preset-defaults-and-instance-overrides).
The [configuration hook](../../../../packages/components/react/src/components/Tabs/useTabsArtifactConfig.ts)
reads the family artifact. Separate JS and structural CSS entries share that artifact
and its palette maps. Alternative color selection is independent of the structural
variant and follows the published coordinate for each slot.

| Variant | Structural decision | Optional code |
| --- | --- | --- |
| [Line](../../../../packages/components/react/src/components/Tabs/line/Tabs.line.tsx) | Underline with tab, fixed or content width | Dynamic motion |
| [Dot](../../../../packages/components/react/src/components/Tabs/dot/Tabs.dot.tsx) | Centered dot | Dynamic motion |
| [Box](../../../../packages/components/react/src/components/Tabs/box/Tabs.box.tsx) | Filled selected shape | Dynamic motion |
| [Segmented](../../../../packages/components/react/src/components/Tabs/segmented/Tabs.segmented.tsx) | Outer shell, separators and measured selection | Shared static indicator |
| [Bridge](../../../../packages/components/react/src/components/Tabs/bridge/Tabs.bridge.tsx) | Join between trigger and content with lower curves | Specialized parts |

[SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) covers width,
radii and shadows. Line and Dot apply the trigger radius independently of their markers.
Box uses the same preset scale and shape for the trigger and the moving fill. Bridge and
Segmented consume radius tokens for their own structural geometry.
The [width lookup](../../../../packages/components/react/src/components/Tabs/Tabs.class-names.ts)
uses the dedicated `w` bucket. The [SUP registry notes](../../../../packages/web-builder/docs/definitions/structural-utility-projections.md)
identify a possible migration. It is not a current projection.

## Runtime and loading

[Headless](../../../../packages/headless/react/src/components/tabs/HeadlessTabs.tsx)
resolves controlled or local selection, tracks enabled triggers in rendered order,
manages roving focus and pairs each tab with a panel. The [styled runtime](../../../../packages/components/react/src/components/Tabs/Tabs.runtime.tsx)
reads that selection for paint, surface context and indicator placement. It projects
Disabled separately from Selected. See [interaction state ownership](../../interaction-state-ownership.md).
The optional [interaction preview](../../../../packages/components/react/src/components/Tabs/Tabs.GUIDE.md#interaction-previews)
uses the existing projected state classes on the trigger. It leaves focus and selection with Headless.
Headless supports two orientations. The styled runtime supplies horizontal. Inactive
panel shells remain hidden and their children unmount. Compare [Accordion](accordion.md).

[Measured content](../../../../packages/components/react/src/components/Tabs/Tabs.measured-content.tsx)
keeps triggers mounted while the indicator renderer changes. Line, Dot, Box and
Segmented share [measurement](../../../../packages/components/react/src/components/Tabs/useTabsIndicatorRect.ts).
One ResizeObserver per measured bar tracks bar and trigger sizes, including siblings
that can move the selection. Content width also tracks the selected inner wrapper.
Observer and scroll work is batched and identical rectangles skip state writes.
Bridge keeps its own selected shell without this measured indicator.

The [motion bar](../../../../packages/components/react/src/components/Tabs/Tabs.motion-bar.tsx)
uses the shared optional module cache for Line, Dot and Box. Motion requires a local
request and respects reduced motion. Pending and failed loads retain static rendering.
Segmented and Bridge require no dynamic indicator renderer.

## Review notes

Compare the [Headless tests](../../../../packages/headless/react/src/components/tabs/HeadlessTabs.test.tsx)
for focus, activation and event order with the [five-variant integration tests](../../../../packages/components/react/src/components/Tabs/Tabs.interaction.test.tsx)
for the selected class, disabled projection and visible panel. Also check
[local defaults](../../../../packages/components/react/src/components/Tabs/Tabs.options.test.tsx),
[Alternative paint](../../../../packages/components/react/src/components/Tabs/Tabs.color-variants.test.tsx),
[geometry](../../../../packages/components/react/src/components/Tabs/useTabsIndicatorRect.test.tsx)
and [motion](../../../../packages/components/react/src/components/Tabs/Tabs.motion.test.tsx).

[Entry points for KIS-124](../../../technical-debt/component-architecture.md#tabs-audit-inputs)
cover state ownership, event forwarding, panel lifetime, optional code and geometry.
The active key identifies the visible panel. See [why Single and Multiple were rejected](../../../rejected/tabs-value-selection.md)
for the visual comparison and guidance on chips and grouped buttons.
Applications own routing, content retention and preset-driven module switching.
See the [variant guide](../../../../packages/components/react/src/components/Tabs/Tabs.GUIDE.md).
