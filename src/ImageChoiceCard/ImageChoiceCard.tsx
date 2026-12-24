import React, { useMemo } from 'react';

import { Image, Pressable, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

const MIN_TARGET_PX = 44;
const IMAGE_ASPECT_RATIO = 16 / 9;
const CARD_RADIUS = 10;
const IMAGE_RADIUS = 6;
const BORDER_WIDTH = 1;
const SELECTED_BORDER_WIDTH = 2;
const GAP = 8;
const HALF_GAP = 4;
const PADDING = 8;
const TITLE_SIZE = 15;
const BODY_SIZE = 13;
const BODY_LINE_HEIGHT = 18;
const TITLE_WEIGHT = '700' as const;
const IMAGE_RESIZE_MODE = 'cover' as const;
const PRIMARY_SHADE = '500';
const FULL = '100%';

export interface ImageChoiceCardLink {
  label: string;
  hint: string;
  onPress: () => void;
}

export interface ImageChoiceCardProps {
  title: string;
  description?: string;
  selected: boolean;
  onSelect: () => void;
  selectHint: string;
  imageUrl?: string;
  imageFallback?: React.ReactNode;
  link?: ImageChoiceCardLink;
  disabled?: boolean;
  testID?: string;
}

function childTestId(testID: string | undefined, suffix: string): string | undefined {
  return testID !== undefined ? `${testID}-${suffix}` : undefined;
}

/** A radio-style choice card: picture slot, title, description and an optional link action. */
export const ImageChoiceCard = ({
  title,
  description,
  selected,
  onSelect,
  selectHint,
  imageUrl,
  imageFallback,
  link,
  disabled = false,
  testID,
}: ImageChoiceCardProps): React.ReactElement => {
  const { theme } = useUi();
  const primary = theme.palette.primary[PRIMARY_SHADE] ?? theme.colors.text;
  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: { backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border },
        description: { color: theme.colors.textSecondary },
        image: { backgroundColor: theme.colors.surface },
        link: { color: primary },
        selected: { borderColor: primary, borderWidth: SELECTED_BORDER_WIDTH },
        title: { color: theme.colors.text },
      }),
    [theme.colors, primary],
  );
  const hasImage = imageUrl !== undefined && imageUrl !== '';
  const hasDescription = description !== undefined && description !== '';

  return (
    <View style={[base.card, styles.card, selected && styles.selected]} testID={testID}>
      <Pressable
        accessibilityHint={selectHint}
        accessibilityLabel={title}
        accessibilityRole="radio"
        accessibilityState={{ checked: selected, disabled }}
        disabled={disabled}
        onPress={onSelect}
        style={base.pick}
        testID={childTestId(testID, 'select')}
      >
        <View style={[base.image, styles.image]}>
          {hasImage ? (
            <Image
              accessibilityIgnoresInvertColors
              resizeMode={IMAGE_RESIZE_MODE}
              source={{ uri: imageUrl }}
              style={base.fill}
              testID={childTestId(testID, 'image')}
            />
          ) : (
            imageFallback
          )}
        </View>
        <Text style={[base.title, styles.title]}>{title}</Text>
        {hasDescription ? <Text style={[base.description, styles.description]}>{description}</Text> : null}
      </Pressable>
      {link !== undefined ? (
        <Pressable
          accessibilityHint={link.hint}
          accessibilityLabel={link.label}
          accessibilityRole="link"
          onPress={link.onPress}
          style={base.link}
          testID={childTestId(testID, 'link')}
        >
          <Text style={[base.linkText, styles.link]}>{link.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const base = StyleSheet.create({
  card: { borderRadius: CARD_RADIUS, borderWidth: BORDER_WIDTH, padding: PADDING },
  description: { fontSize: BODY_SIZE, lineHeight: BODY_LINE_HEIGHT },
  fill: { height: FULL, width: FULL },
  image: {
    aspectRatio: IMAGE_ASPECT_RATIO,
    borderRadius: IMAGE_RADIUS,
    marginBottom: GAP,
    overflow: 'hidden',
    width: FULL,
  },
  link: { justifyContent: 'center', minHeight: MIN_TARGET_PX },
  linkText: { fontSize: BODY_SIZE, fontWeight: TITLE_WEIGHT },
  pick: { minHeight: MIN_TARGET_PX },
  title: { fontSize: TITLE_SIZE, fontWeight: TITLE_WEIGHT, marginBottom: HALF_GAP },
});
