# Slider

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-06-29 [`50fe3c59`](https://github.com/rodrigojcmello/kiskadee/commit/50fe3c59b81334ee6263a031e7ff3cdb63f905a2) | `components/Slider/Slider.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2026-06-29 [`50fe3c59`](https://github.com/rodrigojcmello/kiskadee/commit/50fe3c59b81334ee6263a031e7ff3cdb63f905a2) | `components/slider/HeadlessSlider.tsx` | 2026-09-26 [`8348cb11`](https://github.com/rodrigojcmello/kiskadee/commit/8348cb117d352c654436e31cd113d89cfbe69fda) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Resolve effective region paint and thumb context.

## Composition

- [Core anatomy](../../../../packages/core/src/components/slider.ts) separates track, thumb, indicator and marks. [Web metadata](../../../../packages/web-builder/src/component-artifacts/sliderComponentArtifact.ts) and generated classes feed the [React adapter](../../../../packages/components/react/src/components/Slider/Slider.tsx). Thumb, inner thumb and tooltip resolve their own paint and surface context.
- [Headless](../../../../packages/headless/react/src/components/slider/HeadlessSlider.tsx) normalizes single and range values, manages controlled and local selection, handles pointer and keyboard input and exposes accessible thumb values. During interaction it distinguishes preview and committed values.
- [SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) mirrors track thickness (e8) and mark width (e15). [Structural CSS](../../../../packages/components/react/src/components/Slider/Slider.structural.scss) computes edge offsets and uses e14's nominal height as a minimum. [Class resolution](../../../../packages/components/react/src/components/Slider/Slider.class-names.ts) applies e12/e13 geometry when a thumb icon is present.

## Runtime and loading

The component boundary loads Slider resources. [Activation feedback](../../../../packages/components/react/src/components/Slider/effects/activation-feedback/SliderActivationFeedback.loader.ts) has a dynamic import. Headless measures track and thumb bounds for pointer conversion. React observes rendered value indicator heights to reserve space for text growth. These measurements serve different purposes.

## Review notes

**Documentation drift.** The [override table](../../../../packages/web-builder/docs/definitions/component-style-emission-overrides.md#slider) calls e12 the mark and describes a mirrored width. Core, Web policy and React currently use e15 for marks and token-only e12/e13 sizing for icon geometry. Verify the generated classes against those owners before using the table as a precedent.
