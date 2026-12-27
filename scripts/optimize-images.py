import json
import os
from pathlib import Path
from PIL import Image, ImageOps

SOURCE_DIR = Path(r"D:\all_programming\antigravity\mygfbirthday_web\mygf-images")
OUTPUT_DIR = Path(__file__).resolve().parent.parent / "public" / "images"
MAX_EDGE = 1600
WEBP_QUALITY = 82
SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


def main() -> None:
    if not SOURCE_DIR.exists():
        raise FileNotFoundError(f"Source directory not found: {SOURCE_DIR}")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    source_files = sorted(
        p for p in SOURCE_DIR.iterdir()
        if p.is_file() and p.suffix.lower() in SUPPORTED_EXTENSIONS
    )

    if len(source_files) == 0:
        raise RuntimeError(f"No supported images found in {SOURCE_DIR}")

    total_src_bytes = 0
    total_out_bytes = 0
    metadata = []

    for index, src_path in enumerate(source_files, start=1):
        src_size = src_path.stat().st_size
        total_src_bytes += src_size

        out_name = f"photo-{index:02d}.webp"
        out_path = OUTPUT_DIR / out_name

        with Image.open(src_path) as im:
            oriented = ImageOps.exif_transpose(im)
            if oriented.mode != "RGB":
                oriented = oriented.convert("RGB")

            orig_w, orig_h = oriented.size
            longest = max(orig_w, orig_h)
            if longest > MAX_EDGE:
                scale = MAX_EDGE / float(longest)
                new_w = round(orig_w * scale)
                new_h = round(orig_h * scale)
                oriented = oriented.resize((new_w, new_h), Image.Resampling.LANCZOS)
            else:
                new_w, new_h = orig_w, orig_h

            oriented.save(
                out_path,
                format="WEBP",
                quality=WEBP_QUALITY,
                method=6,
            )

        out_size = out_path.stat().st_size
        total_out_bytes += out_size
        orientation = "portrait" if new_h >= new_w else "landscape"

        record = {
            "index": index,
            "file": out_name,
            "source": src_path.name,
            "width": new_w,
            "height": new_h,
            "orientation": orientation,
            "srcBytes": src_size,
            "outBytes": out_size,
        }
        metadata.append(record)
        print(
            f"{out_name} | {new_w}x{new_h} | {orientation:<9} | "
            f"{src_size / 1024:>8.1f} KB -> {out_size / 1024:>7.1f} KB | {src_path.name}"
        )

    print("-" * 80)
    print(f"Processed {len(metadata)} images")
    print(f"Total source size: {total_src_bytes / (1024 * 1024):.2f} MB ({total_src_bytes} bytes)")
    print(f"Total output size: {total_out_bytes / (1024 * 1024):.2f} MB ({total_out_bytes} bytes)")
    print(f"Reduction: {(1 - total_out_bytes / total_src_bytes) * 100:.1f}%")
    print("JSON_SUMMARY:" + json.dumps(metadata))


if __name__ == "__main__":
    main()
