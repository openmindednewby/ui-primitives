import React, { useCallback, useMemo, useRef, useState } from 'react';

import { Platform, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { createPortal } from 'react-dom';

import { useUi } from '@dloizides/ui-feedback';

import { useInfoTipDismiss } from './useInfoTipDismiss';
import { useInfoTipPlacement } from './useInfoTipPlacement';

const MIN_TARGET_PX = 44;
const GLYPH_SIZE = 20;
const GLYPH_RADIUS = 10;
const GLYPH_FONT_SIZE = 13;
const BUBBLE_MIN_WIDTH = 220;
const BUBBLE_MAX_WIDTH = 320;
const BUBBLE_RADIUS = 12;
const BUBBLE_PADDING = 12;
const BUBBLE_Z_INDEX = 20;
const WEB_LAYER_Z_INDEX = 2147483000;
const BUBBLE_SHADOW_RADIUS = 12;
const BUBBLE_SHADOW_OFFSET_Y = 4;
const BUBBLE_SHADOW_OPACITY = 0.16;
const GLYPH = 'i';
const BUBBLE_SUFFIX = '-bubble';
const TRIGGER_SUFFIX = '-trigger';

export interface InfoTipProps {
  label: string;
  accessibilityHint: string;
  content: React.ReactNode;
  children?: React.ReactNode;
  testID?: string;
}

interface OpenState {
  pinned: boolean;
  hovered: boolean;
  focused: boolean;
}

const CLOSED: OpenState = { pinned: false, hovered: false, focused: false };
const WEB_LAYER: ViewStyle = { position: 'fixed' as unknown as ViewStyle['position'], zIndex: WEB_LAYER_Z_INDEX };
const UNPLACED: ViewStyle = { opacity: 0, top: 0, left: 0 };

const styles = StyleSheet.create({
  root: { position: 'relative', alignSelf: 'flex-start' },
  trigger: { minWidth: MIN_TARGET_PX, minHeight: MIN_TARGET_PX, justifyContent: 'center', alignItems: 'flex-start' },
  glyph: {
    width: GLYPH_SIZE,
    height: GLYPH_SIZE,
    borderRadius: GLYPH_RADIUS,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyphText: { fontSize: GLYPH_FONT_SIZE, fontWeight: '700' },
  inTree: { position: 'absolute', top: '100%', left: 0, zIndex: BUBBLE_Z_INDEX, minWidth: BUBBLE_MIN_WIDTH, maxWidth: BUBBLE_MAX_WIDTH },
  bubble: {
    padding: BUBBLE_PADDING,
    borderRadius: BUBBLE_RADIUS,
    borderWidth: 1,
    shadowOffset: { width: 0, height: BUBBLE_SHADOW_OFFSET_Y },
    shadowRadius: BUBBLE_SHADOW_RADIUS,
    shadowOpacity: BUBBLE_SHADOW_OPACITY,
  },
});

const suffixed = (testID: string | undefined, suffix: string): string | undefined =>
  testID === undefined ? undefined : `${testID}${suffix}`;

/** A trigger that shows `content` as a tooltip on hover, focus or press. */
export const InfoTip = ({ label, accessibilityHint, content, children, testID }: InfoTipProps): React.ReactElement => {
  const { theme } = useUi();
  const rootRef = useRef<View>(null);
  const bubbleRef = useRef<View>(null);
  const [state, setState] = useState<OpenState>(CLOSED);
  const open = state.pinned || state.hovered || state.focused;
  const close = useCallback((): void => setState(CLOSED), []);
  useInfoTipDismiss(open, rootRef, bubbleRef, close);
  const placement = useInfoTipPlacement(open, rootRef, bubbleRef);
  const onWeb = Platform.OS === 'web';

  const colors = useMemo(
    () => ({
      bubble: { backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border, shadowColor: theme.colors.text },
      glyph: { borderColor: theme.colors.text },
      glyphText: { color: theme.colors.text },
    }),
    [theme.colors],
  );
  const set = (patch: Partial<OpenState>): void => setState((prev) => ({ ...prev, ...patch }));
  const bubble = (layer: ViewStyle | ViewStyle[]): React.ReactElement => (
    <View ref={bubbleRef} role="tooltip" style={[styles.bubble, colors.bubble, layer]} testID={suffixed(testID, BUBBLE_SUFFIX)}>
      {content}
    </View>
  );

  return (
    <View ref={rootRef} style={styles.root} testID={testID}>
      <Pressable
        accessibilityHint={accessibilityHint}
        accessibilityLabel={label}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={styles.trigger}
        testID={suffixed(testID, TRIGGER_SUFFIX)}
        onBlur={() => set({ focused: false })}
        onFocus={() => set({ focused: true })}
        onHoverIn={() => set({ hovered: true })}
        onHoverOut={() => set({ hovered: false })}
        onPress={() => setState((prev) => (prev.pinned ? CLOSED : { ...prev, pinned: true }))}
      >
        {children ?? (
          <View style={[styles.glyph, colors.glyph]}>
            <Text style={[styles.glyphText, colors.glyphText]}>{GLYPH}</Text>
          </View>
        )}
      </Pressable>
      {open && !onWeb ? bubble(styles.inTree) : null}
      {open && onWeb ? createPortal(bubble([WEB_LAYER, placement ?? UNPLACED]), document.body) : null}
    </View>
  );
};
