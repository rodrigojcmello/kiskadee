# Code Review

## Change Context

### Optimize tonal generation while preserving Fluent 2 output

- Request: Speed up tonal generation and tests, comparing fresh Fluent 2 exports before and after.
- Motivation: The system tests dominated the suite and the approved palette must remain reproducible.
- Delivered: Reused base anchor proposals within each catalog, reduced gamut conversion and anchor search work, and isolated copies of the default test fixture. Added exact gamut boundary regressions. No recipe, version or approved asset changed.
- Validation: All 37 files in both exports and the approved Fluent 2 bundle matched byte for byte. Export took 14.54s before and 1.65s after. All 252 Tonal Scale tests, typecheck, version audit and scoped Biome passed. The full suite took 61.47s with 2,810 passes and 16 failures matching the prior run (13 assertions and three JSON Explorer timeouts).

### Synchronize Showcase background context on theme changes

- Request: Switch to On subtle when changing from Light On vivid to Fluent Dark or Darker.
- Motivation: The disabled selector retained an unavailable context and the automatic background had no matching scenario.
- Delivered: Resolve the active context and default from selectable canvases, retain valid manual swatches and disable the switch when only one context exists. Verified both theme transitions and manual selection in the browser, plus 30 focused tests.

### Align stale test fixtures with documented behavior

- Request: Correct unambiguous test drift and redundant setup while leaving production code, approved assets and unresolved policy decisions untouched.
- Motivation: Diagnose 16 failures without masking regressions or weakening validation.
- Delivered: Checked the Slider L50 thumb, TextField versus Standard and Alt Low, stacked Pill using Rounded, and the current Dark D18 backdrop plus an isolated contrasting backdrop. Shared the real JSON Explorer datasets per adapter mode and moved the real Button navigation case beside its shared fixture. No timeout overrides.
- Validation: At 658eaacc, the full suite went from 16 to 9 failures with all 2,828 cases retained. The remaining nine matched baseline names and errors. Scoped Biome and whitespace checks passed.
- Pending decisions: Sandbox Card border policy (4), signed tonal TypeScript formatting (3), Material coverage relative to Fluent (1), and Button badge radius fallbacks (1). All 43 historical tonal modules match the manifest hashes and their current parsed content apart from formatting. No assets or checksums were edited.
