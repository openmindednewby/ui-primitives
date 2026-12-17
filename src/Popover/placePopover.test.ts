import { placePopover } from './placePopover';

const VIEWPORT = { width: 1280, height: 800 };

describe('placePopover', () => {
  it('with room below the anchor, opens under it from its left edge', () => {
    const anchor = { x: 100, y: 100, width: 80, height: 44 };

    const placed = placePopover(anchor, VIEWPORT, 360, 300);

    expect(placed).toEqual({ left: 100, top: 148, maxHeight: 644 });
  });

  it('with no room below the anchor, moves up so the panel fits', () => {
    const anchor = { x: 100, y: 700, width: 80, height: 44 };

    const placed = placePopover(anchor, VIEWPORT, 360, 300);

    expect(placed.top).toBe(492);
  });

  it('with the anchor near the right edge, keeps the panel inside the window', () => {
    const anchor = { x: 1200, y: 100, width: 80, height: 44 };

    const placed = placePopover(anchor, VIEWPORT, 360, 300);

    expect(placed.left).toBe(912);
  });

  it('with a panel taller than the window, caps its height to the window', () => {
    const anchor = { x: 8, y: 400, width: 80, height: 44 };

    const placed = placePopover(anchor, { width: 360, height: 640 }, 360, 2000);

    expect(placed).toEqual({ left: 8, top: 8, maxHeight: 624 });
  });
});
