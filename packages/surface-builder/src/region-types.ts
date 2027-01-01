import type {
  ColorVariant,
  ContentSurfaceContextMap,
  SurfaceContext,
  ThemeMode
} from '@kiskadee/core';

export type RegionSurface = {
  output: ContentSurfaceContextMap;
  /** Sparse exceptions. Each matched coordinate replaces the entire state leaf. */
  against?: Record<string, ContentSurfaceContextMap>;
};

export type SurfaceRegionBranch = {
  regions?: Record<string, RegionSurface>;
  /** Select coordinates where holding Pressed could invalidate a stable surface. */
  transientPressed?: {
    segment: string;
    theme: ThemeMode;
    input: SurfaceContext;
    variant: ColorVariant;
    selected: boolean;
  }[];
  variants?: Record<string, SurfaceRegionBranch>;
  modes?: Record<string, SurfaceRegionBranch>;
};

export type SurfaceDiagnostic = { path: string; reason: string };
