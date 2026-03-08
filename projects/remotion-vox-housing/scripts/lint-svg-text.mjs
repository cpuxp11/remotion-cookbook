#!/usr/bin/env node
// ============================================================
// Layout Linter — SVG <text> 간격 검증 스크립트
// Step 3.5: 렌더 전에 실행하여 텍스트 겹침을 기계적으로 차단
//
// 사용법: node scripts/lint-svg-text.mjs src/ChatGPTvsClaude/scenes/*.tsx
// 종료코드: 0 = 통과, 1 = 겹침 발견
// ============================================================
import { readFileSync } from "fs";
import { basename } from "path";

const MULTIPLIER = 1.3; // baseline 간격 >= max(fs1, fs2) * 1.3

// ── TSX에서 SVG <text> y와 fontSize 추출 ──
// 패턴: <text ... y={expr} ... fontSize={expr} ...>
// expr은 숫자 리터럴, 변수, 또는 간단한 산술식
function extractTextElements(source, filePath) {
  const elements = [];

  // <text 또는 <tspan 태그에서 y와 fontSize 추출
  const tagRegex = /<(?:text|tspan)\b[^>]*>/gs;
  let match;

  while ((match = tagRegex.exec(source)) !== null) {
    const tag = match[0];
    const line = source.substring(0, match.index).split("\n").length;

    // y 속성 추출
    const yMatch = tag.match(/\by[=]\{([^}]+)\}/);
    // fontSize 속성 추출
    const fsMatch = tag.match(/fontSize[=]\{([^}]+)\}/);

    if (yMatch && fsMatch) {
      elements.push({
        file: basename(filePath),
        line,
        yExpr: yMatch[1].trim(),
        fsExpr: fsMatch[1].trim(),
      });
    }
  }

  return elements;
}

// ── 상수/변수 테이블 구축 ──
function buildConstMap(source) {
  const map = new Map();

  // const FOO = 123; 패턴
  const constRegex = /const\s+(\w+)\s*=\s*([^;]+);/g;
  let m;
  while ((m = constRegex.exec(source)) !== null) {
    const val = tryEval(m[2].trim(), map);
    if (val !== null) map.set(m[1], val);
  }

  // type.body, type.caption 등 (reels 기준 하드코딩)
  // 에이전트가 getTokens("dark", "reels")를 쓰므로 reels TYPE 값 사용
  map.set("type.body", 44);
  map.set("type.caption", 32);
  map.set("type.label", 38);
  map.set("type.title", 64);
  map.set("type.subtitle", 48);

  return map;
}

// ── 간단한 산술 표현식 평가 ──
function tryEval(expr, constMap) {
  // 순수 숫자
  if (/^-?\d+(\.\d+)?$/.test(expr)) return parseFloat(expr);

  // 변수 치환 후 재평가
  let resolved = expr;
  for (const [k, v] of constMap) {
    // type.body → 44 등
    resolved = resolved.replaceAll(k, String(v));
  }

  // 안전한 산술만 허용 (숫자, +, -, *, /, (, ), 공백)
  if (/^[\d\s+\-*/().]+$/.test(resolved)) {
    try {
      const result = Function(`"use strict"; return (${resolved})`)();
      if (typeof result === "number" && isFinite(result)) return result;
    } catch {
      // 평가 실패 → null
    }
  }

  return null;
}

// ── 메인: 같은 <g> 그룹 내 text 쌍 검증 ──
function lintFile(filePath) {
  const source = readFileSync(filePath, "utf-8");
  const constMap = buildConstMap(source);
  const elements = extractTextElements(source, filePath);
  const errors = [];

  // <g> 그룹 추출 — 간단하게 <g ...>...</g> 블록 단위
  const gRegex = /<g\b[^>]*>([\s\S]*?)<\/g>/g;
  let gMatch;

  while ((gMatch = gRegex.exec(source)) !== null) {
    const gBlock = gMatch[1];
    const gStart = source.substring(0, gMatch.index).split("\n").length;

    // 이 <g> 안의 text 요소들
    const texts = [];
    const textRegex = /<text\b[^>]*>/gs;
    let tMatch;

    while ((tMatch = textRegex.exec(gBlock)) !== null) {
      const tag = tMatch[0];
      const line = gStart + gBlock.substring(0, tMatch.index).split("\n").length - 1;

      const yMatch = tag.match(/\by[=]\{([^}]+)\}/);
      const fsMatch = tag.match(/fontSize[=]\{([^}]+)\}/);

      if (yMatch && fsMatch) {
        const yVal = tryEval(yMatch[1].trim(), constMap);
        const fsVal = tryEval(fsMatch[1].trim(), constMap);

        if (yVal !== null && fsVal !== null) {
          texts.push({ line, y: yVal, fontSize: fsVal, yExpr: yMatch[1].trim(), fsExpr: fsMatch[1].trim() });
        }
      }
    }

    // 쌍별 검증
    texts.sort((a, b) => a.y - b.y);
    for (let i = 0; i < texts.length - 1; i++) {
      const upper = texts[i];
      const lower = texts[i + 1];
      const gap = lower.y - upper.y;
      const minGap = Math.max(upper.fontSize, lower.fontSize) * MULTIPLIER;

      if (gap < minGap) {
        const deficit = Math.ceil(minGap - gap);
        errors.push({
          file: basename(filePath),
          line1: upper.line,
          line2: lower.line,
          y1: upper.y,
          y2: lower.y,
          fs1: upper.fontSize,
          fs2: lower.fontSize,
          gap,
          minGap: Math.ceil(minGap),
          deficit,
          fix: `lower text의 y를 ${deficit}px 아래로 이동 (${lower.y} → ${lower.y + deficit})`,
        });
      }
    }
  }

  return errors;
}

// ── CLI ──
const files = process.argv.slice(2);
if (files.length === 0) {
  console.log("Usage: node scripts/lint-svg-text.mjs src/<Project>/scenes/*.tsx");
  process.exit(0);
}

let totalErrors = 0;

for (const file of files) {
  const errors = lintFile(file);
  for (const e of errors) {
    totalErrors++;
    console.error(
      `\x1b[31mFAIL\x1b[0m ${e.file}:${e.line1}-${e.line2} ` +
      `gap=${e.gap}px < min=${e.minGap}px (fs ${e.fs1}/${e.fs2}). ` +
      `Fix: ${e.fix}`
    );
  }
}

if (totalErrors === 0) {
  console.log(`\x1b[32mPASS\x1b[0m ${files.length} file(s) checked, no SVG text overlap found.`);
  process.exit(0);
} else {
  console.error(`\n\x1b[31m${totalErrors} overlap(s) found.\x1b[0m Fix and re-run.`);
  process.exit(1);
}
