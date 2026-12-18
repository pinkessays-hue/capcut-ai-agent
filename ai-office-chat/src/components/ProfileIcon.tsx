import React from 'react';
import { CHARACTERS } from '../config/characters';
import { THEME } from '../config/theme';

export const ProfileIcon: React.FC<{ characterId: string; size?: number }> = ({
  characterId,
  size = THEME.spacing.profileSize,
}) => {
  const char = CHARACTERS[characterId];
  if (!char) return null;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: THEME.spacing.profileRadius,
        backgroundColor: char.profileBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      <span
        style={{
          fontFamily: THEME.fonts.family,
          fontSize: size * 0.45,
          fontWeight: 700,
          color: char.profileText,
          lineHeight: 1,
        }}
      >
        {char.profileEmoji}
      </span>
    </div>
  );
};
