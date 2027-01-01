import {
  detectRuntimePlatform,
  type InteractionProfile,
  resolveInteractionProfile
} from '@kiskadee/runtime/platform';
import { useSyncExternalStore } from 'react';
import { useKiskadee } from '../contexts/KiskadeeContext.tsx';

let browserProfile: InteractionProfile | undefined;

// Resolve once per client runtime. Resizing and switching input devices keep the same profile.
function clientProfile(): InteractionProfile {
  browserProfile ??= resolveInteractionProfile(detectRuntimePlatform().os);
  return browserProfile;
}

const subscribe = () => () => {};
const serverProfile = (): InteractionProfile => 'touch';

/** Keep primary controls available during SSR and hydration, then use the platform preference. */
export function useInteractionProfile(): InteractionProfile {
  const { interactionEnvironment } = useKiskadee();
  const detected = useSyncExternalStore(subscribe, clientProfile, serverProfile);
  if (interactionEnvironment?.profile) return interactionEnvironment.profile;
  const legacy = interactionEnvironment?.isLikelyTouch;
  return legacy === undefined ? detected : legacy ? 'touch' : 'cursor';
}
