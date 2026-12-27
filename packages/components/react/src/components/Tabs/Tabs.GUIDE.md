# Tabs

This file collects behavioral guidance, configuration rules, and variant-specific recommendations
for `Tabs`.

For structural slot ownership and naming, see [Tabs.STRUCTURE.md](./Tabs.STRUCTURE.md).

## Imports and delivery

Use a dedicated entry when the presentation is known. It imports only that
variant's structural styles. The optional motion renderer has a separate module.

| Export | Entry |
| --- | --- |
| `TabsLine` | `@kiskadee/react-components/tabs/line` |
| `TabsBox` | `@kiskadee/react-components/tabs/box` |
| `TabsDot` | `@kiskadee/react-components/tabs/dot` |
| `TabsSegmented` | `@kiskadee/react-components/tabs/segmented` |
| `TabsBridge` | `@kiskadee/react-components/tabs/bridge` |
| `useTabsArtifactConfig` | `@kiskadee/react-components/tabs/config` |

The family entry `@kiskadee/react-components/tabs` still exports all five
presentations and the hook. An import through the family can retain other
variants' CSS depending on the bundler. The config entry reads component
metadata and class maps without importing the visual entries. All presentations
continue to share the Tabs preset resources.

The [Showcase example](../../../../../showcase/app/tabs/ShowcaseTabs.tsx) owns
the choice to load the recommended variant dynamically at `/tabs`. The explicit
routes such as `/tabs/line` keep the requested presentation. A fixed application
can import its variant directly without implementing this routing policy.

## Composition

`Tabs` below stands for a concrete import such as `TabsLine`, `TabsBox`, `TabsDot`,
`TabsSegmented` or `TabsBridge`. Each entry provides these pieces:

- `Tabs.Root`
- `Tabs.Bar`
- `Tabs.Tab`
- `Tabs.Content`

Default tab composition supports:

- `label`
- `icon`
- `accessibilityLabel`
- fully custom children inside `Tabs.Tab`

## Selection and focus

Use a unique, stable string for each tab and give its content the same value.
Name the bar with `aria-label` or use `aria-labelledby` to refer to a visible heading.

```tsx
import { TabsLine } from '@kiskadee/react-components/tabs/line';

<TabsLine.Root>
  <TabsLine.Bar aria-label="Settings">
    <TabsLine.Tab value="general" label="General" />
    <TabsLine.Tab value="privacy" label="Privacy" />
  </TabsLine.Bar>
  <TabsLine.Content value="general">General settings</TabsLine.Content>
  <TabsLine.Content value="privacy">Privacy settings</TabsLine.Content>
</TabsLine.Root>
```

The [Headless root](../../../../../headless/react/src/components/tabs/HeadlessTabs.tsx)
resolves the selection for the group. The panel, `aria-selected`, selected styling,
child surface and indicator all read that decision. See
[interaction state ownership](../../../../../../docs/definitions/interaction-state-ownership.md).

- **Uncontrolled.** Use `defaultValue` to choose an initial tab. Without an initial
  value the first enabled tab becomes active without firing `onValueChange`. An
  initially empty bar retains its default until the first triggers register. If
  the active tab disappears or becomes disabled, selection falls back to the first
  enabled tab. With no enabled items there is no local selection.
- **Controlled.** Supply `value` and update it in response to `onValueChange`.
  The consumer retains the value until it accepts a change. If that key becomes
  unavailable, Headless can request the first enabled key once. Keep a route
  or other external selection synchronized with the available items.
- **Panels.** Inactive panels keep their hidden shell and unmount their children.
  Keep drafts that must survive a tab switch outside the panel. Active content
  participates in tab order by default. Use `tabIndex={-1}` on `Tabs.Content`
  when the first meaningful child already provides a keyboard stop.

### Keyboard and events

All five presentations use the [global focus color](../../../../../../CROSS-COMPONENT-RULES.md#focus-ring-color-and-geometry)
on the keyboard-focused tab and panel. The focus ring follows the keyboard, while the
selection indicator identifies the visible panel. Tabs has no local ring color option.

- One enabled trigger is in the page tab order at a time. Tab leaves the bar.
  Arrow keys move between enabled triggers in their current order, wrapping at
  the ends. Home and End move to the first and last enabled triggers.
- Styled Tabs are horizontal. Use Left and Right. Standalone Headless also supports
  vertical bars with Up and Down.
- In `activationMode="manual"` (the default), moving focus leaves the selected
  panel unchanged until Enter, Space or a click. In `"automatic"` mode keyboard
  focus selects the new tab. One activation produces at most one change request.
- Disabled triggers cannot be activated. If a focused trigger is disabled or
  removed, restore focus to the enabled selection or first enabled tab. Updating
  items while focus is elsewhere must leave that focus alone. When the presentation
  replaces the focused node with the same enabled key, restore focus to that key
  without activating it again. This preserves focus, not the child component's state.
- Consumer handlers run before the corresponding internal behavior. Call
  `preventDefault()` in `onKeyDown` to cancel keyboard navigation, `onClick` to
  cancel click activation or `onFocus` to suppress focus-driven selection.
  A pointer press can move focus before the click. Selection waits for the click
  so the consumer can cancel it without also preventing focus.

### Interaction previews

Use the optional `status` on `Tabs.Tab` to preview `hover`, `pressed` or `focus`.
Focus includes the keyboard ring. The prop only projects styling, so it keeps the
real focus, tab order, selection and events intact. Use the root value for selection
and the tab's `disabled` prop to disable it. Disabled takes precedence over `status`.

For a static comparison, make the group inert and provide an accessible description.
Omit `status` to show Rest or to let a live example follow native interactions.

```tsx
<div role="img" aria-label="Keyboard focus on Files with Activity selected">
  <TabsLine.Root inert value="activity">
    <TabsLine.Bar aria-label="Workspace">
      <TabsLine.Tab value="files" label="Files" status="focus" />
      <TabsLine.Tab value="activity" label="Activity" />
    </TabsLine.Bar>
  </TabsLine.Root>
</div>
```

## Current Contract

- `Tabs` labels are single-line.
- Labels use truncation with `ellipsis` in constrained width modes.
- `Tabs` currently support icons inline with the label.
- `Tabs` do not model icon-above-label layouts.
- Icon-only tabs should provide `accessibilityLabel` so the trigger still has an accessible name.
- When both `label` and `accessibilityLabel` exist, `accessibilityLabel` overrides the accessible
  name while `label` remains visual content.

## Shared Configuration

Each component import selects its own structural variant. The preset's
`options.variant` recommends a presentation for tools and default-aware consumers.
It cannot change an explicit `TabsBox` into `TabsLine`.

Resolve each supported field from the instance prop, the active branch's
`variants.<variant>.options`, compatible root `options`, then the framework fallback.
For example, `useTabsArtifactConfig('segmented')` reads the applicable preset defaults.
Calling the hook without a variant returns the root defaults. See the
[Core option contract](../../../../../../SCHEMA-BUILD-RUNTIME-RULES.md#tabs-option-contract)
and [published metadata](../../../../../web-builder/docs/definitions/component-resources.md#tabs-options).

The preset keys `indicatorPosition`, `indicatorShape` and `indicatorWidth` map to
`indicator.position`, `indicator.shape` and `indicator.width` on compatible React
entries. Fixed-shape variants do not expose a shape override.

### `tabWidth`

Supported by all variants. The fallback is `content`.

- `content`: tab width follows content.
- `fixed`: tab width uses the emitted `e2.scales.boxWidth`.
- `adaptive`: `e2.scales.boxWidth` is a minimum width and the tab may grow with content.
- `distributed`: tabs divide the available inline space while preserving emitted minimum width.

### `separator`

Only Box and Segmented support this option. With no applicable default or override,
Box omits dividers and Segmented inserts them. React decides whether to render the
decorative spans between adjacent triggers. e6 supplies their appearance. A preset
can publish `separator: false` and still offer an e6 recipe. With that preset,
`<TabsSegmented.Root separator>` enables dividers for that instance only.

### Indicator motion

Line, Dot and Box default to a static indicator. Request `indicator={{ motion: 'auto' }}`
to enable the optional renderer. The bar stays static while the module loads,
when loading fails or when reduced motion is requested. Concurrent instances
share the load per variant. Enabling motion again after a failed request can
retry the import.

The triggers stay mounted when this renderer changes. Selection and keyboard
focus remain available throughout loading. Segmented uses a static measured
indicator. Bridge draws the selected shell directly. See
[measurement and motion](Tabs.STRUCTURE.md#measurement-and-motion).

### `spring`

Shared spring config used by variants that animate indicators at runtime.

- meaningful in `line`, `box`, and `dot` when indicator motion is enabled
- not used by `segmented`
- not used by `bridge`

### `intent`, `emphasis`, `size`, `classNames`

These are shared styling/runtime inputs across all variants.

- `intent`: semantic color family
- `emphasis`: component emphasis bucket
- `size`: public size override, resolved to a component scale using the active density
- `classNames`: local class overrides by element slot

A suffix such as `intent="neutral-alt"` requests Alternative paint independently
of the structural variant. Each slot checks for that intent and emphasis in its
consumed surface context. Without the exact Alternative coordinate, the slot uses
Standard. The bar and trigger pass the corresponding surface contexts to their
children. See the [color variant tests](Tabs.color-variants.test.tsx).

## Icon Slot Ownership

- `e4` owns icon sizing inside `Tabs`.
- When e4 is present, the preset supplies `e4.iconSize` references into `global.iconSizes`.
  The Web Builder expands these to matching width and height utilities.
- Schema `e4.scales.marginRight` defines the inline gap between icon and label in the default composition.
- Direct `svg` children inside `e4` are normalized by component CSS to fill that slot box.
- This rule exists so asset-level intrinsic sizes such as inline `width` and `height` do not
  silently change tab height.
- Consumers should still provide SVGs with a correct `viewBox`.
- Non-SVG custom content inside `e4` remains consumer-owned.

## Typography And Height

- The resolved line height from `e3.typography` should not be smaller than the effective icon height used by `e4`.
- If the icon is taller than the label line height, mixed tabs with and without icons can render
  with inconsistent heights.
- When a preset supports icons as part of the default `Tabs` composition, label height and icon
  height should be equalized unless there is a deliberate reason not to.

## Variants

### Line

`line` is the most configurable variant. It exposes the underline indicator as a first-class
surface.

Supported options:

- `tabWidth`
- `indicator.position`: `top | bottom`
- `indicator.shape`: `square | rounded | roundedClip`
- `indicator.width`: `tab | fixed | content`
- `indicator.motion`: `auto | none`
- `indicator.motionStyle`: `direct | stretch`

Not supported:

- `separator`
- `lowerCurve`

Notes:

- The Material 3 preset recommends Line. Import `TabsLine` to select it explicitly.
- `indicator.width="content"` measures the rendered tab content instead of using the full tab box.
- `roundedClip` is structural geometry, not a schema-driven free radius.

### Dot

`dot` keeps the same bar-and-edge language as `line`, but replaces the underline with a centered
dot indicator.

Supported options:

- `tabWidth`
- `indicator.position`: `top | bottom`
- `indicator.motion`: `auto | none`

Not supported:

- `indicator.shape`
- `indicator.width`
- `indicator.motionStyle`
- `separator`
- `lowerCurve`

Notes:

- `dot` does not accept alternate indicator shapes.
- `dot` keeps the tab sizing modes from the shared `tabWidth` contract.

### Box

`box` uses a filled selected shell inside a padded container bar.

Supported options:

- `tabWidth`
- `separator`
- `indicator.shape`: `square | rounded | pill`
- `indicator.motion`: `auto | none`
- `indicator.motionStyle`: `direct | stretch`

Not supported:

- `indicator.position`
- `indicator.width`
- `lowerCurve`

Notes:

- `separator` is runtime-injected between adjacent tabs.
- Use one preset radius scale for the trigger (`e2`) and selection fill (`e5`). The resolved
  `indicator.shape` selects the same mode on both, including changes at runtime. The trigger
  keeps that shape for Rest, Hover, Pressed, Focus and Disabled even when another tab owns
  the selection. See [keyboard focus geometry](./Tabs.STRUCTURE.md#keyboard-focus).

### Segmented

`segmented` keeps a fixed outer shell and an inner scrolling tab row.

Supported options:

- `tabWidth`
- `separator`

Not supported:

- `indicator.position`
- `indicator.shape`
- `indicator.width`
- `indicator.motion`
- `indicator.motionStyle`
- `lowerCurve`

Notes:

- The separator fallback is `true` only when both instance and preset leave it unspecified.
- The selected fill is structural to the variant and does not expose the line/box indicator API.
- For a continuous appearance, use the same or a nearby tone for the frame (`e1`),
  dividers (`e6`) and selected fill (`e5`). A slightly stronger edge can help define a
  pale selection. This is a design recommendation. The Schema allows independent colors.

### Bridge

`bridge` reconnects the selected tab shell into the content panel with lower-curve geometry.

Supported options:

- `tabWidth`
- `lowerCurve`: `curved | flush-start | flush-end | flush-both | flush-all`

Not supported:

- `separator`
- `indicator.position`
- `indicator.shape` alternatives
- `indicator.width`
- `indicator.motion`
- `indicator.motionStyle`

Notes:

- `lowerCurve` is `bridge`-only.
- `flush-start`, `flush-end`, `flush-both`, and `flush-all` progressively remove one or both lower
  reconnect shoulders from the bridge shape.
- `bridge` uses extra structural wrappers for overlap, clipping, and stacking, so it should be
  treated as its own geometry model rather than a light variation of `line`.

## Guidance

- Prefer keeping `Tabs` compact and scannable.
- Use `adaptive` when a design needs a width floor without forcing truncation at the same point as
  `fixed`.
- Use `distributed` when the bar should read as one evenly divided control group.
- If a navigation pattern needs stacked icon plus label or multiline labels, model that as a
  separate component instead of stretching `Tabs` beyond its current contract.
