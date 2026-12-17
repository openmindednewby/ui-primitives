import { useLayoutEffect, useState, type RefObject } from 'react';

import { Platform } from 'react-native';

import { placePopover, type PopoverPlacement } from './placePopover';

const rectOf = (ref: RefObject<unknown>): DOMRect => (ref.current as HTMLElement).getBoundingClientRect();

/** Web only: the open panel's window placement from its anchor, kept in place on scroll and resize. */
export function usePopoverPlacement(open: boolean, anchorRef: RefObject<unknown>, panelRef: RefObject<unknown>, width: number): PopoverPlacement | null {
  const [placement, setPlacement] = useState<PopoverPlacement | null>(null);

  useLayoutEffect(() => {
    if (!open || Platform.OS !== 'web') {return undefined;}
    const place = (): void => {
      const viewport = { width: window.innerWidth, height: window.innerHeight };
      setPlacement(placePopover(rectOf(anchorRef), viewport, width, rectOf(panelRef).height));
    };
    place();
    document.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return (): void => {
      document.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
      setPlacement(null);
    };
  }, [open, anchorRef, panelRef, width]);

  return placement;
}
