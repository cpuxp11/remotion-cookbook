#!/usr/bin/env python3
"""
Remotion 컴포넌트 생성 스크립트
템플릿 기반으로 프로젝트별 .tsx 파일 자동 생성
"""

import re
import sys
from pathlib import Path


def to_pascal_case(name: str) -> str:
    """프로젝트명을 PascalCase로 변환
    예: 14_chwijunsaeng → Chwijunsaeng
        gongsi_test → GongsiTest
    """
    # 숫자 접두사 제거 (14_ 같은)
    name = re.sub(r'^\d+_?', '', name)
    # 언더스코어로 분리 후 각 단어 첫글자 대문자
    parts = name.split('_')
    return ''.join(part.capitalize() for part in parts if part)


def generate_component(
    project_name: str,
    skip_panels: list[str] = None,
    static_panels: list[str] = None,
    video_height: int = 1920,
    video_width: int = 1080,
) -> str:
    """Remotion 컴포넌트 TSX 코드 생성"""

    pascal_name = to_pascal_case(project_name)
    component_name = f"{pascal_name}Comic"
    frames_func = f"calculate{pascal_name}Frames"

    skip_panels = skip_panels or []
    static_panels = static_panels or []

    skip_panels_str = ", ".join(f"'{p}'" for p in skip_panels)
    static_panels_str = ", ".join(f"'{p}'" for p in static_panels)

    template = f'''import {{
  AbsoluteFill,
  Img,
  Sequence,
  Audio,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  staticFile,
}} from "remotion";
import detectionData from "../public/detected_bubbles_{project_name}/detection_summary.json";
import timingDataImport from "../public/audio_{project_name}/timing.json";

// TTS 타이밍 데이터
const timingData: TimingData = timingDataImport as TimingData;

// 타입 정의
interface ExtractedLayer {{
  id: number;
  name: string;
  filename: string;
  x: number;
  y: number;
  width: number;
  height: number;
  detected_text?: string;
  confidence?: number;
  display_only?: boolean;
}}

interface DetectedPanel {{
  panel: string;
  width: number;
  height: number;
  detected_regions: number;
  extracted_layers: ExtractedLayer[];
}}

interface BubbleTiming {{
  id: number;
  text: string;
  audio_file: string;
  duration_seconds: number;
  duration_frames: number;
}}

interface PanelTiming {{
  panel: string;
  bubbles: BubbleTiming[];
}}

interface TimingData {{
  panels: PanelTiming[];
}}

// 설정
const DEFAULT_BUBBLE_DURATION = 60;
const BUBBLE_PADDING = 20;
const PANEL_TRANSITION = 15;

// 스킵할 패널 (제외)
const SKIP_PANELS = [{skip_panels_str}];
// 정적 패널 (애니메이션 없음)
const STATIC_PANELS = [{static_panels_str}];

// 레이어 이름으로 타이밍 매칭 (부분 일치)
function findTimingByName(
  panelTiming: PanelTiming | undefined,
  layerName: string
): BubbleTiming | undefined {{
  if (!panelTiming) return undefined;

  const normalizedName = layerName.replace(/\\s+/g, "");
  return panelTiming.bubbles.find((b) => {{
    const normalizedText = b.text.replace(/\\s+/g, "");
    return (
      normalizedName.includes(normalizedText) ||
      normalizedText.includes(normalizedName)
    );
  }});
}}

// 정적 패널 체크
const isStaticPanel = (panelName: string) =>
  STATIC_PANELS.some((s) => panelName.includes(s));

// 개별 말풍선 컴포넌트
const SpeechBubble: React.FC<{{
  layer: ExtractedLayer;
  panelFolder: string;
  originalWidth: number;
  originalHeight: number;
  audioFile?: string;
  displayOnly?: boolean;
}}> = ({{ layer, panelFolder, originalWidth, originalHeight, audioFile, displayOnly }}) => {{
  const frame = useCurrentFrame();
  const {{ fps, width: videoWidth, height: videoHeight }} = useVideoConfig();

  // 스프링 팝업 효과
  const scale = spring({{
    frame,
    fps,
    config: {{
      damping: 12,
      stiffness: 200,
      mass: 0.5,
    }},
    from: 0,
    to: 1,
  }});

  // 페이드 인
  const opacity = interpolate(frame, [0, 10], [0, 1], {{
    extrapolateRight: "clamp",
  }});

  // 원본 이미지 대비 비디오 크기 비율 계산
  const scaleX = videoWidth / originalWidth;
  const scaleY = videoHeight / originalHeight;
  const scaleFactor = Math.min(scaleX, scaleY);

  // 중앙 정렬을 위한 오프셋
  const offsetX = (videoWidth - originalWidth * scaleFactor) / 2;
  const offsetY = (videoHeight - originalHeight * scaleFactor) / 2;

  // 말풍선 위치/크기 변환
  const bubbleX = offsetX + layer.x * scaleFactor;
  const bubbleY = offsetY + layer.y * scaleFactor;
  const bubbleWidth = layer.width * scaleFactor;
  const bubbleHeight = layer.height * scaleFactor;

  // 폴더명 정리 (공백 -> _)
  const safePanelFolder = panelFolder.replace(/ /g, "_");

  return (
    <>
      {{/* TTS 오디오 (displayOnly가 아닐 때만) */}}
      {{audioFile && !displayOnly && (
        <Audio src={{staticFile(`audio_{project_name}/${{audioFile}}`)}} volume={{1}} />
      )}}

      {{/* 말풍선 이미지 */}}
      <Img
        src={{staticFile(`detected_bubbles_{project_name}/${{safePanelFolder}}/${{layer.filename}}`)}}
        style={{{{
          position: "absolute",
          left: bubbleX,
          top: bubbleY,
          width: bubbleWidth,
          height: bubbleHeight,
          opacity,
          transform: `scale(${{scale}})`,
          transformOrigin: "center center",
          filter: `drop-shadow(2px 4px 6px rgba(0,0,0,0.2))`,
        }}}}
      />
    </>
  );
}};

// 패널 컴포넌트
const AnimatedPanel: React.FC<{{
  panelData: DetectedPanel;
  panelTiming?: PanelTiming;
  isStatic?: boolean;
}}> = ({{ panelData, panelTiming, isStatic }}) => {{
  // 정적 패널은 배경만 표시
  if (isStatic) {{
    const safePanelFolder = panelData.panel.replace(/ /g, "_");
    return (
      <AbsoluteFill
        style={{{{
          backgroundColor: "#000",
          justifyContent: "center",
          alignItems: "center",
        }}}}
      >
        <Img
          src={{staticFile(
            `psd_layers_{project_name}/${{safePanelFolder}}/background_no_bubbles.png`
          )}}
          style={{{{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}}}
        />
      </AbsoluteFill>
    );
  }}

  // Y 좌표로 정렬
  const sortedLayers = [...panelData.extracted_layers].sort((a, b) => a.y - b.y);

  // 각 말풍선의 시작 프레임 계산
  let cumulativeFrame = 0;
  const layerTimings = sortedLayers.map((layer) => {{
    const displayOnly = layer.display_only;
    const timing = displayOnly ? undefined : findTimingByName(panelTiming, layer.name);
    const duration = timing?.duration_frames || DEFAULT_BUBBLE_DURATION;
    const startFrame = cumulativeFrame;
    cumulativeFrame += duration + BUBBLE_PADDING;
    return {{ layer, timing, startFrame, duration, displayOnly }};
  }});

  const safePanelFolder = panelData.panel.replace(/ /g, "_");

  return (
    <AbsoluteFill
      style={{{{
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
      }}}}
    >
      {{/* 배경 */}}
      <Img
        src={{staticFile(
          `psd_layers_{project_name}/${{safePanelFolder}}/background_no_bubbles.png`
        )}}
        style={{{{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}}}
      />

      {{/* 말풍선 순차 팝업 (TTS 타이밍 기반) */}}
      {{layerTimings.map(({{ layer, timing, startFrame, duration, displayOnly }}) => (
        <Sequence
          key={{`${{layer.id}}-${{layer.name}}`}}
          from={{startFrame}}
          durationInFrames={{duration + BUBBLE_PADDING}}
        >
          <SpeechBubble
            layer={{layer}}
            panelFolder={{panelData.panel}}
            originalWidth={{panelData.width}}
            originalHeight={{panelData.height}}
            audioFile={{timing?.audio_file}}
            displayOnly={{displayOnly}}
          />
        </Sequence>
      ))}}
    </AbsoluteFill>
  );
}};

// 전체 컴포지션
export const {component_name}: React.FC = () => {{
  // 스킵 패널 제외
  const panels = (detectionData.panels as DetectedPanel[]).filter(
    (p) => !SKIP_PANELS.some((skip) => p.panel.includes(skip))
  );

  // 각 패널의 타이밍 정보 가져오기
  const getPanelTiming = (panelName: string): PanelTiming | undefined => {{
    return timingData?.panels.find((p) => p.panel === panelName);
  }};

  // 패널별 총 재생시간 계산
  const calculatePanelDuration = (panel: DetectedPanel): number => {{
    if (isStaticPanel(panel.panel)) {{
      return 90; // 정적 패널은 3초
    }}

    const timing = getPanelTiming(panel.panel);
    const layers = panel.extracted_layers;

    if (layers.length === 0) return 45;

    let totalDuration = 0;
    for (const layer of layers) {{
      const displayOnly = layer.display_only;
      if (displayOnly) {{
        totalDuration += DEFAULT_BUBBLE_DURATION + BUBBLE_PADDING;
      }} else {{
        const t = findTimingByName(timing, layer.name);
        totalDuration += (t?.duration_frames || DEFAULT_BUBBLE_DURATION) + BUBBLE_PADDING;
      }}
    }}
    return totalDuration + PANEL_TRANSITION;
  }};

  // 누적 시작 프레임 계산
  let cumulativeFrame = 0;

  return (
    <AbsoluteFill style={{{{ backgroundColor: "#000" }}}}>
      {{panels.map((panel) => {{
        const startFrame = cumulativeFrame;
        const duration = calculatePanelDuration(panel);
        const panelTiming = getPanelTiming(panel.panel);
        cumulativeFrame += duration;

        return (
          <Sequence
            key={{panel.panel}}
            from={{startFrame}}
            durationInFrames={{duration}}
          >
            <AnimatedPanel
              panelData={{panel}}
              panelTiming={{panelTiming}}
              isStatic={{isStaticPanel(panel.panel)}}
            />
          </Sequence>
        );
      }})}}
    </AbsoluteFill>
  );
}};

// 총 프레임 수 계산 함수
export function {frames_func}(): number {{
  const panels = (detectionData.panels as DetectedPanel[]).filter(
    (p) => !SKIP_PANELS.some((skip) => p.panel.includes(skip))
  );

  return panels.reduce((total, panel) => {{
    if (isStaticPanel(panel.panel)) {{
      return total + 90;
    }}

    const timing = timingData?.panels.find((p) => p.panel === panel.panel);
    const layers = panel.extracted_layers;

    if (layers.length === 0) return total + 45;

    let panelDuration = 0;
    for (const layer of layers) {{
      const displayOnly = layer.display_only;
      if (displayOnly) {{
        panelDuration += DEFAULT_BUBBLE_DURATION + BUBBLE_PADDING;
      }} else {{
        const t = timing?.bubbles.find((b) => {{
          const normalizedName = layer.name.replace(/\\s+/g, "");
          const normalizedText = b.text.replace(/\\s+/g, "");
          return (
            normalizedName.includes(normalizedText) ||
            normalizedText.includes(normalizedName)
          );
        }});
        panelDuration += (t?.duration_frames || DEFAULT_BUBBLE_DURATION) + BUBBLE_PADDING;
      }}
    }}
    return total + panelDuration + PANEL_TRANSITION;
  }}, 0);
}}
'''
    return template


def update_root_tsx(project_root: Path, project_name: str):
    """Root.tsx에 새 컴포넌트 등록"""
    root_path = project_root / "src" / "Root.tsx"

    pascal_name = to_pascal_case(project_name)
    component_name = f"{pascal_name}Comic"
    frames_func = f"calculate{pascal_name}Frames"

    content = root_path.read_text(encoding='utf-8')

    # 이미 등록되어 있는지 확인
    if component_name in content:
        print(f"  ⚠️ {component_name}은 이미 Root.tsx에 등록되어 있습니다.")
        return

    # 1. import 추가 (마지막 import 뒤에)
    import_statement = f'''import {{
  {component_name},
  {frames_func},
}} from "./{component_name}";
'''

    # 마지막 import 찾기
    last_import = content.rfind('import ')
    last_import_end = content.find(';\n', last_import) + 2
    content = content[:last_import_end] + import_statement + content[last_import_end:]

    # 2. duration 변수 추가 (마지막 duration 뒤에)
    duration_var = f"  const {pascal_name.lower()}Duration = {frames_func}();\n"

    # "return (" 앞에 추가
    return_idx = content.find("  return (")
    content = content[:return_idx] + duration_var + "\n" + content[return_idx:]

    # 3. Composition 추가 (마지막 </> 앞에)
    composition = f'''
      {{/* 📝 {project_name} */}}
      <Composition
        id="{component_name}"
        component={{{component_name}}}
        durationInFrames={{{pascal_name.lower()}Duration}}
        fps={{30}}
        width={{1080}}
        height={{1920}}
      />
'''

    # </> 앞에 추가
    end_tag = content.rfind("    </>")
    content = content[:end_tag] + composition + content[end_tag:]

    root_path.write_text(content, encoding='utf-8')
    print(f"  ✅ Root.tsx에 {component_name} 등록 완료")


def main():
    if len(sys.argv) < 2:
        print("사용법: python generate_remotion_component.py <project_name> [--skip=001,011] [--static=001]")
        print("예시: python generate_remotion_component.py 14_chwijunsaeng --skip=011 --static=001")
        return

    project_name = sys.argv[1]
    skip_panels = []
    static_panels = []

    # 옵션 파싱
    for arg in sys.argv[2:]:
        if arg.startswith('--skip='):
            skip_panels = [f"_{p}" for p in arg[7:].split(',')]
        elif arg.startswith('--static='):
            static_panels = [f"_{p}" for p in arg[9:].split(',')]

    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    pascal_name = to_pascal_case(project_name)
    component_name = f"{pascal_name}Comic"
    output_path = project_root / "src" / f"{component_name}.tsx"

    print(f"\n{'='*60}")
    print(f"Remotion 컴포넌트 생성")
    print(f"{'='*60}")
    print(f"  프로젝트: {project_name}")
    print(f"  컴포넌트: {component_name}")
    print(f"  스킵 패널: {skip_panels}")
    print(f"  정적 패널: {static_panels}")
    print(f"  출력: {output_path}")

    # 필요한 파일 확인
    detection_path = project_root / "public" / f"detected_bubbles_{project_name}" / "detection_summary.json"
    timing_path = project_root / "public" / f"audio_{project_name}" / "timing.json"

    if not detection_path.exists():
        print(f"\n❌ 감지 데이터가 없습니다: {detection_path}")
        print("   먼저 psd-layer-extractor를 실행하세요.")
        return

    if not timing_path.exists():
        print(f"\n⚠️ TTS 타이밍 데이터가 없습니다: {timing_path}")
        print("   TTS 없이 기본 타이밍으로 생성합니다.")

    # 컴포넌트 생성
    tsx_content = generate_component(
        project_name,
        skip_panels=skip_panels,
        static_panels=static_panels,
    )

    output_path.write_text(tsx_content, encoding='utf-8')
    print(f"\n  ✅ {output_path.name} 생성 완료")

    # Root.tsx 업데이트
    update_root_tsx(project_root, project_name)

    print(f"\n{'='*60}")
    print(f"🎉 완료!")
    print(f"   프리뷰: cd {project_root} && npm run start")
    print(f"   렌더링: npx remotion render {component_name} out/{project_name}.mp4")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()
