# Interaction state ownership

Each live value has one owner. All observers of that value, including accessibility
attributes, panels, styling and effects, consume the same decision. Follow the
[project boundaries](project-governance.md#behavior-and-platform-component-projects)
when implementing the handoff.

## Who decides?

| Decision | Owner | Example |
| --- | --- | --- |
| Controlled value | Consumer | A route supplies the selected tab key. The application accepts, delays or rejects a requested change. |
| Uncontrolled value | Behavior primitive or its shared hook | Headless initializes a selection and reconciles it with the enabled items. |
| Focus, keyboard, activation and interaction eligibility | Behavior primitive using the platform's native facilities | Arrow keys can move focus without changing the selected panel. |
| Visual projection and geometry | Platform presentation | React uses the selected key to choose paint and measure the indicator. Animation may still be in flight. |
| Defaults and state appearance | Preset within the Core contract | The preset supplies supported state recipes and options. Builders publish them for platform consumers. |

In React the behavior owner is Headless. Native adapters implement the equivalent
interaction contract on their platform. A consumer's initial value, the preset's
[presentation defaults](composition-strategies.md#preset-defaults-and-instance-overrides)
and the current user selection answer three different questions.

## Handoff

1. Decide which value is controlled. A change callback requests a new controlled
   value. Until the consumer supplies it, keep rendering the supplied value.
2. For local state, initialize from the documented default and resolve any fallback
   in the behavior owner. Keep that owner's effective value available to the whole
   composition, including descendants that need to paint it.
3. Route pointer, focus and keyboard activation through the same eligibility rules.
   A single activation must not deliver the same selection request twice. Preserve
   consumer event handlers and honor cancellation for cancelable operations.
4. Derive attributes, visible content, classes and surface selection from the resolved
   state. Do not copy an uncontrolled default into a second independently writable
   selection. Visual state such as a measured rectangle or an outgoing animation
   snapshot can have its own lifetime.

The owner of a hook and the location of a hook call can differ. An adapter can call
a Headless hook and pass its result as a controlled input to a primitive. Verify that
there is only one writer for the committed value. A local focus key, a transient press
and a persistent selection can legitimately differ.

## Examples

| Family | Interaction contract | What presentation may derive |
| --- | --- | --- |
| [Button](component-architecture/components/button.md) | The consumer supplies a boolean `controlState`. A toggle exposes pressed semantics. | Selection emphasis, intent and indicator can vary while the boolean stays the same. |
| [CardAction](component-architecture/components/card.md) | The selectable action supports controlled and initial boolean state. Card itself is passive. | A selected frame and child surface can follow the action. |
| [Chip](component-architecture/components/chip.md) | Chip.Select owns toggle behavior. Chip.Remove has its own activation and disabled input. | The two regions can display different states in one Chip. |
| [Switch](component-architecture/components/switch.md) | The styled adapter uses the [Headless boolean hook](../../packages/headless/react/src/hooks/control-state/useControlState.ts) and controls the inner primitive. | Thumb motion may lag the checked value without changing its meaning. |
| [Tabs](../../packages/components/react/src/components/Tabs/Tabs.GUIDE.md#selection-and-focus) | One selected key belongs to the group. Headless resolves the key and manages focus among enabled triggers. | Each tab compares its key with the same value used for content and the indicator. |

Interaction eligibility is independent of visual coverage. A missing Disabled color
delta leaves the interaction block in force. A visual projection alone cannot establish
that a control rejects activation. See the [Web interaction model](../../packages/web-builder/docs/definitions/interaction-state-model.md)
and [operational and projected states](../../packages/components/react/docs/definitions/component-architecture.md#operational-and-projected-states).

## Verification

For each supported mode, check initial render, change, repeated activation, disabled
interaction and externally supplied updates. For collections also check reorder,
removal, an invalid key and no enabled items. Assert the callback sequence, focus,
accessible state and visible result together. A correct role or class alone can hide
a disagreement between layers.
