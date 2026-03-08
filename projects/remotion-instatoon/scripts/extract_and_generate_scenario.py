#!/usr/bin/env python3
"""
PSD 텍스트 추출 → 시나리오/나레이션 표시 → TTS 생성 파이프라인
1. PSD에서 텍스트 추출
2. 시나리오와 나레이션을 팝업으로 표시
3. 사용자 확인 후 TTS 생성
4. Remotion용 project.json 생성
"""

import argparse
import json
import re
import subprocess
import tkinter as tk
from tkinter import messagebox, scrolledtext, ttk
from datetime import datetime
from pathlib import Path
from typing import List, Dict

from PIL import Image
from psd_tools import PSDImage


# ── 설정 ────────────────────────────────────────────────────────────────────

DEFAULT_CONFIG = {
    "allowed_fonts": [
        "SeoulNamsanCL",           # 나레이션
        "KoPubWorldDotumBold",      # 대사
        "Cafe24Ssurround",          # 강조
    ],
    "exclude_patterns": [
        "@noon.oji",
        "3년간 취준생 그게 제 직업",
        "다음화에 계속",
    ],
    "font_type_map": {
        "SeoulNamsanCL": "narration",
        "KoPubWorldDotumBold": "dialogue",
        "Cafe24Ssurround": "emphasis",
    },
}


# ── PSD 텍스트 추출 ─────────────────────────────────────────────────────────

def get_font_name(layer) -> str:
    """레이어의 폰트 이름 추출"""
    try:
        if hasattr(layer, "resource_dict") and layer.resource_dict:
            rd = layer.resource_dict
            if "FontSet" in rd and rd["FontSet"]:
                font_entry = rd["FontSet"][0]
                if hasattr(font_entry, "get"):
                    font_name = font_entry.get("Name", "")
                elif isinstance(font_entry, dict):
                    font_name = font_entry.get("Name", "")
                else:
                    font_name = font_entry["Name"] if "Name" in font_entry else ""
                return str(font_name).strip("'\"")
    except Exception:
        pass
    return "Unknown"


def extract_texts_from_psd(psd_path: Path, config: dict) -> List[Dict]:
    """PSD 파일에서 텍스트 추출"""
    psd = PSDImage.open(psd_path)
    texts = []

    print(f"\n처리 중: {psd_path.name}")

    for layer in psd.descendants():
        if layer.kind != "type":
            continue

        text = ""
        if hasattr(layer, "text") and layer.text:
            text = layer.text.replace("\r", " ").replace("\n", " ").strip()
        if not text:
            continue

        # 제외 패턴 체크
        excluded = False
        for pattern in config["exclude_patterns"]:
            if pattern in text:
                excluded = True
                break
        if excluded:
            continue

        font_name = get_font_name(layer)

        # 폰트 확인
        font_allowed = any(f in font_name for f in config["allowed_fonts"])
        if not font_allowed:
            continue

        # 텍스트 타입 결정
        text_type = "other"
        for fk, tv in config["font_type_map"].items():
            if fk in font_name:
                text_type = tv
                break

        texts.append({
            "text": text,
            "type": text_type,
            "font": font_name,
            "x": int(layer.left),
            "y": int(layer.top),
        })

    # Y좌표 기준으로 정렬 (읽기 순서)
    texts.sort(key=lambda t: (t["y"], t["x"]))

    return texts


# ── 시나리오/나레이션 팝업 표시 ─────────────────────────────────────────────

class ScenarioDialog:
    """시나리오/나레이션 편집 다이얼로그"""

    def __init__(self, panel_texts: List[Dict], panel_name: str):
        self.panel_texts = panel_texts
        self.panel_name = panel_name
        self.result = None

        # 메인 윈도우 생성
        self.root = tk.Tk()
        self.root.title(f"시나리오 확인 - {panel_name}")
        self.root.geometry("800x600")

        # 프레임 구성
        self.create_widgets()

    def create_widgets(self):
        """UI 위젯 생성"""

        # 상단 라벨
        label = tk.Label(self.root, text=f"패널: {self.panel_name}", font=("Arial", 14, "bold"))
        label.pack(pady=10)

        # 탭 구성
        notebook = ttk.Notebook(self.root)
        notebook.pack(fill="both", expand=True, padx=10, pady=5)

        # 시나리오 탭
        scenario_frame = ttk.Frame(notebook)
        notebook.add(scenario_frame, text="시나리오 (대사)")

        # 나레이션 탭
        narration_frame = ttk.Frame(notebook)
        notebook.add(narration_frame, text="나레이션")

        # 시나리오 텍스트 영역
        self.scenario_text = scrolledtext.ScrolledText(scenario_frame, height=15, width=80, font=("Arial", 12))
        self.scenario_text.pack(fill="both", expand=True, padx=10, pady=10)

        # 나레이션 텍스트 영역
        self.narration_text = scrolledtext.ScrolledText(narration_frame, height=15, width=80, font=("Arial", 12))
        self.narration_text.pack(fill="both", expand=True, padx=10, pady=10)

        # 텍스트 채우기
        scenarios = []
        narrations = []

        for text_info in self.panel_texts:
            if text_info["type"] == "dialogue":
                scenarios.append(text_info["text"])
            elif text_info["type"] == "narration":
                narrations.append(text_info["text"])
            elif text_info["type"] == "emphasis":
                scenarios.append(f"[강조] {text_info['text']}")

        self.scenario_text.insert("1.0", "\n\n".join(scenarios))
        self.narration_text.insert("1.0", "\n\n".join(narrations))

        # 하단 버튼
        button_frame = tk.Frame(self.root)
        button_frame.pack(pady=10)

        tk.Button(button_frame, text="확인", command=self.on_ok, bg="green", fg="white", width=15).pack(side="left", padx=5)
        tk.Button(button_frame, text="취소", command=self.on_cancel, bg="red", fg="white", width=15).pack(side="left", padx=5)

    def on_ok(self):
        """확인 버튼 클릭"""
        scenario = self.scenario_text.get("1.0", "end-1c").strip()
        narration = self.narration_text.get("1.0", "end-1c").strip()

        self.result = {
            "scenario": scenario.split("\n\n") if scenario else [],
            "narration": narration.split("\n\n") if narration else [],
        }
        self.root.destroy()

    def on_cancel(self):
        """취소 버튼 클릭"""
        self.result = None
        self.root.destroy()

    def show(self):
        """다이얼로그 표시"""
        self.root.mainloop()
        return self.result


# ── TTS 생성 ────────────────────────────────────────────────────────────────

def generate_tts(text: str, output_path: Path, voice: str = "Yuna", rate: int = 200) -> float:
    """macOS say 명령으로 TTS 생성"""

    # 임시 AIFF 파일
    temp_aiff = output_path.with_suffix(".aiff")

    # TTS 생성
    cmd = ["say", "-v", voice, "-r", str(rate), "-o", str(temp_aiff), text]
    subprocess.run(cmd, check=True)

    # AIFF → MP3 변환
    cmd = ["ffmpeg", "-i", str(temp_aiff), "-acodec", "mp3", "-ab", "192k", str(output_path), "-y"]
    subprocess.run(cmd, check=True, capture_output=True)

    # 임시 파일 삭제
    temp_aiff.unlink()

    # 재생 시간 확인
    cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(output_path)]
    result = subprocess.run(cmd, capture_output=True, text=True)
    duration_info = json.loads(result.stdout)
    duration = float(duration_info["format"]["duration"])

    return duration


# ── 메인 파이프라인 ─────────────────────────────────────────────────────────

def process_panel(psd_path: Path, config: dict, output_dir: Path) -> dict:
    """단일 패널 처리"""

    panel_stem = psd_path.stem
    match = re.search(r"(\d+)$", panel_stem)
    panel_num = int(match.group(1)) if match else 0
    panel_id = f"{panel_num:03d}"

    print(f"\n{'='*60}")
    print(f"패널 {panel_id}: {psd_path.name}")
    print(f"{'='*60}")

    # 1. 텍스트 추출
    texts = extract_texts_from_psd(psd_path, config)
    print(f"추출된 텍스트: {len(texts)}개")

    if not texts:
        print("텍스트가 없습니다.")
        return None

    # 2. 시나리오/나레이션 팝업 표시
    dialog = ScenarioDialog(texts, f"Panel {panel_id}")
    result = dialog.show()

    if not result:
        print("사용자가 취소했습니다.")
        return None

    print(f"시나리오: {len(result['scenario'])}개")
    print(f"나레이션: {len(result['narration'])}개")

    # 3. 패널 디렉토리 생성
    panel_dir = output_dir / "panels" / f"panel_{panel_id}"
    panel_dir.mkdir(parents=True, exist_ok=True)

    audio_dir = output_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    # 4. 배경 이미지 저장 (전체 합성)
    psd = PSDImage.open(psd_path)
    try:
        bg_image = psd.composite()
        bg_path = panel_dir / "background.png"
        bg_image.save(bg_path)
        print(f"배경 저장: {bg_path.name}")
    except Exception as e:
        print(f"배경 생성 실패: {e}")
        return None

    # 5. TTS 생성 및 버블 데이터 구성
    bubbles = []
    all_texts = []

    # 시나리오 (대사)
    for idx, text in enumerate(result["scenario"]):
        if not text.strip():
            continue
        clean_text = text.replace("[강조]", "").strip()
        all_texts.append(("dialogue", clean_text))

    # 나레이션
    for idx, text in enumerate(result["narration"]):
        if not text.strip():
            continue
        all_texts.append(("narration", text))

    # TTS 생성
    for idx, (text_type, text) in enumerate(all_texts):
        audio_filename = f"{panel_id}_{idx:03d}.mp3"
        audio_path = audio_dir / audio_filename

        # 음성 선택 (대사는 Yuna, 나레이션은 낮은 톤)
        voice = "Yuna" if text_type == "dialogue" else "Yuna"
        rate = 200 if text_type == "dialogue" else 180

        try:
            duration = generate_tts(text, audio_path, voice, rate)
            print(f"  TTS 생성: {audio_filename} ({duration:.2f}초)")
        except Exception as e:
            print(f"  TTS 실패: {e}")
            duration = 3.0  # 기본값

        bubbles.append({
            "id": idx,
            "text": text,
            "type": text_type,
            "audio": f"audio/{audio_filename}",
            "audio_duration": duration,
        })

    return {
        "panel_id": panel_id,
        "panel_num": panel_num,
        "width": psd.width,
        "height": psd.height,
        "background": f"panels/panel_{panel_id}/background.png",
        "bubbles": bubbles,
    }


def main():
    parser = argparse.ArgumentParser(description="PSD → 시나리오 → TTS 파이프라인")
    parser.add_argument("psd_directory", help="PSD 파일이 있는 디렉토리")
    parser.add_argument("--project-name", help="프로젝트 이름")
    args = parser.parse_args()

    psd_dir = Path(args.psd_directory).resolve()
    if not psd_dir.exists():
        print(f"오류: {psd_dir}이 존재하지 않습니다.")
        return

    # 프로젝트 이름
    project_name = args.project_name or psd_dir.name.replace(" ", "_")[:30]

    # 출력 디렉토리
    script_dir = Path(__file__).resolve().parent
    project_root = script_dir.parent
    output_dir = project_root / "public" / "projects" / project_name
    output_dir.mkdir(parents=True, exist_ok=True)

    print(f"프로젝트: {project_name}")
    print(f"PSD 디렉토리: {psd_dir}")
    print(f"출력 디렉토리: {output_dir}")

    # PSD 파일 찾기
    psd_files = sorted(psd_dir.glob("*.psd"))
    if not psd_files:
        print("PSD 파일이 없습니다.")
        return

    print(f"PSD 파일: {len(psd_files)}개\n")

    # 각 패널 처리
    panels = []
    total_bubbles = 0

    for psd_path in psd_files:
        try:
            panel = process_panel(psd_path, DEFAULT_CONFIG, output_dir)
            if panel:
                panels.append(panel)
                total_bubbles += len(panel["bubbles"])
        except Exception as e:
            print(f"오류: {psd_path.name}: {e}")
            import traceback
            traceback.print_exc()

    # project.json 저장
    project_data = {
        "project": project_name,
        "created_at": datetime.now().isoformat(),
        "psd_source": str(psd_dir),
        "total_panels": len(panels),
        "total_bubbles": total_bubbles,
        "panels": panels,
    }

    project_json_path = output_dir / "project.json"
    with open(project_json_path, "w", encoding="utf-8") as f:
        json.dump(project_data, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*60}")
    print(f"완료!")
    print(f"  패널: {len(panels)}개")
    print(f"  버블: {total_bubbles}개")
    print(f"  출력: {project_json_path}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()