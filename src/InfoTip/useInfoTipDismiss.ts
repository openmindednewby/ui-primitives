import { useEffect, type RefObject } from 'react';

import { Platform } from 'react-native';

const ESCAPE_KEY = 'Escape';

const isInside = (ref: RefObject<unknown>, target: Node): boolean => (ref.current as Node | null)?.contains(target) === true;

/** Closes an open tip on Escape or on a pointer press outside `rootRef` and `bubbleRef` (web only). */
export function useInfoTipDismiss(
  open: boolean,
  rootRef: RefObject<unknown>,
  bubbleRef: RefObject<unknown>,
  onDismiss: () => void,
): void {
  useEffect(() => {
    if (!open || Platform.OS !== 'web' || typeof document === 'undefined') {return undefined;}
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === ESCAPE_KEY) {onDismiss();}
    };
    const onPointer = (event: Event): void => {
      const target = event.target as Node;
      if (isInside(rootRef, target) || isInside(bubbleRef, target)) {return;}
      onDismiss();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return (): void => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, rootRef, bubbleRef, onDismiss]);
}
