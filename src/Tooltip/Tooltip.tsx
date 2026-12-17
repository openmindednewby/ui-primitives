import React, { useCallback, useId, useRef, useState } from 'react';

import { Platform, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import { createPortal } from 'react-dom';

import { InfoTipBubble } from '../InfoTip/InfoTipBubble';
import { InfoTipSide } from '../InfoTip/InfoTipSide';
import { useInfoTipDismiss } from '../InfoTip/useInfoTipDismiss';
import { useInfoTipPlacement } from '../InfoTip/useInfoTipPlacement';

const BUBBLE_MIN_WIDTH = 220;
const BUBBLE_MAX_WIDTH = 320;
const BUBBLE_Z_INDEX = 20;
const WEB_LAYER_Z_INDEX = 2147483000;

export interface TooltipProps {
  text: string;
  title?: string;
  placement?: InfoTipSide;
  children: React.ReactNode;
  testID?: string;
}

interface TipState {
  pinned: boolean;
  hovered: boolean;
  focused: boolean;
}

const CLOSED: TipState = { pinned: false, hovered: false, focused: false };
const NO_KEYS = {};
const WEB_LAYER: ViewStyle = { position: 'fixed' as unknown as ViewStyle['position'], zIndex: WEB_LAYER_Z_INDEX };
const UNPLACED: ViewStyle = { opacity: 0, top: 0, left: 0 };

const styles = StyleSheet.create({
  root: { position: 'relative', alignSelf: 'flex-start' },
  inTree: { position: 'absolute', left: 0, top: '100%', zIndex: BUBBLE_Z_INDEX, minWidth: BUBBLE_MIN_WIDTH, maxWidth: BUBBLE_MAX_WIDTH },
});

/** Puts the look A tip on any child: on hover or keyboard focus (web), on long press (native). */
export const Tooltip = ({ text, title, placement = InfoTipSide.Auto, children, testID }: TooltipProps): React.ReactElement => {
  const rootRef = useRef<View>(null);
  const bubbleRef = useRef<View>(null);
  const textRef = useRef<View>(null);
  const bubbleId = useId();
  const [state, setState] = useState<TipState>(CLOSED);
  const open = state.pinned || state.hovered || state.focused;
  const close = useCallback((): void => setState(CLOSED), []);
  useInfoTipDismiss(open, rootRef, bubbleRef, close);
  const placed = useInfoTipPlacement(open, rootRef, bubbleRef, placement);
  const onWeb = Platform.OS === 'web';
  const set = (patch: Partial<TipState>): void => setState((prev) => ({ ...prev, ...patch }));
  const webHandlers = onWeb
    ? {
        onBlur: (): void => set({ focused: false }),
        onFocus: (): void => set({ focused: true }),
        onPointerEnter: (): void => set({ hovered: true }),
        onPointerLeave: (): void => set({ hovered: false }),
      }
    : {};
  const bubble = (above: boolean, layer: ViewStyle | ViewStyle[]): React.ReactElement => (
    <InfoTipBubble id={bubbleId} ref={bubbleRef} above={above} layer={layer} testID={testID} text={text} textKeys={NO_KEYS} textRef={textRef} title={title} />
  );

  return (
    <View ref={rootRef} style={styles.root} testID={testID} {...webHandlers} {...(open ? { 'aria-describedby': bubbleId } : {})}>
      {onWeb ? children : <Pressable accessible={false} onLongPress={() => setState((prev) => ({ ...prev, pinned: !prev.pinned }))}>{children}</Pressable>}
      {open && !onWeb ? bubble(false, styles.inTree) : null}
      {open && onWeb ? createPortal(bubble(placed?.bottom !== undefined, [WEB_LAYER, placed ?? UNPLACED]), document.body) : null}
    </View>
  );
};
