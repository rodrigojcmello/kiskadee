import type { BadgeRelationElementStyle, ScaleBySize } from '@kiskadee/core';

/** Extra room around one dot or a group of dots, in the host's own size catalog. */
export function badgeDotRelation(
  host: 'text-field' | 'select' | 'dropdown',
  paddingLeft: ScaleBySize,
  paddingRight: ScaleBySize = paddingLeft
): BadgeRelationElementStyle {
  return {
    name: `${host}-badge-dot-relation`,
    scales: { paddingLeft, paddingRight: { ...paddingRight } }
  };
}
