# Single and Multiple as Tabs modes

**Rejected after visual evaluation in KIS-124.** The experiment added radio and
checkbox behavior to the five Tabs presentations. We removed both modes from
Headless, React and the Showcase. The [Tabs contract](../../packages/components/react/src/components/Tabs/Tabs.GUIDE.md#selection-and-focus)
continues to associate one active tab with its panel.

## The distinction that matters

Consider a control labeled Day, Week and Month. In a calendar, the active tab
identifies the view currently on screen. In a billing form, the same labels
could specify a value to submit. The calendar calls for Tabs. The billing form
calls for an exclusive choice. Synchronizing the calendar view with a URL
does not change that distinction.

The experiment gave each checked item its own static indicator. This solved
the mechanics of rendering several marks at once. It also showed that the two
presentations that worked best for choosing values already had close equivalents.

| Intent | Recommended composition |
| --- | --- |
| Switch the visible panel | Tabs with one active key per bar |
| Apply any combination of filters | A row of [Chip.Select](../../packages/components/react/src/components/Chip/Chip.tsx) controls |
| Combine actions or toggles, such as Bold and Italic | [Button.Group](../../packages/components/react/src/components/Button/Button.types.ts) with individual Buttons |
| Set one form value or several independent values | Radio buttons or checkboxes with the corresponding keyboard behavior |

The consumer coordinates exclusivity or multiple active buttons in a group.
The [rich text editor example](../../packages/showcase/app/button/components/ButtonRichTextEditorExample.tsx)
demonstrates both rules. The visual grouping alone does not provide radio semantics.

## What we saw

These are historical captures from the Fluent 2 Light Showcase. The left example
chooses one period. The right example enables two independent filters. They show
the removed experiment, not supported preset options.

### Box

The separate filled shapes read naturally as filter chips. A row of selectable
chips communicates the same choices without suggesting there is a panel to open.

![Box with Week selected and two active filters](evidence/tabs-value-selection/box.png)

### Segmented

The joined outline and neighboring filled areas read like connected toggle
buttons. Adding a second way to express that interaction in Tabs would duplicate
the role of a button group.

![Segmented choices resembling a connected button group](evidence/tabs-value-selection/segmented.png)

### Line and Dot

An underline or point normally locates the active view. Several simultaneous
marks suggest competing destinations. Removing the marks also fails in recipes
where the indicator is the only visible difference between active and idle items.

![Line with two simultaneous underlines](evidence/tabs-value-selection/line.png)

![Dot with two simultaneous markers](evidence/tabs-value-selection/dot.png)

### Bridge

The curved edge joins the active tab to its panel. A value picker has no panel
for that edge to meet, and several checked items repeat the disconnected shape.

![Bridge with selected shapes detached from any panel](evidence/tabs-value-selection/bridge.png)

## Consequence

Keep selection, focus, panel visibility and the active indicator tied to the
same tab key. If a future product needs group-level selection across chips or
buttons, evaluate that requirement in the owning control family. A shared
silhouette alone is insufficient reason to expand Tabs.
