const TIP_GAP = 4;
const VIEWPORT_MARGIN = 8;
const TIP_MIN_WIDTH = 220;
const TIP_MAX_WIDTH = 320;

export interface InfoTipRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface InfoTipViewport {
  width: number;
  height: number;
}

export interface InfoTipPlacement {
  left: number;
  maxWidth: number;
  minWidth: number;
  top?: number;
  bottom?: number;
}

/** Places the tip under its trigger, above it when the room below is too short, always inside the viewport width. */
export function placeInfoTip(anchor: InfoTipRect, viewport: InfoTipViewport, tipHeight: number): InfoTipPlacement {
  const maxWidth = Math.min(TIP_MAX_WIDTH, viewport.width - 2 * VIEWPORT_MARGIN);
  const minWidth = Math.min(TIP_MIN_WIDTH, maxWidth);
  const left = Math.max(VIEWPORT_MARGIN, Math.min(anchor.x, viewport.width - VIEWPORT_MARGIN - maxWidth));
  const anchorBottom = anchor.y + anchor.height;
  const roomBelow = viewport.height - anchorBottom;
  if (roomBelow < tipHeight + TIP_GAP && anchor.y > roomBelow) {
    return { left, maxWidth, minWidth, bottom: viewport.height - anchor.y + TIP_GAP };
  }
  return { left, maxWidth, minWidth, top: anchorBottom + TIP_GAP };
}
