import { contour, type SchemaSeparators } from '@kiskadee/core';
import {
  exactColor,
  type Fluent2MicrosoftColorResolver,
  referenceColor
} from './fluent-2-microsoft.color.ts';

/** Separator owns line geometry and its context-dependent paint. */
export function createFluent2MicrosoftSeparators({
  c
}: {
  c: Fluent2MicrosoftColorResolver;
}): SchemaSeparators {
  const primaryVivid = (alpha: number) =>
    c.resolve('default', 'l', exactColor('primary', 85, 'global.separators', alpha));
  const fieldLine = (rest: string) => ({
    standard: { boxColor: { neutral: { medium: { rest } } } }
  });
  return {
    profiles: {
      field: {
        scales: { boxWidth: 1 },
        palettes: {
          default: {
            light: {
              onSubtle: fieldLine(
                c.resolve('default', 'l', referenceColor('neutral', 'vivid', 0, 17))
              ),
              onVivid: fieldLine(contour('neutral.standard.light.onVivid.medium'))
            },
            dark: {
              onSubtle: fieldLine(contour('neutral.standard.dark.onSubtle.medium')),
              onVivid: fieldLine(contour('neutral.standard.dark.onVivid.medium'))
            },
            darker: {
              onSubtle: fieldLine(contour('neutral.standard.darker.onSubtle.medium')),
              onVivid: fieldLine(contour('neutral.standard.darker.onVivid.medium'))
            }
          }
        }
      },
      subtle: {
        scales: { boxWidth: 1 },
        palettes: {
          default: Object.fromEntries(
            (['light', 'dark', 'darker'] as const).map((theme) => [
              theme,
              Object.fromEntries(
                (['onSubtle', 'onVivid'] as const).map((context) => [
                  context,
                  {
                    standard: {
                      boxColor: {
                        neutral: {
                          ...(theme === 'light'
                            ? {
                                lowest: {
                                  rest: contour(`neutral.standard.${theme}.${context}.lowest`)
                                }
                              }
                            : {}),
                          low: { rest: contour(`neutral.standard.${theme}.${context}.low`) },
                          medium: { rest: contour(`neutral.standard.${theme}.${context}.medium`) }
                        },
                        ...(theme === 'light'
                          ? {
                              primary: {
                                lowest: {
                                  rest:
                                    context === 'onVivid'
                                      ? primaryVivid(8)
                                      : contour('primary.standard.light.onSubtle.lowest')
                                },
                                low: {
                                  rest:
                                    context === 'onVivid'
                                      ? primaryVivid(16)
                                      : contour('primary.standard.light.onSubtle.low')
                                },
                                medium: {
                                  rest:
                                    context === 'onVivid'
                                      ? primaryVivid(32)
                                      : contour('primary.standard.light.onSubtle.medium')
                                }
                              }
                            }
                          : {})
                      }
                    }
                  }
                ])
              )
            ])
          )
        }
      }
    }
  };
}
