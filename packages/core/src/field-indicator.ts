/** Form feedback is independent of the persistence lifecycle and the platform default. */
export type FieldValidationStatus = 'error' | 'warning';
export type FieldIndicatorStatus = FieldValidationStatus | 'changed' | 'required';

/** Compare accepted scalar values. Omit the reference while it is unknown. */
export function resolveFieldIndicator<T extends string | number | boolean | null>(field: {
  value: T;
  initialValue?: T;
  required?: boolean;
  validationStatus?: FieldValidationStatus;
  disabled?: boolean;
  readOnly?: boolean;
}): FieldIndicatorStatus | undefined {
  if (field.disabled || field.readOnly) return undefined;
  if (field.validationStatus) return field.validationStatus;
  if (field.initialValue !== undefined && field.value !== field.initialValue) return 'changed';
  return field.required ? 'required' : undefined;
}
