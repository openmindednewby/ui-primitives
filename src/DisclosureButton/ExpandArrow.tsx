import React from 'react';

import { StyleSheet, View } from 'react-native';

import { armFor, arrowDrawing, NUDGE_PX } from './arrowDrawing';
import { ArrowSize } from './ArrowSize';

export interface ExpandArrowProps {
  open: boolean;
  color: string;
  size?: ArrowSize;
}

const styles = StyleSheet.create({
  down: { transform: [{ translateY: -NUDGE_PX }, { rotate: '45deg' }] },
  up: { transform: [{ translateY: NUDGE_PX }, { rotate: '-135deg' }] },
});

/** The one arrow of everything that opens and closes: down when closed, up when open. */
export const ExpandArrow = ({ open, color, size = ArrowSize.Regular }: ExpandArrowProps): React.ReactElement => (
  <View aria-hidden style={arrowDrawing.box} testID={open ? 'expand-arrow-open' : 'expand-arrow-closed'}>
    <View style={[armFor(size), { borderColor: color }, open ? styles.up : styles.down]} testID="expand-arrow-arm" />
  </View>
);
