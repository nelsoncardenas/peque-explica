import React from "react";
import { ThemeBackdrop } from "./ThemeBackdrop";

interface PitchBackdropProps {
  activeSceneIndex: number;
  totalScenes: number;
  topic: string;
}

export const PitchBackdrop: React.FC<PitchBackdropProps> = ({
  activeSceneIndex,
  totalScenes,
  topic,
}) => {
  return (
    <ThemeBackdrop
      theme="pitch"
      activeSceneIndex={activeSceneIndex}
      totalScenes={totalScenes}
      topic={topic}
    />
  );
};
