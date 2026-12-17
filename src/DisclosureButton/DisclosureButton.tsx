import React, { forwardRef, useState } from 'react';

import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';
import { DEFAULT_CONTROL_LOOK, INTERACTION_LOOK_SPECS, useInteractionWash } from '@dloizides/ui-motion';

import { useReducedMotion } from '../InfoTip/useReducedMotion';
import { ExpandArrow } from './ExpandArrow';
import { useFocusRing } from './useFocusRing';

const RADIUS = 8;
const MIN_TARGET = 44;
const GAP = 6;
const PAD_X = 8;

export interface DisclosureButtonProps {
  expanded: boolean;
  onPress: () => void;
  accessibilityLabel: string;
  accessibilityHint: string;
  children: React.ReactNode;
  opensDialog?: boolean;
  onHoverIn?: () => void;
  onHoverOut?: () => void;
  testID: string;
}

const styles = StyleSheet.create({
  button: { minHeight: MIN_TARGET, minWidth: MIN_TARGET, borderRadius: RADIUS, paddingHorizontal: PAD_X, justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: GAP },
});

/** A control that opens a panel: look D wash, the fleet focus ring and the shared arrow; the wash stays while open. */
export const DisclosureButton = forwardRef<View, DisclosureButtonProps>(
  ({ expanded, onPress, accessibilityLabel, accessibilityHint, children, opensDialog = false, onHoverIn, onHoverOut, testID }, ref) => {
    const { colors } = useUi().theme;
    const wash = useInteractionWash({ tint: colors.text, radius: RADIUS });
    const ring = useFocusRing(RADIUS);
    const reduced = useReducedMotion();
    const [pressed, setPressed] = useState(false);
    const scale = pressed && !reduced ? wash.pressScale : 1;
    const popup = Platform.OS === 'web' && opensDialog ? { 'aria-haspopup': 'dialog' as const } : {};
    const held = { backgroundColor: colors.text, borderRadius: RADIUS, opacity: INTERACTION_LOOK_SPECS[DEFAULT_CONTROL_LOOK].hoverWash };

    return (
      <Pressable
        ref={ref}
        {...popup}
        accessibilityHint={accessibilityHint}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        aria-expanded={expanded}
        style={[styles.button, ring.ringStyle, { transform: [{ scale }] }]}
        testID={testID}
        onBlur={ring.onBlur}
        onFocus={ring.onFocus}
        onHoverIn={() => {
          wash.onHoverIn();
          onHoverIn?.();
        }}
        onHoverOut={() => {
          wash.onHoverOut();
          onHoverOut?.();
        }}
        onPress={onPress}
        onPressIn={() => {
          setPressed(true);
          wash.onPressIn();
        }}
        onPressOut={() => {
          setPressed(false);
          wash.onPressOut();
        }}
      >
        {wash.layer}
        {expanded ? <View pointerEvents="none" style={[StyleSheet.absoluteFill, held]} testID={`${testID}-held`} /> : null}
        <View style={styles.row}>
          {children}
          <ExpandArrow color={colors.textSecondary} open={expanded} />
        </View>
      </Pressable>
    );
  },
);

DisclosureButton.displayName = 'DisclosureButton';
