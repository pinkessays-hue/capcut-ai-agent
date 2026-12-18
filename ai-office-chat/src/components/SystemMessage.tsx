import React from 'react';
import { THEME } from '../config/theme';
import type { Message } from '../config/types';

interface SystemMessageProps {
  message: Message;
}

export const SystemMessage: React.FC<SystemMessageProps> = ({ message }) => {
  if (!message.text) return null;
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '12px 40px',
        marginTop: 12,
      }}
    >
      <span
        style={{
          fontFamily: THEME.fonts.family,
          fontSize: THEME.fonts.sizeTime,
          color: THEME.colors.systemText,
          textAlign: 'center',
        }}
      >
        {message.text}
      </span>
    </div>
  );
};
