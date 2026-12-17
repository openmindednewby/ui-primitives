import { useCallback, useMemo, useState } from 'react';

import { Platform, type ViewStyle } from 'react-native';

import { focusRingOutline, isFocusVisible, resolveFocusRingColor } from '@dloizides/design-tokens';
import { useUi } from '@dloizides/ui-feedback';

const LIGHT_BRAND_STEP = '300';
const NO_RING = { outlineWidth: 0 } as ViewStyle;

export interface FocusRing {
  ringStyle: ViewStyle;
  onFocus: (event?: unknown) => void;
  onBlur: () => void;
}

/** The fleet focus ring (2 px solid, 2 px offset) on keyboard focus only, web only. */
export function useFocusRing(radius: number): FocusRing {
  const { theme } = useUi();
  const [visible, setVisible] = useState(false);
  const onFocus = useCallback((event?: unknown): void => setVisible(isFocusVisible((event as { target?: unknown } | undefined)?.target)), []);
  const onBlur = useCallback((): void => setVisible(false), []);
  const colors = theme.colors as typeof theme.colors & { focusRing?: string; background?: string };
  const color = resolveFocusRingColor({
    focusRing: colors.focusRing,
    primary: theme.palette.primary['500'],
    primaryLight: theme.palette.primary[LIGHT_BRAND_STEP],
    text: colors.text,
    background: colors.background ?? colors.surface,
  });
  const ringStyle = useMemo((): ViewStyle => {
    if (Platform.OS !== 'web') {return {};}
    return visible ? ({ ...focusRingOutline(color), borderRadius: radius } as ViewStyle) : NO_RING;
  }, [visible, color, radius]);
  return { ringStyle, onFocus, onBlur };
}
