// ─── 수양대군 (세조) 핵심 데이터 ──────────────────────

// 계유정난 숙청 대상 (세력/관직 지수 - 편의상 100점 기준)
export const PURGE_TARGETS = [
  { name: '김종서', title: '영의정', power: 100, color: '#C41E3A' },
  { name: '안평대군', title: '왕자', power: 90, color: '#D4A843' },
  { name: '황보인', title: '좌의정', power: 85, color: '#C41E3A' },
  { name: '이양', title: '우의정', power: 70, color: '#8B6914' },
  { name: '조극관', title: '이조참판', power: 55, color: '#6B4E2A' },
] as const;

// 왕위 계승 타임라인
export const TIMELINE_DATA = [
  { year: 1418, event: '세종 즉위', desc: '조선의 황금기 시작', type: 'normal' as const },
  { year: 1450, event: '문종 즉위', desc: '세종의 뒤를 이은 장남', type: 'normal' as const },
  { year: 1452, event: '단종 즉위', desc: '12세 어린 왕의 등극', type: 'warning' as const },
  { year: 1453, event: '계유정난', desc: '수양대군의 무력 쿠데타', type: 'danger' as const },
  { year: 1455, event: '세조 즉위', desc: '단종에게 양위를 강요', type: 'danger' as const },
  { year: 1457, event: '단종 사사', desc: '유배 후 사약을 내림', type: 'danger' as const },
] as const;

// 사육신 (Six Martyred Ministers)
export const SIX_MARTYRS = [
  { name: '성삼문', role: '집현전 학사' },
  { name: '박팽년', role: '집현전 학사' },
  { name: '하위지', role: '예조참판' },
  { name: '이개', role: '직제학' },
  { name: '유성원', role: '사예' },
  { name: '유응부', role: '중추원사' },
] as const;

// 핵심 통계
export const KEY_STATS = {
  coupYear: 1453,
  coupDuration: 1,           // 하루
  purgedOfficials: 20,       // 숙청된 주요 관료 수 (추정)
  suyangAge: 36,             // 계유정난 당시 나이
  danjongAge: 12,            // 단종 즉위 나이
  reignYears: 13,            // 세조 재위 기간 (1455-1468)
} as const;
