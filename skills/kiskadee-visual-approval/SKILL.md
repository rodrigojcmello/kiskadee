---
name: kiskadee-visual-approval
description: Inspect Gold protection before changing approved Kiskadee components, shared dependencies or their Showcase pages, and record explicitly requested component audit decisions.
---

# Kiskadee Gold approval

Read the [audit contract](../../docs/definitions/component-audit/README.md) and the
[versioned inventory](../../docs/definitions/component-audit/approvals.json).
The inventory covers Technical, Visual, Coverage and Showcase.

1. Locate the affected preset, segment, component and criteria. Inspect existing Gold paths
   including shared inputs and composed children. Consider indirect effects even when a path
   is missing. If there is no affected Gold decision, continue the authorized task normally.
2. For an affected lock, identify the exact approved behavior at risk and the checks needed to
   preserve it. Obtain explicit user authorization to reopen or change that scope before editing
   it. Reuse authorization already given for that change. Continue independent authorized work.
3. Preserve the prior evidence in history. Record the new human decision for each affected
   coordinate. Split grouped records if only a subset changes. Keep a reopened item in review
   until revalidated and explicitly approved. Include direct and shared paths when granting Gold.
4. Run `pnpm check:gold` and the checks appropriate to the change. Inspect affected rendered
   scenarios for visual changes. The user decides on approval, staging and commit.

Read-only inspection, passing tests and implementation permission never grant Gold. Do not
silently update screenshots, delete decisions or loosen paths to bypass a check. The
[Schema approval rule](../../AGENTS.md#schema-contract-approval) remains independent.
