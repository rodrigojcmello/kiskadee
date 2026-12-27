'use client';

import { type ComponentVariantModeClassNameMapJSON, surfaceContextBuckets } from '@kiskadee/core';
import { Layout } from '@kiskadee/react-components/layout';
import {
  useComponentClassMapResolution,
  useKiskadee,
  useSurfaceContext
} from '@kiskadee/react-components/resources';
import { Text } from '@kiskadee/react-components/text';
import type { ReactNode } from 'react';
import { useShowcaseTextProfiles } from '@/utils/showcase-text-profiles';

export function OutlineBackgroundComparison({
  component,
  className,
  children
}: {
  component: 'textField' | 'select';
  className: string;
  children: (props: { intent: 'neutral' | 'neutral-alt'; label: string }) => ReactNode;
}) {
  const { classesMap } = useKiskadee();
  const surface = useSurfaceContext();
  const profiles = useShowcaseTextProfiles();
  const { classMap, error, pending } = useComponentClassMapResolution(
    component,
    classesMap[component] as ComponentVariantModeClassNameMapJSON | undefined
  );
  // Other elements can publish Alt while the Outline shell still inherits Standard.
  const paint = classMap?.standard?.outline?.e3?.c?.[surfaceContextBuckets[surface]];
  const standard = paint?.s?.neutral?.m;
  const alt = paint?.a?.neutral?.m;
  if (pending || error || !standard || !alt || standard === alt) return null;

  const title = `${component}-outline-backgrounds`;
  return (
    <section className={className} aria-labelledby={title}>
      <Text as="h3" id={title} profile={profiles.sectionTitle}>
        Outline backgrounds
      </Text>
      <Layout display="grid" columns={{ 'bp:all': 1, 'bp:lg:1': 2 }} gap="md">
        {children({ intent: 'neutral', label: 'Standard' })}
        {children({ intent: 'neutral-alt', label: 'Alt' })}
      </Layout>
    </section>
  );
}
