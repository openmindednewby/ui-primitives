import React, { useRef } from 'react';

import { Text, type View } from 'react-native';

import { DisclosureButton } from '../DisclosureButton/DisclosureButton';
import { Popover } from '../Popover/Popover';
import { useHoverPin } from '../Popover/useHoverPin';

const PANEL_WIDTH = 360;

/** Showcase story: hover opens the panel on the shared menu surface, a press pins it, Esc closes it. */
export const PopoverShowcase = (): React.ReactElement => {
  const anchorRef = useRef<View>(null);
  const pin = useHoverPin();
  return (
    <>
      <DisclosureButton ref={anchorRef} opensDialog accessibilityHint="showcase.popover.hint" accessibilityLabel="showcase.popover.label" expanded={pin.open} testID="showcase-popover-trigger" onHoverIn={pin.hoverIn} onHoverOut={pin.hoverOut} onPress={pin.toggle}>
        <Text>showcase.popover.value</Text>
      </DisclosureButton>
      <Popover anchorRef={anchorRef} label="showcase.popover.label" open={pin.open} testID="showcase-popover" width={PANEL_WIDTH} onDismiss={pin.close} onHoverIn={pin.hoverIn} onHoverOut={pin.hoverOut}>
        <Text>showcase.popover.body</Text>
      </Popover>
    </>
  );
};
