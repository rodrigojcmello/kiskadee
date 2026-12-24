# Icon

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-07-27 [`361c55b9`](https://github.com/rodrigojcmello/kiskadee/commit/361c55b94a70a843947149fcf652a8879e7111ef) | `components/Icon/Icon.tsx` | 2026-09-14 [`89a4689f`](https://github.com/rodrigojcmello/kiskadee/commit/89a4689f6ad2904a49bb632b3b0e1b4aea2fd5ec) |
| Headless | 2026-07-27 [`361c55b9`](https://github.com/rodrigojcmello/kiskadee/commit/361c55b94a70a843947149fcf652a8879e7111ef) | `components/icon/Icon.tsx` | 2026-07-27 [`361c55b9`](https://github.com/rodrigojcmello/kiskadee/commit/361c55b94a70a843947149fcf652a8879e7111ef) |

**Latest substantive local change** 2026-09-14 [`89a4689f`](https://github.com/rodrigojcmello/kiskadee/commit/89a4689f6ad2904a49bb632b3b0e1b4aea2fd5ec). Component resource boundary.

## Composition

[Core](../../../../packages/core/src/components/icon.ts) places the icon-size
reference and foreground palettes on e1. The
[Web size expander](../../../../packages/web-builder/src/phase-1-convert-schema-to-style-keys/icon-sizes/compileIconSizes.ts)
resolves global sizes into equal width and height scales. [Headless Icon](../../../../packages/headless/react/src/components/icon/Icon.tsx)
owns decorative versus labelled image semantics. The optional
[FamilyResolvedIcon](../../../../packages/components/react/src/components/Icon/FamilyResolvedIcon.tsx)
renders presentation-only artwork and can also fill other components' icon slots.

## Runtime and loading

[Icon](../../../../packages/components/react/src/components/Icon/Icon.tsx) consumes
component resources, density and surface context. Its
[class resolver](../../../../packages/components/react/src/components/Icon/Icon.class-names.ts)
keeps geometry when foreground is inherited. Family-backed glyphs use a separate
[provider](../../../../packages/components/react/src/shared/contexts/IconFamilyContext.tsx)
that can load a catalog entry and prepare its variant asynchronously. The provider
owns resource selection. [Structural CSS](../../../../packages/components/react/src/components/Icon/Icon.structural.scss)
normalizes SVG and font sizes and handles RTL mirroring or paired artwork through
direction selectors without measuring the viewport in JavaScript.

## Review notes

Distinguish standalone Icon geometry from the shared glyph wrapper. A Tab with its
own authored icon slot can reuse the latter without acquiring a second standalone
size or foreground. Check accessible naming at the host when the glyph is the only
visible label. The family provider and component resource boundary solve different
loading concerns.
