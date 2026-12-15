import React, { forwardRef } from 'react';

import { Animated, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { useLiftIn } from './useLiftIn';
import { useReducedMotion } from './useReducedMotion';

const BUBBLE_RADIUS = 8;
const BUBBLE_PAD_X = 12;
const BUBBLE_PAD_Y = 10;
const CARET_SIZE = 10;
const CARET_INSET = 5;
const CARET_OFFSET = -4;
const CARET_ROTATION = '45deg';
const TEXT_SIZE = 13;
const TEXT_LINE = 18;
const TITLE_GAP = 2;

export interface InfoTipBubbleProps {
  above: boolean;
  layer: ViewStyle | ViewStyle[];
  title?: string;
  text?: string;
  content?: React.ReactNode;
  testID?: string;
}

const styles = StyleSheet.create({
  bubble: { paddingHorizontal: BUBBLE_PAD_X, paddingVertical: BUBBLE_PAD_Y, borderRadius: BUBBLE_RADIUS },
  caret: { position: 'absolute', left: CARET_INSET, width: CARET_SIZE, height: CARET_SIZE, transform: [{ rotate: CARET_ROTATION }] },
  caretTop: { top: CARET_OFFSET },
  caretBottom: { bottom: CARET_OFFSET },
  title: { fontSize: TEXT_SIZE, lineHeight: TEXT_LINE, fontWeight: '700', marginBottom: TITLE_GAP },
  text: { fontSize: TEXT_SIZE, lineHeight: TEXT_LINE },
});

const suffixed = (testID: string | undefined, suffix: string): string | undefined =>
  testID === undefined ? undefined : `${testID}${suffix}`;

/** The dark ink tip with a caret that fades in and lifts 6 px (still with reduced motion). */
export const InfoTipBubble = forwardRef<View, InfoTipBubbleProps>(({ above, layer, title, text, content, testID }, ref) => {
  const { theme } = useUi();
  const lift = useLiftIn(useReducedMotion());
  const ink = { backgroundColor: theme.colors.text };
  const onInk = { color: theme.colors.background };

  return (
    <View ref={ref} role="tooltip" style={layer} testID={suffixed(testID, '-bubble')}>
      <Animated.View
        style={{ opacity: lift.opacity, transform: [{ translateY: lift.translateY }] }}
        testID={suffixed(testID, '-motion')}
      >
        <View style={[styles.caret, ink, above ? styles.caretBottom : styles.caretTop]} />
        <View style={[styles.bubble, ink]}>
          {title !== undefined && title !== '' ? <Text style={[styles.title, onInk]}>{title}</Text> : null}
          {text !== undefined && text !== '' ? <Text style={[styles.text, onInk]}>{text}</Text> : null}
          {content}
        </View>
      </Animated.View>
    </View>
  );
});

InfoTipBubble.displayName = 'InfoTipBubble';
