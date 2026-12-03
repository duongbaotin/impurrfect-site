---
title: 'Ghi Chi Phí & Sổ Quỹ Qua Zalo Bot'
description: 'Quy trình 5 giây ghi mọi khoản chi vào sổ quỹ, trừ Quỹ 3M cuốn chiếu và Két Quán 1M ngay trong Zalo.'
order: 1
badge: 'Co-Founders'
icon: '💰'
readTime: '5 phút'
updatedAt: '2026-12'
---

> **Dành cho:** Tín, Hạ, Chị Liên, Anh Hưng & Co-founders quán **im*purr*fect (a cat dive bar)**.  
> **Tôn chỉ:** Đơn giản tối đa, không ai phải mở Google Sheets khi đang xách đồ ở chợ hay bận việc. 100% chi phí được ghi nhận, trừ quỹ cuốn chiếu và cập nhật giá vốn tự động ngay trong **Zalo quen thuộc**!

---

## 1. Tóm Tắt 30 Giây: Quỹ Hoạt Động Của Quán Hoạt Động Thế Nào?

Quán vận hành theo **Cơ Chế Cuốn Chiếu 10 Triệu** (`10M VND Revolving Float`):

1. **Quỹ 3M Cá Nhân (Liên 3M, Hạ 3M, Tín 3M):** Quán cấp sẵn 3.000.000 ₫ trong tài khoản mỗi người. Mua đồ trên 100.000 ₫ (rượu, siro, ly, sửa chữa, trái cây sỉ...) thì dùng quỹ này chuyển khoản, rồi nhắn Zalo 1 câu để bot ghi sổ.
2. **Két Quán 1M (Tiền mặt tại quầy bar):** Dành cho chi lặt vặt dưới 100.000 ₫ (mua đá, chanh sả lẻ, tip ship...). Lấy tiền mặt xài, **tuyệt đối không cần giữ hoá đơn**. Cuối tháng đếm tiền còn lại nạp bù 1 lần.
3. **Khi Quỹ 3M còn dưới 1.000.000 ₫:** Sau mỗi lần bạn ghi chi phí, bot sẽ tự động báo số dư còn lại. Khi quỹ xuống dưới 1M, bot sẽ nhắc quán chuyển khoản nạp bù về lại đúng 3M!

---

## 2. Quy Trình 2 Bước Cực Kỳ An Toàn (Xem Trước → Bấm OK)

Mỗi lần chi tiền, bạn chỉ mất đúng **5 giây trên Zalo** qua 2 bước:

1. **Bước 1 (Nhắn tin):** Bạn nhắn 1 câu chi tiêu tự nhiên (VD: `chợ 2kg chanh không hạt 70k`).
2. **Bước 2 (Xác nhận):** Bot gửi lại Thẻ Xem Trước (Tên món, Số tiền, Quỹ chi).
   - Nếu đúng: Nhắn **`OK`** (hoặc `lưu`) → Bot lưu vào sổ Google Sheet và báo số dư quỹ 3M còn lại.
   - Nếu sai hoặc đổi ý: Nhắn **`Hủy`** (hoặc `thôi`) → Bot xóa bản nháp ngay lập tức, không làm rác sổ sách!

> ⏱️ **Thời hạn xác nhận:** Bản xem trước chờ bạn trong **10 phút**. Nếu bận không nhắn gì, bot tự động hủy bản nháp sau 10 phút để tránh lưu nhầm.

---

## 3. Cách Nhắn Tin Với Bot Trên Zalo (Cực Dễ & Tự Nhiên)

Bạn có thể nhắn ở 2 nơi:

- **Trong Nhóm Zalo Co-founders:** Gắn thẻ `@Bot impurrfect` ở đầu câu để cả nhóm cùng nắm chi tiêu minh bạch (VD: `@Bot chợ 2kg chanh 70k`).
- **Trong Tin Nhắn Riêng (1-1) Với Bot:** Nhắn trực tiếp không cần gắn thẻ (VD: `chợ 2kg chanh 70k`), rất tiện khi đang đi đường.

### Bảng Câu Nhắn Mẫu Cho Từng Nhu Cầu

| Bạn chi tiền việc gì | Câu nhắn mẫu vào Zalo | Bot sẽ tự làm gì |
|---|---|---|
| **Mua nguyên liệu pha chế** | `@Bot mua 2 chai Beefeater Gin 740k shopee` | Gán danh mục `NVL - rượu`, tự quy đổi thành `1.400 ml`, trừ quỹ 3M của bạn |
| **Đi chợ mua trái cây / đồ tươi** | `@Bot chợ 2kg chanh không hạt 70k` | Gán danh mục `NVL - khác`, trừ quỹ 3M của bạn, watchdog tự đối soát giá vốn |
| **Mua đồ vận hành quán** | `@Bot mua nến thơm quầy bar 120k` | Tự phân loại vào `Vận hành`, trừ quỹ 3M của bạn, không ảnh hưởng giá cocktail |
| **Chi tiền sửa chữa / đồ dùng** | `@Bot sửa quạt bàn 150k vận hành` | Tự phân loại vào `Vận hành`, trừ quỹ 3M của bạn |
| **Mua đồ trang trí quán** | `@Bot mua dây đèn nháy 200k decor` | Tự phân loại vào `Décor`, trừ quỹ 3M của bạn |
| **Nhắn hộ cho co-founder khác** | `@Bot chị Liên mua 2 khay gà 50k` | Tự nhận diện chữ `chị Liên` và trừ vào **Quỹ của Chị Liên** (kể cả khi Tín nhắn) |
| **Lấy tiền mặt từ Két Quán** | `@Bot mua 2 bao đá 20k tiền két`<br>*(hoặc: "bằng hũ tiền mặt", "tiền quán")* | Tự gán nguồn chi là **`Két Quán (1M)`** |
| **Chi tiền túi riêng (ngoài quỹ)** | `@Bot mua ly 150k tiền túi Tín` | Tự gán nguồn chi là **`Cá nhân khác`** để cuối tháng quán hoàn tiền túi |
| **Mua nhiều món cùng 1 lúc** | `@Bot mua cam, chanh dây, dưa hấu hết 256k chợ` | Nhận diện **Mua gộp nhiều món**: trừ đủ 256k vào quỹ nhưng không gán sai giá vào món lẻ |

---

## 4. Các Quy Tắc Tính Tiền Thông Minh Của Bot

1. **Quy tắc Tổng Tiền (Mặc định):**
   - Khi nhắn: `"mua 2 khay gà giá 50k"` hoặc `"chợ 2kg chanh 70k"`, bot hiểu số tiền đó là **TỔNG TIỀN CẢ ĐỢT MUA** (tức 50k cho 2 khay gà, 70k cho 2kg chanh).
   - Bot **CHỈ nhân** khi bạn gõ rõ chữ đơn giá: `"mỗi"`, `"từng"`, `"50k/khay"`, `"50k 1 khay"`.  
     *(Ví dụ: "mua 2 khay gà mỗi khay 50k" → Bot sẽ tính 2 x 50k = 100.000 ₫)*.
2. **Cách viết tắt số tiền:**
   - Bot hiểu linh hoạt: `70k` = 70.000 ₫, `1tr2` hoặc `1.2tr` = 1.200.000 ₫, `80 nghìn` = 80.000 ₫, `5,5k` = 5.500 ₫.
3. **Tự động quy đổi dung tích chai / thùng:**
   - Khi mua rượu theo chai: Nhắn `"2 chai Nhậu Vodka 500k"`, bot tự đọc dung tích chai 700ml và quy đổi ra **`1.400 ml`** để tính đơn giá vốn từng ml cho bar.
   - Khi mua bia theo thùng: Nhắn `"1 thùng bia Tiger 290k"`, bot tự hiểu là **`24 lon`**.

---

## 5. Cách Hủy Hoặc Sửa Khi Ghi Nhầm

### Trường hợp 1: Khi đang ở bước xem trước (Chưa bấm "OK")

- Bạn chỉ cần nhắn chữ: **`"Hủy"`** (hoặc *"hủy đi"*, *"thôi"*, *"bỏ qua"*).
- Bot sẽ xóa bản nháp ngay lập tức và báo: *"Đã hủy giao dịch."*

### Trường hợp 2: Khi đã lỡ bấm "OK" và lưu vào sổ rồi

Nếu phát hiện gõ nhầm số tiền hoặc người chi sau khi đã lưu:

- Bạn nhìn vào mã giao dịch trong tin nhắn biên lai của bot (Ví dụ: `EXP-202612-004`).
- Nhắn vào Zalo:  
  > **`xóa EXP-202612-004`** *(hoặc: `hủy EXP-202612-004`)*
- Bot sẽ tự động tìm dòng đó trong Google Sheet, xóa dòng, cộng hoàn tiền lại ngay vào Quỹ 3M của bạn và gửi biên lai xác nhận!

---

## 6. Bảng Tóm Tắt Lệnh Nhanh

| Hành động | Cú pháp nhắn Zalo |
|---|---|
| **Báo chi tiền bất kỳ** | `@Bot [tên món] [số lượng] [số tiền] [ghi chú/nguồn chi nếu có]` |
| **Xác nhận lưu vào sổ** | Nhắn **`OK`** (hoặc `oke`, `lưu`, `xác nhận`) |
| **Hủy bản nháp đang chờ** | Nhắn **`Hủy`** (hoặc `thôi`, `bỏ qua`) |
| **Xóa một khoản chi đã lưu** | Nhắn **`xóa EXP-YYYYMM-NNN`** (hoặc `hủy EXP-YYYYMM-NNN`) |
| **Xem việc nhóm quán** | `@Bot việc cần làm` *(Tính năng việc nhóm BAR-xx)* |
| **Hỏi công thức cocktail** | `@Bot công thức Whiskey Sour` |
