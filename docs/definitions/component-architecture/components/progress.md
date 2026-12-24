# Progress

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-08-02 [`57ac81a8`](https://github.com/rodrigojcmello/kiskadee/commit/57ac81a8166b800e8a6b8faefd9e629a5cd6f2e2) | `components/Progress/Progress.tsx` | 2026-09-14 [`89a4689f`](https://github.com/rodrigojcmello/kiskadee/commit/89a4689f6ad2904a49bb632b3b0e1b4aea2fd5ec) |
| Headless | 2026-08-02 [`57ac81a8`](https://github.com/rodrigojcmello/kiskadee/commit/57ac81a8166b800e8a6b8faefd9e629a5cd6f2e2) | `components/progress/HeadlessProgress.tsx` | 2026-08-02 [`57ac81a8`](https://github.com/rodrigojcmello/kiskadee/commit/57ac81a8166b800e8a6b8faefd9e629a5cd6f2e2) |

**Latest substantive local change** 2026-09-14 [`89a4689f`](https://github.com/rodrigojcmello/kiskadee/commit/89a4689f6ad2904a49bb632b3b0e1b4aea2fd5ec). Component resource boundary.

The React and Headless sources appear in August. The later `bd789236`
commit subject mentions Progress but does not date these original files.

## Composition

[Core](../../../../packages/core/src/components/progress.ts) defines a root, a
neutral track and an indicator with intent-specific paint. The generated
scales include height and pill radii. [React](../../../../packages/components/react/src/components/Progress/Progress.tsx)
loads the component map and supplies density and surface context to the
[class resolver](../../../../packages/components/react/src/components/Progress/Progress.class-names.ts).
The standalone API composes three Headless parts and requires nondecorative semantics.

## Runtime and loading

[Headless Progress](../../../../packages/headless/react/src/components/progress/HeadlessProgress.tsx)
normalizes the range, clamps the current value and derives the percentage and
accessibility attributes. Determinate fill uses the instance value `--k-prg-v`.
[Structural CSS](../../../../packages/components/react/src/components/Progress/Progress.structural.scss)
clips the track, sizes the indicator from logical start and animates an
indeterminate segment. Reduced motion uses a stationary pulse and forced colors
use system paint. No per-frame JavaScript, geometry observer or motion import is needed.

## Review notes

[Button.Progress](../../../../packages/components/react/src/components/Button/Button.tsx)
conditionally requests the indicator map during pending and uses decorative Headless
Progress inside the button. It reuses the e3 paint resolver without adding a second
progressbar announcement. This is an intentional composition difference.
The [optional loading test](../../../../packages/components/react/src/components/Button/Button.optional-loading.test.tsx)
checks the pending gate and reuse. Preserve this distinction when comparing
resource costs with the standalone component.
