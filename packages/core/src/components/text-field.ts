// Intent/state precedence: see ../../docs/definitions/text-field-intents.md.

import type { ContentSurfaceContextMap } from '../content-surface-context.ts';
import type { RadiusMode } from '../schema.ts';
import type { SegmentName } from '../types/colors/colors.types.ts';
import type { BadgeRelationElementStyle } from './badge-relation.zod.ts';
import type {
  TextFieldContentRegionElementStyleFromSchema,
  TextFieldControlElementStyleFromSchema,
  TextFieldFloatingVariantOptionsFromSchema,
  TextFieldFocusRingColorSourceFromSchema,
  TextFieldIconElementStyleFromSchema,
  TextFieldIndicatorElementStyleFromSchema,
  TextFieldInlineLabelElementStyleFromSchema,
  TextFieldInputElementStyleFromSchema,
  TextFieldLabelElementStyleFromSchema,
  TextFieldLabelPlacementSchemaValue,
  TextFieldMessageElementStyleFromSchema,
  TextFieldModeOptionsFromSchema,
  TextFieldOptionsFromSchema,
  TextFieldRootElementStyleFromSchema,
  TextFieldStandardVariantOptionsFromSchema,
  TextFieldTextElementStyleFromSchema
} from './text-field.zod.ts';

/**
 * TextField elements canonical mapping:
 * - e1: root wrapper
 * - e2: label
 * - e3: control shell
 * - e4: input
 * - e5: validation/supporting message
 * - e6: indicator layer
 * - e7: inline label
 * - e8: start/end content region
 * - e9: passive icon
 * - e10: passive text
 * - e11: field Badge.Dot spacing
 */
export type TextFieldElementName =
  | 'e1'
  | 'e2'
  | 'e3'
  | 'e4'
  | 'e5'
  | 'e6'
  | 'e7'
  | 'e8'
  | 'e9'
  | 'e10'
  | 'e11';
export type TextFieldContentEmphasis = 'lowest' | 'medium';
export type TextFieldVariant = 'standard' | 'floating';
export type TextFieldStandardMode = 'outline' | 'underline' | 'borderless';
export type TextFieldFloatingMode = 'notched' | 'inside';
export type TextFieldMode = TextFieldStandardMode | TextFieldFloatingMode;
export type TextFieldValidationStatus = 'error' | 'warning';
export type TextFieldLabelPlacement = TextFieldLabelPlacementSchemaValue;
export type TextFieldModeByVariant = {
  standard: TextFieldStandardMode;
  floating: TextFieldFloatingMode;
};
export type TextFieldLabelOffsetStrategy = 'schema' | 'radius' | 'input-start' | 'none';
export type TextFieldLabelOffsetByRadius = Partial<
  Record<RadiusMode, TextFieldLabelOffsetStrategy>
>;
export type TextFieldFocusRingColorSource = TextFieldFocusRingColorSourceFromSchema;

export type TextFieldOptions = TextFieldOptionsFromSchema;
export type TextFieldModeOptions = TextFieldModeOptionsFromSchema;

/**
 * e1 — root wrapper
 * - component root without schema-owned width
 */
export type TextFieldRootElementStyle = TextFieldRootElementStyleFromSchema;

/**
 * e2 — label
 * - textColor
 * - typography profile by component size / breakpoint
 * - marginBottom for standard spacing
 * - optional marginTop / marginLeft / paddingRight / paddingLeft for floating label geometry
 */
export type TextFieldLabelElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldLabelElementStyleFromSchema<TSegmentName>;

/**
 * e3 — control shell
 * - boxColor / borderColor / optional borderBottomColor
 * - optional textColor.rest for placeholder color
 * - padding, boxHeight, borderWidth, borderRadius
 */
export type TextFieldControlElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldControlElementStyleFromSchema<TSegmentName>;

/**
 * e4 — input text
 * - textColor
 * - typography profile by component size / breakpoint
 * - optional paddingTop for floating inside input positioning
 */
export type TextFieldInputElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldInputElementStyleFromSchema<TSegmentName>;

/**
 * e5 — validation/supporting message
 * - textColor
 * - typography profile by component size / breakpoint
 * - marginTop
 */
export type TextFieldMessageElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldMessageElementStyleFromSchema<TSegmentName>;

/**
 * e6 — indicator layer
 * - boxHeight
 * - boxColor
 *
 * NOTE:
 * This is a visual layer inside the control shell. It is intended for underline/focus treatments
 * that must not compete with input padding or layout geometry.
 */
export type TextFieldIndicatorElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldIndicatorElementStyleFromSchema<TSegmentName>;

/**
 * e7 — inline label
 * - textColor
 * - boxWidth defines the inline label slot width
 * - typography profile by component size / breakpoint
 * - marginBottom / marginTop / marginLeft / paddingRight / paddingLeft
 */
export type TextFieldInlineLabelElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldInlineLabelElementStyleFromSchema<TSegmentName>;

/** e8: paddingLeft is child gap, marginRight input separation, borderWidth separator paint thickness. */
export type TextFieldContentRegionElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldContentRegionElementStyleFromSchema<TSegmentName>;
export type TextFieldIconElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldIconElementStyleFromSchema<TSegmentName>;
export type TextFieldTextElementStyle<TSegmentName extends SegmentName = never> =
  TextFieldTextElementStyleFromSchema<TSegmentName>;

export type TextFieldElements<TSegmentName extends SegmentName = never> = {
  // e1: root wrapper
  e1?: TextFieldRootElementStyle;
  // e2: label
  e2?: TextFieldLabelElementStyle<TSegmentName>;
  // e3: control shell
  e3?: TextFieldControlElementStyle<TSegmentName>;
  // e4: input
  e4?: TextFieldInputElementStyle<TSegmentName>;
  // e5: validation/supporting message
  e5?: TextFieldMessageElementStyle<TSegmentName>;
  // e6: indicator layer
  e6?: TextFieldIndicatorElementStyle<TSegmentName>;
  // e7: inline label
  e7?: TextFieldInlineLabelElementStyle<TSegmentName>;
  e8?: TextFieldContentRegionElementStyle<TSegmentName>;
  e9?: TextFieldIconElementStyle<TSegmentName>;
  e10?: TextFieldTextElementStyle<TSegmentName>;
  e11?: BadgeRelationElementStyle;
};

export type TextFieldVariantConfig = {
  options?: TextFieldOptions;
};

export type TextFieldModeConfig<TSegmentName extends SegmentName = never> = {
  options?: TextFieldModeOptions;
  contentSurfaceContext?: ContentSurfaceContextMap<string, TSegmentName>;
  contentRegionSurfaceContext?: ContentSurfaceContextMap<string, TSegmentName>;
  elements: TextFieldElements<TSegmentName>;
};

export type TextFieldStandardVariantConfig<TSegmentName extends SegmentName = never> = {
  options?: TextFieldStandardVariantOptionsFromSchema;
  modes: Partial<{
    outline: TextFieldModeConfig<TSegmentName>;
    underline: TextFieldModeConfig<TSegmentName>;
    borderless: TextFieldModeConfig<TSegmentName>;
  }>;
};

export type TextFieldFloatingVariantConfig<TSegmentName extends SegmentName = never> = {
  options?: TextFieldFloatingVariantOptionsFromSchema;
  modes: Partial<{
    notched: TextFieldModeConfig<TSegmentName>;
    inside: TextFieldModeConfig<TSegmentName>;
  }>;
};

export type TextFieldVariants<TSegmentName extends SegmentName = never> = Partial<{
  standard: TextFieldStandardVariantConfig<TSegmentName>;
  floating: TextFieldFloatingVariantConfig<TSegmentName>;
}>;
