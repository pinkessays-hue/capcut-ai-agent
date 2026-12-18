import React from 'react';
import { useCurrentFrame, useVideoConfig, Sequence } from 'remotion';
import type { Episode as EpisodeType } from './config/types';
import { Opening } from './components/Opening';
import { ChatRoom } from './components/ChatRoom';
import { Ending } from './components/Ending';
import { FPS } from './config/theme';

interface EpisodeProps {
  episode: EpisodeType;
}

function getSceneDuration(scene: EpisodeType['scenes'][number], fps: number): number {
  let total = 0;
  for (const msg of scene.messages) {
    total += msg.delay;
  }
  total += 1;
  return Math.round(total * fps);
}

export const Episode: React.FC<EpisodeProps> = ({ episode }) => {
  const { fps } = useVideoConfig();

  const openingFrames = Math.round(episode.opening.durationSeconds * fps);
  const endingFrames = Math.round(episode.ending.durationSeconds * fps);

  let currentFrame = openingFrames;
  const sceneStarts: number[] = [];
  const sceneDurations: number[] = [];

  for (const scene of episode.scenes) {
    sceneStarts.push(currentFrame);
    const dur = getSceneDuration(scene, fps);
    sceneDurations.push(dur);
    currentFrame += dur;
  }

  return (
    <>
      <Sequence from={0} durationInFrames={openingFrames} layout="none">
        <Opening opening={episode.opening} />
      </Sequence>

      {episode.scenes.map((scene, i) => (
        <Sequence
          key={scene.id}
          from={sceneStarts[i]}
          durationInFrames={sceneDurations[i]}
          layout="none"
        >
          <ChatRoom scene={scene} startFrame={sceneStarts[i]} />
        </Sequence>
      ))}

      <Sequence from={currentFrame} durationInFrames={endingFrames} layout="none">
        <Ending ending={episode.ending} />
      </Sequence>
    </>
  );
};
