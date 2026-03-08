# Sprite Animation Project

스프라이트 시트를 이용한 캐릭터 걷기 애니메이션

## 사용법

### 1. 설치
```bash
cd sprite-project
npm install
```

### 2. 스프라이트 시트 분리
```bash
# 4x4 그리드 (16프레임) 기준
python scripts/split_sprite_sheet.py <스프라이트시트.png> <이름> --cols 4 --rows 4

# 예시
python scripts/split_sprite_sheet.py ~/Downloads/noonoji_walk.png noonoji
```

### 3. 미리보기
```bash
npm run dev
# → http://localhost:3000
```

### 4. 렌더링
```bash
npm run build
# → out/walk.mp4
```

## 폴더 구조
```
sprite-project/
├── public/
│   └── sprite/
│       └── noonoji/          # 스프라이트 이름
│           ├── frame_00.png
│           ├── frame_01.png
│           └── ...
├── src/
│   ├── index.ts
│   ├── Root.tsx
│   └── SpriteWalk.tsx
└── scripts/
    └── split_sprite_sheet.py
```

## Props

| prop | type | default | 설명 |
|------|------|---------|------|
| spriteName | string | - | 스프라이트 폴더명 |
| totalFrames | number | 16 | 총 프레임 수 |
| frameDuration | number | 3 | 프레임당 지속 시간 |
| characterSize | number | 400 | 캐릭터 크기(px) |
| backgroundColor | string | #f5f5f5 | 배경색 |
