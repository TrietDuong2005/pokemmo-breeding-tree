# -*- coding: utf-8 -*-
"""
Phát hành phiên bản mới của PBTC lên GitHub.

Cách dùng (chạy trong thư mục app, cần Git và Python 3):
    python tools/phat-hanh.py 1.2.0

Trước khi chạy, hãy viết ghi chú cập nhật cho phiên bản đó ở 2 chỗ:
  1. CHANGELOG.md: thêm mục "## [1.2.0] - YYYY-MM-DD" lên trên cùng (phần Tiếng Việt và English).
  2. index.html: thêm một mục {v:'1.2.0', date:'YYYY-MM-DD', vi:[...], en:[...]} lên ĐẦU danh sách CHANGELOG.

Script sẽ:
  - kiểm tra 2 chỗ trên đã có ghi chú cho phiên bản mới,
  - sửa số phiên bản trong package.json và sw.js,
  - commit, tạo tag v1.2.0 và đẩy lên GitHub (hỏi lại trước khi đẩy).
GitHub Actions sẽ tự build file cài đặt và đăng lên trang Releases.
"""
import json, os, re, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")


def run(*cmd):
    print("$", " ".join(cmd))
    subprocess.run(cmd, cwd=ROOT, check=True)


def main():
    if len(sys.argv) < 2 or not re.fullmatch(r"\d+\.\d+\.\d+", sys.argv[1]):
        print(__doc__)
        sys.exit(1)
    ver = sys.argv[1]

    log = open(os.path.join(ROOT, "CHANGELOG.md"), encoding="utf-8").read()
    if f"## [{ver}]" not in log:
        sys.exit(f'CHANGELOG.md chưa có mục "## [{ver}] - ngày". Hãy thêm ghi chú trước.')

    html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    m = re.search(r"const CHANGELOG=\[\s*\{v:'([^']+)'", html)
    if not m or m.group(1) != ver:
        sys.exit(f"Mục đầu tiên của CHANGELOG trong index.html phải là v:'{ver}' (hiện là {m.group(1) if m else 'không tìm thấy'}).")

    pkg_path = os.path.join(ROOT, "package.json")
    pkg = json.load(open(pkg_path, encoding="utf-8"))
    old = pkg.get("version")
    pkg["version"] = ver
    with open(pkg_path, "w", encoding="utf-8") as f:
        json.dump(pkg, f, ensure_ascii=False, indent=2)
        f.write("\n")

    sw_path = os.path.join(ROOT, "sw.js")
    if os.path.exists(sw_path):
        sw = open(sw_path, encoding="utf-8").read()
        sw = re.sub(r"const CACHE = '[^']*';", f"const CACHE = 'pbtc-v{ver}';", sw)
        open(sw_path, "w", encoding="utf-8").write(sw)

    print(f"Đã đổi phiên bản {old} -> {ver}.")
    run("git", "add", "-A")
    run("git", "commit", "-m", f"PBTC {ver}")
    run("git", "tag", f"v{ver}")

    if input(f"Đẩy lên GitHub và phát hành v{ver}? (y/n) ").strip().lower() != "y":
        print(f"Chưa đẩy. Khi sẵn sàng, chạy: git push && git push origin v{ver}")
        return
    run("git", "push")
    run("git", "push", "origin", f"v{ver}")
    print("Xong. Mở tab Actions trên GitHub, khoảng 3-5 phút sau file cài đặt sẽ có ở trang Releases.")


if __name__ == "__main__":
    main()
