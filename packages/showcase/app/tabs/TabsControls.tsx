'use client';

import {
  type ComponentEmphasis,
  type ComponentSize,
  componentEmphasisBuckets,
  componentScaleToSize,
  elementSizeValues,
  resolveDensityScale,
  resolveSupportedSize,
  selectSizeSupport,
  surfaceContextBuckets,
  type TabsBoxIndicatorShape,
  type TabsBridgeLowerCurve,
  type TabsIndicatorPosition,
  type TabsIndicatorWidth,
  type TabsLineIndicatorShape,
  type TabsTabWidth,
  type TabsVariant,
  tabsIndicatorShapesByVariant
} from '@kiskadee/core';
import type { TabsIndicatorMotionStyle, TabsSpringPreset } from '@kiskadee/react-components';
import { useComponentMetadata, useSurfaceContext } from '@kiskadee/react-components/resources';
import { useTabsArtifactConfig } from '@kiskadee/react-components/tabs/config';
import { RotateCcw } from 'lucide-react';
import { createContext, type ReactNode, useContext, useState } from 'react';
import { useShowcaseDensity } from '@/app/ShowcaseDensityContext';
import {
  ShowcaseBooleanControl,
  ShowcaseControlGroup,
  ShowcaseControlPanel,
  ShowcaseSegmentedControl,
  ShowcaseSelectControl
} from '@/components/ShowcaseControls';
import styles from './TabsControls.module.scss';

const emphasisOptions: Array<{ value: ComponentEmphasis; label: string }> = [
  { value: 'lowest', label: 'Lowest' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'highest', label: 'Highest' }
];

function publishedSizes(available: readonly string[]) {
  // Artifact order is independent of the visual scale order.
  return elementSizeValues
    .filter((scale) => available.includes(scale.slice(2)))
    .map((scale) => {
      const [, family, level] = scale.split(':');
      const name = family === 'sm' ? 'Small' : family === 'lg' ? 'Large' : 'Medium';
      return {
        value: componentScaleToSize(scale),
        label: level === '1' ? name : `${name} ${level}`
      };
    });
}

// Choosing the marked option releases the override so future preset or density changes apply.
function previewChoice<T extends string>(
  options: Array<{ value: T; label: string }>,
  preferred: T | undefined,
  requested: T | undefined,
  change: (value: T | undefined) => void
) {
  const systemDefault = options.find(({ value }) => value === preferred)?.value;
  const override = options.find(({ value }) => value === requested)?.value;
  return {
    override,
    control: {
      options,
      disabled: options.length < 2,
      value: override ?? systemDefault ?? '',
      fieldIndicator: systemDefault ? { initialValue: systemDefault } : undefined,
      optionReferences: systemDefault ? { systemDefault, presentation: 'dot' as const } : undefined,
      onValueChange: (value: string) =>
        change(
          value === systemDefault
            ? undefined
            : options.find((option) => option.value === value)?.value
        )
    }
  };
}

type Settings = {
  previewSize?: ComponentSize;
  previewEmphasis?: ComponentEmphasis;
  tabWidth?: TabsTabWidth;
  alt?: boolean;
  separator?: 'show' | 'hide';
  shape?: TabsLineIndicatorShape | TabsBoxIndicatorShape;
  lineWidth?: TabsIndicatorWidth;
  position?: TabsIndicatorPosition;
  lowerCurve?: TabsBridgeLowerCurve;
  activationMode?: 'manual' | 'automatic';
  animated?: boolean;
  motionStyle?: TabsIndicatorMotionStyle;
  spring?: TabsSpringPreset;
};

const SettingsContext = createContext<{
  values: Settings;
  change: (patch: Settings) => void;
  reset: () => void;
} | null>(null);

// Store only explicit choices. The active recipe supplies the defaults on each route.
export function TabsSettingsProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<Settings>({});
  const change = (patch: Settings) => setValues((previous) => ({ ...previous, ...patch }));
  return (
    <SettingsContext.Provider value={{ values, change, reset: () => setValues({}) }}>
      {children}
    </SettingsContext.Provider>
  );
}

function Choice<T extends string>({
  label,
  labels,
  value,
  preset,
  onChange
}: {
  label: string;
  labels: Record<T, string>;
  value: T | undefined;
  preset: T;
  onChange: (value: T | undefined) => void;
}) {
  const choices = Object.keys(labels) as T[];
  return (
    <ShowcaseSelectControl
      label={label}
      options={[
        { value: 'default', label: `Default (${labels[preset]})` },
        ...choices.map((key) => ({ value: key, label: labels[key] }))
      ]}
      value={value ?? 'default'}
      onValueChange={(key) => onChange(choices.find((choice) => choice === key))}
    />
  );
}

export function useTabsSettings(variant: TabsVariant) {
  const settings = useContext(SettingsContext);
  const surface = useSurfaceContext();
  const { resolveDensityFor, densityMap } = useShowcaseDensity();
  const { tabsClassesMap, options } = useTabsArtifactConfig(variant);
  const metadata = useComponentMetadata('tabs', { preservePrevious: false });
  if (!settings) throw new Error('Missing Tabs settings provider');
  const { values, change, reset } = settings;
  const available = metadata?.sizeSupport
    ? selectSizeSupport(metadata.sizeSupport, { variant })
    : [];
  const sizes = publishedSizes(available);
  const map = metadata?.density ?? densityMap;
  const scale = resolveSupportedSize(
    map ? resolveDensityScale(resolveDensityFor(map), map) : 'md:1',
    available
  );
  const defaultSize = componentScaleToSize(
    elementSizeValues.find((value) => value === `s:${scale}`)
  );
  const size = previewChoice(sizes, defaultSize, values.previewSize, (previewSize) =>
    change({ previewSize })
  );
  const elements = tabsClassesMap?.[variant];
  const paint = elements?.e2?.c?.[surfaceContextBuckets[surface]];
  const emphases = emphasisOptions.filter(
    ({ value }) => paint?.s?.neutral?.[componentEmphasisBuckets[value]]
  );
  // Omit Medium when available so Tabs keeps ownership of its React default.
  const emphasis = paint?.s?.neutral?.m ? undefined : emphases[0]?.value;
  const defaultEmphasis = emphasis ?? 'medium';
  const level = previewChoice(
    emphases,
    defaultEmphasis,
    values.previewEmphasis,
    (previewEmphasis) => change({ previewEmphasis })
  );
  const supportsAlt = !!paint?.a?.neutral?.[componentEmphasisBuckets[defaultEmphasis]];
  const supportsSeparator = (variant === 'box' || variant === 'segmented') && !!elements?.e6;
  const supportsPosition = variant === 'line' || variant === 'dot';
  const supportsSpring = variant === 'line' || variant === 'box';
  const supportsMotion = supportsSpring || variant === 'dot';
  const animated = values.animated ?? true;
  const activationMode = values.activationMode ?? 'manual';
  const lineShape = tabsIndicatorShapesByVariant.line.find((key) => key === values.shape);
  const boxShape = tabsIndicatorShapesByVariant.box.find((key) => key === values.shape);
  const controls = (
    <ShowcaseControlPanel>
      <ShowcaseControlGroup title="Tabs">
        <Choice
          label="Tab width"
          labels={{
            content: 'Content',
            fixed: 'Fixed',
            adaptive: 'Adaptive',
            distributed: 'Distributed'
          }}
          preset={options.tabWidth ?? 'content'}
          value={values.tabWidth}
          onChange={(tabWidth) => change({ tabWidth })}
        />
        {supportsAlt && (
          <ShowcaseBooleanControl
            label="Alt"
            description="Use the alternative colors"
            checked={values.alt ?? false}
            onCheckedChange={(alt) => change({ alt })}
          />
        )}
        {supportsSeparator && (
          <Choice
            label="Separator"
            labels={{ show: 'Show', hide: 'Hide' }}
            preset={(options.separator ?? variant === 'segmented') ? 'show' : 'hide'}
            value={values.separator}
            onChange={(separator) => change({ separator })}
          />
        )}
        {variant === 'bridge' && (
          <Choice
            label="Lower curve"
            labels={{
              curved: 'Curved',
              'flush-start': 'Flush start',
              'flush-end': 'Flush end',
              'flush-both': 'Flush both',
              'flush-all': 'Flush all'
            }}
            preset={options.lowerCurve ?? 'curved'}
            value={values.lowerCurve}
            onChange={(lowerCurve) => change({ lowerCurve })}
          />
        )}
        <ShowcaseSegmentedControl
          label="Keyboard activation"
          options={[
            { value: 'manual', label: 'Manual' },
            { value: 'automatic', label: 'Automatic' }
          ]}
          value={activationMode}
          onValueChange={(mode) =>
            change({ activationMode: mode === 'automatic' ? 'automatic' : 'manual' })
          }
        />
      </ShowcaseControlGroup>
      {supportsMotion && (
        <ShowcaseControlGroup title="Indicator">
          {variant === 'line' && (
            <Choice
              label="Indicator shape"
              labels={{ square: 'Square', rounded: 'Rounded', roundedClip: 'Rounded clip' }}
              preset={
                tabsIndicatorShapesByVariant.line.find((key) => key === options.indicatorShape) ??
                'square'
              }
              value={lineShape}
              onChange={(shape) => change({ shape })}
            />
          )}
          {variant === 'box' && (
            <Choice
              label="Indicator shape"
              labels={{ square: 'Square', rounded: 'Rounded', pill: 'Pill' }}
              preset={
                tabsIndicatorShapesByVariant.box.find((key) => key === options.indicatorShape) ??
                'square'
              }
              value={boxShape}
              onChange={(shape) => change({ shape })}
            />
          )}
          {supportsPosition && (
            <Choice
              label="Indicator side"
              labels={{ bottom: 'Bottom', top: 'Top' }}
              preset={options.indicatorPosition ?? 'bottom'}
              value={values.position}
              onChange={(position) => change({ position })}
            />
          )}
          {variant === 'line' && (
            <Choice
              label="Line width"
              labels={{ tab: 'Tab', content: 'Content', fixed: 'Fixed' }}
              preset={options.indicatorWidth ?? 'tab'}
              value={values.lineWidth}
              onChange={(lineWidth) => change({ lineWidth })}
            />
          )}
          <ShowcaseBooleanControl
            label="Animated"
            checked={animated}
            onCheckedChange={(animated) => change({ animated })}
          />
          {animated && supportsSpring && (
            <>
              <Choice
                label="Motion style"
                labels={{ direct: 'Direct', stretch: 'Stretch' }}
                preset="direct"
                value={values.motionStyle}
                onChange={(motionStyle) => change({ motionStyle })}
              />
              <Choice
                label="Spring"
                labels={{ snappy: 'Snappy', gentle: 'Gentle', debugSlow: 'Debug slow' }}
                preset="snappy"
                value={values.spring}
                onChange={(spring) => change({ spring })}
              />
            </>
          )}
        </ShowcaseControlGroup>
      )}
      <button type="button" className={styles.reset} onClick={reset}>
        <RotateCcw aria-hidden size={15} /> Reset tab settings
      </button>
    </ShowcaseControlPanel>
  );
  return {
    controls,
    sizes,
    emphasis,
    sizeControl: size.control,
    previewSize: size.override,
    emphasisControl: level.control,
    previewEmphasis: level.override ?? emphasis,
    tabWidth: values.tabWidth,
    intent: supportsAlt && values.alt ? 'neutral-alt' : undefined,
    separator: supportsSeparator && values.separator ? values.separator === 'show' : undefined,
    spring: animated && supportsSpring ? values.spring : undefined,
    motion: animated ? ('auto' as const) : ('none' as const),
    motionStyle: animated && supportsSpring ? values.motionStyle : undefined,
    position: supportsPosition ? values.position : undefined,
    lineWidth: variant === 'line' ? values.lineWidth : undefined,
    lineShape: variant === 'line' ? lineShape : undefined,
    boxShape: variant === 'box' ? boxShape : undefined,
    lowerCurve: variant === 'bridge' ? values.lowerCurve : undefined,
    activationMode
  };
}
