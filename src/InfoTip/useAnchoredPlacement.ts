import { useLayoutEffect, useState, type RefObject } from 'react';

import { Platform } from 'react-native';

export interface AnchoredViewport {
  width: number;
  height: number;
}

export type PlaceAnchored<T> = (anchor: DOMRect, viewport: AnchoredViewport, layerHeight: number) => T;

const rectOf = (ref: RefObject<unknown>): DOMRect => (ref.current as HTMLElement).getBoundingClientRect();

/** Web only: an open layer's window placement from its anchor, kept in place on scroll and resize. */
export function useAnchoredPlacement<T>(open: boolean, anchorRef: RefObject<unknown>, layerRef: RefObject<unknown>, place: PlaceAnchored<T>): T | null {
  const [placement, setPlacement] = useState<T | null>(null);

  useLayoutEffect(() => {
    if (!open || Platform.OS !== 'web') {return undefined;}
    const update = (): void => {
      setPlacement(place(rectOf(anchorRef), { width: window.innerWidth, height: window.innerHeight }, rectOf(layerRef).height));
    };
    update();
    document.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return (): void => {
      document.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
      setPlacement(null);
    };
  }, [open, anchorRef, layerRef, place]);

  return placement;
}
