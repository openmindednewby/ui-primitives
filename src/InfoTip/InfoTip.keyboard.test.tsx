import { fireEvent, render, screen } from '@testing-library/react';

import { InfoTip } from './InfoTip';

const ROOM = 100;

function withTextHeight(height: number): void {
  jest.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(ROOM);
  jest.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(height);
}

function openByKeyboard(): { trigger: HTMLElement; text: HTMLElement } {
  render(<InfoTip accessibilityHint="Shows the details" label="Price details" testID="tip" text="A long text." />);
  const trigger = screen.getByTestId('tip-trigger');
  fireEvent.focus(trigger);
  trigger.focus();
  return { trigger, text: screen.getByTestId('tip-text') };
}

afterEach(() => {
  jest.restoreAllMocks();
});

describe('InfoTip with a keyboard', () => {
  it('with a text that scrolls, Tab moves focus into it and the tip stays open', () => {
    withTextHeight(ROOM * 2);
    const { trigger, text } = openByKeyboard();

    fireEvent.keyDown(trigger, { key: 'Tab' });

    expect([document.activeElement === text, screen.queryByTestId('tip-bubble') !== null]).toEqual([true, true]);
  });

  it('with a text that fits, leaves Tab to the browser', () => {
    withTextHeight(ROOM);
    const { trigger } = openByKeyboard();

    const untouched = fireEvent.keyDown(trigger, { key: 'Tab' });

    expect([untouched, document.activeElement === trigger]).toEqual([true, true]);
  });

  it.each([
    ['Tab', false, true],
    ['Shift and Tab', true, false],
  ])('with %s in the text, goes back to the trigger and lets only a forward Tab move on', (_name, shiftKey, movesOn) => {
    withTextHeight(ROOM * 2);
    const { trigger, text } = openByKeyboard();
    fireEvent.keyDown(trigger, { key: 'Tab' });

    const untouched = fireEvent.keyDown(text, { key: 'Tab', shiftKey });

    expect([document.activeElement === trigger, untouched]).toEqual([true, movesOn]);
  });

  it('with Escape in the text, closes and gives focus back to the trigger', () => {
    withTextHeight(ROOM * 2);
    const { trigger, text } = openByKeyboard();
    fireEvent.keyDown(trigger, { key: 'Tab' });

    fireEvent.keyDown(text, { key: 'Escape' });

    expect([screen.queryByTestId('tip-bubble'), document.activeElement === trigger]).toEqual([null, true]);
  });
});
