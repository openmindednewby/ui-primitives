import { StyleSheet } from 'react-native';

import { ArrowSize } from './ArrowSize';

const BOX_PX = 16;
const STROKE_PX = 2;
const ARM_PX = 7;
const LARGE_ARM_PX = 8;

export const NUDGE_PX = 2;

export const arrowDrawing = StyleSheet.create({
  box: { width: BOX_PX, height: BOX_PX, alignItems: 'center', justifyContent: 'center' },
  arm: { width: ARM_PX, height: ARM_PX, borderRightWidth: STROKE_PX, borderBottomWidth: STROKE_PX },
  largeArm: { width: LARGE_ARM_PX, height: LARGE_ARM_PX, borderRightWidth: STROKE_PX, borderBottomWidth: STROKE_PX },
});

/** The arm style that draws the chevron at the given size. */
export const armFor = (size: ArrowSize): typeof arrowDrawing.arm => (size === ArrowSize.Large ? arrowDrawing.largeArm : arrowDrawing.arm);
