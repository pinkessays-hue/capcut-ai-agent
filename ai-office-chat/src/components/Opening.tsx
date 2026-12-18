import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { THEME } from '../config/theme';
import type { Opening as OpeningType } from '../config/types';

interface OpeningProps {
  opening: OpeningType;
}

export const Opening: React.FC<OpeningProps> = ({ opening }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = spring({
    frame,
    fps,
    config: { damping: 30, stiffness: 100, mass: 1 },
  });

  const fadeOutStart = Math.round(opening.durationSeconds * fps - fps * 0.5);
  const fadeOut = interpolate(
    frame,
    [fadeOutStart, fadeOutStart + Math.round(fps * 0.5)],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = Math.min(fadeIn, fadeOut);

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
        gap: 24,
        opacity,
      }}
    >
      {opening.lines.map((line, i) => {
        const lineDelay = i * 8;
        const lineSpring = spring({
          frame: frame - lineDelay,
          fps,
          config: { damping: 25, stiffness: 120, mass: 0.8 },
        });
        const y = interpolate(lineSpring, [0, 1], [40, 0]);

        return (
          <div
            key={i}
            style={{
              opacity: lineSpring,
              transform: `translateY(${y}px)`,
            }}
          >
            <span
              style={{
                fontFamily: THEME.fonts.family,
                fontSize: THEME.fonts.sizeOpening,
                fontWeight: 700,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: 1.4,
              }}
            >
              {line}
            </span>
          </div>
        );
      })}
    </div>
  );
};
