'use client';

import {
  type ClassNameByElementJSON,
  type ColorVariant,
  type ComponentSize,
  stateActivator as cn,
  type RadiusMode,
  type SelectElementName,
  type SelectMode,
  type SelectPresentationOptions,
  type SurfaceContext
} from '@kiskadee/core';
import {
  Select as HeadlessSelect,
  type SelectProps as HeadlessSelectProps,
  useSelectState
} from '@kiskadee/react-headless/select';
import { acquirePointerModality } from '@kiskadee/runtime/pointer-modality';
import type {
  ComponentResourceArtifact,
  SelectComponentArtifactJSON,
  SurfaceRegions
} from '@kiskadee/web-builder/types';
import { type ReactNode, useEffect, useId, useState } from 'react';
import {
  joinClassNames,
  resolveRadiusClassName,
  resolveScaleClassName,
  resolveSchemaElementClassName
} from '../../shared/class-resolution/classNames.ts';
import {
  type FieldIntentValue,
  resolveFieldPaint
} from '../../shared/class-resolution/regionPaint.ts';
import { useComponentScale } from '../../shared/contexts/DensityContext.tsx';
import { useEssentialIcon } from '../../shared/contexts/EssentialIconContext.tsx';
import { useKiskadee } from '../../shared/contexts/KiskadeeContext.tsx';
import {
  SurfaceContextProvider,
  useSurfaceContext
} from '../../shared/contexts/SurfaceContext.tsx';
import { useComponentClassMapResolution } from '../../shared/contexts/useComponentClassMap.ts';
import { useControlCursorStyle } from '../../shared/contexts/useControlCursorStyle.ts';
import { useLoadedComponentArtifact } from '../../shared/contexts/useLoadedComponentArtifact.ts';
import { getSurfaceRegions, resolveRegionSurface } from '../../shared/contexts/useRegionSurface.ts';
import {
  FieldIndicator,
  type FieldIndicatorConfig,
  type FieldValidationStatus,
  getOptionReferences,
  OptionReferences,
  type SelectOptionReferences,
  useFieldIndicator
} from '../../shared/fields/FieldIndicator.tsx';
import { useInteractionProfile } from '../../shared/interaction/useInteractionProfile.ts';
import { Dropdown } from '../Dropdown/index.ts';
import { FamilyResolvedIcon } from '../Icon/FamilyResolvedIcon.tsx';
import { useSelectPositioning } from './useSelectPositioning.ts';
import './Select.structural.scss';

export type { SelectOptionReferences };
export type SelectSequentialPresentation = 'always' | 'adaptive';

export type SelectProps = Omit<HeadlessSelectProps, 'children' | 'classNames'> &
  SelectPresentationOptions & {
    label?: ReactNode;
    message?: ReactNode;
    required?: boolean;
    validationStatus?: FieldValidationStatus;
    /** Compare the confirmed selection with an explicit session reference, including null. */
    fieldIndicator?: FieldIndicatorConfig<string | null>;
    /** Optional metadata for the open list. Never preselects or commits an option. */
    optionReferences?: SelectOptionReferences;
    mode?: SelectMode;
    /** Request neutral-alt for the preset's alternative neutral paint. */
    intent?: FieldIntentValue<'neutral'>;
    size?: ComponentSize;
    radius?: RadiusMode;
    surfaceContext?: SurfaceContext;
    sequential?: boolean;
    /** In cursor profiles, reveal grouped actions on hover or keyboard focus. */
    sequentialPresentation?: SelectSequentialPresentation;
    showChevron?: boolean;
    className?: string;
    classNames?: Partial<Record<SelectElementName, string>>;
    previousLabel?: string;
    nextLabel?: string;
  };
type SelectMap = Partial<
  Record<
    'standard',
    Partial<Record<SelectMode, Partial<Record<SelectElementName, ClassNameByElementJSON>>>>
  >
>;
const anyArtifact = (value: unknown): value is Record<string, unknown> => value !== undefined;

function renderOptions(
  options: SelectProps['options'],
  optionReferences: SelectOptionReferences | undefined,
  styled: boolean
) {
  return options.map((option) => {
    const references = getOptionReferences(optionReferences, option.value);
    return (
      <HeadlessSelect.Option
        key={option.value}
        value={option.value}
        disabled={option.disabled}
        textValue={
          option.textValue ?? (typeof option.label === 'string' ? option.label : undefined)
        }
        render={
          styled
            ? ({ ref, children, ...itemProps }, state) => (
                <Dropdown.Item
                  {...itemProps}
                  ref={ref}
                  selected={state.selected}
                  hovered={state.highlighted}
                  disabled={state.disabled}
                >
                  <Dropdown.Label>{children}</Dropdown.Label>
                  {references.length > 0 && (
                    <Dropdown.EndText>
                      <OptionReferences
                        references={references}
                        dotGroup={Dropdown.BadgeDotGroup}
                        presentation={optionReferences?.presentation}
                      />
                    </Dropdown.EndText>
                  )}
                  <Dropdown.Checkmark visible={state.selected} />
                </Dropdown.Item>
              )
            : undefined
        }
      >
        {option.label}
        {!styled && references.length > 0 && ` (${references.map((ref) => ref.label).join(', ')})`}
      </HeadlessSelect.Option>
    );
  });
}

function SelectList({
  options,
  optionReferences,
  size,
  radius,
  positionerClassName
}: Pick<SelectProps, 'options' | 'optionReferences' | 'size' | 'radius'> & {
  positionerClassName?: string;
}) {
  const positioning = useSelectPositioning(positionerClassName);
  const context = useKiskadee();
  const artifact = useLoadedComponentArtifact({
    componentName: 'dropdown',
    isArtifact: anyArtifact
  });
  const map = useComponentClassMapResolution('dropdown', context.classesMap.dropdown);
  const styled =
    Boolean(map.classMap) &&
    !map.pending &&
    !map.error &&
    (!context.loadComponentArtifact || artifact.status === 'ready');
  const optionsList = renderOptions(options, optionReferences, styled);
  if (artifact.error || map.error)
    return (
      <span role="alert">
        Unable to load Dropdown resources.{' '}
        <button
          type="button"
          onClick={() => {
            artifact.retry();
            map.retry();
          }}
        >
          Retry
        </button>
      </span>
    );
  if (!styled)
    return (
      <HeadlessSelect.Content
        portalled
        width="anchor"
        {...positioning}
        className={positionerClassName}
      >
        {optionsList}
      </HeadlessSelect.Content>
    );
  return (
    <Dropdown.VisualProvider size={size} radius={radius}>
      <Dropdown.Presence>
        {({ forceMount, render }) => (
          <HeadlessSelect.Content
            portalled
            width="anchor"
            {...positioning}
            className={positionerClassName}
            forceMount={forceMount}
            render={render}
          >
            <Dropdown.Surface>
              <Dropdown.ScrollArea>
                <Dropdown.Items>
                  <Dropdown.Group>{optionsList}</Dropdown.Group>
                </Dropdown.Items>
              </Dropdown.ScrollArea>
            </Dropdown.Surface>
          </HeadlessSelect.Content>
        )}
      </Dropdown.Presence>
    </Dropdown.VisualProvider>
  );
}

type SelectControlProps = Pick<
  SelectProps,
  'fieldIndicator' | 'required' | 'validationStatus' | 'aria-invalid' | 'aria-describedby'
> & {
  surfaceContext: SurfaceContext;
  colorVariant: ColorVariant;
  mode: SelectMode;
  transientPressed?: NonNullable<ComponentResourceArtifact['capabilities']>['transientPressed'];
  regions?: SurfaceRegions;
  cls: (key: SelectElementName, paintSurface?: SurfaceContext) => string | undefined;
  styled: boolean;
  elements: Partial<Record<SelectElementName, ClassNameByElementJSON>> | undefined;
  presentation: Required<SelectPresentationOptions>;
  sequential: boolean;
  compactStepClassName?: string;
  showChevron: boolean;
  previousLabel: string;
  nextLabel: string;
  options: SelectProps['options'];
  disabled?: boolean;
  placeholder: ReactNode;
  messageId?: string;
};

function SelectControl({
  surfaceContext,
  colorVariant,
  mode,
  transientPressed,
  regions,
  cls,
  styled,
  elements,
  presentation,
  sequential,
  compactStepClassName,
  showChevron,
  previousLabel,
  nextLabel,
  options,
  disabled,
  placeholder,
  messageId,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  fieldIndicator,
  required,
  validationStatus
}: SelectControlProps) {
  const cursorStyle = useControlCursorStyle();
  const state = useSelectState();
  const marker = useFieldIndicator({
    fieldIndicator,
    value: state.selectedValue,
    disabled,
    required,
    validationStatus
  });
  const { segment, theme } = useKiskadee();
  const ambient = useSurfaceContext();
  const control = {
    segment,
    theme,
    surfaceContext,
    colorVariant,
    intent: 'neutral',
    emphasis: 'medium' as const,
    selected: state.hasSelection,
    disabled
  };
  const controlSurface = resolveRegionSurface(regions?.e3, control);
  const exposedVividControl =
    colorVariant === 'alternative' && surfaceContext === 'onVivid' && controlSurface === 'onVivid';
  const valueSurface =
    styled && regions
      ? resolveRegionSurface(regions.e4, {
          ...control,
          surfaceContext: controlSurface,
          parent: control
        })
      : ambient;
  const [focused, setFocused] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const previousIcon = useEssentialIcon('chevron-left');
  const nextIcon = useEssentialIcon('chevron-end');
  const chevron = useEssentialIcon('chevron-down');
  const interactive = joinClassNames(cn.activator, cn.interactive, cn.nativeInteraction);
  const projectedFocus = focused && (presentation.focusIndicator === 'underline' || focusVisible);
  const selectionClass = styled && state.hasSelection ? cn.selected : '';
  const holdPressed =
    styled &&
    state.isOpen &&
    !disabled &&
    !transientPressed?.some(
      (entry) =>
        entry.mode === mode &&
        entry.input === surfaceContext &&
        entry.variant === colorVariant &&
        entry.selected === state.hasSelection
    );
  const profile = useInteractionProfile();
  const grouped = Boolean(compactStepClassName && profile === 'cursor' && previousIcon && nextIcon);
  useEffect(() => {
    if (grouped) return acquirePointerModality();
  }, [grouped]);
  const dividers = sequential && !grouped && presentation.showDividers;
  const dividerClass =
    styled && elements?.e12 && (dividers || ((marker || grouped) && showChevron))
      ? cls('e12', controlSurface)
      : undefined;
  const divider =
    dividers && dividerClass ? <span className={dividerClass} aria-hidden="true" /> : null;
  const stepClassName = sequential ? joinClassNames(cls('e8'), styled && interactive) : undefined;
  function step(direction: 'previous' | 'next') {
    const previous = direction === 'previous';
    const Step = previous ? HeadlessSelect.Previous : HeadlessSelect.Next;
    const label = previous ? previousLabel : nextLabel;
    const icon = previous ? previousIcon : nextIcon;
    return (
      <Step
        key={direction}
        className={stepClassName}
        aria-label={label}
        render={(buttonProps, stepState) => (
          <button
            {...buttonProps}
            style={{ ...cursorStyle, ...buttonProps.style }}
            className={joinClassNames(
              buttonProps.className,
              styled && stepState.disabled ? cn.disabled : ''
            )}
          />
        )}
      >
        {styled && icon ? <FamilyResolvedIcon name={icon} /> : label}
      </Step>
    );
  }
  return (
    <div
      className={joinClassNames(
        cls('e3'),
        styled ? interactive : '',
        selectionClass,
        holdPressed ? cn.pressed : '',
        styled
          ? `k-sel-e3${presentation.focusIndicator === 'underline' ? 'a' : presentation.focusIndicator === 'inner' ? 'b' : 'c'}`
          : '',
        styled && presentation.focusRingColorSource === 'component' ? 'k-sel-e3d' : '',
        styled && projectedFocus && presentation.focusIndicator === 'outer' ? cn.focus : '',
        styled && focusVisible && focused && presentation.focusIndicator === 'outer'
          ? cn.focusVisible
          : '',
        styled && disabled ? cn.disabled : ''
      )}
    >
      <div className={styled ? joinClassNames('k-sel-x1', grouped && 'k-sel-x1a') : undefined}>
        {sequential && !grouped && step('previous')}
        {divider}
        <HeadlessSelect.Trigger
          aria-describedby={joinClassNames(ariaDescribedBy, marker?.descriptionId, messageId)}
          aria-required={required}
          aria-invalid={validationStatus === 'error' ? true : ariaInvalid}
          onFocus={(event) => {
            setFocused(true);
            setFocusVisible(event.currentTarget.matches(':focus-visible'));
          }}
          onBlur={() => {
            setFocused(false);
            setFocusVisible(false);
          }}
          onKeyDown={() => setFocusVisible(true)}
          onPointerDown={() => setFocusVisible(false)}
          className={joinClassNames(
            cls('e4'),
            styled && exposedVividControl ? 'k-sel-e4a' : '',
            styled ? interactive : '',
            selectionClass,
            styled && projectedFocus ? cn.focus : '',
            styled && focused && focusVisible ? cn.focusVisible : '',
            styled && disabled ? cn.disabled : ''
          )}
          render={(triggerProps, triggerState) => {
            const selected = triggerState.hasSelection
              ? options.find(
                  (option) => option.value === triggerState.selectedValue && option.kind !== 'none'
                )
              : undefined;
            return (
              <button
                {...triggerProps}
                style={{ ...cursorStyle, ...triggerProps.style }}
                type="button"
              >
                <span className={cls(selected ? 'e5' : 'e11')}>
                  <SurfaceContextProvider value={valueSurface}>
                    {selected?.label ?? placeholder}
                  </SurfaceContextProvider>
                </span>
                {(marker || (grouped && showChevron && dividerClass)) && (
                  <span className={styled ? 'k-sel-x3' : undefined}>
                    {marker && (
                      <FieldIndicator
                        marker={marker}
                        surfaceContext={valueSurface}
                        relationClassName={styled && elements?.e14 ? cls('e14') : undefined}
                      />
                    )}
                    {showChevron && dividerClass && (
                      <span
                        className={joinClassNames(dividerClass, !marker?.status && 'k-sel-e12a')}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                )}
                {showChevron ? (
                  <span className={cls('e6')} aria-hidden="true">
                    {styled && chevron ? <FamilyResolvedIcon name={chevron} /> : '▾'}
                  </span>
                ) : null}
              </button>
            );
          }}
        />
        {divider}
        {grouped ? (
          <span className={compactStepClassName}>
            {step('previous')}
            {step('next')}
          </span>
        ) : (
          sequential && step('next')
        )}
      </div>
      {styled && elements?.e7 ? (
        <span
          className={joinClassNames(
            'k-sel-x2',
            cn.activator,
            projectedFocus && presentation.focusIndicator === 'underline' ? cn.focus : '',
            disabled ? cn.disabled : ''
          )}
          aria-hidden="true"
        >
          <span className={cls('e7')} />
        </span>
      ) : null}
    </div>
  );
}

export function Select({
  label,
  message,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  'aria-required': ariaRequired,
  required = ariaRequired === undefined
    ? undefined
    : ariaRequired === true || ariaRequired === 'true',
  validationStatus,
  fieldIndicator,
  optionReferences,
  mode: modeProp,
  intent = 'neutral',
  size,
  radius: radiusProp,
  surfaceContext: surfaceProp,
  sequential = false,
  sequentialPresentation = 'always',
  showChevron = true,
  showDividers: showDividersProp,
  focusIndicator: focusIndicatorProp,
  focusRingColorSource: focusRingColorSourceProp,
  className,
  classNames = {},
  previousLabel = 'Previous option',
  nextLabel = 'Next option',
  options,
  disabled,
  placeholder = 'Select an option',
  ...props
}: SelectProps) {
  const context = useKiskadee();
  const inheritedSurface = useSurfaceContext();
  const artifact = useLoadedComponentArtifact({ componentName: 'select', isArtifact: anyArtifact });
  const map = useComponentClassMapResolution<SelectMap>(
    'select',
    context.classesMap.select as SelectMap | undefined
  );
  const config = artifact.currentArtifact as
    | (SelectComponentArtifactJSON & ComponentResourceArtifact)
    | undefined;
  const mode = modeProp ?? config?.options?.mode ?? 'outline';
  const scale = useComponentScale('select', size, { variant: 'standard', mode });
  const radius = radiusProp ?? context.global?.radius ?? 'rounded';
  const surfaceContext = surfaceProp ?? inheritedSurface;
  const elements = map.classMap?.standard?.[mode];
  const { colorVariant } = resolveFieldPaint<'neutral'>(
    elements?.e3,
    surfaceContext,
    intent,
    'medium'
  );
  const styled =
    Boolean(elements) &&
    !map.pending &&
    !map.error &&
    (!context.loadComponentArtifact || config?.component === 'select');
  const modeOptions = config?.modeOptions?.[mode];
  const presentation: Required<SelectPresentationOptions> = {
    focusIndicator:
      focusIndicatorProp ??
      modeOptions?.focusIndicator ??
      config?.options?.focusIndicator ??
      'underline',
    focusRingColorSource:
      focusRingColorSourceProp ??
      modeOptions?.focusRingColorSource ??
      config?.options?.focusRingColorSource ??
      'global',
    showDividers:
      showDividersProp ?? modeOptions?.showDividers ?? config?.options?.showDividers ?? false
  };
  const messageId = useId();
  const cls = (key: SelectElementName, paintSurface = surfaceContext) =>
    joinClassNames(
      styled ? `k-sel-${key}` : '',
      styled
        ? resolveSchemaElementClassName(elements?.[key], {
            scale,
            surfaceContext: paintSurface,
            // The divider's surface can publish only Standard even when the shell has Alt.
            colorVariant:
              key === 'e12' && colorVariant === 'alternative'
                ? resolveFieldPaint(elements?.e12, paintSurface, intent, 'medium').colorVariant
                : colorVariant,
            intent: 'neutral',
            emphasis: 'medium'
          })
        : '',
      styled ? resolveRadiusClassName(elements?.[key], scale, radius) : '',
      classNames[key]
    );
  const malformed = artifact.status === 'ready' && config?.component !== 'select';
  const failure = artifact.error || map.error || malformed;
  // Only published geometry can opt into the compact layout. A consumer class or
  // an old Next recipe carrying its own palette cannot substitute for that handoff.
  const compactScale =
    styled && sequential && sequentialPresentation === 'adaptive' && elements?.e8 && !elements.e9?.c
      ? resolveScaleClassName(elements.e9, scale)
      : '';
  return (
    <HeadlessSelect.Root
      {...props}
      options={options}
      disabled={disabled}
      placeholder={placeholder}
      classNames={{
        e1: joinClassNames(
          cls('e1'),
          className,
          styled && disabled ? `${cn.activator} ${cn.disabled}` : ''
        )
      }}
    >
      {failure ? (
        <span role="alert">
          Unable to load Select resources.{' '}
          <button
            type="button"
            onClick={() => {
              artifact.retry();
              map.retry();
            }}
          >
            Retry
          </button>
        </span>
      ) : null}
      {label != null ? (
        <HeadlessSelect.Label className={cls('e2')}>{label}</HeadlessSelect.Label>
      ) : null}
      <SelectControl
        regions={getSurfaceRegions(artifact.currentArtifact, 'standard', mode)}
        mode={mode}
        transientPressed={config?.capabilities?.transientPressed}
        surfaceContext={surfaceContext}
        colorVariant={colorVariant}
        cls={cls}
        styled={styled}
        elements={elements}
        presentation={presentation}
        sequential={sequential}
        compactStepClassName={
          compactScale ? joinClassNames('k-sel-e9', compactScale, classNames.e9) : undefined
        }
        showChevron={showChevron}
        options={options}
        disabled={disabled}
        placeholder={placeholder}
        messageId={message != null ? messageId : undefined}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        fieldIndicator={fieldIndicator}
        required={required}
        validationStatus={validationStatus}
        previousLabel={previousLabel}
        nextLabel={nextLabel}
      />
      {message != null ? (
        <span id={messageId} className={cls('e10')}>
          {message}
        </span>
      ) : null}
      {styled ? (
        <SelectList
          options={options}
          optionReferences={optionReferences}
          size={size}
          radius={radius}
          positionerClassName={elements?.e13 ? cls('e13') : undefined}
        />
      ) : (
        <HeadlessSelect.Content portalled width="anchor">
          {renderOptions(options, optionReferences, false)}
        </HeadlessSelect.Content>
      )}
    </HeadlessSelect.Root>
  );
}
