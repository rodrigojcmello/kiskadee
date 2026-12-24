import { expect, it } from 'vitest';
import { preferredTabsVariant } from './preferred-tabs-variant';

it('honors a published preference and handles incomplete or absent presets', () => {
  const map = { line: { e1: {} }, bridge: { e1: {} } };
  expect(preferredTabsVariant('bridge', map)).toBe('bridge');
  expect(preferredTabsVariant(undefined, map)).toBe('line');
  expect(preferredTabsVariant('line', { box: { e2: {} } })).toBe('box');
  expect(preferredTabsVariant('dot', undefined)).toBeUndefined();
  expect(preferredTabsVariant(undefined, {})).toBeUndefined();
});
