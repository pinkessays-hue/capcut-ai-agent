import React from 'react';
import { THEME } from '../config/theme';
import { CHARACTERS } from '../config/characters';
import { ProfileIcon } from './ProfileIcon';
import type { Message } from '../config/types';

interface MessageBubbleProps {
  message: Message;
  viewer: string;
  showProfile: boolean;
  showName: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  viewer,
  showProfile,
  showName,
}) => {
  const isSentByViewer = message.sender === viewer;
  const char = CHARACTERS[message.sender];
  if (!char) return null;

  const bubbleColor = isSentByViewer
    ? THEME.colors.bubbleSent
    : THEME.colors.bubbleReceived;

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
          {showProfile && (
            <ProfileIcon characterId={message.sender} />
          )}
        </div>
      )}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: isSentByViewer ? 'flex-end' : 'flex-start',
          maxWidth: THEME.spacing.bubbleMaxWidth,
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
            backgroundColor: bubbleColor,
            borderRadius: THEME.spacing.bubbleRadius,
            paddingLeft: THEME.spacing.bubblePadding.horizontal,
            paddingRight: THEME.spacing.bubblePadding.horizontal,
            paddingTop: THEME.spacing.bubblePadding.vertical,
            paddingBottom: THEME.spacing.bubblePadding.vertical,
            maxWidth: THEME.spacing.bubbleMaxWidth,
          }}
        >
          <span
            style={{
              fontFamily: THEME.fonts.family,
              fontSize: THEME.fonts.sizeBody,
              color: THEME.colors.textBody,
              lineHeight: 1.5,
              wordBreak: 'keep-all',
              overflowWrap: 'break-word',
              whiteSpace: 'pre-wrap',
            }}
          >
            {message.text}
          </span>
        </div>
      </div>
    </div>
  );
};
