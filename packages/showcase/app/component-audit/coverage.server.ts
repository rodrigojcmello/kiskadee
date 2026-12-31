import { type Dirent, readdirSync, readFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import type { ComponentName, ComponentSizeSupport } from '@kiskadee/core';
import { COMPONENT_PALETTE_FORMAT_VERSION } from '@kiskadee/web-builder/surface-palette';
import type {
  ComponentPaletteResourceArtifact,
  ComponentResourceArtifact,
  Manifest
} from '@kiskadee/web-builder/types';
import type { AuditCoverage, PublishedCoverage } from './coverage';

type Metadata = ComponentResourceArtifact & {
  // Composed controls can declare support without a palette of their own.
  options?: { themes?: string[]; emphases?: string[] };
};

function readArtifact<T>(directory: string, path: string): T {
  const file = resolve(directory, path);
  if (!file.startsWith(directory + sep)) throw new Error('Invalid component artifact path');
  return JSON.parse(readFileSync(file, 'utf8'));
}

function collectBranches(
  support: ComponentSizeSupport,
  sizes: Set<string>,
  variants: string[],
  path: string[] = []
) {
  for (const size of support.sizes ?? []) sizes.add(size);
  if (!support.variants && !support.modes && path.length) variants.push(path.join('/'));
  for (const [name, child] of Object.entries(support.variants ?? {}))
    collectBranches(child, sizes, variants, [...path, name]);
  for (const [name, child] of Object.entries(support.modes ?? {}))
    collectBranches(child, sizes, variants, [...path, name]);
}

function projectComponent(
  directory: string,
  metadata: Metadata,
  segment: string,
  themes: string[]
): PublishedCoverage | undefined {
  const palettes = metadata.resources.palettes ?? {};
  const hasPalette = Object.keys(palettes).length > 0;
  const variants: string[] = [];
  const sizes = new Set<string>();
  const states = new Set<string>();
  const appearances = new Set<string>();
  const intents = new Set<string>();
  const emphases = new Set(metadata.options?.emphases);
  const surfacesByTheme: Record<string, string[]> = {};
  collectBranches(metadata.sizeSupport, sizes, variants);

  for (const theme of themes) {
    if (metadata.options?.themes && !metadata.options.themes.includes(theme)) continue;
    const key = `${segment}.${theme}`;
    if (!hasPalette) {
      surfacesByTheme[theme] = [];
      continue;
    }
    if (!palettes[key]) continue;
    const palette = readArtifact<ComponentPaletteResourceArtifact>(directory, palettes[key]);
    if (
      palette.component !== metadata.component ||
      palette.formatVersion !== COMPONENT_PALETTE_FORMAT_VERSION
    )
      throw new Error('Invalid component palette');

    const contexts = palette.capabilities?.surfaceContexts?.[key] ?? {};
    surfacesByTheme[theme] = Object.keys(contexts);
    for (const { state } of Object.values(contexts)) {
      for (const [intent, levels] of Object.entries(state ?? {})) {
        intents.add(intent);
        for (const [level, flags] of Object.entries(levels)) {
          emphases.add(level);
          for (const [name, supported] of Object.entries(flags)) if (supported) states.add(name);
        }
      }
    }
    for (const [name, coordinates] of Object.entries(metadata.capabilities?.colorVariants ?? {}))
      if (coordinates[key]) appearances.add(name);
  }
  if (!Object.keys(surfacesByTheme).length) return undefined;
  return {
    variants,
    sizes: [...sizes],
    intents: [...intents],
    emphases: [...emphases],
    appearances: [...appearances],
    themes: Object.keys(surfacesByTheme),
    surfaces: [...new Set(Object.values(surfacesByTheme).flat())],
    surfacesByTheme,
    states: [...states]
  };
}

function readPreset(directory: string, key: string): AuditCoverage[string] {
  const manifest = readArtifact<Manifest>(directory, 'manifest.json');
  if (manifest.key !== key || manifest.formatVersion !== 3) throw new Error('Invalid manifest');
  const segments: AuditCoverage[string] = {};
  for (const segment of manifest.segments) segments[segment] = {};
  for (const [component, entry] of Object.entries(manifest.components ?? {})) {
    if (!entry.artifacts?.metadata) continue;
    const metadata = readArtifact<Metadata>(directory, entry.artifacts.metadata);
    if (metadata.component !== component || metadata.formatVersion !== 3)
      throw new Error('Invalid component metadata');
    // A manifest can contain extra theme keys outside the selectable segment list.
    for (const segment of manifest.segments) {
      const projected = projectComponent(directory, metadata, segment, manifest.themes[segment]);
      if (projected) segments[segment][component as ComponentName] = projected;
    }
  }
  return segments;
}

/** Keep an unavailable build distinct from a valid segment with missing components. */
export function readAuditCoverage(root = join(process.cwd(), 'public/build')): AuditCoverage {
  const coverage: AuditCoverage = {};
  let entries: Dirent[];
  try {
    entries = readdirSync(root, { withFileTypes: true });
  } catch {
    return coverage;
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    try {
      coverage[entry.name] = readPreset(resolve(root, entry.name), entry.name);
    } catch {
      // Artifact sync may be incomplete. Never report partial data as coverage gaps.
    }
  }
  return coverage;
}
