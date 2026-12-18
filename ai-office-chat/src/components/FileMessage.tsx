import React from 'react';
import { THEME } from '../config/theme';
import type { Message } from '../config/types';

interface FileMessageProps {
  message: Message;
}

export const FileMessage: React.FC<FileMessageProps> = ({ message }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '16px 40px',
        marginTop: THEME.spacing.groupGap,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(0,0,0,0.06)',
          borderRadius: 20,
          padding: '18px 32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          maxWidth: 700,
        }}
      >
        <span
          style={{
            fontFamily: THEME.fonts.family,
            fontSize: 28,
            color: '#666',
            textAlign: 'center',
          }}
        >
          {message.text}
        </span>
        {message.fileName && (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 12,
              padding: '12px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginTop: 4,
            }}
          >
            <span style={{ fontSize: 28 }}>📄</span>
            <span
              style={{
                fontFamily: THEME.fonts.family,
                fontSize: 28,
                color: THEME.colors.textBody,
                fontWeight: 500,
              }}
            >
              {message.fileName}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
