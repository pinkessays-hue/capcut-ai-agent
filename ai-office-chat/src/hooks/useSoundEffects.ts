import { Audio, staticFile } from 'remotion';
import React from 'react';
import type { SoundType } from '../config/types';

const SOUND_MAP: Record<string, string> = {
  send: 'sounds/send.wav',
  receive: 'sounds/receive.wav',
  image_receive: 'sounds/image_receive.wav',
  file_receive: 'sounds/file_receive.wav',
  impact: 'sounds/impact.wav',
  shock: 'sounds/shock.wav',
  ending: 'sounds/ending.wav',
};

export function SoundEffect({
  type,
  frame,
}: {
  type: SoundType;
  frame: number;
}) {
  if (!type || type === 'silence' || !SOUND_MAP[type]) return null;
  return React.createElement(Audio, {
    src: staticFile(SOUND_MAP[type]),
    startFrom: 0,
    volume: type === 'impact' || type === 'shock' ? 0.8 : 0.5,
  });
}
