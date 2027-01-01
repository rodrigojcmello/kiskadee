import type {
  AccordionOptions,
  ActivationFeedbackEffectSchema,
  ActivationFeedbackSetting,
  BottomSheetCenteredIcons,
  BottomSheetInitialHeight,
  BottomSheetItemLayout,
  BottomSheetPageTransition,
  BottomSheetSwipeBehavior,
  ButtonIconLayout,
  ButtonIconPlacement,
  ButtonIconSurfaceCorners,
  ButtonIconTreatment,
  ButtonIndicatorPlacement,
  ButtonSelectionEmphasis,
  ComponentClassNameMapJSON,
  ContentSurfaceContextMap,
  ControlCursor,
  Density,
  DensityScaleMapJSON,
  DropdownOptions,
  GlobalClassNameMapJSON,
  RadiusMode,
  ResolvedDropdownPresenceEffect,
  SchemaFonts,
  SchemaIconSizes,
  SchemaIcons,
  SchemaInteraction,
  SelectMode,
  ShadowEffectSchema,
  ShadowGlobalEffectSchema,
  SliderEdgeLabelAlignment,
  SliderEdgeLabelPlacement,
  SliderEdgeMarks,
  SliderFillOrigin,
  SliderFillOriginMark,
  SliderMarkLabelPlacement,
  SliderMarkPlacement,
  SliderMarks,
  SliderMode,
  SliderSnapAnimation,
  SliderThumbCrossing,
  SliderThumbEdge,
  SliderThumbStepBehavior,
  SliderValueAnimation,
  SliderValueDisplay,
  SliderValueSummaryPlacement,
  SliderVariant,
  SwitchActivationMotion,
  SwitchControlTextVisibility,
  SwitchMode,
  SwitchVariant,
  SystemButtonIntentValue,
  TabsBridgeLowerCurve,
  TabsIndicatorPosition,
  TabsIndicatorShape,
  TabsIndicatorWidth,
  TabsTabWidth,
  TabsVariant,
  TextFieldFocusRingColorSource,
  TextFieldLabelOffsetByRadius,
  TextFieldLabelPlacement,
  TextFieldMode,
  TextFieldModeByVariant,
  TextFieldVariant,
  TextOptions,
  ThemeMode
} from '@kiskadee/core';
import type { InteractionProfile } from '@kiskadee/runtime/platform';
import { createContext, useContext } from 'react';
import type { BrandPackLoader, LoadedBrandPackResources } from './BrandPackContext.tsx';

export type ComponentClassMapScope =
  | { kind: 'core' }
  | { kind: 'palette'; segment: string; theme: ThemeMode };

export type KiskadeeInteractionEnvironment = {
  profile?: InteractionProfile;
  /** @deprecated Use profile instead. An explicit profile takes precedence. */
  isLikelyTouch?: boolean;
};

export type KiskadeeLayoutEnvironment = {
  isCompactViewport?: boolean;
};

export type KiskadeeGlobalArtifact = {
  density?: DensityScaleMapJSON;
  interaction?: SchemaInteraction;
  fonts?: SchemaFonts;
  iconSizes?: SchemaIconSizes;
  icons?: SchemaIcons;
  radius?: RadiusMode;
  effects?: {
    activationFeedback?: ActivationFeedbackEffectSchema;
    shadow?: ShadowGlobalEffectSchema;
  };
};

export type KiskadeeComponentConfigs = {
  accordion?: {
    options?: AccordionOptions;
  };
  badge?: {
    effects?: {
      shadow?: ShadowEffectSchema;
    };
  };
  bottomSheet?: {
    options?: {
      initialHeight?: BottomSheetInitialHeight;
      swipeBehavior?: BottomSheetSwipeBehavior;
      pageTransition?: BottomSheetPageTransition;
      itemLayout?: BottomSheetItemLayout;
      centeredIcons?: BottomSheetCenteredIcons;
      groupSeparators?: boolean;
    };
    effects?: {
      shadow?: ShadowEffectSchema;
    };
  };
  button?: {
    contentSurfaceContext?: ContentSurfaceContextMap;
    options?: {
      iconLayout?: ButtonIconLayout;
      iconPlacement?: ButtonIconPlacement;
      iconSurfaceCorners?: ButtonIconSurfaceCorners;
      iconTreatment?: ButtonIconTreatment;
      groupDivider?: boolean;
      disclosureDivider?: boolean;
      indicatorPlacement?: ButtonIndicatorPlacement;
      selectionEmphasis?: ButtonSelectionEmphasis;
      selectionIntent?: SystemButtonIntentValue;
    };
    effects?: {
      activationFeedback?: ActivationFeedbackSetting;
      shadow?: ShadowEffectSchema;
    };
  };
  card?: {
    contentSurfaceContext?: ContentSurfaceContextMap;
    effects?: {
      shadow?: ShadowEffectSchema;
    };
  };
  container?: {
    contentSurfaceContext?: ContentSurfaceContextMap;
  };
  chip?: {
    contentSurfaceContext?: ContentSurfaceContextMap;
  };
  dropdown?: {
    options?: DropdownOptions;
    effects?: {
      presence?: ResolvedDropdownPresenceEffect;
    };
  };
  slider?: {
    effects?: {
      activationFeedback?: ActivationFeedbackSetting;
    };
    options?: {
      variant?: SliderVariant;
      valueDisplay?: SliderValueDisplay;
      valueSummaryPlacement?: SliderValueSummaryPlacement;
      valueAnimation?: SliderValueAnimation;
      snapAnimation?: SliderSnapAnimation;
      thumbStepBehavior?: SliderThumbStepBehavior;
      thumbCrossing?: SliderThumbCrossing;
      marks?: SliderMarks;
      markInterval?: number;
      edgeMarks?: SliderEdgeMarks;
      markPlacement?: SliderMarkPlacement;
      markLabelPlacement?: SliderMarkLabelPlacement;
      edgeLabelPlacement?: SliderEdgeLabelPlacement;
      edgeLabelAlignment?: SliderEdgeLabelAlignment;
      thumbEdge?: SliderThumbEdge;
      fillOrigin?: SliderFillOrigin;
      fillOriginMark?: SliderFillOriginMark;
    };
    variants?: {
      standard?: {
        options?: {
          mode?: SliderMode;
        };
      };
    };
  };
  select?: {
    options?: { variant?: 'standard'; mode?: SelectMode; focusIndicator?: 'underline' | 'outline' };
    modes?: SelectMode[];
  };
  text?: {
    options?: TextOptions;
    classMap?: GlobalClassNameMapJSON['text'];
  };
  textField?: {
    options?: {
      variant?: TextFieldVariant;
      mode?: TextFieldMode;
      focusRingColorSource?: TextFieldFocusRingColorSource;
    };
    variants?: {
      [TVariant in TextFieldVariant]?: {
        options?: {
          focusRingColorSource?: TextFieldFocusRingColorSource;
        } & (TVariant extends 'standard' ? { labelPlacement?: TextFieldLabelPlacement } : unknown);
        modes?: {
          [TMode in TextFieldModeByVariant[TVariant]]?: {
            contentSurfaceContext?: ContentSurfaceContextMap;
            contentRegionSurfaceContext?: ContentSurfaceContextMap;
            options?: {
              labelOffset?: TextFieldLabelOffsetByRadius;
              focusRingColorSource?: TextFieldFocusRingColorSource;
            };
          };
        };
      };
    };
  };
  tabs?: {
    options?: {
      variant?: TabsVariant;
      indicatorPosition?: TabsIndicatorPosition;
      indicatorShape?: TabsIndicatorShape;
      indicatorWidth?: TabsIndicatorWidth;
      tabWidth?: TabsTabWidth;
      separator?: boolean;
      lowerCurve?: TabsBridgeLowerCurve;
    };
  };
  switch?: {
    options?: {
      variant?: SwitchVariant;
      radius?: RadiusMode;
      activationMotion?: SwitchActivationMotion;
      controlTextVisibility?: SwitchControlTextVisibility;
    };
    effects?: {
      activationFeedback?: ActivationFeedbackSetting;
      thumbShrink?: true;
    };
    variants?: {
      standard?: {
        options?: {
          mode?: SwitchMode;
        };
      };
    };
  };
};

export type KiskadeeContextValue = {
  registerBrandPack?: (
    pack: import('@kiskadee/brands').BrandPackId,
    components: readonly import('./BrandPackContext.tsx').BrandPackComponentName[]
  ) => () => void;
  registerComponent?: (name: string) => () => void;
  componentArtifacts?: Readonly<Record<string, unknown>>;
  density?: Density;
  classesMap: ComponentClassNameMapJSON;
  segment: string;
  theme: ThemeMode;
  setSegment: (value: string) => void;
  setTheme: (value: ThemeMode) => void;

  designSystem: string;
  setDesignSystem: (value: string) => void;
  artifactVersion?: string;
  loadComponentArtifact?: <T>(componentName: string) => Promise<T | undefined>;
  loadComponentClassMap?: <T>(
    componentName: string,
    scope: ComponentClassMapScope
  ) => Promise<T | undefined>;
  /**
   * Resolves optional brand-pack resources. Brand assets are deliberately kept
   * outside the regular preset artifacts and are loaded only by a
   * BrandPackBoundary.
   */
  brandPackLoader?: BrandPackLoader;
  /**
   * Resources already included by an SSR host. Keys must be produced by
   * createBrandPackResourceKey(); the matching stylesheet must already be in
   * the rendered document head.
   */
  preloadedBrandPacks?: Readonly<Record<string, LoadedBrandPackResources>>;
  /** Application preference; overrides the preset for this React subtree, including portals. */
  controlCursor?: ControlCursor;
  interactionEnvironment?: KiskadeeInteractionEnvironment;
  layoutEnvironment?: KiskadeeLayoutEnvironment;
  global?: KiskadeeGlobalArtifact;
};

export const KiskadeeContext = createContext<KiskadeeContextValue | undefined>(undefined);

export function useKiskadee(): KiskadeeContextValue {
  const context = useContext(KiskadeeContext);

  if (!context) {
    throw new Error('useKiskadee must be used within a KiskadeeContext.Provider');
  }

  return context;
}
