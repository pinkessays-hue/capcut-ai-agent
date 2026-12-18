import React from 'react';
import { Composition } from 'remotion';
import { Episode } from './Episode';
import { FPS } from './config/theme';
import ep01Data from '../episodes/ep01.json';
import type { Episode as EpisodeType } from './config/types';

const ep01 = ep01Data as EpisodeType;

function calculateTotalFrames(episode: EpisodeType, fps: number): number {
  let total = Math.round(episode.opening.durationSeconds * fps);
  for (const scene of episode.scenes) {
    let sceneDur = 0;
    for (const msg of scene.messages) {
      sceneDur += msg.delay;
    }
    sceneDur += 1;
    total += Math.round(sceneDur * fps);
  }
  total += Math.round(episode.ending.durationSeconds * fps);
  return total;
}

export const RemotionRoot: React.FC = () => {
  const totalFrames = calculateTotalFrames(ep01, FPS);

  return (
    <>
      <Composition
        id="EP01"
        component={Episode}
        durationInFrames={totalFrames}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: ep01 }}
      />
      <Composition
        id="EP01-Preview"
        component={Episode}
        durationInFrames={totalFrames}
        fps={FPS}
        width={540}
        height={960}
        defaultProps={{ episode: ep01 }}
      />
    </>
  );
};
