# Code Review

**Review status — three Outline findings resolved.** The two Select contrast issues
and the TextField region fallback are fixed. The report stays open for the earlier
Tabs contrast decisions and the outstanding baseline test and type-check failures.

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

### KIS-124 — Global keyboard focus for Tabs

- Request: Use global focus color for all five variants and document when a component can own the color or the geometry.
- Motivation: The browser's blue outline replaced Fluent Light's black focus ring. Scrolling bars and the Bridge shell can clip an external stroke.
- Delivered: Applied the shared focus class to triggers and panels, inset trigger outlines, preserved Bridge geometry and separated Box selection from focus. Updated the shared rules, Tabs guides, Fluent evidence and keyboard regression coverage. Fluent Dark and Darker retain the Web fallback.
- Validation: 61 focused tests, React production type checking, JS and Sass builds, Biome and Chromium checks passed. Full React type checking produced the same 109 diagnostics as `f4cb5772`, none in Tabs. The wider failures below were not rerun.

### KIS-124 — Tabs interaction states

- Request: Show Rest, Hover, Pressed, Focus, Selected and Disabled together, including the focus ring.
- Motivation: Compare interaction styles for the active presentation without having to hold a pointer or keyboard state.
- Delivered: Added the inert Showcase comparison after Sizes and an optional visual `Tabs.Tab` status for Hover, Pressed and highlighted Focus. All five variants retain Headless selection and disabled semantics. Updated guides, inventory, Fluent evidence and regression tests without changing the Schema or presets.
- Validation: 67 focused tests passed. React JS, styles and declarations, Showcase type checking and scoped Biome passed. Chromium matched the live states in Fluent and Material and reached Disabled in all 20 narrow layouts. Full React diagnostics match the 109 on `f4cb5772`. Earlier unrelated failures below were not rerun.

### KIS-124 — Focus target in the Tabs comparison

- Request: Switch the preview ring between Focus (default) and Selected, showing Focus + Selected when combined.
- Motivation: Inspect focus on the active tab without introducing a second selection.
- Delivered: Added a Showcase-only selector with a shared target across variant routes, a dynamic label and accessible description, documentation and a regression test. The selected key stays fixed.
- Validation: All 15 Showcase Tabs tests, Showcase type checking, scoped Biome and whitespace checks passed. Chromium verified both targets on all five Fluent variants and Bridge on a narrow viewport. Prior unrelated failures were not rerun.

### KIS-124 — Tab surface and focus geometry

- Request: Follow the trigger corners in Line and Dot and keep Box interactions, selection and focus aligned when the shape changes.
- Motivation: Square focus, hover and pressed outlines conflicted with the rounded Fluent reference and its circular Box selection.
- Delivered: Mirrored the existing radius utilities on Line and Dot triggers and on both Box surfaces. Fluent and Material share one Box radius scale per preset between trigger and fill. Kept Segmented, Bridge and the global focus settings intact. Updated evidence, guidance and regression coverage. Only the revisions changed in the two surface companions.
- Validation: 702 tests passed across Web Builder and the focused Tabs suites. Tonal origin checks, all ten surface maps, Web build, sync, registry, scoped Biome and whitespace checks passed. Chromium covered all five variants, both sizes, Fluent Light/Dark/Darker and Material Light/Dark, with additional narrow and motion checks. Full type diagnostics match `f4cb5772` (10 Presets, 8 Web Builder, none in Tabs). Previous unrelated failures were not rerun.

### Fluent 2 — Translucent neutral control edge

- Request: Soften the Light/onSubtle Neutral Low bottom edge in Button and its shared Outline controls, preserving the opaque Button divider.
- Motivation: The gray group frame crossed selected blue members without picking up their fill.
- Delivered: Used neutral Vivid at 22.4% for the shared Rest edge, kept the neutral divider independently at L12, and prevented duplicate bottom paint in TextField and Select. Updated preset evidence, regression tests and the Fluent surface revision. No changes to Tabs, React or the Schema contract.
- Validation: 1,161 scoped tests, 11 color-origin tests, all ten surface checks, Web build, sync, registry, Biome and whitespace checks passed. Chromium sampled #cbcbcb at Rest and on the divider, and #9eb5ce under the blue selection. Presets retains the same ten type diagnostics as 4003cd75. Earlier unrelated failures were not rerun.

### KIS-124 — Fluent 2 Segmented Standard and Alt

- Request: Try a neutral Standard and a primary Alt with matching frame, divider and selection colors before considering structural changes.
- Motivation: The gray frame interrupted the blue selection and exposed a small step at the ends of the short divider.
- Delivered: Published the two opaque Segmented palettes for both Fluent segments and all themes. The inactive tabs retain their own panel surface in either context. Updated the preset evidence, companion and regression tests. The existing Showcase Alt control uses the generated maps. No geometry, Schema contract or React changes.
- Validation: 855 scoped tests and 11 tonal checks passed, along with both builds, all ten surface checks, sync, registry and scoped Biome. Only Segmented changed in the generated schema comparison. At 6x Chromium showed continuous edges in both palettes. Audited 112 Hover and 112 Pressed matches, all intentional selected resets. Presets and Web Builder retain the same 10 and 8 type diagnostics as 4003cd75. Earlier unrelated failures were not rerun.

### KIS-124 — Fluent 2 Segmented Low and Medium

- Request: Promote the blue Alt appearance to Standard Medium, remove gray, and add Low using the Button Primary Medium fill. Keep the neutral intent.
- Motivation: Compare two strengths of the same primary selection while keeping the frame and divider continuous.
- Delivered: Supersedes the preceding Segmented Standard and Alt entry. Both levels use Standard. Low shares the Button fill formula and flattens the Dark tint over the panel during preset authoring. Showcase derives Emphasis and Alt support from each trigger map. Updated evidence, regression tests and the Fluent surface companion.
- Validation: 856 scoped tests and 11 tonal checks passed. Verified all ten surface maps, Web build, Showcase sync, registry, type checking, scoped Biome and whitespace. Compared generated recipes against the pre-change snapshot. Medium matches the previous Alt at every coordinate. Only Segmented changed. Chromium covered both segments, all three themes, keyboard, interactions, mobile and 6x seam checks. The audit's 108 Hover and 116 Pressed matches are intentional resets against competing state paint. Presets and Web Builder retain 10 and 8 baseline diagnostics respectively. Earlier unrelated failures were not rerun.

### KIS-124 — Segmented contour and Hover experiment

- Request: Darken only the Light Low frame and dividers and use a primary Hover tint at both emphasis levels.
- Motivation: Evaluate a subtle difference between outline and fill before deciding whether they should always match.
- Delivered: Kept the L4 selection, moved the Light Low frame and divider to L6, and used L2 on Hover. Dark and Darker reuse Button Medium Hover on the panel. Updated tests, evidence and the Fluent revision. The experiment leaves selection measurement and geometry unchanged.
- Validation: 201 scoped tests, 11 tonal checks, ten surface maps, Web build, sync, registry, Biome and whitespace checks passed. Only the intended 32 palette leaves changed. Chromium verified both sizes, segments, themes and a narrow viewport. A 6x capture showed a 2-device-pixel step at the left seam of the center selection in Low. Medium stayed continuous. Presets still has the ten baseline diagnostics. Earlier unrelated failures were not rerun.

### KIS-124 — Segmented Low Pressed and local preview controls

- Request: Keep the stronger Light Low contour, document similar tones as optional guidance, reuse Button Primary Medium Pressed for Low, and add a control bar to the first example.
- Motivation: Keep the interaction colors consistent and allow a direct comparison against the sidebar settings.
- Delivered: Accepted the preceding contour experiment. Only Low Pressed changed in the preset. The file library now has a sequential Preview emphasis selector when the variant publishes multiple levels. It follows the sidebar until overridden. Updated the guide, evidence, Showcase documentation and tests.
- Validation: 201 scoped tests and 11 color-origin checks passed, along with ten surface checks, Web build and sync, Showcase type checking, scoped Biome and whitespace checks. Compared 12 changed Low Pressed values with the previous snapshot. Verified real and projected presses in Chromium, both segments and three themes, local override, reset, navigation and mobile. The ten Presets type diagnostics match 4003cd75. Earlier unrelated failures were not rerun.

### KIS-124 — Fluent 2 Tabs emphasis across variants

- Request: Offer Medium and Low on every Fluent variant, change only the Line and Dot markers, explore Bridge paint and keep the preview toolbar visible.
- Motivation: Compare stronger and softer selections without shifting the library when changing variants.
- Delivered: Preserved Segmented. Box now uses emphasis for selection and Alt for inactive paint. Bridge pairs the selected shell and panel through existing Container colors, with lighter selections on vivid Light hosts. The persistent preview selector disables itself with fewer than two available levels, superseding the conditional toolbar above. Updated evidence, Showcase guidance, surface maps and tests.
- Validation: 858 scoped tests and 11 tonal checks passed, along with all ten surface checks, Web build and sync, Showcase type checking and scoped Biome. Compared generated paint with the preceding snapshot. All 120 Hover and 128 Pressed audit matches were intentional selected resets. Chromium covered five Fluent variants, local and sidebar emphasis, Bridge panels across both segments and three themes, narrow screens and the disabled Material 3 toolbar. Presets and Web Builder retain the same 10 and 8 type diagnostics as 4003cd75. Earlier unrelated failures were not rerun.

### Shared form field indicators — design guidance

- Request: Document field review and option references before implementing the dots.
- Motivation: Help people find changed values without losing the initial comparison after a save.
- Delivered: Added [Form field indicators](docs/definitions/form-field-indicators.md) and linked it from the state indicator contract. Covered opt-in use, precedence, form examples, accessibility, reference badges, rejected proposals and adoption beyond TextField and Select. FL27's subdued contour is future Low emphasis. No indicator behavior shipped.
- Validation: Checked relative links, anchors and whitespace.

### KIS-127 — Fluent 2 Light Outline backgrounds

- Request: Extend the TextField alignment to Select before the separate indicator work.
- Motivation: Keep the choice of a solid or transparent background independent of validation prominence.
- Delivered: Both Light segments publish solid Standard and transparent Alternative at rest on subtle and vivid surfaces. React resolves qualified intents against the mode's e3 and propagates the variant through nested surfaces. Added local Showcase comparisons, regression tests, refreshed surface contexts and updated preset evidence. No Schema contract changes, new Low recipes or dots.
- Validation: 1,083 scoped tests and 11 tonal checks passed. All ten surface maps, Web build and sync, React production build, Showcase type check, scoped Biome and whitespace checks passed. Compared 32 Outline coordinates and confirmed unchanged other modes, themes and components. Audited 122 Light Outline Rest-equal overrides against competing states. Chromium covered both routes at 1500 and 390 px, both segments, canvas backgrounds, focus, hover, typing, selection and unsupported presentations. Title metadata is empty on these routes. The favicon returned 404 and changing segment on a vivid surface logged a Button palette warning. Full package type checks still show 109 React, 8 Web Builder and 9 Presets diagnostics compared with 109, 8 and 10 before this work. Prior unrelated suite failures and Tabs findings below were outside this validation.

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

## Follow-up Review

### Scope

- Request: Review the current uncommitted changes, including the existing report.
- Diff source: 33 modified files against `f4cb5772`. The index and non-ignored untracked
  inventory were empty at review time.
- The earlier findings on Fluent label contrast, the active variant Card and forwarding Alt
  to variant examples remain resolved.

### Governance Review

- Reviewed the project governance, Tabs architecture, shared focus policy and the Web
  Builder style-emission and interaction-state definitions across Core, Presets, Surface
  Builder, Web Builder, React and Showcase.
- Focus tokens flow from the preset through Web Builder artifacts to shared and
  variant-specific React CSS. The findings concern fallback, contrast and geometry at
  this handoff.
- Headless React retains keyboard navigation and selection. Styled React owns focus
  paint, and Showcase uses that paint in inert comparisons. The radius emission rules
  carry preset values into the existing renderer. No responsibility-boundary violation
  was found.
- Rechecked the entire working tree after corrections. The shared Web stylesheet owns
  the existing optional outline defaults and positioning rule. The Fluent preset owns
  the global color, Web Builder publishes the four additional theme sheets, and Showcase
  loads them through the generated registry. No Schema, Headless or public API change
  was required for the corrections.

### Findings

#### 1. [P2, resolved] Preserve a visible focus ring when a preset omits focus geometry

The shared stylesheet exposes its existing 2 px width and 1 px offset defaults on
`:where(:root)`. Preset rules override either token independently. The outline, Box
fill and Bridge ring now inherit the same geometry. Covered by `focus.test.ts`.

Original observation

- `packages/components/react/src/components/Tabs/line/Tabs.line.scss:69`
- `packages/components/react/src/components/Tabs/bridge/Tabs.bridge.scss:298`

`global.focus` is optional in Core, and Web Builder only emits the geometry tokens when
the preset provides them. The shared `.k-foc` outline defaults to 2 px width and 1 px
offset. The new inset overrides in Line, Dot, Segmented and Box skip those defaults.
With either required token missing, the affected offset becomes invalid, leaving the
outline at the edge where the scroller can clip it. In Bridge, the pseudo-element inset
is also invalid when the width is absent. The outer outline is suppressed, leaving the
inner ring without the geometry it needs. Reuse the shared defaults for component
geometry, including the selected Box indicator gap and the Bridge pseudo-element.

#### 2. [P2, resolved] Keep the panel's positioning context stable on keyboard focus

The shared outline keeps its positioning rule for controls and leaves panel positioning
to the owning layout. Chromium reproduced a 44 px displacement in Line before the fix.
The same absolute child kept its containing block and position during Tab and Shift+Tab
in all five variants after the fix.

Original observation

`packages/components/react/src/components/Tabs/Tabs.parts.tsx:247`

Line, Dot, Segmented and Box panels are normally statically positioned. The newly added
`.k-foc` class applies `position: relative` only while the shared focus rule matches.
An absolutely positioned descendant anchored to an outer ancestor then uses the focused
panel as its containing block and can jump when focus enters or leaves the panel.
Compiled CSS confirmed the change from `static` to `relative`. Apply the panel outline
without changing which ancestor positions its content.

#### 3. [P2, resolved] Give Fluent Dark and Darker Tabs a higher-contrast focus color

The [Fluent focus evidence](packages/presets/docs/design-systems/fluent-2-microsoft/source-evidence.md#keyboard-focus-color)
maps the Dark focus stroke to the physical white cap for both segments. Darker uses
the same mapping. Light remains black. On the reported Neutral Low surfaces the new
ratios are 16.29:1 and 19.30:1, respectively.

Original observation

- `packages/components/react/src/components/Tabs/Tabs.class-names.ts:549`
- `packages/presets/docs/design-systems/fluent-2-microsoft/components/tabs.md:61`

The shared blue fallback `#0059b1` reaches Fluent Dark and Darker because those themes
omit `focusColor`. In a canonical Neutral Low Card, an unselected Standard Line tab
with keyboard focus in manual activation keeps its transparent fill. Its ring has
2.38:1 contrast on Dark `#202020` and 2.82:1 on Darker `#0e0e0e`, both below 3:1.
Publish theme focus colors and verify their contrast on the supported surfaces.

### Validation

- 94 focused React Tabs, Showcase Tabs, preset Tabs and Web Builder style identity
  tests passed. The complete Web Builder suite passed all 644 tests.
- All ten surface companions, Showcase type checking, scoped Biome and Git whitespace
  checks passed.
- Core accepted a preset with `global.focus` omitted. The panel positioning change
  was checked with compiled Sass and the projected focus selector. Fluent focus contrast
  was calculated from the canonical Card surfaces and authored transparent Tab fill.
- The browser and the full monorepo suite were outside the executed validation. The
  broader failures in the earlier baseline record were not rerun for this review.

### Validation after focus corrections

- All four new regression cases reproduced the defects before correction and passed
  afterward. The React stylesheet build, preset color checks, ten surface companions,
  Web build, sync, registry, Showcase type check, scoped Biome and whitespace checks passed.
- Chromium verified missing geometry, stable panel positioning, Material's own offset,
  keyboard and projected focus, and narrow scrolling. Checked both Fluent segments
  in Light, Dark and Darker. Across the 22 dark Line background scenarios, the lowest
  ratio measured was 8.45:1. The selected Segmented fill reached 6.92:1 or higher.
  The existing favicon 404 remains.
- 1,962 of 1,967 tests passed across React components, Headless Tabs, Presets, Surface
  Builder, Web Builder and Showcase. All five failures reproduced with the same names
  and assertion messages in an isolated export of `f4cb5772`: the three promoted asset
  checks, Material coverage and the Button structural fallback register listed above.
- Full React and Presets type checks returned the same 109 and 10 diagnostics as
  `f4cb5772`, respectively. The earlier 44 Headless and 8 Web Builder diagnostics
  were not rerun. The full monorepo suite was not run.

## Follow-up Review — Fluent Tabs emphasis and neutral control edge

### Scope

- Reviewed 26 modified files against `4003cd75` on 2026-12-27. The index and the
  non-ignored untracked inventory were empty.
- Covered the Fluent Button, Select and TextField edge, the five Fluent Tabs palettes,
  the regenerated surface companion, Web Builder capabilities and the Showcase controls.

### Governance Review

- Applied the project governance, composition strategies, preset evidence and color
  workflows, and the interaction-state rules to the current diff.
- Presets supply the neutral control recipes and Tabs paint. Surface Builder derives the
  portable context, Web Builder publishes the available coordinates, and Showcase uses
  those coordinates to select instance emphasis. The new findings concern preset values
  after this handoff. No responsibility boundary or Schema shape changed.
- The six earlier fixes remain in place. The Bridge finding below concerns the new
  selected fill in Light. The earlier Dark/Darker focus correction remains intact.

### Findings

#### 1. [P2] Keep the Line and Dot selection identifiable at Low emphasis

`packages/presets/src/presets/fluent-2-microsoft/components/tabs.palette.ts:43`

Fluent Light `onSubtle` Low replaces the selected underline or dot with `#94c7ff`
in Default and `#b4bdff` in Teams. On the canonical white Neutral Lowest Card, the
marker reaches only 1.77:1 and 1.80:1, respectively. The existing Medium colors reach
6.03:1 and 5.38:1 on the same surface. In the Showcase's Text only example, the marker
is the only shape identifying the selected tab. Choose a softer Low color that still
contrasts at least 3:1 on the supported backgrounds and cover both segments.

#### 2. [P2] Preserve focus contrast on the selected Bridge Medium shell

`packages/presets/src/presets/fluent-2-microsoft/components/tabs.palette.ts:198`

For Fluent Light `onSubtle`, Bridge Medium now takes `primary.highest` from Container.
When the selected tab receives keyboard focus, its internally drawn black ring is
adjacent to `#0059a1` in Default and `#494ca1` in Teams. Contrast drops from 21:1 on the
previous white fill to 2.94:1 and 2.83:1. Preserve at least 3:1 for the internal ring
while keeping the selected shell and the example panel continuous. Cover the compound
Focus + Selected state in both segments.

Both findings use the [WCAG non-text contrast criterion](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

### Validation

- Passed 102 focused tests, all 11 tonal-origin checks, all ten surface companion checks,
  Showcase type checking, scoped Biome and Git whitespace checks.
- The Presets, Surface Builder, Web Builder and Showcase app runs passed 1,166 of 1,170
  tests. The three `promoted-tonal-assets.test.ts` checks for Carbon, iOS 27 and Material 3
  and Material's Fluent component coverage assertion reproduced with the same results
  on `4003cd75`. The React structural fallback check also reproduced its eight
  unregistered Button `--k-bdr` fallbacks on that base. The focused shared focus and
  Fluent segment tests passed.
- Presets and Web Builder type checks still report 10 and 8 diagnostics, respectively.
  The files and diagnostics match the base after accounting for the line shift in the
  Fluent Select test and the isolated checkout's duplicate dependency path. The earlier
  109 React and 44 Headless React diagnostics were outside this run.
- The contrast checks used exact palette and surface values. The current review did not
  run Chromium or rebuild the synced Showcase artifacts.

### Contrast recheck — pending visual decisions

- Line and Dot Low remain unchanged. The request accepts low contrast from pairing
  similarly pale colors. In Light the marker also falls below 3:1 against white and
  the ordinary Neutral Low example Card (#fbfbfb). Chromium confirmed the latter
  in Text only for both segments, with ratios of 1.71:1 and 1.74:1. Choosing Medium
  restores contrast. If Low should work independently on these neutral backgrounds,
  the existing primary L30 stops would reach 3.74:1 and 3.89:1 on white.
- Bridge Medium is a separate decision. Chromium confirmed the black 2 px inner
  ring over the selected fill in both keyboard focus and the Focus + Selected
  preview. The outer Card color cannot change that contrast. White would reach
  7.13:1 and 7.42:1 on those fills. A local exception would need to reconcile the
  [global Tabs policy](CROSS-COMPONENT-RULES.md#focus-ring-color-and-geometry).
- Compared the alternatives in an isolated browser session only. No product changes.
  All 102 focused tests and ten surface checks passed. The wider baseline failures
  above were not rerun.

## Follow-up Review — Fluent Outline field backgrounds

### Scope

- Reviewed the 28 files changed against `e1f76262` on 2026-12-27, including three
  staged additions and 25 unstaged modifications. No non-ignored untracked files
  were present.
- Covered the new form-indicator guidance, Fluent Light Outline variants, React
  resolution and nested surfaces, generated handoff, and Showcase examples.

### Governance Review

- Applied the project governance, composition strategies, preset evidence, color
  and interaction-state workflows. Outline remains a structural mode. Presets
  author Standard and Alternative on the shared color-variant axis, keeping
  validation intent and emphasis separate.
- Surface Builder derives the nested contexts. Web Builder publishes effective
  classes with inherited Alternative leaves. React selects one variant from the
  control shell and passes it to the regional resolver. Showcase consumes the shell
  classes to decide whether to show its comparison. The new findings concern actual
  paint on supported surfaces. No responsibility-boundary violation was found.
- The form-indicator definition assigns comparison and persistence references to the
  form owner. It documents future adoption without adding runtime behavior.

### Findings

#### 1. [P2, resolved] Keep Select Outline Alt text legible over the vivid Hover fill

`packages/presets/src/presets/fluent-2-microsoft/components/select.schema.ts:56`

On a Fluent Light Primary Highest Card, an enabled `mode="outline"` Select with
`intent="neutral-alt"` keeps its selected value at `#dbdbdb`. Hover without focus
or press adds the emitted `#ffffff14` layer. In Default and Teams, contrast drops
from 5.15:1 and 5.36:1 at Rest to 4.34:1 and 4.42:1 on Hover. The unselected
placeholder in this new Alt recipe is also below 4.5:1 at Rest, at approximately
2.92:1 and 3.09:1. Check the selected value and the empty placeholder against
their composited backgrounds when adjusting the recipe.
[WCAG 2.2 text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

**Correction.** The Light onVivid Outline Alt value now shares the neutral Light
Subtle foreground at offset zero with the TextField input. The enabled Select
placeholder uses the light cap at 85%. On the same Default and Teams Cards,
the Hover ratios are now 5.13:1 and 5.22:1 for the value and 4.83:1 and 4.94:1
for the placeholder. Disabled opacity, the transparent fill and the Hover layer
are unchanged. The regression test composites both Rest and Hover on Primary
and Primary Complementary Highest in each segment.

#### 2. [P2, resolved] Keep the global inner focus ring visible on Select Outline Alt

- `packages/presets/src/presets/fluent-2-microsoft/components/select.schema.ts:205`
- `packages/components/react/src/components/Select/Select.structural.scss:60`

A Fluent Light Outline Select inside a Primary Highest Card supports
`focusIndicator="inner"` and `focusRingColorSource="global"`. In Alt the shell
stays transparent on focus, and the inset stroke inherits global black. It reaches
2.94:1 over Default `#0059a1` and 2.83:1 over Teams `#494ca1`. The solid Standard
shell reaches 20.29:1 with the same focus options. Preserve a focus indicator that
reaches at least 3:1 when transparent paint exposes these supported host colors.
[WCAG 2.2 non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

**Correction.** The global inner stroke remains black. For an Alt control that
keeps a vivid host vivid, the trigger now paints a 1 px inside edge in its existing
Focus color at the Fluent offset. The black stroke contrasts with this adjacent
edge by at least 15:1. The edge contrasts with the tested host fills by at least
4.33:1, including Hover. The original black-to-Card ratio itself has not changed.
The React test compiles the structural stylesheet and checks the highlighted
trigger, Standard, subtle surfaces, component color and the other focus modes.

#### 3. [P2, resolved] Preserve TextField content colors across a surface change

`packages/components/react/src/components/TextField/TextField.class-names.ts`
and `TextField.runtime.tsx`

When a preset published Alternative only on vivid surfaces, a nested region
that switched to a Standard-only subtle surface could lose color classes. The
shell's variant was used even for slots consuming a different surface. The
adapter now resolves the frame and its icon and text against their respective
surfaces. The parent retains the actual shell coordinate for the region lookup.
Two regression cases cover both directions of the surface change.

### Prior findings

- Rechecked the earlier Fluent Light Tab recipes. Line and Dot Low still measure
  1.77:1 and 1.80:1 on white, and Bridge Medium's black inner focus ring still
  measures 2.94:1 and 2.83:1. These recipes are outside the current diff. The earlier
  recheck records the accepted Low appearance and the separate Bridge decision.

### Validation

- Passed all 173 focused tests and 11 tonal-origin checks. All ten surface maps,
  Showcase type checking, scoped Biome, Markdown link and anchor checks, and Git
  whitespace checks passed.
- The broader React, Presets, Surface Builder, Web Builder and Showcase run passed
  1,949 of 1,954 tests. Reproduced the five failures on `e1f76262`: the Carbon,
  iOS 27 and Material 3 `promoted-tonal-assets.test.ts` checks, Material's Fluent
  component coverage test, and the Button `--k-bdr` structural fallback check.
- Compared type checks against `e1f76262`. React and Web Builder retain 109 and 8
  diagnostics, respectively. Presets has nine of its ten baseline diagnostics.
  The edited Fluent Select test removed its previous `.ref` error. The earlier
  44 Headless React diagnostics were outside this run.
- Verified the Select Hover rules in the emitted CSS and calculated contrast using
  the canonical Card surfaces and published colors. Browser rendering was outside
  this review round.

### Correction validation

- Rechecked the complete working tree against `e1f76262` after correction (30 files,
  including the same three staged additions). Presets still own the colors. React
  composes the existing focus tokens and resolves published regional paint.
  The Schema contract, Headless behavior and Tabs recipes are unchanged.
- Passed 1,087 tests in 122 files across Fluent, both builders, field adapters,
  shared resolution, surface contexts and Showcase. The tonal checks, all ten
  surface maps, Web Builder generation and sync, React package build, Showcase
  type check, scoped Biome, documentation links and whitespace checks passed.
- Chromium exercised the local Showcase TextField and Select comparisons at
  1500 x 920 and 390 x 844, including editing, selection, keyboard focus, Hover
  and theme changes. A separate render of the built Select checked the global
  inner stroke, placeholder, focus alternatives and sequential controls over
  four vivid surfaces. The Showcase still logged a favicon 404 and an intermittent
  onVivid palette warning during the multi-route run.
- Reran the five previously failing test files (14 passed, 5 failed). The same
  three tonal integrity checks, Material coverage check and Button fallback
  register check failed as on `e1f76262`. The full broader run was not repeated.
  Compared TypeScript results again with the recorded baseline. React still has
  109 diagnostics, Web Builder 8 and Presets 9. No new diagnostics appeared.
  The historical 44 Headless React diagnostics were not rechecked.
- Both earlier Tabs contrast decisions remain open outside the field changes.
