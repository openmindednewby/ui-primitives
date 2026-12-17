import React from 'react';

import { Text, View } from 'react-native';

import { ExpandArrow } from '../DisclosureButton/ExpandArrow';
import { NavArrow } from '../DisclosureButton/NavArrow';

/** Showcase story: the go-to arrow of a row that opens a page, beside the expand arrow it shares its drawing with. */
export const NavArrowShowcase = (): React.ReactElement => (
  <View testID="showcase-nav-arrow">
    <Text>showcase.navArrow.label</Text>
    <NavArrow color="currentColor" />
    <ExpandArrow color="currentColor" open={false} />
  </View>
);
