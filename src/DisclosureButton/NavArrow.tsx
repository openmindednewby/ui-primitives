import React from 'react';

import { StyleSheet, View } from 'react-native';

import { arrowDrawing, NUDGE_PX } from './arrowDrawing';

export interface NavArrowProps {
  color: string;
}

const styles = StyleSheet.create({
  right: { transform: [{ translateX: -NUDGE_PX }, { rotate: '-45deg' }] },
});

/** The go-to arrow of a row that opens a page: points right, same stroke and size as ExpandArrow. */
export const NavArrow = ({ color }: NavArrowProps): React.ReactElement => (
  <View aria-hidden style={arrowDrawing.box} testID="nav-arrow">
    <View style={[arrowDrawing.arm, { borderColor: color }, styles.right]} />
  </View>
);
