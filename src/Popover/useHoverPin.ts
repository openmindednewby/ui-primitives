import { useCallback, useEffect, useRef, useState } from 'react';

export const HOVER_CLOSE_DELAY_MS = 120;

export interface HoverPin {
  open: boolean;
  pinned: boolean;
  hoverIn: () => void;
  hoverOut: () => void;
  toggle: () => void;
  close: () => void;
}

/** Hover opens, a press pins, leaving closes after a short delay unless pinned. */
export function useHoverPin(closeDelayMs: number = HOVER_CLOSE_DELAY_MS): HoverPin {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancel = useCallback((): void => {
    if (timer.current !== null) {clearTimeout(timer.current);}
    timer.current = null;
  }, []);
  useEffect(() => cancel, [cancel]);
  const hoverIn = useCallback((): void => {
    cancel();
    setHovered(true);
  }, [cancel]);
  const hoverOut = useCallback((): void => {
    cancel();
    timer.current = setTimeout(() => setHovered(false), closeDelayMs);
  }, [cancel, closeDelayMs]);
  const toggle = useCallback((): void => setPinned((prev) => !prev), []);
  const close = useCallback((): void => {
    cancel();
    setHovered(false);
    setPinned(false);
  }, [cancel]);
  return { open: pinned || hovered, pinned, hoverIn, hoverOut, toggle, close };
}
