# Tabs

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2025-09-13 [`c8faa32e`](https://github.com/rodrigojcmello/kiskadee/commit/c8faa32e4d7791435d3e858df0be87022fa5b818) | `components/Tabs.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2025-09-13 [`da06debe`](https://github.com/rodrigojcmello/kiskadee/commit/da06debe3a27710c5d6765507819e4ecbfa25bc6) | `tabs/Tabs.tsx` | 2026-05-17 [`6b5f50cb`](https://github.com/rodrigojcmello/kiskadee/commit/6b5f50cbfd1a5f9b0966c91cd33bd14568256be8) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Bar and trigger context integration. Headless selection predates it.

The first visual Tabs was removed in `044afbdc`. The new visual entry arrived in
`5be9456c` (2026-02-24). The variant runtime followed in `c1906920`,
Segmented in `3c3a95ca` and Bridge in `f0fd6d8c`. The per-variant structural
descriptors landed in `49c657d4`. The Headless accessibility-label change
(`0e36c808`, 2026-04-25) preceded its May directory move. The November surface
change does not date the selection, measurement or motion mechanisms.

## Composition

[Five static exports](../../../../packages/components/react/src/components/Tabs/index.ts)
bind variant-specific descriptors to a [shared runtime](../../../../packages/components/react/src/components/Tabs/Tabs.runtime.tsx).
The [Core contract](../../../../packages/core/src/components/tabs.ts) separates variants and
options. [Web publication](../../../../packages/web-builder/src/component-artifacts/tabsComponentArtifact.ts)
retains the preferred variant. [Resource lookup](../../../../packages/components/react/src/components/Tabs/useTabsArtifactConfig.ts)
is by family. The [Showcase entry](../../../../packages/showcase/app/tabs/ShowcaseTabs.tsx)
asks for an explicit route. An omitted preset preference and a hard-coded entry are different decisions.

| Variant | Structural decision | Optional code |
| --- | --- | --- |
| [Line](../../../../packages/components/react/src/components/Tabs/line/Tabs.line.tsx) | Underline with tab, fixed or content width | Dynamic motion |
| [Dot](../../../../packages/components/react/src/components/Tabs/dot/Tabs.dot.tsx) | Centered dot | Dynamic motion |
| [Box](../../../../packages/components/react/src/components/Tabs/box/Tabs.box.tsx) | Filled selected shape | Dynamic motion |
| [Segmented](../../../../packages/components/react/src/components/Tabs/segmented/Tabs.segmented.tsx) | Outer shell, separators and measured selection | Static enhancer |
| [Bridge](../../../../packages/components/react/src/components/Tabs/bridge/Tabs.bridge.tsx) | Join between trigger and content with lower curves | Specialized parts |

[SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) covers width,
radii and shadows, plus Bridge and Segmented exceptions. The [width lookup](../../../../packages/components/react/src/components/Tabs/Tabs.class-names.ts)
uses the dedicated `w` bucket. The [SUP registry notes](../../../../packages/web-builder/docs/definitions/structural-utility-projections.md)
identify a possible migration. It is not a current projection.

## Runtime and loading

[Root state](../../../../packages/components/react/src/components/Tabs/Tabs.runtime-state.tsx)
handles the controlled key or local default. [Headless](../../../../packages/headless/react/src/components/tabs/HeadlessTabs.tsx)
registers enabled items, owns keyboard interaction and pairs each tab with a panel.
It supports two orientations. The styled runtime supplies horizontal. Inactive panel
shells remain hidden and their children unmount. Compare [Accordion](accordion.md).
The bar supplies context to its descendants. [Measurement](../../../../packages/components/react/src/components/Tabs/Tabs.measurements.ts)
reads rendered geometry. Static and animated enhancers may observe size changes.
The runtime caches loaded motion implementations. A static variant import alone
does not establish the final size of JS, structural CSS or preset resources.

## Review notes

[Entry points for KIS-124](../../../technical-debt/component-architecture.md#tabs-audit-inputs)
cover state ownership, event forwarding, panel lifetime, optional code and geometry.
These observations do not imply a router, a public switcher, multiple selection or
a dynamic orchestrator already exists. See the [variant guide](../../../../packages/components/react/src/components/Tabs/Tabs.GUIDE.md).
