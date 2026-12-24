# Component architecture review queue

[Inventory](../definitions/component-architecture/README.md) · [Mechanisms](../definitions/component-architecture/mechanisms.md) · [Matrix](../definitions/component-architecture/matrix.md)

Baseline `4081b52a`. This is a source comparison, not a list of reproduced browser defects.
A **discrepancy** quotes conflicting evidence. A **candidate** identifies overlapping work.
A **risk** needs a specific test. A **specialization** has a reason to stay local.
Age is a hint about context, never a verdict. No change to a public API or Schema is implied.

## Check before copying a pattern

| Classification | Evidence and consequence | Next check |
| --- | --- | --- |
| Discrepancy · Slider | The [override guide](../../packages/web-builder/docs/definitions/component-style-emission-overrides.md#slider) assigns mark width to e12. [Core](../../packages/core/src/components/slider.ts), [SEP](../../packages/web-builder/src/style-emission/web-build-policy.ts) and [class resolution](../../packages/components/react/src/components/Slider/Slider.class-names.ts) use e15 for the mark and e12/e13 for the icon thumb. Copying the table points a new control at the wrong geometry. | Compare a compiled tick and icon thumb. Align the guide with verified ownership before using this precedent. |
| Discrepancy · BottomSheetMenu | The [contract](../../packages/components/react/docs/definitions/bottom-sheet/bottom-sheet-menu.md#motion-and-navigation) calls for focus on the parent trigger on Back. The [page-change effect](../../packages/components/react/src/components/BottomSheetMenu/BottomSheetMenu.tsx#L473) focuses the page title. | Open a submenu from the keyboard, go Back, check focus and restored scroll separately. Decide which behavior to retain. |
| Risk · native radio groups | [ColorRadioGroup](../../packages/headless/react/src/components/color-radio-group/ColorRadioGroup.tsx#L124) and [SwatchRadioGroup](../../packages/headless/react/src/components/swatch-radio-group/SwatchRadioGroup.tsx#L152) both spread input props after item-level disabled. An explicit group false can override an individual true. | Cover omitted, true and false on the group against enabled and disabled items. Check pointer, keyboard and change delivery. |
| Risk · SmoothText | [Local timer](../../packages/components/react/src/components/SmoothText/SmoothText.tsx#L30) and [CSS](../../packages/components/react/src/components/SmoothText/SmoothText.scss) repeat timing. The two speeds differ from the [shared vocabulary](../definitions/transition-speeds.md). A speed-only update can clear cleanup work without a replacement timer. | Change speed mid-swap without changing the child. Check outgoing node removal and reduced motion. |
| Risk · RollingNumber | The [character key](../../packages/components/react/src/components/RollingNumber/RollingNumber.tsx) includes the digit being animated. Remounting the stack can break interpolation. | Check node identity, motion and the accessible value on 18 → 19, 99 → 100 and formatted input. |

## Compare before extracting

- **Candidate · selection.** [Boolean control](../../packages/headless/react/src/hooks/control-state/useControlState.ts)
  and [controlled value](../../packages/headless/react/src/internal/controllable-state.ts)
  cover different contracts. Native radio groups duplicate initialization and ID plumbing.
  Compare their event guards and renderer differences before sharing the state layer.
  Button's external toggle differs from CardAction's optional local boolean. A single
  selected tab key also invalidates when an item disappears.
- **Candidate · popup collections.** [Select](../definitions/component-architecture/components/select.md)
  and [Autocomplete](../definitions/component-architecture/components/autocomplete.md)
  share collection and overlay mechanics but maintain active-option scrolling separately.
  Test replacing filtered results during navigation. Preserve input editing and the
  distinction between highlighted and committed values.
- **Candidate · class-map merging.** [Preload](../../packages/showcase/utils/merge-class-maps.ts)
  and [React loading](../../packages/components/react/src/shared/contexts/useComponentClassMap.ts)
  both combine core and palette buckets. The previous missing-effect issue is fixed.
  Compare a colliding nested bucket as well as disjoint shadow and blur keys before
  deciding whether both consumers need the same merge helper or just the same fixtures.
- **Specialization · optional motion.** An eager modal entrance and a lazy page slide have
  different continuity requirements. Compare [BottomSheet](../definitions/component-architecture/components/bottom-sheet.md)
  to [BottomSheetMenu](../definitions/component-architecture/components/bottom-sheet-menu.md).
  Measure the compact and wide presentations independently before changing imports.
- **Specialization · control placement.** [Select](../definitions/component-architecture/components/select.md)
  reads emitted tokens to place its overlay. Button divider compensation is independent
  of rendered labels. Tabs content-sized indicators depend on the rendered label.
  The presence of a JavaScript read alone does not establish avoidable work.

## Tabs audit inputs

These are review checkpoints for [KIS-124](https://linear.app/kiskadee/issue/KIS-124/implementar-tabs-no-preset-fluent-2-microsoft).
The [family record](../definitions/component-architecture/components/tabs.md) tracks
the pending implementation of phases 3A through 3D. The rows distinguish regression
coverage from possible future scope.

| Scope | Implementation evidence | What to preserve or evaluate separately |
| --- | --- | --- |
| 3A · Interaction | [Headless](../../packages/headless/react/src/components/tabs/HeadlessTabs.tsx) owns one effective key and roving focus. The [integration tests](../../packages/components/react/src/components/Tabs/Tabs.interaction.test.tsx) cover the five visual entries and Disabled. | Keep controlled requests, cancellation and focus recovery covered. Inactive panel children still unmount. Content retention, routing and additional selection modes remain separate decisions. |
| 3B · Configuration | [Core validation](../../packages/core/src/components/tabs.contract.zod.test.ts) checks branch defaults and element values. [Publication tests](../../packages/web-builder/src/component-artifacts/tabsComponentArtifact.test.ts) preserve local false, root-only metadata and independent palette regions. | When adding a variant, verify [option precedence](../../packages/components/react/src/components/Tabs/Tabs.options.test.tsx) and [paint fallback](../../packages/components/react/src/components/Tabs/Tabs.color-variants.test.tsx) end to end. |
| 3C · Geometry | [Shared measurement tests](../../packages/components/react/src/components/Tabs/useTabsIndicatorRect.test.tsx) cover content and sibling changes, batching and cleanup. | The [width bucket](../../packages/components/react/src/components/Tabs/Tabs.class-names.ts) remains a [SUP candidate](../../packages/web-builder/docs/definitions/structural-utility-projections.md#current-registry-and-candidates). Keep geometry and utility ownership separate. |
| 3C · Motion | [Renderer tests](../../packages/components/react/src/components/Tabs/Tabs.motion.test.tsx) cover trigger identity and focus, concurrent requests, rejection, retry and reduced motion. | Preserve the static path and ensure renderer changes do not remount siblings. Bridge and Segmented do not request animated indicators. |
| 3D · Delivery | [Dedicated entries](../../packages/components/react/package.json) separate variant imports. [Showcase](../../packages/showcase/app/tabs/ShowcaseTabs.tsx) uses the recommendation on the general route and keeps explicit routes. | The preset's JSON is still family-scoped. Measure actual requests and cache reuse before considering a new artifact split or a public dynamic component. |

Keep classification and evidence separate. Resolve a row by recording the test or decision,
the owning definition and the revision. A specialized mechanism can remain documented
without a migration ticket.
