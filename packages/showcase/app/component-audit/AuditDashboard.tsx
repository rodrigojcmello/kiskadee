'use client';

import { useKiskadee, useShowcase } from '@kiskadee/react-components/resources';
import { Separator } from '@kiskadee/react-components/separator';
import { TabsLine } from '@kiskadee/react-components/tabs/line';
import { Text } from '@kiskadee/react-components/text';
import { HeadlessTabs } from '@kiskadee/react-headless/tabs';
import { Fragment, type ReactNode, useState } from 'react';
import { ShowcaseExampleCard } from '@/components/ShowcaseBackground/ShowcaseExampleCard';
import { ShowcaseContentSelectControl } from '@/components/ShowcaseControls';
import { useSegmentMetadata } from '@/hooks/use-segment-metadata';
import { designSystemList } from '@/registry/design-systems.registry';
import { useShowcaseTextProfiles } from '@/utils/showcase-text-profiles';
import { AuditDetails, ReviewStatus, ScrollTable, showcaseRoute } from './AuditDetails';
import {
  type AuditRow,
  buildAudit,
  type Dimension,
  dimensions,
  labels,
  type Review,
  summarize
} from './audit';
import s from './ComponentAudit.module.scss';
import type { AuditCoverage } from './coverage';
import { surfaceStatuses } from './surface-audit';

const descriptions = {
  technical: 'Review behavior, architecture and tests. Surface context is supporting evidence.',
  visual: 'Review each variant on subtle and vivid surfaces across all themes.',
  coverage: 'Compare published capabilities with the intended scope of this preset.',
  showcase: 'Review the examples, controls and layout of each component page.'
};

function Overview({ rows }: { rows: AuditRow[] }) {
  const p = useShowcaseTextProfiles();
  return (
    <details className={s.overview}>
      <Text as="summary" className="k-foc" profile={p.bodyStrong}>
        Compare all components
      </Text>
      <ScrollTable label="Component approvals by dimension">
        <thead>
          <tr>
            <th scope="col">Component</th>
            {dimensions.map((d) => (
              <th key={d} scope="col">
                {labels[d]}
              </th>
            ))}
            <th scope="col">Overall</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, label, results, overall }) => (
            <tr key={id}>
              <th scope="row">{label}</th>
              {dimensions.map((d) => (
                <td key={d}>
                  <ReviewStatus status={results[d].status} />
                </td>
              ))}
              <td>
                <ReviewStatus status={overall.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </ScrollTable>
    </details>
  );
}

function PresetComparison({ rows, coverage }: { rows: AuditRow[]; coverage: AuditCoverage }) {
  const p = useShowcaseTextProfiles();
  return (
    <details className={s.overview}>
      <Text as="summary" className="k-foc" profile={p.bodyStrong}>
        Publication across presets
      </Text>
      <ScrollTable label="Published components by preset and segment">
        <thead>
          <tr>
            <th scope="col">Preset</th>
            <th scope="col">Segment</th>
            <th scope="col">Published</th>
            <th scope="col">Not published</th>
          </tr>
        </thead>
        <tbody>
          {designSystemList.map(({ key, displayName }) =>
            coverage[key] ? (
              Object.entries(coverage[key]).map(([id, inventory]) => {
                const missing = rows.filter((r) => !inventory[r.id]);
                return (
                  <tr key={`${key}/${id}`}>
                    <th scope="row">{displayName}</th>
                    <td>{id}</td>
                    <td>
                      {rows.length - missing.length} / {rows.length}
                    </td>
                    <td>{missing.map((row) => row.label).join(', ') || 'None'}</td>
                  </tr>
                );
              })
            ) : (
              <tr key={key}>
                <th scope="row">{displayName}</th>
                <td colSpan={3}>Data unavailable</td>
              </tr>
            )
          )}
        </tbody>
      </ScrollTable>
    </details>
  );
}

function AuditTabs({
  hasLine,
  children
}: {
  hasLine: boolean;
  children: (d: Dimension) => ReactNode;
}) {
  const [active, setActive] = useState('technical');
  const p = useShowcaseTextProfiles();
  const Tabs = hasLine ? TabsLine : HeadlessTabs;
  return (
    <Tabs.Root value={active} onValueChange={setActive} activationMode="automatic">
      <Tabs.Bar aria-label="Audit dimensions" className={hasLine ? undefined : s.navigation}>
        {dimensions.map((d) =>
          hasLine ? (
            <TabsLine.Tab key={d} value={d} label={labels[d]} />
          ) : (
            <HeadlessTabs.Tab key={d} value={d} className="k-foc">
              <Text profile={active === d ? p.bodyStrong : p.body}>
                {active === d && <span aria-hidden="true">✓ </span>}
                {labels[d]}
              </Text>
            </HeadlessTabs.Tab>
          )
        )}
      </Tabs.Bar>
      {dimensions.map((d) => (
        <Tabs.Content key={d} value={d} className="k-foc">
          {active === d && children(d)}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}

function Row({
  row,
  dimension,
  themes,
  available,
  focused
}: {
  row: AuditRow;
  dimension: Dimension;
  themes: string[];
  available: boolean;
  focused: boolean;
}) {
  const [expanded, setExpanded] = useState(focused);
  const p = useShowcaseTextProfiles();
  const result = row.results[dimension];
  const { coverage } = row;
  const metrics = {
    technical: surfaceStatuses[row.status].label,
    visual: `${row.variants.length} ${row.variants.length === 1 ? 'variant' : 'variants'}`,
    coverage: 'Published',
    showcase: showcaseRoute(row.id)
  };
  return (
    <details
      className={s.row}
      open={expanded}
      onToggle={(event) => setExpanded(event.currentTarget.open)}
    >
      <summary className="k-foc">
        <span className={s.indicator} aria-hidden="true">
          {expanded ? '▾' : '▸'}
        </span>
        <span className={s.columns}>
          <Text profile={p.bodyStrong}>{row.label}</Text>
          <Text profile={p.body} emphasis="medium">
            {!available ? 'Data unavailable' : !coverage ? 'Not published' : metrics[dimension]}
          </Text>
          <span>
            {result.gold} / {result.total}
            <span className={s.mobileLabel}> Gold</span>
          </span>
          <ReviewStatus status={result.status} />
        </span>
      </summary>
      {expanded && <AuditDetails row={row} dimension={dimension} themes={themes} />}
    </details>
  );
}

export function AuditDashboard({
  coverage,
  reviews
}: {
  coverage: AuditCoverage;
  reviews: Review[];
}) {
  const { designSystem, segment, theme } = useKiskadee();
  const { availableThemes } = useShowcase();
  const p = useShowcaseTextProfiles();
  const [filter, setFilter] = useState('all');
  const metadata = useSegmentMetadata(designSystem);
  const presetName = designSystemList.find((item) => item.key === designSystem)?.displayName;
  const segmentName = metadata.data?.segments.find((item) => item.id === segment)?.name;
  const themes = [...availableThemes].sort((a, b) =>
    a === 'light' ? -1 : b === 'light' ? 1 : a.localeCompare(b)
  );
  const published = coverage[designSystem]?.[segment];
  const rows = buildAudit(designSystem, segment, themes, published, reviews);
  const progress = summarize(rows.map((row) => row.overall.status));
  const supports = (id: AuditRow['id']) => published?.[id]?.themes.includes(theme);
  const hasLine = Boolean(supports('tabs') && published?.tabs?.variants.includes('line'));
  const showFilter = supports('select') && supports('dropdown');
  const visible = showFilter && filter !== 'all' ? rows.filter((row) => row.id === filter) : rows;
  const frame = (children: ReactNode) =>
    supports('card') && supports('layout') ? (
      <ShowcaseExampleCard shadow={false} className={s.frame}>
        {children}
      </ShowcaseExampleCard>
    ) : (
      children
    );

  return (
    <Text as="section" profile={p.body} className={s.page} aria-labelledby="component-audit-title">
      <header className={s.header}>
        <div>
          <Text as="h2" id="component-audit-title" profile={p.pageTitle}>
            Component audit
          </Text>
          <Text as="p" profile={p.body} emphasis="medium">
            {presetName ?? designSystem} · {segmentName ?? segment}
          </Text>
        </div>
        <div className={s.progress}>
          <Text as="p" profile={p.sectionTitle}>
            {progress.total ? Math.floor((100 * progress.gold) / progress.total) : 0}% Gold
          </Text>
          <Text as="p" profile={p.body} emphasis="medium">
            {progress.gold} of {progress.total} components
          </Text>
        </div>
      </header>
      {frame(
        <>
          <div className={s.metrics}>
            {dimensions.map((d) => {
              const { gold, total } = summarize(rows.map((row) => row.results[d].status));
              return (
                <div key={d}>
                  <Text as="p" profile={p.bodyStrong}>
                    {labels[d]}
                  </Text>
                  <Text profile={p.subsectionTitle}>
                    {gold} / {total}
                  </Text>
                  <Text profile={p.body} emphasis="medium">
                    {' '}
                    Gold
                  </Text>
                </div>
              );
            })}
          </div>
          {supports('separator') && <Separator emphasis="low" />}
          <Overview rows={rows} />
        </>
      )}
      <AuditTabs hasLine={hasLine}>
        {(dimension) => (
          <div className={s.panel}>
            <div className={s.heading}>
              <div>
                <Text as="h3" profile={p.subsectionTitle}>
                  {labels[dimension]} review
                </Text>
                <Text as="p" profile={p.body} emphasis="medium">
                  {descriptions[dimension]}
                </Text>
              </div>
              {showFilter && (
                <ShowcaseContentSelectControl
                  label="Component"
                  value={filter}
                  onValueChange={setFilter}
                  options={[
                    { value: 'all', label: 'All components' },
                    ...rows.map(({ id, label }) => ({ value: id, label }))
                  ]}
                  maxWidth={220}
                />
              )}
            </div>
            {dimension === 'coverage' && <PresetComparison rows={rows} coverage={coverage} />}
            {!published && (
              <p role="status">Published artifacts unavailable. Check the Showcase build.</p>
            )}
            {frame(
              <div className={s.list}>
                <Text as="div" className={`${s.columns} ${s.columnLabels}`} profile={p.bodyStrong}>
                  <span>Component</span>
                  <span>
                    {
                      {
                        technical: 'Surface context',
                        visual: 'Scope',
                        coverage: 'Publication',
                        showcase: 'Route'
                      }[dimension]
                    }
                  </span>
                  <span>Gold checks</span>
                  <span>Status</span>
                </Text>
                {visible.map((row) => (
                  <Fragment key={`${row.id}-${visible.length === 1}`}>
                    {supports('separator') && <Separator emphasis="low" />}
                    <Row
                      row={row}
                      dimension={dimension}
                      themes={themes}
                      available={Boolean(published)}
                      focused={visible.length === 1}
                    />
                  </Fragment>
                ))}
              </div>
            )}
            <Text as="p" profile={p.caption} emphasis="medium">
              Read-only audit. Gold requires explicit approval in the versioned review inventory.
            </Text>
          </div>
        )}
      </AuditTabs>
    </Text>
  );
}
