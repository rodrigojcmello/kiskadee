import { surfaceContextBuckets } from '@kiskadee/core';
import { Layout } from '@kiskadee/react-components/layout';
import { useSurfaceContext } from '@kiskadee/react-components/resources';
import { Switch } from '@kiskadee/react-components/switch';
import { Text } from '@kiskadee/react-components/text';
import {
  TextFieldStandardOutline,
  useTextFieldArtifactConfig
} from '@kiskadee/react-components/text-field';
import { useState } from 'react';
import { ShowcaseExampleCard } from '@/components/ShowcaseBackground/ShowcaseExampleCard';
import { useShowcaseMetadata } from '@/hooks/use-showcase-metadata';
import { useShowcaseTextProfiles } from '@/utils/showcase-text-profiles';
import styles from '../TextField.module.scss';

export function TextFieldIndicators() {
  const profiles = useShowcaseTextProfiles();
  const { manifest } = useShowcaseMetadata(['badge', 'textField']);
  const { textFieldClassesMap } = useTextFieldArtifactConfig();
  const surface = useSurfaceContext();
  const colors = textFieldClassesMap?.standard?.outline?.e3?.c?.[surfaceContextBuckets[surface]];
  const [alt, setAlt] = useState(false);
  const [email, setEmail] = useState('emily.example.com');
  const [quantity, setQuantity] = useState('120');
  if (!manifest?.components?.badge || !colors?.s?.neutral?.m) return null;

  const supportsAlt = Boolean(colors.a?.error?.m && colors.a?.warning?.m);
  const alternative = supportsAlt && alt;
  const paint = alternative ? colors.a : colors.s;
  const low = paint?.error?.l && paint.warning?.l;
  const emailError = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const largeOrder = Number(quantity) > 100;
  const intent = (status: 'error' | 'warning' | 'neutral') =>
    alternative ? (`${status}-alt` as const) : status;
  const columns = { 'bp:all': 1, 'bp:lg:1': 2 } as const;
  return (
    <section
      className={`${styles.section} ${styles.feedback}`}
      aria-labelledby="text-field-indicators"
    >
      <Text as="h3" profile={profiles.sectionTitle} id="text-field-indicators">
        Field indicators
      </Text>
      <Text as="p" profile={profiles.body}>
        Edit either field, then restore its original value. A change takes priority over the
        required marker.
      </Text>
      <ShowcaseExampleCard border shadow={false}>
        <Layout display="grid" columns={columns} gap="md">
          <TextFieldStandardOutline
            label="Display name"
            placeholder="Enter a name"
            required
            fieldIndicator={{ initialValue: '' }}
            message="Required"
          />
          <TextFieldStandardOutline
            label="Apartment"
            defaultValue="4B"
            fieldIndicator={{ initialValue: '4A' }}
            message="Optional · Originally 4A"
          />
        </Layout>
      </ShowcaseExampleCard>
      <div className={styles.feedbackHeader}>
        <Text as="h4" profile={profiles.subsectionTitle}>
          Validation feedback
        </Text>
        {supportsAlt && (
          <Switch
            id="text-field-validation-alt"
            label="Alt"
            controlState={alt}
            onControlStateChange={setAlt}
          />
        )}
      </div>
      <Text as="p" profile={profiles.body}>
        Correct the email or reduce the order to 100 units to see the change marker again.
      </Text>
      <Layout display="grid" columns={low ? columns : { 'bp:all': 1 }} gap="md">
        {(['medium', 'low'] as const).map(
          (level) =>
            (level === 'medium' || low) && (
              <ShowcaseExampleCard
                key={level}
                border
                shadow={false}
                className={styles.feedbackCard}
              >
                <Text as="h4" profile={profiles.groupTitle}>
                  {level === 'medium' ? 'Medium' : 'Low'}
                </Text>
                <TextFieldStandardOutline
                  label="Work email"
                  value={email}
                  onValueChange={setEmail}
                  fieldIndicator={{ initialValue: '' }}
                  required
                  inputProps={{ type: 'email' }}
                  emphasis={level}
                  intent={intent(emailError ? 'error' : 'neutral')}
                  validationStatus={emailError ? 'error' : undefined}
                  message={emailError ? 'Enter a valid email address.' : 'Changed'}
                />
                <TextFieldStandardOutline
                  label="Order quantity"
                  value={quantity}
                  onValueChange={setQuantity}
                  fieldIndicator={{ initialValue: '50' }}
                  inputProps={{ inputMode: 'numeric' }}
                  emphasis={level}
                  intent={intent(largeOrder ? 'warning' : 'neutral')}
                  validationStatus={largeOrder ? 'warning' : undefined}
                  message={
                    largeOrder ? 'Orders over 100 units need approval.' : 'Originally 50 units'
                  }
                />
              </ShowcaseExampleCard>
            )
        )}
      </Layout>
    </section>
  );
}
