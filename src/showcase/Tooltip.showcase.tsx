import React from 'react';

import { Text } from 'react-native';

import { Tooltip } from '../Tooltip/Tooltip';

/** Showcase story: the look A tip on a plain value, as a truncated id or a disabled action uses it. */
export const TooltipShowcase = (): React.ReactElement => (
  <Tooltip testID="showcase-tooltip" text="showcase.tooltip.text" title="showcase.tooltip.title">
    <Text>showcase.tooltip.child</Text>
  </Tooltip>
);
