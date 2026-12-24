# Accordion

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | `components/Accordion/Accordion.tsx` | 2026-11-21 [`2a91f3ad`](https://github.com/rodrigojcmello/kiskadee/commit/2a91f3ad7bdc58dbcc28627cc5ddbd79223c88f3) |
| Headless | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) | `components/accordion/Accordion.tsx` | 2026-10-09 [`56fedf3e`](https://github.com/rodrigojcmello/kiskadee/commit/56fedf3e82a49a5e19079138d04cf5e61d9fe453) |

**Latest substantive local change** 2026-11-21 [`2a91f3ad`](https://github.com/rodrigojcmello/kiskadee/commit/2a91f3ad7bdc58dbcc28627cc5ddbd79223c88f3). Separator emphasis follows the surrounding frame context.

The earlier commit titled “add Accordion component” (`73521aa5`) did not add
these React sources. The file history places both layers in `56fedf3e`.

## Composition

The [Core contract](../../../../packages/core/src/components/accordion.ts) assigns the visual
recipe to the trigger, label and indicator (e3–e5). The
[React composition](../../../../packages/components/react/src/components/Accordion/Accordion.tsx)
uses Card for the frame, CardAction for the trigger, Container for the body and Separator for
the optional divider. The frame supplies the divider context. The body can override the frame's
emphasis. [Artifact lookup](../../../../packages/components/react/src/components/Accordion/hooks/useAccordionArtifactConfig.ts)
gates rendering by theme and supported emphases.

[SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) emits trigger
padding and right margin as tokens. [Structural CSS](../../../../packages/components/react/src/components/Accordion/Accordion.structural.scss)
applies the latter as a flex gap and joins frame corners with a local `:has()` rule.
The trigger owns both inputs. It needs neither SUP nor conditional additive spacing.

## Runtime and loading

[Headless](../../../../packages/headless/react/src/components/accordion/Accordion.tsx) normalizes
controlled or internal expanded keys, supports multiple open items and returns focus on closure.
Panel children stay mounted. The [motion controller](../../../../packages/components/react/src/components/Accordion/effects/motion/AccordionMotion.controller.ts)
coordinates exit visibility with an optional [lazy module](../../../../packages/components/react/src/components/Accordion/effects/motion/AccordionMotion.loader.ts).
The [effect](../../../../packages/components/react/src/components/Accordion/effects/motion/AccordionMotion.effect.ts)
measures panel and content heights and retargets changes with ResizeObserver.
Chevron rotation or crossfade is a separate visual choice.

## Review notes

Expansion belongs to the disclosure group. Reusing the CardAction button does not require its
toggle state. Compare the retained panel lifecycle with [Tabs](tabs.md) before generalizing
content switching. Accordion supports zero or several open panels and coordinated exits.
[Contract and timing](../../../../packages/components/react/docs/definitions/accordion/accordion-contract.md).
