import {
  backdropBlurLevels,
  type ComponentClassNameMapSplitJSON,
  type ComponentElementClassNameMapJSON,
  type Schema,
  surfaceContextBuckets,
  surfaceContexts,
  type ThemeMode,
  translucencyLevels
} from '@kiskadee/core';
import type { SplitCssBundles } from '../phase-4-convert-style-keys-to-css-rules/generateCssSplit.ts';
import type { WebStyleEmissionPolicy } from './web-build-policy.ts';

/** Only opted-in paint owners switch to token emission, across all states. */
export function planTranslucency(schema: Schema, base: WebStyleEmissionPolicy) {
  const catalog = schema.global?.effects?.translucency;
  const blur = schema.global?.effects?.backdropBlur;
  const blurOwners = (['card', 'container'] as const).filter(
    (name) => schema.components[name]?.effects?.backdropBlur?.e1
  );
  const blurKey = (radius: number) => `backdropBlur__${radius}`;
  const components = { ...base.components };
  const targets: { component: string; element: string }[] = [];
  const keys = new Set<string>();
  if (blur && blurOwners.length)
    for (const level of backdropBlurLevels) keys.add(blurKey(blur.levels[level]));
  const identity = (amount: number) => `translucency__${amount}`;
  for (const component of ['card', 'container'] as const) {
    const owner = schema.components[component];
    if (!owner?.effects?.translucency || !catalog) continue;
    const elements = { ...components[component]?.elements };
    for (const element of Object.keys(owner.effects.translucency)) {
      elements[element] = { ...elements[element], boxColorEmission: 'token' };
      targets.push({ component, element });
    }
    for (const themes of Object.values(owner.elements.e1?.palettes ?? {})) {
      for (const theme of Object.keys(themes ?? {}) as ThemeMode[]) {
        for (const context of surfaceContexts) {
          const levels = catalog[theme]?.[context];
          if (levels && themes?.[theme]?.[context]) {
            for (const level of translucencyLevels) keys.add(identity(levels[level]));
          }
        }
      }
    }
    components[component] = { ...components[component], elements };
  }

  return {
    policy: { ...base, components },
    styleKeys: [...keys],
    publish(
      css: SplitCssBundles,
      maps: ComponentClassNameMapSplitJSON,
      names: Record<string, string>
    ) {
      if (!targets.length && !blurOwners.length) return;
      // Blur filters the scene behind the root. It does not require a fill.
      const blurClasses: Record<string, string> = {};
      let blurCss = '';
      if (blur && blurOwners.length) {
        for (const level of backdropBlurLevels) {
          const radius = blur.levels[level];
          const name = names[blurKey(radius)];
          if (!name) throw new Error(`Missing backdrop blur utility for ${level}`);
          blurClasses[level] = name;
          blurCss += `.${name}{-webkit-backdrop-filter:blur(${radius}px);backdrop-filter:blur(${radius}px)}`;
        }
      }
      const palettes = Object.entries(maps.palettes);
      const paletteOwners: typeof blurOwners = [];
      let usesCoreBlur = false;
      if (blur) {
        for (const component of blurOwners) {
          const root = (maps.core[component] as ComponentElementClassNameMapJSON | undefined)?.e1;
          const hasPalette = palettes.some(
            ([, map]) => (map[component] as ComponentElementClassNameMapJSON | undefined)?.e1
          );
          if (hasPalette) paletteOwners.push(component);
          else if (root) {
            root.e = { ...root.e, bb: blurClasses };
            usesCoreBlur = true;
          }
        }
      }
      if (usesCoreBlur) css.coreCss += blurCss;
      for (const [palette, map] of palettes) {
        const theme = palette.split('.')[1] as ThemeMode;
        const rules = new Set<string>();
        for (const { component, element } of targets) {
          const target = (map[component] as ComponentElementClassNameMapJSON | undefined)?.[
            element
          ];
          if (!target?.c) continue;
          // Even a palette without an effect scale needs the original token fill.
          const classes: Record<string, string> = {};
          for (const context of surfaceContexts) {
            const levels = catalog?.[theme]?.[context];
            const bucket = surfaceContextBuckets[context];
            if (!levels || !target.c[bucket]) continue;
            for (const level of translucencyLevels) {
              const amount = levels[level];
              const name = names[identity(amount)];
              if (!name)
                throw new Error(`Missing translucency utility for ${palette}.${context}.${level}`);
              classes[`${bucket}.${level}`] = name;
              rules.add(`.${name}{--k-tlc-alpha:${1 - amount}}`);
            }
          }
          target.e = { ...target.e, tr: classes };
        }
        if (blur && paletteOwners.length) {
          rules.add(blurCss);
          for (const component of paletteOwners) {
            map[component] ??= {};
            const elements = map[component] as ComponentElementClassNameMapJSON;
            elements.e1 ??= {};
            const target = elements.e1;
            const classes = { ...blurClasses };
            const tr = target.e?.tr;
            if (blur.defaultTranslucency && typeof tr === 'object') {
              for (const bucket of Object.values(surfaceContextBuckets)) {
                const auto = tr[`${bucket}.${blur.defaultTranslucency}`];
                if (auto) classes[`${bucket}.auto`] = auto;
              }
            }
            target.e = { ...target.e, bb: classes };
          }
        }
        if (rules.size) css.palettes[palette] += [...rules].join('');
      }
    }
  };
}
