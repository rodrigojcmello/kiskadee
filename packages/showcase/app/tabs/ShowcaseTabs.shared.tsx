'use client';

import type { ComponentSize, TabsVariant } from '@kiskadee/core';
import { Button } from '@kiskadee/react-components/button';
import { Card } from '@kiskadee/react-components/card';
import { FamilyResolvedIcon, Icon } from '@kiskadee/react-components/icon';
import { Layout } from '@kiskadee/react-components/layout';
import {
  useComponentMetadata,
  useKiskadee,
  useSurfaceContext
} from '@kiskadee/react-components/resources';
import {
  type TabsArtifactConfig,
  useTabsArtifactConfig
} from '@kiskadee/react-components/tabs/config';
import { Text } from '@kiskadee/react-components/text';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, type ReactNode, useContext, useState } from 'react';
import { ShowcaseRouteControls } from '@/components/ShowcaseControls';
import { designSystemMeta } from '@/registry/design-systems.registry';
import type { DesignSystemKey } from '@/registry/registry-utils';
import { useShowcaseTextProfiles } from '@/utils/showcase-text-profiles';
import s from './Tabs.module.scss';

export type Example = 'library' | 'labels' | 'icons' | 'disabled' | 'overflow';
type SelectionKey = Example | 'focusTarget' | `size-${ComponentSize}`;
type Selections = Partial<Record<SelectionKey, string>>;
const Selection = createContext<{
  values: Selections;
  select: (example: SelectionKey, value: string) => void;
} | null>(null);

// The five routes show the same data. Each demonstration keeps its own selection.
export function TabsExampleSelection({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<Selections>({});
  const select = (example: SelectionKey, value: string) =>
    setValues((previous) => ({ ...previous, [example]: value }));
  return <Selection.Provider value={{ values, select }}>{children}</Selection.Provider>;
}

export function useTabsExampleSelection() {
  const selection = useContext(Selection);
  if (!selection) throw new Error('Missing Tabs example layout');
  return (example: SelectionKey, initial: string) => ({
    value: selection.values[example] ?? initial,
    onValueChange: (value: string) => selection.select(example, value)
  });
}

const variants = [
  { key: 'line', label: 'Line', description: 'An underline follows the selected tab.' },
  { key: 'dot', label: 'Dot', description: 'A small dot marks the selected tab.' },
  { key: 'box', label: 'Box', description: 'A filled shape highlights the selected tab.' },
  { key: 'segmented', label: 'Segmented', description: 'A shared frame connects the tabs.' },
  { key: 'bridge', label: 'Bridge', description: 'The selected tab joins the content below.' }
] as const;

function VariantMark({ variant }: { variant: TabsVariant }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 22" fill="currentColor">
      {variant === 'bridge' && (
        <path d="M0 19q2 0 2-3V7q0-3 3-3h9q3 0 3 3v9q0 3 3 3h28v2H0z" opacity=".25" />
      )}
      {variant === 'segmented' && (
        <>
          <rect
            x="1"
            y="3"
            width="46"
            height="16"
            rx="3"
            fill="none"
            stroke="currentColor"
            opacity=".55"
          />
          <path d="M16 3v16M32 3v16" stroke="currentColor" opacity=".55" />
          <rect x="1" y="3" width="15" height="16" rx="2" opacity=".25" />
        </>
      )}
      {variant === 'box' && <rect x="0" y="4" width="18" height="14" rx="7" opacity=".25" />}
      {variant === 'line' && <rect x="2" y="16" width="14" height="2.5" rx="1.25" />}
      {variant === 'dot' && <circle cx="9" cy="17" r="2" />}
      <rect x="4" y="10" width="10" height="2.5" rx="1.25" />
      <g opacity=".45">
        <rect x="20" y="10" width="9" height="2.5" rx="1.25" />
        <rect x="35" y="10" width="10" height="2.5" rx="1.25" />
      </g>
    </svg>
  );
}

function VariantMenu({
  available
}: {
  available: NonNullable<TabsArtifactConfig['tabsClassesMap']>;
}) {
  const pathname = usePathname();
  const profiles = useShowcaseTextProfiles();
  const { segment, theme } = useKiskadee();
  const surface = useSurfaceContext();
  const card = useComponentMetadata('card', { preservePrevious: false });
  const paint = card?.capabilities?.colorVariants?.standard?.[`${segment}.${theme}`]?.[surface];
  const active = (['high', 'medium', 'low', 'lowest', 'highest'] as const).find((level) =>
    paint?.primary?.includes(level)
  );
  const neutral = paint?.neutral?.includes('lowest') ? 'lowest' : paint?.neutral?.[0];
  const links = [
    { href: '/tabs', label: 'Preset default', mark: <FamilyResolvedIcon name="dashboard" /> },
    ...variants
      .filter(({ key }) => available[key])
      .map(({ key, label }) => ({
        href: `/tabs/${key}`,
        label,
        mark: <VariantMark variant={key} />
      }))
  ];
  return (
    <nav aria-label="Tabs variants" className={s.variants}>
      {links.map(({ href, label, mark }) => (
        <Link
          key={href}
          href={href}
          scroll={false}
          prefetch={false}
          aria-current={pathname === href ? 'page' : undefined}
          className={s.choice}
        >
          <Card
            className={s.tile}
            intent={pathname === href && active ? 'primary' : 'neutral'}
            emphasis={pathname === href && active ? active : neutral}
            border
          >
            <Layout
              padding={{ block: 'sm', inline: 'sm3' }}
              display="flex"
              direction="column"
              align="center"
            >
              <Icon decorative size="lg3">
                {mark}
              </Icon>
              <Text profile={profiles.bodyStrong}>{label}</Text>
              {pathname === href && (
                <span className={s.tick}>
                  <Icon decorative size="sm">
                    <FamilyResolvedIcon name="check" />
                  </Icon>
                </span>
              )}
            </Layout>
          </Card>
        </Link>
      ))}
    </nav>
  );
}

function AvailablePresets() {
  const { designSystem, setDesignSystem } = useKiskadee();
  const current = designSystemMeta[designSystem as DesignSystemKey];
  const hasButton = current && 'button' in current.components && current.components.button;
  const profiles = useShowcaseTextProfiles();
  const compatible = Object.entries(designSystemMeta).filter(
    ([, preset]) => 'tabs' in preset.components && preset.components.tabs
  );
  if (!hasButton) {
    return (
      <Text as="p" profile={profiles.body}>
        Use the Design System menu to select{' '}
        {compatible.map(([, preset]) => preset.displayName).join(' or ')}.
      </Text>
    );
  }
  return (
    <div className={s.presets}>
      {compatible.map(([key, preset]) => (
        <Button
          type="button"
          key={key}
          intent="primary"
          emphasis="medium"
          onClick={() => setDesignSystem(key)}
        >
          <Button.Label>{preset.displayName}</Button.Label>
        </Button>
      ))}
    </div>
  );
}

export function TabsShowcasePageShell({
  activeVariant,
  title,
  controls,
  children
}: {
  activeVariant?: TabsVariant;
  title: string;
  controls?: ReactNode;
  children?: ReactNode;
}) {
  const { tabsClassesMap, pending, error, retry } = useTabsArtifactConfig();
  const profiles = useShowcaseTextProfiles();
  const variant = variants.find(({ key }) => key === activeVariant);

  if (error)
    return (
      <p role="alert">
        Unable to load Tabs for this preset.{' '}
        <button type="button" onClick={retry}>
          Retry
        </button>
      </p>
    );
  if (pending) return <p role="status">Loading Tabs…</p>;
  const supported = activeVariant && tabsClassesMap?.[activeVariant];
  return (
    <Text as="section" profile={profiles.body} className={s.page}>
      <header className={s.header}>
        <Text as="h2" profile={profiles.pageTitle}>
          {title}
        </Text>
        <Text as="p" profile={profiles.body}>
          Switch between related views in the same space.
        </Text>
      </header>
      {tabsClassesMap && <VariantMenu available={tabsClassesMap} />}
      {supported && variant ? (
        <>
          {controls && (
            <ShowcaseRouteControls id="tabs" eyebrow="Tabs" title="Controls">
              {controls}
            </ShowcaseRouteControls>
          )}
          <div className={s.caption}>
            <Text as="h3" profile={profiles.sectionTitle}>
              {variant.label}
            </Text>
            <Text as="p" profile={profiles.body} emphasis="medium">
              {variant.description}
            </Text>
          </div>
          {children}
        </>
      ) : (
        <div className={s.unavailable}>
          <Text as="h3" profile={profiles.sectionTitle} role="status">
            {variant
              ? `${variant.label} is unavailable in this preset.`
              : 'Choose a design system that includes Tabs.'}
          </Text>
          {tabsClassesMap ? <Link href="/tabs">Use the preset default</Link> : <AvailablePresets />}
        </div>
      )}
    </Text>
  );
}
