#!/usr/bin/env python3
"""
스프라이트 시트를 개별 프레임으로 분리

Usage:
    python split_sprite_sheet.py <sprite_sheet.png> <output_name> [--cols 4] [--rows 4]

Example:
    python split_sprite_sheet.py noonoji_walk.png noonoji --cols 4 --rows 4
    → public/sprite/noonoji/frame_00.png ~ frame_15.png 생성
"""

import argparse
from pathlib import Path
from PIL import Image


def split_sprite_sheet(
    sprite_path: str,
    output_name: str,
    cols: int = 4,
    rows: int = 4,
) -> list[str]:
    """스프라이트 시트를 개별 프레임으로 분리"""

    img = Image.open(sprite_path)
    width, height = img.size

    frame_width = width // cols
    frame_height = height // rows

    print(f"📦 스프라이트: {width}x{height}")
    print(f"🖼️  프레임 크기: {frame_width}x{frame_height}")
    print(f"🔢 총 프레임: {cols * rows}")

    # 출력 폴더: public/sprite/{output_name}/
    script_dir = Path(__file__).parent
    output_dir = script_dir.parent / "public" / "sprite" / output_name
    output_dir.mkdir(parents=True, exist_ok=True)

    created_files = []
    frame_num = 0

    for row in range(rows):
        for col in range(cols):
            left = col * frame_width
            top = row * frame_height
            right = left + frame_width
            bottom = top + frame_height

            frame = img.crop((left, top, right, bottom))

            filename = f"frame_{str(frame_num).zfill(2)}.png"
            filepath = output_dir / filename
            frame.save(filepath, "PNG")

            created_files.append(str(filepath))
            print(f"  ✅ {filename}")

            frame_num += 1

    print(f"\n🎉 {len(created_files)}개 프레임 생성!")
    print(f"   📁 {output_dir}")

    return created_files


def main():
    parser = argparse.ArgumentParser(description="스프라이트 시트 분리")
    parser.add_argument("sprite_sheet", help="스프라이트 시트 이미지")
    parser.add_argument("output_name", help="출력 폴더명 (예: noonoji)")
    parser.add_argument("--cols", type=int, default=4, help="가로 프레임 수")
    parser.add_argument("--rows", type=int, default=4, help="세로 프레임 수")

    args = parser.parse_args()

    split_sprite_sheet(
        args.sprite_sheet,
        args.output_name,
        cols=args.cols,
        rows=args.rows,
    )


if __name__ == "__main__":
    main()
