# Cross-Component Rules

This document records durable rules that apply across multiple component families.

Use it for decisions that are broader than one component contract or one implementation layer.

Examples of good fit:

- focus language,
- activation-feedback ownership,
- shadow usage philosophy,
- cross-component interaction semantics,
- global visual affordance patterns.

## 1) Focus language: external ring vs component-owned surface

Context:

- Different component families communicate focus in different ways.
- `button` currently uses an external focus ring pattern that is only shown for keyboard-style
  focus (`:focus-visible` semantics).
- `textField` does not behave like `button`: in most design systems, the field itself becomes the
  focus signal.
- For text entry controls, the visible focus language is usually the field border, underline, or a
  dedicated internal indicator layer, not a second outer ring competing with the control shell.

Decision:

- `button` may use an external focus ring as its primary focus language.
- `textField` should use the component's own shell as its primary focus language.
- In `textField`, focus emphasis belongs to the control border or to a control-owned internal
  indicator layer such as `e6`, depending on the mode.
- `textField` should not rely on a second visible outer focus ring as its primary visual focus
  signal.
- For underline-style text fields, the bottom indicator/line is the canonical focus surface.

Reason:

- Buttons are discrete action targets; an external ring reads clearly without competing with text
  entry layout.
- Text fields are persistent containers for text, caret, placeholder/label choreography, and
  validation language. Adding an additional visible outer ring tends to create double emphasis and
  visual noise.
- If a text field changes border thickness directly on focus, that can push internal content and
  create layout/padding conflicts. A control-owned internal indicator layer solves this without
  changing text geometry.
- This distinction gives Kiskadee a reusable rule for future form controls: focus should be
  expressed by the control's own visual surface when that surface already defines the component.

Consequence:

- When implementing or evolving `textField`, prefer focus changes on:
  - the control border for boxed modes, or
  - the internal indicator layer for underline-like modes.
- Do not introduce a visible outer focus ring for `textField` unless a specific accessibility or
  platform requirement justifies it.
- Structural/runtime work for `textField` may add internal visual layers to carry focus emphasis
  without changing padding or text layout.
- Future input-like controls should be evaluated against this same rule before copying Button focus
  behavior by default.

### Focus ring color and geometry

Choose the color source independently of where the component draws focus. A component can
draw its own inner ring using the global color.

- **Global color.** Use the preset's `themeTokens.palettes[segment][theme].focusColor`.
  Web Builder publishes it as `--k-focus-color`. It also publishes `global.focus.width` and
  `global.focus.offset` as unitless `--k-focus-width` and `--k-focus-offset`. Structural CSS
  converts these lengths to pixels. The shared Web stylesheet supplies the legacy defaults
  (2 px width, 1 px offset) at `:where(:root)` so the outline, inner rings and sibling
  fills share the same geometry. Presets can override either value independently. Define
  the focus color for each supported theme in the preset.
- **Component color.** Use this only when the component contract supports a dedicated focus
  color from the element palette. [TextField](packages/components/react/docs/definitions/text-field/text-field-focus-indicator.md)
  and [Select](packages/core/docs/definitions/select.md#unified-control-surface-and-focus-presentation)
  support `focusRingColorSource` with `global` and `component`. For example, Select can use the
  focus border color of its trigger for an inner ring. The color choice leaves geometry intact.
  A component's Focus state can also change its fill or text independently of the ring.
- **Web geometry.** Apply the [shared `.k-foc` class](packages/components/react/src/shared/styles/style.kiskadee.scss)
  to the focusable element for a standard `:focus-visible` outline, as Button does. When a
  scrolling container or a clipped shape would cut off the outline, adapt its placement in
  structural CSS. Prefer the focusable surface's own radius. The browser shapes an inset
  outline from the element's corners, width and offset. Keep one visible focus signal without
  shifting content. All five Tabs variants use the global color. Bridge draws its ring inside
  the curved shell to respect `clip-path`. Panel focus must preserve the containing block of
  positioned descendants.

[Headless React owns keyboard navigation and focus](docs/definitions/interaction-state-ownership.md).
Styled React shows focus independently of selection. In [manual Tabs](packages/components/react/src/components/Tabs/Tabs.GUIDE.md#keyboard-and-events),
the ring follows the focused tab while the selection indicator stays on the active tab.

## 2) Pending, disabled, and interaction locking

Context:

- Async-capable controls sometimes need to reject repeated activation after accepting an action.
- Reusing disabled for this period erases the distinction between an unavailable action and an
  accepted action that is still processing.

Decision:

- `pending` is the global visual state for accepted work that is still processing.
- `disabled` remains the state for unavailable actions.
- `interactionLocked` remains a visual- and semantic-neutral activation gate.
- A component with operational pending behavior may imply `interactionLocked`; the inverse is never
  automatic.
- Forced `status="pending"` is visual-only.
- Progress, loading copy, and spinner icons are optional presentations that never create pending by
  themselves.

Consequence:

- Pending is projected after transient interaction states and before disabled.
- Components must suppress transient native interaction leakage while pending.
- Each component adopts operational pending independently; Button is the first adopter.
- Presets author pending as sparse per-element deltas instead of root opacity.
