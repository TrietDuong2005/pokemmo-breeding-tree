# Lịch sử cập nhật / Changelog

Mỗi phiên bản có một mục `## [x.y.z] - ngày`, gồm phần tiếng Việt và phần tiếng Anh.
Mục mới nhất nằm trên cùng. Nội dung của mục này được dùng làm ghi chú trên trang Releases của GitHub.

## [1.7.2] - 2026-12-12

### Tiếng Việt
- Tên nhóm trứng đổi theo đúng cách gọi trong PokeMMO: Water A, Water B, Water C, Plant, Humanoid, Chaos, Cannot Breed (thay cho Water 1/2/3, Grass, Human-Like, Amorphous, Undiscovered).

### English
- Egg group names now match PokeMMO: Water A, Water B, Water C, Plant, Humanoid, Chaos, Cannot Breed (instead of Water 1/2/3, Grass, Human-Like, Amorphous, Undiscovered).

## [1.7.1] - 2026-12-12

### Tiếng Việt
- Thêm lựa chọn **Con mang nature là ♂ khác loài hoặc Ditto**: con cái đầu tiên chỉ cần 1x31 đúng loài, còn nature lấy từ một con ♂ khác loài (cùng nhóm trứng) hoặc Ditto cầm Everstone. Hợp với các loài mà con cái có nature đẹp rất đắt.
- Bảng giá tách **Con gốc có nature (loài bất kỳ / Ditto)** và **Con cái có nature đúng loài mục tiêu**. **Tạo cây tối ưu từ kho** tự chọn cách rẻ hơn.

### English
- New option **Nature comes from a ♂ of another species or Ditto**: the first female only needs to be a 1x31 of the target species, and the nature comes from a ♂ of another species (same egg group) or a Ditto holding the Everstone. Useful when females with a good nature are very expensive.
- The price table now separates **Base with nature (any species / Ditto)** from **Female of the target species with nature**. **Optimize from storage** picks the cheaper setup by itself.

## [1.7.0] - 2026-12-12

### Tiếng Việt
- **Lai nhiều cây cùng lúc:** mỗi cây nằm trong một tab riêng phía trên cây. Bấm **＋ Cây mới** để mở thêm cây, bấm vào tab để chuyển qua lại.
- Lịch sử không còn tự lưu. Nhấn **Ctrl+S** hoặc **Lưu vào lịch sử** để lưu; khi đóng tab có thay đổi chưa lưu (dấu chấm cam), app hỏi bạn có muốn lưu không.
- Đổi Pokémon mục tiêu không còn giữ lại các con của cây cũ; quay lại loài cũ thì tiến độ cũ hiện lại.
- **Lai lại** trong Lịch sử mở cây trong một tab mới nếu tab đang mở đã có cây.
- Không tính tiền chọn giới tính cho lần lai ra loài vô giới hoặc chỉ có một giới (không có bước chọn). Bảng chi phí của mỗi lần lai ghi rõ phần item và phần chọn giới tính.

### English
- **Breed several trees at once:** each tree has its own tab above the tree. Press **＋ New tree** to open another one and click a tab to switch.
- History no longer saves by itself. Press **Ctrl+S** or **Save to history**; when you close a tab with unsaved changes (orange dot), the app asks whether to save it.
- Changing the target Pokémon no longer keeps the Pokémon of the old tree; switching back brings its progress back.
- **Breed again** in History opens the tree in a new tab if the current tab already has a tree.
- No gender selection cost for breeds that hatch a genderless or single-gender species (there is no choice to make). Each breed’s cost panel shows the item part and the gender selection part separately.

## [1.6.1] - 2026-12-12

### Tiếng Việt
- Sửa lỗi so sánh giá khi tối ưu lại: những con trong kho mà cây hiện tại đã dùng (đã bị trừ khỏi kho) giờ vẫn được tính, nên cây mới và cây cũ được so với cùng một kho.
- Khi áp dụng cây tối ưu mới hoặc bấm **Về cây chuẩn**, các con mà cây cũ đã dùng được trả về kho; đánh dấu xong ở cây mới thì mới trừ lại.

### English
- Fixed price comparison when optimizing again: stored Pokémon already used by the current tree (and removed from storage) are now counted, so the new and old trees are compared with the same storage.
- Applying a new optimized tree or pressing **Back to standard tree** returns the Pokémon the old tree used to storage; they are removed again once you mark steps done in the new tree.

## [1.6.0] - 2026-12-12

### Tiếng Việt
- Kết quả **Tạo cây tối ưu từ kho** liệt kê các con trong kho không được dùng và lý do (ví dụ giá cao hơn tự lai, không có chỉ số cây cần, khác nhóm trứng).
- Thêm lựa chọn **Ưu tiên dùng con có sẵn trong kho**: đưa cả con đắt hơn tự lai vào cây, kèm cảnh báo khi cây đắt hơn cây chuẩn.
- **Đã chi thực tế** tự cộng tiền item (Power item, Everstone, Incense) và chọn giới tính của mỗi lần lai khi đánh dấu xong.
- Bật / tắt **tự động cập nhật** ở tab Thông tin (mặc định tắt). Khi tắt, app báo có bản mới để bạn chọn **Cập nhật ngay** hoặc **Bỏ qua bản này**, không tự tải về. Thay đổi này có hiệu lực từ bản 1.6.0 trở đi.

### English
- **Optimize from storage** now lists stored Pokémon it did not use and why (for example the price is higher than breeding, no stat the tree needs, no shared egg group).
- New option **Prefer Pokémon already in storage**: puts stored Pokémon in the tree even when they cost more than breeding, with a warning when the tree costs more than the standard one.
- **Actually spent** now adds item costs (Power items, Everstone, Incense) and gender selection for each breed you mark as done.
- Turn **auto-update** on or off in the About tab (off by default). When off, the app tells you about a new version and lets you choose **Update now** or **Skip this version** instead of downloading it right away. This applies from version 1.6.0 on.

## [1.5.1] - 2026-12-12

### Tiếng Việt
- Thêm hình cho 9 loại Incense (Full, Sea, Lax, Odd, Luck, Wave, Rose, Pure, Rock Incense).

### English
- Added pictures for the 9 incense items (Full, Sea, Lax, Odd, Luck, Wave, Rose, Pure, Rock Incense).

## [1.5.0] - 2026-12-12

### Tiếng Việt
- **Kho có danh sách nature riêng:** chọn đúng nature của con đang có (hoặc không có nature) khi thêm vào kho, không còn phụ thuộc nature của cây hiện tại. Có thể bỏ sẵn vào kho những con chưa dùng tới.
- Con trong kho có nature khác cây vẫn được dùng cho các nhánh chỉ cần chỉ số.
- Sửa lỗi **Tạo cây tối ưu từ kho**: con trong kho (ví dụ Ditto 2x31) giờ được đặt vào vị trí tiết kiệm nhất như F2, F3, thay vì bị dùng sớm làm con gốc 1x31.

### English
- **Storage has its own nature list:** pick the real nature of the Pokémon you own (or none) when adding it, no longer tied to the current tree. You can store Pokémon now and use them later.
- Stored Pokémon with a different nature are still used for branches that only need IVs.
- Fixed **Optimize from storage**: stored Pokémon (for example a 2x31 Ditto) now go to the slot that saves the most, such as F2 or F3, instead of being used early as a 1x31 base.

## [1.4.0] - 2026-12-12

### Tiếng Việt
- **Sửa lỗi Pokémon baby:** chọn mục tiêu là Munchlax, Azurill, Happiny… thì cây dùng dạng trưởng thành (Snorlax, Marill, Chansey…) làm bố mẹ, và con cuối nở ra đúng loài mục tiêu.
- Lần lai cuối tự thêm Incense cần thiết (Full Incense, Sea Incense, Luck Incense…) kèm hình, giá và số lượng cần mua.
- Baby không cần Incense (Pichu, Riolu, Togepi…) được ghi rõ: trứng của dạng trưởng thành tự nở ra baby.
- Hàng **Cần chuẩn bị** và bảng giá có hình vật phẩm.
- Giao diện tiếng Anh không còn bị đè chữ trên thẻ và cột trái.

### English
- **Fixed baby Pokémon:** targeting Munchlax, Azurill, Happiny… now uses the adult form (Snorlax, Marill, Chansey…) as parents, and the final egg hatches as the target.
- The last breed adds the needed incense (Full Incense, Sea Incense, Luck Incense…) with its picture, price and count.
- Babies that need no incense (Pichu, Riolu, Togepi…) are explained: eggs from the adult form hatch as the baby.
- The **You need** row and the price table now show item pictures.
- English text no longer overlaps on cards and in the left column.

## [1.3.0] - 2026-12-12

### Tiếng Việt
- **Tự cập nhật:** bản cài đặt Windows (Setup) tự tải bản mới khi mở app, chỉ cần bấm **Khởi động lại để cập nhật**.
- Bản Android và bản Portable tự báo khi có bản mới, bấm một nút để tải về rồi cài đè. Dữ liệu được giữ nguyên.
- Tab Thông tin có nút **Kiểm tra cập nhật**.
- Lưu ý: cần cài tay bản 1.3.0 một lần, từ các bản sau app sẽ tự cập nhật.

### English
- **Auto-update:** the Windows installer version downloads new versions when the app opens, just press **Restart to update**.
- The Android and Portable versions tell you when a new version is out; one tap downloads it to install over the old one. Your data is kept.
- The About tab has a **Check for updates** button.
- Note: install 1.3.0 manually once; later versions update automatically.

## [1.2.1] - 2026-12-12

### Tiếng Việt
- Tab **Kho** hiện ảnh, hệ và nhóm trứng của từng Pokémon trong kho.
- Khi nhập tên loài để thêm vào kho, app hiện ngay ảnh, hệ, nhóm trứng và tỉ lệ giới tính của loài đó.

### English
- The **Storage** tab now shows each Pokémon’s picture, type and egg groups.
- When typing a species to add to storage, its picture, type, egg groups and gender ratio show right away.

## [1.2.0] - 2026-12-11

### Tiếng Việt
- **Có bản Android:** tải file `PBTC-1.2.0.apk` ở trang này để cài lên điện thoại.
- Trên Android, nút **Xuất ảnh PNG** mở bảng chia sẻ để lưu ảnh vào máy hoặc gửi qua Zalo, Messenger…
- Nút Back của điện thoại đóng cửa sổ đang mở trước khi thoát app.

### English
- **Android version:** download `PBTC-1.2.0.apk` from this page and install it on your phone.
- On Android, **Export PNG** opens the share sheet so you can save the image or send it to other apps.
- The phone Back button closes open windows before leaving the app.

## [1.1.1] - 2026-12-11

### Tiếng Việt
- App nhẹ hơn khoảng 19 MB: ảnh Pokémon được nén lại (cạnh dài 128 px, 256 màu), hiển thị vẫn như cũ.
- Cập nhật: chỉ cần tải `PBTC-Setup-1.1.1.exe` và chạy đè lên bản cũ. Tiến độ, kho và lịch sử được giữ nguyên.

### English
- About 19 MB smaller: Pokémon pictures are compressed (128 px, 256 colours) and look the same.
- To update, download `PBTC-Setup-1.1.1.exe` and run it over the old version. Progress, storage and history are kept.

## [1.1.0] - 2026-12-11

### Tiếng Việt
- Đổi tên app thành **PBTC** (PokeMMO Breeding Tree Calculator), biểu tượng mới.
- Chọn giao diện Sáng, Tối hoặc Tự động theo máy.
- Thêm tiếng Anh, đổi ngôn ngữ ở góc trên bên phải.
- Phóng to, thu nhỏ giao diện (nút A−/A+ hoặc Ctrl + / Ctrl −). Zoom cây bằng Ctrl + lăn chuột, hoặc chụm hai ngón trên điện thoại.
- Xuất ảnh PNG của cây kèm dòng “Tạo bởi PBTC” để lưu hoặc chia sẻ.
- Ảnh Pokémon hiện ngay trong danh sách gợi ý khi tìm tên.
- Tối ưu giao diện trên điện thoại.
- Thêm tab **Thông tin**: phiên bản, lịch sử cập nhật, tác giả, sao lưu dữ liệu.
- Bỏ giao diện quản lý ảnh: ảnh lấy sẵn từ thư mục `images` đi kèm app.
- Dữ liệu của bản 1.0.0 được giữ nguyên khi cập nhật.

### English
- Renamed to **PBTC** (PokeMMO Breeding Tree Calculator) with a new icon.
- Light, Dark or Auto theme.
- English language, switch it at the top right.
- Scale the whole interface (A−/A+ buttons or Ctrl + / Ctrl −). Zoom the tree with Ctrl + mouse wheel, or pinch on phones.
- Export the tree as a PNG image with a “Made with PBTC” mark to save or share.
- Pokémon pictures now show right away in the name suggestions.
- Better layout on phones.
- New **About** tab: version, changelog, author, data backup.
- Removed the image manager: pictures come from the bundled `images` folder.
- Data from version 1.0.0 is kept when updating.

## [1.0.0] - 2026-12-11

### Tiếng Việt
- Bản phát hành đầu tiên: vẽ cây lai IV và nature, đánh dấu tiến độ, chọn loài theo nhóm trứng, Hidden Ability và chiêu trứng, chi phí thực tế, kho Pokémon và cây tối ưu, lịch sử lai.

### English
- First release: IV and nature breeding tree, progress tracking, species picker by egg group, Hidden Ability and egg moves, real costs, Pokémon storage with optimized trees, breeding history.
