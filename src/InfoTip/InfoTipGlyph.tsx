import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

const GLYPH_SIZE = 20;
const GLYPH_RADIUS = 10;
const GLYPH_BORDER = 1.5;
const GLYPH_FONT_SIZE = 13;
const GLYPH = '?';
const PRIMARY_SHADE = '500';

export interface InfoTipGlyphProps {
  open: boolean;
  testID?: string;
}

const styles = StyleSheet.create({
  ring: {
    width: GLYPH_SIZE,
    height: GLYPH_SIZE,
    borderRadius: GLYPH_RADIUS,
    borderWidth: GLYPH_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mark: { fontSize: GLYPH_FONT_SIZE, fontWeight: '700' },
});

/** The outline ? ring in the theme primary; it fills with the primary while its tip is open. */
export const InfoTipGlyph = ({ open, testID }: InfoTipGlyphProps): React.ReactElement => {
  const { theme } = useUi();
  const primary = theme.palette.primary[PRIMARY_SHADE] ?? theme.colors.text;
  const ring = { borderColor: primary, backgroundColor: open ? primary : 'transparent' };

  return (
    <View style={[styles.ring, ring]} testID={testID}>
      <Text style={[styles.mark, { color: open ? theme.colors.background : primary }]}>{GLYPH}</Text>
    </View>
  );
};
