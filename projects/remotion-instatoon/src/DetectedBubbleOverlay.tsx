import React from "react";
import { Img, Sequence } from "remotion";
import { CSSComicBubble } from "./CSSComicBubble";

// Detection JSON 타입
interface Detection {
  x: number;
  y: number;
  width: number;
  height: number;
  x2: number;
  y2: number;
  confidence: number;
}

interface DetectionData {
  bubbles: Detection[];
  text_bubbles: Detection[];
  text_free: Detection[];
  image_size: { width: number; height: number };
}

// 말풍선 + 텍스트 데이터
interface BubbleText {
  text: string;
  tailDirection?: "bottom" | "top" | "left" | "right" | "none";
}

interface DetectedBubbleOverlayProps {
  backgroundImage: string;
  detectionData: DetectionData;
  bubbleTexts: BubbleText[]; // 각 bubble에 대응하는 텍스트
  scale?: number; // 이미지 스케일 (예: 0.5면 절반 크기)
  bubbleDelay?: number; // 각 말풍선 등장 간격 (프레임)
}

export const DetectedBubbleOverlay: React.FC<DetectedBubbleOverlayProps> = ({
  backgroundImage,
  detectionData,
  bubbleTexts,
  scale = 1,
  bubbleDelay = 30,
}) => {
  // 이미지 크기 계산
  const imgWidth = detectionData.image_size.width * scale;
  const imgHeight = detectionData.image_size.height * scale;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#222",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 배경 이미지 */}
      <div
        style={{
          position: "relative",
          width: imgWidth,
          height: imgHeight,
        }}
      >
        <Img
          src={backgroundImage}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />

        {/* 감지된 말풍선들 위에 CSS 말풍선 오버레이 */}
        {detectionData.bubbles.map((bubble, index) => {
          const bubbleText = bubbleTexts[index] || { text: "" };
          const startFrame = index * bubbleDelay;

          // 스케일 적용된 좌표
          const scaledX = bubble.x * scale;
          const scaledY = bubble.y * scale;
          const scaledWidth = bubble.width * scale;
          const scaledHeight = bubble.height * scale;

          // 폰트 크기 계산 (말풍선 높이에 비례)
          const fontSize = Math.max(18, Math.min(28, scaledHeight * 0.12));

          return (
            <Sequence key={index} from={startFrame}>
              <CSSComicBubble
                x={scaledX}
                y={scaledY}
                text={bubbleText.text}
                tailDirection={bubbleText.tailDirection || "none"}
                maxWidth={scaledWidth}
                minWidth={scaledWidth * 0.8}
                fontSize={fontSize}
                animate={true}
              />
            </Sequence>
          );
        })}
      </div>
    </div>
  );
};

// 실제 detection 데이터 (noonoji_002)
// bubbles 순서: y좌표 순 (위→아래) - 읽는 순서대로
const noonojiDetection: DetectionData = {
  bubbles: [
    // 1번: 위쪽 말풍선 (y=90) - "면접 날"
    { x: 73, y: 90, width: 1345, height: 318, x2: 1418, y2: 408, confidence: 0.948 },
    // 2번: 아래쪽 말풍선 (y=1561) - "대기해 주세요"
    { x: 1010, y: 1561, width: 799, height: 391, x2: 1809, y2: 1952, confidence: 0.979 },
  ],
  text_bubbles: [],
  text_free: [],
  image_size: { width: 1920, height: 2400 },
};

// 번역 텍스트 (bubbles 순서에 맞춤 - 위→아래)
const noonojiTexts: BubbleText[] = [
  { text: "Finally, interview day!\nSame place as before.", tailDirection: "none" },
  { text: "Please wait until\nyour number is called.", tailDirection: "none" },
];

// 데모용 컴포지션 - 눈오지 002
export const DetectedBubbleDemo: React.FC = () => {
  return (
    <DetectedBubbleOverlay
      backgroundImage="/detected_bubbles/noonoji_002.png"
      detectionData={noonojiDetection}
      bubbleTexts={noonojiTexts}
      scale={0.45} // 1920x2400 → 864x1080 (1080p에 맞게)
      bubbleDelay={45}
    />
  );
};

// 한국어 버전 데모 (위→아래 순서)
const noonojiTextsKR: BubbleText[] = [
  { text: "드디어 면접 날!\n지난번 면접과 같은 장소다.", tailDirection: "none" },
  { text: "번호 불릴 때까지\n대기해 주세요.", tailDirection: "none" },
];

export const DetectedBubbleDemoKR: React.FC = () => {
  return (
    <DetectedBubbleOverlay
      backgroundImage="/detected_bubbles/noonoji_002.png"
      detectionData={noonojiDetection}
      bubbleTexts={noonojiTextsKR}
      scale={0.45}
      bubbleDelay={45}
    />
  );
};
