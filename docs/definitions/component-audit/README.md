# Component audit and Gold approval

The [Showcase audit](../../../packages/showcase/app/component-audit/page.tsx) reads the
[review inventory](approvals.json) for the active preset and segment. The inventory belongs
to repository governance. It has no role in preset Schema, artifact generation, component
rendering or application state. Every catalog component starts **Unreviewed** in all four
dimensions. Opening the page, passing tests or detecting a published recipe cannot grant Gold.

Gold records a human decision about a specific implementation. Official design-system evidence
and approved Kiskadee extensions keep their own provenance under
[Presets](../../../packages/presets/docs/definitions/preset-schema-organization.md).
For example, an approved Kiskadee variant remains an extension.

## What to review

| Dimension | Evidence and scope |
| --- | --- |
| Technical | Check ownership, public contracts, composition, accessibility, keyboard and state behavior. Exercise static rendering, motion, reduced motion, lazy loading and cleanup. Inspect structural CSS, profiles, surface propagation, artifact integrity and cost, regression tests and documentation. The [surface survey](../../reviews/surface-context-coverage.md) remains separate evidence across presets. |
| Visual | Inspect each variant or mode, theme and surface with the actual foreground and parent paint. Include sizes, density, intent, emphasis, Standard and Alt, geometry, typography, icons, interaction states, focus, contrast and nesting where applicable. Cite the approved reference or extension and the inspected examples. |
| Coverage | Compare the published component, branches, sizes, intent, emphasis, Standard and Alt, themes, surfaces and states against that preset's commitments. Check the actual combinations required by its contracts. Record an approved exclusion explicitly. |
| Showcase | Inspect realistic scenarios, alignment, typography, spacing, overflow, responsiveness and accessibility. Verify stable layout, representative examples, consistent names and defaults. Keep controls near the affected specimen and global settings in the sidebar. Avoid duplicates. Follow [Showcase Content](../../../packages/showcase/docs/definitions/showcase-content.md). |

## Reading coverage

The [server projection](../../../packages/showcase/app/component-audit/coverage.server.ts)
reads synchronized public Web Builder manifests, metadata and palette capabilities. The page
receives a summary for each segment. Refresh the synchronized build and reload the route after
authorship changes. Production pages reflect the Showcase build.

- **Published** means the component is present for that segment. The listed axes are unions.
  A size, state or intent appearing somewhere does not prove every combination exists. Runtime
  behavior such as keyboard focus still needs review.
- **No direct declaration** can mean composition or inheritance. A missing component appears as
  **Not published**. An incomplete or unreadable build appears as **Data unavailable**.
  Investigate before approving. Neither observation marks a failure or an exclusion by itself.
- The comparison uses the full component catalog. New work in one preset does not silently expand
  regression requirements for another. The [Material inventory](../../../packages/presets/docs/design-systems/material-design-3-google/components/coverage.md#component-inventory)
  is one example of a preset protecting its own shipped scope. Keep structural invariants,
  accessibility checks and promoted asset integrity independent of audit progress.

## Recording a decision

The page is read-only. Update [approvals.json](approvals.json) in version control after human
review. Each review groups one or more criteria sharing the same decision and evidence.

| Field | Rule |
| --- | --- |
| `preset`, `segment`, `component` | Use the exact manifest key, segment ID and Core component name. Decisions never transfer between segments or presets. |
| `dimension` | `technical`, `visual`, `coverage` or `showcase`. |
| `criteria` | Nonempty explicit keys from [checks](../../../packages/showcase/app/component-audit/audit.ts). Visual keys use `variant.theme.surface`, for example `line.light.onSubtle` or `standard/outline.dark.onVivid`. Use `base` for a component without a named branch. No wildcards or duplicate decisions per coordinate. |
| `status` | `inReview`, `changesRequired`, `gold` or `notApplicable`. Omit unreviewed coordinates. |
| `reviewer`, `date`, `evidence` | Name the human reviewer, ISO calendar date and a traceable review reference with scope, checks and rationale. Include the reason for an exclusion. |
| `paths` | Required for Gold. List tracked files or directories from the repository root, without globs or trailing slashes. Include shared dependencies capable of changing the reviewed result. |

Example of a **hypothetical** pending review, outside the live inventory:

```json
{
  "preset": "example",
  "segment": "default",
  "component": "tabs",
  "dimension": "visual",
  "criteria": ["line.light.onSubtle"],
  "status": "inReview",
  "reviewer": "Example reviewer",
  "date": "2026-12-31",
  "evidence": "Example review of Line focus and contrast in Light"
}
```

A visual cell covers the complete applicable checklist for that coordinate. For five variants
and three themes the two surfaces produce 30 independent decisions per segment. A newly
published variant adds unreviewed cells. Missing theme paint still needs an explicit decision.

**Changes required** takes priority. A partial approval or active review is **In review**.
A dimension becomes **Gold** when every applicable criterion is Gold. The same rule applies to
the overall component across dimensions. An entirely excluded scope stays **Not applicable**.
An empty scope earns no approval. Progress counts Gold components divided by all applicable
catalog components, including unreviewed ones. Filtering the list preserves these totals.

## Protecting Gold

Follow the [approval workflow](../../../skills/kiskadee-visual-approval/SKILL.md) before changing
a protected result. Check shared dependencies such as preset recipes, typography, icons,
composed controls, Headless behavior, structural styles, builders and the Showcase shell.

Run `pnpm check:gold` to compare the worktree with HEAD, including new files in protected
directories. The pre-commit hook runs `pnpm check:gold --staged` on the index. Both check
the previous Gold records. Removing a lock, changing its scope, or touching protected paths
requires a new evidence reference on each affected coordinate. Preserve the old coordinate
as a reviewed decision if it is retired. Reopen it as `inReview` when revalidation is pending.

The guard checks declared paths and evidence changes. Human review establishes the authority of
the evidence and the completeness of dependency lists. The guard cannot authenticate a reviewer,
detect every indirect dependency or replace visual inspection. Never refresh reference images or
mark approval automatically.
