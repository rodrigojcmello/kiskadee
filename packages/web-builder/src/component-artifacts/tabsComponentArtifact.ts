import type {
  Schema,
  TabsBridgeLowerCurve,
  TabsIndicatorPosition,
  TabsIndicatorShape,
  TabsIndicatorWidth,
  TabsTabWidth,
  TabsVariant
} from '@kiskadee/core';

export const TABS_COMPONENT_ARTIFACT_PATH = 'components/tabs.kiskadee.json';

export type TabsComponentOptionsPayload = {
  variant?: TabsVariant;
  indicatorPosition?: TabsIndicatorPosition;
  indicatorShape?: TabsIndicatorShape;
  indicatorWidth?: TabsIndicatorWidth;
  tabWidth?: TabsTabWidth;
  separator?: boolean;
  lowerCurve?: TabsBridgeLowerCurve;
};

type VariantOptions = Omit<TabsComponentOptionsPayload, 'variant'>;

export type TabsComponentArtifactJSON = {
  component: 'tabs';
  options?: TabsComponentOptionsPayload;
  variants?: Partial<Record<TabsVariant, { options?: VariantOptions }>>;
};

function pickOptions(source: VariantOptions | undefined): VariantOptions {
  if (!source) return {};
  return {
    ...(source.indicatorPosition && { indicatorPosition: source.indicatorPosition }),
    ...(source.indicatorShape && { indicatorShape: source.indicatorShape }),
    ...(source.indicatorWidth && { indicatorWidth: source.indicatorWidth }),
    ...(source.tabWidth && { tabWidth: source.tabWidth }),
    ...(source.separator !== undefined && { separator: source.separator }),
    ...(source.lowerCurve && { lowerCurve: source.lowerCurve })
  };
}

export function buildTabsComponentArtifact(schema: Schema): TabsComponentArtifactJSON | null {
  const tabs = schema.components?.tabs;
  if (!tabs) return null;

  const options: TabsComponentOptionsPayload = {
    ...(tabs.options?.variant && { variant: tabs.options.variant }),
    ...pickOptions(tabs.options)
  };

  // Variant defaults belong to common metadata, independent of per-palette surface regions.
  const variants: NonNullable<TabsComponentArtifactJSON['variants']> = {};
  for (const [name, branch] of Object.entries(tabs.variants)) {
    const local = pickOptions(branch?.options);
    if (Object.keys(local).length) variants[name as TabsVariant] = { options: local };
  }
  const hasOptions = Object.keys(options).length > 0;
  const hasVariants = Object.keys(variants).length > 0;
  if (!hasOptions && !hasVariants) return null;
  return {
    component: 'tabs',
    ...(hasOptions && { options }),
    ...(hasVariants && { variants })
  };
}
