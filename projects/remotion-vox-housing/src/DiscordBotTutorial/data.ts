// ============================================================
// DiscordBotTutorial — 데이터 상수
// ============================================================

export const STEP1_ITEMS = [
  "Discord Developer Portal 접속",
  "New Application 클릭",
  "Bot 탭 → Token 복사",
  "Intents 3개 켜기",
] as const;

export const STEP4_COMMANDS = [
  { cmd: "/인증시작", desc: "스레드 생성" },
  { cmd: "#인증 + 텍스트/이미지", desc: "✅ 체크" },
  { cmd: "/현황", desc: "현재 상태 확인" },
] as const;

export const MOCK_MEMBERS = [
  { name: "지수", checked: false },
  { name: "민준", checked: false },
  { name: "서연", checked: false },
  { name: "현우", checked: false },
  { name: "나연", checked: false },
] as const;

export const STEP3_COMMANDS = [
  "pip install discord.py",
  "python3 bot.py",
] as const;

export const STEP3_OUTPUT = "[OK] 봇 로그인 완료!";

export const BRANDING = "@noonoji" as const;
