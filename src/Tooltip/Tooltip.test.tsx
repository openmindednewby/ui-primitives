import { act, fireEvent, screen } from '@testing-library/react';

import { renderWithUi } from '../testing/renderWithUi';
import { Tooltip } from './Tooltip';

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
});
