import {
  type ForegroundCoordinate,
  type ForegroundProfileName,
  type ForegroundState,
  fg,
  primitive,
  type Schema,
  type SolidColor,
  type SurfaceContext,
  type TextEmphasis
} from '@kiskadee/core';
import { bindPresetColorRole } from '../../../utils/presetColor.ts';
import {
  absoluteCap,
  exactColor,
  type Fluent2MicrosoftColorResolver,
  type Fluent2MicrosoftFamilyColorLocator,
  familyReferenceColor,
  referenceColor
} from '../fluent-2-microsoft.color.ts';
import { createFluentButtonAlternativeColors } from './button-alternative-colors.ts';
import {
  createFluentButtonOnSubtleIntent,
  createFluentButtonOnVividIntent,
  FLUENT_BUTTON_DEFAULT_TONAL_RECIPE,
  type FluentButtonFormulaScale,
  type FluentButtonFormulaTheme,
  type FluentButtonTonalFamily,
  omitFluentButtonPendingTextState
} from './button-color-formula.ts';

import { createNeutralControlRecipe } from './neutral-control-recipe.ts';

type ButtonComponent = NonNullable<Schema<never>['components']['button']>;
type ThemeShortcut = 'l' | 'd';
type ButtonRecipeTheme = FluentButtonFormulaTheme;
type ButtonColorRole =
  | 'button.primary'
  | 'button.neutral'
  | 'button.destructive'
  | 'button.positive';
type ButtonIntent = 'primary' | 'neutral' | 'destructive' | 'positive';
type ButtonForegroundFamily = 'blue' | 'neutral' | 'red' | 'green';
type ButtonIndicatorPlacement = 'inside' | 'outside';

const BUTTON_FOREGROUND_FAMILY = {
  primary: 'blue',
  neutral: 'neutral',
  destructive: 'red',
  positive: 'green'
} as const satisfies Record<ButtonIntent, ButtonForegroundFamily>;

function createForegroundCoordinate({
  family,
  profile,
  theme,
  surfaceContext,
  emphasis,
  state
}: {
  family: ButtonForegroundFamily;
  profile: ForegroundProfileName;
  theme: ButtonRecipeTheme;
  surfaceContext: SurfaceContext;
  emphasis: TextEmphasis;
  state?: ForegroundState;
}): ForegroundCoordinate {
  return state
    ? `${family}.${profile}.${theme}.${surfaceContext}.${emphasis}.${state}`
    : `${family}.${profile}.${theme}.${surfaceContext}.${emphasis}`;
}

function foregroundReference(
  family: ButtonForegroundFamily,
  profile: ForegroundProfileName,
  theme: ButtonRecipeTheme,
  surfaceContext: SurfaceContext,
  emphasis: TextEmphasis,
  state?: ForegroundState
) {
  return fg(
    createForegroundCoordinate({ family, profile, theme, surfaceContext, emphasis, state })
  );
}

function parentStateForegroundReference(
  family: ButtonForegroundFamily,
  profile: ForegroundProfileName,
  theme: ButtonRecipeTheme,
  surfaceContext: SurfaceContext,
  emphasis: TextEmphasis,
  state: ForegroundState
) {
  return fg.parentState(
    createForegroundCoordinate({ family, profile, theme, surfaceContext, emphasis, state })
  );
}

type CreateFluent2MicrosoftButtonSchemaArgs = {
  c: Fluent2MicrosoftColorResolver;
};

const BUTTON_HIGH_FOREGROUND_POLARITIES = {
  light: {
    'button.primary': 'light',
    'button.neutral': 'light',
    'button.destructive': 'light',
    'button.positive': 'light'
  },
  dark: {
    'button.primary': 'light',
    'button.neutral': 'dark',
    'button.destructive': 'light',
    'button.positive': 'light'
  },
  darker: {
    'button.primary': 'light',
    'button.neutral': 'dark',
    'button.destructive': 'light',
    'button.positive': 'light'
  }
} as const satisfies Record<ButtonRecipeTheme, Record<ButtonColorRole, 'light' | 'dark'>>;

const BUTTON_DIVIDER_LOCATORS = {
  dark: familyReferenceColor('subtle', 16),
  darker: familyReferenceColor('subtle', 7)
} as const;

const BUTTON_BORDER_WIDTH = {
  's:sm:1': 1,
  's:md:1': 1,
  's:lg:1': 1,
  's:lg:2': 1
} as const;

const BUTTON_SHARED_RADII = { rounded: 4, square: 0 } as const;

const BUTTON_INDICATOR_SCALES = {
  boxWidth: { 's:sm:1': 24, 's:md:1': 30, 's:lg:1': 36, 's:lg:2': 36 },
  boxHeight: 2,
  marginTop: 2,
  marginBottom: 2,
  marginLeft: 2,
  marginRight: 2,
  borderRadius: { rounded: 2, pill: 2, square: 0 }
} as const;

export function createFluent2MicrosoftButtonSchema({
  c
}: CreateFluent2MicrosoftButtonSchemaArgs): ButtonComponent {
  const toThemeShortcut = (theme: FluentButtonFormulaScale): ThemeShortcut =>
    theme === 'light' ? 'l' : 'd';
  const createPresetFamily = (role: ButtonColorRole): FluentButtonTonalFamily => ({
    resolve: (theme, locator) =>
      c.resolve('default', toThemeShortcut(theme), bindPresetColorRole(role, locator))
  });
  const families = {
    'button.primary': createPresetFamily('button.primary'),
    'button.neutral': createPresetFamily('button.neutral'),
    'button.destructive': createPresetFamily('button.destructive'),
    'button.positive': createPresetFamily('button.positive')
  } satisfies Record<ButtonColorRole, FluentButtonTonalFamily>;
  const neutralButtonFamily = families['button.neutral'];
  const neutralSurfaceColor = (
    theme: FluentButtonFormulaScale,
    locator: Fluent2MicrosoftFamilyColorLocator
  ) => c.resolve('default', toThemeShortcut(theme), bindPresetColorRole('neutral', locator));
  const onVividCanonicalSurface = families['button.primary'].resolve(
    'light',
    familyReferenceColor('vivid')
  );

  const createButtonIntent = (theme: ButtonRecipeTheme, role: ButtonColorRole) => {
    const recipe = FLUENT_BUTTON_DEFAULT_TONAL_RECIPE[theme];
    return createFluentButtonOnSubtleIntent({
      theme,
      neutralControlBottom:
        theme === 'dark' || (role === 'button.neutral' && theme === 'light')
          ? createNeutralControlRecipe(c, theme, false).bottom
          : undefined,
      family: families[role],
      tintDarkMedium: role !== 'button.neutral',
      lightenHighInteraction: theme === 'light' && role === 'button.neutral',
      neutralButtonFamily,
      neutralSurfaceColor,
      lowSurface: c.resolve(
        'default',
        toThemeShortcut(recipe.scale),
        exactColor(
          'card.neutral',
          theme === 'light' ? 1 : theme === 'dark' ? 6 : 2,
          'component.card'
        )
      ),
      highForeground: neutralButtonFamily.resolve(
        recipe.scale,
        absoluteCap(primitive('black', 'v1'), BUTTON_HIGH_FOREGROUND_POLARITIES[theme][role])
      )
    });
  };

  const createOnVividButtonIntent = (theme: ButtonRecipeTheme, role: ButtonColorRole) => {
    const palette = createFluentButtonOnVividIntent({
      theme,
      neutralControlBottom:
        role === 'button.neutral' && theme !== 'darker'
          ? createNeutralControlRecipe(c, theme, true).bottom
          : undefined,
      family: families[role],
      neutralButtonFamily,
      canonicalSurface: onVividCanonicalSurface,
      lightBaseSurface: c.resolve('default', 'l', exactColor('card.primary', 55, 'component.card'))
    });
    if (theme === 'light' || role !== 'button.primary') return palette;
    const complementary = c.resolve('default', 'd', referenceColor('button.primary.v2', 'vivid'));
    return {
      ...palette,
      boxColor: {
        ...palette.boxColor,
        medium: {
          ...(palette.boxColor.medium as Record<string, unknown>),
          pressed: complementary,
          selected: {
            rest: complementary,
            // The base Hover surface must not weaken persistent complementary selection.
            hover: complementary
          }
        }
      }
    };
  };

  const onSubtleButtonIntentPalettes = {
    light: {
      primary: createButtonIntent('light', 'button.primary'),
      neutral: createButtonIntent('light', 'button.neutral'),
      destructive: createButtonIntent('light', 'button.destructive'),
      positive: createButtonIntent('light', 'button.positive')
    },
    dark: {
      primary: createButtonIntent('dark', 'button.primary'),
      neutral: createButtonIntent('dark', 'button.neutral'),
      destructive: createButtonIntent('dark', 'button.destructive'),
      positive: createButtonIntent('dark', 'button.positive')
    },
    darker: {
      primary: createButtonIntent('darker', 'button.primary'),
      neutral: createButtonIntent('darker', 'button.neutral'),
      destructive: createButtonIntent('darker', 'button.destructive'),
      positive: createButtonIntent('darker', 'button.positive')
    }
  };

  const createOnVividThemeIntentPalettes = (theme: ButtonRecipeTheme) => ({
    primary: createOnVividButtonIntent(theme, 'button.primary'),
    neutral: createOnVividButtonIntent(theme, 'button.neutral'),
    destructive: createOnVividButtonIntent(theme, 'button.destructive'),
    positive: createOnVividButtonIntent(theme, 'button.positive')
  });

  const onVividButtonIntentPalettes = {
    light: createOnVividThemeIntentPalettes('light'),
    dark: createOnVividThemeIntentPalettes('dark'),
    darker: createOnVividThemeIntentPalettes('darker')
  };

  const createBoxAndBorderContextPalettes = (theme: ButtonRecipeTheme) => ({
    onSubtle: {
      standard: {
        borderBottomColor: {
          primary: onSubtleButtonIntentPalettes[theme].primary.borderBottomColor,
          neutral: onSubtleButtonIntentPalettes[theme].neutral.borderBottomColor,
          destructive: onSubtleButtonIntentPalettes[theme].destructive.borderBottomColor,
          positive: onSubtleButtonIntentPalettes[theme].positive.borderBottomColor
        },
        boxColor: {
          primary: onSubtleButtonIntentPalettes[theme].primary.boxColor,
          neutral: onSubtleButtonIntentPalettes[theme].neutral.boxColor,
          destructive: onSubtleButtonIntentPalettes[theme].destructive.boxColor,
          positive: onSubtleButtonIntentPalettes[theme].positive.boxColor
        },
        borderColor: {
          primary: onSubtleButtonIntentPalettes[theme].primary.borderColor,
          neutral: onSubtleButtonIntentPalettes[theme].neutral.borderColor,
          destructive: onSubtleButtonIntentPalettes[theme].destructive.borderColor,
          positive: onSubtleButtonIntentPalettes[theme].positive.borderColor
        }
      }
    },
    onVivid: {
      standard: {
        borderBottomColor: {
          primary: onVividButtonIntentPalettes[theme].primary.borderBottomColor,
          neutral: onVividButtonIntentPalettes[theme].neutral.borderBottomColor,
          destructive: onVividButtonIntentPalettes[theme].destructive.borderBottomColor,
          positive: onVividButtonIntentPalettes[theme].positive.borderBottomColor
        },
        boxColor: {
          primary: onVividButtonIntentPalettes[theme].primary.boxColor,
          neutral: onVividButtonIntentPalettes[theme].neutral.boxColor,
          destructive: onVividButtonIntentPalettes[theme].destructive.boxColor,
          positive: onVividButtonIntentPalettes[theme].positive.boxColor
        },
        borderColor: {
          primary: onVividButtonIntentPalettes[theme].primary.borderColor,
          neutral: onVividButtonIntentPalettes[theme].neutral.borderColor,
          destructive: onVividButtonIntentPalettes[theme].destructive.borderColor,
          positive: onVividButtonIntentPalettes[theme].positive.borderColor
        }
      }
    }
  });

  const createOnSubtleTextIntent = (theme: ButtonRecipeTheme, intent: ButtonIntent) => {
    const family = BUTTON_FOREGROUND_FAMILY[intent];
    const high =
      intent === 'neutral' && theme !== 'light'
        ? {
            family: 'neutral' as const,
            profile: 'standard' as const,
            theme: 'light' as const,
            surfaceContext: 'onSubtle' as const,
            emphasis: 'high' as const
          }
        : {
            family: 'neutral' as const,
            profile: 'standard' as const,
            theme: 'light' as const,
            surfaceContext: 'onVivid' as const,
            emphasis: 'high' as const
          };
    const lower =
      intent === 'neutral'
        ? {
            family,
            profile: 'standard' as const,
            theme,
            surfaceContext: 'onSubtle' as const,
            emphasis: 'medium' as const
          }
        : {
            family,
            profile: 'deep' as const,
            theme,
            surfaceContext: 'onSubtle' as const,
            emphasis: 'high' as const
          };
    const disabled = {
      family: 'neutral' as const,
      profile: 'standard' as const,
      theme,
      surfaceContext: 'onSubtle' as const,
      emphasis: 'medium' as const
    };
    const lowestDisabled = { ...disabled, emphasis: 'lowest' as const };
    const direct = (coordinate: typeof high | typeof lower) =>
      foregroundReference(
        coordinate.family,
        coordinate.profile,
        coordinate.theme,
        coordinate.surfaceContext,
        coordinate.emphasis
      );
    const parent = (
      coordinate: typeof high | typeof lower | typeof disabled | typeof lowestDisabled,
      state: ForegroundState
    ) =>
      parentStateForegroundReference(
        coordinate.family,
        coordinate.profile,
        coordinate.theme,
        coordinate.surfaceContext,
        coordinate.emphasis,
        state
      );
    // Medium Neutral ink falls below 4.5:1 on the shared active Light fill.
    const activeNeutral =
      theme === 'light' && intent === 'neutral'
        ? fg.parentState('neutral.standard.light.onSubtle.high.rest')
        : undefined;
    const lowerStates = {
      rest: direct(lower),
      ...(activeNeutral ? { pressed: activeNeutral, selected: { rest: activeNeutral } } : {}),
      pending: parent(lower, 'pending'),
      disabled: parent(disabled, 'disabled')
    };

    // The Medium overlay can sit on a brand Card even when it publishes onSubtle.
    const darkMediumInk =
      family === 'neutral'
        ? 'neutral.standard.dark.onSubtle.high'
        : (`${family}.deep.dark.onVivid.high` as const);

    return {
      high: {
        rest: direct(high),
        pending: parent(high, 'pending'),
        disabled: parent(disabled, 'disabled'),
        selected: { rest: parent(high, 'pressed') }
      },
      medium:
        theme === 'dark'
          ? {
              rest: fg(darkMediumInk),
              pending: fg.parentState(`${darkMediumInk}.pending`),
              disabled: lowerStates.disabled
            }
          : lowerStates,
      low: {
        ...lowerStates,
        disabled: theme === 'light' ? parent(lowestDisabled, 'disabled') : lowerStates.disabled,
        ...(theme !== 'light' && intent !== 'neutral'
          ? {
              // The dark Pressed fill needs the brighter existing Standard foreground.
              pressed: parentStateForegroundReference(
                family,
                'standard',
                theme,
                'onSubtle',
                'high',
                'rest'
              ),
              selected: {
                rest: parentStateForegroundReference(
                  family,
                  'standard',
                  theme,
                  'onSubtle',
                  'high',
                  'rest'
                )
              }
            }
          : {})
      },
      lowest: {
        ...lowerStates,
        disabled: parent(lowestDisabled, 'disabled')
      }
    };
  };

  const createOnVividTextIntent = (theme: ButtonRecipeTheme, intent: ButtonIntent) => {
    const family = BUTTON_FOREGROUND_FAMILY[intent];
    const high = {
      family,
      profile: 'standard' as const,
      theme: 'light' as const,
      surfaceContext: 'onSubtle' as const,
      emphasis: 'high' as const
    };
    const lower = {
      family,
      profile: intent === 'neutral' ? ('standard' as const) : ('deep' as const),
      theme: 'light' as const,
      surfaceContext: 'onVivid' as const,
      emphasis: 'high' as const
    };
    const disabled = {
      family: 'neutral' as const,
      profile: 'standard' as const,
      theme: 'light' as const,
      surfaceContext: 'onVivid' as const,
      emphasis: 'high' as const
    };
    const direct = (coordinate: typeof high | typeof lower) =>
      foregroundReference(
        coordinate.family,
        coordinate.profile,
        coordinate.theme,
        coordinate.surfaceContext,
        coordinate.emphasis
      );
    const parent = (
      coordinate: typeof high | typeof lower | typeof disabled,
      state: ForegroundState
    ) =>
      parentStateForegroundReference(
        coordinate.family,
        coordinate.profile,
        coordinate.theme,
        coordinate.surfaceContext,
        coordinate.emphasis,
        state
      );
    const lowerStates = {
      rest: direct(lower),
      pending: parent(lower, 'pending'),
      disabled: parent(disabled, 'disabled')
    };

    const inverseStates = {
      rest: foregroundReference('neutral', 'standard', 'light', 'onVivid', 'high'),
      pending: parentStateForegroundReference(
        'neutral',
        'standard',
        'light',
        'onVivid',
        'high',
        'pending'
      ),
      disabled: parent(disabled, 'disabled')
    };

    const lowestCoordinate =
      theme === 'light'
        ? (`${family}.standard.light.onVivid.alternative.high` as const)
        : (`${family}.standard.${theme}.onVivid.high` as const);
    const lowestStates =
      intent === 'neutral'
        ? inverseStates
        : {
            rest: fg(lowestCoordinate),
            pending: fg.parentState(`${lowestCoordinate}.pending`),
            disabled: parent(disabled, 'disabled')
          };

    const shareLightForeground = theme === 'light' && intent !== 'neutral';

    return {
      high: {
        rest: direct(high),
        hover: parent(high, 'hover'),
        pressed: parent(high, 'pressed'),
        pending: parent(high, 'pending'),
        disabled: parent(disabled, 'disabled'),
        selected: { rest: parent(high, 'pressed') }
      },
      medium: {
        ...(shareLightForeground ? lowestStates : lowerStates),
        rest: lowestStates.rest,
        ...(theme !== 'light' && intent === 'primary'
          ? {
              pressed: parent({ ...high, family: 'neutral' }, 'rest'),
              selected: { rest: parent({ ...high, family: 'neutral' }, 'rest') }
            }
          : {})
      },
      low: shareLightForeground ? lowestStates : { ...inverseStates, rest: lowestStates.rest },
      lowest:
        theme === 'dark' && intent === 'primary'
          ? {
              ...lowestStates,
              rest: fg('blue.deep.dark.onVivid.alternative.high'),
              pending: fg.parentState('blue.deep.dark.onVivid.alternative.high.pending')
            }
          : lowestStates
    };
  };

  const createTextContextPalettes = (theme: ButtonRecipeTheme) => ({
    onSubtle: {
      standard: {
        textColor: Object.fromEntries(
          (Object.keys(BUTTON_FOREGROUND_FAMILY) as ButtonIntent[]).map((intent) => [
            intent,
            createOnSubtleTextIntent(theme, intent)
          ])
        )
      }
    },
    onVivid: {
      standard: {
        textColor: Object.fromEntries(
          (Object.keys(BUTTON_FOREGROUND_FAMILY) as ButtonIntent[]).map((intent) => [
            intent,
            createOnVividTextIntent(theme, intent)
          ])
        )
      }
    }
  });

  const createIconTextContextPalettes = (theme: ButtonRecipeTheme) => {
    const textPalettes = createTextContextPalettes(theme);

    return {
      onSubtle: {
        standard: {
          textColor: omitFluentButtonPendingTextState(textPalettes.onSubtle.standard.textColor)
        }
      },
      onVivid: {
        standard: {
          textColor: omitFluentButtonPendingTextState(textPalettes.onVivid.standard.textColor)
        }
      }
    };
  };

  const createIconRegionContextPalettes = (theme: ButtonRecipeTheme) => {
    const createContext = () => ({
      boxColor: {
        neutral: {
          medium: {
            rest: neutralButtonFamily.resolve(
              FLUENT_BUTTON_DEFAULT_TONAL_RECIPE[theme].scale,
              absoluteCap(primitive('black', 'v1'), 'light')
            )
          }
        }
      },
      textColor: {
        neutral: {
          medium: {
            rest: foregroundReference('neutral', 'standard', 'light', 'onSubtle', 'high')
          }
        }
      }
    });

    return {
      onSubtle: { standard: createContext() },
      onVivid: { standard: createContext() }
    };
  };

  const createDividerContextPalettes = (theme: ButtonRecipeTheme) => {
    if (theme === 'light') {
      const divider = (
        palettes: typeof onSubtleButtonIntentPalettes.light,
        neutral?: SolidColor
      ) => ({
        standard: {
          boxColor: Object.fromEntries(
            Object.entries(palettes).map(([intent, paint]) => {
              const rest =
                intent === 'neutral' && neutral
                  ? neutral
                  : (paint.borderBottomColor.low as { rest: SolidColor }).rest;
              return [
                intent,
                { high: { rest }, medium: { rest }, low: { rest }, lowest: { rest } }
              ];
            })
          )
        }
      });
      return {
        // The neutral seam stays opaque as adjacent Button backgrounds change.
        onSubtle: divider(
          onSubtleButtonIntentPalettes.light,
          c.resolve('default', 'l', exactColor('textField.neutral', 12, 'component.text-field'))
        ),
        onVivid: divider(onVividButtonIntentPalettes.light)
      };
    }
    const rest = neutralSurfaceColor(
      FLUENT_BUTTON_DEFAULT_TONAL_RECIPE[theme].scale,
      BUTTON_DIVIDER_LOCATORS[theme]
    );
    const createContext = () => ({
      boxColor: {
        neutral: {
          medium: { rest }
        }
      }
    });

    return {
      onSubtle: { standard: createContext() },
      onVivid: { standard: createContext() }
    };
  };

  const createIndicatorPalettes = (placement: ButtonIndicatorPlacement) => {
    const indicatorColor = (
      theme: ButtonRecipeTheme,
      context: SurfaceContext,
      intent: ButtonIntent,
      emphasis: 'high' | 'medium' | 'low' | 'lowest'
    ) => {
      if (context === 'onVivid') {
        if (placement === 'outside') {
          return parentStateForegroundReference(
            'neutral',
            'standard',
            theme,
            'onVivid',
            'high',
            'rest'
          );
        }
        if (theme !== 'light' && intent === 'primary' && emphasis === 'medium') {
          return parentStateForegroundReference(
            'neutral',
            'standard',
            'light',
            'onSubtle',
            'high',
            'rest'
          );
        }
        return parentStateForegroundReference(
          'blue',
          emphasis === 'high' ? 'standard' : 'deep',
          'light',
          emphasis === 'high' ? 'onSubtle' : 'onVivid',
          'high',
          'rest'
        );
      }

      if (placement === 'inside' && emphasis === 'high') {
        if (intent === 'neutral' && theme === 'dark') {
          return { ref: c.resolve('default', 'd', absoluteCap(primitive('black', 'v1'), 'dark')) };
        }
        return intent === 'neutral' && theme === 'darker'
          ? parentStateForegroundReference('blue', 'deep', 'light', 'onSubtle', 'high', 'rest')
          : parentStateForegroundReference(
              'neutral',
              'standard',
              'light',
              'onVivid',
              'high',
              'rest'
            );
      }

      return parentStateForegroundReference('blue', 'standard', theme, 'onSubtle', 'high', 'rest');
    };

    return {
      default: Object.fromEntries(
        (['light', 'dark', 'darker'] as const).map((theme) => [
          theme,
          Object.fromEntries(
            (['onSubtle', 'onVivid'] as const).map((context) => [
              context,
              {
                standard: {
                  boxColor: Object.fromEntries(
                    (Object.keys(BUTTON_FOREGROUND_FAMILY) as ButtonIntent[]).map((intent) => [
                      intent,
                      Object.fromEntries(
                        (['high', 'medium', 'low', 'lowest'] as const).map((emphasis) => [
                          emphasis,
                          {
                            selected: {
                              rest: indicatorColor(theme, context, intent, emphasis)
                            }
                          }
                        ])
                      )
                    ])
                  )
                }
              }
            ])
          )
        ])
      )
    };
  };

  const standard: ButtonComponent = {
    contentSurfaceContext: {
      derive: { element: 'e1', property: 'boxColor' }
    },
    options: {
      density: { compact: 's:md:1', spacious: 's:lg:1' },
      groupDivider: true,
      disclosureDivider: false,
      iconLayout: 'inline',
      iconPlacement: 'leading',
      iconSurfaceCorners: 'edge',
      iconTreatment: 'plain',
      indicatorPlacement: 'inside',
      selectionEmphasis: 'lowest'
    },
    effects: {
      shadow: {
        e1: {
          kind: 'outer',
          states: {
            rest: 's:sm:1',
            hover: 's:md:1',
            pressed: false,
            pending: false,
            disabled: false
          }
        }
      }
    },
    elements: {
      e1: {
        name: 'button',
        decorations: {
          borderStyle: 'solid'
        },
        scales: {
          _boxHeight: {
            's:sm:1': 24,
            's:md:1': 32,
            's:lg:1': 40,
            's:lg:2': 48
          },
          paddingTop: {
            's:sm:1': 4,
            's:md:1': 6,
            's:lg:1': 9,
            's:lg:2': 13
          },
          paddingBottom: {
            's:sm:1': 4,
            's:md:1': 6,
            's:lg:1': 9,
            's:lg:2': 13
          },
          paddingLeft: {
            's:sm:1': 8,
            's:md:1': 12,
            's:lg:1': 16,
            's:lg:2': 20
          },
          paddingRight: {
            's:sm:1': 8,
            's:md:1': 12,
            's:lg:1': 16,
            's:lg:2': 20
          },
          borderWidth: BUTTON_BORDER_WIDTH,
          borderRadius: {
            ...BUTTON_SHARED_RADII,
            pill: { 's:sm:1': 12, 's:md:1': 16, 's:lg:1': 20, 's:lg:2': 24 }
          }
        },
        palettes: {
          default: {
            light: createBoxAndBorderContextPalettes('light'),
            dark: createBoxAndBorderContextPalettes('dark'),
            darker: createBoxAndBorderContextPalettes('darker')
          }
        }
      },
      e2: {
        name: 'button-text',
        typography: {
          's:sm:1': 'caption-medium',
          's:md:1': 'body-medium-strong',
          's:lg:1': 'label-large',
          's:lg:2': 'label-large'
        },
        palettes: {
          default: {
            light: createTextContextPalettes('light'),
            dark: createTextContextPalettes('dark'),
            darker: createTextContextPalettes('darker')
          }
        }
      },
      e3: {
        name: 'button-icon',
        iconSize: {
          's:sm:1': 's:sm:1',
          's:md:1': 's:md:1',
          's:lg:1': 's:lg:1',
          's:lg:2': 's:lg:1'
        },
        palettes: {
          default: {
            light: createIconTextContextPalettes('light'),
            dark: createIconTextContextPalettes('dark'),
            darker: createIconTextContextPalettes('darker')
          }
        },
        scales: {
          paddingRight: {
            's:sm:1': 4,
            's:md:1': 6,
            's:lg:1': 6,
            's:lg:2': 6
          }
        }
      },
      e4: {
        name: 'button-icon-region',
        palettes: {
          default: {
            light: createIconRegionContextPalettes('light'),
            dark: createIconRegionContextPalettes('dark'),
            darker: createIconRegionContextPalettes('darker')
          }
        },
        scales: {
          paddingLeft: {
            's:sm:1': 8,
            's:md:1': 14,
            's:lg:1': 18,
            's:lg:2': 18
          },
          paddingRight: {
            's:sm:1': 8,
            's:md:1': 14,
            's:lg:1': 18,
            's:lg:2': 18
          }
        }
      },
      e5: {
        name: 'button-disclosure',
        iconSize: {
          's:sm:1': 's:sm:1',
          's:md:1': 's:sm:1',
          's:lg:1': 's:sm:1',
          's:lg:2': 's:sm:1'
        },
        scales: {
          paddingRight: {
            's:sm:1': 3,
            's:md:1': 4,
            's:lg:1': 4,
            's:lg:2': 4
          }
        }
      },
      e6: {
        name: 'button-divider',
        scales: {
          boxWidth: {
            's:sm:1': 1,
            's:md:1': 1,
            's:lg:1': 1,
            's:lg:2': 1
          },
          boxHeight: {
            's:sm:1': 20,
            's:md:1': 20,
            's:lg:1': 24,
            's:lg:2': 24
          }
        },
        palettes: {
          default: {
            light: createDividerContextPalettes('light'),
            dark: createDividerContextPalettes('dark'),
            darker: createDividerContextPalettes('darker')
          }
        }
      },
      e7: {
        name: 'button-badge-relation',
        scales: {
          paddingLeft: {
            's:sm:1': 4,
            's:md:1': 6,
            's:lg:1': 6,
            's:lg:2': 6
          },
          paddingRight: {
            's:sm:1': 4,
            's:md:1': 6,
            's:lg:1': 6,
            's:lg:2': 6
          }
        }
      },
      e8: {
        name: 'button-stacked',
        scales: {
          _boxHeight: {
            's:sm:1': 46,
            's:md:1': 54,
            's:lg:1': 68,
            's:lg:2': 80
          },
          paddingTop: {
            's:sm:1': 4,
            's:md:1': 6,
            's:lg:1': 8,
            's:lg:2': 12
          },
          paddingBottom: {
            's:sm:1': 4,
            's:md:1': 6,
            's:lg:1': 8,
            's:lg:2': 12
          },
          paddingLeft: {
            's:sm:1': 8,
            's:md:1': 12,
            's:lg:1': 16,
            's:lg:2': 20
          },
          paddingRight: {
            's:sm:1': 8,
            's:md:1': 12,
            's:lg:1': 16,
            's:lg:2': 20
          },
          borderWidth: BUTTON_BORDER_WIDTH,
          borderRadius: BUTTON_SHARED_RADII
        }
      },
      e9: {
        name: 'button-stacked-text',
        typography: {
          's:sm:1': 'caption-small',
          's:md:1': 'caption-small',
          's:lg:1': 'body-medium',
          's:lg:2': 'body-medium'
        },
        scales: {
          marginTop: {
            's:sm:1': 4,
            's:md:1': 4,
            's:lg:1': 4,
            's:lg:2': 4
          }
        }
      },
      e10: {
        name: 'button-stacked-icon',
        iconSize: {
          's:sm:1': 's:md:1',
          's:md:1': 's:lg:1',
          's:lg:1': 's:lg:2',
          's:lg:2': 's:lg:3'
        }
      },
      e11: {
        name: 'button-indicator',
        scales: BUTTON_INDICATOR_SCALES,
        palettes: createIndicatorPalettes('inside')
      },
      e12: {
        name: 'button-indicator-outside',
        scales: BUTTON_INDICATOR_SCALES,
        palettes: createIndicatorPalettes('outside')
      }
    }
  };
  return createFluentButtonAlternativeColors(standard, c);
}
