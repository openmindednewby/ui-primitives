import { InfoTipSide } from './InfoTipSide';
import { placeInfoTip } from './placeInfoTip';

const PHONE = { width: 360, height: 640 };
const DESKTOP = { width: 1280, height: 800 };

describe('placeInfoTip', () => {
  it('with room below, places the tip under the trigger', () => {
    const anchor = { x: 40, y: 100, width: 44, height: 44 };

    const placement = placeInfoTip(anchor, DESKTOP, 120);

    expect(placement).toEqual({ left: 40, top: 148, maxHeight: 644, maxWidth: 320, minWidth: 220 });
  });

  it('with too little room below and more above, flips the tip above the trigger', () => {
    const anchor = { x: 40, y: 680, width: 44, height: 44 };

    const placement = placeInfoTip(anchor, DESKTOP, 120);

    expect(placement).toEqual({ left: 40, bottom: 124, maxHeight: 668, maxWidth: 320, minWidth: 220 });
  });

  it('with too little room on both sides but more below, keeps the tip under the trigger', () => {
    const anchor = { x: 40, y: 60, width: 44, height: 44 };

    const placement = placeInfoTip(anchor, { width: 1280, height: 200 }, 180);

    expect(placement.top).toBe(108);
  });

  it('with a trigger near the right edge of a phone, keeps the tip inside the viewport', () => {
    const anchor = { x: 330, y: 100, width: 44, height: 44 };

    const placement = placeInfoTip(anchor, PHONE, 120);

    expect(placement.left + placement.maxWidth).toBeLessThanOrEqual(PHONE.width - 8);
    expect(placement.left).toBe(32);
  });

  it('with a viewport narrower than the tip, shrinks both widths to fit', () => {
    const anchor = { x: 0, y: 100, width: 44, height: 44 };

    const placement = placeInfoTip(anchor, { width: 200, height: 640 }, 120);

    expect(placement).toEqual({ left: 8, top: 148, maxHeight: 484, maxWidth: 184, minWidth: 184 });
  });

  it('with a text longer than a phone has room for, caps the tip to the larger side', () => {
    const anchor = { x: 40, y: 300, width: 44, height: 44 };

    const placement = placeInfoTip(anchor, PHONE, 500);

    expect([placement.bottom, placement.maxHeight]).toEqual([344, 288]);
  });

  it('with side Top and room below, places the tip above the trigger', () => {
    const anchor = { x: 40, y: 300, width: 44, height: 44 };

    const placement = placeInfoTip(anchor, DESKTOP, 120, InfoTipSide.Top);

    expect(placement).toEqual({ left: 40, bottom: 504, maxHeight: 288, maxWidth: 320, minWidth: 220 });
  });

  it('with side Bottom and no room below, keeps the tip under the trigger', () => {
    const anchor = { x: 40, y: 680, width: 44, height: 44 };

    const placement = placeInfoTip(anchor, DESKTOP, 120, InfoTipSide.Bottom);

    expect(placement.top).toBe(728);
  });
});
