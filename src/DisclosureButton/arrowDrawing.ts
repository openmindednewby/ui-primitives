import { StyleSheet } from 'react-native';

const BOX_PX = 16;
const STROKE_PX = 2;
const ARM_PX = 7;

export const NUDGE_PX = 2;

export const arrowDrawing = StyleSheet.create({
  box: { width: BOX_PX, height: BOX_PX, alignItems: 'center', justifyContent: 'center' },
  arm: { width: ARM_PX, height: ARM_PX, borderRightWidth: STROKE_PX, borderBottomWidth: STROKE_PX },
});
