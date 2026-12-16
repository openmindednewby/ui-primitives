import React from 'react';

import { View } from 'react-native';

import { InfoTip } from '../InfoTip/InfoTip';

const GAP = 24;
const SENTENCE = 'A long explanation keeps its whole text: the tip stays inside the screen and scrolls. ';
const LONG_TEXT = SENTENCE.repeat(12);

/** Showcase story: a tip with one line of text, and one whose text is longer than a phone has room for. */
export const InfoTipLongTextShowcase = (): React.ReactElement => (
  <View style={{ gap: GAP }}>
    <InfoTip accessibilityHint="showcase.infoTip.hint" label="showcase.infoTip.short" testID="showcase-info-tip-short" text={SENTENCE} />
    <InfoTip accessibilityHint="showcase.infoTip.hint" label="showcase.infoTip.long" testID="showcase-info-tip-long" text={LONG_TEXT} />
  </View>
);
