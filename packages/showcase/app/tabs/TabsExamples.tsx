'use client';

import type { TabsVariant } from '@kiskadee/core';
import { Container } from '@kiskadee/react-components/container';
import {
  FamilyResolvedIcon,
  type FamilyResolvedIconProps,
  Icon
} from '@kiskadee/react-components/icon';
import { Layout } from '@kiskadee/react-components/layout';
import { useKiskadee, useSurfaceContext } from '@kiskadee/react-components/resources';
import { Separator } from '@kiskadee/react-components/separator';
import type { TabsLine, TabsLineRootProps } from '@kiskadee/react-components/tabs/line';
import { Text } from '@kiskadee/react-components/text';
import Image from 'next/image';
import { Fragment, type ReactNode } from 'react';
import { ShowcaseExampleCard } from '@/components/ShowcaseBackground/ShowcaseExampleCard';
import { ShowcaseContentSelectControl } from '@/components/ShowcaseControls';
import { useShowcaseTextProfiles } from '@/utils/showcase-text-profiles';
import {
  type Example,
  TabsShowcasePageShell,
  useTabsExampleSelection
} from './ShowcaseTabs.shared';
import s from './Tabs.module.scss';
import type { useTabsSettings } from './TabsControls';

const files = [
  {
    name: 'Alpine dusk',
    image: '/fixtures/card-landscape.svg',
    info: 'Illustration · 1.8 MB',
    shared: true,
    favorite: true
  },
  {
    name: 'Flow study',
    image: '/fixtures/tabs/flow.svg',
    info: 'Wallpaper · 3.2 MB',
    shared: true,
    favorite: false
  },
  {
    name: 'Sunroom',
    image: '/fixtures/tabs/sunroom.svg',
    info: 'Poster · 2.4 MB',
    shared: false,
    favorite: true
  }
];

function Files({ filter }: { filter: 'all' | 'shared' | 'favorite' | 'trash' }) {
  const profiles = useShowcaseTextProfiles();
  if (filter === 'trash') {
    return (
      <div className={s.empty}>
        <Icon decorative>
          <FamilyResolvedIcon name="trash" />
        </Icon>
        <Text profile={profiles.bodyStrong}>Trash is empty</Text>
        <Text profile={profiles.body}>Deleted files stay here for 30 days.</Text>
      </div>
    );
  }
  return (
    <ul className={s.files}>
      {files
        .filter((file) => filter === 'all' || file[filter])
        .map((file) => (
          <li key={file.name}>
            <Image className={s.art} src={file.image} alt="" width={320} height={144} unoptimized />
            <div>
              <Text as="p" profile={profiles.bodyStrong}>
                {file.name}
              </Text>
              <Text as="p" profile={profiles.caption} emphasis="medium">
                {file.info}
              </Text>
            </div>
            {file.favorite && (
              <Icon label="Favorite" size="sm">
                <FamilyResolvedIcon name="heart" />
              </Icon>
            )}
          </li>
        ))}
    </ul>
  );
}

type Entry = {
  value: string;
  label: string;
  icon?: FamilyResolvedIconProps['name'];
  disabled?: boolean;
  panel: ReactNode;
};

const examples: Record<Example, { title: string; items: Entry[] }> = {
  library: {
    title: 'Asset library',
    items: [
      { value: 'all', label: 'All files', icon: 'grid', panel: <Files filter="all" /> },
      { value: 'shared', label: 'Shared', icon: 'users', panel: <Files filter="shared" /> },
      { value: 'favorite', label: 'Favorites', icon: 'heart', panel: <Files filter="favorite" /> },
      { value: 'trash', label: 'Trash', icon: 'trash', panel: <Files filter="trash" /> }
    ]
  },
  labels: {
    title: 'Text only',
    items: [
      { value: 'day', label: 'Day', panel: 'Today · Design review at 10 AM' },
      { value: 'week', label: 'Week', panel: 'This week · 5 meetings across 3 days' },
      { value: 'month', label: 'Month', panel: 'This month · 12 meetings and 2 workshops' }
    ]
  },
  icons: {
    title: 'Icons only',
    items: [
      { value: 'inbox', label: 'Inbox', icon: 'mail', panel: 'Inbox · 3 unread messages' },
      { value: 'sent', label: 'Sent', icon: 'send', panel: 'Sent · 12 messages this week' },
      { value: 'saved', label: 'Saved', icon: 'heart', panel: 'Saved · 6 messages' },
      { value: 'trash', label: 'Trash', icon: 'trash', panel: 'Trash · No messages' }
    ]
  },
  disabled: {
    title: 'Disabled tab',
    items: [
      { value: 'drafts', label: 'Drafts', panel: '2 drafts ready for review.' },
      {
        value: 'scheduled',
        label: 'Scheduled',
        disabled: true,
        panel: 'Scheduling is unavailable.'
      },
      { value: 'published', label: 'Published', panel: '8 articles published this month.' }
    ]
  },
  overflow: {
    title: 'Limited space',
    items: [
      { value: 'overview', label: 'Overview', panel: 'Design team · 8 members' },
      { value: 'access', label: 'Access permissions', panel: '2 admins and 6 editors' },
      { value: 'billing', label: 'Billing history', panel: 'The next invoice is due on May 15.' },
      {
        value: 'integrations',
        label: 'Integrations',
        panel: 'Calendar and file storage connected.'
      },
      { value: 'log', label: 'Activity log', panel: 'Jamie invited a new editor yesterday.' }
    ]
  }
};

const sizeItems: Entry[] = [
  {
    value: 'overview',
    label: 'Project',
    icon: 'dashboard',
    panel: 'Project overview · 8 open tasks'
  },
  { value: 'members', label: 'Team', icon: 'users', panel: '4 designers and 2 developers' },
  { value: 'tasks', label: 'Tasks', icon: 'list', panel: '3 tasks are due this week.' }
];

type Settings = Pick<
  ReturnType<typeof useTabsSettings>,
  | 'controls'
  | 'activationMode'
  | 'previewSize'
  | 'sizeControl'
  | 'sizes'
  | 'intent'
  | 'emphasis'
  | 'previewEmphasis'
  | 'emphasisControl'
>;
type SelectionProps = Pick<
  TabsLineRootProps,
  | 'value'
  | 'onValueChange'
  | 'children'
  | 'size'
  | 'activationMode'
  | 'intent'
  | 'emphasis'
  | 'inert'
>;

// Resolve the host inside the example Card so the panel meets the selected Bridge shell.
function FluentBridgePanel({ low, children }: { low: boolean; children: ReactNode }) {
  const { theme } = useKiskadee();
  const surface = useSurfaceContext();
  const inverse = theme === 'light' && surface === 'onVivid';
  const lowPanel = inverse ? 'low' : 'medium';
  const mediumPanel = inverse || theme === 'dark' ? 'medium' : 'highest';
  return (
    <Container
      intent={low || inverse ? 'primaryComplementary' : 'primary'}
      emphasis={low ? lowPanel : mediumPanel}
    >
      {children}
    </Container>
  );
}

// Each route supplies its own typed Root and lazy entry. Examples reuse the same slots.
export function TabsExamples({
  variant,
  tabs: Tabs,
  settings: {
    controls,
    activationMode,
    previewSize,
    sizeControl,
    sizes,
    intent,
    emphasis,
    previewEmphasis,
    emphasisControl
  },
  renderRoot
}: {
  variant: TabsVariant;
  tabs: Pick<typeof TabsLine, 'Bar' | 'Tab' | 'Content'>;
  settings: Settings;
  renderRoot: (props: SelectionProps) => ReactNode;
}) {
  const selection = useTabsExampleSelection();
  const focusTarget = selection('focusTarget', 'focus');
  const focusOnSelected = focusTarget.value === 'selected';
  const profiles = useShowcaseTextProfiles();
  const { designSystem } = useKiskadee();
  const bridge = variant === 'bridge' && designSystem === 'fluent-2-microsoft';

  function example(id: Example | Settings['sizes'][number]) {
    const level = id === 'library' ? previewEmphasis : emphasis;
    const { items, title } =
      typeof id === 'string' ? examples[id] : { items: sizeItems, title: `${id.label} tabs` };
    const panels = items.map(({ value, panel }) => (
      <Tabs.Content key={value} value={value}>
        <Layout padding={bridge ? 'md' : { blockStart: id === 'library' ? 'md' : 'sm' }}>
          <Text as="div" profile={profiles.body}>
            {panel}
          </Text>
        </Layout>
      </Tabs.Content>
    ));

    return renderRoot({
      ...selection(typeof id === 'string' ? id : `size-${id.value}`, items[0].value),
      size: typeof id !== 'string' ? id.value : id === 'library' ? previewSize : undefined,
      activationMode,
      intent,
      emphasis: level,
      children: (
        <>
          <Tabs.Bar aria-label={title}>
            {items.map(({ label, value, icon, disabled }) => (
              <Tabs.Tab
                key={value}
                value={value}
                label={id === 'icons' ? undefined : <span className={s.label}>{label}</span>}
                accessibilityLabel={id === 'icons' ? label : undefined}
                title={id === 'icons' ? label : undefined}
                icon={icon && <FamilyResolvedIcon name={icon} />}
                disabled={disabled}
              />
            ))}
          </Tabs.Bar>
          {bridge ? <FluentBridgePanel low={level === 'low'}>{panels}</FluentBridgePanel> : panels}
        </>
      )
    });
  }

  function specimen(id: Exclude<Example, 'library'>) {
    return (
      <Layout padding="md" classNames={{ e2: s.specimen }}>
        <Text as="h4" profile={profiles.groupTitle}>
          {examples[id].title}
        </Text>
        <div className={id === 'overflow' ? s.narrow : undefined}>{example(id)}</div>
      </Layout>
    );
  }

  return (
    <TabsShowcasePageShell title="Tabs" activeVariant={variant} controls={controls}>
      <ShowcaseExampleCard className={s.preview} padding={false} clipContent shadow={false}>
        <Container intent="neutralComplementary" emphasis="low">
          <Layout padding="md" display="grid" gap="md" classNames={{ e2: s.previewControls }}>
            <ShowcaseContentSelectControl
              label="Emphasis"
              placeholder="Unavailable"
              variant="sequential"
              loop
              {...emphasisControl}
            />
            <ShowcaseContentSelectControl
              label="Size"
              placeholder="Unavailable"
              variant="sequential"
              loop
              {...sizeControl}
            />
          </Layout>
        </Container>
        <Separator intent="neutral" emphasis="low" />
        <Layout padding="lg">{example('library')}</Layout>
      </ShowcaseExampleCard>
      {sizes.length > 0 && (
        <section className={s.section} aria-labelledby="tabs-sizes-title">
          <Text as="h3" id="tabs-sizes-title" profile={profiles.sectionTitle}>
            Sizes
          </Text>
          <ShowcaseExampleCard padding={false} shadow={false} className={s.card}>
            {sizes.map((entry, index) => (
              <Fragment key={entry.value}>
                {index > 0 && <Separator emphasis="low" />}
                <Layout padding="md">
                  <div className={s.sizeRow}>
                    <Text as="h4" profile={profiles.groupTitle}>
                      {entry.label}
                    </Text>
                    <div className={s.specimen}>{example(entry)}</div>
                  </div>
                </Layout>
              </Fragment>
            ))}
          </ShowcaseExampleCard>
        </section>
      )}
      <section className={s.section} aria-labelledby="tabs-states-title">
        <Text as="h3" id="tabs-states-title" profile={profiles.sectionTitle}>
          Interaction states
        </Text>
        <ShowcaseExampleCard className={`${s.card} ${s.stateCard}`} shadow={false}>
          <ShowcaseContentSelectControl
            label="Focus target"
            width={160}
            options={[
              { value: 'focus', label: 'Focus' },
              { value: 'selected', label: 'Selected' }
            ]}
            {...focusTarget}
          />
          <div
            className={s.states}
            role="img"
            aria-label={
              focusOnSelected
                ? 'Tabs at rest, hovered, pressed, unselected, selected with a keyboard focus ring and disabled.'
                : 'Tabs at rest, hovered, pressed, focused with a keyboard ring, selected and disabled.'
            }
          >
            {renderRoot({
              inert: true,
              value: 'selected',
              intent,
              emphasis,
              children: (
                <Tabs.Bar aria-labelledby="tabs-states-title">
                  <Tabs.Tab value="rest" label="Rest" />
                  <Tabs.Tab value="hover" label="Hover" status="hover" />
                  <Tabs.Tab value="pressed" label="Pressed" status="pressed" />
                  <Tabs.Tab
                    value="focus"
                    label="Focus"
                    status={focusOnSelected ? undefined : 'focus'}
                  />
                  <Tabs.Tab
                    value="selected"
                    label={focusOnSelected ? 'Focus + Selected' : 'Selected'}
                    status={focusOnSelected ? 'focus' : undefined}
                  />
                  <Tabs.Tab value="disabled" label="Disabled" disabled />
                </Tabs.Bar>
              )
            })}
          </div>
        </ShowcaseExampleCard>
      </section>
      <section className={s.section}>
        <Text as="h3" profile={profiles.sectionTitle}>
          Examples
        </Text>
        <div className={s.examples}>
          <ShowcaseExampleCard padding={false} shadow={false} className={s.card}>
            {specimen('labels')}
            <Separator emphasis="low" />
            {specimen('icons')}
          </ShowcaseExampleCard>
          <ShowcaseExampleCard padding={false} shadow={false} className={s.card}>
            {specimen('disabled')}
            <Separator emphasis="low" />
            {specimen('overflow')}
          </ShowcaseExampleCard>
        </div>
      </section>
      <section className={s.section}>
        <Text as="h3" profile={profiles.sectionTitle}>
          Keyboard navigation
        </Text>
        <dl className={s.shortcuts}>
          <div>
            <dt>
              <Text as="kbd" profile={profiles.bodyStrong}>
                ←
              </Text>{' '}
              /{' '}
              <Text as="kbd" profile={profiles.bodyStrong}>
                →
              </Text>
            </dt>
            <dd>
              {activationMode === 'automatic'
                ? 'Select the previous or next available tab.'
                : 'Move focus between available tabs.'}
            </dd>
          </div>
          <div>
            <dt>
              <Text as="kbd" profile={profiles.bodyStrong}>
                Home
              </Text>{' '}
              /{' '}
              <Text as="kbd" profile={profiles.bodyStrong}>
                End
              </Text>
            </dt>
            <dd>Jump to the first or last available tab.</dd>
          </div>
          {activationMode === 'manual' && (
            <div>
              <dt>
                <Text as="kbd" profile={profiles.bodyStrong}>
                  Enter
                </Text>{' '}
                /{' '}
                <Text as="kbd" profile={profiles.bodyStrong}>
                  Space
                </Text>
              </dt>
              <dd>Open the focused tab.</dd>
            </div>
          )}
          <div>
            <dt>
              <Text as="kbd" profile={profiles.bodyStrong}>
                Tab
              </Text>
            </dt>
            <dd>Move from the tab list into its panel.</dd>
          </div>
        </dl>
      </section>
    </TabsShowcasePageShell>
  );
}
