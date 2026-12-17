const EDGE_GAP = 8;
const MIN_ROOM_BELOW = 240;

export interface PopoverAnchor {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PopoverPlacement {
  left: number;
  top: number;
  maxHeight: number;
}

const clamp = (value: number, low: number, high: number): number => Math.max(low, Math.min(value, high));

/** Opens below the anchor from its left edge; moves up when short of room; height capped to the window. */
export function placePopover(anchor: PopoverAnchor, viewport: { width: number; height: number }, width: number, contentHeight = 0): PopoverPlacement {
  const left = clamp(anchor.x, EDGE_GAP, Math.max(EDGE_GAP, viewport.width - width - EDGE_GAP));
  const needed = Math.max(MIN_ROOM_BELOW, Math.min(contentHeight, viewport.height - EDGE_GAP * 2));
  const below = anchor.y + anchor.height + EDGE_GAP / 2;
  const top = below + needed + EDGE_GAP <= viewport.height ? below : Math.max(EDGE_GAP, viewport.height - needed - EDGE_GAP);
  return { left, top, maxHeight: Math.max(0, viewport.height - top - EDGE_GAP) };
}
