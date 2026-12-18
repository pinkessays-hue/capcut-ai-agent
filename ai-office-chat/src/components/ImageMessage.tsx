import React from 'react';
import { THEME } from '../config/theme';
import { CHARACTERS } from '../config/characters';
import { ProfileIcon } from './ProfileIcon';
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

  const isGif = message.type === 'gif';
  const imageWidth = 480;
  const imageHeight = isGif ? 360 : 480;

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
            borderRadius: THEME.spacing.bubbleRadius,
            backgroundColor: isGif ? '#F0F0F0' : '#E8E8E8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {isGif ? (
            <GifPlaceholder text={message.text || ''} />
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
                {message.text || '이미지'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const GifPlaceholder: React.FC<{ text: string }> = ({ text }) => {
  const isHappy = text.includes('춤') || text.includes('신나');
  const isRolling = text.includes('구르') || text.includes('웃는');

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: isHappy ? '#FFF8E1' : '#FFF3E0',
      }}
    >
      <span style={{ fontSize: 100, lineHeight: 1 }}>
        {isHappy ? '🐱' : isRolling ? '😹' : '🐈'}
      </span>
      <span
        style={{
          fontFamily: THEME.fonts.family,
          fontSize: 26,
          color: '#888',
          marginTop: 16,
          textAlign: 'center',
          padding: '0 20px',
        }}
      >
        {text.replace(/[\[\]]/g, '')}
      </span>
    </div>
  );
};
