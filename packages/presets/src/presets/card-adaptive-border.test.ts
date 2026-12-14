import {
  isContourReferenceCandidate,
  isDerivedContainerComponent,
  resolveCardSurfaceSource,
  resolveContourReference,
  validateCardComponentContract
} from '@kiskadee/core';
import { describe, expect, it } from 'vitest';
import { schema as carbon } from './carbon-ibm/carbon-ibm.schema.ts';
import { schema as elegant } from './elegant/elegant.schema.ts';
import { schema as fluent } from './fluent-2-microsoft/fluent-2-microsoft.schema.ts';
import { schema as ios } from './ios-27-apple/ios-27-apple.schema.ts';
import { schema as material } from './material-3-google/material-3-google.schema.ts';
import { schema as sandbox } from './sandbox/sandbox.schema.ts';
import { schema as sandbox2 } from './sandbox-2/sandbox-2.schema.ts';
import { schema as sandbox3 } from './sandbox-3/sandbox-3.schema.ts';

describe('Card border policy migration', () => {
  it.each([
    ['Carbon', carbon],
    ['Elegant', elegant],
    ['Fluent', fluent],
    ['iOS 27', ios],
    ['Material', material],
    ['Sandbox', sandbox],
    ['Sandbox 2', sandbox2],
    ['Sandbox 3', sandbox3]
  ] as const)('%s publishes a complete emphasis policy', (_name, schema) => {
    const derived = isDerivedContainerComponent(schema.components.container!);
    const card = derived
      ? schema.components.card
      : resolveCardSurfaceSource(schema).components.card;
    expect(card?.options?.border?.default?.light?.onSubtle).toBeDefined();
    expect(
      validateCardComponentContract(card, 'components.card', {
        contextFromDerivedContainer: derived
      })
    ).toEqual([]);
  });

  it('keeps borderless Rest defaults while exposing an existing visible manual recipe', () => {
    for (const [schema, intent, emphasis] of [
      [carbon, 'primary', 'highest'],
      [ios, 'primary', 'high']
    ] as const) {
      const card = schema.components.card!;
      const policy = card.options!.border.default!.light!.onSubtle![emphasis];
      const rest =
        card.elements.e1!.palettes!.default!.light!.onSubtle!.standard.borderColor![intent]![
          emphasis
        ]!.rest;
      expect(policy).toBe(false);
      const color = isContourReferenceCandidate(rest)
        ? resolveContourReference(rest, 'default', schema.global?.contours)
        : rest;
      expect(color).toMatch(/^#[0-9a-f]{6}(?!00$)(?:[0-9a-f]{2})?$/i);
    }
  });

  it.each([
    sandbox,
    sandbox2,
    sandbox3
  ])('keeps all Sandbox borders visible in every context', (schema) => {
    const policy = schema.components.card!.options!.border.default!;
    for (const theme of ['light', 'dark'] as const)
      for (const context of ['onSubtle', 'onVivid'] as const)
        expect(policy[theme]![context]).toEqual({
          lowest: true,
          low: true,
          medium: true,
          high: true,
          highest: true
        });
  });

  it('shares the vivid Darker Highest decision across both Fluent segments', () => {
    for (const segment of ['default', 'teams'] as const) {
      const darker = fluent.components.card!.options!.border[segment]!.darker!;
      expect(darker.onVivid!.highest).toBe(true);
      expect(darker.onSubtle!.highest).toBe(false);
    }
  });
});
