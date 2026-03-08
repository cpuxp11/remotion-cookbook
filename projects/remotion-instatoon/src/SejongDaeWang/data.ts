// ─── 세종대왕 핵심 데이터 ──────────────────────

// 5대 업적 (중요도 지수 - 100점 기준)
export const ACHIEVEMENTS = [
  { name: '훈민정음', title: '한글 창제', power: 100, color: '#2563EB' },
  { name: '과학 발명', title: '자격루·앙부일구·측우기', power: 92, color: '#F59E0B' },
  { name: '집현전', title: '학문 진흥 기관 설치', power: 85, color: '#2563EB' },
  { name: '영토 확장', title: '4군 6진 개척', power: 78, color: '#475569' },
  { name: '음악·예술', title: '아악 정리·정간보 창안', power: 65, color: '#475569' },
] as const;

// 재위 연표
export const TIMELINE_DATA = [
  { year: 1418, event: '세종 즉위', desc: '22세, 조선 4대 왕 등극', type: 'normal' as const },
  { year: 1420, event: '집현전 설치', desc: '최고 학문 기관, 인재 양성', type: 'highlight' as const },
  { year: 1434, event: '자격루 완성', desc: '장영실과 함께 자동 물시계 제작', type: 'highlight' as const },
  { year: 1441, event: '측우기 발명', desc: '세계 최초 강우량 측정 기구', type: 'highlight' as const },
  { year: 1443, event: '훈민정음 창제', desc: '28자 체계 완성', type: 'key' as const },
  { year: 1446, event: '훈민정음 반포', desc: '백성을 위한 새 문자 공식 선포', type: 'key' as const },
] as const;

// 집현전 학사 (한글 창제 핵심 인물)
export const JIPHYEON_SCHOLARS = [
  { name: '정인지', role: '훈민정음 해례 집필' },
  { name: '성삼문', role: '집현전 학사' },
  { name: '신숙주', role: '음운학 연구' },
  { name: '최항', role: '운서 편찬' },
  { name: '박팽년', role: '집현전 학사' },
  { name: '이개', role: '직제학' },
] as const;

// 핵심 통계
export const KEY_STATS = {
  hangulYear: 1443,         // 훈민정음 창제 연도
  hangulChars: 28,          // 훈민정음 초성 수 (현재 24자)
  reignYears: 32,           // 재위 기간 (1418-1450)
  inventions: 18,           // 과학 발명품 수 (추정)
  enthronementAge: 22,      // 즉위 나이
  jiphyeonScholars: 20,     // 집현전 학사 수
} as const;
