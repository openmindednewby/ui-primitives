import { screen } from '@testing-library/react';

import * as pkg from '../index';
import { renderWithUi } from '../testing/renderWithUi';
import { ArrowSize } from './ArrowSize';
import { ExpandArrow } from './ExpandArrow';

function drawnArm(): string[] {
  const style = window.getComputedStyle(screen.getByTestId('expand-arrow-arm'));
  return [style.width, style.height, style.borderRightWidth, style.borderBottomWidth];
}

describe('ExpandArrow', () => {
  it('with no size, draws the 7 by 7 arm with a 2 px edge', () => {
    renderWithUi(<ExpandArrow color="currentColor" open={false} />);

    const arm = drawnArm();

    expect(arm).toEqual(['7px', '7px', '2px', '2px']);
  });

  it('with the large size, draws the 8 by 8 arm with a 2 px edge', () => {
    renderWithUi(<ExpandArrow color="currentColor" open={false} size={ArrowSize.Large} />);

    const arm = drawnArm();

    expect(arm).toEqual(['8px', '8px', '2px', '2px']);
  });

  it('with the large size and open, keeps the 8 px arm and points up', () => {
    renderWithUi(<ExpandArrow color="currentColor" open size={ArrowSize.Large} />);

    const state = [screen.queryByTestId('expand-arrow-open') !== null, drawnArm()[0]];

    expect(state).toEqual([true, '8px']);
  });

  it('with the package entry point, exports the arrow size', () => {
    const exported = (pkg as Record<string, unknown>).ArrowSize;

    expect(exported).toBe(ArrowSize);
  });
});
