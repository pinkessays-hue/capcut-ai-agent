import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Audio,
  staticFile,
} from 'remotion';
import { THEME, FPS } from '../config/theme';
import { CHARACTERS } from '../config/characters';
import type { Message, Scene } from '../config/types';
import { MessageBubble } from './MessageBubble';
import { ImageMessage } from './ImageMessage';
import { Screenshot } from './Screenshot';
import { FileMessage } from './FileMessage';
import { SystemMessage } from './SystemMessage';
import { TypingIndicator } from './TypingIndicator';

interface ChatRoomProps {
  scene: Scene;
  startFrame: number;
}

function getMessageStartFrames(messages: Message[], fps: number): number[] {
  const frames: number[] = [];
  let currentFrame = 0;
  for (let i = 0; i < messages.length; i++) {
    frames.push(currentFrame);
    const delay = messages[i].delay;
    currentFrame += Math.round(delay * fps);
  }
  return frames;
}

function estimateMessageHeight(msg: Message): number {
  if (msg.type === 'system' && !msg.text) return 0;
  if (msg.type === 'system') return 60;
  if (msg.type === 'file') return 160;
  if (msg.type === 'gif' || msg.type === 'image') return 420;
  if (msg.type === 'screenshot') return 520;
  if (msg.type === 'typing') return 100;
  const textLen = (msg.text || '').length;
  const lines = Math.ceil(textLen / 18) + 1;
  return Math.max(80, lines * 56 + 50);
}

const SOUND_MAP: Record<string, string> = {
  send: 'sounds/send.wav',
  receive: 'sounds/receive.wav',
  image_receive: 'sounds/image_receive.wav',
  file_receive: 'sounds/file_receive.wav',
  impact: 'sounds/impact.wav',
  shock: 'sounds/shock.wav',
  ending: 'sounds/ending.wav',
};

export const ChatRoom: React.FC<ChatRoomProps> = ({ scene, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const msgFrames = getMessageStartFrames(scene.messages, fps);

  const visibleMessages: Array<{
    msg: Message;
    index: number;
    showProfile: boolean;
    showName: boolean;
    localFrame: number;
  }> = [];

  for (let i = 0; i < scene.messages.length; i++) {
    const msgFrame = msgFrames[i];
    if (frame >= msgFrame) {
      const msg = scene.messages[i];
      const prevMsg = i > 0 ? scene.messages[i - 1] : null;
      const showProfile =
        !prevMsg ||
        prevMsg.sender !== msg.sender ||
        prevMsg.type === 'system' ||
        prevMsg.type === 'file';
      const showName = showProfile && msg.sender !== scene.viewer;

      visibleMessages.push({
        msg,
        index: i,
        showProfile,
        showName,
        localFrame: frame - msgFrame,
      });
    }
  }

  let totalHeight = THEME.layout.headerHeight + 20;
  for (const vm of visibleMessages) {
    const h = estimateMessageHeight(vm.msg);
    const gap = vm.showProfile ? THEME.spacing.groupGap : THEME.spacing.messageGap;
    totalHeight += h + gap;
  }
  totalHeight += 40;

  const chatAreaHeight =
    THEME.layout.height - THEME.layout.headerHeight - THEME.layout.inputHeight;
  const scrollOffset = Math.max(0, totalHeight - chatAreaHeight - THEME.layout.headerHeight);

  return (
    <div
      style={{
        width: THEME.layout.width,
        height: THEME.layout.height,
        backgroundColor: THEME.colors.background,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: THEME.fonts.family,
      }}
    >
      {/* Header */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: THEME.layout.headerHeight,
          backgroundColor: THEME.colors.headerBg,
          display: 'flex',
          alignItems: 'flex-end',
          paddingBottom: 20,
          paddingLeft: 32,
          paddingRight: 32,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 36, color: '#fff' }}>{'←'}</span>
          <span
            style={{
              fontFamily: THEME.fonts.family,
              fontSize: THEME.fonts.sizeHeader,
              color: THEME.colors.headerText,
              fontWeight: 600,
            }}
          >
            {scene.roomName}
          </span>
          {scene.roomCount && (
            <span
              style={{
                fontFamily: THEME.fonts.family,
                fontSize: 32,
                color: 'rgba(255,255,255,0.6)',
                fontWeight: 400,
              }}
            >
              {scene.roomCount}
            </span>
          )}
        </div>
      </div>

      {/* Messages area */}
      <div
        style={{
          position: 'absolute',
          top: THEME.layout.headerHeight,
          left: 0,
          right: 0,
          bottom: THEME.layout.inputHeight,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            transform: `translateY(${-scrollOffset}px)`,
            paddingTop: 20,
            paddingBottom: 40,
          }}
        >
          {visibleMessages.map((vm) => {
            const { msg, index, showProfile, showName, localFrame } = vm;

            const enterProgress = spring({
              frame: localFrame,
              fps,
              config: { damping: 20, stiffness: 200, mass: 0.5 },
            });

            const opacity = interpolate(enterProgress, [0, 1], [0, 1]);
            const translateY = interpolate(enterProgress, [0, 1], [30, 0]);

            let emphasis = 1;
            if (msg.emphasis === 'highlight' && localFrame > 5) {
              const pulse = Math.sin(localFrame * 0.3) * 0.03;
              emphasis = 1.0 + pulse;
            }

            if (msg.type === 'system' && !msg.text) return null;

            return (
              <div
                key={msg.id}
                style={{
                  opacity,
                  transform: `translateY(${translateY}px) scale(${emphasis})`,
                }}
              >
                {msg.sound && SOUND_MAP[msg.sound] && (
                  <Sequence from={msgFrames[index]} layout="none">
                    <Audio
                      src={staticFile(SOUND_MAP[msg.sound])}
                      volume={
                        msg.sound === 'impact' || msg.sound === 'shock'
                          ? 0.8
                          : 0.4
                      }
                    />
                  </Sequence>
                )}
                {msg.type === 'text' && (
                  <MessageBubble
                    message={msg}
                    viewer={scene.viewer}
                    showProfile={showProfile}
                    showName={showName}
                  />
                )}
                {(msg.type === 'image' || msg.type === 'gif') && (
                  <ImageMessage
                    message={msg}
                    viewer={scene.viewer}
                    showProfile={showProfile}
                    showName={showName}
                  />
                )}
                {msg.type === 'screenshot' && (
                  <Screenshot
                    message={msg}
                    viewer={scene.viewer}
                    showProfile={showProfile}
                    showName={showName}
                  />
                )}
                {msg.type === 'file' && <FileMessage message={msg} />}
                {msg.type === 'system' && <SystemMessage message={msg} />}
                {msg.type === 'typing' && (
                  <TypingIndicator
                    sender={msg.sender}
                    viewer={scene.viewer}
                    showProfile={showProfile}
                    showName={showName}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Input bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: THEME.layout.inputHeight,
          backgroundColor: THEME.colors.inputBg,
          borderTop: `1px solid ${THEME.colors.inputBorder}`,
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 24,
          paddingRight: 24,
          gap: 16,
        }}
      >
        <span style={{ fontSize: 36 }}>+</span>
        <div
          style={{
            flex: 1,
            height: 76,
            borderRadius: 38,
            backgroundColor: '#F5F5F5',
            border: '1px solid #E0E0E0',
          }}
        />
        <span style={{ fontSize: 36 }}>{'>'}</span>
      </div>

      {/* Watermark */}
      <div
        style={{
          position: 'absolute',
          bottom: THEME.layout.inputHeight + 12,
          left: 24,
          opacity: 0.4,
        }}
      >
        <span
          style={{
            fontFamily: THEME.fonts.family,
            fontSize: 20,
            color: '#666',
          }}
        >
          AI 가상 단톡방
        </span>
      </div>
    </div>
  );
};
