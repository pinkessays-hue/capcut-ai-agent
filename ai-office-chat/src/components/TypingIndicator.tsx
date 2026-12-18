import React from 'react';
import { useCurrentFrame } from 'remotion';
import { THEME } from '../config/theme';
import { CHARACTERS } from '../config/characters';
import { ProfileIcon } from './ProfileIcon';

interface TypingIndicatorProps {
  sender: string;
  viewer: string;
  showProfile: boolean;
  showName: boolean;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  sender,
  viewer,
  showProfile,
  showName,
}) => {
  const frame = useCurrentFrame();
  const isSentByViewer = sender === viewer;
  const char = CHARACTERS[sender];
  if (!char) return null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: isSentByViewer ? 'flex-end' : 'flex-start',
        paddingLeft: isSentByViewer ? 120 : THEME.spacing.messagePadding,
        paddingRight: isSentByViewer ? THEME.spacing.messagePadding : 120,
        marginTop: showProfile ? THEME.spacing.groupGap : THEME.spacing.messageGap,
      }}
    >
      {!isSentByViewer && (
        <div style={{ width: THEME.spacing.profileSize + 16, flexShrink: 0 }}>
          {showProfile && <ProfileIcon characterId={sender} />}
        </div>
      )}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: isSentByViewer ? 'flex-end' : 'flex-start',
        }}
      >
        {!isSentByViewer && showName && (
          <span
            style={{
              fontFamily: THEME.fonts.family,
              fontSize: THEME.fonts.sizeProfile,
              color: THEME.colors.textProfile,
              fontWeight: 600,
              marginBottom: 8,
              marginLeft: 4,
            }}
          >
            {char.displayName}
          </span>
        )}
        <div
          style={{
            backgroundColor: THEME.colors.bubbleReceived,
            borderRadius: THEME.spacing.bubbleRadius,
            padding: '18px 28px',
            display: 'flex',
            gap: 10,
            alignItems: 'center',
          }}
        >
          {[0, 1, 2].map((i) => {
            const bounce = Math.sin(((frame * 4 + i * 8) * Math.PI) / 30);
            return (
              <div
                key={i}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: '#CCCCCC',
                  transform: `translateY(${bounce * -4}px)`,
                  opacity: 0.5 + bounce * 0.3,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
