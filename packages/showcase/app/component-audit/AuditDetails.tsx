import { Text } from '@kiskadee/react-components/text';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { useShowcaseTextProfiles } from '@/utils/showcase-text-profiles';
import {
  type AuditRow,
  checks,
  contexts,
  type Dimension,
  type Status,
  statuses,
  visualKey
} from './audit';
import s from './ComponentAudit.module.scss';
import { surfaceStatuses } from './surface-audit';

const symbols = {
  unreviewed: '○',
  inReview: '◐',
  changesRequired: '!',
  gold: '✓',
  notApplicable: '–'
};

export function ReviewStatus({ status }: { status: Status }) {
  const p = useShowcaseTextProfiles();
  return (
    <Text
      className={s.status}
      profile={p.body}
      emphasis={status === 'unreviewed' ? 'medium' : 'high'}
    >
      <span aria-hidden="true">{symbols[status]}</span>
      {statuses[status]}
    </Text>
  );
}

export function ScrollTable({ label, children }: { label: string; children: ReactNode }) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: This region is keyboard-scrollable on narrow screens.
    <section className={s.scroll} aria-label={label} tabIndex={0}>
      <table aria-label={label} className={s.table}>
        {children}
      </table>
    </section>
  );
}

function display(value: string): string {
  if (value.includes('/')) return value.split('/').map(display).join(' / ');
  if (/^(sm|md|lg):/.test(value)) return value;
  if (value === 'alternative') return 'Alt';
  return value.charAt(0).toUpperCase() + value.slice(1).replace(/([A-Z])/g, ' $1');
}

function Matrix({ row, themes }: { row: AuditRow; themes: string[] }) {
  return (
    <>
      <p>
        Check size, intent, emphasis, Standard and Alt, corners, typography, interaction states,
        focus, contrast, nesting and fidelity to the reference.
      </p>
      <ScrollTable label={`Visual review for ${row.label}`}>
        <thead>
          <tr>
            <th className={s.variant} scope="col">
              Variant
            </th>
            <th scope="col">Theme</th>
            <th scope="col">On subtle</th>
            <th scope="col">On vivid</th>
          </tr>
        </thead>
        {row.variants.map((variant) => (
          <tbody key={variant}>
            <tr className={s.compactVariant}>
              <th colSpan={3} scope="rowgroup">
                {display(variant)}
              </th>
            </tr>
            {themes.map((theme, i) => (
              <tr key={theme}>
                {i === 0 && (
                  <th className={s.variant} scope="rowgroup" rowSpan={themes.length}>
                    {display(variant)}
                  </th>
                )}
                <th scope="row">{display(theme)}</th>
                {contexts.map((surface) => (
                  <td key={surface}>
                    <ReviewStatus
                      status={row.results.visual.statusOf(visualKey(variant, theme, surface))}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </ScrollTable>
    </>
  );
}

function publishedValue(row: AuditRow, key: keyof typeof checks.coverage) {
  const { coverage } = row;
  if (!coverage) return '—';
  if (key === 'component') return 'Published';
  if (key === 'surfaces') {
    return coverage.themes
      .map((theme) => {
        const contexts = coverage.surfacesByTheme[theme];
        return `${display(theme)} · ${contexts.map(display).join(', ') || 'No direct declaration'}`;
      })
      .join(' / ');
  }
  const values = coverage[key];
  return values.map(display).join(', ') || 'No direct declaration';
}

const routes: Record<string, string> = {
  icon: 'icons',
  text: 'typography',
  bottomSheet: 'bottom-sheet',
  textField: 'text-field'
};

export function showcaseRoute(id: AuditRow['id']) {
  return `/${routes[id] ?? id}`;
}

export function AuditDetails({
  row,
  dimension,
  themes
}: {
  row: AuditRow;
  dimension: Dimension;
  themes: string[];
}) {
  const p = useShowcaseTextProfiles();
  const result = row.results[dimension];
  const surface = surfaceStatuses[row.status];
  return (
    <Text as="div" profile={p.body} className={s.details}>
      {dimension === 'technical' && (
        <div>
          <Text profile={p.bodyStrong}>
            Surface context · {surface.symbol} {surface.label}
          </Text>
          <p>{row.summary}</p>
          {row.details?.map((detail) => (
            <p key={detail}>{detail}</p>
          ))}
        </div>
      )}
      {dimension === 'visual' ? (
        <Matrix row={row} themes={themes} />
      ) : (
        <ScrollTable label={`${row.label} checks`}>
          <thead>
            <tr>
              <th scope="col">Criterion</th>
              {dimension === 'coverage' && <th scope="col">Detected in artifacts</th>}
              <th scope="col">Review</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(checks[dimension]).map(([key, label]) => (
              <tr key={key}>
                <th scope="row">{label}</th>
                {dimension === 'coverage' && (
                  <td>{publishedValue(row, key as keyof typeof checks.coverage)}</td>
                )}
                <td>
                  <ReviewStatus status={result.statusOf(key)} />
                </td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      )}
      {result.records.map((record) => (
        <p key={record.criteria[0]}>
          {record.criteria.join(', ')} · {record.reviewer} · {record.date} · {record.evidence}
        </p>
      ))}
      {row.coverage && (
        <Link href={showcaseRoute(row.id)} className="k-foc" prefetch={false}>
          <Text profile={p.bodyStrong}>Open {row.label} showcase ↗</Text>
        </Link>
      )}
    </Text>
  );
}
