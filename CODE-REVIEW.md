# Code Review

## Open test failures

All five failures also reproduced on `a1216732`. The latest focused run passed 14 of 19 tests.

| Test | Observed failure |
| --- | --- |
| [Carbon tonal asset integrity](packages/presets/src/presets/carbon-ibm/colors/promoted-tonal-assets.test.ts#L31) | The SHA-256 of the promoted `b.blue.v1` preset file differs from the signed manifest. |
| [iOS 27 tonal asset integrity](packages/presets/src/presets/ios-27-apple/colors/promoted-tonal-assets.test.ts#L102) | The SHA-256 of the promoted `b.blue.v1` preset file differs from the signed manifest. |
| [Material 3 tonal asset integrity](packages/presets/src/presets/material-3-google/colors/promoted-tonal-assets.test.ts#L102) | The SHA-256 of the promoted `b.blue.v1` preset file differs from the signed manifest. |
| [Material 3 component coverage](packages/presets/src/presets/material-3-google/material-3-google.schema.test.ts#L7) | The coverage check expects `accordion`, which is absent from the Material 3 preset. |
| [React structural fallback register](packages/components/react/src/shared/styles/structuralSchemaFallbackDebt.test.ts#L41) | `Button.structural.scss` contains eight `--k-bdr` fallbacks missing from the register. |

## Reproduce from the repository root

```sh
pnpm exec vitest run \
  packages/presets/src/presets/carbon-ibm/colors/promoted-tonal-assets.test.ts \
  packages/presets/src/presets/ios-27-apple/colors/promoted-tonal-assets.test.ts \
  packages/presets/src/presets/material-3-google/colors/promoted-tonal-assets.test.ts \
  packages/presets/src/presets/material-3-google/material-3-google.schema.test.ts \
  packages/components/react/src/shared/styles/structuralSchemaFallbackDebt.test.ts
```
