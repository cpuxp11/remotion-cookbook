#!/usr/bin/env python3
"""
PSD 파일에서 레이어 추출 - 말풍선 분리 + 배경 합성
핵심: pixel 레이어만 직접 합성, 말풍선 레이어 제외
"""

import os
import json
import re
import argparse
from pathlib import Path
from psd_tools import PSDImage
from PIL import Image

# 말풍선/대사 레이어 이름 패턴
BUBBLE_PATTERNS = [
    "대사", "@noon.oji", "썸네일",
    # 실제 대사 텍스트들
    "아니요", "이렇게 되면", "보통 경력", "3년간 취준생",
    "저는 3년간", "그것도 다닌지", "하지만 연봉", "사실 공공기관",
    "공공기관에서", "4년 무경력", "심지어 3년", "이 상황에서",
    "그런데 또 문제", "바로1일만에", "심지어 저는", "하지만 저는 하루만에",
    "그 비밀은", "다음 화에", "3년 준비한", "저 그만",
    "그런데 퇴사", "회사에 평생", "대체 멀쩡한", "그건 나중에",
    "바로 커리어", "공공기관", "퇴사요",
]

def is_bubble_layer(layer) -> bool:
    """레이어가 말풍선인지 확인 (그룹 기반)"""
    name = layer.name or ""

    # 1. 부모 그룹이 "대사" 또는 "나레이션"이면 말풍선
    parent = layer.parent
    while parent:
        parent_name = parent.name or ""
        if parent_name in ["대사", "나레이션"]:
            return True
        parent = parent.parent

    # 2. 명시적 패턴 매칭 (워터마크 등)
    for pattern in BUBBLE_PATTERNS:
        if pattern in name:
            return True

    # 3. 배경 레이어 제외
    bg_patterns = ["용지", "이펙트", "색칠용", "배경용", "그림자용",
                   "컷 2 복사", "펜선", "콘티선", "효과선", "레이어 1",
                   "레이어 2", "면접덜덜", "쓰러진눈오지", "털", "썩",
                   "합격", "공시 재도전", "공시 포기", "다음화에 계속"]
    for pattern in bg_patterns:
        if pattern in name:
            return False

    return False

def sanitize_filename(name: str) -> str:
    """파일명에 사용할 수 없는 문자 제거"""
    sanitized = re.sub(r'[<>:"/\\|?*]', '_', name)
    sanitized = sanitized.replace(' ', '_')
    sanitized = re.sub(r'_+', '_', sanitized)
    return sanitized[:50]

def extract_psd_layers(psd_path: Path, output_dir: Path):
    """PSD 파일에서 레이어 추출"""

    psd = PSDImage.open(psd_path)
    panel_name = psd_path.stem

    panel_output = output_dir / panel_name
    panel_output.mkdir(parents=True, exist_ok=True)

    print(f"\n{'='*60}")
    print(f"처리 중: {psd_path.name}")
    print(f"크기: {psd.width}x{psd.height}")
    print(f"{'='*60}")

    bubbles = []

    # 캔버스 생성 (배경 합성용)
    canvas = Image.new('RGBA', (psd.width, psd.height), (0, 0, 0, 0))

    # 모든 레이어 순회
    for idx, layer in enumerate(psd.descendants()):
        if not layer.visible:
            continue

        layer_name = layer.name or f"layer_{idx}"
        is_bubble = is_bubble_layer(layer)

        # 그룹은 스킵 (자식 pixel 레이어가 개별 처리됨)
        if layer.kind == 'group':
            status = "SKIP(말풍선그룹)" if is_bubble else "GROUP"
            print(f"  [{idx:02d}] [{status}] {layer_name}")
            continue

        # pixel 레이어 처리
        if layer.kind == 'pixel':
            if is_bubble:
                print(f"  [{idx:02d}] [말풍선] {layer_name}")
                # 말풍선 추출
                try:
                    layer_img = layer.composite()
                    if layer_img:
                        safe_name = sanitize_filename(layer_name)
                        layer_filename = f"{idx:02d}_{safe_name}.png"
                        layer_path = panel_output / layer_filename
                        layer_img.save(layer_path)

                        bubbles.append({
                            'id': idx,
                            'name': layer_name,
                            'filename': layer_filename,
                            'x': layer.left,
                            'y': layer.top,
                            'width': layer.width,
                            'height': layer.height
                        })
                except Exception as e:
                    print(f"    ⚠️ 추출 실패: {e}")
            else:
                print(f"  [{idx:02d}] [배경] {layer_name}")
                # 배경에 합성
                try:
                    layer_img = layer.composite()
                    if layer_img:
                        canvas.alpha_composite(layer_img, (layer.left, layer.top))
                except Exception as e:
                    print(f"    ⚠️ 합성 실패: {e}")

    # 배경 저장
    bg_path = panel_output / "background_no_bubbles.png"
    canvas.save(bg_path)
    print(f"\n✅ 배경 저장: {bg_path.name}")

    # 전체 이미지도 저장 (참고용)
    full_composite = psd.composite()
    full_path = panel_output / "background_full.png"
    full_composite.save(full_path)

    # 메타데이터 저장
    metadata = {
        'panel': panel_name,
        'source': psd_path.name,
        'width': psd.width,
        'height': psd.height,
        'bubbles': bubbles,
        'bubble_count': len(bubbles)
    }

    meta_path = panel_output / "metadata.json"
    with open(meta_path, 'w', encoding='utf-8') as f:
        json.dump(metadata, f, ensure_ascii=False, indent=2)

    print(f"✅ 메타데이터 저장: {meta_path.name}")
    print(f"✅ 말풍선 {len(bubbles)}개 추출 완료")

    return metadata


def main():
    parser = argparse.ArgumentParser(description='PSD 파일에서 레이어 추출')
    parser.add_argument('-i', '--input', required=True, help='PSD 파일이 있는 폴더')
    parser.add_argument('-o', '--output', required=True, help='출력 폴더')
    args = parser.parse_args()

    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    # 입력/출력 경로 (상대경로면 project_root 기준)
    psd_dir = Path(args.input)
    if not psd_dir.is_absolute():
        psd_dir = project_root / psd_dir

    output_dir = Path(args.output)
    if not output_dir.is_absolute():
        output_dir = project_root / output_dir

    psd_files = sorted(psd_dir.glob("*.psd"))

    if not psd_files:
        print(f"❌ PSD 파일을 찾을 수 없습니다: {psd_dir}")
        return

    print(f"발견된 PSD 파일: {len(psd_files)}개")
    output_dir.mkdir(parents=True, exist_ok=True)

    all_panels = []

    for psd_path in psd_files:
        try:
            metadata = extract_psd_layers(psd_path, output_dir)
            all_panels.append(metadata)
        except Exception as e:
            print(f"❌ 오류 발생 ({psd_path.name}): {e}")
            import traceback
            traceback.print_exc()

    summary_path = output_dir / "panels_summary.json"
    with open(summary_path, 'w', encoding='utf-8') as f:
        json.dump({
            'total_panels': len(all_panels),
            'panels': all_panels
        }, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"🎉 전체 처리 완료!")
    print(f"   패널 수: {len(all_panels)}")
    print(f"   출력 위치: {output_dir}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()
