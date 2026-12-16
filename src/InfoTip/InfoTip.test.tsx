import { act, fireEvent, render, screen } from '@testing-library/react';
import { Platform } from 'react-native';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

import { InfoTip } from './InfoTip';
import { InfoTipSide } from './InfoTipSide';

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
const TIP_TEXT = 'Price changed after they registered.';

function renderTip(children?: React.ReactNode, testID: string | undefined = 'tip'): void {
  render(
    <UiProvider theme={theme} t={t}>
      <div data-testid="outside">outside</div>
      <InfoTip accessibilityHint="Shows the details" content={TIP_TEXT} label="Price details" testID={testID}>
        {children}
      </InfoTip>
    </UiProvider>,
  );
}

const trigger = (): HTMLElement => screen.getByTestId('tip-trigger');
const bubble = (): HTMLElement | null => screen.queryByTestId('tip-bubble');

describe('InfoTip', () => {
  it('with no interaction, shows no tip', () => {
    renderTip();

    const shown = bubble();

    expect(shown).toBeNull();
  });

  it('for a screen reader, says on the trigger whether the tip is open and points at its text', () => {
    renderTip();
    const closed = [trigger().getAttribute('aria-expanded'), trigger().getAttribute('aria-describedby')];

    fireEvent.click(trigger());

    expect(closed).toEqual(['false', null]);
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(trigger()).toHaveAttribute('aria-describedby', bubble()?.id);
  });

  it('on a trigger press, shows the content as a tooltip', () => {
    renderTip();

    fireEvent.click(trigger());

    expect(bubble()).toHaveAttribute('role', 'tooltip');
    expect(screen.getByText(TIP_TEXT)).toBeInTheDocument();
  });

  it('on a second trigger press, hides the tip', () => {
    renderTip();
    fireEvent.click(trigger());

    fireEvent.click(trigger());

    expect(bubble()).toBeNull();
  });

  it('on focus then blur, shows then hides the tip', () => {
    renderTip();
    fireEvent.focus(trigger());
    const shownOnFocus = bubble();

    fireEvent.blur(trigger());

    expect(shownOnFocus).not.toBeNull();
    expect(bubble()).toBeNull();
  });

  it('on Escape while open, hides the tip', () => {
    renderTip();
    fireEvent.click(trigger());

    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    });

    expect(bubble()).toBeNull();
  });

  it('on another key while open, keeps the tip', () => {
    renderTip();
    fireEvent.click(trigger());

    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
    });

    expect(bubble()).not.toBeNull();
  });

  it('on a pointer press outside, hides the tip', () => {
    renderTip();
    fireEvent.click(trigger());

    fireEvent.pointerDown(screen.getByTestId('outside'));

    expect(bubble()).toBeNull();
  });

  it('on a pointer press inside the tip, keeps it open', () => {
    renderTip();
    fireEvent.click(trigger());

    fireEvent.pointerDown(screen.getByText(TIP_TEXT));

    expect(bubble()).not.toBeNull();
  });

  it('on a pointer press on the trigger while open, keeps the tip open', () => {
    renderTip();
    fireEvent.click(trigger());

    fireEvent.pointerDown(trigger());

    expect(bubble()).not.toBeNull();
  });

  it('with children, uses them as the trigger named by the label', () => {
    renderTip(<span>Registered at 25.00</span>);

    const node = trigger();

    expect(node).toHaveTextContent('Registered at 25.00');
    expect(node).toHaveAttribute('aria-label', 'Price details');
  });

  it('with no testID, still opens on press', () => {
    renderTip(undefined, undefined);

    fireEvent.click(screen.getByLabelText('Price details'));

    expect(screen.getByText(TIP_TEXT)).toBeInTheDocument();
  });

  it('when open on web, renders the tip in a fixed layer outside its root so no chart paints over it', () => {
    renderTip();

    fireEvent.click(trigger());

    const shown = bubble() as HTMLElement;
    expect(screen.getByTestId('tip').contains(shown)).toBe(false);
    expect(shown.parentElement).toBe(document.body);
    expect(getComputedStyle(shown).position).toBe('fixed');
  });

  it('when open on web, places the tip from the trigger position', () => {
    renderTip();

    fireEvent.click(trigger());

    const style = getComputedStyle(bubble() as HTMLElement);
    expect(style.left).toBe('8px');
    expect(style.top).toBe('4px');
  });

  it('on a scroll while open, keeps the tip open and placed', () => {
    renderTip();
    fireEvent.click(trigger());

    act(() => {
      document.dispatchEvent(new Event('scroll'));
    });

    expect(getComputedStyle(bubble() as HTMLElement).position).toBe('fixed');
  });

  it('on native, renders the tip inside its root', () => {
    const os = Platform.OS;
    Object.defineProperty(Platform, 'OS', { value: 'ios', configurable: true, writable: true });
    renderTip();

    fireEvent.click(trigger());

    const inside = screen.getByTestId('tip').contains(bubble());
    Object.defineProperty(Platform, 'OS', { value: os, configurable: true, writable: true });
    expect(inside).toBe(true);
  });

  it('with text and title, shows both in the tip', () => {
    render(
      <UiProvider theme={theme} t={t}>
        <InfoTip accessibilityHint="Shows the details" label="Price details" testID="tip" text={TIP_TEXT} title="Price" />
      </UiProvider>,
    );

    fireEvent.click(trigger());

    expect(screen.getByText('Price')).toBeInTheDocument();
    expect(screen.getByText(TIP_TEXT)).toBeInTheDocument();
  });

  it('when open, fills the ring with the primary colour', () => {
    renderTip();
    const closedFill = getComputedStyle(screen.getByTestId('tip-glyph')).backgroundColor;

    fireEvent.click(trigger());

    expect(closedFill).not.toBe('rgb(0, 95, 115)');
    expect(getComputedStyle(screen.getByTestId('tip-glyph')).backgroundColor).toBe('rgb(0, 95, 115)');
  });

  it('with no children, draws the ring in the primary colour', () => {
    renderTip();

    const ring = getComputedStyle(screen.getByTestId('tip-glyph'));

    expect(ring.borderTopColor).toMatch(/0,\s?95,\s?115/);
  });

  it('with side Top on web, places the tip above the trigger', () => {
    render(
      <UiProvider theme={theme} t={t}>
        <InfoTip accessibilityHint="Shows the details" label="Price details" placement={InfoTipSide.Top} testID="tip" text={TIP_TEXT} />
      </UiProvider>,
    );

    fireEvent.click(trigger());

    expect(getComputedStyle(bubble() as HTMLElement).bottom).not.toBe('');
  });

  it('with reduced motion, shows the open tip still at full opacity', () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({ matches: query.includes('reduce'), media: query, addEventListener: () => undefined, removeEventListener: () => undefined })) as unknown as typeof window.matchMedia;
    renderTip();

    fireEvent.click(trigger());

    const opacity = getComputedStyle(screen.getByTestId('tip-motion')).opacity;
    window.matchMedia = original;
    expect(opacity).toBe('1');
  });
});
