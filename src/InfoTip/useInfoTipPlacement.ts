import { useLayoutEffect, useState, type RefObject } from 'react';

import { Platform } from 'react-native';

import type { InfoTipSide } from './InfoTipSide';
import { placeInfoTip, type InfoTipPlacement } from './placeInfoTip';

const rectOf = (ref: RefObject<unknown>): DOMRect => (ref.current as HTMLElement).getBoundingClientRect();

/** Web only: the open tip's viewport placement from its trigger, kept in place on scroll and resize. */
export function useInfoTipPlacement(
  open: boolean,
  anchorRef: RefObject<unknown>,
  bubbleRef: RefObject<unknown>,
  side: InfoTipSide,
): InfoTipPlacement | null {
  const [placement, setPlacement] = useState<InfoTipPlacement | null>(null);

  useLayoutEffect(() => {
    if (!open || Platform.OS !== 'web') {return undefined;}
    const place = (): void => {
      const viewport = { width: window.innerWidth, height: window.innerHeight };
      setPlacement(placeInfoTip(rectOf(anchorRef), viewport, rectOf(bubbleRef).height, side));
    };
    place();
    document.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return (): void => {
      document.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
      setPlacement(null);
    };
  }, [open, anchorRef, bubbleRef, side]);

  return placement;
}
