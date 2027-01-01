import { mkdir, readdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import {
  type ComponentEmphasis,
  type ComponentSizeSupport,
  type ContentSurfaceContextMap,
  compileDensityMap,
  componentEmphasisBuckets,
  elementSizeValues,
  normalizeHexColor,
  type RadiusMode,
  resolveContentSurfaceContextVariant,
  resolveSupportedSize,
  type Schema,
  type ThemeMode
} from '@kiskadee/core';
import { minifyCss } from '@kiskadee/css-build';
import type { SurfaceRegionBranch } from '@kiskadee/surface-builder/region-types';
import {
  alternativePaletteScopeKey,
  collectAlternativePaletteScopes
} from '../palettes/resolveElementPaletteSources.ts';
import type { ManifestComponent } from '../phase-7-publish-metadata/manifestTypes.ts';
import type { CardCanonicalSurfacesPayload } from './cardComponentArtifact.ts';
import { componentNameToArtifactSlug } from './componentClassMapArtifacts.ts';
import type {
  ComponentInspectionArtifact,
  ComponentResourceArtifact,
  StylesheetResource
} from './componentResources.ts';
import { artifactHash, partitionComponentCss } from './partitionComponentCss.ts';
import {
  COMPONENT_PALETTE_FORMAT_VERSION,
  type CompactPaletteConfig,
  type CompactSurfaceMode,
  encodeCanonicalSurfaces,
  encodeRegionSlice,
  encodeSurfaceContextSlice
} from './surfacePaletteWire.ts';

const isRecord = (value: unknown): value is Record<string, any> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

function hasDropdownPanelFill(
  dropdown: Schema<string>['components']['dropdown'],
  segment: string,
  theme: ThemeMode
): boolean {
  const palette = dropdown?.elements.e1.palettes?.[segment]?.[theme]?.onSubtle.standard;
  const fill = palette?.boxColor?.neutral?.medium?.rest;
  if (!fill) return false;
  const colors = typeof fill === 'string' ? [fill] : fill.stops.map((stop) => stop.color);
  if (!colors.every((color) => color.startsWith('#'))) return false;
  return colors.some((color) => {
    const hex = normalizeHexColor(color);
    return hex.length === 7 || !hex.endsWith('00');
  });
}

/** Discovery needs intent/emphasis coordinates, not every palette's interaction-state maps. */
function summarizeStandardCoverage(
  palettes: ManifestComponent['surfaceContexts']
): NonNullable<NonNullable<ManifestComponent['colorVariants']>['standard']> {
  const summary: NonNullable<NonNullable<ManifestComponent['colorVariants']>['standard']> = {};
  for (const [palette, contexts] of Object.entries(palettes ?? {})) {
    for (const context of ['onSubtle', 'onVivid'] as const) {
      for (const [intent, emphases] of Object.entries(contexts[context]?.state ?? {})) {
        const levels = Object.keys(emphases).filter(
          (level): level is ComponentEmphasis => level in componentEmphasisBuckets
        );
        if (!levels.length) continue;
        summary[palette] ??= {};
        summary[palette][context] ??= {};
        summary[palette][context]![intent] = levels;
      }
    }
  }
  return summary;
}

/** The branch union includes actual size geometry/typography, never another variant's sizes. */
export function buildSizeSupport(
  branch: unknown,
  excludedElements: readonly string[] = []
): ComponentSizeSupport {
  if (!isRecord(branch)) return {};
  const support: ComponentSizeSupport = {};
  if (branch.elements) {
    const sizes = new Set<string>();
    const collect = (value: unknown) => {
      if (!isRecord(value)) return;
      for (const [key, child] of Object.entries(value)) {
        if (/^s:(sm|md|lg):[1-5]$/.test(key)) sizes.add(key.slice(2));
        else collect(child);
      }
    };
    for (const [elementName, element] of Object.entries(branch.elements) as [string, any][]) {
      if (excludedElements.includes(elementName)) continue;
      const { _boxHeight, ...renderedScales } = element.scales ?? {};
      collect(renderedScales);
      collect(element.iconSize);
    }
    support.sizes = [...sizes].sort();
    resolveSupportedSize('md:1', support.sizes);
  }
  for (const key of ['variants', 'modes'] as const)
    if (isRecord(branch[key]))
      support[key] = Object.fromEntries(
        Object.entries(branch[key]).map(([name, child]) => [
          name,
          buildSizeSupport(child, excludedElements)
        ])
      );
  return support;
}

function hasBaseline(value: unknown): boolean {
  if (typeof value === 'number') return Number.isFinite(value);
  if (typeof value === 'string') return value.length > 0;
  return isRecord(value) && hasBaseline(value['bp:all']);
}

function hasSize(value: unknown, size: string): boolean {
  if (!isRecord(value)) return hasBaseline(value);
  return hasBaseline(Object.hasOwn(value, size) ? value[size] : value['s:all']);
}

/** Optional indicator anatomy cannot introduce sizes absent from the Button itself. */
export function buildButtonIndicatorSupport(
  branch: unknown,
  componentSizes: readonly string[]
): ComponentResourceArtifact['indicator'] {
  if (!isRecord(branch) || !isRecord(branch.elements)) return undefined;
  const inside = isRecord(branch.elements.e11) ? branch.elements.e11 : undefined;
  const outside = isRecord(branch.elements.e12) ? branch.elements.e12 : undefined;
  if (!inside && !outside) return undefined;
  const effectiveComponentSizes = componentSizes.length
    ? componentSizes
    : [resolveSupportedSize('md:1', componentSizes)];
  const collect = (
    scales: unknown,
    rootScales: unknown,
    layoutSizes?: Record<RadiusMode, string[]>
  ) => {
    const sizesByRadius: Record<RadiusMode, string[]> = { rounded: [], pill: [], square: [] };
    for (const size of elementSizeValues) {
      if (
        !effectiveComponentSizes.includes(size.slice(2)) ||
        !isRecord(scales) ||
        !isRecord(rootScales)
      )
        continue;
      if (
        !hasSize(rootScales.borderWidth, size) ||
        !['boxWidth', 'boxHeight', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight'].every(
          (property) => hasSize(scales[property], size)
        )
      )
        continue;
      if (!isRecord(scales.borderRadius)) continue;
      for (const radius of ['rounded', 'pill', 'square'] as const) {
        if (layoutSizes && !layoutSizes[radius].includes(size.slice(2))) continue;
        if (hasSize(scales.borderRadius[radius], size)) sizesByRadius[radius].push(size.slice(2));
      }
    }
    return sizesByRadius;
  };
  const stacked = buildButtonLayoutSupport(branch, componentSizes)?.stacked;
  return {
    sizesByRadius: collect(inside?.scales, branch.elements.e1?.scales),
    ...(inside && stacked?.sizesByRadius
      ? {
          stackedSizesByRadius: collect(
            inside.scales,
            branch.elements.e8?.scales,
            stacked.sizesByRadius
          )
        }
      : {}),
    ...(outside
      ? { outsideSizesByRadius: collect(outside.scales, branch.elements.e1?.scales) }
      : {}),
    ...(outside && stacked?.sizesByRadius
      ? {
          stackedOutsideSizesByRadius: collect(
            outside.scales,
            branch.elements.e8?.scales,
            stacked.sizesByRadius
          )
        }
      : {})
  };
}

/** Publishes complete stacked recipes, not the presence of any utility in an element bucket. */
export function buildButtonLayoutSupport(
  branch: unknown,
  componentSizes: readonly string[]
): ComponentResourceArtifact['layouts'] {
  if (!isRecord(branch) || !isRecord(branch.elements)) return undefined;
  const { e8, e9, e10 } = branch.elements;
  if (!isRecord(e8) || !isRecord(e9) || !isRecord(e10)) return undefined;

  const rootScales = e8.scales;
  const labelScales = e9.scales;
  const sizesByRadius: Record<RadiusMode, string[]> = { rounded: [], pill: [], square: [] };
  const sizes = elementSizeValues.filter((size) => {
    if (!componentSizes.includes(size.slice(2))) return false;
    if (!isRecord(rootScales) || !isRecord(labelScales)) return false;
    if (
      !['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderWidth'].every(
        (property) => hasSize(rootScales[property], size)
      )
    ) {
      return false;
    }
    if (
      !hasSize(e9.typography, size) ||
      !hasSize(labelScales.marginTop, size) ||
      !hasSize(e10.iconSize, size)
    ) {
      return false;
    }
    const radius = rootScales.borderRadius;
    if (!isRecord(radius)) return false;
    let hasRadius = false;
    for (const mode of ['rounded', 'square'] as const) {
      if (!hasSize(radius[mode], size)) continue;
      sizesByRadius[mode].push(size.slice(2));
      hasRadius = true;
    }
    return hasRadius;
  });
  return { stacked: { sizes: sizes.map((size) => size.slice(2)), sizesByRadius } };
}

/** Keep materialized component maps available to older React entry points while sending each output once. */
function compactRegions(
  config: CompactSurfaceMode,
  regions: NonNullable<CompactSurfaceMode['g']>
): void {
  config.g = regions;
  for (const [element, region] of Object.entries(regions)) {
    const output = Array.isArray(region) ? region[0] : region;
    for (const field of ['sc', 'sr'] as const) {
      if (config[field] && isDeepStrictEqual(config[field], output)) config[field] = element;
    }
  }
}

function publishRegionSlices(
  config: CompactPaletteConfig,
  component: SurfaceRegionBranch | undefined,
  segment: string,
  theme: ThemeMode
): void {
  if (!component) return;
  const regions = encodeRegionSlice(component.regions, segment, theme);
  if (regions) compactRegions(config, regions);
  for (const [variant, branch] of Object.entries(component.variants ?? {})) {
    const variantConfig = config.variants?.[variant] ?? {};
    const variantRegions = encodeRegionSlice(branch.regions, segment, theme);
    if (variantRegions) compactRegions(variantConfig, variantRegions);
    for (const [mode, modeBranch] of Object.entries(branch.modes ?? {})) {
      const modeRegions = encodeRegionSlice(modeBranch.regions, segment, theme);
      if (!modeRegions) continue;
      variantConfig.modes ??= {};
      variantConfig.modes[mode] ??= {};
      compactRegions(variantConfig.modes[mode], modeRegions);
    }
    if (Object.keys(variantConfig).length) {
      config.variants ??= {};
      config.variants[variant] = variantConfig;
    }
  }
}

/** Converts phase-local aggregate intermediates to the only published runtime handoff. */
export async function publishComponentResources(
  buildDir: string,
  schema: Schema,
  surfaceComponents: Partial<Record<string, SurfaceRegionBranch>> = {}
) {
  const read = async (path: string) => JSON.parse(await readFile(resolve(buildDir, path), 'utf8'));
  const write = async (path: string, value: unknown) => {
    await mkdir(dirname(resolve(buildDir, path)), { recursive: true });
    await writeFile(resolve(buildDir, path), JSON.stringify(value));
  };
  const manifest = await read('manifest.json');
  let segmentMetadata: string | null = null;
  if (manifest.segmentMetadata) {
    try {
      segmentMetadata = await readFile(resolve(buildDir, manifest.segmentMetadata), 'utf8');
    } catch (cause) {
      throw new Error(
        `[web-builder] Cannot read declared segment metadata ${manifest.segmentMetadata} in ${buildDir}; rerun metadata publication before component resources`,
        { cause }
      );
    }
  }
  const global = await read('global.kiskadee.json');
  const coreMap = await read('core.kiskadee.json');
  delete coreMap.$schema;
  const paletteNames = [
    ...new Set(
      Object.entries(manifest.themes).flatMap(([segment, themes]) =>
        (themes as string[]).map((theme) => `${segment}.${theme}`)
      )
    )
  ];
  const components = {
    ...schema.components,
    ...(global.classMap?.text && !schema.components.text ? { text: {} } : {})
  };
  const resources: Record<
    string,
    {
      styles: StylesheetResource[];
      palettes: Record<
        string,
        { styles: StylesheetResource[]; classMap?: string; metadata?: string }
      >;
      core?: string;
    }
  > = {};
  for (const name of Object.keys(components)) resources[name] = { styles: [], palettes: {} };
  const globalStyles: StylesheetResource[] = [];
  const paletteStyles: Record<string, StylesheetResource[]> = {};
  const mapRevisions: string[] = [artifactHash(JSON.stringify(coreMap))];
  let order = 0;
  const split = async (file: string, maps: Record<string, unknown>, palette?: string) => {
    let css: string;
    try {
      css = await readFile(resolve(buildDir, file), 'utf8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return;
      throw error;
    }
    for (const part of partitionComponentCss(css, maps)) {
      const minified = await minifyCss(part.css);
      const sha256 = artifactHash(minified);
      const path = `styles/${sha256.slice(0, 20)}.css`;
      await mkdir(resolve(buildDir, 'styles'), { recursive: true });
      await writeFile(resolve(buildDir, path), minified);
      const resource = { path, sha256, order: order++ };
      if (!part.consumers.length) {
        if (palette) {
          paletteStyles[palette] ??= [];
          paletteStyles[palette].push(resource);
        } else globalStyles.push(resource);
      }
      for (const name of part.consumers) {
        if (name === '$global') {
          globalStyles.push(resource);
          continue;
        }
        const target = resources[name];
        if (!target) throw new Error(`CSS refers to unpublished component ${name}.`);
        if (palette) {
          target.palettes[palette] ??= { styles: [] };
          target.palettes[palette].styles.push(resource);
        } else target.styles.push(resource);
      }
    }
  };
  await split('core.kiskadee.css', {
    ...coreMap,
    text: { ...coreMap.text, typography: global.classMap?.text }
  });
  for (const palette of paletteNames) {
    try {
      const map = await read(`${palette}.kiskadee.json`);
      mapRevisions.push(artifactHash(JSON.stringify(map)));
      await split(`${palette}.kiskadee.css`, map, palette);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    }
  }
  await split('effects.kiskadee.css', coreMap);
  const revisions: unknown[] = [];
  for (const [name, component] of Object.entries(components)) {
    const entry = manifest.components?.[name] ?? {};
    const path = `components/${componentNameToArtifactSlug(name)}.kiskadee.json`;
    let existing = {};
    if (entry.artifacts?.metadata) existing = await read(entry.artifacts.metadata);
    const { artifacts, ...capabilities } = entry;
    const resource = resources[name]!;
    if (artifacts?.classMaps?.core) resource.core = artifacts.classMaps.core;
    const paletteCapabilities = capabilities.surfaceContexts;
    delete capabilities.surfaceContexts;
    const standardCoverage = summarizeStandardCoverage(paletteCapabilities);
    if (Object.keys(standardCoverage).length)
      capabilities.colorVariants = { ...capabilities.colorVariants, standard: standardCoverage };
    const inspectionElements: ComponentInspectionArtifact['elements'] = {};
    if (name === 'button') {
      for (const element of ['e1', 'e8'] as const) {
        const heightReference = schema.components.button?.elements[element]?.scales?._boxHeight;
        if (heightReference === undefined) continue;
        inspectionElements[element] = {
          scales: {
            _boxHeight:
              typeof heightReference === 'number' ? heightReference : { ...heightReference }
          }
        };
      }
    }
    const inspection: ComponentInspectionArtifact | undefined =
      Object.keys(inspectionElements).length === 0 ? undefined : { elements: inspectionElements };
    const excluded = name === 'button' ? ['e11', 'e12'] : name === 'select' ? ['e9'] : [];
    const sizeSupport = buildSizeSupport(component, excluded);
    const layouts =
      name === 'button' ? buildButtonLayoutSupport(component, sizeSupport.sizes ?? []) : undefined;
    const indicator =
      name === 'button'
        ? buildButtonIndicatorSupport(component, sizeSupport.sizes ?? [])
        : undefined;
    const payload = {
      ...global.components?.[name],
      ...existing,
      options: {
        ...(component as any).options,
        ...(global.components?.[name]?.options ?? {}),
        ...((existing as any).options ?? {}),
        ...(name === 'text' ? schema.components.text?.options : {})
      },
      formatVersion: 3,
      component: name,
      sizeSupport,
      ...(layouts ? { layouts } : {}),
      ...(indicator ? { indicator } : {}),
      capabilities,
      ...(inspection ? { inspection } : {}),
      resources: { ...resource, palettes: {} as Record<string, string> },
      ...((component as any).options?.density
        ? { density: compileDensityMap((component as any).options.density) }
        : {}),
      ...(name === 'text' && global.classMap?.text ? { classMap: global.classMap.text } : {})
    };
    if (!inspection) delete payload.inspection;
    if (name === 'button') {
      delete payload.options.indicatorScope;
      const selectionIntent = schema.components.button?.options?.selectionIntent;
      if (selectionIntent === undefined) delete payload.options.selectionIntent;
      else payload.options.selectionIntent = selectionIntent;
    }
    if (!layouts) delete payload.layouts;
    if (!indicator) delete payload.indicator;
    const alternativePaletteScopes = new Set<string>();
    const collectBranchScopes = (branch: any) => {
      if (branch?.elements)
        for (const key of collectAlternativePaletteScopes(
          branch.elements,
          {
            foregrounds: schema.global?.foregrounds,
            contours: schema.global?.contours,
            separators: schema.global?.separators
          },
          name === 'button' ? ['e11', 'e12'] : []
        ))
          alternativePaletteScopes.add(key);
      for (const key of ['variants', 'modes'])
        for (const child of Object.values(branch?.[key] ?? {})) collectBranchScopes(child);
    };
    collectBranchScopes(component);
    const authoredContentSurfaceContext = payload.contentSurfaceContext;
    const contentSurfaceContext =
      authoredContentSurfaceContext &&
      Object.fromEntries(
        Object.entries(authoredContentSurfaceContext).map(([segment, themes]) => [
          segment,
          Object.fromEntries(
            Object.entries(themes as Record<string, any>).map(([theme, contexts]) => [
              theme,
              Object.fromEntries(
                Object.entries(contexts as Record<string, any>).map(([context, variants]) => [
                  context,
                  {
                    standard: variants.standard,
                    ...(alternativePaletteScopes.has(
                      alternativePaletteScopeKey(segment, theme, context)
                    )
                      ? {
                          alternative: resolveContentSurfaceContextVariant(variants, 'alternative')
                        }
                      : {})
                  }
                ])
              )
            ])
          )
        ])
      );
    delete payload.contentSurfaceContext;
    const canonicalSurfaces = payload.options?.canonicalSurfaces as
      | CardCanonicalSurfacesPayload
      | undefined;
    const modeSurfaces: {
      variant: string;
      mode: string;
      content?: ContentSurfaceContextMap;
      region?: ContentSurfaceContextMap;
    }[] = [];
    if (name === 'textField' && isRecord(payload.variants)) {
      for (const [variant, branch] of Object.entries(payload.variants)) {
        if (!isRecord(branch) || !isRecord(branch.modes)) continue;
        for (const [mode, config] of Object.entries(branch.modes)) {
          if (!isRecord(config)) continue;
          const { contentSurfaceContext: content, contentRegionSurfaceContext: region } = config;
          if (content || region) modeSurfaces.push({ variant, mode, content, region });
          delete config.contentSurfaceContext;
          delete config.contentRegionSurfaceContext;
        }
      }
    }
    if (payload.options) {
      payload.options = { ...payload.options };
      delete payload.options.density;
      delete payload.options.canonicalSurfaces;
      if (!Object.keys(payload.options).length) delete payload.options;
    }
    for (const palette of paletteNames) {
      const [segment, theme] = palette.split('.') as [string, ThemeMode];
      const classMap = artifacts?.classMaps?.palettes?.[palette];
      const surfaceContexts = paletteCapabilities?.[palette];
      const panelFill =
        name === 'dropdown' && hasDropdownPanelFill(schema.components.dropdown, segment, theme);
      const transientPressed =
        name === 'select'
          ? Object.entries(surfaceComponents.select?.variants?.standard?.modes ?? {}).flatMap(
              ([mode, branch]) =>
                (branch.transientPressed ?? [])
                  .filter((entry) => entry.segment === segment && entry.theme === theme)
                  .map(({ input, variant, selected }) => ({ mode, input, variant, selected }))
            )
          : undefined;
      const styles = resource.palettes[palette]?.styles ?? [];
      const context = contentSurfaceContext?.[segment]?.[theme];
      const canonical = canonicalSurfaces?.[segment]?.[theme];
      const config: CompactPaletteConfig = {
        ...(context ? { sc: encodeSurfaceContextSlice(context) } : {}),
        ...(canonical ? { cs: encodeCanonicalSurfaces(canonical) } : {})
      };
      for (const { variant, mode, content, region } of modeSurfaces) {
        const contentSlice = content?.[segment]?.[theme];
        const regionSlice = region?.[segment]?.[theme];
        if (!contentSlice && !regionSlice) continue;
        config.variants ??= {};
        config.variants[variant] ??= {};
        config.variants[variant].modes ??= {};
        config.variants[variant].modes[mode] = {
          ...(contentSlice ? { sc: encodeSurfaceContextSlice(contentSlice) } : {}),
          ...(regionSlice ? { sr: encodeSurfaceContextSlice(regionSlice) } : {})
        };
      }
      publishRegionSlices(config, surfaceComponents[name], segment, theme);
      const hasConfig = Object.keys(config).length > 0;
      if (!classMap && !surfaceContexts && !panelFill && !styles.length && !hasConfig) continue;
      const palettePath = `components/${palette}/${componentNameToArtifactSlug(name)}.json`;
      const selected = {
        formatVersion: COMPONENT_PALETTE_FORMAT_VERSION,
        component: name,
        styles,
        ...(classMap ? { classMap } : {}),
        ...(surfaceContexts || panelFill || transientPressed?.length
          ? {
              capabilities: {
                ...(surfaceContexts ? { surfaceContexts: { [palette]: surfaceContexts } } : {}),
                ...(panelFill && { panelFill: true as const }),
                ...(transientPressed?.length && { transientPressed })
              }
            }
          : {}),
        ...(hasConfig ? { config } : {})
      };
      await write(palettePath, selected);
      payload.resources.palettes[palette] = palettePath;
      revisions.push(selected);
    }
    await write(path, payload);
    manifest.components[name] = { artifacts: { metadata: path } };
    revisions.push(payload);
  }
  delete global.components;
  delete global.classMap;
  if (schema.global?.density) global.density = compileDensityMap(schema.global.density);
  else delete global.density;
  manifest.formatVersion = 3;
  manifest.styles = globalStyles;
  if (Object.keys(paletteStyles).length) manifest.paletteStyles = paletteStyles;
  manifest.revision = artifactHash(
    JSON.stringify([global, revisions, mapRevisions, globalStyles, paletteStyles, segmentMetadata])
  );
  await write('global.kiskadee.json', global);
  await write('manifest.json', manifest);
  // Aggregate maps/CSS and authorship snapshots are build-only inspection outputs.
  const debugDir = resolve(buildDir, '_debug');
  await mkdir(debugDir, { recursive: true });
  for (const file of await readdir(buildDir)) {
    if (
      /^(?:core|effects|[^.]+\.(?:light|dark|darker))\.kiskadee\.(?:json|css)$/.test(file) ||
      file === 'schema.json' ||
      file === 'core.kiskadee.schema.json'
    )
      await rename(resolve(buildDir, file), resolve(debugDir, file));
  }
}
