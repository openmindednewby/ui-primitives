import { render, screen } from '@testing-library/react';

import { UiProvider, useUi } from '@dloizides/ui-feedback';

import { Avatar } from './Avatar';
import type { AvatarLook } from './Avatar';
import { resolveAvatarColors } from './avatarColor';

const Expected = (): React.ReactElement => {
  const { theme } = useUi();
  const { backgroundColor, color } = resolveAvatarColors('Andri N.', theme);
  return <span data-testid="expected" style={{ backgroundColor, color, fontWeight: 600 }} />;
};
const paintOf = (box: HTMLElement, text: HTMLElement): string[] => [getComputedStyle(box).backgroundColor, getComputedStyle(text).color, getComputedStyle(text).fontWeight];
const avatarPaint = (look?: AvatarLook): string[] => {
  render(<><Avatar look={look} name="Andri N." testID="avatar" /><Expected /></>);
  return paintOf(screen.getByTestId('avatar'), screen.getByText('AN'));
};

describe('Avatar look', () => {
  it('with no look, keeps the tint and ink picked from the name', () => {
    const paint = avatarPaint();

    const expected = screen.getByTestId('expected');

    expect(paint).toEqual(paintOf(expected, expected));
  });

  it('with a look, draws the given colours and weight', () => {
    const look: AvatarLook = { backgroundColor: 'rgb(1, 2, 3)', color: 'rgb(4, 5, 6)', fontWeight: '700' };

    const paint = avatarPaint(look);

    expect(paint).toEqual(['rgb(1, 2, 3)', 'rgb(4, 5, 6)', '700']);
  });

  it('with a text font in the theme, draws the initials in it', () => {
    const Themed = (): React.ReactElement => {
      const { t, theme } = useUi();
      return <UiProvider t={t} theme={{ ...theme, ...{ typography: { textFont: 'Theme Font' } } }}><Avatar name="Andri N." /></UiProvider>;
    };
    render(<Themed />);

    const font = getComputedStyle(screen.getByText('AN')).fontFamily;

    expect(font).toContain('Theme Font');
  });
});
