import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { COMPONENT_PALETTE_FORMAT_VERSION } from '@kiskadee/web-builder/surface-palette';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { readAuditCoverage } from './coverage.server';

let root: string;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'component-audit-'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

function write(preset: string, path: string, data: unknown) {
  mkdirSync(join(root, preset), { recursive: true });
  writeFileSync(join(root, preset, path), JSON.stringify(data));
}

const manifest = {
  formatVersion: 3,
  key: 'sample',
  segments: ['default', 'other'],
  themes: { default: ['light', 'dark'], other: ['light'], hidden: ['light'] },
  components: {
    textField: { artifacts: { metadata: 'field.json' } },
    accordion: { artifacts: { metadata: 'composed.json' } }
  }
};

it('scopes capability unions to published segments and retains theme and surface pairs', () => {
  write('sample', 'manifest.json', manifest);
  write('sample', 'field.json', {
    formatVersion: 3,
    component: 'textField',
    sizeSupport: {
      variants: {
        standard: { modes: { outline: { sizes: ['md:1', 'sm:1'] } } },
        floating: { modes: { inside: { sizes: ['md:1'] } } }
      }
    },
    resources: { palettes: { 'default.light': 'light.json', 'default.dark': 'dark.json' } },
    capabilities: {
      colorVariants: {
        standard: { 'default.light': { onSubtle: { neutral: ['medium'] } } },
        alternative: { 'hidden.light': { onVivid: { primary: ['high'] } } }
      }
    }
  });
  for (const [theme, surface] of [
    ['light', 'onSubtle'],
    ['dark', 'onVivid']
  ]) {
    write('sample', `${theme}.json`, {
      formatVersion: COMPONENT_PALETTE_FORMAT_VERSION,
      component: 'textField',
      capabilities: {
        surfaceContexts: {
          [`default.${theme}`]: {
            [surface]: { state: { neutral: { medium: { rest: true, hover: true } } } }
          }
        }
      }
    });
  }
  write('sample', 'composed.json', {
    formatVersion: 3,
    component: 'accordion',
    options: { themes: ['light'], emphases: ['low'] },
    sizeSupport: { sizes: ['md:1'] },
    resources: { palettes: {} }
  });
  const { sample } = readAuditCoverage(root);
  expect(Object.keys(sample)).toEqual(['default', 'other']);
  expect(sample.other.textField).toBeUndefined();
  expect(sample.other.accordion).toMatchObject({
    themes: ['light'],
    emphases: ['low'],
    surfacesByTheme: { light: [] }
  });
  expect(sample.default.textField).toEqual({
    variants: ['standard/outline', 'floating/inside'],
    sizes: ['md:1', 'sm:1'],
    intents: ['neutral'],
    emphases: ['medium'],
    appearances: ['standard'],
    states: ['rest', 'hover'],
    themes: ['light', 'dark'],
    surfaces: ['onSubtle', 'onVivid'],
    surfacesByTheme: { light: ['onSubtle'], dark: ['onVivid'] }
  });
});

it('keeps unavailable or incomplete builds distinct from an empty inventory', () => {
  expect(readAuditCoverage(join(root, 'missing'))).toEqual({});
  write('sample', 'manifest.json', manifest);
  write('empty', 'manifest.json', { ...manifest, key: 'empty', components: {} });
  expect(readAuditCoverage(root)).toEqual({ empty: { default: {}, other: {} } });
});
