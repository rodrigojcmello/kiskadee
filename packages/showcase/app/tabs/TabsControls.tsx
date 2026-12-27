'use client';

import {
  type ComponentEmphasis,
  type ComponentSize,
  type ComponentSizeSupport,
  componentEmphasisBuckets,
  componentScaleToSize,
  elementSizeValues,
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

function publishedSizes(support: ComponentSizeSupport | undefined, variant: TabsVariant) {
  if (!support) return [];
  const available = selectSizeSupport(support, { variant });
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

type Settings = {
  size?: ComponentSize;
  emphasis?: ComponentEmphasis;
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
  const { tabsClassesMap, options } = useTabsArtifactConfig(variant);
  const metadata = useComponentMetadata('tabs', { preservePrevious: false });
  if (!settings) throw new Error('Missing Tabs settings provider');
  const { values, change, reset } = settings;
  const sizes = publishedSizes(metadata?.sizeSupport, variant);
  const size = sizes.find((entry) => entry.value === values.size)?.value;
  const elements = tabsClassesMap?.[variant];
  const paint = elements?.e2?.c?.[surfaceContextBuckets[surface]];
  const emphases = emphasisOptions.filter(
    ({ value }) => paint?.s?.neutral?.[componentEmphasisBuckets[value]]
  );
  const emphasis =
    emphases.find(({ value }) => value === values.emphasis)?.value ??
    (paint?.s?.neutral?.m ? undefined : emphases[0]?.value);
  const activeEmphasis = emphasis ?? 'medium';
  const hasEmphasisChoice = emphases.length > 1;
  const previewEmphasis = emphases.find(({ value }) => value === values.previewEmphasis)?.value;
  const previewControl = {
    disabled: !hasEmphasisChoice,
    value: hasEmphasisChoice ? (previewEmphasis ?? 'follow') : (emphases[0]?.value ?? ''),
    options: hasEmphasisChoice
      ? [
          {
            value: 'follow',
            label: `Follow sidebar (${emphases.find(({ value }) => value === activeEmphasis)?.label})`
          },
          ...emphases
        ]
      : emphases,
    onValueChange: (value: string) =>
      change({ previewEmphasis: emphases.find((entry) => entry.value === value)?.value })
  };
  const supportsAlt = !!paint?.a?.neutral?.[componentEmphasisBuckets[activeEmphasis]];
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
        {sizes.length > 0 && (
          <ShowcaseSelectControl
            label="Size"
            options={[{ value: 'default', label: 'Follow density (default)' }, ...sizes]}
            value={size ?? 'default'}
            onValueChange={(value) =>
              change({ size: sizes.find((entry) => entry.value === value)?.value })
            }
          />
        )}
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
        {hasEmphasisChoice && (
          <ShowcaseSelectControl
            label="Emphasis"
            options={emphases}
            value={activeEmphasis}
            onValueChange={(value) =>
              change({ emphasis: emphases.find((entry) => entry.value === value)?.value })
            }
          />
        )}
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
    size,
    sizes,
    emphasis,
    previewControl,
    previewEmphasis: hasEmphasisChoice ? (previewEmphasis ?? emphasis) : emphasis,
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
