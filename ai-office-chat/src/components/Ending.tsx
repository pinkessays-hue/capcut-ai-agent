import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring, Audio, staticFile } from 'remotion';
import { THEME } from '../config/theme';
import type { Ending as EndingType } from '../config/types';

interface EndingProps {
  ending: EndingType;
}

export const Ending: React.FC<EndingProps> = ({ ending }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, Math.round(fps * 0.5)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: THEME.layout.width,
        height: THEME.layout.height,
        backgroundColor: '#1A1A1A',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
        opacity: fadeIn,
      }}
    >
      <Audio src={staticFile('sounds/ending.wav')} volume={0.5} />
      {ending.credits.map((credit, i) => {
        const delay = i * 12;
        const creditSpring = spring({
          frame: frame - delay,
          fps,
          config: { damping: 25, stiffness: 100, mass: 0.8 },
        });

        const isLastLine = i === ending.credits.length - 1;

        return (
          <div
            key={i}
            style={{
              opacity: creditSpring,
              transform: `translateY(${interpolate(creditSpring, [0, 1], [20, 0])}px)`,
            }}
          >
            <span
              style={{
                fontFamily: THEME.fonts.family,
                fontSize: isLastLine ? 32 : 44,
                fontWeight: isLastLine ? 400 : 600,
                color: isLastLine ? 'rgba(255,255,255,0.6)' : '#FFFFFF',
                textAlign: 'center',
                lineHeight: 1.6,
              }}
            >
              {credit}
            </span>
          </div>
        );
      })}
    </div>
  );
};
