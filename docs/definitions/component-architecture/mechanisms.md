# Composition mechanisms by problem

[Inventory](README.md) · [Component matrix](matrix.md) · [Review queue](../../technical-debt/component-architecture.md)

This is a reverse index. The [composition guide](../composition-strategies.md) selects
the appropriate strategy. [React architecture](../../../packages/components/react/docs/definitions/component-architecture.md)
names Switch as a reference for styled controls. Use only the applicable parts of a
precedent. A single component can combine mechanisms from every section below.

## Who owns a visual value?

| Problem | Existing mechanism and evidence | Boundary to preserve |
| --- | --- | --- |
| A design system chooses paint or geometry | [Schema](../../../packages/core/src/schema.ts) → authored preset → [Web class maps](../../../packages/web-builder/src/phase-5-generate-class-names-map/generateClassNamesMap.ts) and [resources](../../../packages/web-builder/docs/definitions/component-resources.md). See [Badge](components/badge.md). | The browser selects published classes. Keep preset values out of local CSS and JavaScript. |
| The consumer assembles slots and layers | [Structural CSS](../../../STRUCTURAL-CSS.md) handles placement, clipping and stacking. Compare [Badge](components/badge.md) inside [Button](components/button.md) with [Container](components/container.md) using only shared styles. | A component can use generated and structural CSS together. A local stylesheet alone does not prove local ownership of tokens. |
| The same owner needs another CSS emission shape | [SEP](../../../packages/web-builder/docs/definitions/style-emission-policy.md) can emit direct, token, mirrored or compensated properties. See [policy](../../../packages/web-builder/src/style-emission/web-build-policy.ts) and [override table](../../../packages/web-builder/docs/definitions/component-style-emission-overrides.md). | Check the resolved property, including variant and mode. A CSS variable can be the default policy. The [Slider record](components/slider.md) flags a stale table entry. |
| A second structural owner needs an existing utility | [SUP registry](../../../packages/web-builder/src/structural-utility-projection/web-structural-utility-projection-registry.ts). Button group members consume divider thickness. Dropdown aligns empty tracks. | Project a class through `p`. Preserve the original semantic value owner. Tabs' dedicated width bucket is a separate path. |
| An element combines its own conditional spacing | [CSC](../schema-to-web-composition-patterns.md#csc--complementary-spacing-composition) on [Dropdown](components/dropdown.md) group labels. | Check for two authored inputs on the same element. Ordinary flex gap or a single token does not qualify. |
| Several parts need a profile | [Text](components/text.md) and [Icon](components/icon.md) resolve typography and icon profiles. [Layout](components/layout.md) exposes independently selectable spacing and columns. | Separate the value library, element binding and consumer choice. |
| Same anatomy with different paint | [Color variants](../../../packages/core/docs/definitions/color-variants.md) for [Card](components/card.md), Button and Text. | Alternative can inherit a whole Standard leaf. An explicit transparent fill differs from omission. |
| One public component has distinct structures | [Tabs](components/tabs.md) binds static entries to separate descriptors and publishes sparse defaults per variant. [TextField](components/text-field.md) and [Select](components/select.md) have mode-specific resources. | Separate public entry, preset preference and actual delivered resources. |
| A child must follow its actual backdrop | [Surface Builder](../../../packages/surface-builder/README.md) derives context. [Produced surface](../../../packages/components/react/src/shared/contexts/useProducedSurfaceContext.ts) pairs Card and Container paint with context. [Region lookup](../../../packages/components/react/src/shared/contexts/useRegionSurface.ts) differentiates Chip actions and field subregions. | The semantic output comes from the active recipe. A provider scopes independent children. Do not infer context by sampling DOM pixels. |
| Add a visual treatment only when requested | [Global effects](../global-effects.md), component targets and instance props. [Translucency and blur plan](../../../packages/web-builder/src/style-emission/translucency.ts) applies a conditional SEP to fills and emits independent blur utilities. | Catalog presence, target eligibility, default association and local activation are distinct. Preserve explicit false. |

## Which parts can share behavior?

Apply [interaction state ownership](../interaction-state-ownership.md) before
extracting a shared controller. Compare the effective value and who can change it.

| Problem | Existing mechanism and examples | Boundary to preserve |
| --- | --- | --- |
| Boolean selection | [useControlState](../../../packages/headless/react/src/hooks/control-state/useControlState.ts) in CardAction, Chip.Select and Switch. [Button](components/button.md) accepts an external state. | Distinguish persistent selection, projected states and transient press feedback. |
| Controlled or local value | [useControllableState](../../../packages/headless/react/src/internal/controllable-state.ts) in Select, Autocomplete, Menu and Dropdown. [Tabs](components/tabs.md) resolves selection in Headless and shares it with the styled layer. | Compare initial selection, invalidation, duplicate notification and disabled handling before extraction. |
| Active option, focus or keyboard order | [Collection helpers](../../../packages/headless/react/src/internal/collection.ts) in Select, Autocomplete and Menu. Tabs follows enabled triggers in rendered order. | A focus target, committed value, open submenu and selected panel may all differ. |
| Popup placement | [Anchored overlay](../../../packages/headless/react/src/internal/anchored-overlay.tsx) supports several popup controls. [Select](components/select.md) reads generated offset and padding. | Headless owns behavior and placement mechanics. The styled component supplies resolved dimensions. |
| Same data across presentations | [MenuTree](components/menu-tree.md) and [AdaptiveButtonMenu](components/adaptive-button-menu.md) choose between an anchored menu and sheet pages. | A shared model does not guarantee identical focus logic, loaded bytes or retained state. |
| Show or hide related content | [Tabs](components/tabs.md), [Accordion](components/accordion.md), [BottomSheetMenu](components/bottom-sheet-menu.md), [Crossfade](components/crossfade.md). | Decide whether to retain child state, restore focus, preserve scroll or overlap snapshots. Those are separate capabilities. |

## What is paid for in the browser?

| Cost | Where to look | Question to ask |
| --- | --- | --- |
| Resource resolution | [Component boundary](../../../packages/components/react/src/shared/contexts/ComponentResourceBoundary.tsx), [class map loader](../../../packages/components/react/src/shared/contexts/useComponentClassMap.ts), [Select](components/select.md) and [Button.Progress](components/progress.md). | Can a map be delayed? What renders during a missing, pending or failed load? |
| Static dependencies | [BottomSheet](components/bottom-sheet.md) imports Motion directly. [AdaptiveButtonMenu](components/adaptive-button-menu.md) imports both presenters. | Does choosing one presenter avoid downloading the other? Verify output chunks. |
| Deferred modules | [Lazy module cache](../../../packages/components/react/src/shared/utils/lazyModule.ts) serves Button, Slider, Switch, Accordion, Dropdown, BottomSheetMenu and the animated [Tabs bars](../../../packages/components/react/src/components/Tabs/Tabs.motion-bar.tsx). [Shared visual motion](../../../packages/components/react/src/shared/visual-motion/visualMotion.loader.ts) serves Rotate and Crossfade. TextField retains a separate binder. | Compare initial render, concurrent requests, hydration, failures and cleanup. A dynamic import is separate from loading preset JSON. |
| Rendered measurements | [Tabs](components/tabs.md) shares one measurement path across Line, Dot, Box and Segmented. [Switch](components/switch.md) measures travel. [CardAction](components/card.md) can test pointer bounds. [Slider](components/slider.md) converts pointer positions. | Is the value known at build time, expressible in CSS or dependent on actual content and input? |
| Observers and scheduled work | [TextField](components/text-field.md), [Dropdown](components/dropdown.md), [Accordion](components/accordion.md) use resize, mutation or animation callbacks. | Which feature installs each observer? What invalidates the result? What disconnects it? |
| CSS motion and timers | [RollingNumber](components/rolling-number.md), [SmoothText](components/smooth-text.md) and [transition speeds](../transition-speeds.md). | Is DOM identity stable? Does cleanup still work after rapid changes, reduced motion and interruptions? |

The [effect runtime guide](../../../packages/components/react/docs/definitions/effect-runtime-strategy.md)
covers optional enhancements. Keep platform mechanics out of the portable Schema.
Treat code-loading and measured runtime costs as separate questions in reviews.
