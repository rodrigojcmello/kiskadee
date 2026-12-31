import { describe, expect, it } from 'vitest';
import { resolveFieldIndicator } from './field-indicator.ts';

describe('form field feedback', () => {
  it('distinguishes an unknown reference from a known empty value in either direction', () => {
    expect(resolveFieldIndicator({ value: 'Air' })).toBeUndefined();
    expect(resolveFieldIndicator({ value: 'Air', initialValue: null })).toBe('changed');
    expect(resolveFieldIndicator({ value: null, initialValue: 'Air' })).toBe('changed');
    expect(resolveFieldIndicator({ value: '', initialValue: 'Curitiba' })).toBe('changed');
    expect(resolveFieldIndicator({ value: '', initialValue: '' })).toBeUndefined();
  });

  it('reveals the underlying state again when higher priority feedback clears', () => {
    const field = { value: 'Road', initialValue: 'Air', required: true };
    for (const validationStatus of ['error', 'warning'] as const) {
      const invalid = { ...field, validationStatus };
      expect(resolveFieldIndicator({ ...invalid, disabled: true })).toBeUndefined();
      expect(resolveFieldIndicator({ ...invalid, readOnly: true })).toBeUndefined();
      expect(resolveFieldIndicator(invalid)).toBe(validationStatus);
    }
    expect(resolveFieldIndicator(field)).toBe('changed');
    expect(resolveFieldIndicator({ ...field, value: 'Air' })).toBe('required');
    expect(resolveFieldIndicator({ required: true, value: '' })).toBe('required');
  });
});
