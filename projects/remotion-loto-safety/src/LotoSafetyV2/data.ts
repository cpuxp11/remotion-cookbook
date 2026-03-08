// data.ts — LotoSafetyV2 씬 데이터 및 나레이션

export const SCENE_DATA = {
  intro: {
    badgeText: '불안전한 행동 #1',
    title: '정비·보수 시\nLOTO 미실행',
    question: '작업 전, 설비 전원을\n차단하고 잠갔나요?',
  },

  definition: {
    title: 'LOTO란 무엇인가?',
    lockOut: {
      heading: 'Lock Out',
      icon: '🔒',
      description: '에너지원을\n물리적으로 차단',
    },
    tagOut: {
      heading: 'Tag Out',
      icon: '🏷️',
      description: '차단 상태를\n경고 태그로 표시',
    },
    steps: [
      { num: '①', text: '에너지 차단' },
      { num: '②', text: '잠금 장치' },
      { num: '③', text: '태그 부착' },
    ],
  },

  danger1: {
    badgeText: '⚠ 위험 사례 1',
    title: '스위치 OFF만 하고\n잠금장치 미설치',
    contrast: {
      bad:  { label: '스위치 OFF', sub: '잠금 없음' },
      good: { label: '잠금장치 설치', sub: '안전 확보' },
    },
    timeline: [
      { step: '1', text: '작업자 설비 내부 진입' },
      { step: '2', text: '동료가 스위치 재기동' },
      { step: '3', text: '설비 갑자기 작동 시작' },
      { step: '4', text: '협착 사고 발생' },
    ],
    peakText: '설비가 갑자기\n가동됩니다',
  },

  danger2: {
    badgeText: '🚨 위험 사례 2',
    title: '자물쇠 잠금은 했지만\n태그 미부착',
    contrast: {
      bad:  { label: '자물쇠 O', sub: '태그 없음 ✕' },
      good: { label: '자물쇠 + 태그', sub: '모두 완료 ✓' },
    },
    timeline: [
      { step: '1', text: '야간 작업자 잠금 설치' },
      { step: '2', text: '교대조 인수인계 없이 출근' },
      { step: '3', text: '태그 없어 상태 파악 불가' },
      { step: '4', text: '교대조가 잠금 해제 후 기동' },
    ],
    peakText: '설비 내부에\n있었습니다',
  },

  solution: {
    badgeText: '✅ 올바른 절차',
    title: 'LOTO 3단계\n완벽 실행',
    checklist: [
      { step: '01', title: '에너지 차단', desc: '모든 동력원 차단 확인' },
      { step: '02', title: '잠금 설치',   desc: '개인 자물쇠 부착' },
      { step: '03', title: '태그 부착',   desc: '작업자 이름·시간 기재' },
    ],
    cta: '나의 안전은 내가 지킵니다',
  },
} as const;
