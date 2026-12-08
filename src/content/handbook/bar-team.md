---
title: 'Vận Hành Nhóm Quán Qua Zalo'
description: 'Giao việc, theo dõi và báo xong ngay trong nhóm Zalo quen thuộc — không cần app mới hay bảng Kanban.'
order: 2
badge: 'All Crew'
icon: '📋'
readTime: '7 phút'
updatedAt: '2026-12'
---
> **Dành cho:** Tín, Hạ, Chị Liên, Anh Hưng & Nhân sự quán **im*purr*fect (a cat dive bar)**.  
> **Nguyên tắc cốt lõi:** Không bắt ai phải cài thêm app hay học dùng bảng Kanban. 100% việc quán được giao, theo dõi và báo xong ngay trong **Nhóm Zalo quen thuộc** bằng tiếng Việt tự nhiên!

---

## 1. Bức Tranh Tổng Thể (Ai Làm Gì & Ở Đâu?)

Quán chúng mình có 2 không gian làm việc tách biệt rất rõ ràng:

```
[Bảng Kỹ Thuật / AI: IMP] ── (Chỉ Tín & AI quản lý code, web, công thức, giá)
           │
           ▼
[Bảng Việc Quán: BAR]     ── (Lưu trữ việc thực tế: mua đồ, sửa quạt, cát mèo...)
           ▲
           │ (Tự động đồng bộ 2 chiều qua Bot)
           ▼
[Nhóm Zalo Quán]          ── NƠI CẢ NHÓM NÓI CHUYỆN HÀNG NGÀY!
```

- **Nhóm Zalo (`impurrfect crew`):** Là nơi duy nhất mọi người cần mở lên. Muốn nhờ ai mua gì, sửa gì, chỉ cần nhắn tự nhiên vào nhóm (hoặc nhắn riêng cho bot).
- **Bot Zalo (`@Bot impurrfect`):** Đóng vai trò như một **thư ký quán 24/7**. Bot tự động ghi nhớ, nhắc nhở trước giờ mở quán và đánh dấu khi ai đó làm xong.
- **Bảng `BAR` trên máy chủ (`plan.meowracle.space`):** Tín và Hạ có thể mở trên điện thoại/máy tính để xem danh sách tổng thể dạng thẻ trực quan nếu muốn, nhưng **Hưng và Liên không bao giờ bắt buộc phải mở**.

---

## 2. Cách Nhắn Tin Với Bot Trên Zalo (Siêu Dễ, Tự Nhiên)

Trong nhóm Zalo, chỉ cần gắn thẻ `@Bot impurrfect` ở đầu câu. Nếu nhắn tin riêng (1-1) với Bot thì không cần gắn thẻ.

### 2.1 Giao việc / Ghi nhớ việc mới
Nhắn người làm + nội dung + (hạn chót nếu có):

| Bạn muốn làm gì | Câu nhắn mẫu vào Zalo | Bot sẽ làm gì |
|---|---|---|
| **Giao việc cho người cụ thể** | `@Bot giao Hạ mua 2kg chanh và bạc hà trước thứ 5` | Tạo việc `[BAR-x]`, gán người phụ trách là **Hạ**, hạn chót T5 |
| **Giao việc cho Chị Liên / Anh Hưng** | `@Bot giao chị Liên mua 2 bao cát mèo chiều mai` | Tạo việc `[BAR-x]`, gán **Liên**, hạn ngày mai |
| **Giao việc cho Tín** | `@Bot giao Tín kiểm tra lại loa và quạt` | Tạo việc `[BAR-x]`, gán **Tín** |
| **Tự nhận việc / Tự nhắc mình** | `@Bot nhắc mình chiều mai ghé lấy đá` | Tạo việc `[BAR-x]`, gán **chính bạn** (dựa theo nick Zalo) |
| **Việc chung (ai rảnh thì làm)** | `@Bot ghi việc: giặt rèm cửa tuần này` | Tạo việc `[BAR-x]`, để trống người làm (`Cả nhóm`) |

*(Mẹo: Bạn có thể viết tắt hoặc dùng từ thân mật: `Hạ`, `chị Liên`, `anh Hưng`, `Tín`, `mình`, `tôi` bot đều hiểu đúng người).*

---

### 2.2 Xem danh sách việc cần làm
Khi muốn biết hôm nay quán có việc gì tồn đọng hoặc ai đang phải làm gì:

- **Xem toàn bộ việc chưa xong của quán:**  
  👉 `@Bot việc cần làm` (hoặc `@Bot danh sách việc`)  
  *Bot sẽ trả về danh sách việc đang chờ làm (To Do / Doing), kèm mã số `[BAR-x]`, người phụ trách và hạn chót.*
- **Xem việc riêng của một người:**  
  👉 `@Bot việc của Hạ`  
  👉 `@Bot việc của chị Liên`  
  👉 `@Bot việc của mình`  
  *Bot chỉ lọc ra những việc của đúng người đó.*

---

### 2.3 Báo đã làm xong / Huỷ việc
Khi đã mua xong đồ hoặc sửa xong:

- **Báo xong theo tên việc (Fuzzy match - không cần nhớ số):**  
  👉 `@Bot xong việc mua chanh`  
  👉 `@Bot đã sửa xong quạt`  
  *Bot tự tìm đúng việc mua chanh / sửa quạt và chuyển sang `Done`.*
- **Báo xong theo mã số thẻ:**  
  👉 `@Bot xong BAR-1`  
- **Đang tiến hành làm:**  
  👉 `@Bot đang làm BAR-2`  
- **Không cần làm nữa (Huỷ):**  
  👉 `@Bot huỷ việc mua đá` (hoặc `@Bot huỷ BAR-3`)  

---

## 3. Nhịp Nhắc Nhở Tự Động (Nguyên Tắc: Không Làm Phiền)

Để nhóm Zalo không bị biến thành một "cỗ máy spam thông báo", Bot tuân thủ quy tắc **Option C (Tối giản & Tinh tế)**:

1. **Thông báo việc mới tạo từ Web:**
   - Khi Tín hoặc Hạ tạo việc từ giao diện web `plan.meowracle.space`, Bot sẽ gửi **1 tin nhắn duy nhất** vào nhóm Zalo để người được giao biết:
     > `📋 Việc mới [BAR-4]: Mua 2 bao cát mèo`  
     > `• Phụ trách: Chị Liên · Hạn: 15/11`
   - Những việc tạo trực tiếp trong Zalo sẽ **không bị lặp lại thông báo** này.
2. **Điểm tin đầu tuần (Thứ Ba lúc 12:00 Trưa):**
   - Thứ Ba là ngày đầu tiên quán mở cửa trong tuần (quán nghỉ CN & T2).
   - Đúng 12:00 trưa, Bot tổng hợp ngắn gọn các việc cần chuẩn bị trong tuần gửi vào nhóm.  
   - **Nếu tuần đó không có việc gì tồn:** Bot **hoàn toàn im lặng**, tuyệt đối không spam tin rác.
3. **Cảnh báo việc đến hạn (Thứ Tư – Thứ Bảy lúc 16:00 Chiều):**
   - Lúc 16:00 chiều (2 tiếng trước giờ mở quán lúc 18:00), Bot chỉ quét xem có việc nào **hạn chót là hôm nay hoặc đã quá hạn** hay không.
   - **Nếu không có việc nào gấp:** Bot **100% im lặng**.
   - **Nếu có việc gấp chưa xong:** Bot nhắn nhắc nhẹ người phụ trách trước khi tới quán.

---

## 4. Bảng Tra Cứu Tên Nhãn Phân Loại (`Labels`)

Trên bảng `BAR`, các công việc được tự động hoặc chủ động gắn 5 nhãn màu để dễ theo dõi chi phí và mảng vận hành:

| Nhãn (`Label`) | Màu | Ý nghĩa & Ví dụ công việc |
|---|---|---|
| **`mua-do`** | Vàng cam | Mua trái cây, đá, sữa, nguyên liệu pha chế, đồ khô, đồ dùng tiêu hao. |
| **`quan-vanhanh`** | Xanh dương | Sửa quạt, vệ sinh máy lạnh, chuẩn bị syrup trước giờ mở, thay bóng đèn. |
| **`meo`** | Hồng | Mua cát mèo, hạt/pate cho mèo, đưa mèo đi tiêm/khám thú y. |
| **`marketing`** | Tím | Chụp ảnh món mới, đăng bài Threads/Facebook/IG, in lại tờ menu giấy. |
| **`tai-chinh`** | Xanh lá | Đóng tiền điện nước, tiền thuê mặt bằng, nạp tiền Két Quán, hoàn tiền tạm ứng. |

---

## 5. Kịch Bản Mẫu Thực Tế Tại Quán

### Kịch bản 1: Chiều thứ Tư chuẩn bị mở quán
- **14:00:** Chị Liên kiểm tra kho thấy hết bạc hà, nhắn vào nhóm:  
  `@Bot giao Hạ mua giúp 200g bạc hà trước 17h hôm nay`
- **14:00:** Bot xác nhận:  
  `✅ Đã ghi việc [BAR-10]: Mua 200g bạc hà · Phụ trách: Nhật Hạ · Hạn: Hôm nay 17:00`
- **16:30:** Hạ đi chợ mua xong, nhắn vào nhóm:  
  `@Bot xong việc bạc hà nhé`
- **16:30:** Bot báo lại:  
  `🎉 Đã đánh dấu hoàn thành [BAR-10]: Mua 200g bạc hà (Nhật Hạ).`
- 👉 **Kết quả:** Cả nhóm đều biết bạc hà đã có, không ai phải hỏi đi hỏi lại *"Ai mua bạc hà chưa?"*.

### Kịch bản 2: Tín lên kế hoạch trên laptop buổi sáng
- Tín mở `plan.meowracle.space`, vào dự án **`BAR`**, bấm tạo thẻ: `Thay dây curoa quạt hút mùi`, gán cho **Anh Hưng**, hạn Thứ Sáu.
- Trong tích tắc, nhóm Zalo nhận được tin nhắn từ Bot:  
  `📋 Việc mới trên bảng [BAR-11]: Thay dây curoa quạt hút mùi`  
  `• Phụ trách: Anh Hưng · Hạn: T6 20/11`
- Anh Hưng đọc được trên Zalo mà không cần tài khoản hay app nào khác.

---

## 6. Hướng Dành Riêng Cho Tín & Hạ (Quản Trị Viên)

1. **Bảo vệ quyền chỉnh sửa Menu:**
   - Các lệnh chỉnh sửa giá, công thức, bật/tắt món hay bấm Publish lên website **vẫn được khoá cứng ở tin nhắn riêng (Private DM)** của Tín và Hạ.
   - Trong nhóm chat chung, nhân sự chỉ có quyền tra cứu món và dùng các lệnh quản lý việc quán `BAR-xx`.
2. **Khi có thêm nhân sự mới (Bartender part-time):**
   - Chỉ cần nhân sự mới nhắn tin vào nhóm Zalo, hệ thống tự động ghi nhận Zalo ID vào bảng `staff_roles` trên Baserow.
   - Nếu muốn nhân sự đó nhận việc trên bảng `BAR`, Tín chỉ cần cập nhật tên gọi tắt (`aliases`) trong bảng `staff_roles` là Bot sẽ hiểu ngay.

---

## 7. Quy Tắc Vận Hành 2 Hộp Tiền Quầy Bar & Đóng Ca (IMP-39)

Dành riêng cho Bartender / người trực ca. Quán bố trí **2 hộp tiền vật lý tách biệt hoàn toàn** tại quầy bar:

### 1. HỘP 1: Quỹ Chi Tiêu Lặt Vặt 1 Triệu (In-Bar Float 1M)
- **Mục đích:** Chỉ dùng để chi các khoản mua đồ lặt vặt tại quầy (`< 100.000 ₫`: mua bịch đá, chanh, sả, tiền tip shipper...).
- **Cơ chế nạp bù (Refill):** Hết tiền cứ báo nhóm, tài khoản quán sẽ bắn tiền nạp bù (refill) lại hộp, y hệt như cơ chế nạp bù quỹ 3M của các co-founders.
- **Quy tắc vàng:** **Tuyệt đối không bỏ tiền khách trả vào hộp này**, và **không lấy tiền từ hộp này để thối cho khách**.

### 2. HỘP 2: Két Bán Hàng & Tiền Thối Khách (Guest Cash Drawer)
- **Mục đích:** Nhận tiền mặt khách trả khi khách không chuyển khoản, và lấy tiền từ hộp này để thối lại cho khách khi khách đưa dư.
- **Tiền thối đầu tháng (Vốn mồi 1M):** Ngày mùng 1 đầu tháng, quán tạm mượn 1 co-founder (ví dụ Hạ) 1.000.000 ₫ tiền lẻ bỏ vào Hộp 2 làm vốn thối. Sau vài ngày hoạt động, khi lượng tiền mặt thu từ khách đã đủ nhiều, quán rút đúng 1.000.000 ₫ tiền mặt trả lại cho co-founder. Từ đó đến cuối tháng, Hộp 2 tự nuôi chính nó.

### 3. Đóng ca mỗi đêm & POS Loyverse
- **Bán gì bấm nấy trên POS Loyverse:** Mọi ly nước phục vụ khách (kể cả ly comp mời khách quen hay giảm giá bạn bè) đều phải được **bấm bill đóng bàn trên máy POS Loyverse** để bot tự động trừ kho nguyên liệu lý thuyết và tính doanh thu chuẩn.
- **Quy tắc "Thùng đổi vỏ chai":** Khi rót hết sạch 1 chai rượu mạnh (Jim Beam, Gin, Tequila, Chivas...), **thả vỏ chai rỗng vào "Thùng đổi vỏ"** dưới quầy bar rồi mới được lấy chai mới từ tủ kho ra khui.
- **Đóng ca hằng đêm:** Tiền mặt khách trả nằm gọn trong Hộp 2, đối soát khớp với dòng **"Doanh thu tiền mặt"** trên báo cáo POS Loyverse. Hộp 1 chi vặt giữ nguyên độc lập.
