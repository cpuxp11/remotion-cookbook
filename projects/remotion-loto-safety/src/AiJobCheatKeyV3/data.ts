// data.ts — AiJobCheatKeyV3 content (no emojis)

export const DATA = {
  title: {
    lines: ['AI', '취업', '치트키'] as const,
    sub: '1일 만에 끝내는',
    subAccent: '합격',
    subEnd: ' 시스템',
  },
  concerns: {
    heading: ['취준생의', '현실'] as const,
    items: [
      { num: '01', title: '기업조사 시간없음', desc: '수십 개 기업을 언제 다 조사해?' },
      { num: '02', title: '경험 어필 못함',    desc: '내 경험을 어떻게 스펙으로 만들지?' },
      { num: '03', title: '면접 불안',          desc: '예상 질문도 모르고 면접장에?' },
    ] as const,
    reveal: '이게 전부 해결된다면?',
  },
  steps: {
    heading: ['5단계로', '끝내기'] as const,
    items: [
      { num: '1', text: '접속하기' },
      { num: '2', text: '프롬프트 복사' },
      { num: '3', text: '입력+사고모드' },
      { num: '4', text: 'Canvas+내용' },
      { num: '5', text: '엔터→완성!' },
    ] as const,
  },
  terminal: {
    lines: [
      '> 세계적인 프레젠테이션 디자이너처럼',
      '> Blue & Typography 전략으로',
      '> 합격 자소서를 작성해줘',
    ] as const,
    highlightWords: ['Blue', 'Typography', '합격'] as const,
    cta: '복사해서 바로 사용',
  },
  courses: {
    heading: ['이 강의', '하나로'] as const,
    items: [
      { accent: '10분', title: ' 기업분석', desc: 'AI로 핵심만 뽑아내기' },
      { accent: '',     title: '경험 → ',  accentEnd: '스펙', desc: '내 이야기를 무기로 변환' },
      { accent: 'AI',   title: ' 모의면접', desc: '실전처럼 준비하기' },
    ] as const,
  },
  host: {
    name: '눈오지',
    credentials: ['AI 취뽀 성공', '지피터스 운영진', 'AIOF 강사', '해커톤 우승'] as const,
  },
  cta: {
    main: '사전 신청',
    date: '26년 1월말 오픈',
    urgency: '선착순 마감',
  },
} as const;
