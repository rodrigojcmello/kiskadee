import {
  type BackdropBlurLevel,
  type ClassNameByElementJSON,
  type SurfaceContext,
  surfaceContextBuckets,
  type TranslucencyLevel
} from '@kiskadee/core';

/** A tokenized surface always needs the base paint bridge, including when the effect is off. */
export function resolveSurfaceEffectClasses(
  element: ClassNameByElementJSON | undefined,
  context: SurfaceContext,
  level?: false | TranslucencyLevel,
  blur?: false | BackdropBlurLevel
) {
  const map = element?.e?.tr;
  const blurMap = element?.e?.bb;
  const filter = blur && typeof blurMap === 'object' ? blurMap[blur] : undefined;
  if (typeof map !== 'object') return filter;
  const bucket = surfaceContextBuckets[context];
  const utility =
    level === undefined
      ? filter && typeof blurMap === 'object' && blurMap[`${bucket}.auto`]
      : level && map[`${bucket}.${level}`];
  const fill = utility ? `k-tlc k-tlca ${utility}` : 'k-tlc';
  return filter ? `${fill} ${filter}` : fill;
}
