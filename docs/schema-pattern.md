# Remotion JSON Schema Design Pattern

## Core Principle: Renderer Owns the Contract

JSON 생성자(에이전트)와 렌더러(Remotion 컴포넌트) 사이에
**TypeScript 타입으로 된 계약서(schema.ts)** 가 없으면
렌더러가 추측해야 하고 → 버그 발생.

```
[에이전트 → JSON 생성]  →  [schema.ts 타입 검증]  →  [Remotion 렌더러]
         ↑                        ↑
  이 타입대로 만들어야 함       렌더러가 기준 소유
```

## Key Exports (schema.ts)

- `CompositionSpec` — 최상위 JSON 타입
- `AnyElement` (TextElement | ShapeElement | SvgPathElement)
- `resolvePosition(spec, anchorRect, selfSize)` — 앵커→픽셀 좌표 계산
- `validateCompositionSpec(spec)` — 런타임 검증, 에러 배열 반환

## 4 Common Mistakes

### 1. Canvas size not specified → overflow

```json
// ❌ 렌더러가 크기 추측
{ "backgroundColor": "#f0f1ec", "elements": [...] }

// ✅ 반드시 명시
{ "width": 1920, "height": 1080, "fps": 30, "elements": [...] }
```

### 2. fill / strokeColor confusion

```json
// ❌ color 하나로 퉁치면 fill인지 stroke인지 모름
"style": { "color": "transparent", "strokeWidth": 4 }

// ✅ 분리
"style": { "fill": "transparent", "strokeColor": "#cc2200", "strokeWidth": 4 }
```

### 3. anchorPoint not specified → position mismatch

```json
// ❌ 어느 모서리 기준인지 모름
"position": { "anchor": "text_CU", "offsetX": 50, "offsetY": 150 }

// ✅ 기준점 명시
"position": {
  "anchor": "text_CU",
  "anchorPoint": { "h": "left", "v": "bottom" },
  "selfAlign":   { "h": "left", "v": "top" },
  "offsetX": 50, "offsetY": 20
}
```

### 4. static + durationInFrames:0 ambiguity

```json
// ❌ 0프레임 표시? 항상 표시? 모호
"animation": { "type": "static", "durationInFrames": 0 }

// ✅ 전용 타입
"animation": { "type": "persistent" }
```
