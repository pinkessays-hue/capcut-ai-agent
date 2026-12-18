import React from 'react';
import { THEME } from '../config/theme';
import { ProfileIcon } from './ProfileIcon';
import type { Message } from '../config/types';

interface ScreenshotProps {
  message: Message;
  viewer: string;
  showProfile: boolean;
  showName: boolean;
}

export const Screenshot: React.FC<ScreenshotProps> = ({
  message,
  viewer,
  showProfile,
  showName,
}) => {
  const isSentByViewer = message.sender === viewer;
  const char = { displayName: message.sender === 'chatgpt' ? 'ChatGPT' : message.sender };

  const lines = (message.text || '').split('\n');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: isSentByViewer ? 'flex-end' : 'flex-start',
        paddingLeft: isSentByViewer ? 80 : THEME.spacing.messagePadding,
        paddingRight: isSentByViewer ? THEME.spacing.messagePadding : 80,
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
            width: 560,
            borderRadius: THEME.spacing.bubbleRadius,
            overflow: 'hidden',
            border: '2px solid #E0E0E0',
          }}
        >
          {/* Screenshot header */}
          <div
            style={{
              backgroundColor: '#F8F8F8',
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              borderBottom: '1px solid #E8E8E8',
            }}
          >
            <ProfileIcon characterId="eunchae" size={48} />
            <span
              style={{
                fontFamily: THEME.fonts.family,
                fontSize: 28,
                fontWeight: 600,
                color: THEME.colors.textBody,
              }}
            >
              고은채
            </span>
          </div>
          {/* Screenshot body — 고은채의 메시지 */}
          <div
            style={{
              backgroundColor: '#B2C7D9',
              padding: '20px 16px',
            }}
          >
            {lines.map((line, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  marginTop: i > 0 ? 6 : 0,
                }}
              >
                <div
                  style={{
                    backgroundColor: THEME.colors.bubbleSent,
                    borderRadius: 14,
                    padding: '12px 20px',
                    maxWidth: 440,
                  }}
                >
                  <span
                    style={{
                      fontFamily: THEME.fonts.family,
                      fontSize: 32,
                      color: THEME.colors.textBody,
                      lineHeight: 1.5,
                      wordBreak: 'keep-all',
                      overflowWrap: 'break-word',
                    }}
                  >
                    {line}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
