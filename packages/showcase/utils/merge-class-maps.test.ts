import type { ComponentClassNameMapJSON } from '@kiskadee/core';
import { describe, expect, it } from 'vitest';
import { mergeMaps } from './merge-class-maps.ts';

describe('mergeMaps', () => {
  it('preserves core size buckets and overlays palette colors when the first eN element is empty', () => {
    const core = {
      textField: {
        standard: {
          outline: {
            e1: {},
            e3: {
              d: 'control-core',
              s: {
                'md:1': 'control-size'
              },
              rr: {
                'md:1': 'control-radius'
              }
            },
            e4: {
              s: {
                'md:1': 'input-size'
              }
            }
          }
        }
      }
    } as unknown as ComponentClassNameMapJSON;
    const palette = {
      textField: {
        standard: {
          outline: {
            e3: {
              c: {
                s: {
                  s: {
                    neutral: {
                      m: 'control-color'
                    }
                  }
                }
              }
            },
            e4: {
              c: {
                s: {
                  s: {
                    neutral: {
                      m: 'input-color'
                    }
                  }
                }
              }
            }
          }
        }
      }
    } as unknown as ComponentClassNameMapJSON;

    const merged = mergeMaps(core, palette) as Record<string, any>;
    const outline = merged.textField.standard.outline;

    expect(outline.e1).toEqual({});
    expect(outline.e3).toEqual({
      d: 'control-core',
      s: {
        'md:1': 'control-size'
      },
      rr: {
        'md:1': 'control-radius'
      },
      c: {
        s: {
          s: {
            neutral: {
              m: 'control-color'
            }
          }
        }
      }
    });
    expect(outline.e4).toEqual({
      s: {
        'md:1': 'input-size'
      },
      c: {
        s: {
          s: {
            neutral: {
              m: 'input-color'
            }
          }
        }
      }
    });
  });
});

it('preloads palette surface effects alongside the core shadow', () => {
  const merged = mergeMaps(
    { card: { e1: { e: { h: 'shadow' } } } },
    { card: { e1: { e: { tr: { 's.medium': 'soft' }, bb: { medium: 'blur' } } } } }
  );
  expect(merged.card).toEqual({
    e1: { e: { h: 'shadow', tr: { 's.medium': 'soft' }, bb: { medium: 'blur' } } }
  });
});
