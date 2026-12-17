import React, { useCallback, useRef } from 'react';

import { Modal, Platform, Pressable, ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { createPortal } from 'react-dom';

import { Z_INDEX } from '@dloizides/design-tokens';
import { useUi } from '@dloizides/ui-feedback';

import { useInfoTipDismiss } from '../InfoTip/useInfoTipDismiss';
import { popoverSurface } from './popoverSurface';
import { usePopoverPlacement } from './usePopoverPlacement';

export interface PopoverProps {
  open: boolean;
  anchorRef: React.RefObject<View | null>;
  label: string;
  width: number;
  onDismiss: () => void;
  onHoverIn?: () => void;
  onHoverOut?: () => void;
  children: React.ReactNode;
  testID?: string;
}

const NATIVE_TOP = 64;
const NATIVE_EDGE = 8;
const WEB_LAYER: ViewStyle = { position: 'fixed' as unknown as ViewStyle['position'], zIndex: Z_INDEX.popover };
const UNPLACED: ViewStyle = { opacity: 0, top: 0, left: 0 };

const styles = StyleSheet.create({
  nativePanel: { position: 'absolute', top: NATIVE_TOP, left: NATIVE_EDGE, right: NATIVE_EDGE },
});

const focusOf = (ref: React.RefObject<unknown>): void => (ref.current as { focus?: () => void } | null)?.focus?.();

/** A panel on the shared menu surface by its anchor; Esc or an outside press closes it and refocuses the anchor. */
export const Popover = ({ open, anchorRef, label, width, onDismiss, onHoverIn, onHoverOut, children, testID }: PopoverProps): React.ReactElement | null => {
  const { theme } = useUi();
  const panelRef = useRef<View>(null);
  const dismiss = useCallback((): void => {
    onDismiss();
    focusOf(anchorRef);
  }, [onDismiss, anchorRef]);
  useInfoTipDismiss(open, anchorRef, panelRef, dismiss);
  const placed = usePopoverPlacement(open, anchorRef, panelRef, width);
  if (!open) {return null;}
  const surface = popoverSurface(theme.colors);
  if (Platform.OS !== 'web') {
    return (
      <Modal transparent visible animationType="none" onRequestClose={dismiss}>
        <Pressable accessible={false} style={StyleSheet.absoluteFill} onPress={dismiss} />
        <View accessibilityLabel={label} style={[surface, styles.nativePanel]} testID={testID}>
          <ScrollView>{children}</ScrollView>
        </View>
      </Modal>
    );
  }
  const panel = (
    <View
      ref={panelRef}
      aria-label={label}
      role="dialog"
      style={[surface, WEB_LAYER, { width }, placed ?? UNPLACED]}
      testID={testID}
      {...{ onPointerEnter: onHoverIn, onPointerLeave: onHoverOut }}
    >
      <ScrollView>{children}</ScrollView>
    </View>
  );
  return createPortal(panel, document.body);
};
