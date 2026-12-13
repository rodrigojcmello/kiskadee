# Code Review

## Change Context

### Swap the Fluent Dark subtle Neutral High variants

- Request: Move the dark Neutral High treatment to Standard and the near-white treatment to Alt.
- Motivation: The bright Neutral fill competed with the chromatic actions in Standard, while the dark treatment receded in the brighter Alt palette.
- Delivered: Inverted the existing Neutral High fill, label, and icon state maps for Dark/onSubtle in both Fluent segments. Updated the evidence and synchronized the generated artifacts.

### Rebalance the Fluent Dark subtle Neutral fills

- Request: Try D45 on Standard Neutral High and a 10% white Standard Neutral Medium fill while keeping the approved Alt appearance.
- Motivation: The dark Standard High blended into the neutral Card and Medium had the stronger visible fill.
- Delivered: Calibrated only the existing Neutral Standard High and Medium paint and retained the prior Medium fill explicitly in Alt. Verified the scoped palette diff and rebuilt the portable and Web artifacts.

### Darken Fluent Dark Neutral High Standard by one tone

- Request: Move the High fill one step darker after comparing it with Medium.
- Motivation: High still appeared too light in the neutral composition.
- Delivered: Shifted the Neutral High Standard Rest, Hover and Pressed/Selected fills down one Dark-track step in the Dark/onSubtle palette.

### Share Light onVivid Button paint below High

- Request: Apply Alternative text and the Standard white contours in both variants below High on vivid surfaces in Light.
- Motivation: Keep the lower emphasis levels visually consistent when toggling Alt, while preserving the existing High treatments.
- Delivered: Shared Standard fills and contours and complementary label and icon paint across Medium, Low and Lowest in both Fluent segments. Retained the dark Primary Medium ink on its bright Pressed and Selected fill. Updated evidence, refreshed published artifacts and confirmed variant parity in the Showcase.

### Try transparent Standard Low on subtle Light surfaces

- Request: Try a transparent Low Standard and retain the existing solid fill in Alt for the Fluent Light/onSubtle Button.
- Motivation: The fixed neutral fill was visible over the pale Primary Card, which made the outlined button appear filled.
- Delivered: Updated Rest fill and inherited descendant context for the four system intents in both segments. Preserved the existing interaction fills and verified the Alt toggle over the pale Primary Cards in the Showcase.

### Extend the Low fill trial to vivid Light and subtle Dark

- Request: Keep Low transparent in Standard and use the Showcase Card reference fill in Alt for Light/onVivid and Dark/onSubtle.
- Motivation: Let Standard reveal the supporting Card, with a solid alternative that matches the vivid Light Card or the default neutral Dark Card.
- Delivered: Moved the existing vivid Light Rest fill to Alt and used Dark Neutral Low for solid Alt on both Dark hosts. Regenerated the surface and Web artifacts and verified the four intents in the Showcase.

### Align Fluent vivid Light Pressed and Selected paint

- Request: Use a consistent active fill treatment for all four Button intents in Light/onVivid while keeping color variants and selection controls independent.
- Motivation: Primary Medium jumped to cyan while the other Medium buttons darkened the Card and the lower levels lightened it.
- Delivered: Aligned the active fills by emphasis, darkened Neutral High Alt, and reused intent-colored Deep foregrounds for Medium, Low and Lowest. Updated the Primary Medium indicator and generated context, and verified the states and Alt toggle in the Showcase.

### Soften Medium and clear the active Low contour on vivid Light

- Request: Soften Medium fills across intents and make the Low contour transparent in Pressed and Selected.
- Motivation: Bring Medium closer to the Dark subtle treatment and let the active Low fill transition without a visible outline.
- Delivered: Applied white 10% in Medium Rest, 8% in Hover and the existing 6% active layer. Cleared all Low edges during Pressed and Selected, including Selected Hover. Verified both variants in the Showcase and checked that Group frame omissions follow the active Low contour.

### Reuse the vivid Light Rest foreground in Pressed and Selected

- Request: Keep Rest foreground colors during Pressed and Selected in Medium, Low, and Lowest across Fluent intents.
- Motivation: The much lighter active colors made the Primary text look nearly white on the vivid Card.
- Delivered: Removed the lower-emphasis active text and icon deltas in Light/onVivid. Verified Rest color inheritance and selection in Standard and Alt, regenerated artifacts, and documented the contrast tradeoff.

### Standardize Fluent Light disabled Buttons

- Request: Pair High with Medium and Low with Lowest across both contexts and variants, clearing all disabled borders.
- Motivation: The vivid Medium and Low retained outlines, and the solid Low fill was visible on tinted Cards.
- Delivered: Cleared disabled Low fills and vivid contours, matched subtle Low text and icons to Lowest, and regenerated descendant contexts. Verified both variants and contexts in the Showcase.

### Align active Light fills across Medium, Low and Lowest

- Request: Share Pressed and Selected fills across the three lower Button emphases.
- Motivation: Active Low and Lowest matched Medium Rest on subtle Cards, and vivid active fills changed in opposite directions.
- Delivered: Reused each intent's active Medium tone on subtle Cards and a 10% black layer on vivid Cards. Verified the Low contour in both contexts and variants. Neutral Low now measures 4.47:1 on the subtle active fill.

### Keep connected Button backgrounds separate and the shared frame continuous

- Request: Remove double paint at framed Button.Group joins and retain the Rest perimeter during ordinary interactions.
- Motivation: Adjacent translucent fills produced a false divider and selected members interrupted the Rich Text Editor toolbar outline.
- Delivered: Compensated the following member's start padding, kept the divider overlay and High projection exception, and removed state-based frame omissions from React and Web Builder output. Verified Fluent editor interactions, mirrored geometry and the Fluent and Material artifact tests.

### Fix divider alignment across connected Button interactions

- Request: Keep the divider fixed and reuse the Light Low bottom stroke for Fluent dividers on subtle and vivid hosts.
- Motivation: Hovering a middle member placed one line inside its fill and the other outside. Measuring dynamic labels in the browser would add unnecessary work.
- Delivered: Paired logical margins and padding transfer the divider strip to the active member in CSS. Inline padding switches immediately with margins. Verified the Fluent editor, adjacent selection, and variable-width groups in LTR and RTL.

### Prioritize selection at connected Button seams

- Request: Keep the selected member's width stable when hovering either neighbor.
- Motivation: Hover on the following member took one pixel from the selection while Hover on the preceding member left it intact.
- Delivered: Applied Selected, Pressed, Hover and Rest priority to both sides of each seam in CSS. Verified the editor widths and all 32 state pairs across LTR and RTL.

### Switch connected Button dividers instantly

- Request: Remove animation and delay when a group divider disappears or returns.
- Motivation: The change was noticeable during repeated Rich Text Editor selections.
- Delivered: Disabled motion on the group divider and its stroke. CSS removes and restores the stroke directly while retaining the fixed anchor and member transitions. Verified eight toggles across both Light contexts.

### Warn about unresolved validation failures before committing

- Request: Surface outstanding failures in the final chat reply, including pre-existing failures.
- Motivation: The user needs to see commit risks without opening the report.
- Delivered: Updated the review skill to lead with failed checks, impact, evidence of origin and report status while preserving closure rules.

## Scope

- Reviewed staged, unstaged and non-ignored untracked changes against `b0921eeb` on 2026-12-13.

## Governance Review

- Reviewed Presets, Surface Builder, Web Builder, p-react and the related repository definitions against `docs/definitions/project-governance.md`, `docs/definitions/composition-strategies.md`, `STRUCTURAL-CSS.md` and the Button interaction and Group contracts.
- Presets own the state recipes. Surface Builder derives the descendant context, and Web Builder compiles paint and publishes the `e1.p.gd` thickness utility from `e6`. React selects those outputs and CSS owns seam geometry. The Group continues to use the existing palette-aware frame projection alongside the token-only projection.
- Applied the architecture, preset evidence, interaction-state and structural-utility projection workflows. The removal of legacy `frameOmissions` is consistent with the documented decision to preserve the frame in ordinary states. Findings 1 and 4 concern geometry with the revised seam. Findings 2 and 3 concern state and indicator paint, and Finding 5 concerns the Web handoff test.

## Findings

### 1. [P2] Keep the preceding Rest frame off a High-selected member

`packages/components/react/src/components/Button/Button.structural.scss:776-780`

In a framed Group, select the second button with `selectionEmphasis="medium"` or `"high"` and a supported High recipe. The member has `-s -a` and `k-btn-e1l`. The new transfer extends its fill into the preceding grid column by one divider width. The preceding frame still occupies that entire column at `z-index: 4`, above the selected member. Only the selected member's own frame is hidden. The preceding Rest border therefore paints across the start of the High surface in the transferred strip. Keep the frame out of that strip in both writing directions while preserving the remaining perimeter.

Correction: High-projected selections keep their grid column during Selected, Pressed and Hover. Both participants skip the transfer, so the preceding Rest frame stops at the column boundary.

### 2. [P2] Clear the Selected fill when Light Standard Low becomes Disabled or Pending

`packages/presets/src/presets/fluent-2-microsoft/components/button-alternative-colors.ts:107-114`

On both Light hosts, Standard Low drops its Disabled fill based on the transparent Rest value but still emits an active Selected fill. A Low Primary button with `controlState` and `disabled` keeps the Selected class and can retain `#c1deff` on a subtle host. It has no Disabled background rule to override Selected. The same fallback leaves Selected visible during Pending. The preset explicitly says Disabled reveals the host and Pending follows Rest. An explicit transparent terminal reset has real precedence work here, and the regression test should combine selection with the terminal state.

Correction: Light Low and Lowest explicitly override persistent Selected paint in Disabled and Pending. Alternative Low restores its solid Rest fill during Pending. The compiled CSS regression checks cascade order and the browser probe checks computed colors.

### 3. [P2] Keep the inside indicator legible on Dark Standard Neutral High

`packages/presets/src/presets/fluent-2-microsoft/components/button-alternative-colors.ts:286-294`

The Dark/onSubtle Neutral High Standard fills move to gray, but the inside indicator still resolves to `#0d477e` in the default segment. Its contrast against Selected `#5a5a5a` is 1.37:1. With High selection projection, the `#626262` Rest fill gives it 1.55:1. Both are below the preset's 3:1 indicator test, and the failing cases include Teams. Recheck the indicator on both the normal Selected fill and the effective High projection.

Correction: Dark Neutral High uses the physical black cap for the inside indicator. Minimum contrast is 3.04:1 on Standard and 10.12:1 on Alternative, including effective High selection. Updated the tonal origin inventory for the two removed references.

### 4. [P3] Keep seam widths stable when the authored inset is narrower than the divider

`packages/components/react/src/components/Button/Button.structural.scss:769-780`

A valid preset can publish a 1px divider with zero logical-end padding. The positive end margin still adds the full 1px to the preceding intrinsic grid track, while the clamped padding cannot shrink below zero. When the following member takes ownership of the strip, the divider anchor can move. The same imbalance can occur on the following side if its start padding is smaller than the thickness. Confirmed Core accepts this setup. The framed handoff should handle insufficient insets without changing the track widths.

Correction: Both sides limit transfer to the available logical insets and divider width. Margins and padding balance even with zero padding. No browser measurements are needed in production.

### 5. [P3] Update the Web Builder foreground assertion for the accepted Neutral swap

`packages/web-builder/src/foreground/buttonForegroundPipeline.test.ts:50`

The test now accepts the revised Light colors but still expects `#252525` for Dark/onSubtle Neutral High Standard. After the approved Standard/Alt swap the Standard label resolves to `#ffffff`. The Web Builder suite passed 633 tests and failed on this assertion. Update the expectation and, if retaining coverage of the swapped paint, assert the Alt foreground separately.

Correction: Web Builder verifies both resolved Dark Neutral High labels after the swap, white Standard and dark Alternative.

## Validation

- The focused run recorded 113 passes and eight failures in 12 files. All 57 React Group, structural and class-name tests passed. The isolated `HEAD` comparison also found failures in the Surface Builder backdrop assertion and existing Light contrast coverage, together with an earlier Light assertion in the Web foreground test. The two indicator cases now fail on Dark Neutral High.
- The 11 tonal origin tests, all ten companion freshness checks, scoped Biome and both Git whitespace checks passed.
- Confirmed the effective preset fills and indicator contrast from their resolved palettes. Group findings are based on the emitted rules, DOM state classes and grid sizing. The isolated Chrome probe could not complete, so pixel-level behavior was not verified in this review.

## Correction validation

- Also fixed the Light/onSubtle Neutral contrast regression recorded above (4.47:1). Medium, Low and Lowest use the existing High Rest ink during Pressed and Selected on the shared fill. Both segments pass the Low contrast test.
- Surface Builder generated and verified all ten maps. The 11 tonal checks, Web Builder build/sync/generation and React style build passed. All 65 other Web Builder test files passed and the updated variant file passed all 12 tests after normalizing CSS whitespace (635 tests across the two runs).
- A browser fixture with compiled styles passed 50 group cases in LTR and RTL, including zero and undersized insets and promoted selection. Verified 24 computed backgrounds for Light Primary Low and Lowest with and without terminal states in both contexts and variants.
- Scoped Biome and Git whitespace checks passed. Presets and Web Builder type checks still report errors in unchanged files including primitive classification, brand packs and unrelated test fixtures.
- The focused React Button, Fluent Button and surface-context run passed 219 tests and failed four. Keep the report open. Three onVivid contrast checks still fail, including the approved Light foreground trial and Alternative coverage in Dark and Darker. The existing Dark backdrop assertion expects onVivid for Primary Medium Rest but derives onSubtle. No contrast threshold or backdrop expectation was relaxed.
