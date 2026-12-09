---
title: 'Quản Lý Menu & Giá Qua Zalo Bot'
description: 'Tra cứu công thức, đổi giá, tắt món và publish menu lên website + POS Loyverse bằng tin nhắn Zalo tự nhiên.'
order: 4
badge: 'Staff · Manager · Owner'
icon: '🍸'
readTime: '8 phút'
updatedAt: '2026-12'
---
> **Dành cho:** Toàn bộ nhân sự quán (`Staff` · `Manager` · `Owner`)\
> **Mục tiêu:** Tra cứu công thức, điều chỉnh giá/menu, tắt/bật món khi hết nguyên liệu, và xuất bản menu lên website + máy POS Loyverse chỉ bằng tin nhắn Zalo tự nhiên.\
> **Phiên bản:** `v2.2` (Cập nhật ngày 07/12/2026 sau khi hoàn thiện `IMP-39` — kết ca & báo cáo đêm `/chot-ca`)

---

## 1. Tổng Quan Về Bot & Phân Quyền Nhân Sự

Zalo Bot của `im*purr*fect bar` được kết nối trực tiếp với **Master Recipe Book (Baserow** `591339`)**, **Website khách (`impurrfect-bar.meowracle.space`)**, và **Hệ thống máy tính tiền Loyverse POS** tại quầy.

Bot hiểu ngôn ngữ tự nhiên hàng ngày (giọng Sài Gòn gần gũi `bọn mình / bạn`), không cần gõ lệnh cứng nhắc.

### Bảng Phân Quyền 3 Cấp Nhân Sự

| Vai trò | Nơi nhắn tin | Quyền hạn của Bot |
| --- | --- | --- |
| **Mọi người / Staff** | **Group Chat chung** hoặc **DM riêng 1-1** | **Chỉ Đọc (Read-Only):** Tra cứu công thức pha chế, thành phần, ly, garnish, kiểm tra giá món, tra cứu nguyên liệu. Không thể sửa hay tắt/bật món. |
| **(`manager` — VD: Nhật Hạ)** | **Chỉ trong DM riêng 1-1 với Bot** | **Điều khiển Menu & Giá & Web/POS:** Tắt/bật món, tắt hàng loạt món khi hết nguyên liệu, đổi giá / giá khuyến mãi (`promo_price`), sửa câu chữ mô tả / thành phần / cách pha / garnish, tạo món nháp, và xuất bản lên Web + POS Loyverse. |
| **(`owner` — Dương Bảo Tín)** | **Chỉ trong DM riêng 1-1 với Bot** | **Toàn quyền Quản lý + Phân quyền Nhân sự:** Tất cả quyền của Quản lý, cộng thêm quyền thăng/hạ quyền nhân sự (`staff` ↔ `manager` ↔ `owner`). Tài khoản của Tín được khoá cứng bảo vệ (`Root Owner`). |

> ⚠️ **Lưu ý bảo mật quan trọng:**
>
> - Trong **Group Chat chung của quán**, bot **LUÔN LUÔN ở chế độ Chỉ Đọc (Read-Only)** để đảm bảo an toàn, kể cả khi Chủ quán nhắn tin trong group!
> - Mọi thao tác chỉnh sửa giá, đổi trạng thái món, hay publish menu **bắt buộc phải nhắn trong DM riêng 1-1 giữa bạn và Bot**.

---

## 2. Dành Cho Nhân Viên Pha Chế & Phục Vụ (`Staff`)

*(Dùng được ở cả Group Chat chung lẫn nhắn tin riêng 1-1)*

### 2.1 Tra cứu công thức pha chế

Khi khách gọi món hoặc bartender mới cần nhớ công thức chuẩn:

- *"Cách pha món Whiskey Sour"*
- *"Công thức món Golden Time thế nào bot ơi?"*
- *"Cho mình xin recipe món Claw Work"*

**Bot sẽ trả lời:**

- Danh sách nguyên liệu và định lượng chính xác từng ml/gram.
- Từng bước thực hiện (`process`: lắc, khuấy, build, hay muddle).
- Loại ly phục vụ (`glassware`) và cách trang trí (`garnish`).

### 2.2 Tra cứu món theo loại rượu / nguyên liệu

Khi khách muốn uống một loại rượu cụ thể hoặc hỏi quán có món gì dùng nguyên liệu đó:

- *"Quán có những món nào dùng Bourbon?"*
- *"Những món nào dùng rượu Gin?"*
- *"Có món nào dùng chanh dây không bot?"*

### 2.3 Kiểm tra giá bán của món

- *"Giá của món Bourbon Highball đang là bao nhiêu?"*
- *"Pinky Paw bán bao nhiêu vậy?"*

### 2.4 Xem danh sách menu

- *"Menu hôm nay có những món gì?"*
- *"Nhóm Zero Alcohol có những món nào đang bán?"*

---

## 3. Dành Cho Quản Lý Quán (`Manager` — Nhắn Riêng 1-1)

*(Tất cả tính năng bên dưới chỉ hoạt động khi bạn nhắn tin riêng 1-1 với Bot)*

### 3.1 Bật / Tắt món khi hết hàng (Availability)

- **Tắt 1 món:** *"Tạm hết món Penicillin rồi, tắt giúp mình"* (Bot sẽ hỏi xác nhận `OK` trước khi tắt).
- **Bật lại 1 món:** *"Món Penicillin có lại rồi, bật bán nhé"*.

### 3.2 Tắt hàng loạt món khi hết nguyên liệu (Rất tiện vào giờ cao điểm)

Khi quán đột ngột hết một nguyên liệu (VD: hết bạc hà tươi, hết chanh dây, hết ginger ale...):

- **Lệnh:** *"Tạm hết bạc hà (mint) rồi, tắt các món dùng bạc hà nhé"*
- **Cách bot phản hồi:**
  1. Bot sẽ tự động dò tìm trong kho công thức xem có bao nhiêu món dùng bạc hà.
  2. Bot đưa ra **danh sách xem trước (Preview)**: *"Sẽ chuyển 3 món sau sang tạm hết: Mojito, Watermelon Mint Cooler, Coconut Mint Cooler. Xác nhận tắt không bạn?"*
  3. Bạn chỉ cần trả lời: *"Ừ"* hoặc *"OK"* → Bot tắt đồng loạt cả 3 món ngay lập tức!
- **Khi nhập lại nguyên liệu:** *"Bạc hà về rồi, bật lại các món dùng bạc hà nhé"* → Bot hỏi xác nhận rồi bật lại.

### 3.3 Chỉnh sửa giá bán & Giá khuyến mãi (`promo_price` — `IMP-41`)

Mọi thay đổi giá cho 1 món sẽ được **áp dụng ngay lập tức**:

- **Đổi giá gốc:** *"Đổi giá món Tequila Sunrise thành 149k"*
- **Đặt giá khuyến mãi (Promo):** *"Đặt giá promo cho Tequila Sunrise là 129k"*
  - *(Quy tắc: Giá promo phải nhỏ hơn giá gốc, nếu đặt cao hơn hoặc bằng giá gốc bot sẽ nhắc bạn)*.
- **Xoá giá khuyến mãi (quay về giá gốc):** *"Xoá giá promo của Tequila Sunrise đi"* (hoặc *"Gỡ promo của Tequila Sunrise"*).

### 3.4 Gắn nhãn nổi bật cho Carousel (`featured_tag` — `IMP-41`)

Để đưa một món lên thanh lướt **Featured & Specials** trên cùng của trang web menu:

- **Gắn nhãn:** *"Gắn tag Promo cho Bourbon Highball"* (các tag hợp lệ: `New`, `Special`, `Promo`, `Seasonal`, `Limited`).
- **Gỡ nhãn:** *"Xoá featured tag của Bourbon Highball"* → Món sẽ tự rời khỏi thanh Carousel.

### 3.5 Chỉnh sửa câu chữ, mô tả & cách pha (`IMP-41`)

- **Đổi mô tả trên web:** *"Đổi mô tả web của Whiskey Sour thành: Vị chua êm dịu, hậu vị bourbon ấm nồng và lớp bọt mượt mà."*
- **Đổi thành phần tóm tắt:** *"Đổi thành phần web của Bourbon Highball thành: Bourbon Jim Beam · Cold soda · Chanh vàng"*
- **Đổi cách pha chế cho nhân viên:** *"Đổi cách pha của món Old Fashioned thành: Khuấy đều với đá trong mixing glass 30 vòng, rót vào ly rock có đá khối to."*
- **Đổi trang trí:** *"Đổi garnish của Whiskey Sour thành: 1 quả cherry và vỏ cam xoắn"*
- **Đổi tên món (`new_name`):** *"Đổi tên món Glowcane (name TBD) thành Glowcane"*
  - *(Lưu ý: Đổi tên món là thao tác quan trọng, bot sẽ hiển thị xem trước và hỏi xác nhận* `OK` *trước khi đổi).*

### 3.6 Tạo món mới & Chuẩn bị lên Menu

- **Tạo món nháp mới:** *"Tạo món nháp mới: tên Matcha Sour, nhóm Cocktails, giá 139k, mô tả..."* → Món được lưu vào trạng thái `planning` (chưa hiện lên web).
- **Kiểm tra món sắp lên menu:** *"Nhóm planning có những món nào sẵn sàng lên menu?"*
- **Đưa món lên menu:** *"Đưa món Bee's Knees lên menu nhé"* (Bot sẽ kiểm tra xem món đã đủ giá, mô tả, ảnh ly chưa trước khi bật).

### 3.7 Xuất bản lên Website & Đồng bộ Máy Tính Tiền Loyverse POS (`IMP-44`)

Sau khi chỉnh sửa giá, mô tả, hoặc bật/tắt món trong Baserow:

- **Lệnh xem trước:** *"Xem trước publish menu"*
- **Lệnh xuất bản thật:** *"Publish menu lên web đi"* (hoặc *"Đẩy menu lên web"*).
- **Điều gì sẽ xảy ra trong 30–45 giây:**
  1. **Website (`Vercel`):** Tự động build lại cả trang chính thức (`/menu`) và trang thử nghiệm (`/menu-preview`).
  2. **Máy POS Loyverse tại quầy (`IMP-44`):** Tự động đồng bộ ngay lập tức giá bán (kể cả giá promo), giá cost nguyên liệu, và trạng thái món sang máy tính tiền!
  3. **Tin nhắn báo cáo:** Bot trả lời chi tiết:
     - Số món đang bán / tạm hết.
     - Link kiểm tra: `https://impurrfect-bar.meowracle.space/menu`
     - Báo cáo đồng bộ POS: Món nào vừa được cập nhật giá/promo trên máy tính tiền.

> 🕒 **Lưới an toàn tự động lúc 17:30 mỗi ngày (Pre-Open Sync):**\
> Nếu bạn chỉnh giá trên laptop lúc chiều mà quên nhắn lệnh `publish`, đúng **17:30 (Thứ 3 – Thứ 7)**, hệ thống sẽ tự động đối soát và đồng bộ giá sang máy tính tiền Loyverse trước giờ mở cửa. Nếu có món thay đổi, bot sẽ gửi tin nhắn báo cho bạn; nếu mọi thứ đã khớp, bot sẽ hoàn toàn im lặng.

---

## 4. Dành Cho Quản Trị (`Owner` — Nhắn Riêng 1-1)

Quản Trị có toàn bộ quyền hạn của Quản lý ở Mục 3, cộng thêm quyền **quản trị nhân sự**:

### 4.1 Xem danh sách nhân sự & vai trò

- *"Xem danh sách vai trò nhân sự"* (Bot sẽ liệt kê ai đang là `owner`, `manager`, hay `staff`).

### 4.2 Thăng quyền hoặc đổi vai trò nhân sự

- *"Cho Nhật Hạ làm manager"*
- *"Thăng quyền cho \[Tên nhân viên\] làm manager"*
- *"Hạ quyền của \[Tên nhân viên\] xuống staff"*

> 🎁 **Tính năng tự động chào đón thành viên mới:**
>
> - Khi nhân viên mới nhắn tin vào Group Chat lần đầu, bot tự động ghi nhận họ vào hệ thống ở mức `staff`.
> - Khi bạn thăng quyền cho ai lên `manager` hoặc `owner`, **bot sẽ tự động gửi một tin nhắn riêng chúc mừng kèm theo link hướng dẫn** cho người đó!

---

### 3.8 Gắn / Đổi / Xoá ảnh món (`IMP-48`)

Ảnh món là ảnh chụp ly nước hoặc dĩa đồ ăn hiện trên web. Bot tự chuẩn hoá mọi ảnh về **1080×1440 (tỷ lệ 3:4), định dạng .webp** để web tải nhanh trên 4G.

- **Gửi ảnh kèm chú thích (nhanh nhất):** gửi ảnh và gõ luôn *"Gắn ảnh này cho Moka Martini"* trong cùng một tin nhắn (nhớ bật **HD** khi gửi ảnh).
- **Gửi ảnh trước, nhắn tên món sau:** gửi ảnh trống → bot hỏi *"Bạn muốn gắn ảnh này cho món nào?"* → nhắn *"Gắn ảnh này cho Bourbon Highball"*. Ảnh chỉ được giữ **15 phút**, quá hạn thì gửi lại.
- **Bot sẽ tự làm gì:** tải ảnh → cắt giữa khung 3:4 → 1080×1440 `.webp` → lưu vào cột `photo_file` trong Baserow → đẩy file lên GitHub → đặt `web_image` cho món.
- **Xoá ảnh (quay về ảnh ly mặc định):** *"Xoá ảnh của Moka Martini đi"* → bot hiện xem trước → bạn trả lời *"OK"* → ảnh mới bị xoá và web quay lại dùng ảnh ly (glassware).
- **Tải ảnh trực tiếp trong Baserow:** nếu bạn làm việc trên laptop và thả ảnh vào cột `photo_file` trong view **`3. Web Presentation`**, lần bấm/nhắn **`Publish menu`** kế tiếp bot sẽ tự chuẩn hoá và đẩy lên GitHub luôn.

> ⚠️ **Lưu ý:**
>
> - Ảnh **chỉ nhận trong tin nhắn riêng 1-1** với Bot. Ảnh gửi trong Group Chat sẽ bị từ chối.
> - Gắn/xoá ảnh xong vẫn cần **`Publish menu`** rồi chờ **1-2 phút** mới thấy ảnh mới trên web.
> - Ảnh gốc càng nét càng tốt (gửi **HD**, hoặc thả file PNG gốc vào Baserow). Bot chỉ cắt và nén, không làm nét thêm.

---

## 5. Bảng Tra Cứu Nhanh Các Mẫu Câu Lệnh Thường Dùng

| Mục đích | Câu lệnh mẫu nhắn cho Bot |
| --- | --- |
| **Hỏi cách pha món** | *"Cách pha món Whiskey Sour"* |
| **Hỏi món theo rượu** | *"Có những món nào dùng rượu Tequila?"* |
| **Kiểm tra giá món** | *"Giá món Tequila Sunrise là bao nhiêu?"* |
| **Tắt món hết hàng** | *"Tạm hết món Penicillin rồi"* |
| **Tắt món theo nguyên liệu** | *"Hết bạc hà rồi, tắt các món dùng bạc hà nhé"* |
| **Đổi giá bán** | *"Đổi giá Tequila Sunrise thành 149k"* |
| **Đặt giá khuyến mãi** | *"Đặt giá promo cho Tequila Sunrise là 129k"* |
| **Xoá giá khuyến mãi** | *"Xoá giá promo của Tequila Sunrise đi"* |
| **Gắn nhãn Carousel** | *"Gắn tag Promo cho Bourbon Highball"* |
| **Sửa mô tả / thành phần** | *"Đổi mô tả web của Golden Time thành: ..."* |
| **Sửa cách pha chế** | *"Đổi cách pha của món Daiquiri thành: ..."* |
| **Sửa trang trí** | *"Đổi garnish của Gin Rickey thành: 1 lát chanh tươi"* |
| **Đổi tên món** | *"Đổi tên món ABC thành XYZ"* *(cần xác nhận OK)* |
| **Đẩy menu lên Web & POS** | *"Publish menu lên web đi"* |
| **Gắn ảnh cho món** | *"Gắn ảnh này cho Moka Martini"* *(gửi kèm ảnh, bật HD)* |
| **Xoá ảnh món** | *"Xoá ảnh của Moka Martini đi"* *(cần xác nhận OK)* |
| **Quản lý quyền nhân viên** | *"Xem danh sách nhân sự"* hoặc *"Cho Nhật Hạ làm manager"* |

---

## 6. Quản Lý Việc Nhóm Hàng Ngày — Bảng `BAR` (`IMP-47`)

Ngoài menu, bot còn quản lý **việc nhà của quán** trên bảng riêng **`BAR`** (`impurrfect Bar Team`) tại `plan.meowracle.space`. Dùng được ở **Group Chat chung** và **DM riêng** — ai trong nhóm cũng tạo/giao/xong việc được; quyền sửa menu/giá vẫn chỉ ở DM của chủ/quản lý.

### 6.1 Bảng BAR có gì
- **4 cột:** `To Do` → `Doing` → `Done` → `Canceled`. Mỗi việc có mã `BAR-1`, `BAR-2`...
- **4 người phụ trách:** Tín, Hạ, Chị Liên, Anh Hưng (hoặc "Cả nhóm").
- **5 nhóm việc:** `mua-do` (mua nguyên liệu/đá/ly), `quan-vanhanh` (dọn dẹp, sửa chữa, chuẩn bị), `meo` (thức ăn/cát/thú y cho mèo), `marketing` (chụp ảnh, bài đăng, in menu), `tai-chinh` (hoá đơn, tiền nhà, Két Quán).

### 6.2 Các câu lệnh mẫu
| Mục đích | Câu lệnh mẫu |
|---|---|
| Xem việc cần làm | *"@Bot việc cần làm"* |
| Xem việc của một người | *"@Bot việc của chị Liên"*, *"@Bot việc của mình"* |
| Tạo & giao việc | *"@Bot giao Hạ mua 2kg chanh trước thứ 5"* |
| Nhắc việc cho mình | *"@Bot nhắc mình chiều mai đặt đá"* |
| Ghi việc không giao ai | *"@Bot ghi việc: sửa quạt tuần này"* |
| Đánh dấu xong | *"@Bot xong BAR-1"* hoặc *"@Bot xong việc mua chanh"* |
| Đang làm | *"@Bot đang làm BAR-2"* |
| Mở lại / huỷ | *"@Bot mở lại BAR-2"*, *"@Bot huỷ BAR-3"* |
| Đổi người phụ trách | *"@Bot giao BAR-3 cho anh Hưng"* |
| Đổi hạn | *"@Bot dời BAR-3 sang thứ 6"* |

- Bot hiểu ngày tương đối (`mai`, `thứ 5`, `chiều nay`) theo giờ Sài Gòn và tự quy đổi thành ngày cụ thể.
- Việc nhóm là thao tác nội bộ, **làm 1 bước ngay** (không cần xác nhận như sửa menu). Làm sai cứ nhắn *"mở lại BAR-x"*.
- Nếu nhiều việc cùng khớp tên, bot sẽ liệt kê `[BAR-x]` để bạn chọn, không tự đoán.

### 6.3 Thông báo tự động (không spam)
- **Tạo/giao việc trên web** (`plan.meowracle.space`) → bot gửi **1 tin ngắn** vào Group Chat: `📋 Việc mới trên bảng [BAR-4]: ...`.
- Việc tạo **từ Zalo** được đánh dấu `<!-- via:zalo -->` nên **không bị báo trùng** về nhóm.
- **Thứ 3 lúc 12:00:** tổng hợp việc đang mở theo từng người. **Không có việc nào → im lặng tuyệt đối.**
- **Thứ 4 – Thứ 7 lúc 16:00:** chỉ nhắc việc **tới hạn hôm nay / quá hạn** trước giờ mở cửa. **Không có việc tới hạn → im lặng tuyệt đối.**

> 💡 Việc trên Zalo và việc trên web là **cùng một bảng**: tạo trên web thì Zalo thấy, nhắn xong trên Zalo thì web cập nhật ngay.

---

## 7. Kết Ca & Báo Cáo Đêm — `/chot-ca` (IMP-39)

> Tự động mỗi sáng **09:00 (giờ VN)**, ngay sau khi ca kinh doanh đóng cửa theo quy tắc **chốt ca 05:00** — bill trả sau nửa đêm vẫn thuộc ca tối hôm trước, không bị cắt sang ngày mới.

### 7.1 Báo cáo tự động hằng đêm
Bot gửi tự động vào **Group Chat Co-founders** (hoặc gửi riêng khi gõ lệnh trong DM):
- Doanh thu gộp / thuần, giảm giá theo từng loại (Happy Hour, Bạn bè…), COGS lý thuyết + biên lợi nhuận.
- Số bills, số hoàn tiền, top món bán chạy.
- Rượu mạnh đã rút lý thuyết (ml ~ chai), lon/chai đã bán.
- ⚠️ Cảnh báo nguyên liệu tồn dưới par level.

Mọi bill được **lưu trữ vĩnh viễn trên server** (Loyverse chỉ cho xem 31 ngày) và đồng bộ vào tab `POS_Sales` của Google Sheet `P&L - Impurrfect`.

### 7.2 Lệnh xem báo cáo ca: `/chot-ca` & câu tự nhiên (Dùng được cả Group Chat lẫn DM riêng)
- Dùng được trong **Group Chat chung của quán** hoặc **DM riêng 1-1** với bot:
  - Nhắn trong **Group Chat** → Bot trả lời thẳng vào Group cho cả nhóm co-founders cùng xem và đối soát.
  - Nhắn trong **DM riêng** → Bot trả lời riêng vào DM cho bạn.
- **Xem báo cáo ca của ngày bất kỳ:**
  - Lệnh có ngày: `/chot-ca 04/12` hoặc `/chot-ca 05/12`
  - Câu tự nhiên: `báo cáo ca đêm 04/12`, `kết ca 05/12`, `chốt ca 04/12`
- **Xem ca gần nhất (hôm qua):**
  - Gõ lệnh ngắn `/chot-ca` hoặc `báo cáo ca đêm`
- An toàn chạy lại nhiều lần: Bot không trừ kho đôi (idempotent), bill không bị lưu trùng.

### 7.3 Lưu ý tồn kho
- Dòng "còn ~X chai/lon" và cảnh báo par level chỉ chính xác **sau khi hoàn tất đếm kho lần đầu (baseline)** — trước đó bot vẫn báo ml/chai tiêu thụ lý thuyết chính xác từng đêm.
