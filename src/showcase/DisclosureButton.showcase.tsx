import React, { useState } from 'react';

import { Text } from 'react-native';

import { DisclosureButton } from '../DisclosureButton/DisclosureButton';

/** Showcase story: a value that opens a panel, closed and open, with the look D wash and the shared arrow. */
export const DisclosureButtonShowcase = (): React.ReactElement => {
  const [expanded, setExpanded] = useState(false);
  return (
    <DisclosureButton accessibilityHint="showcase.disclosure.hint" accessibilityLabel="showcase.disclosure.label" expanded={expanded} testID="showcase-disclosure" onPress={() => setExpanded((prev) => !prev)}>
      <Text>showcase.disclosure.value</Text>
    </DisclosureButton>
  );
};
