// data.ts — AiJobCheatKeyV2 text content

export const DATA = {
  // Scene 1: 타이틀 훅
  title: {
    crtMain: 'AI 취업 치트키',
    subtitle: '1일 만에 끝내는',
    subtitleAccent: '합격',
    subtitleEnd: ' 시스템',
  },

  // Scene 2: 고민 3가지
  concerns: {
    heading: '취준생의 현실',
    cards: [
      { icon: '📋', title: '기업조사 시간없음', desc: '수십 개 기업을 언제 다 조사해?' },
      { icon: '📄', title: '경험 어필 못함',    desc: '내 경험을 어떻게 스펙으로 만들지?' },
      { icon: '❓', title: '면접 불안',          desc: '예상 질문도 모르고 면접장에?' },
    ],
    reveal: '이게 전부 해결된다면?',
  },

  // Scene 3: 스텝 프로세스
  steps: {
    heading: '5단계로 끝내기',
    steps: [
      { num: 1, label: 'STEP 1', text: '접속하기' },
      { num: 2, label: 'STEP 2', text: '프롬프트 복사' },
      { num: 3, label: 'STEP 3', text: '입력+사고모드' },
      { num: 4, label: 'STEP 4', text: 'Canvas+내용' },
      { num: 5, label: 'STEP 5', text: '엔터→완성!' },
    ],
  },

  // Scene 4: 프롬프트 터미널
  terminal: {
    title: 'Terminal',
    promptLines: [
      '> 세계적인 프레젠테이션 디자이너처럼',
      '> Blue & Typography 전략으로',
      '> 합격 자소서를 작성해줘',
    ],
    highlightWords: ['Blue', 'Typography', '합격'],
    ctaLabel: '복사해서 바로 사용',
  },

  // Scene 5: 강의 3가지
  courses: {
    heading: '이 강의 하나로',
    courses: [
      { num: 1, title: '10분', titleEnd: ' 기업분석', desc: 'AI로 핵심만 뽑아내기' },
      { num: 2, title: '경험 → ', titleAccent: '스펙', desc: '내 이야기를 무기로 변환' },
      { num: 3, title: 'AI', titleEnd: ' 모의면접', desc: '실전처럼 준비하기' },
    ],
  },

  // Scene 6: 호스트 눈오지
  host: {
    name: '눈오지',
    badges: [
      'AI 취뽀 성공',
      '지피터스 운영진',
      'AIOF 강사',
      '해커톤 우승',
    ],
  },

  // Scene 7: CTA
  cta: {
    subtitle: '26년 1월말 오픈',
    button: '사전 신청',
    note: '선착순 마감',
  },
} as const;
