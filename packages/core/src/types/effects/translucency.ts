import type { SurfaceContext, ThemeMode } from '../colors/colors.types.ts';

export const translucencyLevels = ['low', 'medium', 'high'] as const;
export type TranslucencyLevel = (typeof translucencyLevels)[number];
export type TranslucencyGlobalEffectSchema = Partial<
  Record<ThemeMode, Partial<Record<SurfaceContext, Record<TranslucencyLevel, number>>>>
>;
export type TranslucencyEffectSchema<TElement extends string> = Partial<Record<TElement, true>>;

export const backdropBlurLevels = ['low', 'medium', 'high'] as const;
export type BackdropBlurLevel = (typeof backdropBlurLevels)[number];
export type BackdropBlurGlobalEffectSchema = {
  levels: Record<BackdropBlurLevel, number>;
  defaultTranslucency?: TranslucencyLevel;
};

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function entries(value: unknown, path: string, allowed: readonly string[], issues: string[]) {
  if (!record(value) || !Object.keys(value).length) {
    issues.push(`${path}: expected a non-empty object`);
    return [];
  }
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) issues.push(`${path}.${key}: unsupported key`);
  }
  return Object.entries(value);
}

export function validateSurfaceEffectTargets(
  value: unknown,
  path: string,
  elements: readonly string[],
  issues: string[]
) {
  if (value === undefined) return;
  for (const [target, enabled] of entries(value, path, elements, issues)) {
    if (enabled !== true) issues.push(`${path}.${target}: expected true`);
  }
}

export function validateSurfaceEffectCatalogs(
  global: unknown,
  components: Record<string, unknown>
) {
  const effects = record(global) ? global.effects : undefined;
  const catalog = record(effects) ? effects.translucency : undefined;
  const path = 'global.effects.translucency';
  const issues: string[] = [];
  const blur = record(effects) ? effects.backdropBlur : undefined;
  const blurPath = 'global.effects.backdropBlur';
  if (blur !== undefined) {
    entries(blur, blurPath, ['levels', 'defaultTranslucency'], issues);
    if (record(blur)) {
      const levels = blur.levels;
      entries(levels, `${blurPath}.levels`, backdropBlurLevels, issues);
      if (record(levels)) {
        let previous = 0;
        for (const level of backdropBlurLevels) {
          const radius = levels[level];
          if (typeof radius !== 'number' || !Number.isFinite(radius) || radius <= previous)
            issues.push(
              `${blurPath}.levels.${level}: expected positive, strictly increasing radii`
            );
          else previous = radius;
        }
      }
      if (
        blur.defaultTranslucency !== undefined &&
        !translucencyLevels.some((level) => level === blur.defaultTranslucency)
      )
        issues.push(`${blurPath}.defaultTranslucency: expected a translucency level`);
    }
  }
  if (catalog !== undefined) {
    for (const [theme, contexts] of entries(catalog, path, ['light', 'dark', 'darker'], issues)) {
      for (const [context, levels] of entries(
        contexts,
        `${path}.${theme}`,
        ['onSubtle', 'onVivid'],
        issues
      )) {
        const location = `${path}.${theme}.${context}`;
        entries(levels, location, translucencyLevels, issues);
        if (!record(levels)) continue;
        let previous = -1;
        for (const level of translucencyLevels) {
          const value = levels[level];
          if (
            typeof value !== 'number' ||
            !Number.isFinite(value) ||
            value < 0 ||
            value > 1 ||
            value <= previous
          ) {
            issues.push(`${location}.${level}: expected strictly increasing values from 0 to 1`);
          } else previous = value;
        }
      }
    }
  }
  for (const [name, component] of Object.entries(components)) {
    if (!record(component) || !record(component.effects)) continue;
    for (const key of ['translucency', 'backdropBlur'] as const) {
      if (component.effects[key] === undefined) continue;
      if (name !== 'card' && name !== 'container')
        issues.push(`components.${name}.effects.${key}: unsupported component`);
      if (!record(effects) || !effects[key])
        issues.push(`components.${name}.effects.${key}: requires global.effects.${key}`);
    }
  }
  if (issues.length) throw new Error(issues.join('\n'));
}
