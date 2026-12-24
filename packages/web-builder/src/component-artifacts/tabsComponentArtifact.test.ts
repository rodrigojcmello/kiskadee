import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Schema } from '@kiskadee/core';
import { schema as material } from '@kiskadee/presets/src/presets/material-3-google/index.ts';
import { expect, it } from 'vitest';
import { publishMetadata } from '../phase-7-publish-metadata/publishMetadata.ts';
import { writeExtraArtifacts } from '../phase-8-write-extra-artifacts/writeExtraArtifacts.ts';
import { publishComponentResources } from './publishComponentResources.ts';
import { decodePaletteSurfaceConfig } from './surfacePaletteWire.ts';
import {
  buildTabsComponentArtifact,
  TABS_COMPONENT_ARTIFACT_PATH
} from './tabsComponentArtifact.ts';

function fixture(tabs: Schema['components']['tabs']): Schema {
  return {
    name: 'Tabs defaults',
    version: [1, 0, 0],
    author: 'Kiskadee',
    breakpoints: { 'bp:all': 0 },
    components: { tabs }
  };
}

it('keeps common defaults separate from authored overrides across all five variants', () => {
  const options = { variant: 'line', tabWidth: 'content', indicatorWidth: 'tab' } as const;
  const schema = fixture({
    options,
    variants: {
      line: { elements: {}, options: { tabWidth: 'fixed', indicatorWidth: 'content' } },
      dot: { elements: {}, options: { indicatorPosition: 'top' } },
      box: { elements: {}, options: { indicatorShape: 'pill', separator: true } },
      bridge: { elements: {}, options: { lowerCurve: 'flush-all' } },
      segmented: { elements: {}, options: { separator: false } }
    }
  });
  expect(buildTabsComponentArtifact(schema)).toEqual({
    component: 'tabs',
    options,
    variants: {
      line: { options: { tabWidth: 'fixed', indicatorWidth: 'content' } },
      dot: { options: { indicatorPosition: 'top' } },
      box: { options: { indicatorShape: 'pill', separator: true } },
      bridge: { options: { lowerCurve: 'flush-all' } },
      segmented: { options: { separator: false } }
    }
  });
});

it('preserves legacy metadata and skips empty branches', () => {
  const variants = { box: { elements: {}, options: {} }, dot: { elements: {} } };
  expect(buildTabsComponentArtifact(fixture(undefined))).toBeNull();
  expect(buildTabsComponentArtifact(fixture({ variants }))).toBeNull();
  expect(buildTabsComponentArtifact(fixture({ variants, options: { separator: false } }))).toEqual({
    component: 'tabs',
    options: { separator: false }
  });
});

it('publishes local-only settings once without replacing palette-specific regions', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'kiskadee-tabs-'));
  const schema = fixture({
    variants: {
      line: { elements: {} },
      segmented: {
        elements: material.components.tabs!.variants.segmented!.elements,
        options: { separator: false }
      }
    }
  });
  schema.colors = material.colors;
  const read = async (path: string) => JSON.parse(await readFile(join(dir, path), 'utf8'));
  try {
    await publishMetadata({
      schema,
      baseBuildDir: dir,
      outDirSlug: '.',
      schemaPath: join(dir, 'test.ts')
    });
    const manifest = await read('manifest.json');
    expect(manifest.components.tabs.artifacts.metadata).toBe(TABS_COMPONENT_ARTIFACT_PATH);
    await writeExtraArtifacts({ schema, outDirSlug: dir });
    await writeFile(join(dir, 'core.kiskadee.json'), '{}');
    const output = {
      default: { light: { onSubtle: { standard: { neutral: { medium: { rest: 'onVivid' } } } } } }
    } as const;
    await publishComponentResources(dir, schema, {
      tabs: { variants: { segmented: { regions: { e1: { output } } } } }
    });
    const metadata = await read(TABS_COMPONENT_ARTIFACT_PATH);
    expect(metadata.variants).toEqual({ segmented: { options: { separator: false } } });
    const palette = await read(metadata.resources.palettes['default.light']);
    expect(palette.config.variants.segmented).not.toHaveProperty('options');
    expect(
      decodePaletteSurfaceConfig(palette.config, 'default', 'light').variants?.segmented?.regions
        ?.e1?.output
    ).toEqual(output);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
