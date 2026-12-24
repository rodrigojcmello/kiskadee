import type { ComponentElementClassNameMapJSON } from '@kiskadee/core';
import { expect, it } from 'vitest';
import { schema } from '../../../presets/src/presets/fluent-2-microsoft/fluent-2-microsoft.schema.ts';
import { withPrebuiltTestSurfaces } from '../component-artifacts/surfaceTestFixtures.ts';
import { convertElementSchemaToStyleKeys } from '../phase-1-convert-schema-to-style-keys/convertElementSchemaToStyleKeys.ts';
import { mapStyleKeyUsage } from '../phase-2-map-style-key-usage/mapStyleKeyUsage.ts';
import { shortenCssClassNames } from '../phase-3-shorten-css-class-names/shortenCssClassNames.ts';
import { generateCssSplit } from '../phase-4-convert-style-keys-to-css-rules/generateCssSplit.ts';
import { generateClassNamesMapSplit } from '../phase-5-generate-class-names-map/generateClassNamesMap.ts';
import { planTranslucency } from './translucency.ts';
import { DEFAULT_WEB_STYLE_EMISSION_POLICY } from './web-build-policy.ts';

it('shares contextual fill multipliers across the materialized Card and Container without leaking to other elements', async () => {
  const resolved = withPrebuiltTestSurfaces(structuredClone(schema));
  const plan = planTranslucency(resolved, DEFAULT_WEB_STYLE_EMISSION_POLICY);
  const options = { webStyleEmissionPolicy: plan.policy, forceState: true };
  const { styleKeys, toneMetadataByPalette } = convertElementSchemaToStyleKeys(
    resolved,
    plan.policy
  );
  const names = shortenCssClassNames(
    mapStyleKeyUsage(styleKeys, { ...options, additionalStyleKeys: plan.styleKeys })
  );
  const css = await generateCssSplit(styleKeys, names, options);
  const maps = generateClassNamesMapSplit(styleKeys, names, toneMetadataByPalette, options);
  plan.publish(css, maps, names);
  function root(palette: string, component: string) {
    return (maps.palettes[palette]![component] as ComponentElementClassNameMapJSON).e1!;
  }
  const palette = 'default.light';
  const card = root(palette, 'card');
  const container = root(palette, 'container');
  const scale = card.e!.tr as Record<string, string>;
  expect(scale).toEqual(container.e!.tr);
  const blur = card.e!.bb as Record<string, string>;
  expect(blur).toEqual(container.e!.bb);
  expect(blur['s.auto']).toBe(scale['s.medium']);
  expect(blur['v.auto']).toBe(scale['v.medium']);
  expect(
    css.palettes[palette]!.split(
      `.${blur.medium}{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}`
    )
  ).toHaveLength(2);
  expect(root(palette, 'button').e?.bb).toBeUndefined();
  expect(scale['s.low']).toBe(scale['v.medium']);
  expect(scale['s.medium']).not.toBe(scale['v.medium']);
  expect(scale['s.medium']).not.toBe(
    (root('teams.dark', 'card').e!.tr as Record<string, string>)['s.medium']
  );
  expect(css.palettes[palette]!.split(`.${scale['s.medium']}{--k-tlc-alpha:0.8}`)).toHaveLength(2);
  expect(root(palette, 'button').e?.tr).toBeUndefined();
  const paint = container.c!.s!.s!.neutral!.m!;
  expect(card.c!.s!.s!.neutral!.m!.split(' ')).toContain(paint);
  expect(css.palettes[palette]!.replace(/\s/g, '')).toContain(`.${paint}{--k-bgc:#f2f2f2`);
});

it('keeps normal emission when the catalog exists without targets', () => {
  const copy = structuredClone(schema);
  delete copy.components.card!.effects!.translucency;
  delete copy.components.card!.effects!.backdropBlur;
  delete copy.components.container!.effects;
  const plan = planTranslucency(copy, DEFAULT_WEB_STYLE_EMISSION_POLICY);
  expect(plan.policy).toEqual(DEFAULT_WEB_STYLE_EMISSION_POLICY);
  expect(plan.styleKeys).toEqual([]);
});

it('keeps missing contexts on the base paint path and lets Container opt in independently', () => {
  const copy = structuredClone(schema);
  delete copy.components.card!.effects!.translucency;
  delete copy.global!.effects!.translucency!.light!.onVivid;
  const plan = planTranslucency(copy, DEFAULT_WEB_STYLE_EMISSION_POLICY);
  expect(plan.policy.components?.card).toEqual(DEFAULT_WEB_STYLE_EMISSION_POLICY.components?.card);
  expect(plan.policy.components?.container?.elements?.e1?.boxColorEmission).toBe('token');
  const palette = 'default.light';
  const container: ComponentElementClassNameMapJSON = { e1: { c: { s: {}, v: {} } } };
  const css = { coreCss: '', effectsCss: '', palettes: { [palette]: '' } };
  plan.publish(
    css,
    { core: {}, palettes: { [palette]: { container } } },
    Object.fromEntries(plan.styleKeys.map((key, i) => [key, `t${i}`]))
  );
  expect(Object.keys(container.e1!.e!.tr!)).toEqual(['s.low', 's.medium', 's.high']);
  expect(container.e1!.e!.bb).not.toHaveProperty(['v.auto']);
  expect(css.palettes[palette]).not.toContain('undefined');
});

it('supports blur without a fill bridge and omits automatic classes without a preset preference', () => {
  const copy = structuredClone(schema);
  delete copy.components.card!.effects!.translucency;
  delete copy.global!.effects!.backdropBlur!.defaultTranslucency;
  const plan = planTranslucency(copy, DEFAULT_WEB_STYLE_EMISSION_POLICY);
  const palette = 'default.light';
  const card: ComponentElementClassNameMapJSON = { e1: {} };
  const container: ComponentElementClassNameMapJSON = { e1: { c: { s: {} } } };
  plan.publish(
    { coreCss: '', effectsCss: '', palettes: { [palette]: '' } },
    { core: {}, palettes: { [palette]: { card, container } } },
    Object.fromEntries(plan.styleKeys.map((key, i) => [key, `t${i}`]))
  );
  expect(card.e1!.e!.tr).toBeUndefined();
  expect(Object.keys(card.e1!.e!.bb!)).toEqual(['low', 'medium', 'high']);
  expect(container.e1!.e!.bb).toEqual(card.e1!.e!.bb);
  expect(container.e1!.e!.tr).toBeDefined();
});

it('publishes blur on a geometry-only Card even without any palette bundle', () => {
  const copy = structuredClone(schema);
  delete copy.components.container!.effects;
  const root = copy.components.card!.elements.e1!;
  delete root.palettes;
  const plan = planTranslucency(copy, DEFAULT_WEB_STYLE_EMISSION_POLICY);
  const names = { backdropBlur__4: 'small', backdropBlur__12: 'mid', backdropBlur__24: 'large' };
  const card: ComponentElementClassNameMapJSON = { e1: { d: 'geometry', e: { h: 'shadow' } } };
  const css = { coreCss: '', effectsCss: '', palettes: {} };
  plan.publish(css, { core: { card }, palettes: {} }, names);
  expect(card.e1!.e!.bb).toEqual({ low: 'small', medium: 'mid', high: 'large' });
  expect(card.e1!.e!.h).toBe('shadow');
  expect(card.e1!.e!.tr).toBeUndefined();
  expect(card.e1!.c).toBeUndefined();
  expect(css.coreCss).toContain(
    '.mid{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}'
  );
});
