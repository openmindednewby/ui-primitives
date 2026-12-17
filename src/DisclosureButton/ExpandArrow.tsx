import React from 'react';

import { StyleSheet, View } from 'react-native';

const BOX_PX = 16;
const STROKE_PX = 2;
const ARM_PX = 7;
const NUDGE_PX = 2;

export interface ExpandArrowProps {
  open: boolean;
  color: string;
}

const styles = StyleSheet.create({
  box: { width: BOX_PX, height: BOX_PX, alignItems: 'center', justifyContent: 'center' },
  arm: { width: ARM_PX, height: ARM_PX, borderRightWidth: STROKE_PX, borderBottomWidth: STROKE_PX },
  down: { transform: [{ translateY: -NUDGE_PX }, { rotate: '45deg' }] },
  up: { transform: [{ translateY: NUDGE_PX }, { rotate: '-135deg' }] },
});

/** The one arrow of everything that opens and closes: down when closed, up when open. */
export const ExpandArrow = ({ open, color }: ExpandArrowProps): React.ReactElement => (
  <View aria-hidden style={styles.box} testID={open ? 'expand-arrow-open' : 'expand-arrow-closed'}>
    <View style={[styles.arm, { borderColor: color }, open ? styles.up : styles.down]} />
  </View>
);
