# Tabs Structural Layers

## Purpose

This document explains how structural CSS is organized inside `Tabs`.

Current rule:

- there is no `Tabs.common.scss`
- each variant owns its structural CSS inside its own `.scss` file
- each variant also owns its runtime structural descriptor in its own `.structural.ts` file
- shared runtime slot names such as `k-tab-e1` and `k-tab-e2` still exist, but their layout rules now
  live in the variant files

## Variant letter registry

Tabs structural CSS uses the following local variant letters:

- `a` = bridge
- `b` = box
- `c` = dot
- `d` = line
- `e` = segmented

These letters are local to `Tabs`.

Examples:

- `k-tab-e1-a`
- `k-tab-e5-b`
- `k-tab-e2-d`
- `k-tab-e5a-e`

## How to read the variant suffix

The trailing variant letter in Tabs structural classes is defined by the registry above.

Examples:

- `k-tab-e5-b`
  - `tab` = Tabs component
  - `e5` = indicator / selected shell element
  - `b` = box variant

- `k-tab-e2-a`
  - `tab` = Tabs component
  - `e2` = tab element
  - `a` = bridge variant

- `k-tab-e5-c`
  - `tab` = Tabs component
  - `e5` = indicator / selected shell element
  - `c` = dot variant

- `k-tab-e5a-b`
  - `e5` = indicator / selected shell element
  - `a` = first modifier for `e5`
  - `b` = box variant

- `k-tab-e1a-b`
  - `e1` = bar element
  - `a` = first modifier for `e1`
  - `b` = box variant

- `k-tab-e6b-b`
  - `e6` = separator element
  - `b` = second modifier for `e6`
  - `b` = box variant

Practical rule:

- the last letter is the variant
- the letter before the last hyphen belongs to the element modifier chain
- for Tabs specifically, trailing `a` after the last hyphen always means `bridge`
- for Tabs specifically, trailing `b` after the last hyphen always means `box`
- for Tabs specifically, trailing `c` after the last hyphen always means `dot`
- for Tabs specifically, trailing `d` after the last hyphen always means `line`
- for Tabs specifically, trailing `e` after the last hyphen always means `segmented`

## Current file ownership

Structural CSS is now fully local to each variant:

- `line/Tabs.line.scss`
- `dot/Tabs.dot.scss`
- `box/Tabs.box.scss`
- `segmented/Tabs.segmented.scss`
- `bridge/Tabs.bridge.scss`

Runtime structural descriptors are also local to each variant:

- `line/Tabs.line.structural.ts`
- `dot/Tabs.dot.structural.ts`
- `box/Tabs.box.structural.ts`
- `segmented/Tabs.segmented.structural.ts`
- `bridge/Tabs.bridge.structural.ts`

Those descriptors now map structural tokens such as `e1`, `e5a`, and `x2`.
The runtime composes the final class name as `k-tab-${token}-${letter}`.

Each file is responsible for its own:

- bar geometry
- trigger layout
- width-mode behavior
- label and icon containment
- indicator shell
- separators, when the variant has them
- extra structural nodes, when the variant needs them
- panel wrapper, when the variant needs local layering

## Keyboard focus

Apply the [global focus class](../../../../../../CROSS-COMPONENT-RULES.md#focus-ring-color-and-geometry)
to the focusable trigger (`e2`) and panel (`x4`). The panel uses the standard outline
without changing its positioning when focused. Bridge retains its own panel stacking.
The scrolling bar clips external strokes, so each variant keeps trigger focus inside its
visible bounds without changing the measured tab rectangle.
The same trigger rules apply to native `:focus-visible` and the
[projected keyboard ring](./Tabs.GUIDE.md#interaction-previews) (`.-f.-k.-a`).

The [Web emission policy](../../../../../web-builder/docs/definitions/component-style-emission-overrides.md#tabs)
applies authored radii directly to Line, Dot and Box triggers. The browser follows those
corners when insetting the outline. A trigger without a published radius utility does not
read an ancestor's `--k-bdr`. The Line stroke and Dot marker retain their own geometry.

- Line, Dot and Segmented move the outline inward by its width and any positive offset.
- Box keeps the focused trigger behind the selected fill and lifts its label and icon above it.
  When the focused tab is selected, a transparent border inside `e5` leaves room for the ring
  and its offset. This separates matching focus and selection colors in both rendering modes.
- Bridge suppresses the outer stroke. Its `::after` inherits the resolved outline color from
  the trigger and draws the ring inside the curved or flush shell.

## Measurement and motion

The [shared measured subtree](Tabs.measured-content.tsx) keeps the triggers and
the indicator as siblings. Line, Box and Dot use a [motion-capable bar](Tabs.motion-bar.tsx).
A loaded module can replace the indicator while the trigger tree and the
measurement hook remain mounted. Segmented mounts the same measured subtree
inside its [inner scroller](segmented/Tabs.segmented.parts.tsx) with the static
indicator. [Bridge](bridge/Tabs.bridge.parts.tsx) applies selected geometry
to the tab itself and skips this measured subtree.

- [Target lookup](Tabs.measurements.ts) compares a tab's value directly against
  `data-tab-value`. Do not interpolate user values into CSS selectors. For
  content width, the shared `k-tab-x1` wrapper identifies the label and icon box.
- [Measurement](useTabsIndicatorRect.ts) is relative to the scrolling bar. One
  ResizeObserver per measured bar can track the bar, sibling triggers and the
  active content box. A sibling can shift the selected tab without resizing it.
  A MutationObserver detects changes to the trigger structure or value.
- Resize, scroll and font loading notifications share a pending animation frame.
  A new selection retargets the measurement. Identical geometry avoids a React
  state write. Unmount releases listeners and observers and cancels pending work.
- The static renderer consumes the measured rectangle through `--k-tab-x`,
  `--k-tab-y`, `--k-tab-w` and `--k-tab-h`. Variant-local styles still own the
  appearance. Box and Segmented use [separator composition](Tabs.bar.helpers.tsx)
  independent of the choice of indicator renderer.

See [geometry tests](useTabsIndicatorRect.test.tsx) and [motion tests](Tabs.motion.test.tsx)
for simulated resize, target changes, focus preservation, optional loading and cleanup.

## Why Tabs no longer has a common structural file

`Tabs.common.scss` started as a shared primitive layer, but the variants no longer shared enough
truly universal layout behavior.

The main failure mode was this:

- a rule added to `common` looked generic
- but it actually matched only some variants
- another variant then had to override that shared rule

That made the architecture harder to reason about.

Current preference:

- if a structural rule is not genuinely universal, keep it in the variant file
- duplication across variants is acceptable when it prevents cross-variant leakage

## Practical guidance

When changing Tabs structural CSS:

- start in the active variant file
- only duplicate behavior into another variant if that variant truly needs the same structure
- do not recreate a shared Tabs structural layer unless the behavior is universal enough to stay
  stable across every variant

When adding new extra structural nodes:

- keep `e*` for schema elements and their modifiers
- use `x*` for extra DOM layers that are not schema elements
- attach the variant suffix at the end
- keep the numbering stable across the Tabs family when the same extra role repeats

## Mental model

Tabs now follows this model:

- shared runtime contract
- variant-local structural Sass

That means layout bugs should usually be fixed in the active variant file, not in a shared Tabs
stylesheet.
