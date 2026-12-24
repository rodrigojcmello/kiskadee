# RollingNumber

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-07-05 [`2bcb32c2`](https://github.com/rodrigojcmello/kiskadee/commit/2bcb32c2846d0fea47e909334e52350ec5351119) | `components/RollingNumber/RollingNumber.tsx` | 2026-08-19 [`e1323323`](https://github.com/rodrigojcmello/kiskadee/commit/e1323323b185ccf9dea4637bce7bfc2a8fef008f) |

**Latest substantive local change** 2026-08-19 [`e1323323`](https://github.com/rodrigojcmello/kiskadee/commit/e1323323b185ccf9dea4637bce7bfc2a8fef008f). Formatted character rendering.

## Composition

[RollingNumber](../../../../packages/components/react/src/components/RollingNumber/RollingNumber.tsx)
formats a number into text and creates a ten-glyph stack per ASCII digit. Other
characters render as static spans. The visual tree is hidden from assistive technology
and one visually hidden span exposes the formatted value. Typography and color come
from the parent. The helper requires no preset, Headless or component resources.

## Runtime and loading

React computes character positions and writes the digit into a local CSS variable.
The [stylesheet](../../../../packages/components/react/src/components/RollingNumber/RollingNumber.scss)
clips each column to one em and moves its stack with a 240 ms transform transition.
Reduced motion disables the transition. No animation module or DOM measurement is
involved. Rendered glyph count grows by ten per animated digit.

## Review notes

The key combines character position and value. Changing a digit changes its key,
so React can replace the stack that CSS needs to interpolate. Check node identity
and visual continuity for 18 to 19 and 99 to 100 before relying on this as a motion
precedent. Evaluate stable positions and non-ASCII formatter output separately.
The helper's static CSS timing differs from the optional [Rotate](rotate.md)
motion module, with a distinct per-digit rendering requirement.
