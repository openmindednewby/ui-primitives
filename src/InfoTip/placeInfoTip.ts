import { InfoTipSide } from './InfoTipSide';

const TIP_GAP = 4;
const VIEWPORT_MARGIN = 8;
const TIP_MIN_WIDTH = 220;
const TIP_MAX_WIDTH = 320;
const TIP_MIN_HEIGHT = 88;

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
  maxHeight: number;
  maxWidth: number;
  minWidth: number;
  top?: number;
  bottom?: number;
}

const fitsAbove = (anchor: InfoTipRect, viewport: InfoTipViewport, tipHeight: number): boolean => {
  const roomBelow = viewport.height - (anchor.y + anchor.height);
  return roomBelow < tipHeight + TIP_GAP && anchor.y > roomBelow;
};

const heightIn = (room: number): number => Math.max(TIP_MIN_HEIGHT, room - TIP_GAP - VIEWPORT_MARGIN);

/** Places the tip on the asked side; on Auto under its trigger, above when short of room; always inside the viewport, a longer text scrolls. */
export function placeInfoTip(
  anchor: InfoTipRect,
  viewport: InfoTipViewport,
  tipHeight: number,
  side: InfoTipSide = InfoTipSide.Auto,
): InfoTipPlacement {
  const maxWidth = Math.min(TIP_MAX_WIDTH, viewport.width - 2 * VIEWPORT_MARGIN);
  const minWidth = Math.min(TIP_MIN_WIDTH, maxWidth);
  const left = Math.max(VIEWPORT_MARGIN, Math.min(anchor.x, viewport.width - VIEWPORT_MARGIN - maxWidth));
  const above = side === InfoTipSide.Auto ? fitsAbove(anchor, viewport, tipHeight) : side === InfoTipSide.Top;
  if (above) {
    return { left, maxHeight: heightIn(anchor.y), maxWidth, minWidth, bottom: viewport.height - anchor.y + TIP_GAP };
  }
  const anchorBottom = anchor.y + anchor.height;
  return { left, maxHeight: heightIn(viewport.height - anchorBottom), maxWidth, minWidth, top: anchorBottom + TIP_GAP };
}
