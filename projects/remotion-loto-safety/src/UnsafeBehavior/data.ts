// ============================================================
// 불안전한 행동 기준 12가지 — Design Tokens & Data
// ============================================================
import { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY, PRETENDARD_CSS, T } from "../LotoSafety/data";

// Re-export shared tokens
export { COLORS, TYPE, LAYOUT, SPRING, FONT_FAMILY, PRETENDARD_CSS, T };

// --- Scene Durations (frames @ 30fps) ---
export const UB_SCENE_FRAMES = {
  intro: 900,        // Scene 1: 30s — 88% 통계
  titleCard: 150,    // Scene 2: 5s  — 타이틀
  overview: 750,     // Scene 3: 25s — 4그룹 개요 + 상벌운영
  groupA: 1800,      // Scene 4: 60s — 작업절차 ①②③
  groupB: 1800,      // Scene 5: 60s — 보호장비 ④⑤⑥
  groupC: 1800,      // Scene 6: 60s — 위험작업 ⑦⑧⑨
  groupD: 1800,      // Scene 7: 60s — 특수작업 ⑩⑪⑫
  outro: 600,        // Scene 8: 20s — 마무리
} as const;

// --- Total frames ---
export const UB_TOTAL_FRAMES =
  Object.values(UB_SCENE_FRAMES).reduce((a, b) => a + b, 0) -
  (Object.keys(UB_SCENE_FRAMES).length - 1) * T;
// = 9600 - 7*15 = 9600 - 105 = 9495 frames ≈ 5:16

// --- Behavior Item ---
export interface BehaviorItem {
  number: number;
  title: string;
  definition: string;
  risks: string[];
  icon: string;
}

// --- Group Data ---
export interface BehaviorGroup {
  label: string;
  subtitle: string;
  items: BehaviorItem[];
}

export const GROUPS: Record<string, BehaviorGroup> = {
  A: {
    label: "A. 작업 절차",
    subtitle: "작업 시작 전 반드시 지켜야 할 기본 절차",
    items: [
      {
        number: 1,
        title: "LOTO 미실시",
        definition:
          "기계·설비의 예기치 않은 가동이나 에너지 방출을 방지하기 위해, 모든 에너지원을 차단(Lock)하고 작업 중임을 표시(Tag)하는 LOTO 절차를 실행하지 않는 경우",
        risks: [
          "전원 스위치만 off하고 잠금 미실시 → 다른 작업자가 전원 on 가능",
          "표시(Tag) 없이 스위치 off → 작업 완료 여부 확인 불가",
        ],
        icon: "🔒",
      },
      {
        number: 2,
        title: "작업허가서 미작성",
        definition:
          "한 공간에서 동시에 여러 작업 수행 시 작업시기, 내용, 안전조치 사항을 공유하지 않거나 작업구역을 구분하지 않는 경우",
        risks: [
          "상대방 작업차량 동선 미파악 → 충돌 위험",
          "인양물 밑으로 지나가다 중량물 낙하 위험",
        ],
        icon: "📋",
      },
      {
        number: 3,
        title: "혼재작업 안전미비",
        definition:
          "작업자를 보호하기 위해 설치된 시설물을 임의로 해체하거나 훼손된 상태로 방치하는 경우",
        risks: [
          "위험 요인으로부터 작업자 보호 불가",
          "일반적으로 중대재해로 이어질 가능성이 큼",
        ],
        icon: "⚠️",
      },
    ],
  },
  B: {
    label: "B. 보호 장비",
    subtitle: "작업자를 보호하는 최소한의 기본 장비",
    items: [
      {
        number: 4,
        title: "보호구 미착용",
        definition:
          "작업자를 보호할 수 있는 최소한의 기본 보호구를 착용하지 않고 작업하는 경우",
        risks: [
          "외부 충격 흡수 불가 → 상해 정도 증가",
          "안전모 턱끈 미조임 등 → 보호구 역할 상실",
        ],
        icon: "🪖",
      },
      {
        number: 5,
        title: "미허가 기계 사용",
        definition:
          "안전커버가 없는 그라인더, KCs 인증 미획득 기계 기구 등을 사용하는 경우",
        risks: [
          "안전커버 없는 그라인더 → 물체 비산, 역화 폭발",
          "접지 불량 감전, 절연 파괴 화재 발생",
          "미인증 제품 → 유해위험요인 보호 불가",
        ],
        icon: "⚙️",
      },
      {
        number: 6,
        title: "안전장치 해체·방치",
        definition:
          "안전커버, 안전난간, 작업발판, 개구부 등 안전장치를 임의로 해체하거나 훼손 상태로 방치하는 경우",
        risks: [
          "위험 요인으로부터 작업자 보호 불가",
          "중대재해로 이어질 가능성이 큼",
        ],
        icon: "🚧",
      },
    ],
  },
  C: {
    label: "C. 위험 작업",
    subtitle: "추락·중량물·운반기계 관련 위험",
    items: [
      {
        number: 7,
        title: "추락 안전조치 미흡",
        definition:
          "고소작업 시 안전대 미착용, 안전고리 미체결, A형 사다리 2인 1조 작업 미준수 경우",
        risks: [
          "추락 예방 불가 또는 충격 감소 불가",
          "작업발판 없는 비계에서 작업 중 추락",
        ],
        icon: "🪜",
      },
      {
        number: 8,
        title: "중량물 기준 미준수",
        definition:
          "허용 중량 초과 인양/운반, 훼손된 도구 사용, 중량물 인양 상태에서 하부 진입하는 경우",
        risks: [
          "허용 중량 초과 → 기계 무게 감당 불가, 낙하",
          "늘어난 체인, 실밥 터진 슬링벨트 → 중량물 낙하",
          "인양 상태 하부 진입 → 낙하물 피격",
        ],
        icon: "📦",
      },
      {
        number: 9,
        title: "운반기계 안전 미준수",
        definition:
          "작업장 지형 사전조사 및 추락·전도·협착 위험 예방 대책 없이 작업하는 경우",
        risks: [
          "용량 부족 기계 사용 → 기계 전도, 중량물 낙하",
          "이동 동선 미확인 → 충돌 위험",
          "신호수·작업지휘자 부재 → 구조물 충돌",
        ],
        icon: "🏗️",
      },
    ],
  },
  D: {
    label: "D. 특수 작업",
    subtitle: "보행·밀폐·화기 작업 관련 위험",
    items: [
      {
        number: 10,
        title: "전방주시 미흡",
        definition:
          "손을 주머니에 넣고 계단을 내려가거나 핸드폰을 보면서 보행하는 등 주의 없이 통행하는 경우",
        risks: [
          "계단에서 발을 헛디뎌 넘어짐",
          "다른 방향 사람·차량과 충돌",
        ],
        icon: "👁️",
      },
      {
        number: 11,
        title: "밀폐작업 안전 미준수",
        definition:
          "산소 및 유해가스 농도 미측정 후 밀폐공간 진입, 구조도구 미구비 경우",
        risks: [
          "산소부족·유해가스 → 질식 위험",
          "구조도구 미비 → 골든타임 상실",
          "보호구 없이 구조 진입 → 재해자 증가",
        ],
        icon: "🚪",
      },
      {
        number: 12,
        title: "화기작업 안전 미준수",
        definition:
          "화재 위험 작업 전 주변 인화성 물질 제거 등 안전조치를 취하지 않는 경우",
        risks: [
          "인화성 물질 미제거 → 불씨로 화재 발생",
          "소화기 미비치 → 초기 진화 실패, 대피로 미확인",
          "용접 보안면·장갑 미착용 → 화상",
        ],
        icon: "🔥",
      },
    ],
  },
} as const;
