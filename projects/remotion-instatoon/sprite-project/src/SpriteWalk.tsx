import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
  interpolate,
} from "remotion";

interface SpriteWalkProps {
  /** 스프라이트 폴더 이름 (public/sprite/ 하위) */
  spriteName: string;
  /** 총 프레임 수 */
  totalFrames?: number;
  /** 프레임당 지속 시간 (비디오 프레임 기준) */
  frameDuration?: number;
  /** 캐릭터 크기 */
  characterSize?: number;
  /** 배경색 */
  backgroundColor?: string;
}

export const SpriteWalk: React.FC<SpriteWalkProps> = ({
  spriteName,
  totalFrames = 16,
  frameDuration = 3,
  characterSize = 400,
  backgroundColor = "transparent",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // 현재 스프라이트 프레임 계산 (루프)
  const spriteFrame = Math.floor(frame / frameDuration) % totalFrames;

  // 파일명: frame_00.png, frame_01.png, ...
  const framePath = staticFile(
    `sprite/${spriteName}/frame_${String(spriteFrame).padStart(2, "0")}.png`
  );

  // 캐릭터 X 위치 (왼쪽에서 오른쪽으로 이동)
  const xPosition = interpolate(
    frame,
    [0, durationInFrames],
    [10, 90],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      {/* 걷는 캐릭터 */}
      <div
        style={{
          position: "absolute",
          left: `${xPosition}%`,
          bottom: "20%",
          transform: "translateX(-50%)",
        }}
      >
        <Img
          src={framePath}
          style={{
            width: characterSize,
            height: characterSize,
            objectFit: "contain",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
