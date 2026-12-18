import React from 'react';
import { THEME } from '../config/theme';
import { CHARACTERS } from '../config/characters';
import { ProfileIcon } from './ProfileIcon';
import { DancingCat, RollingCat } from './CatSticker';
import type { Message } from '../config/types';

interface ImageMessageProps {
  message: Message;
  viewer: string;
  showProfile: boolean;
  showName: boolean;
}

export const ImageMessage: React.FC<ImageMessageProps> = ({
  message,
  viewer,
  showProfile,
  showName,
}) => {
  const isSentByViewer = message.sender === viewer;
  const char = CHARACTERS[message.sender];
  if (!char) return null;

  const imageWidth = 420;
  const imageHeight = 340;

  const text = message.text || '';
  const isDancing = text.includes('춤') || text.includes('신나');
  const isRolling = text.includes('구르') || text.includes('웃는');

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
          {showProfile && <ProfileIcon characterId={message.sender} />}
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
            width: imageWidth,
            height: imageHeight,
            borderRadius: 20,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#FFFFFF',
          }}
        >
          {isDancing ? (
            <DancingCat />
          ) : isRolling ? (
            <RollingCat />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#F5F5F5',
              }}
            >
              <span
                style={{
                  fontFamily: THEME.fonts.family,
                  fontSize: 28,
                  color: '#999',
                }}
              >
                {text || '이미지'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
