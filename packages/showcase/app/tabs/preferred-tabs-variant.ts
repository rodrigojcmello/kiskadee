import type { TabsVariant } from '@kiskadee/core';
import type { TabsArtifactConfig } from '@kiskadee/react-components/tabs/config';

const order: TabsVariant[] = ['line', 'dot', 'box', 'segmented', 'bridge'];

// Only the generic Showcase route chooses a variant on behalf of the preset.
export function preferredTabsVariant(
  preference: TabsVariant | undefined,
  map: TabsArtifactConfig['tabsClassesMap']
) {
  if (preference && map?.[preference]) return preference;
  return order.find((variant) => map?.[variant]);
}
