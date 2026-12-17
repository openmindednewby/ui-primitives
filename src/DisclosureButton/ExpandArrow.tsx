import React from 'react';

import { StyleSheet, View } from 'react-native';

import { arrowDrawing, NUDGE_PX } from './arrowDrawing';

export interface ExpandArrowProps {
  open: boolean;
  color: string;
}

const styles = StyleSheet.create({
  down: { transform: [{ translateY: -NUDGE_PX }, { rotate: '45deg' }] },
  up: { transform: [{ translateY: NUDGE_PX }, { rotate: '-135deg' }] },
});

/** The one arrow of everything that opens and closes: down when closed, up when open. */
export const ExpandArrow = ({ open, color }: ExpandArrowProps): React.ReactElement => (
  <View aria-hidden style={arrowDrawing.box} testID={open ? 'expand-arrow-open' : 'expand-arrow-closed'}>
    <View style={[arrowDrawing.arm, { borderColor: color }, open ? styles.up : styles.down]} />
  </View>
);
