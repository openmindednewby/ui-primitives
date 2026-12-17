import { useCallback, type RefObject } from 'react';

import { useAnchoredPlacement } from '../InfoTip/useAnchoredPlacement';
import { placePopover, type PopoverPlacement } from './placePopover';

/** Web only: the open panel's window placement from its anchor, kept in place on scroll and resize. */
export function usePopoverPlacement(open: boolean, anchorRef: RefObject<unknown>, panelRef: RefObject<unknown>, width: number): PopoverPlacement | null {
  const place = useCallback((anchor: DOMRect, viewport: { width: number; height: number }, height: number) => placePopover(anchor, viewport, width, height), [width]);
  return useAnchoredPlacement(open, anchorRef, panelRef, place);
}
