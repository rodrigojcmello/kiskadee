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

These are questions for [KIS-124](https://linear.app/kiskadee/issue/KIS-124/implementar-tabs-no-preset-fluent-2-microsoft).
The inventory does not start the full Tabs audit or approve any migration.

| Review order | Observation at baseline | Comparison or acceptance check |
| --- | --- | --- |
| 1. Selection and events | [Styled state](../../packages/components/react/src/components/Tabs/Tabs.runtime-state.tsx#L57) and [Headless](../../packages/headless/react/src/components/tabs/HeadlessTabs.tsx#L122) both initialize local state. The styled root passes its value into Headless. Trigger handlers follow the prop spread. | Trace empty initial value, controlled updates, disabling the active key and removing it. Check consumer click and focus callbacks and notification count for automatic activation. Compare Switch's outer/inner control and shared collection helpers. |
| 2. Panels and semantics | [Headless panels](../../packages/headless/react/src/components/tabs/HeadlessTabs.tsx#L542) keep the shell, unmount inactive children and associate IDs with triggers. Headless accepts two orientations while React supplies horizontal. | Compare Accordion retention, Back focus in sheets and Crossfade snapshots. Check a local form, keyboard order and a route-controlled value. Distinguish a real link from a tab. Defer vertical visuals and toolbars. |
| 3. Geometry and emission | [Tabs width](../../packages/components/react/src/components/Tabs/Tabs.class-names.ts#L182) uses `w`. [Registered SUP](../../packages/web-builder/docs/definitions/structural-utility-projections.md#current-registry-and-candidates) names it as a candidate only. | Trace source and receiving owner for fixed, content, adaptive and distributed widths. Compare Button projections, Dropdown CSC and Layout. Separate the selected shell from a moving indicator before testing single or multiple selection. |
| 4. Motion and cost | [Local enhancer cache](../../packages/components/react/src/components/Tabs/Tabs.runtime.tsx#L95) stores resolved modules. [Shared cache](../../packages/components/react/src/shared/utils/lazyModule.ts) also coordinates in-flight requests and failure handling. | Test simultaneous mounts, rejected imports, navigation before load, reduced motion and resize cleanup. Compare TextField's delayed binder and Accordion's static path. Count observers by variant before proposing consolidation. |
| 5. Public entry and delivery | [Variant exports](../../packages/components/react/src/components/Tabs/index.ts) are static. [Artifact configuration](../../packages/components/react/src/components/Tabs/useTabsArtifactConfig.ts) exposes a preference. The [Showcase entry](../../packages/showcase/app/tabs/ShowcaseTabs.tsx) requests a route choice. | Measure production JS, structural CSS and class-map and style resources for one variant separately. Compare AdaptiveButtonMenu. Test an explicit variant and a preset change before proposing an optional orchestrator. |

Keep classification and evidence separate. Resolve a row by recording the test or decision,
the owning definition and the revision. A specialized mechanism can remain documented
without a migration ticket.
