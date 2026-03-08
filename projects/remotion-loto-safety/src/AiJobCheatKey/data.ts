// data.ts — AiJobCheatKey scene text content

export const SCENE_DATA = {
  hook: {
    question: '취업 준비, 막막하신가요?',
    title: 'AI 취업 치트키',
    subtitle: '1일 만에 끝내는 합격 시스템',
  },

  concerns: {
    sceneTitle: '이런 고민, 있지 않으신가요?',
    cards: [
      {
        keyword: '기업 조사',
        sub: '지원 기업 분석에 하루가 꼬박 걸린다',
      },
      {
        keyword: '경험 정리',
        sub: '내 경험을 어떻게 어필해야 할지 모르겠다',
      },
      {
        keyword: '면접 대비',
        sub: '면접 질문 예상이 안 돼서 불안하다',
      },
    ],
  },

  geminiIntro: {
    impact: '해결책은 이미 있습니다',
    url: 'gemini.google.com',
  },

  terminalPrompt: {
    titleBar: 'prompt.md',
    lines: [
      {
        text: '당신은 세계적인 수준의 프레젠테이션 디자이너입니다.',
        color: 'default' as const,
      },
      {
        text: '## 1. 디자인 컨셉',
        color: 'keyword' as const,
      },
      {
        text: '스타일: "Blue & Typography"',
        color: 'keyValue' as const,
      },
      {
        text: '색상: Royal Blue (#2563eb)',
        color: 'keyValueHex' as const,
      },
    ],
  },

  stepByStep: {
    steps: [
      { num: 1, text: 'Gemini 접속' },
      { num: 2, text: '프롬프트 복사' },
      { num: 3, text: '프롬프트 입력' },
      { num: 4, text: 'Canvas 모드 선택' },
      { num: 5, text: 'Canvas 열기' },
      { num: 6, text: '내용 입력' },
      { num: 7, text: '엔터' },
      { num: 8, text: '결과 완성!' },
    ],
  },

  resultReveal: {
    badge: '10분 만에 완성',
  },

  courseContent: {
    sceneTitle: '이 강의에서 배우는 것',
    items: [
      { num: '01', text: 'AI로 기업 분석 자동화하는 법' },
      { num: '02', text: '합격하는 자소서 프롬프트 설계' },
      { num: '03', text: 'AI 면접관으로 실전 연습하기' },
    ],
  },

  hostIntro: {
    name: '눈오지',
    credentials: [
      'AI 취뽀 성공',
      '지피터스 운영진',
      'AIOF 강사',
      '해커톤 우승',
    ],
  },

  cta: {
    headline: '지금 바로 시작하세요',
    subtitle: '26년 1월 말 오픈 예정',
    button: '사전 신청하기',
    caption: '사전 신청 링크는 설명란에',
  },
} as const;
