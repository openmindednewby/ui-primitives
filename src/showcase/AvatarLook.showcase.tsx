import React from 'react';

import { View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Avatar } from '../Avatar/Avatar';

const GAP = 12;

/** Showcase story: initials tinted from the name, and with fixed colours in bold. */
export const AvatarLookShowcase = (): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View style={{ flexDirection: 'row', gap: GAP }}>
      <Avatar name="Ada Byron" testID="showcase-avatar-tint" />
      <Avatar look={{ backgroundColor: colors.text, color: colors.background, fontWeight: '700' }} name="Ada Byron" testID="showcase-avatar-look" />
    </View>
  );
};
