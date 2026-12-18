import React from 'react';
import { useCurrentFrame } from 'remotion';

export const DancingCat: React.FC = () => {
  const frame = useCurrentFrame();
  const bounce = Math.sin(frame * 0.25) * 8;
  const tilt = Math.sin(frame * 0.3) * 12;
  const armL = Math.sin(frame * 0.5) * 25 - 15;
  const armR = Math.sin(frame * 0.5 + 1) * 25 - 15;

  return (
    <svg viewBox="0 0 400 360" width="400" height="360">
      {/* confetti */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 60 + i * 70;
        const y = 30 + Math.sin(frame * 0.15 + i * 2) * 20;
        const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A78BFA', '#FB923C'];
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={6}
            fill={colors[i]}
            opacity={0.8}
          />
        );
      })}

      <g transform={`translate(200, ${180 + bounce}) rotate(${tilt})`}>
        {/* tail */}
        <path
          d={`M-20,60 Q-80,${30 + Math.sin(frame * 0.4) * 20} -60,${-10 + Math.sin(frame * 0.3) * 15}`}
          stroke="#FFB347"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />

        {/* body */}
        <ellipse cx="0" cy="50" rx="65" ry="55" fill="#FFD280" />
        <ellipse cx="0" cy="55" rx="50" ry="40" fill="#FFF3D6" />

        {/* left arm */}
        <g transform={`rotate(${armL}, -40, 20)`}>
          <path d="M-40,20 L-75,-15" stroke="#FFD280" strokeWidth="16" strokeLinecap="round" />
          <circle cx="-78" cy="-18" r="10" fill="#FFD280" />
        </g>

        {/* right arm */}
        <g transform={`rotate(${armR}, 40, 20)`}>
          <path d="M40,20 L75,-15" stroke="#FFD280" strokeWidth="16" strokeLinecap="round" />
          <circle cx="78" cy="-18" r="10" fill="#FFD280" />
        </g>

        {/* legs */}
        <ellipse cx="-25" cy="100" rx="20" ry="12" fill="#FFD280" />
        <ellipse cx="25" cy="100" rx="20" ry="12" fill="#FFD280" />

        {/* head */}
        <ellipse cx="0" cy="-25" rx="55" ry="48" fill="#FFD280" />

        {/* ears */}
        <polygon points="-45,-60 -55,-105 -20,-70" fill="#FFD280" />
        <polygon points="-40,-65 -50,-98 -22,-72" fill="#FFB0B0" />
        <polygon points="45,-60 55,-105 20,-70" fill="#FFD280" />
        <polygon points="40,-65 50,-98 22,-72" fill="#FFB0B0" />

        {/* face */}
        <ellipse cx="0" cy="-15" rx="42" ry="36" fill="#FFF3D6" />

        {/* eyes — happy squint */}
        <path d="M-18,-28 Q-14,-35 -8,-28" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M8,-28 Q14,-35 18,-28" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* blush */}
        <ellipse cx="-28" cy="-15" rx="10" ry="7" fill="#FFB0B0" opacity="0.5" />
        <ellipse cx="28" cy="-15" rx="10" ry="7" fill="#FFB0B0" opacity="0.5" />

        {/* nose */}
        <ellipse cx="0" cy="-14" rx="4" ry="3" fill="#FF9999" />

        {/* mouth — big grin */}
        <path d="M-12,-8 Q0,6 12,-8" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* whiskers */}
        <line x1="-50" y1="-20" x2="-25" y2="-16" stroke="#CCC" strokeWidth="2" />
        <line x1="-48" y1="-10" x2="-25" y2="-10" stroke="#CCC" strokeWidth="2" />
        <line x1="50" y1="-20" x2="25" y2="-16" stroke="#CCC" strokeWidth="2" />
        <line x1="48" y1="-10" x2="25" y2="-10" stroke="#CCC" strokeWidth="2" />
      </g>

      {/* music notes */}
      <text
        x={80 + Math.sin(frame * 0.2) * 10}
        y={80 + Math.cos(frame * 0.15) * 15}
        fontSize="36"
        fill="#A78BFA"
        opacity={0.7}
      >
        ♪
      </text>
      <text
        x={310 + Math.cos(frame * 0.2) * 10}
        y={100 + Math.sin(frame * 0.18) * 12}
        fontSize="28"
        fill="#4ECDC4"
        opacity={0.7}
      >
        ♫
      </text>
    </svg>
  );
};

export const RollingCat: React.FC = () => {
  const frame = useCurrentFrame();
  const rollAngle = frame * 8;
  const rollX = Math.sin(frame * 0.15) * 40;
  const squish = 1 + Math.sin(frame * 0.5) * 0.08;
  const tearDrop = Math.max(0, Math.sin(frame * 0.3)) * 6;

  return (
    <svg viewBox="0 0 400 360" width="400" height="360">
      {/* floor line */}
      <line x1="40" y1="300" x2="360" y2="300" stroke="#E0E0E0" strokeWidth="2" />

      {/* impact lines */}
      {[0, 1, 2].map((i) => {
        const angle = (i * 120 + frame * 3) * (Math.PI / 180);
        const r1 = 100 + Math.sin(frame * 0.3 + i) * 10;
        const r2 = r1 + 25;
        return (
          <line
            key={i}
            x1={200 + rollX + Math.cos(angle) * r1}
            y1={220 + Math.sin(angle) * (r1 * 0.5)}
            x2={200 + rollX + Math.cos(angle) * r2}
            y2={220 + Math.sin(angle) * (r2 * 0.5)}
            stroke="#FFB347"
            strokeWidth="3"
            strokeLinecap="round"
            opacity={0.5}
          />
        );
      })}

      <g transform={`translate(${200 + rollX}, 220) rotate(${rollAngle}) scale(${squish}, ${2 - squish})`}>
        {/* body ball */}
        <ellipse cx="0" cy="0" rx="60" ry="55" fill="#FFD280" />
        <ellipse cx="0" cy="5" rx="45" ry="38" fill="#FFF3D6" />

        {/* ears poking out */}
        <polygon points="-35,-45 -50,-80 -15,-55" fill="#FFD280" />
        <polygon points="-32,-48 -45,-73 -18,-55" fill="#FFB0B0" />
        <polygon points="35,-45 50,-80 15,-55" fill="#FFD280" />
        <polygon points="32,-48 45,-73 18,-55" fill="#FFB0B0" />

        {/* tail */}
        <path
          d={`M50,20 Q90,0 70,-30`}
          stroke="#FFB347"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />

        {/* paws sticking out */}
        <circle cx="-50" cy="-20" r="14" fill="#FFD280" />
        <circle cx="50" cy="-20" r="14" fill="#FFD280" />
        <circle cx="-35" cy="45" r="14" fill="#FFD280" />
        <circle cx="35" cy="45" r="14" fill="#FFD280" />

        {/* face */}
        {/* eyes — crying from laughter */}
        <path d="M-18,-15 Q-13,-22 -6,-15" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M6,-15 Q13,-22 18,-15" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* tears */}
        <ellipse cx="-22" cy={-8 + tearDrop} rx="4" ry={3 + tearDrop * 0.5} fill="#87CEEB" opacity="0.7" />
        <ellipse cx="22" cy={-8 + tearDrop} rx="4" ry={3 + tearDrop * 0.5} fill="#87CEEB" opacity="0.7" />

        {/* blush */}
        <ellipse cx="-28" cy="-2" rx="10" ry="7" fill="#FFB0B0" opacity="0.5" />
        <ellipse cx="28" cy="-2" rx="10" ry="7" fill="#FFB0B0" opacity="0.5" />

        {/* nose */}
        <ellipse cx="0" cy="-2" rx="4" ry="3" fill="#FF9999" />

        {/* mouth — wide open laughing */}
        <ellipse cx="0" cy="10" rx="14" ry="10" fill="#333" />
        <ellipse cx="0" cy="6" rx="10" ry="4" fill="#FF7777" />
      </g>

      {/* laugh text */}
      <text
        x="60"
        y={70 + Math.sin(frame * 0.4) * 5}
        fontFamily="'Noto Sans CJK KR', sans-serif"
        fontSize="32"
        fontWeight="700"
        fill="#FF6B6B"
        opacity={0.6 + Math.sin(frame * 0.3) * 0.3}
      >
        ㅋㅋㅋ
      </text>
      <text
        x="260"
        y={90 + Math.cos(frame * 0.35) * 5}
        fontFamily="'Noto Sans CJK KR', sans-serif"
        fontSize="28"
        fontWeight="700"
        fill="#FB923C"
        opacity={0.5 + Math.cos(frame * 0.25) * 0.3}
      >
        ㅋㅋ
      </text>
    </svg>
  );
};
