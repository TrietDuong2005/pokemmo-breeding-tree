# Cây lai tạo PokeMMO

Công cụ lên kế hoạch lai tạo (breeding) IV và nature cho PokeMMO. App chạy hoàn toàn trên trình duyệt, chỉ có một file `index.html`, không cần cài đặt hay máy chủ.

## Tính năng

- Vẽ cây lai theo số chỉ số 31 cần có và nature. App đếm số con gốc 1x31, Power item, Everstone, số lần chọn giới tính và chi phí ước tính.
- Bấm vào thẻ để đánh dấu đã xong. Có thể ẩn các bước đã qua.
- Chọn loài cho từng con. Danh sách gợi ý đã khoá theo nhóm trứng và giới tính, kèm hệ (Gen 5) và nhóm trứng.
- Tính tỉ lệ Hidden Ability và chiêu trứng truyền qua từng đời.
- Ghi chi phí thực tế, mua thẳng F2/F3, kiểm tra IV thật của con mua về.
- Kho Pokémon dùng chung cho mọi cây. Có tạo cây tối ưu từ kho, và con trong kho tự bị trừ khi lai xong.
- Lịch sử lai, sao lưu và khôi phục dữ liệu.

## Tải và cài đặt (dành cho người dùng)

Vào trang **Releases** của repository này và tải một trong hai file:

- `Cay-lai-tao-PokeMMO-Setup-x.y.z.exe`: bấm đúp để cài. App có biểu tượng ngoài màn hình và trong Start Menu.
- `Cay-lai-tao-PokeMMO-Portable-x.y.z.exe`: chạy luôn, không cần cài.

Lần đầu chạy, Windows có thể hiện thông báo "Windows protected your PC" vì file chưa được ký số. Bấm **More info → Run anyway** để mở.

Một cách khác là mở link GitHub Pages của app bằng Chrome hoặc Edge, rồi bấm biểu tượng **Cài đặt** ở thanh địa chỉ. App được cài như một ứng dụng và vẫn mở được khi không có mạng.

## Phát hành phiên bản mới (dành cho người làm app)

File cài đặt được GitHub tự build, máy bạn không cần cài gì thêm:

1. Sửa số phiên bản trong `package.json`, ví dụ `"version": "1.0.1"`.
2. Commit, tạo tag trùng số phiên bản rồi đẩy lên:
   ```bash
   git add .
   git commit -m "Phiên bản 1.0.1"
   git tag v1.0.1
   git push
   git push origin v1.0.1
   ```
3. Mở tab **Actions** trên GitHub, đợi khoảng 3–5 phút. Khi xong, file `.exe` xuất hiện trong mục **Releases**.

Muốn tự build trên máy (cần [Node.js](https://nodejs.org) 20 trở lên và repository đã có remote GitHub):

```bash
npm install
npm start          # chạy thử app desktop
npm run dist       # tạo file cài đặt trong thư mục dist/
```

Trong bản cài đặt, `index.html` và ảnh được đóng gói vào file `app.asar`, nên người dùng không sửa nhầm được tên Pokémon hay ảnh gốc. Mỗi người vẫn có thể chọn ảnh riêng trong tab Quản lý ảnh, và ảnh đó chỉ lưu trên máy họ. Ai muốn sửa app thật sự thì lấy mã nguồn ở repository này.

## Chạy app từ mã nguồn

**Cách 1 (nhanh nhất):** giải nén rồi mở `index.html` bằng Chrome, Edge hoặc Firefox.

**Cách 2 (nên dùng nếu có nhiều ảnh):** chạy một máy chủ nhỏ trong thư mục app:

```bash
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000`.

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub, ví dụ `pokemmo-breeding-tree`.
2. Đưa toàn bộ thư mục này lên (gồm `index.html` và thư mục `images/`):
   ```bash
   git init
   git add .
   git commit -m "Cây lai tạo PokeMMO"
   git branch -M main
   git remote add origin https://github.com/<tên-của-bạn>/pokemmo-breeding-tree.git
   git push -u origin main
   ```
3. Vào **Settings → Pages**. Ở mục Source, chọn **Deploy from a branch**, branch `main`, thư mục `/ (root)`, rồi bấm Save.
4. Sau khoảng 1 phút, app chạy ở `https://<tên-của-bạn>.github.io/pokemmo-breeding-tree/`. Gửi link này cho bạn bè là dùng được.

## Ảnh có sẵn đi kèm app

Đặt ảnh vào thư mục `images/` theo đúng tên dưới đây. App tự tìm ảnh khi mở, không cần tải lên lại.

### Ảnh item: `images/items/`

| Tên file   | Item         |
|------------|--------------|
| `hp.png`   | Power Weight |
| `atk.png`  | Power Bracer |
| `def.png`  | Power Belt   |
| `spa.png`  | Power Lens   |
| `spd.png`  | Power Band   |
| `spe.png`  | Power Anklet |
| `ever.png` | Everstone    |

### Ảnh Pokémon: `images/pokemon/`

Đặt tên theo số Pokédex có 3 chữ số, từ `001.png` đến `649.png`. Ví dụ `001.png` là Bulbasaur, `147.png` là Dratini. App đọc được `.png`, `.gif` và `.webp`.

Nếu ảnh của bạn đang đặt tên kiểu khác (`1.png`, `Dratini.png`, `147-dratini.gif`, ...), chạy script sau để chép sang đúng tên (cần Python 3):

```bash
python tools/doi-ten-anh.py "C:\đường\dẫn\tới\thư mục ảnh của bạn"
```

Script chỉ chép ảnh sang `images/pokemon/`, không đổi hay xoá file gốc.

Ảnh người dùng tự chọn trong tab **Quản lý ảnh** của app luôn được ưu tiên hơn ảnh mặc định. Bấm "Về ảnh mặc định" để dùng lại ảnh trong thư mục.

## Dữ liệu được lưu ở đâu

Tiến độ, kho, lịch sử và ảnh tự chọn được lưu trong trình duyệt của mỗi người (localStorage), không gửi đi đâu cả. Muốn chuyển sang máy khác, vào tab **Quản lý ảnh → Sao lưu**: bấm "Sao chép bản sao lưu" ở máy cũ, rồi dán vào ô khôi phục ở máy mới.

## Nguồn dữ liệu

Tên loài, nhóm trứng, tỉ lệ giới tính, chuỗi tiến hoá và hệ (Gen 1–5, chưa có hệ Fairy) lấy từ dữ liệu mở của [PokeAPI](https://github.com/PokeAPI/pokeapi). Cơ chế lai (Power item, Everstone, tỉ lệ Hidden Ability khoảng 60%) dựa trên hướng dẫn của cộng đồng PokeMMO.

Pokémon và các tên liên quan thuộc về Nintendo, Game Freak và The Pokémon Company. Đây là công cụ do người chơi làm, không liên quan đến PokeMMO.
