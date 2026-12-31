import {
  type BadgeIntent,
  type ColorVariant,
  type FieldIndicatorStatus,
  type FieldValidationStatus,
  resolveFieldIndicator,
  type SurfaceContext,
  surfaceContextBuckets
} from '@kiskadee/core';
import { type ComponentType, Fragment, type ReactNode, useId } from 'react';
import { BadgeDotSurface } from '../../components/Badge/Badge.tsx';
import { Badge, type BadgeClassesMap } from '../../components/Badge/index.ts';
import { joinClassNames } from '../class-resolution/classNames.ts';
import { useKiskadee } from '../contexts/KiskadeeContext.tsx';
import { useSurfaceContext } from '../contexts/SurfaceContext.tsx';
import { useComponentClassMapResolution } from '../contexts/useComponentClassMap.ts';
import { useLoadedComponentArtifact } from '../contexts/useLoadedComponentArtifact.ts';
import './FieldIndicator.structural.scss';

export type { FieldValidationStatus };

/** True enables required and validation feedback. Supply an editing reference to track changes. */
export type FieldIndicatorConfig<T extends string | null = string | null> =
  | boolean
  | {
      initialValue?: T;
      labels?: Partial<Record<FieldIndicatorStatus, string>>;
    };

const labels = {
  required: 'Required',
  changed: 'Changed',
  warning: 'Warning',
  error: 'Error'
};
const intents = {
  required: 'neutral',
  changed: 'primary',
  warning: 'warning',
  error: 'attention'
} satisfies Record<FieldIndicatorStatus, BadgeIntent>;

/** The value belongs to the Headless control. No snapshot is taken on mount or save. */
export function useFieldIndicator<T extends string | null>({
  fieldIndicator,
  ...field
}: {
  fieldIndicator?: FieldIndicatorConfig<T>;
  value: T;
  required?: boolean;
  validationStatus?: FieldValidationStatus;
  disabled?: boolean;
  readOnly?: boolean;
}) {
  const id = useId();
  if (!fieldIndicator) return null;
  const config = fieldIndicator === true ? undefined : fieldIndicator;
  const status = resolveFieldIndicator({ ...field, initialValue: config?.initialValue });
  return {
    status,
    descriptionId: status && id,
    description: status && (config?.labels?.[status] || labels[status])
  };
}

// A resource error must never mount Badge's interactive retry control inside a trigger or option.
function usePassiveBadge() {
  const { classesMap, loadComponentArtifact } = useKiskadee();
  const map = useComponentClassMapResolution(
    'badge',
    classesMap.badge as BadgeClassesMap | undefined
  );
  const artifact = useLoadedComponentArtifact({
    componentName: 'badge',
    isArtifact: (value): value is { component: string } =>
      Boolean(
        value && typeof value === 'object' && 'component' in value && value.component === 'badge'
      )
  });
  if (map.error || artifact.error || (loadComponentArtifact && !artifact.currentArtifact)) {
    return undefined;
  }
  return map.classMap;
}

/** Only a published High color for this surface and intent can paint a field dot. */
function resolveDotVariant(
  badge: BadgeClassesMap | undefined,
  surface: SurfaceContext,
  intent: BadgeIntent
): ColorVariant | undefined {
  const colors = badge?.e5?.c?.[surfaceContextBuckets[surface]];
  if (colors?.a?.[intent]?.h) return 'alternative';
  if (colors?.s?.[intent]?.h) return 'standard';
}

export function FieldIndicator({
  marker,
  relationClassName,
  surfaceContext
}: {
  marker: NonNullable<ReturnType<typeof useFieldIndicator>>;
  relationClassName?: string;
  surfaceContext?: SurfaceContext;
}) {
  const badge = usePassiveBadge();
  const { status, descriptionId, description } = marker;
  const surface = useSurfaceContext(surfaceContext);
  const intent = intents[status ?? 'required'];
  const dotVariant = resolveDotVariant(badge, surface, intent);
  // Retain the hidden viewport between edits even if Neutral is absent.
  const available = Boolean(dotVariant || (!status && badge?.e5));
  return (
    <span
      className={joinClassNames('k-fmi', available && relationClassName)}
      data-field-indicator={status}
      data-unavailable={!available || undefined}
    >
      {available && (
        <BadgeDotSurface
          aria-hidden="true"
          size="sm2"
          dotVariant={dotVariant}
          intent={intent}
          surfaceContext={surface}
        />
      )}
      {descriptionId && (
        <span hidden id={descriptionId}>
          {description}
        </span>
      )}
    </span>
  );
}

const referenceLabels = { systemDefault: 'Default', lastSaved: 'Last saved' };
type ReferenceKind = keyof typeof referenceLabels;
export type SelectOptionReferences = {
  systemDefault?: string;
  lastSaved?: string;
  /** Show text badges by default or use compact dots with the same accessible labels. */
  presentation?: 'text' | 'dot';
  labels?: Partial<Record<ReferenceKind, string>>;
};

type OptionReference = { kind: ReferenceKind; label: string };

const noReferences: readonly OptionReference[] = [];

export function getOptionReferences(config: SelectOptionReferences | undefined, value: string) {
  if (!config || (config.systemDefault !== value && config.lastSaved !== value))
    return noReferences;
  const result: OptionReference[] = [];
  for (const kind of ['systemDefault', 'lastSaved'] as const) {
    if (config[kind] === value) {
      result.push({ kind, label: config.labels?.[kind] || referenceLabels[kind] });
    }
  }
  return result;
}

export function OptionReferences({
  references,
  dotGroup: DotGroup,
  presentation = 'text'
}: {
  references: readonly OptionReference[];
  dotGroup?: ComponentType<{ children: ReactNode }>;
  presentation?: SelectOptionReferences['presentation'];
}) {
  const badge = usePassiveBadge();
  const surface = useSurfaceContext();
  const bucket = surfaceContextBuckets[surface];
  const dots: ReactNode[] = [];
  const text: ReactNode[] = [];
  for (const { kind, label } of references) {
    const intent = kind === 'systemDefault' ? 'novelty' : 'primary';
    const dotVariant = presentation === 'dot' && resolveDotVariant(badge, surface, intent);
    const group = dotVariant ? dots : text;
    group.push(
      <Fragment key={kind}>
        {group.length > 0 && ' '}
        <span data-option-reference={kind}>
          {dotVariant ? (
            <BadgeDotSurface
              dotVariant={dotVariant}
              role="img"
              aria-label={label}
              title={label}
              intent={intent}
              size="sm2"
            />
          ) : badge?.e1?.c?.[bucket]?.s?.[intent]?.m && badge.e2?.c?.[bucket]?.s?.[intent]?.m ? (
            <Badge intent={intent} size="md" emphasis="medium" radius="rounded">
              {label}
            </Badge>
          ) : (
            label
          )}
        </span>
      </Fragment>
    );
  }
  if (!dots.length) return text;
  const markers = DotGroup ? <DotGroup>{dots}</DotGroup> : dots;
  return text.length ? (
    <>
      {text} {markers}
    </>
  ) : (
    markers
  );
}
