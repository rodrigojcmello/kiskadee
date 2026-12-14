import { describe, expect, it } from 'vitest';
import { validateCardComponentContract } from './card.ts';

function createCard() {
  return {
    options: {
      border: {
        default: {
          light: { onSubtle: { low: true, highest: false } }
        }
      },
      canonicalSurfaces: {
        default: {
          light: [
            {
              intent: 'neutral',
              emphasis: 'low',
              contentSurfaceContext: 'onSubtle'
            },
            {
              intent: 'primary',
              emphasis: 'highest',
              contentSurfaceContext: 'onVivid'
            }
          ]
        }
      }
    },
    elements: {
      e1: {
        name: 'card',
        decorations: { borderStyle: 'solid' },
        scales: { borderWidth: 1 },
        palettes: {
          default: {
            light: {
              onSubtle: {
                standard: {
                  boxColor: {
                    neutral: {
                      low: { rest: '#ffffff' }
                    },
                    primary: {
                      highest: { rest: '#0064b4' }
                    }
                  },
                  borderColor: {
                    neutral: { low: { rest: '#dddddd' } },
                    primary: { highest: { rest: '#0064b4' } }
                  }
                }
              }
            }
          }
        }
      }
    }
  };
}

describe('validateCardComponentContract', () => {
  it('rejects the old mode wrapper and intent axis even alongside valid levels', () => {
    const card = createCard();
    Object.assign(card.options.border, { defaultMode: 'always', adaptive: { default: {} } });
    Object.assign(card.options.border.default.light.onSubtle, { neutral: { low: true } });
    const issues = validateCardComponentContract(card);
    for (const key of ['defaultMode', 'adaptive', 'neutral']) {
      expect(issues.some((issue) => issue.includes(key))).toBe(true);
    }
  });

  it('requires boolean visibility and rejects levels with no supporting intent', () => {
    const card = createCard();
    Object.assign(card.options.border.default.light.onSubtle, { low: 'yes', medium: false });
    expect(validateCardComponentContract(card)).toEqual(
      expect.arrayContaining([
        'components.card.options.border.default.light.onSubtle.low: expected boolean',
        'components.card.options.border.default.light.onSubtle.medium: unpublished Card emphasis'
      ])
    );
  });

  it('requires independent border paint when two intents share a visibility decision', () => {
    const card = createCard();
    const palette = card.elements.e1.palettes.default.light.onSubtle.standard;
    Object.assign(palette.boxColor.primary, { low: { rest: '#eeeeff' } });
    expect(validateCardComponentContract(card)).toContain(
      'components.card.options.border.default.light.onSubtle.low: referenced borderColor Rest recipe is missing for primary'
    );
    Object.assign(palette.borderColor.primary, { low: { rest: '#0000ff' } });
    expect(validateCardComponentContract(card)).toEqual([]);
  });

  it('requires a border policy for published Card surfaces', () => {
    const card = createCard();
    Reflect.deleteProperty(card.options, 'border');
    expect(validateCardComponentContract(card)).toContain(
      'components.card.options.border: required border policy'
    );
  });
  it('accepts ordered canonical surfaces that resolve in the Card palette', () => {
    expect(validateCardComponentContract(createCard())).toEqual([]);
  });

  it('rejects duplicate and unresolved canonical surfaces', () => {
    const card = createCard();
    card.options.canonicalSurfaces.default.light.push({
      intent: 'primary',
      emphasis: 'highest',
      contentSurfaceContext: 'onVivid'
    });
    card.options.canonicalSurfaces.default.light.push({
      intent: 'primary',
      emphasis: 'high',
      contentSurfaceContext: 'onSubtle'
    });

    expect(validateCardComponentContract(card)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('duplicate canonical surface "primary.highest"'),
        expect.stringContaining('boxColor.primary.high.rest is missing')
      ])
    );
  });

  it('rejects invalid canonical surface vocabulary', () => {
    const card = createCard();
    card.options.canonicalSurfaces.default.light[0] = {
      intent: 'warning',
      emphasis: 'strong',
      contentSurfaceContext: 'automatic'
    };

    expect(validateCardComponentContract(card)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('.intent: expected Card intent'),
        expect.stringContaining('.emphasis: expected component emphasis'),
        expect.stringContaining('.contentSurfaceContext: expected "onSubtle" or "onVivid"')
      ])
    );
  });
});
