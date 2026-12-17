import React from 'react';

import { Text, View } from 'react-native';

import { Tooltip } from '../Tooltip/Tooltip';
import { TooltipOpenOn } from '../Tooltip/TooltipOpenOn';

/** Showcase story: the look A tip on a plain value, and a full-width tap-to-open tip as a disabled action uses it. */
export const TooltipShowcase = (): React.ReactElement => (
  <View>
    <Tooltip testID="showcase-tooltip" text="showcase.tooltip.text" title="showcase.tooltip.title">
      <Text>showcase.tooltip.child</Text>
    </Tooltip>
    <Tooltip openOn={TooltipOpenOn.Press} style={{ alignSelf: 'stretch' }} testID="showcase-tooltip-stretch" text="showcase.tooltip.text">
      <Text>showcase.tooltip.stretchChild</Text>
    </Tooltip>
  </View>
);
