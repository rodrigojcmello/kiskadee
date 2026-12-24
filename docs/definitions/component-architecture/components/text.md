# Text

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2025-09-12 [`6bb64c55`](https://github.com/rodrigojcmello/kiskadee/commit/6bb64c550d32bc31b3fe4bf5cffe84077ba29716) | `components/Text.tsx` | 2026-11-05 [`9cde7ac4`](https://github.com/rodrigojcmello/kiskadee/commit/9cde7ac40c6002ab5b279797353763ce811d9b5c) |

**Latest substantive local change** 2026-11-05 [`9cde7ac4`](https://github.com/rodrigojcmello/kiskadee/commit/9cde7ac40c6002ab5b279797353763ce811d9b5c). Choose foreground variant from published coverage.

The 2025 entry was a placeholder paragraph, moved into the legacy package.
The current profile-based React family starts at `59283e9e` (2026-08-10).
Use the latter date when assessing the age of typography handling.

## Composition

[Core](../../../../packages/core/src/components/text.ts) defines a foreground
reference on e1 and a default emphasis. The build resolves two inputs independently.
The [foreground expander](../../../../packages/surface-builder/src/palettes/expandElementForeground.ts)
supplies palette paint, while the
[typography compiler](../../../../packages/web-builder/src/typography/compileTypography.ts)
publishes profile classes. The React adapter combines the two on one polymorphic
element, defaulting to a span. [Local CSS](../../../../packages/components/react/src/components/Text/Text.structural.scss)
resets margins. Text needs no separate Headless primitive.

## Runtime and loading

[Text](../../../../packages/components/react/src/components/Text/Text.tsx) reads
typography from component metadata and uses surface, emphasis and foreground
to find the paint class. An unavailable Alternative falls back to Standard.
The local resolver skips color lookup for inherited foreground and suppresses
pending paint. It warns once per missing design-system/profile pair in development.
There is no text measurement or animation module.

## Review notes

[Icon](icon.md) also supports inherited foreground, but retains a size lookup in
the element map. Text gets typography from metadata. Both use the common
[resource boundary](../../../../packages/components/react/src/shared/contexts/ComponentResourceBoundary.tsx),
which can request the map independently of the inner resolver. Measure actual requests
before inferring network savings from Text's disabled lookup. Compare variant
availability checks separately from the profile and size contracts.
