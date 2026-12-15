import { useEffect, useRef } from 'react';

import { Animated, Easing } from 'react-native';

const LIFT_PX = 6;
const LIFT_MS = 160;
const EASE_X1 = 0.2;
const EASE_Y1 = 0.8;
const EASE_X2 = 0.2;
const EASE_Y2 = 1;

export interface LiftIn {
  opacity: Animated.Value;
  translateY: Animated.AnimatedInterpolation<number>;
}

/** Fades the tip in while it lifts 6 px; with reduced motion it is shown still. */
export function useLiftIn(reducedMotion: boolean): LiftIn {
  const progress = useRef(new Animated.Value(reducedMotion ? 1 : 0)).current;

  useEffect(() => {
    if (reducedMotion) {
      progress.setValue(1);
      return undefined;
    }
    const run = Animated.timing(progress, {
      toValue: 1,
      duration: LIFT_MS,
      easing: Easing.bezier(EASE_X1, EASE_Y1, EASE_X2, EASE_Y2),
      useNativeDriver: false,
    });
    run.start();
    return (): void => run.stop();
  }, [progress, reducedMotion]);

  return { opacity: progress, translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [LIFT_PX, 0] }) };
}
