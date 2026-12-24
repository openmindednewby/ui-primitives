/** A themed, circular monogram avatar; with `imageUrl` the photo fills the circle. */
import React, { useMemo } from 'react';

import { Image, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { resolveAvatarColors } from './avatarColor';
import { deriveInitials } from './avatarInitials';

/** Default diameter in px. */
const DEFAULT_SIZE = 40;
/** Initials font size as a fraction of the diameter. */
const INITIALS_FONT_RATIO = 0.4;
/** A circle's radius is half its diameter. */
const RADIUS_DIVISOR = 2;
/** Suffix for the inner image's testID, derived from the component testID. */
const IMAGE_TESTID_SUFFIX = '-image';
const AVATAR_ROLE = 'image' as const;
const IMAGE_RESIZE_MODE = 'cover' as const;
const INITIALS_FONT_WEIGHT = '600' as const;
const EMPTY = '';

/** Opt-in look of the initials circle. */
export interface AvatarLook {
  backgroundColor: string;
  color: string;
  fontWeight?: '600' | '700';
}

export interface AvatarProps {
  /** Full name — derives the initials, the tint, and the accessible label. */
  name: string;
  /** Diameter in px. Default 40. */
  size?: number;
  /** Optional photo; when set it fills the circle (initials stay the fallback). */
  imageUrl?: string;
  /** Fixed colours and weight of the initials instead of the tint picked from the name. */
  look?: AvatarLook;
  /** Test / accessibility hook. */
  testID?: string;
}

export const Avatar = ({
  name,
  size = DEFAULT_SIZE,
  imageUrl,
  look,
  testID,
}: AvatarProps): React.ReactElement => {
  const { theme } = useUi();

  const { backgroundColor, color } = useMemo(
    () => look ?? resolveAvatarColors(name, theme),
    [look, name, theme],
  );
  const fontWeight = look?.fontWeight ?? INITIALS_FONT_WEIGHT;
  const initials = useMemo(() => deriveInitials(name), [name]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          width: size,
          height: size,
          borderRadius: size / RADIUS_DIVISOR,
          backgroundColor,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        },
        image: {
          width: size,
          height: size,
        },
        initials: {
          color,
          fontSize: size * INITIALS_FONT_RATIO,
          fontWeight,
        },
      }),
    [size, backgroundColor, color, fontWeight],
  );

  const resolvedUrl = imageUrl === undefined ? EMPTY : imageUrl;
  const hasImage = resolvedUrl !== EMPTY;
  const imageTestID = testID !== undefined ? `${testID}${IMAGE_TESTID_SUFFIX}` : undefined;

  return (
    <View
      testID={testID}
      accessibilityRole={AVATAR_ROLE}
      accessibilityLabel={name}
      style={styles.container}
    >
      {hasImage ? (
        <Image
          testID={imageTestID}
          source={{ uri: resolvedUrl }}
          style={styles.image}
          resizeMode={IMAGE_RESIZE_MODE}
        />
      ) : (
        <Text style={styles.initials}>{initials}</Text>
      )}
    </View>
  );
};

export default Avatar;
