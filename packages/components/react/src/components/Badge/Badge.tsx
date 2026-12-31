'use client';

import type { ColorVariant } from '@kiskadee/core';
import { withComponentResources } from '../../shared/contexts/ComponentResourceBoundary.tsx';

import { useComponentScale } from '../../shared/contexts/DensityContext.tsx';

import './Badge.structural.scss';
import { Children, forwardRef, isValidElement } from 'react';
import { useKiskadee } from '../../shared/contexts/KiskadeeContext.tsx';
import {
  SurfaceContextProvider,
  useSurfaceContext
} from '../../shared/contexts/SurfaceContext.tsx';
import { useComponentClassMap } from '../../shared/contexts/useComponentClassMap.ts';
import { useRegionSurface } from '../../shared/contexts/useRegionSurface.ts';
import {
  DEFAULT_BADGE_EMPHASIS,
  DEFAULT_BADGE_INTENT,
  DEFAULT_BADGE_RADIUS,
  resolveBadgeClassNames
} from './Badge.class-names.ts';
import type { BadgeClassesMap, BadgeDotProps, BadgeMarkProps, BadgeProps } from './Badge.types.ts';

function useResolvedBadgeClasses({
  className,
  classNames = {},
  emphasis,
  intent,
  radius,
  size,
  dotVariant,
  shadow,
  surfaceContext
}: Pick<BadgeProps, 'className' | 'classNames' | 'surfaceContext'> & {
  emphasis: NonNullable<BadgeProps['emphasis']>;
  intent: NonNullable<BadgeProps['intent']>;
  radius: NonNullable<BadgeProps['radius']>;
  size?: BadgeProps['size'];
  dotVariant?: ColorVariant;
  shadow: boolean;
}) {
  const scale = useComponentScale('badge', size);
  const { classesMap } = useKiskadee();
  const consumedSurfaceContext = useSurfaceContext(surfaceContext);
  const elements =
    useComponentClassMap('badge', classesMap.badge as BadgeClassesMap | undefined) ?? {};
  return resolveBadgeClassNames({
    dotVariant,
    elements,
    className,
    classNames,
    intent,
    emphasis,
    scale,
    radius,
    shadow,
    surfaceContext: consumedSurfaceContext
  });
}

function SeparationLayer({ className, enabled }: { className?: string; enabled: boolean }) {
  return enabled && className ? <span aria-hidden="true" className={className} /> : null;
}

const BadgeRoot = forwardRef<HTMLSpanElement, BadgeProps>(function BadgeRoot(
  {
    className,
    classNames = {},
    emphasis = DEFAULT_BADGE_EMPHASIS,
    intent = DEFAULT_BADGE_INTENT,
    radius = DEFAULT_BADGE_RADIUS,
    size,
    separation = 'none',
    surfaceContext,
    children,
    ...props
  },
  ref
) {
  if (typeof children !== 'string' && typeof children !== 'number') {
    throw new Error('Badge requires exactly one string or number child.');
  }

  const resolved = useResolvedBadgeClasses({
    className,
    classNames,
    emphasis,
    intent,
    radius,
    size,
    shadow: false,
    surfaceContext
  });

  return (
    <span {...props} ref={ref} className={resolved.e1}>
      <span className={resolved.e2}>{children}</span>
      <SeparationLayer enabled={separation === 'ring'} className={resolved.e6} />
    </span>
  );
});

/** Internal composition for passive hosts that already resolved the Badge resources. */
export const BadgeDotSurface = forwardRef<
  HTMLSpanElement,
  BadgeDotProps & { dotVariant?: ColorVariant }
>(function BadgeDotSurface(
  {
    className,
    classNames = {},
    intent = DEFAULT_BADGE_INTENT,
    size,
    separation = 'none',
    dotVariant,
    shadow = false,
    surfaceContext,
    ...props
  },
  ref
) {
  const resolved = useResolvedBadgeClasses({
    className,
    classNames,
    emphasis: 'high',
    dotVariant,
    intent,
    radius: 'pill',
    size,
    shadow,
    surfaceContext
  });
  if (separation === 'ring' && shadow) {
    throw new Error('Badge.Dot does not accept shadow when separation is ring.');
  }
  return (
    <span {...props} ref={ref} className={resolved.e5}>
      <SeparationLayer enabled={separation === 'ring'} className={resolved.e6} />
    </span>
  );
});

const BadgeDot = forwardRef<HTMLSpanElement, BadgeDotProps>(function BadgeDot(props, ref) {
  return <BadgeDotSurface {...props} ref={ref} />;
});

const BadgeMark = forwardRef<HTMLSpanElement, BadgeMarkProps>(function BadgeMark(
  {
    className,
    classNames = {},
    emphasis,
    intent = DEFAULT_BADGE_INTENT,
    presentation = 'contained',
    size,
    separation = 'none',
    surfaceContext,
    children,
    ...props
  },
  ref
) {
  if (Children.count(children) !== 1 || !isValidElement(children)) {
    throw new Error('Badge.Mark requires exactly one consumer-provided icon element.');
  }
  if (presentation === 'full-bleed' && emphasis !== undefined) {
    throw new Error('Badge.Mark does not accept emphasis when presentation is full-bleed.');
  }

  const fullBleed = presentation === 'full-bleed';
  const markSurface = useRegionSurface('badge', 'e5', {
    intent,
    emphasis: emphasis ?? 'high',
    surfaceContext
  });
  const resolved = useResolvedBadgeClasses({
    className,
    classNames,
    emphasis: fullBleed ? 'high' : (emphasis ?? 'high'),
    intent,
    radius: 'pill',
    size,
    shadow: false,
    surfaceContext
  });

  return (
    <span {...props} ref={ref} className={fullBleed ? resolved.e3 : resolved.e5}>
      {fullBleed ? (
        children
      ) : (
        <span className={resolved.e4}>
          <SurfaceContextProvider value={markSurface}>{children}</SurfaceContextProvider>
        </span>
      )}
      <SeparationLayer enabled={separation === 'ring'} className={resolved.e6} />
    </span>
  );
});

export const Badge = Object.assign(withComponentResources('badge', BadgeRoot), {
  Dot: withComponentResources('badge', BadgeDot),
  Mark: withComponentResources('badge', BadgeMark)
});
