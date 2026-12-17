import React, { useRef } from 'react';

import { act, fireEvent, screen } from '@testing-library/react';
import { Pressable, Text, type View } from 'react-native';

import { Z_INDEX } from '@dloizides/design-tokens';

import { renderWithUi } from '../testing/renderWithUi';
import { Popover } from './Popover';

interface HarnessProps {
  open: boolean;
  onDismiss: () => void;
}

const Harness = ({ open, onDismiss }: HarnessProps): React.ReactElement => {
  const anchorRef = useRef<View>(null);
  return (
    <>
      <div data-testid="outside">outside</div>
      <Pressable ref={anchorRef} accessibilityRole="button" testID="anchor"><Text>Risk 72</Text></Pressable>
      <Popover anchorRef={anchorRef} label="Risk breakdown" open={open} testID="pop" width={360} onDismiss={onDismiss}>
        <Text>Factors</Text>
      </Popover>
    </>
  );
};

describe('Popover', () => {
  it('with open false, renders no panel', () => {
    renderWithUi(<Harness open={false} onDismiss={jest.fn()} />);

    const panel = screen.queryByRole('dialog');

    expect(panel).toBeNull();
  });

  it('with open true, renders a labelled dialog in the page body', () => {
    renderWithUi(<Harness open onDismiss={jest.fn()} />);

    const panel = screen.getByRole('dialog', { name: 'Risk breakdown' });

    expect(panel.parentElement).toBe(document.body);
  });

  it('with open true, paints the shared menu surface on the popover layer', () => {
    renderWithUi(<Harness open onDismiss={jest.fn()} />);

    const style = screen.getByTestId('pop').style;

    expect([style.borderTopLeftRadius, style.borderTopWidth, style.zIndex, style.width]).toEqual(['8px', '1px', String(Z_INDEX.popover), '360px']);
  });

  it('with Escape pressed, dismisses and gives focus back to the anchor', () => {
    const onDismiss = jest.fn();
    renderWithUi(<Harness open onDismiss={onDismiss} />);

    act(() => {
      fireEvent.keyDown(document, { key: 'Escape' });
    });

    expect([onDismiss.mock.calls.length, document.activeElement]).toEqual([1, screen.getByTestId('anchor')]);
  });

  it('with a press outside the panel and the anchor, dismisses', () => {
    const onDismiss = jest.fn();
    renderWithUi(<Harness open onDismiss={onDismiss} />);

    fireEvent.pointerDown(screen.getByTestId('outside'));

    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('with a press inside the panel, keeps it open', () => {
    const onDismiss = jest.fn();
    renderWithUi(<Harness open onDismiss={onDismiss} />);

    fireEvent.pointerDown(screen.getByText('Factors'));

    expect(onDismiss).not.toHaveBeenCalled();
  });
});
