import React from 'react';

import { Text, View } from 'react-native';

import { ArrowSize } from '../DisclosureButton/ArrowSize';
import { ExpandArrow } from '../DisclosureButton/ExpandArrow';

/** Showcase story: the expand arrow at every size, closed and open, so the regular default sits beside the large arm. */
export const ExpandArrowSizesShowcase = (): React.ReactElement => (
  <View testID="showcase-expand-arrow-sizes">
    <Text>showcase.expandArrow.regular</Text>
    <ExpandArrow color="currentColor" open={false} />
    <ExpandArrow color="currentColor" open />
    <Text>showcase.expandArrow.large</Text>
    <ExpandArrow color="currentColor" open={false} size={ArrowSize.Large} />
    <ExpandArrow color="currentColor" open size={ArrowSize.Large} />
  </View>
);
