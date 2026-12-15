import { useEffect, useState } from 'react';

import { AccessibilityInfo, Platform } from 'react-native';

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

const webQuery = (): MediaQueryList | null =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(REDUCE_QUERY) : null;

/** True when the user asked the system for reduced motion. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => (Platform.OS === 'web' ? webQuery()?.matches === true : false));

  useEffect(() => {
    if (Platform.OS === 'web') {
      const query = webQuery();
      if (query === null) {return undefined;}
      const onChange = (event: MediaQueryListEvent): void => setReduced(event.matches);
      query.addEventListener('change', onChange);
      return (): void => query.removeEventListener('change', onChange);
    }
    let live = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (live) {setReduced(value);}
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced) as { remove: () => void } | undefined;
    return (): void => {
      live = false;
      sub?.remove();
    };
  }, []);

  return reduced;
}
