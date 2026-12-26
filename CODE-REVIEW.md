# Code Review

**Review status — all three findings resolved.** The report remains open because the wider
Presets validation still fails. See the baseline comparison below before committing.

## Change Context

### KIS-124 phase 5 — Fluent 2 Tabs Line

- Request: Implement horizontal Line as the recommended Fluent 2 presentation using the existing Tabs contract.
- Motivation: Compare Transparent and Subtle in the Showcase before deciding which differences from the kit warrant further work.
- Delivered: Published Standard and Alt for Line across both segments, three themes and both surfaces, refreshed the surface companion and Showcase registry, exposed Alt where available, and used contextual Text for the Tabs example. Added source evidence and preset and builder regression coverage.
- Validation: Focused tests, surface and web generation, Showcase type checking and Chromium checks passed. Presets type checking still reports ten errors identical to HEAD eef9b123 in classify-primitives, Button brand projector tests, both Select tests and the Fluent Slider test. Chromium also reported a missing favicon. The full suite was not run.

### KIS-124 phase 5 — Line density and label spacing

- Request: Default Fluent Tabs to Medium for Desktop and Mobile, keep Small selectable and match the kit's text spacing.
- Motivation: The global density map chose Small on Desktop and the title insets were missing from the space between labels.
- Delivered: Set a Tabs-only Medium mapping, changed Line horizontal padding to 8/12 px, updated tests and evidence and regenerated artifacts. Selection keeps its original weight and underline geometry. Icon-only triggers gain 4 px in width.
- Validation: 59 focused tests and both generation steps passed. Chromium confirmed 16/24 px gaps and 2/3 px strokes in Small/Medium. Presets still has the same ten TypeScript errors as HEAD. The favicon 404 remains. The full suite was not run.

### KIS-124 phases 6A and 6B — Fluent 2 Tabs variants

- Request: Deliver Box, Dot, Segmented and Bridge, document provenance and try a common outer bar height of 32/44 px.
- Motivation: Keep the panel in place when switching variants and distinguish the Fluent kit from Kiskadee design choices.
- Delivered: Added Box Standard and Alt from the circular references, plus Dot, Segmented and Bridge as extensions. Shared preset geometry accounts for each frame at build time. Showcase retains size across routes, exposes Box Alt and joins the Fluent Bridge to a Neutral Lowest panel. Updated evidence, tests and the surface companion.
- Validation: 86 focused tests plus 11 color checks, both generators, Showcase type checking and scoped Biome passed. Chromium measured 32/44 px except for the existing Bridge overlap on macOS (31.8125/43.8125). The state audit flagged 80 selected overrides each for Hover and Pressed, all checked against competing rules and documented. Presets type checking still matches the ten errors on eef9b123. The favicon 404 remains. The full suite was not run.

### KIS-124 — Tabs Showcase

- Request: Refresh the Tabs Showcase and fill the whole canvas, leaving the preset and component visuals for separate feedback.
- Motivation: Short pages exposed a blank area and the single mixed example made it difficult to compare variants and interaction states.
- Delivered: Fixed the shared content grid row. Added variant navigation, a sample file library, independent text, icon, disabled and overflow examples, keyboard guidance and shared controls with reset. Kept selection, surface and compatible settings across Tabs routes. Updated documentation and regression tests.
- Validation: All 207 Showcase tests, Showcase type checking, scoped Biome and whitespace checks passed. Chromium verified the five variants, keyboard and mobile controls, two supported presets and eight canvas/scroll cases. The existing favicon 404 remains. The ten previously verified Presets type errors and the full monorepo suite were not rerun.

### KIS-124 — Tabs size comparison

- Request: Show the available sizes together so they can be compared without changing the sidebar selection.
- Motivation: The sidebar previously displayed one size at a time.
- Delivered: The active variant's metadata now feeds both the size selector and independent comparison bars. Each bar keeps a fixed size while using the other applicable settings. Updated tests and Showcase documentation. Single and Multiple remain design work only.
- Validation: 207 Showcase tests, Showcase type checking, scoped Biome and whitespace passed. Chromium covered all five Fluent variants, manual size overrides, mobile layout and Material Line. The prior Presets type errors and favicon 404 remain outside this change.

### KIS-124 — Single and Multiple selection

- Request: Implement the approved value modes with individual static indicators on all five Tabs variants.
- Motivation: Reuse the same presentations for exclusive and independent choices while keeping panel navigation and its measurement cost separate.
- Delivered: Headless owns controlled and local radio or checkbox selection. React reuses each variant's paint for local CSS markers or the Bridge shell. The Showcase demonstrates Period and Filters. Updated the guide, structural notes, inventory, ownership rules and regression tests. This supersedes the earlier design-only status. The preset Schema is unchanged.
- Validation: 79 focused tests passed, as did the production builds, consumer bundle checks, Showcase type checking, scoped TypeScript checks, Biome and Chromium validation. The three affected package suites passed 1,118 of 1,119 tests. The structuralSchemaFallbackDebt.test.ts failure also reproduces on eef9b123 with eight unregistered Button --k-bdr fallbacks. Full Headless type checking returned the same 44 diagnostics before and after (28 build scripts, 16 tests outside Tabs). The ten previously recorded Presets diagnostics were not rerun. The favicon 404 remains. No unrelated baseline changes were made.

### KIS-124 — Retire the Tabs value selection experiment

- Request: Undo Single and Multiple while retaining Sizes, the Showcase redesign and the five Fluent presentations.
- Motivation: Tabs identify the visible panel. Box duplicated filter chips, Segmented duplicated grouped buttons and the other indicators lost their navigation meaning.
- Delivered: Supersedes the preceding implementation. Restored Headless and React to their pre-experiment sources, removed the experimental examples and tests, and linked the decision and five historical captures in [the rejection record](docs/rejected/tabs-value-selection.md).
- Validation: All 55 Tabs tests passed. The three package suites passed 1,094 of 1,095 tests, with the same pre-existing Button fallback registry failure. Production builds, Showcase type checking, Biome and Chromium checks passed. The previously recorded 44 Headless and 10 Presets full type diagnostics were not rerun. The favicon 404 remains.

## Scope

- Reviewed staged, unstaged and non-ignored untracked changes against `eef9b123`, including the new Fluent recipes, Showcase controls and route comparisons, and the shared canvas change.

## Governance Review

- Reviewed the preset evidence, the existing Tabs Schema and interaction contract, the published Web resources, and their use in Showcase. Consulted project governance, component architecture and Showcase Content definitions.
- Presets author Tabs paint and default geometry. Surface Builder derives descendant context and Web Builder publishes the supported coordinates. Showcase may choose from those coordinates. Findings 2 and 3 concern cases where it selects unavailable paint or drops a supported choice.
- Revalidated the four findings from the previous Tabs review. The cancellation, deferred initial selection, position invalidation and resource Retry checks passed with the current code.
- Follow-up review confirmed that the calibration belongs in Presets and both UI fixes belong in Showcase. The Schema contract, generated format and runtime responsibilities are unchanged.

## Findings

### 1. [P2, resolved] Keep unselected Fluent Line labels legible on the vivid Light Card

`packages/presets/src/presets/fluent-2-microsoft/components/tabs.palette.ts:110-112`

The fix isolates the Line e3 Rest color at a 72% physical light cap for Light/onVivid. The
Primary Highest Card now measures 4.51:1 in Default and 4.74:1 in Teams. The complementary
canvas measures 5.06:1 and 5.28:1 respectively. Comparison of the authored Tabs schemas
confirmed exactly two changed leaves. The [evidence](packages/presets/docs/design-systems/fluent-2-microsoft/components/tabs.md#line-color-extensions)
records the calibration. It adds no general contrast threshold to tests or builds.

Original observation

The Light/onVivid Rest label uses 68% white over a transparent Line trigger. On the preset's Primary Highest Card, it measures 4.18:1 against `#0059a1` in Default and 4.39:1 against `#494ca1` in Teams after alpha composition. These are ordinary unselected labels below 4.5:1, while the selected and hovered labels use opaque ink. Validate Rest against both published vivid reference surfaces when calibrating the label.

### 2. [P3, resolved] Choose published Card paint for the active variant tile

`packages/showcase/app/tabs/ShowcaseTabs.shared.tsx:101-134`

The active link reads the Card's published Standard coverage for the selected segment,
theme and inherited surface. High is present in four of the 24 published combinations.
The remaining 20 use Medium. All 24 have both fill and border classes. The check mark
and current-page link semantics remain intact.

Original observation

The active navigation tile requests Primary High unconditionally. Generated Card maps have no corresponding paint or border for Fluent Dark and Darker or Material Light and Dark. The active Card therefore loses its fill and border while the neighboring Neutral Lowest tiles retain theirs. Reproduced with fresh generated artifacts and the real Card resolver. Select a published coordinate for the active tile and keep the existing link semantics and current-page marker.

### 3. [P3, resolved] Forward the Alt control to all variant routes that expose it

`packages/showcase/app/tabs/TabsExamples.tsx:204-209`

The shared example renderer now passes the resolved intent to every Root, including
the fixed-size examples. No additional Alternative palettes were authored.

Original observation

Shared settings show Alt for any variant with the published Alternative coordinate and return `intent: 'neutral-alt'`. Line and Box forward that intent, while Dot, Segmented and Bridge omit it. Those routes leave the examples on Standard if a preset publishes their valid Alternative recipes. The shipped palettes do not expose Alt on those three routes today. Forward the setting consistently wherever the shared controls offer it.

## Validation

### Original review

- 76 focused tests, all 207 Showcase tests and the 11 tonal origin tests passed. Showcase typechecking, scoped Biome, all ten surface companions and Git whitespace checks passed.
- The Web build passed for all ten presets in an isolated copy. Checked the active tile with its generated class maps and measured label contrast using the published Primary Highest fills. Browser rendering was not exercised during this review.

### Follow-up validation

- The new route tests reproduced four failures before the fix (Card and three Alt routes).
  All six regression cases passed afterward. The five variant routes were tested with
  synthetic Alt coverage. Geometry checks now compare rendered-size relationships
  across recipes, with the numeric design targets retained in preset evidence.
- Surface generation, all ten companion checks, the Web build, Showcase sync and
  registry generation passed. Showcase type checking, scoped Biome and Git whitespace
  checks passed. The palette audit's 80 Hover and 80 Pressed matches are documented
  selected-state resets. Verified each against its competing state and emitted selector.
- Chromium checks passed on Fluent Light, Dark, Darker, both segments and Material
  Light and Dark, including narrow-screen navigation. The existing favicon 404 remains.

### Outstanding validation failures

Each failure below was reproduced in an isolated export of `eef9b123`. No failure
introduced by this batch was found in the executed checks. The full monorepo suite
was not run.

- 1,307 of 1,311 tests passed across Presets, Surface Builder, Web Builder, Showcase
  and the React and Headless Tabs suites. The Carbon, iOS 27 and Material 3
  `promoted-tonal-assets.test.ts` checks each find a different `b.blue.v1` digest
  from their signed manifest. The expected and actual digests match the baseline
  failures. `material-3-google.schema.test.ts` fails the Fluent coverage comparison
  at Accordion. The missing keys are Accordion and Select.
- The separate `structuralSchemaFallbackDebt.test.ts` check still finds eight
  unregistered `--k-bdr` fallbacks in Button.
- Full type diagnostics match the baseline byte for byte. Presets has ten errors
  in primitive classification and Button, Select and Slider tests. Headless React
  has 44 in build scripts and Card, Icon, Select and Slider tests.

These failures keep the broader checks red. They are outside the reviewed Tabs changes.
