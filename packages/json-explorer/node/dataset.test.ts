import { beforeAll, describe, expect, it } from 'vitest';
import { fluentButtonConfig, loadFluentButtonReference } from '../examples/fluent-button.ts';
import type {
  InspectionDataset,
  InspectionModel,
  TypeDefinition
} from '../src/model/inspection.ts';
import {
  createRootNode,
  getNavigationDefinition,
  getNodeChildren,
  getTypeSummary
} from '../src/model/navigation.ts';
import { assertJsonValue, prepareDataset } from './dataset.ts';

function structure(model: InspectionModel, definition: TypeDefinition): TypeDefinition {
  if (definition.kind !== 'union') return definition;
  const members = definition
    .alternatives!.map((id) => model.definitions[id])
    .filter((item) => item.label !== 'undefined');
  return members.length === 1 ? structure(model, members[0]) : definition;
}
function child(model: InspectionModel, definition: TypeDefinition, key: string) {
  const property = structure(model, definition).properties?.find((item) => item.key === key);
  expect(property, key).toBeDefined();
  return structure(model, model.definitions[property!.typeId]);
}

// Type extraction builds a TypeScript program. Share one real dataset per adapter mode.
describe('Fluent Button type-only inspection', () => {
  let data: InspectionDataset;
  beforeAll(async () => {
    const { referenceAdapter: _adapter, ...target } = fluentButtonConfig;
    data = await prepareDataset(target);
  });

  it('can prepare type-only data without invoking a reference adapter', () => {
    expect(data).not.toHaveProperty('reference');
  });

  it('reads the current contract with the Teams generic and full finite maps', () => {
    const { model } = data;
    const root = model.definitions[model.root.typeId];
    expect(root.properties?.map((item) => item.key)).toEqual([
      'contentSurfaceContext',
      'effects',
      'options',
      'elements'
    ]);
    expect(child(model, root, 'options').properties).toHaveLength(10);
    const elements = child(model, root, 'elements');
    expect(elements.properties).toHaveLength(12);
    const e1 = child(model, elements, 'e1');
    expect(e1.properties).toHaveLength(5);
    expect(e1.documentation?.description).toBe('e1 — button container/surface');
    const palettes = child(model, e1, 'palettes');
    expect(palettes.properties?.map((item) => item.key).sort()).toEqual([
      'default',
      'dynamic',
      'teams'
    ]);
    const scales = child(model, e1, 'scales');
    const padding = child(model, scales, 'paddingTop');
    expect(padding.kind).toBe('union');
    const sizeMap = padding
      .alternatives!.map((id) => model.definitions[id])
      .find((type) => type.kind === 'object');
    expect(sizeMap?.properties).toHaveLength(11);
    expect(model.diagnostics).toEqual([]);
    expect(Object.keys(model.definitions).length).toBeLessThan(1000);
  });
});

describe('Fluent Button reference inspection', () => {
  let data: InspectionDataset;
  beforeAll(async () => {
    data = await prepareDataset(fluentButtonConfig);
  });

  it('loads the authoritative preset reference without building Web artifacts', async () => {
    const reference = data.reference as Record<string, any>;
    expect(Object.keys(reference)).toHaveLength(4);
    expect(Object.keys(reference.options)).toHaveLength(9);
    expect(reference.options).not.toHaveProperty('selectionIntent');
    expect(reference.elements.e1).not.toHaveProperty('effects');
    expect(reference.elements.e1.scales.paddingTop).toEqual({
      's:sm:1': 4,
      's:md:1': 6,
      's:lg:1': 9,
      's:lg:2': 13
    });
    expect(reference.elements.e1.palettes).toHaveProperty('teams');
    expect(data.secondaryLabelField).toBe('name');
    expect(await loadFluentButtonReference()).toEqual(data.reference);
  });

  it('does not paint the direct-state form as provided for an intent-keyed Button palette', () => {
    const { model, reference } = data;
    let node = createRootNode(model, reference);
    for (const key of [
      'elements',
      'e1',
      'palettes',
      'default',
      'light',
      'onVivid',
      'standard',
      'boxColor'
    ]) {
      const child = getNodeChildren(model, node).find((candidate) => candidate.label === key);
      if (!child) throw new Error(`Missing real Button property ${key}.`);
      node = child;
    }
    const forms = getNodeChildren(model, node);
    expect(forms).toHaveLength(2);
    expect(getTypeSummary(model, node)).toBe('2 allowed forms');
    const direct = forms.find((form) =>
      getNavigationDefinition(model, form).properties?.some((p) => p.key === 'rest' && !p.optional)
    );
    expect(direct?.reference).toEqual({ kind: 'none', applicable: false, scope: 'alternative' });
    const provided = forms.filter((form) => form.reference.kind === 'value');
    expect(provided).toHaveLength(1);
    expect(
      getNodeChildren(model, provided[0]).find((child) => child.label === 'primary')?.reference.kind
    ).toBe('value');
  });
});

describe('reference JSON boundaries', () => {
  it('accepts false, zero, null and empty values', () => {
    expect(() =>
      assertJsonValue({
        zero: 0,
        enabled: false,
        emptyText: '',
        emptyArray: [],
        emptyObject: {},
        nil: null
      })
    ).not.toThrow();
  });
  it('rejects coercions, undefined, class instances and cycles', () => {
    const cyclic: Record<string, unknown> = {};
    cyclic.self = cyclic;
    for (const invalid of [
      undefined,
      { value: undefined },
      Number.NaN,
      Infinity,
      1n,
      Symbol('key'),
      () => null,
      new Date(),
      cyclic
    ]) {
      expect(() => assertJsonValue(invalid)).toThrow();
    }
  });
});
