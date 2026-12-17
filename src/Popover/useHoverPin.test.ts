import { act, renderHook } from '@testing-library/react';

import { HOVER_CLOSE_DELAY_MS, useHoverPin } from './useHoverPin';

describe('useHoverPin', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('with the pointer entering, opens without pinning', () => {
    const { result } = renderHook(() => useHoverPin());

    act(() => result.current.hoverIn());

    expect(result.current).toMatchObject({ open: true, pinned: false });
  });

  it('with the pointer leaving, closes after the close delay', () => {
    const { result } = renderHook(() => useHoverPin());
    act(() => result.current.hoverIn());
    act(() => result.current.hoverOut());

    act(() => jest.advanceTimersByTime(HOVER_CLOSE_DELAY_MS));

    expect(result.current.open).toBe(false);
  });

  it('with the pointer coming back inside the delay, stays open', () => {
    const { result } = renderHook(() => useHoverPin());
    act(() => result.current.hoverIn());
    act(() => result.current.hoverOut());

    act(() => {
      result.current.hoverIn();
      jest.advanceTimersByTime(HOVER_CLOSE_DELAY_MS);
    });

    expect(result.current.open).toBe(true);
  });

  it('with a press after a hover, pins the panel open when the pointer leaves', () => {
    const { result } = renderHook(() => useHoverPin());
    act(() => result.current.hoverIn());
    act(() => result.current.toggle());

    act(() => {
      result.current.hoverOut();
      jest.advanceTimersByTime(HOVER_CLOSE_DELAY_MS);
    });

    expect(result.current).toMatchObject({ open: true, pinned: true });
  });

  it('with a second press, unpins and closes', () => {
    const { result } = renderHook(() => useHoverPin());
    act(() => result.current.toggle());

    act(() => result.current.toggle());

    expect(result.current.open).toBe(false);
  });

  it('with close called while pinned and hovered, closes', () => {
    const { result } = renderHook(() => useHoverPin());
    act(() => {
      result.current.hoverIn();
      result.current.toggle();
    });

    act(() => result.current.close());

    expect(result.current).toMatchObject({ open: false, pinned: false });
  });
});
