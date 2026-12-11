# -*- coding: utf-8 -*-
"""
Nén ảnh Pokémon trong images/pokemon/ để app nhẹ hơn.

Cách dùng (cần Python 3 và Pillow: python -m pip install pillow):
    python tools/nen-anh.py

Mỗi ảnh được thu về cạnh dài tối đa 128 px (vẫn nét khi hiện trong thẻ cỡ khoảng 64 px)
và lưu dạng PNG 256 màu, giữ nền trong suốt. Ảnh đã nén rồi sẽ được bỏ qua.
Ảnh gốc có thể lấy lại từ git, ví dụ: git checkout v1.1.0 -- images/pokemon
"""
import io, os, sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Chưa có Pillow. Cài bằng lệnh: python -m pip install pillow")

MAX = 128
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FOLDER = os.path.join(ROOT, "images", "pokemon")


def compress(path):
    im = Image.open(path)
    if max(im.size) <= MAX and im.mode == "P":
        return None
    im = im.convert("RGBA")
    im.thumbnail((MAX, MAX), Image.LANCZOS)
    out = im.quantize(colors=256, method=Image.FASTOCTREE)
    buf = io.BytesIO()
    out.save(buf, "PNG", optimize=True)
    return buf.getvalue()


def main():
    folder = sys.argv[1] if len(sys.argv) > 1 else FOLDER
    before = after = done = 0
    for name in sorted(os.listdir(folder)):
        if not name.lower().endswith(".png"):
            continue
        path = os.path.join(folder, name)
        size = os.path.getsize(path)
        data = compress(path)
        if data is None or len(data) >= size:
            continue
        with open(path, "wb") as f:
            f.write(data)
        before += size
        after += len(data)
        done += 1
    if done:
        print(f"Đã nén {done} ảnh: {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB")
    else:
        print("Không có ảnh nào cần nén.")


if __name__ == "__main__":
    main()
