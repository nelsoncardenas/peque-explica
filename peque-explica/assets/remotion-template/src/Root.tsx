import React from "react";
import { Composition } from "remotion";
import { ExplainerVideo } from "./ExplainerVideo";
import manifestData from "./data/manifest.json";
import type { VideoManifest } from "./types";

const manifest = manifestData as unknown as VideoManifest;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ExplainerVideo"
      component={ExplainerVideo}
      durationInFrames={manifest.totalDurationInFrames || 1800}
      fps={manifest.fps || 30}
      width={manifest.width || 1920}
      height={manifest.height || 1080}
      defaultProps={{ manifest }}
      calculateMetadata={({ props }) => {
        return {
          durationInFrames: props.manifest.totalDurationInFrames,
          fps: props.manifest.fps,
          width: props.manifest.width,
          height: props.manifest.height,
        };
      }}
    />
  );
};
