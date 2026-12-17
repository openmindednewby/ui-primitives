import type { ViewStyle } from 'react-native';

const SURFACE_RADIUS = 8;
const SURFACE_BORDER = 1;
const SURFACE_PAD = 12;
const SURFACE_ELEVATION = 8;
const SURFACE_SHADOW = '0px 2px 8px rgba(0, 0, 0, 0.15)';

/** The shared menu surface (corners, border, shadow) of every popover panel, in theme colours. */
export function popoverSurface(colors: { surface: string; border: string }): ViewStyle {
  return {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: SURFACE_RADIUS,
    borderWidth: SURFACE_BORDER,
    boxShadow: SURFACE_SHADOW,
    elevation: SURFACE_ELEVATION,
    padding: SURFACE_PAD,
  } as ViewStyle;
}
