# Rotate

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | `components/Rotate/Rotate.tsx` | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) |

**Latest substantive local change** 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453). Single transform host introduced.

## Composition

[Rotate](../../../../packages/components/react/src/components/Rotate/Rotate.tsx)
is a standalone React wrapper. Its consumer supplies the target angle and execution
timing. [Structural CSS](../../../../packages/components/react/src/components/Rotate/Rotate.structural.scss)
centers the child and the wrapper owns its transform. There is no Headless selection
state, preset color recipe or component-specific Web Builder map.

## Runtime and loading

The first render writes the initial angle inline. A layout effect compares the
previous and requested angles and updates the same DOM node. The
[shared loader](../../../../packages/components/react/src/shared/visual-motion/visualMotion.loader.ts)
requests the cached Motion module when enabled, subject to reduced motion.
The wrapper applies the angle directly while the module is unavailable or duration
is nonpositive. The [animation cleanup](../../../../packages/components/react/src/shared/visual-motion/visualMotion.effect.ts)
stops the previous control. Rotation needs no geometry observation.

## Review notes

[Accordion](../../../../packages/components/react/src/components/Accordion/Accordion.tsx)
can keep one glyph and rotate it. [Crossfade](crossfade.md) accommodates different
glyphs. Their shared loading path is a precedent for optional enhancements. Their
lifetime rules differ. Callers needing another transform should use a separate host.
The [timing contract](../../transition-speeds.md) distinguishes these execution
inputs from public component speed presets.
