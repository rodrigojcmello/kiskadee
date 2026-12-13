import { parseForegroundReferenceToken, validateButtonComponentContract } from '@kiskadee/core';
import { describe, expect, it } from 'vitest';
import { schema } from '../fluent-2-microsoft.schema.ts';

const button = schema.components.button!;
const indicator = button.elements.e11!;
const indicatorRecipes = { inside: indicator, outside: button.elements.e12! };
const segments = ['default', 'teams'] as const;
const themes = ['light', 'dark', 'darker'] as const;
const contexts = ['onSubtle', 'onVivid'] as const;
const intents = ['primary', 'neutral', 'destructive', 'positive'] as const;
const emphases = ['high', 'medium', 'low', 'lowest'] as const;
const placements = ['inside', 'outside'] as const;

function resolveForeground(value: unknown, segment: (typeof segments)[number]): string {
  if (typeof value === 'object' && value && 'ref' in value) {
    expect(value.ref).toBe('#000000');
    return value.ref as string;
  }
  expect(value).toEqual({ parentState: expect.stringMatching(/^fg:/) });
  const token = (value as { parentState: string }).parentState;
  const coordinate = parseForegroundReferenceToken(token)!;
  expect(coordinate, token).toBeDefined();
  expect(coordinate.state).toBe('rest');
  expect(['blue', 'neutral']).toContain(coordinate.family);
  return schema.global!.foregrounds!.profiles[coordinate.family]![coordinate.profile]!.palettes[
    segment
  ]![coordinate.theme]![coordinate.surfaceContext]!.standard[coordinate.emphasis][
    coordinate.state
  ] as string;
}

describe('Fluent Button selected indicator', () => {
  it('publishes one shared line geometry without modifying the Button size recipes', () => {
    expect(validateButtonComponentContract(button)).toEqual([]);
    expect(button.options!.indicatorPlacement).toBe('inside');
    expect(button.options!.selectionEmphasis).toBe('lowest');
    expect(button.options).not.toHaveProperty('indicatorScope');
    expect(indicator.scales).toEqual({
      boxWidth: { 's:sm:1': 24, 's:md:1': 30, 's:lg:1': 36, 's:lg:2': 36 },
      boxHeight: 2,
      marginTop: 2,
      marginBottom: 2,
      marginLeft: 2,
      marginRight: 2,
      borderRadius: { rounded: 2, pill: 2, square: 0 }
    });
    expect(indicatorRecipes.outside.scales).toEqual(indicator.scales);
    for (const recipe of Object.values(indicatorRecipes)) {
      expect(recipe).not.toHaveProperty('effects');
      expect(recipe).not.toHaveProperty('placements');
    }
    expect(button.elements.e1!.scales!._boxHeight).toEqual({
      's:sm:1': 24,
      's:md:1': 32,
      's:lg:1': 40,
      's:lg:2': 48
    });
  });

  it('covers both placements and complete segment matrices with only ancestor Selected paint', () => {
    for (const placement of placements) {
      for (const segment of segments) {
        for (const theme of themes) {
          for (const context of contexts) {
            const palette =
              indicatorRecipes[placement].palettes[segment]![theme]![context]!.standard;
            expect(Object.keys(palette)).toEqual(['boxColor']);
            expect(Object.keys(palette.boxColor!).sort()).toEqual([...intents].sort());
            for (const intent of intents) {
              expect(Object.keys(palette.boxColor![intent]!).sort()).toEqual([...emphases].sort());
              for (const emphasis of emphases) {
                const states = palette.boxColor![intent]![emphasis]!;
                expect(Object.keys(states)).toEqual(['selected']);
                expect(Object.keys(states.selected!)).toEqual(['rest']);
                expect(resolveForeground(states.selected!.rest, segment)).toMatch(
                  /^#[a-f0-9]{6}$/i
                );
              }
            }
          }
        }
      }
    }
  });

  it('keeps one brand signal across intents and changes only the necessary host polarity', () => {
    for (const placement of placements) {
      for (const segment of segments) {
        for (const theme of themes) {
          for (const context of contexts) {
            const colors =
              indicatorRecipes[placement].palettes[segment]![theme]![context]!.standard.boxColor!;
            for (const emphasis of emphases) {
              for (const intent of ['destructive', 'positive'] as const) {
                const complementaryHost =
                  placement === 'inside' &&
                  context === 'onVivid' &&
                  emphasis === 'medium' &&
                  theme !== 'light';
                if (complementaryHost) {
                  expect(colors[intent]![emphasis]).not.toEqual(colors.primary![emphasis]);
                } else {
                  expect(colors[intent]![emphasis]).toEqual(colors.primary![emphasis]);
                }
              }
              const hasDifferentNeutralPolarity =
                placement === 'inside' &&
                ((context === 'onSubtle' && emphasis === 'high' && theme !== 'light') ||
                  (context === 'onVivid' && emphasis === 'medium' && theme !== 'light'));
              if (hasDifferentNeutralPolarity) {
                expect(colors.neutral![emphasis]).not.toEqual(colors.primary![emphasis]);
              } else {
                expect(colors.neutral![emphasis]).toEqual(colors.primary![emphasis]);
              }
            }
          }
        }
      }
    }
    const primaryPaint =
      indicatorRecipes.outside.palettes.default!.light!.onSubtle!.standard.boxColor!.primary!.high!
        .selected!.rest;
    expect(resolveForeground(primaryPaint, 'default')).not.toBe(
      resolveForeground(primaryPaint, 'teams')
    );
    const inversePaint =
      indicatorRecipes.outside.palettes.default!.light!.onVivid!.standard.boxColor!.primary!.high!
        .selected!.rest;
    expect(resolveForeground(inversePaint, 'default')).toBe(
      resolveForeground(inversePaint, 'teams')
    );
  });

  it('uses the black cap inside Dark Neutral High and the Deep blue signal in Darker', () => {
    for (const segment of segments) {
      const palette = indicator.palettes[segment]!;
      expect(palette.dark!.onSubtle.standard.boxColor!.neutral!.high!.selected!.rest).toEqual({
        ref: '#000000'
      });
      expect(palette.darker!.onSubtle.standard.boxColor!.neutral!.high!.selected!.rest).toEqual({
        parentState: 'fg:blue.deep.light.onSubtle.high.rest'
      });
    }
  });
});
