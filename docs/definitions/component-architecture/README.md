# Component architecture inventory

Snapshot [`4081b52a`](https://github.com/rodrigojcmello/kiskadee/commit/4081b52adeb6a5e5772c233cb2a8be13a530351b) · 2026-12-24 (Git author date)

Start here before adding a component or changing how one works. Use the
[composition guide](../composition-strategies.md) to choose an approach and this inventory
to find the implementation, tradeoffs and alternatives. [Governance](../project-governance.md)
and domain definitions remain authoritative. Examples may have known gaps.

| Question | Open |
| --- | --- |
| Which components already solve this problem? | [Mechanisms and precedents](mechanisms.md) |
| Who uses generated resources, local CSS, projections, DOM reads or deferred code? | [Comparison matrices](matrix.md) |
| When did each family start and what changed most recently? | [History, newest work first](history.md) |
| Which differences deserve a check? | [Cross-component findings](../../technical-debt/component-architecture.md) |
| Which Tabs decisions and regressions should a review cover? | [Tabs](components/tabs.md) and [review checkpoints](../../technical-debt/component-architecture.md#tabs-audit-inputs) |

## Choosing a precedent

[Switch](components/switch.md) is the [styled React reference](../../../packages/components/react/docs/definitions/component-architecture.md).
For controlled selection compare [Chip](components/chip.md) and [Card](components/card.md).
For structural width compare [Button](components/button.md) and [Dropdown](components/dropdown.md).
For local panels compare [Accordion](components/accordion.md) and [Tabs](components/tabs.md).
Read the [latest contract and preset touches](history.md#contracts-and-preset-work) separately
from implementation dates. A fresh palette may coexist with older behavior.

## Coverage

31 distinct families from the union of the [React component directories](../../../packages/components/react/src/components/)
and [Headless directories](../../../packages/headless/react/src/components/). There are 26 visual
families and 18 Headless families, with 13 names in both. The five additional entries include
the MenuTree data model. A directory is a unit of review, not a count of public exports.

| Scope | Family records |
| --- | --- |
| Controls and surfaces | [Button](components/button.md) · [Card and CardAction](components/card.md) · [Container](components/container.md) · [Chip](components/chip.md) · [Badge](components/badge.md) |
| Forms and choice | [TextField](components/text-field.md) · [Select](components/select.md) · [Slider](components/slider.md) · [Switch](components/switch.md) · [Autocomplete](components/autocomplete.md) · [ColorRadioGroup](components/color-radio-group.md) · [SwatchRadioGroup](components/swatch-radio-group.md) |
| Panels and organization | [Tabs](components/tabs.md) · [Accordion](components/accordion.md) · [Layout](components/layout.md) · [Separator](components/separator.md) |
| Overlays and menus | [Dropdown](components/dropdown.md) · [BottomSheet](components/bottom-sheet.md) · [ButtonMenu](components/button-menu.md) · [BottomSheetMenu](components/bottom-sheet-menu.md) · [AdaptiveButtonMenu](components/adaptive-button-menu.md) · [ContextMenu](components/context-menu.md) · [Menu](components/menu.md) · [MenuTree](components/menu-tree.md) |
| Content and feedback | [Text](components/text.md) · [Icon](components/icon.md) · [Progress](components/progress.md) · [Crossfade](components/crossfade.md) · [Rotate](components/rotate.md) · [SmoothText](components/smooth-text.md) · [RollingNumber](components/rolling-number.md) |

This baseline follows shared contracts through Web and React. It includes a [native Switch
cross-reference](components/switch.md) and excludes native implementation audits, Showcase-only
controls, individual artwork, presets as separate components and historical projects.
Variants and compound parts stay with their owner. Each record covers source history,
composition, runtime and review notes. Static inspection does not establish bundle sizes,
browser timings, accessibility conformance or full visual acceptance.

## How to use and maintain the inventory

1. **Before design**, search by problem and read at least the nearest applicable example
   and its limits. A single specialized implementation is a valid outcome.
2. **During design**, record why an existing mechanism fits or fails, the owner of the
   decision and the cost borne at build time and at runtime. Route new shared rules
   through the [decision process](../composition-strategies.md#naming-a-new-strategy).
3. **Before handoff**, add a [family record](template.md) for new work. For a refactor,
   update only affected entries, matrix cells, notes and links. Include changes to shared
   owners that affect a family without touching its folder. Keep original dates.
4. **At review**, compare the record to the actual handoff and the related families.
   Resolve findings with evidence or retain the specific open question. Use a pending
   revision for uncommitted changes and replace it with the Git hash after integration.
   Never invent a release date or infer a completed audit from a commit subject.

This is a manual reference. Later tooling could check missing entries and changed dependencies.
A scan alone cannot decide whether a divergence is justified.
