#!/usr/bin/env python3
"""
스프라이트 시트를 개별 프레임으로 분리하는 스크립트

Usage:
    python split_sprite_sheet.py <sprite_sheet.png> <output_folder> [--cols 4] [--rows 4]

Example:
    python split_sprite_sheet.py walk_cycle.png public/sprite/noonoji --cols 4 --rows 4
"""

import argparse
from pathlib import Path
from PIL import Image


def split_sprite_sheet(
    sprite_path: str,
    output_dir: str,
    cols: int = 4,
    rows: int = 4,
    prefix: str = "frame_"
) -> list[str]:
    """
    스프라이트 시트를 개별 프레임으로 분리

    Args:
        sprite_path: 스프라이트 시트 이미지 경로
        output_dir: 출력 폴더 경로
        cols: 가로 프레임 수
        rows: 세로 프레임 수
        prefix: 출력 파일명 접두사

    Returns:
        생성된 파일 경로 리스트
    """
    # 이미지 로드
    img = Image.open(sprite_path)
    width, height = img.size

    # 프레임 크기 계산
    frame_width = width // cols
    frame_height = height // rows

    print(f"스프라이트 시트: {width}x{height}")
    print(f"프레임 크기: {frame_width}x{frame_height}")
    print(f"총 프레임 수: {cols * rows}")

    # 출력 폴더 생성
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)

    # 프레임 분리
    created_files = []
    frame_num = 0

    for row in range(rows):
        for col in range(cols):
            # 프레임 영역 계산
            left = col * frame_width
            top = row * frame_height
            right = left + frame_width
            bottom = top + frame_height

            # 프레임 추출
            frame = img.crop((left, top, right, bottom))

            # 파일 저장
            filename = f"{prefix}{str(frame_num).zfill(2)}.png"
            filepath = output_path / filename
            frame.save(filepath, "PNG")

            created_files.append(str(filepath))
            print(f"  생성: {filename}")

            frame_num += 1

    print(f"\n✅ {len(created_files)}개 프레임 생성 완료!")
    print(f"   출력 폴더: {output_path}")

    return created_files


def main():
    parser = argparse.ArgumentParser(
        description="스프라이트 시트를 개별 프레임으로 분리"
    )
    parser.add_argument("sprite_sheet", help="스프라이트 시트 이미지 경로")
    parser.add_argument("output_dir", help="출력 폴더 경로")
    parser.add_argument("--cols", type=int, default=4, help="가로 프레임 수 (기본: 4)")
    parser.add_argument("--rows", type=int, default=4, help="세로 프레임 수 (기본: 4)")
    parser.add_argument("--prefix", default="frame_", help="파일명 접두사 (기본: frame_)")

    args = parser.parse_args()

    split_sprite_sheet(
        args.sprite_sheet,
        args.output_dir,
        cols=args.cols,
        rows=args.rows,
        prefix=args.prefix
    )


if __name__ == "__main__":
    main()
