import { useCallback, type RefObject } from 'react';

import type { InfoTipSide } from './InfoTipSide';
import { placeInfoTip, type InfoTipPlacement } from './placeInfoTip';
import { useAnchoredPlacement } from './useAnchoredPlacement';

/** Web only: the open tip's viewport placement from its trigger, kept in place on scroll and resize. */
export function useInfoTipPlacement(
  open: boolean,
  anchorRef: RefObject<unknown>,
  bubbleRef: RefObject<unknown>,
  side: InfoTipSide,
): InfoTipPlacement | null {
  const place = useCallback((anchor: DOMRect, viewport: { width: number; height: number }, height: number) => placeInfoTip(anchor, viewport, height, side), [side]);
  return useAnchoredPlacement(open, anchorRef, bubbleRef, place);
}
