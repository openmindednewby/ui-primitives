import { screen } from '@testing-library/react';

import * as pkg from '../index';
import { renderWithUi } from '../testing/renderWithUi';
import { NavArrow } from './NavArrow';

describe('NavArrow', () => {
  it('with a colour, draws the right-pointing go-to arrow', () => {
    renderWithUi(<NavArrow color="currentColor" />);

    const arrow = screen.queryByTestId('nav-arrow');

    expect(arrow).not.toBeNull();
  });

  it('with any colour, hides the arrow from assistive tech', () => {
    renderWithUi(<NavArrow color="currentColor" />);

    const hidden = screen.getByTestId('nav-arrow').getAttribute('aria-hidden');

    expect(hidden).toBe('true');
  });

  it('with the package entry point, exports the shared nav arrow', () => {
    const exported = (pkg as Record<string, unknown>).NavArrow;

    expect(exported).toBe(NavArrow);
  });
});
