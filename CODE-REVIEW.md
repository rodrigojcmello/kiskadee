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
