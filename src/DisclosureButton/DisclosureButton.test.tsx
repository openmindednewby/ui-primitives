import { act, fireEvent, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { renderWithUi } from '../testing/renderWithUi';
import { DisclosureButton } from './DisclosureButton';

function renderButton(expanded: boolean, onPress = jest.fn()): jest.Mock {
  renderWithUi(
    <DisclosureButton accessibilityHint="Shows the breakdown" accessibilityLabel="Risk 72, show breakdown" expanded={expanded} testID="risk" onPress={onPress}>
      <Text>72 High</Text>
    </DisclosureButton>,
  );
  return onPress;
}

describe('DisclosureButton', () => {
  it('with a press, runs its action', () => {
    const onPress = renderButton(false);

    fireEvent.click(screen.getByTestId('risk'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with expanded false, announces collapsed and points the arrow down', () => {
    renderButton(false);

    const state = [screen.getByTestId('risk').getAttribute('aria-expanded'), screen.queryByTestId('expand-arrow-closed') !== null];

    expect(state).toEqual(['false', true]);
  });

  it('with expanded true, announces expanded, points the arrow up and holds the wash', () => {
    renderButton(true);

    const state = [screen.getByTestId('risk').getAttribute('aria-expanded'), screen.queryByTestId('expand-arrow-open') !== null, screen.queryByTestId('risk-held') !== null];

    expect(state).toEqual(['true', true, true]);
  });

  it('with expanded false, holds no wash', () => {
    renderButton(false);

    const held = screen.queryByTestId('risk-held');

    expect(held).toBeNull();
  });

  it('with any state, renders the shared look D wash layer', () => {
    renderButton(false);

    const wash = screen.queryByTestId('interaction-wash');

    expect(wash).not.toBeNull();
  });

  it('with keyboard focus, draws the 2 px focus ring with a 2 px offset', () => {
    renderButton(false);

    act(() => screen.getByTestId('risk').focus());

    expect([screen.getByTestId('risk').style.outlineWidth, screen.getByTestId('risk').style.outlineOffset]).toEqual(['2px', '2px']);
  });

  it('with the focus gone, removes the ring', () => {
    renderButton(false);
    act(() => screen.getByTestId('risk').focus());

    act(() => screen.getByTestId('risk').blur());

    expect(screen.getByTestId('risk').style.outlineWidth).toBe('0px');
  });

  it('with a hover handler, forwards the pointer entering', () => {
    const onHoverIn = jest.fn();
    renderWithUi(
      <DisclosureButton accessibilityHint="h" accessibilityLabel="l" expanded={false} testID="risk" onHoverIn={onHoverIn} onPress={jest.fn()}>
        <Text>72</Text>
      </DisclosureButton>,
    );

    fireEvent.mouseEnter(screen.getByTestId('risk'));

    expect(onHoverIn).toHaveBeenCalledTimes(1);
  });
});
