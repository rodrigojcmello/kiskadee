# Switch

[Matrix](../matrix.md) · [History and date rules](../history.md) · [Review queue](../../../technical-debt/component-architecture.md)

## History

| Layer | First source | Original path inside src | Latest file touch |
| --- | --- | --- | --- |
| React | 2026-05-09 [`1a8a4c0a`](https://github.com/rodrigojcmello/kiskadee/commit/1a8a4c0a6449a7f32faf4f960f244d25a13268de) | `Switch/Switch.tsx` | 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31) |
| Headless | 2026-05-08 [`0627db66`](https://github.com/rodrigojcmello/kiskadee/commit/0627db66dd40fbe36755886741ae2d4fd57df94d) | `switch/HeadlessSwitch.tsx` | 2026-09-09 [`8f7b2f38`](https://github.com/rodrigojcmello/kiskadee/commit/8f7b2f38915a31f2354828e642fee95f08ff3469) |

**Latest substantive local change** 2026-11-22 [`414c3f30`](https://github.com/rodrigojcmello/kiskadee/commit/414c3f309abb26b32fb9130b2c05464a403aec31). Resolve region paint and surface context.

This family also went through SwitchV2 (`687c5dbe`) and consolidation
(`0563eb7a`). The [SwiftUI control](../../../../packages/components/ios/Sources/KiskadeeIOS/Components/Switch/KiskadeeSwitch.swift)
first appears in `cff873e9` (2026-06-12) and the
[Compose control](../../../../packages/components/android/kiskadee-android/src/main/java/com/kiskadee/android/components/switchcontrol/KiskadeeSwitch.kt)
in `e6174c1c` (2026-06-13). These use native resolvers. Web mechanism columns do not
rate native behavior or imply Web CSS on those platforms.

## Composition

- [Core](../../../../packages/core/src/components/switch.ts) defines the standard switch and [Web metadata](../../../../packages/web-builder/src/component-artifacts/switchComponentArtifact.ts) carries options such as activation motion. [SEP](../../../../packages/web-builder/src/style-emission/web-build-policy.ts) mirrors track border width, compensates padding and mirrors thumb width. [Structural CSS](../../../../packages/components/react/src/components/Switch/Switch.structural.scss) uses these inputs for radius, alignment and static travel direction.
- [Headless](../../../../packages/headless/react/src/components/switch/HeadlessSwitch.tsx) renders a labeled checkable input with switch semantics. [React](../../../../packages/components/react/src/components/Switch/Switch.tsx) passes the logical control value and a separate visual state to the root so movement and feedback can progress without changing the accessible selection independently.

## Runtime and loading

The component boundary resolves classes and metadata. Motion, thumb shrink and activation feedback have separate dynamic imports. A static thumb is available while motion is absent. The [motion controller](../../../../packages/components/react/src/components/Switch/effects/motion/SwitchRuntimeMotion.controller.ts) observes size and schedules updates. [Geometry](../../../../packages/components/react/src/components/Switch/effects/motion/SwitchRuntimeMotion.geometry.ts) uses computed track padding and actual thumb dimensions, then writes local variables for travel and alignment.

## Review notes

Both React and Headless use the [boolean control hook](../../../../packages/headless/react/src/hooks/control-state/useControlState.ts). In the styled path the outer value controls the inner primitive. Check this boundary when comparing repeated state hooks with Tabs. Two invocations alone do not demonstrate two independent owners. Verify that the disabled-motion path avoids unnecessary measurement before applying this model elsewhere.
