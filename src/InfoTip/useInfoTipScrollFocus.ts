import type { RefObject } from 'react';

const TAB = 'Tab';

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

/** Tab goes from the trigger into a text that scrolls, and from there on as if the trigger still had focus. */
export function useInfoTipScrollFocus(triggerRef: RefObject<unknown>, textRef: RefObject<unknown>): InfoTipScrollKeys {
  return {
    onTriggerKey: (event) => {
      const text = elementOf(textRef);
      if (event.key !== TAB || event.shiftKey || !scrolls(text)) {return;}
      event.preventDefault();
      text.focus();
    },
    onTextKey: (event) => {
      if (event.key !== TAB) {return;}
      if (event.shiftKey) {event.preventDefault();}
      elementOf(triggerRef)?.focus();
    },
  };
}
