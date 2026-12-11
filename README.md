<p align="center"><img src="icon-512.png" width="120" alt="PBTC"></p>

<h1 align="center">PBTC · PokeMMO Breeding Tree Calculator</h1>

<p align="center">Công cụ lên kế hoạch lai tạo (breeding) IV và nature cho PokeMMO.<br>
A free, open-source breeding planner for PokeMMO.</p>

---

## Giới thiệu

PBTC giúp bạn vẽ cây lai, đếm số con gốc, Power item, Everstone, tính chi phí và theo dõi tiến độ khi lai Pokémon trong PokeMMO.

- **Tác giả:** [Trietduogn2005](https://github.com/Trietduogn2005)
- **Sản phẩm phi lợi nhuận**, làm ra để phục vụ cộng đồng người chơi PokeMMO. App miễn phí và mở mã nguồn.
- **Được tạo với sự hỗ trợ của AI:** phần lớn mã nguồn, giao diện và tài liệu của PBTC được viết cùng Claude (Anthropic). Tác giả lên ý tưởng, kiểm thử và quyết định tính năng.

## Tính năng

- Vẽ cây lai theo số chỉ số 31 cần có và nature. App đếm số con gốc 1x31, Power item, Everstone, số lần chọn giới tính và chi phí ước tính.
- Bấm vào thẻ để đánh dấu đã xong, ẩn các bước đã qua.
- Chọn loài cho từng con. Gợi ý được khoá theo nhóm trứng và giới tính, có ảnh, hệ (Gen 5) và nhóm trứng.
- Tỉ lệ Hidden Ability và chiêu trứng qua từng đời.
- Chi phí thực tế, mua thẳng F2/F3, kiểm tra IV thật của con mua về.
- Kho Pokémon dùng chung cho mọi cây, tạo cây tối ưu từ kho, tự trừ kho khi lai xong.
- Lịch sử lai, sao lưu và khôi phục dữ liệu.
- Xuất ảnh PNG của cây để lưu hoặc chia sẻ.
- Giao diện Sáng/Tối/Tự động, tiếng Việt và tiếng Anh, phóng to giao diện, dùng được trên điện thoại.

## Tải và cài đặt

Vào trang **[Releases](../../releases)** và tải một trong hai file:

- `PBTC-Setup-x.y.z.exe`: bấm đúp để cài. Có biểu tượng ngoài màn hình và trong Start Menu.
- `PBTC-Portable-x.y.z.exe`: chạy luôn, không cần cài.

Lần đầu chạy, Windows có thể hiện "Windows protected your PC" vì file chưa được ký số. Bấm **More info → Run anyway**.

### Android

Tải file `PBTC-x.y.z.apk` ở trang Releases về điện thoại rồi mở file đó. Lần đầu, Android sẽ hỏi có cho phép trình duyệt (hoặc ứng dụng Files) cài ứng dụng không rõ nguồn gốc: bấm **Cài đặt → Cho phép**, rồi quay lại bấm **Cài đặt**. Nếu Play Protect cảnh báo, chọn **Vẫn cài đặt**.

Bản mới cài đè lên bản cũ, dữ liệu trên điện thoại được giữ nguyên. Dữ liệu trên điện thoại và máy tính là riêng biệt; muốn chuyển qua lại thì dùng phần Sao lưu trong tab Thông tin.

### Cập nhật lên bản mới

Từ bản 1.3.0, app tự kiểm tra bản mới mỗi khi mở:

- **Bản Setup (Windows):** tự tải bản mới ở chế độ nền, hiện thanh thông báo màu xanh, bấm **Khởi động lại để cập nhật** là xong.
- **Bản Android và bản Portable:** hiện thông báo có bản mới kèm nút tải về; mở file vừa tải để cài đè.
- Có thể bấm **Kiểm tra cập nhật** trong tab Thông tin bất cứ lúc nào.

Nếu đang dùng bản cũ hơn 1.3.0, hãy cài tay một lần theo cách dưới đây.

- **Bản cài đặt (Setup):** tải file Setup mới rồi chạy, không cần gỡ bản cũ. Bộ cài tự thay bản cũ. Tiến độ, kho và lịch sử vẫn giữ nguyên.
- **Bản Portable:** tải file Portable mới, xoá file Portable cũ đi. Dữ liệu không nằm trong file `.exe` nên không bị mất.
- File tải về để ở thư mục nào cũng được. Sau khi cài xong có thể xoá file Setup.

Nếu repository bật GitHub Pages, bạn cũng có thể mở link Pages bằng Chrome hoặc Edge rồi bấm biểu tượng **Cài đặt** trên thanh địa chỉ.

---

## Dành cho người phát triển

### Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Toàn bộ app (giao diện, dữ liệu loài, logic, bản dịch tiếng Anh) |
| `images/items/` | Ảnh item: `hp.png`, `atk.png`, `def.png`, `spa.png`, `spd.png`, `spe.png`, `ever.png` |
| `images/pokemon/` | Ảnh Pokémon theo số Pokédex: `001.png` đến `649.png` |
| `electron/` | Phần đóng gói thành app desktop |
| `mobile/` | Phần đóng gói thành app Android (Capacitor) |
| `CHANGELOG.md` | Lịch sử cập nhật, dùng làm ghi chú trên trang Releases |
| `tools/phat-hanh.py` | Script phát hành phiên bản mới |
| `tools/doi-ten-anh.py` | Script đổi tên ảnh Pokémon về dạng `001.png` |
| `tools/nen-anh.py` | Script nén ảnh Pokémon cho app nhẹ (cần `python -m pip install pillow`) |

### Chạy thử trên máy

Mở `index.html` bằng trình duyệt là dùng được. Muốn chạy như app desktop (cần [Node.js](https://nodejs.org) 20+):

```bash
npm install
npm start
```

### Phát hành phiên bản mới

1. Sửa code và thử lại trên máy.
2. Viết ghi chú cập nhật ở **2 chỗ**:
   - `CHANGELOG.md`: thêm mục mới **lên trên cùng**:
     ```markdown
     ## [1.2.0] - 2026-12-20

     ### Tiếng Việt
     - Thêm ...
     - Sửa lỗi ...

     ### English
     - Added ...
     - Fixed ...
     ```
   - `index.html`: tìm `const CHANGELOG=[` và thêm một mục **lên đầu** danh sách. Nội dung này hiện trong tab Thông tin của app:
     ```js
     {v:'1.2.0',date:'2026-12-20',
      vi:['Thêm ...','Sửa lỗi ...'],
      en:['Added ...','Fixed ...']},
     ```
3. Chạy script phát hành (chọn một trong hai):
   ```powershell
   # Windows, không cần cài thêm gì
   powershell -ExecutionPolicy Bypass -File tools\phat-hanh.ps1 1.2.0
   ```
   ```bash
   # Nếu máy có Python 3
   python tools/phat-hanh.py 1.2.0
   ```
   Script kiểm tra 2 chỗ ghi chú, đổi số phiên bản trong `package.json`, commit, tạo tag `v1.2.0` rồi hỏi trước khi đẩy lên GitHub.
4. Mở tab **Actions** trên GitHub. Khoảng 3–5 phút sau, file cài đặt xuất hiện ở **Releases**, kèm ghi chú lấy từ `CHANGELOG.md`.

Quy ước số phiên bản `x.y.z`: tăng `z` khi chỉ sửa lỗi (1.1.0 → 1.1.1), tăng `y` khi thêm tính năng (1.1.1 → 1.2.0), tăng `x` khi thay đổi lớn.

### Khoá ký bản Android

Mỗi bản APK phải được ký bằng **cùng một khoá** thì điện thoại mới cho cài đè bản mới. Khoá nằm trong GitHub Secrets của repository (**Settings → Secrets and variables → Actions**), gồm 4 mục: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. Bản gốc của khoá cất ở thư mục `_khoa-ky-app/` trên máy tác giả (không đưa lên git). Mất khoá thì người dùng phải gỡ app cũ mới cài được bản mới, nên hãy sao lưu thư mục này.

Phần Android nằm trong thư mục `mobile/` (Capacitor). GitHub Actions tự chạy `mobile/build-android.sh` sau khi build xong bản Windows và đưa file APK lên cùng trang Releases.

### Thêm bản dịch tiếng Anh

Chữ trong app viết bằng tiếng Việt. Khi thêm chữ mới, thêm cặp `['câu tiếng Việt','English text']` vào danh sách `I18N_PH` trong `index.html`. Câu có số hoặc tên thay đổi thì thêm vào `I18N_RX` dưới dạng biểu thức chính quy.

## Nguồn dữ liệu

Tên loài, nhóm trứng, tỉ lệ giới tính, chuỗi tiến hoá và hệ (Gen 1–5, chưa có hệ Fairy) lấy từ dữ liệu mở của [PokeAPI](https://github.com/PokeAPI/pokeapi). Cơ chế lai (Power item, Everstone, tỉ lệ Hidden Ability khoảng 60%) dựa trên hướng dẫn của cộng đồng PokeMMO.

## Bản quyền

Mã nguồn PBTC phát hành theo giấy phép MIT. Pokémon và các tên, hình ảnh liên quan thuộc về Nintendo, Game Freak và The Pokémon Company. PBTC là công cụ do người chơi làm, không liên quan đến PokeMMO.

---

## English

**PBTC (PokeMMO Breeding Tree Calculator)** plans IV and nature breeding for PokeMMO: it draws the breeding tree, counts base Pokémon, Power items and Everstones, estimates costs and tracks your progress.

- **Author:** [Trietduogn2005](https://github.com/Trietduogn2005)
- **Non-profit** community tool, free and open source.
- **Made with AI assistance:** most of the code, interface and documentation were written together with Claude (Anthropic); the author designed, tested and directed the features.

Download the installer from **[Releases](../../releases)**. Switch the app to English with the language menu at the top right.
