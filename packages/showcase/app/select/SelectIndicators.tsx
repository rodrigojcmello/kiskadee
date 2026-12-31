import { Button } from '@kiskadee/react-components/button';
import { Select } from '@kiskadee/react-components/select';
import { Text } from '@kiskadee/react-components/text';
import { useState } from 'react';
import { ShowcaseExampleCard } from '@/components/ShowcaseBackground/ShowcaseExampleCard';
import { useShowcaseMetadata } from '@/hooks/use-showcase-metadata';
import { useShowcaseTextProfiles } from '@/utils/showcase-text-profiles';
import styles from './Select.module.scss';

const methods = ['Rail', 'Air', 'Road', 'Sea', 'Courier'].map((label) => ({ label, value: label }));

export function SelectIndicators() {
  const profiles = useShowcaseTextProfiles();
  const { manifest } = useShowcaseMetadata(['select', 'badge', 'dropdown']);
  const [initialValue, setInitial] = useState('Air');
  const [value, setValue] = useState('Air');
  const [lastSaved, setLastSaved] = useState('Air');
  if (!manifest?.components?.select || !manifest.components.badge || !manifest.components.dropdown)
    return null;
  const changed = value !== initialValue;
  return (
    <section className={styles.section} aria-labelledby="select-indicators">
      <Text as="h3" profile={profiles.sectionTitle} id="select-indicators">
        Field indicators
      </Text>
      <Text as="p" profile={profiles.body}>
        Both fields edit the same shipping method. Choose a method and save it. The change marker
        stays until you return to the opening value or reopen the saved record.
      </Text>
      <ShowcaseExampleCard border shadow={false} className={styles.feedbackCard}>
        <div className={styles.grid}>
          {(['text', 'dot'] as const).map((presentation) => (
            <Select
              key={presentation}
              mode="outline"
              label={
                presentation === 'text'
                  ? 'Shipping method · Text badges'
                  : 'Shipping method · Dot badges'
              }
              options={methods}
              value={value}
              onValueChange={(next) => {
                if (next !== null) setValue(next);
              }}
              fieldIndicator={{ initialValue }}
              optionReferences={{ systemDefault: 'Rail', lastSaved, presentation }}
            />
          ))}
        </div>
        <div className={styles.sectionHeader}>
          <Text as="p" profile={profiles.body} role="status">
            {changed ? 'Changed' : 'Unchanged'} · Opened with {initialValue} · Last saved{' '}
            {lastSaved} · Default Rail
          </Text>
          <div className={styles.sectionControls}>
            <Button
              type="button"
              emphasis="medium"
              intent="primary"
              disabled={lastSaved === value}
              onClick={() => setLastSaved(value)}
            >
              <Button.Label>Save</Button.Label>
            </Button>
            <Button
              type="button"
              emphasis="low"
              intent="neutral"
              onClick={() => {
                setValue(lastSaved);
                setInitial(lastSaved);
              }}
            >
              <Button.Label>Reopen</Button.Label>
            </Button>
          </div>
        </div>
      </ShowcaseExampleCard>
    </section>
  );
}
