import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KaraokePill } from "./components/KaraokePill";
import { ThemeBackdrop } from "./components/ThemeBackdrop";
import { AnalogyStage } from "./scenes/AnalogyStage";
import { FunFactPop } from "./scenes/FunFactPop";
import { HookQuestion } from "./scenes/HookQuestion";
import type { SceneProps } from "./scenes/HookQuestion";
import { OutroSpark } from "./scenes/OutroSpark";
import { StepDiagram } from "./scenes/StepDiagram";
import { getThemePalette } from "./theme";
import type { VideoManifest } from "./types";
import { resolveVideoSeed, resolveVideoTheme } from "./utils/seed";

const renderScene = (props: SceneProps) => {
  switch (props.scene.type) {
    case "hook":
      return <HookQuestion {...props} />;
    case "analogy":
      return <AnalogyStage {...props} />;
    case "steps":
      return <StepDiagram {...props} />;
    case "funfact":
      return <FunFactPop {...props} />;
    case "outro":
      return <OutroSpark {...props} />;
  }
};

export const ExplainerVideo: React.FC<{ manifest: VideoManifest }> = ({ manifest }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const seed = resolveVideoSeed(manifest);
  const theme = resolveVideoTheme(manifest);
  const palette = getThemePalette(theme);
  const mascot = manifest.mascot ?? "michigol";

  const activeSceneIndex = Math.max(
    0,
    manifest.scenes.findIndex(
      (s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames
    )
  );

  // Duck background music whenever narration audio is actively speaking
  const musicVolume = (f: number) => {
    const isSpeaking = manifest.scenes.some((s) => {
      const voiceStart = s.startFrame + s.leadInFrames;
      const voiceEnd = voiceStart + Math.ceil((s.audioDurationMs / 1000) * fps);
      return f >= voiceStart - 4 && f <= voiceEnd + 4;
    });
    return isSpeaking ? 0.1 : 0.22;
  };

  return (
    <AbsoluteFill>
      <ThemeBackdrop
        theme={theme}
        activeSceneIndex={activeSceneIndex}
        totalScenes={manifest.scenes.length}
        topic={manifest.topic}
        seed={seed}
      />

      {/* Auto-ducked CC0 procedural background music */}
      <Audio src={staticFile("audio/bg-music.wav")} loop volume={musicVolume} />

      {/* Scenes, narration & SFX */}
      {manifest.scenes.map((scene, idx) => (
        <React.Fragment key={scene.id}>
          <Sequence from={scene.startFrame} durationInFrames={scene.durationInFrames}>
            {renderScene({ scene, sceneIndex: idx, palette, seed, mascot, theme })}
          </Sequence>

          {/* Narration audio synced with lead-in */}
          <Sequence
            from={scene.startFrame + scene.leadInFrames}
            durationInFrames={Math.max(1, scene.durationInFrames - scene.leadInFrames)}
          >
            <Audio src={staticFile(scene.audioFile)} volume={1.0} />
          </Sequence>

          {/* Transition whoosh on scenes 2..5 */}
          {idx > 0 && (
            <Sequence from={scene.startFrame} durationInFrames={15}>
              <Audio src={staticFile("audio/sfx-whoosh.wav")} volume={0.24} />
            </Sequence>
          )}

          {/* Celebration chime on FunFact & Outro */}
          {(scene.type === "funfact" || scene.type === "outro") && (
            <Sequence from={scene.startFrame + 8} durationInFrames={24}>
              <Audio src={staticFile("audio/sfx-chime.wav")} volume={0.28} />
            </Sequence>
          )}

          {/* Subtle pop on Hook & Analogy */}
          {(scene.type === "hook" || scene.type === "analogy") && (
            <Sequence from={scene.startFrame + 10} durationInFrames={10}>
              <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.24} />
            </Sequence>
          )}
        </React.Fragment>
      ))}

      {/* Uniform bottom-center karaoke pill */}
      <KaraokePill captions={manifest.captions} />
    </AbsoluteFill>
  );
};
