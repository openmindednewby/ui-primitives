import type { RefObject } from 'react';

const TAB = 'Tab';
const ESCAPE = 'Escape';

interface TabEvent {
  key: string;
  shiftKey: boolean;
  preventDefault: () => void;
}

const elementOf = (ref: RefObject<unknown>): HTMLElement | null => ref.current as HTMLElement | null;

const scrolls = (box: HTMLElement | null): box is HTMLElement => box !== null && box.scrollHeight > box.clientHeight;

export interface InfoTipScrollKeys {
  onTriggerKey: (event: TabEvent) => void;
  onTextKey: (event: TabEvent) => void;
}

/** Tab goes from the trigger into a text that scrolls; Tab and Escape in the text give the trigger its focus back. */
export function useInfoTipScrollFocus(triggerRef: RefObject<unknown>, textRef: RefObject<unknown>): InfoTipScrollKeys {
  return {
    onTriggerKey: (event): void => {
      const text = elementOf(textRef);
      if (event.key !== TAB || event.shiftKey || !scrolls(text)) {return;}
      event.preventDefault();
      text.focus();
    },
    onTextKey: (event): void => {
      if (event.key !== TAB && event.key !== ESCAPE) {return;}
      if (event.key === TAB && event.shiftKey) {event.preventDefault();}
      elementOf(triggerRef)?.focus();
    },
  };
}
