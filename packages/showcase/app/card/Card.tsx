'use client';

import { SubtractAlt } from '@carbon/icons-react';
import {
  type BackdropBlurLevel,
  type ButtonIntent,
  type CardIntent,
  type CardRadiusMode,
  type ComponentEmphasis,
  type ComponentSize,
  componentScaleToSize,
  type ElementSizeValue,
  elementSizeValues,
  type InteractionState,
  type ShadowElementEffectSchema,
  type ShadowGlobalEffectSchema,
  type ShadowKind,
  type ShadowLayer,
  type ShadowLayerValue,
  type SolidColor,
  surfaceContextBuckets,
  type TranslucencyLevel
} from '@kiskadee/core';
import { Button as KButton, useButtonArtifactConfig } from '@kiskadee/react-components/button';
import {
  Card as KCard,
  CardAction as KCardAction,
  useCardArtifactConfig
} from '@kiskadee/react-components/card';
import { Container } from '@kiskadee/react-components/container';
import { Icon } from '@kiskadee/react-components/icon';
import { Layout } from '@kiskadee/react-components/layout';
import { useComponentMetadata, useKiskadee } from '@kiskadee/react-components/resources';
import { Text } from '@kiskadee/react-components/text';
import type { ManifestComponent, ManifestComponentState } from '@kiskadee/web-builder/types';
import React from 'react';
import { ShowcaseGlobalSemanticControls } from '@/components/DesignSystemControls/ShowcaseGlobalControls';
import { ShowcaseExampleCard } from '@/components/ShowcaseBackground/ShowcaseExampleCard';
import {
  ShowcaseBooleanControl,
  ShowcaseContentSelectControl,
  ShowcaseControlField,
  ShowcaseControlGrid,
  ShowcaseControlGroup,
  ShowcaseControlPanel,
  ShowcaseControlStack,
  ShowcaseRouteControls,
  ShowcaseSegmentedControl,
  ShowcaseSelectControl
} from '@/components/ShowcaseControls';
import { useShowcaseDisplayPreferences } from '@/components/ShowcaseDisplayPreferences';
import { useShowcaseBackground } from '@/hooks/use-showcase-background';
import { useShowcaseMetadata } from '@/hooks/use-showcase-metadata';
import { getManifestComponentState } from '@/utils/manifest-surface-context';
import { useShowcaseTextProfiles } from '@/utils/showcase-text-profiles';
import s from './Card.module.scss';
import { CardComplementaryExamples } from './CardComplementaryExamples';
import { CardComposition } from './CardComposition';
import { QuickSettingsComposition } from './QuickSettingsComposition';

const cardRadiusOptions: Array<{ value: CardRadiusMode; label: string }> = [
  { value: 'rounded', label: 'Rounded' },
  { value: 'square', label: 'Square' }
];

type CardDemoButtonProfile = {
  emphasis: ComponentEmphasis;
  intent: ButtonIntent;
  size?: ComponentSize;
};

type CardSemanticSample = {
  emphasis: ComponentEmphasis;
  intent: CardIntent;
};

type ShadowLevelDocumentation = {
  cardShadow?: ElementSizeValue;
  cssValue: string;
  kind: ShadowKind;
  label: string;
  layers: readonly ShadowLayer[];
  level: string;
  usageLabels: readonly string[];
};

const shadowLevelLabels: Record<ElementSizeValue, string> = {
  's:sm:5': 'Small 5',
  's:sm:4': 'Small 4',
  's:sm:3': 'Small 3',
  's:sm:2': 'Small 2',
  's:sm:1': 'Small 1',
  's:md:1': 'Medium 1',
  's:lg:1': 'Large 1',
  's:lg:2': 'Large 2',
  's:lg:3': 'Large 3',
  's:lg:4': 'Large 4',
  's:lg:5': 'Large 5'
};

type BorderChoice = 'preset' | 'always' | 'never';
const borderOptions: { value: BorderChoice; label: string }[] = [
  { value: 'preset', label: 'Default' },
  { value: 'always', label: 'Show' },
  { value: 'never', label: 'Hide' }
];

function borderOverride(choice: BorderChoice) {
  return choice === 'preset' ? undefined : choice === 'always';
}

const cardIntentLabels: Record<CardIntent, string> = {
  neutral: 'Neutral',
  support: 'Support',
  primary: 'Primary'
};

const cardEmphasisLabels: Record<ComponentEmphasis, string> = {
  lowest: 'Lowest',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  highest: 'Highest'
};

const cardSemanticIntentOrder: CardIntent[] = ['neutral', 'primary', 'support'];
const cardSemanticEmphasisOrder: ComponentEmphasis[] = [
  'lowest',
  'low',
  'medium',
  'high',
  'highest'
];
const shadowKindOrder: ShadowKind[] = ['outer', 'inner'];
const shadowKindLabels: Record<ShadowKind, string> = {
  outer: 'Outer',
  inner: 'Inner'
};
const cardShadowStateLabels: Partial<Record<InteractionState, string>> = {
  rest: 'Rest',
  hover: 'Hover',
  focus: 'Focus',
  pressed: 'Pressed',
  pending: 'Pending',
  disabled: 'Disabled',
  selected: 'Selected'
};

function normalizeShadowLevelKey(key: string): ElementSizeValue | undefined {
  const normalized = key.startsWith('s:') ? key : `s:${key}`;
  return elementSizeValues.includes(normalized as ElementSizeValue)
    ? (normalized as ElementSizeValue)
    : undefined;
}

function formatShadowLevelLabel(level: string): string {
  const normalized = normalizeShadowLevelKey(level);

  return normalized ? shadowLevelLabels[normalized] : level;
}

function getOrderedShadowLevelKeys(
  levels: Partial<Record<ElementSizeValue, ShadowLayerValue>>
): string[] {
  const availableLevels = Object.keys(levels);
  const knownLevels = elementSizeValues.filter((level) => availableLevels.includes(level));
  const customLevels = availableLevels
    .filter((level) => !normalizeShadowLevelKey(level))
    .sort((a, b) => a.localeCompare(b));

  return [...knownLevels, ...customLevels];
}

function isShadowLayerStack(value: ShadowLayerValue): value is readonly ShadowLayer[] {
  return Array.isArray(value);
}

function normalizeShadowLayers(value: ShadowLayerValue): readonly ShadowLayer[] {
  return isShadowLayerStack(value) ? value : [value];
}

function formatCssLength(value: number): string {
  return `${value}px`;
}

function formatShadowColor(color: SolidColor): string {
  return color;
}

function formatShadowLayerCss(kind: ShadowKind, layer: ShadowLayer): string {
  const inset = kind === 'inner' ? 'inset ' : '';
  const spread = layer.spread === undefined ? '' : ` ${formatCssLength(layer.spread)}`;

  return `${inset}${formatCssLength(layer.x)} ${formatCssLength(layer.y)} ${formatCssLength(
    layer.blur
  )}${spread} ${formatShadowColor(layer.color)}`;
}

function formatShadowCssValue(kind: ShadowKind, layers: readonly ShadowLayer[]): string {
  return layers.map((layer) => formatShadowLayerCss(kind, layer)).join(', ');
}

function buildCardShadowUsageByLevel(
  cardShadowEffect: ShadowElementEffectSchema | undefined
): Record<string, string[]> {
  const usageByLevel = new Map<string, string[]>();
  const appendUsage = (level: string, label: string) => {
    const current = usageByLevel.get(level) ?? [];
    if (!current.includes(label)) {
      usageByLevel.set(level, [...current, label]);
    }
  };

  for (const [state, level] of Object.entries(cardShadowEffect?.states ?? {})) {
    if (typeof level !== 'string') continue;
    appendUsage(level, cardShadowStateLabels[state as InteractionState] ?? state);
  }

  for (const level of cardShadowEffect?.fixedLevels ?? []) {
    appendUsage(level, 'Static');
  }

  return Object.fromEntries(usageByLevel);
}

function buildShadowDocumentationByKind({
  cardShadowUsageByLevel,
  cardSupportedShadowLevels,
  shadowEffect
}: {
  cardShadowUsageByLevel: Record<string, string[]>;
  cardSupportedShadowLevels: readonly ElementSizeValue[];
  shadowEffect: ShadowGlobalEffectSchema | undefined;
}): Record<ShadowKind, ShadowLevelDocumentation[]> {
  return shadowKindOrder.reduce(
    (acc, kind) => {
      const levels = shadowEffect?.[kind]?.levels;

      if (!levels) {
        acc[kind] = [];
        return acc;
      }

      acc[kind] = getOrderedShadowLevelKeys(levels).flatMap((level) => {
        const value = levels[level as ElementSizeValue];
        if (!value) return [];

        const normalizedLevel = normalizeShadowLevelKey(level);
        const layers = normalizeShadowLayers(value);
        const cardShadow =
          kind === 'outer' && normalizedLevel && cardSupportedShadowLevels.includes(normalizedLevel)
            ? normalizedLevel
            : undefined;

        return [
          {
            cardShadow,
            cssValue: formatShadowCssValue(kind, layers),
            kind,
            label: formatShadowLevelLabel(level),
            layers,
            level,
            usageLabels: cardShadowUsageByLevel[level] ?? []
          }
        ];
      });

      return acc;
    },
    { outer: [], inner: [] } as Record<ShadowKind, ShadowLevelDocumentation[]>
  );
}

function CardContent({
  title = 'Project overview',
  body = 'Keep related information together.',
  inset = true
}: {
  title?: string;
  body?: string;
  inset?: boolean;
}) {
  const profiles = useShowcaseTextProfiles();
  return (
    <Layout padding={inset ? 'md' : false} classNames={{ e2: s.content }}>
      <Text as="span" profile={profiles.groupTitle}>
        {title}
      </Text>
      <Text as="span" profile={profiles.caption} emphasis="medium">
        {body}
      </Text>
    </Layout>
  );
}

function SectionHeading({
  id,
  title,
  description,
  actions
}: {
  id: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  const profiles = useShowcaseTextProfiles();
  const { showDescriptions } = useShowcaseDisplayPreferences();
  return (
    <header className={s.sectionHeadingRow}>
      <div className={s.sectionHeader}>
        <Text as="h3" id={id} profile={profiles.sectionTitle}>
          {title}
        </Text>
        {showDescriptions ? (
          <Text as="p" profile={profiles.body} className={s.description}>
            {description}
          </Text>
        ) : null}
      </div>
      {actions}
    </header>
  );
}

const demoButtonScaleOrder: ElementSizeValue[] = ['s:md:1', 's:sm:1', 's:lg:1'];
const demoButtonIntentOrder: ButtonIntent[] = ['primary', 'neutral', 'destructive', 'positive'];
const demoButtonEmphasisOrder: ComponentEmphasis[] = ['medium', 'high', 'low', 'lowest'];

function resolveCardSemanticSamples(
  state: ManifestComponentState | undefined
): CardSemanticSample[] {
  if (!state) return [];

  return cardSemanticIntentOrder.flatMap((intent) =>
    cardSemanticEmphasisOrder
      .filter((emphasis) => Boolean(state[intent]?.[emphasis]?.rest))
      .map((emphasis) => ({ emphasis, intent }))
  );
}

function resolveDemoButtonScale(buttonManifest: ManifestComponent | undefined) {
  if (!buttonManifest?.scale) return 's:md:1';

  return (
    demoButtonScaleOrder.find((scale) => buttonManifest.scale?.[scale]) ??
    elementSizeValues.find((scale) => buttonManifest.scale?.[scale])
  );
}

function resolveDemoButtonProfile(
  buttonManifest: ManifestComponent | undefined,
  state: ManifestComponentState | undefined
): CardDemoButtonProfile {
  const size = componentScaleToSize(resolveDemoButtonScale(buttonManifest));

  if (!state) {
    return { emphasis: 'medium', intent: 'primary', size };
  }

  for (const intent of demoButtonIntentOrder) {
    for (const emphasis of demoButtonEmphasisOrder) {
      if (state[intent]?.[emphasis]?.rest) {
        return { emphasis, intent, size };
      }
    }
  }

  return { emphasis: 'medium', intent: 'primary', size };
}

function TranslucencyExamples({
  hasBlur,
  hasTranslucency,
  radius,
  hasShadow
}: {
  radius: CardRadiusMode;
  hasShadow: boolean;
  hasBlur: boolean;
  hasTranslucency: boolean;
}) {
  const [blur, setBlur] = React.useState<BackdropBlurLevel | 'off'>('medium');
  const [level, setLevel] = React.useState<TranslucencyLevel | 'off' | 'auto'>('auto');
  const [scene, setScene] = React.useState<'solid' | 'gradient' | 'illustration'>('illustration');
  const [border, setBorder] = React.useState(false);
  const [shadowEnabled, setShadowEnabled] = React.useState(true);
  const [selected, setSelected] = React.useState(false);
  const { theme } = useKiskadee();
  const effect: false | TranslucencyLevel | undefined =
    !hasTranslucency || level === 'auto' ? undefined : level === 'off' ? false : level;
  const blurEffect: false | BackdropBlurLevel = !hasBlur || blur === 'off' ? false : blur;
  const shadow = hasShadow && shadowEnabled;
  const cardShadow = shadow ? 's:md:1' : false;
  return (
    <section className={s.exampleSection} aria-labelledby="card-translucency">
      <SectionHeading
        id="card-translucency"
        title={hasBlur ? (hasTranslucency ? 'Translucency & Blur' : 'Blur') : 'Translucency'}
        description="Compare the original fill with the effects over the same background. Auto follows the preset when blur is active. Off keeps the original fill, which can hide blur."
        actions={
          <div className={s.translucencyControls}>
            {hasBlur && (
              <ShowcaseSegmentedControl
                label="Blur"
                value={blur}
                options={[
                  { value: 'off', label: 'Off' },
                  { value: 'low', label: 'Low' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'high', label: 'High' }
                ]}
                onValueChange={(next) => setBlur(next as typeof blur)}
              />
            )}
            {hasTranslucency && (
              <ShowcaseSegmentedControl
                label="Translucency"
                value={level}
                options={[
                  { value: 'auto', label: 'Auto' },
                  { value: 'off', label: 'Off' },
                  { value: 'low', label: 'Low' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'high', label: 'High' }
                ]}
                onValueChange={(next) => setLevel(next as typeof level)}
              />
            )}
            <ShowcaseContentSelectControl
              label="Background"
              width={132}
              value={scene}
              options={[
                { value: 'solid', label: 'Solid' },
                { value: 'gradient', label: 'Gradient' },
                { value: 'illustration', label: 'Illustration' }
              ]}
              onValueChange={(next) => setScene(next as typeof scene)}
            />
            <ShowcaseContentSelectControl
              label="Border"
              width={102}
              value={border ? 'always' : 'never'}
              options={[
                { value: 'never', label: 'Hide' },
                { value: 'always', label: 'Show' }
              ]}
              onValueChange={(next) => setBorder(next === 'always')}
            />
            <ShowcaseContentSelectControl
              label="Shadow"
              width={120}
              value={shadow ? 'on' : 'off'}
              disabled={!hasShadow}
              options={[
                { value: 'off', label: hasShadow ? 'Off' : 'Not published' },
                { value: 'on', label: 'On' }
              ]}
              onValueChange={(next) => setShadowEnabled(next === 'on')}
            />
          </div>
        }
      />
      <div className={s.translucencyScene} data-scene={scene} data-theme={theme}>
        <KCard radius={radius} border={border} shadow={cardShadow}>
          <CardContent title="Original" body="Preset fill" />
        </KCard>
        <KCard
          radius={radius}
          border={border}
          shadow={cardShadow}
          translucencyEffect={effect}
          backdropBlurEffect={blurEffect}
        >
          <CardContent title="Card" body="Static surface" />
        </KCard>
        <KCardAction
          radius={radius}
          border={border}
          shadow={shadow}
          translucencyEffect={effect}
          backdropBlurEffect={blurEffect}
          controlState={selected}
          onControlStateChange={setSelected}
        >
          <CardContent title="CardAction" body={selected ? 'Selected' : 'Select this card'} />
        </KCardAction>
        <Container translucencyEffect={effect} backdropBlurEffect={blurEffect}>
          <CardContent title="Container" body="Continuous surface" />
        </Container>
      </div>
    </section>
  );
}

export function Card() {
  const { global, segment, theme } = useKiskadee();
  const cardMetadata = useComponentMetadata('card');
  const { manifest } = useShowcaseMetadata(['button', 'card']);
  const { cardClassesMap } = useCardArtifactConfig();
  const { buttonClassesMap } = useButtonArtifactConfig();
  const background = useShowcaseBackground();
  const hasBlur = Boolean(cardClassesMap?.e1?.e?.bb);
  const translucency = cardClassesMap?.e1?.e?.tr;
  const hasTranslucency =
    typeof translucency === 'object' &&
    translucency?.[`${surfaceContextBuckets[background.surfaceContext]}.low`];
  const profiles = useShowcaseTextProfiles();
  const { showDescriptions, setShowDescriptions } = useShowcaseDisplayPreferences();
  const cardManifest = manifest?.components?.card;
  const [alt, setAlt] = React.useState(false);
  const altCoverage =
    cardManifest?.colorVariants?.alternative?.[`${segment}.${theme}`]?.[background.surfaceContext];
  const buttonManifest = manifest?.components?.button;
  const cardState = getManifestComponentState(
    cardManifest,
    segment,
    theme,
    background.surfaceContext
  );
  const buttonState = getManifestComponentState(
    buttonManifest,
    segment,
    theme,
    background.surfaceContext
  );
  const isCardAvailable = Boolean(cardManifest);
  const defaultRadius: CardRadiusMode = global?.radius === 'square' ? 'square' : 'rounded';
  const [passiveActivations, setPassiveActivations] = React.useState(0);
  const [pendingPreviewActivations, setPendingPreviewActivations] = React.useState(0);
  const [selected, setSelected] = React.useState(false);
  const [interactionIntent, setInteractionIntent] = React.useState<CardIntent>('neutral');
  const [interactionEmphasis, setInteractionEmphasis] = React.useState<ComponentEmphasis>('medium');
  const [lockedSelected, setLockedSelected] = React.useState(false);
  const [interactionLocked, setInteractionLocked] = React.useState(true);
  const [radiusOverride, setRadius] = React.useState<CardRadiusMode>();
  const radius = radiusOverride ?? defaultRadius;
  const [surfaceBorderMode, setSurfaceBorderMode] = React.useState<BorderChoice>('preset');
  const [surfaceShadowMode, setSurfaceShadowMode] = React.useState<'preset' | 'always' | 'never'>(
    'preset'
  );
  const [interactionBorderMode, setInteractionBorderMode] = React.useState<BorderChoice>('preset');
  const [interactionShadow, setInteractionShadow] = React.useState(true);
  const [buttonShadow, setButtonShadow] = React.useState(false);
  const interactionBorder = borderOverride(interactionBorderMode);
  const cardShadowBucket = cardClassesMap?.e1?.e?.h;
  const hasCardActionShadow = Boolean(
    typeof cardShadowBucket === 'string' ? cardShadowBucket : cardShadowBucket?.all
  );
  const buttonShadowBucket = buttonClassesMap?.e1?.e?.h;
  const hasButtonShadow = Boolean(
    typeof buttonShadowBucket === 'string' ? buttonShadowBucket : buttonShadowBucket?.all
  );
  const demoButtonProfile = React.useMemo(
    () => resolveDemoButtonProfile(buttonManifest, buttonState),
    [buttonManifest, buttonState]
  );
  const fixedShadowLevels = React.useMemo(() => {
    const shadowBucket = cardClassesMap?.e1?.e?.h;

    if (!shadowBucket || typeof shadowBucket === 'string') {
      return [];
    }

    return elementSizeValues.filter((size) => {
      const key = normalizeShadowLevelKey(size)?.slice(2);
      return Boolean(key && shadowBucket[key]);
    });
  }, [cardClassesMap]);
  const semanticSamples = React.useMemo(() => resolveCardSemanticSamples(cardState), [cardState]);
  const surfaceBorder = borderOverride(surfaceBorderMode);
  const surfaceShadow = surfaceShadowMode === 'preset' ? undefined : surfaceShadowMode === 'always';
  const comparisonSample =
    semanticSamples.find(
      (sample) => `${sample.intent}.${sample.emphasis}` === background.surfaces[0]?.key
    ) ?? semanticSamples[0];
  const interactionSample =
    semanticSamples.find(
      (sample) => sample.intent === interactionIntent && sample.emphasis === interactionEmphasis
    ) ??
    semanticSamples.find(
      (sample) => sample.intent === interactionIntent && sample.emphasis === 'medium'
    ) ??
    semanticSamples.find((sample) => sample.intent === interactionIntent) ??
    semanticSamples[0];
  const comparisonShadow =
    fixedShadowLevels.find((level) => level === 's:md:1') ?? fixedShadowLevels[0];
  const contextSurfaces = ['onSubtle', 'onVivid'].flatMap((context) => {
    const surface = background.surfaces.find((item) => item.contentSurfaceContext === context);
    return surface ? [surface] : [];
  });

  const radiusSelectOptions = cardRadiusOptions.map((option) => {
    const radiusClasses =
      option.value === 'rounded' ? cardClassesMap?.e1?.rr : cardClassesMap?.e1?.rs;
    return {
      ...option,
      label: option.value === defaultRadius ? `${option.label} (default)` : option.label,
      disabled: !(radiusClasses?.all || radiusClasses?.['md:1'])
    };
  });
  const cardShadowUsageByLevel = React.useMemo(
    () => buildCardShadowUsageByLevel(cardMetadata?.effects?.shadow?.e1),
    [cardMetadata?.effects?.shadow?.e1]
  );
  const shadowDocumentationByKind = React.useMemo(
    () =>
      buildShadowDocumentationByKind({
        cardShadowUsageByLevel,
        cardSupportedShadowLevels: fixedShadowLevels,
        shadowEffect: global?.effects?.shadow
      }),
    [cardShadowUsageByLevel, fixedShadowLevels, global?.effects?.shadow]
  );
  const showShadowDocumentation = shadowKindOrder.some(
    (kind) => shadowDocumentationByKind[kind].length > 0
  );

  const cardControls = (
    <ShowcaseControlPanel>
      <ShowcaseControlGroup title="Semantic">
        <ShowcaseGlobalSemanticControls />
      </ShowcaseControlGroup>
      <ShowcaseControlGroup title="Appearance">
        <ShowcaseControlGrid>
          <ShowcaseControlField fullWidth>
            <ShowcaseSelectControl
              label="Radius"
              options={radiusSelectOptions}
              value={radius}
              onValueChange={(value) => setRadius(value as CardRadiusMode)}
              disabled={!isCardAvailable || radiusSelectOptions.length <= 1}
            />
          </ShowcaseControlField>
        </ShowcaseControlGrid>
        <ShowcaseControlStack>
          <ShowcaseBooleanControl
            label="Descriptions"
            checked={showDescriptions}
            onCheckedChange={setShowDescriptions}
          />
        </ShowcaseControlStack>
      </ShowcaseControlGroup>
      <ShowcaseControlGroup title="CardAction">
        <ShowcaseControlStack>
          <ShowcaseBooleanControl
            label="Interaction locked"
            checked={interactionLocked}
            onCheckedChange={setInteractionLocked}
          />
        </ShowcaseControlStack>
      </ShowcaseControlGroup>
    </ShowcaseControlPanel>
  );

  return (
    <section className={s.route} aria-labelledby="card-page-title">
      <header className={s.pageHeader}>
        <Text as="h2" id="card-page-title" profile={profiles.pageTitle}>
          Card
        </Text>
        {showDescriptions ? (
          <Text as="p" profile={profiles.body} className={s.description}>
            Compare surfaces, boundaries and elevation. Card groups content; CardAction makes the
            whole surface interactive.
          </Text>
        ) : null}
      </header>
      <ShowcaseRouteControls
        id="card"
        eyebrow="Card"
        title="Controls"
        isAvailable={isCardAvailable}
        showGlobalControls={false}
      >
        {cardControls}
      </ShowcaseRouteControls>

      {isCardAvailable && semanticSamples.length ? (
        <div className={s.sections}>
          <section className={s.exampleSection} aria-labelledby="card-surfaces">
            <SectionHeading
              id="card-surfaces"
              title="Surfaces"
              actions={
                background.cardSurface ? (
                  <ShowcaseExampleCard
                    border
                    role="group"
                    aria-label="Surface presentation controls"
                  >
                    <div className={s.controlRow}>
                      {altCoverage && (
                        <ShowcaseBooleanControl
                          label="Alt"
                          checked={alt}
                          onCheckedChange={setAlt}
                        />
                      )}
                      <ShowcaseContentSelectControl
                        label="Border"
                        width={160}
                        value={surfaceBorderMode}
                        options={borderOptions}
                        onValueChange={(value) =>
                          setSurfaceBorderMode(value as typeof surfaceBorderMode)
                        }
                      />
                      <ShowcaseContentSelectControl
                        label="Shadow"
                        width={140}
                        value={surfaceShadowMode}
                        options={[
                          { value: 'preset', label: 'Default' },
                          { value: 'always', label: 'Show' },
                          { value: 'never', label: 'Hide' }
                        ]}
                        onValueChange={(value) =>
                          setSurfaceShadowMode(value as typeof surfaceShadowMode)
                        }
                      />
                    </div>
                  </ShowcaseExampleCard>
                ) : undefined
              }
              description="Read each intent from lowest to highest. The same content makes the preset's fill and border choices easier to compare. Empty positions are not published by this preset."
            />
            {cardSemanticIntentOrder
              .filter((intent) =>
                cardSemanticEmphasisOrder.some((emphasis) => cardState?.[intent]?.[emphasis]?.rest)
              )
              .map((intent) => (
                <div className={s.intentGroup} key={intent}>
                  <Text as="h4" profile={profiles.subsectionTitle} emphasis="high">
                    {cardIntentLabels[intent]}
                  </Text>
                  <div className={s.surfaceGrid}>
                    {cardSemanticEmphasisOrder.map((emphasis) => {
                      const available = Boolean(cardState?.[intent]?.[emphasis]?.rest);
                      return (
                        <article
                          className={`${s.example} ${available ? '' : s.unpublished}`}
                          key={emphasis}
                          aria-label={`${intent} ${emphasis}`}
                        >
                          <Text as="h5" profile={profiles.bodyStrong} emphasis="medium">
                            {cardEmphasisLabels[emphasis]}
                          </Text>
                          {available ? (
                            <KCard
                              className={s.cardSurface}
                              intent={
                                alt && altCoverage?.[intent]?.includes(emphasis)
                                  ? `${intent}-alt`
                                  : intent
                              }
                              emphasis={emphasis}
                              radius={radius}
                              shadow={surfaceShadow}
                              border={surfaceBorder}
                            >
                              <CardContent
                                title="Title"
                                body="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                              />
                            </KCard>
                          ) : (
                            <Text
                              as="div"
                              profile={profiles.caption}
                              emphasis="lowest"
                              className={s.emptyPosition}
                            >
                              <Icon decorative foreground="inherit">
                                <SubtractAlt />
                              </Icon>
                              <Text as="span" profile={profiles.caption} foreground="inherit">
                                Not published
                              </Text>
                            </Text>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
          </section>

          {hasTranslucency || hasBlur ? (
            <TranslucencyExamples
              hasBlur={hasBlur}
              hasTranslucency={Boolean(hasTranslucency)}
              radius={radius}
              hasShadow={hasCardActionShadow && fixedShadowLevels.includes('s:md:1')}
            />
          ) : null}

          <CardComplementaryExamples radius={radius} />

          <section
            className={`${s.exampleSection} ${s.compositionSection}`}
            aria-labelledby="card-composition"
          >
            <SectionHeading
              id="card-composition"
              title="Composition"
              description="Inspired by the Fluent UI Preview: Container paints the continuous band, while Cards present bounded tonal surfaces. Lorem ipsum text inherits each surface context."
            />
            <CardComposition radius={radius} />
          </section>

          <section
            className={`${s.exampleSection} ${s.compositionSection}`}
            aria-labelledby="card-quick-settings"
          >
            <SectionHeading
              id="card-quick-settings"
              title="Quick settings"
              description="Inspired by Windows quick settings, composed with Container, Card, Button, Separator and Slider. The section follows the selected surface context where recipes are available; controls do not change system settings."
            />
            <QuickSettingsComposition radius={radius} />
          </section>

          {contextSurfaces.length === 2 ? (
            <section className={s.exampleSection} aria-labelledby="card-contexts">
              <SectionHeading
                id="card-contexts"
                title="Surface contexts"
                description="The same Card recipes on two surrounding surfaces, without shadows. Compare which boundaries remain visible when the surrounding context changes."
              />
              <div className={s.contextGrid}>
                {contextSurfaces.map((surface) => {
                  const [intent, emphasis] = surface.key.split('.') as [
                    CardIntent,
                    ComponentEmphasis
                  ];
                  const state = getManifestComponentState(
                    cardManifest,
                    segment,
                    theme,
                    surface.contentSurfaceContext
                  );
                  return (
                    <article className={s.example} key={surface.key}>
                      <Text as="h4" profile={profiles.subsectionTitle}>
                        {surface.contentSurfaceContext === 'onSubtle' ? 'On subtle' : 'On vivid'}
                      </Text>
                      <KCard
                        intent={intent}
                        emphasis={emphasis}
                        radius={radius}
                        className={s.contextHost}
                      >
                        <Layout padding="md" classNames={{ e2: s.contextSamples }}>
                          {semanticSamples
                            .filter(
                              (sample) =>
                                (sample.intent === 'neutral' &&
                                  ['lowest', 'medium'].includes(sample.emphasis)) ||
                                (sample.intent === 'primary' && sample.emphasis === 'highest')
                            )
                            .filter((sample) => state?.[sample.intent]?.[sample.emphasis]?.rest)
                            .map((sample) => (
                              <div
                                className={s.example}
                                key={`${sample.intent}.${sample.emphasis}`}
                              >
                                <Text as="code" profile={profiles.caption} emphasis="medium">
                                  {sample.intent}.{sample.emphasis}
                                </Text>
                                <KCard
                                  intent={sample.intent}
                                  emphasis={sample.emphasis}
                                  radius={radius}
                                >
                                  <CardContent
                                    title="Same surface"
                                    body="Context-aware boundary."
                                  />
                                </KCard>
                              </div>
                            ))}
                        </Layout>
                      </KCard>
                    </article>
                  );
                })}
              </div>
            </section>
          ) : null}

          {comparisonSample && comparisonShadow ? (
            <section className={s.exampleSection} aria-labelledby="card-boundaries">
              <SectionHeading
                id="card-boundaries"
                title="Border & shadow"
                description="One surface, independent border and shadow. Emphasis suggests the default; the border option overrides visibility without changing the surface."
              />
              <Text as="p" profile={profiles.caption} emphasis="medium">
                {comparisonSample.intent}.{comparisonSample.emphasis} · Shadow {comparisonShadow}
              </Text>
              <div className={s.comparisonGrid}>
                {[
                  {
                    title: 'Surface only',
                    shadow: undefined,
                    border: false
                  },
                  {
                    title: 'Border only',
                    shadow: undefined,
                    border: true
                  },
                  {
                    title: 'Shadow only',
                    shadow: comparisonShadow,
                    border: false
                  },
                  {
                    title: 'Border + shadow',
                    shadow: comparisonShadow,
                    border: true
                  }
                ].map((sample) => (
                  <article className={s.example} key={sample.title}>
                    <Text as="h4" profile={profiles.groupTitle}>
                      {sample.title}
                    </Text>
                    <KCard
                      className={s.cardSurface}
                      {...comparisonSample}
                      radius={radius}
                      shadow={sample.shadow}
                      border={sample.border}
                    >
                      <CardContent />
                    </KCard>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {showShadowDocumentation ? (
            <section className={s.exampleSection} aria-labelledby="card-shadows">
              <SectionHeading
                id="card-shadows"
                title="Shadow scale"
                description="Compare the published elevation levels on the same Card surface. Previews hide the existing border so the shadow can be inspected on its own."
              />
              {shadowKindOrder
                .filter((kind) => shadowDocumentationByKind[kind].length)
                .map((kind) => (
                  <div className={s.intentGroup} key={kind}>
                    <Text as="h4" profile={profiles.subsectionTitle}>
                      {shadowKindLabels[kind]}
                    </Text>
                    <div className={s.shadowGrid}>
                      {shadowDocumentationByKind[kind].map((level) => (
                        <article className={s.example} key={level.level}>
                          <Text as="h5" profile={profiles.bodyStrong}>
                            {level.label}
                          </Text>
                          {level.cardShadow && comparisonSample ? (
                            <KCard
                              className={s.cardSurface}
                              {...comparisonSample}
                              radius={radius}
                              shadow={level.cardShadow}
                              border={false}
                            />
                          ) : (
                            <Text as="p" profile={profiles.caption} emphasis="medium">
                              Global recipe, not exposed by Card.
                            </Text>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
            </section>
          ) : null}

          <section className={s.exampleSection} aria-labelledby="card-interaction">
            <SectionHeading
              id="card-interaction"
              title="Interaction"
              description="Card groups content; CardAction makes the whole surface an action. Compare selection, disabled and locked behavior with the same surface. Shadow is optional, and border remains independent."
              actions={
                <ShowcaseExampleCard
                  border
                  role="group"
                  aria-label="Interaction presentation controls"
                >
                  <Text
                    as="div"
                    profile={profiles.body}
                    className={s.controlRow}
                    style={{ colorScheme: theme === 'light' ? 'light' : 'dark' }}
                  >
                    <ShowcaseContentSelectControl
                      label="Border"
                      width={140}
                      value={interactionBorderMode}
                      options={borderOptions}
                      onValueChange={(value) =>
                        setInteractionBorderMode(value as typeof interactionBorderMode)
                      }
                    />
                    <ShowcaseContentSelectControl
                      label="CardAction shadow"
                      width={150}
                      value={hasCardActionShadow && interactionShadow ? 'on' : 'off'}
                      disabled={!hasCardActionShadow}
                      options={[
                        { value: 'on', label: 'On' },
                        { value: 'off', label: hasCardActionShadow ? 'Off' : 'Not published' }
                      ]}
                      onValueChange={(value) => setInteractionShadow(value === 'on')}
                    />
                    <ShowcaseContentSelectControl
                      label="Button shadow"
                      width={150}
                      value={hasButtonShadow && buttonShadow ? 'on' : 'off'}
                      disabled={!hasButtonShadow}
                      options={[
                        { value: 'on', label: 'On' },
                        { value: 'off', label: hasButtonShadow ? 'Off' : 'Not published' }
                      ]}
                      onValueChange={(value) => setButtonShadow(value === 'on')}
                    />
                  </Text>
                </ShowcaseExampleCard>
              }
            />
            {buttonManifest ? (
              <div className={s.interactionControls}>
                <section className={s.content} aria-label="Card interaction intent">
                  <Text profile={profiles.bodyStrong}>Intent</Text>
                  <div className={s.controlRow}>
                    {cardSemanticIntentOrder
                      .filter((intent) =>
                        semanticSamples.some((sample) => sample.intent === intent)
                      )
                      .map((intent) => (
                        <KButton
                          key={intent}
                          {...demoButtonProfile}
                          toggle
                          controlState={interactionSample?.intent === intent}
                          onClick={() => setInteractionIntent(intent)}
                        >
                          <KButton.Label>{cardIntentLabels[intent]}</KButton.Label>
                        </KButton>
                      ))}
                  </div>
                </section>
                <section className={s.content} aria-label="Card interaction emphasis">
                  <Text profile={profiles.bodyStrong}>Emphasis</Text>
                  <div className={s.controlRow}>
                    {semanticSamples
                      .filter((sample) => sample.intent === interactionSample?.intent)
                      .map(({ emphasis }) => (
                        <KButton
                          key={emphasis}
                          {...demoButtonProfile}
                          toggle
                          controlState={interactionSample?.emphasis === emphasis}
                          onClick={() => {
                            setInteractionIntent(interactionSample.intent);
                            setInteractionEmphasis(emphasis);
                          }}
                        >
                          <KButton.Label>{cardEmphasisLabels[emphasis]}</KButton.Label>
                        </KButton>
                      ))}
                  </div>
                </section>
              </div>
            ) : null}
            <div className={s.interactionGrid}>
              <article className={s.example}>
                <Text as="h4" profile={profiles.groupTitle}>
                  Passive Card
                </Text>
                <KCard
                  {...interactionSample}
                  className={s.cardSurface}
                  radius={radius}
                  border={interactionBorder}
                >
                  <Layout padding="md" classNames={{ e2: s.passiveContent }}>
                    <CardContent
                      title="Project resources"
                      body="Only the button is interactive."
                      inset={false}
                    />
                    {buttonManifest ? (
                      <KButton
                        {...demoButtonProfile}
                        shadow={buttonShadow}
                        onClick={() => setPassiveActivations((count) => count + 1)}
                      >
                        <KButton.Label>Learn more</KButton.Label>
                      </KButton>
                    ) : null}
                  </Layout>
                </KCard>
                <Text as="p" profile={profiles.caption} emphasis="medium" role="status">
                  {passiveActivations
                    ? `Button activated ${passiveActivations} times.`
                    : 'The surrounding surface stays passive.'}
                </Text>
              </article>
              <article className={s.example}>
                <Text as="h4" profile={profiles.groupTitle}>
                  Selectable
                </Text>
                <KCardAction
                  {...interactionSample}
                  className={s.cardSurface}
                  radius={radius}
                  shadow={interactionShadow}
                  border={interactionBorder}
                  controlState={selected}
                  onControlStateChange={setSelected}
                >
                  <CardContent
                    title="Project overview"
                    body={selected ? 'Selected. Activate to clear.' : 'Activate to select.'}
                  />
                </KCardAction>
                <Text as="p" profile={profiles.caption} emphasis="medium">
                  selected: {String(selected)} · Whole surface is interactive
                </Text>
              </article>
              <article className={s.example}>
                <Text as="h4" profile={profiles.groupTitle}>
                  Selected
                </Text>
                <KCardAction
                  {...interactionSample}
                  className={s.cardSurface}
                  radius={radius}
                  shadow={interactionShadow}
                  border={interactionBorder}
                  controlState
                >
                  <CardContent
                    title="Project overview"
                    body="A selected surface and its content."
                  />
                </KCardAction>
                <Text as="p" profile={profiles.caption} emphasis="medium">
                  selected: true · Selection held for comparison
                </Text>
              </article>
              <article className={s.example}>
                <Text as="h4" profile={profiles.groupTitle}>
                  Disabled
                </Text>
                <KCardAction
                  {...interactionSample}
                  className={s.cardSurface}
                  radius={radius}
                  shadow={interactionShadow}
                  border={interactionBorder}
                  disabled
                >
                  <CardContent title="Project overview" body="This action is unavailable." />
                </KCardAction>
                <Text as="p" profile={profiles.caption} emphasis="medium">
                  disabled: true · Activation unavailable
                </Text>
              </article>
              <article className={s.example}>
                <Text as="h4" profile={profiles.groupTitle}>
                  Selected + disabled
                </Text>
                <KCardAction
                  {...interactionSample}
                  className={s.cardSurface}
                  radius={radius}
                  shadow={interactionShadow}
                  border={interactionBorder}
                  controlState
                  disabled
                >
                  <CardContent
                    title="Project overview"
                    body="Selection is retained while activation is unavailable."
                  />
                </KCardAction>
                <Text as="p" profile={profiles.caption} emphasis="medium">
                  selected: true · disabled: true
                </Text>
              </article>
              <article className={s.example}>
                <Text as="h4" profile={profiles.groupTitle}>
                  Pending appearance
                </Text>
                <KCardAction
                  {...interactionSample}
                  className={s.cardSurface}
                  radius={radius}
                  shadow={interactionShadow}
                  border={interactionBorder}
                  status="pending"
                  onClick={() => setPendingPreviewActivations((count) => count + 1)}
                >
                  <CardContent
                    title="Project overview"
                    body="Visual preview only. This action can still be activated."
                  />
                </KCardAction>
                <Text as="p" profile={profiles.caption} emphasis="medium" role="status">
                  status: pending · Activations: {pendingPreviewActivations}
                </Text>
              </article>
              <article className={s.example}>
                <Text as="h4" profile={profiles.groupTitle}>
                  Interaction locked
                </Text>
                <KCardAction
                  {...interactionSample}
                  className={s.cardSurface}
                  radius={radius}
                  shadow={interactionShadow}
                  border={interactionBorder}
                  controlState={lockedSelected}
                  interactionLocked={interactionLocked}
                  onControlStateChange={setLockedSelected}
                >
                  <CardContent
                    title="Project overview"
                    body={lockedSelected ? 'Selected.' : 'Ready to select.'}
                  />
                </KCardAction>
                <Text as="p" profile={profiles.caption} emphasis="medium">
                  {interactionLocked
                    ? 'Activation blocked by the panel control'
                    : 'Unlocked · Activate to select'}
                </Text>
              </article>
            </div>
          </section>
        </div>
      ) : (
        <Text as="p" profile={profiles.body} role="status">
          Card is not available in the current preset, theme and surface context.
        </Text>
      )}
    </section>
  );
}
