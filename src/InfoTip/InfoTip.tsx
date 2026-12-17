import React, { useCallback, useId, useRef, useState } from 'react';

import { Platform, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import { createPortal } from 'react-dom';

import { InfoTipBubble } from './InfoTipBubble';
import { InfoTipGlyph } from './InfoTipGlyph';
import { InfoTipSide } from './InfoTipSide';
import { useInfoTipDismiss } from './useInfoTipDismiss';
import { useInfoTipPlacement } from './useInfoTipPlacement';
import { useInfoTipScrollFocus } from './useInfoTipScrollFocus';

const MIN_TARGET_PX = 44;
const BUBBLE_MIN_WIDTH = 220;
const BUBBLE_MAX_WIDTH = 320;
const BUBBLE_Z_INDEX = 20;
const WEB_LAYER_Z_INDEX = 2147483000;
const TRIGGER_SUFFIX = '-trigger';
const GLYPH_SUFFIX = '-glyph';

export interface InfoTipProps {
  label: string;
  accessibilityHint: string;
  text?: string;
  title?: string;
  content?: React.ReactNode;
  placement?: InfoTipSide;
  children?: React.ReactNode;
  testID?: string;
}

interface OpenState {
  pinned: boolean;
  hovered: boolean;
  focused: boolean;
}

const CLOSED: OpenState = { pinned: false, hovered: false, focused: false };
const WEB_LAYER: ViewStyle = { position: 'fixed' as unknown as ViewStyle['position'], zIndex: WEB_LAYER_Z_INDEX };
const UNPLACED: ViewStyle = { opacity: 0, top: 0, left: 0 };

const styles = StyleSheet.create({
  root: { position: 'relative', alignSelf: 'flex-start' },
  trigger: { minWidth: MIN_TARGET_PX, minHeight: MIN_TARGET_PX, justifyContent: 'center', alignItems: 'flex-start' },
  inTree: { position: 'absolute', left: 0, zIndex: BUBBLE_Z_INDEX, minWidth: BUBBLE_MIN_WIDTH, maxWidth: BUBBLE_MAX_WIDTH },
  inTreeBelow: { top: '100%' },
  inTreeAbove: { bottom: '100%' },
});

const suffixed = (testID: string | undefined, suffix: string): string | undefined =>
  testID === undefined ? undefined : `${testID}${suffix}`;

/** A ? ring that shows `text` (or `content`) as a dark tip on hover, keyboard focus or tap. */
export const InfoTip = ({
  label,
  accessibilityHint,
  text,
  title,
  content,
  placement = InfoTipSide.Auto,
  children,
  testID,
}: InfoTipProps): React.ReactElement => {
  const rootRef = useRef<View>(null);
  const bubbleRef = useRef<View>(null);
  const triggerRef = useRef<View>(null);
  const textRef = useRef<View>(null);
  const bubbleId = useId();
  const [state, setState] = useState<OpenState>(CLOSED);
  const open = state.pinned || state.hovered || state.focused;
  const close = useCallback((): void => setState(CLOSED), []);
  useInfoTipDismiss(open, rootRef, bubbleRef, close);
  const placed = useInfoTipPlacement(open, rootRef, bubbleRef, placement);
  const onWeb = Platform.OS === 'web';
  const set = (patch: Partial<OpenState>): void => setState((prev) => ({ ...prev, ...patch }));
  const { onTriggerKey, onTextKey } = useInfoTipScrollFocus(triggerRef, textRef);
  const triggerKeys = onWeb ? { onKeyDown: onTriggerKey } : {};
  const textKeys = onWeb ? { onBlur: (): void => set({ focused: false }), onFocus: (): void => set({ focused: true }), onKeyDown: onTextKey, tabIndex: -1 as const } : {};
  const bubble = (above: boolean, layer: ViewStyle | ViewStyle[]): React.ReactElement => (
    <InfoTipBubble id={bubbleId} ref={bubbleRef} above={above} content={content} layer={layer} testID={testID} text={text} textKeys={textKeys} textRef={textRef} title={title} />
  );
  const nativeAbove = placement === InfoTipSide.Top;

  return (
    <View ref={rootRef} style={styles.root} testID={testID}>
      <Pressable
        ref={triggerRef}
        {...triggerKeys}
        accessibilityHint={accessibilityHint}
        accessibilityLabel={label}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        {...(open ? { 'aria-describedby': bubbleId } : {})}
        style={styles.trigger}
        testID={suffixed(testID, TRIGGER_SUFFIX)}
        onBlur={() => set({ focused: false })}
        onFocus={() => set({ focused: true })}
        onHoverIn={() => set({ hovered: true })}
        onHoverOut={() => set({ hovered: false })}
        onPress={() => setState((prev) => (prev.pinned ? CLOSED : { ...prev, pinned: true }))}
      >
        {children ?? <InfoTipGlyph open={open} testID={suffixed(testID, GLYPH_SUFFIX)} />}
      </Pressable>
      {open && !onWeb ? bubble(nativeAbove, [styles.inTree, nativeAbove ? styles.inTreeAbove : styles.inTreeBelow]) : null}
      {open && onWeb
        ? createPortal(bubble(placed?.bottom !== undefined, [WEB_LAYER, placed ?? UNPLACED]), document.body)
        : null}
    </View>
  );
};
