import { fireEvent, render, screen } from '@testing-library/react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { ImageChoiceCard, type ImageChoiceCardProps } from './ImageChoiceCard';

const theme: UiTheme = {
  colors: {
    background: '#ffffff',
    surface: '#eeeeee',
    surfaceElevated: '#ffffff',
    text: '#111111',
    textSecondary: '#666666',
    border: '#cccccc',
  },
  palette: { primary: { '500': '#005f73' }, secondary: { '500': '#94d2bd' }, accent: { '500': '#ee9b00' } },
  semantic: {
    error: { '500': '#ae2012' },
    success: { '500': '#0a9396' },
    warning: { '500': '#ca6702' },
    info: { '500': '#0077b6' },
  },
};

const t: UiValue['t'] = (key) => key;

function renderCard(props: Partial<ImageChoiceCardProps> = {}): void {
  render(
    <UiProvider theme={theme} t={t}>
      <ImageChoiceCard
        onSelect={jest.fn()}
        selected={false}
        selectHint="Picks this template"
        testID="card"
        title="Classic"
        {...props}
      />
    </UiProvider>,
  );
}

describe('ImageChoiceCard', () => {
  it('with the card pressed, calls onSelect once', () => {
    const onSelect = jest.fn();
    renderCard({ onSelect });

    fireEvent.click(screen.getByTestId('card-select'));

    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('with the link pressed, calls the link action and not onSelect', () => {
    const onSelect = jest.fn();
    const onPress = jest.fn();
    renderCard({ onSelect, link: { label: 'See live demo', hint: 'Opens the demo', onPress } });

    fireEvent.click(screen.getByTestId('card-link'));

    expect({ link: onPress.mock.calls.length, select: onSelect.mock.calls.length }).toEqual({ link: 1, select: 0 });
  });

  it('with no image url, renders the fallback slot and no image', () => {
    renderCard({ imageFallback: <span data-testid="fallback" /> });

    const fallback = screen.queryByTestId('fallback');

    expect({ fallback: fallback !== null, image: screen.queryByTestId('card-image') }).toEqual({ fallback: true, image: null });
  });

  it('with an image url, renders the image and not the fallback', () => {
    renderCard({ imageUrl: 'https://example.test/a.png', imageFallback: <span data-testid="fallback" /> });

    const image = screen.queryByTestId('card-image');

    expect({ image: image !== null, fallback: screen.queryByTestId('fallback') }).toEqual({ image: true, fallback: null });
  });

  it('with disabled set, does not call onSelect', () => {
    const onSelect = jest.fn();
    renderCard({ onSelect, disabled: true });

    fireEvent.click(screen.getByTestId('card-select'));

    expect(onSelect).not.toHaveBeenCalled();
  });
});
