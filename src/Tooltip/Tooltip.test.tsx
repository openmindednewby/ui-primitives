import { act, fireEvent, screen } from '@testing-library/react';
import { Platform } from 'react-native';

import { renderWithUi } from '../testing/renderWithUi';
import { Tooltip } from './Tooltip';
import { TooltipOpenOn } from './TooltipOpenOn';

const TIP_TEXT = 'Copy the full id';

function renderTooltip(): void {
  renderWithUi(
    <>
      <div data-testid="outside">outside</div>
      <Tooltip testID="tip" text={TIP_TEXT}>
        <button type="button">abc-123</button>
      </Tooltip>
    </>,
  );
}

const bubble = (): HTMLElement | null => screen.queryByTestId('tip-bubble');

function setOs(os: string): void {
  Object.defineProperty(Platform, 'OS', { value: os, configurable: true, writable: true });
}

function tapOnNative(openOn?: TooltipOpenOn): boolean {
  const os = Platform.OS;
  setOs('ios');
  renderWithUi(<Tooltip openOn={openOn} testID="tip" text={TIP_TEXT}><span>x</span></Tooltip>);
  fireEvent.click(screen.getByText('x'));
  const shown = bubble() !== null;
  setOs(os);
  return shown;
}

describe('Tooltip', () => {
  it('with no interaction, shows no tip', () => {
    renderTooltip();

    const shown = bubble();

    expect(shown).toBeNull();
  });

  it('with the pointer over the child, shows the look A tip with its text', () => {
    renderTooltip();

    fireEvent.pointerEnter(screen.getByTestId('tip'));

    expect(screen.getByRole('tooltip')).toHaveTextContent(TIP_TEXT);
  });

  it('with the pointer leaving the child, hides the tip', () => {
    renderTooltip();
    fireEvent.pointerEnter(screen.getByTestId('tip'));

    fireEvent.pointerLeave(screen.getByTestId('tip'));

    expect(bubble()).toBeNull();
  });

  it('with keyboard focus on the child, shows the tip and describes the child by it', () => {
    renderTooltip();

    fireEvent.focus(screen.getByRole('button'));

    expect(screen.getByTestId('tip')).toHaveAttribute('aria-describedby', screen.getByRole('tooltip').id);
  });

  it('with the child blurred, hides the tip', () => {
    renderTooltip();
    fireEvent.focus(screen.getByRole('button'));

    fireEvent.blur(screen.getByRole('button'));

    expect(bubble()).toBeNull();
  });

  it('with Escape pressed while open, hides the tip', () => {
    renderTooltip();
    fireEvent.pointerEnter(screen.getByTestId('tip'));

    act(() => {
      fireEvent.keyDown(document, { key: 'Escape' });
    });

    expect(bubble()).toBeNull();
  });

  it('with a title, shows the title above the text', () => {
    renderWithUi(<Tooltip testID="tip" text={TIP_TEXT} title="Case id"><span>x</span></Tooltip>);

    fireEvent.pointerEnter(screen.getByTestId('tip'));

    expect(screen.getByRole('tooltip')).toHaveTextContent(`Case id${TIP_TEXT}`);
  });

  it('with a style, applies it after the root style so the caller can stretch the wrapper', () => {
    renderWithUi(<Tooltip style={{ alignSelf: 'stretch' }} testID="tip" text={TIP_TEXT}><span>x</span></Tooltip>);

    const root = screen.getByTestId('tip');

    expect(getComputedStyle(root).alignSelf).toBe('stretch');
  });

  it('on native with open on press, opens the tip on a tap', () => {
    const shown = tapOnNative(TooltipOpenOn.Press);

    expect(shown).toBe(true);
  });

  it('on native with the default open on, keeps the tip closed on a tap', () => {
    const shown = tapOnNative();

    expect(shown).toBe(false);
  });
});
