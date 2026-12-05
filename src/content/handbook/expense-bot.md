---
title: 'Ghi Chi Phí & Sổ Quỹ Qua Zalo Bot'
description: 'Quy trình 5 giây ghi mọi khoản chi vào sổ quỹ, trừ Quỹ 3M cuốn chiếu và Két Quán 1M ngay trong Zalo.'
order: 1
badge: 'Co-Founders'
icon: '💰'
readTime: '5 phút'
updatedAt: '2026-12'
---
> **Dành cho:** Tín, Hạ, Chị Liên & Co-founders quán **im*purr*fect (a cat dive bar)**.  
> **Tôn chỉ:** Đơn giản tối đa, không ai phải mở Google Sheets khi đang xách đồ ở chợ hay bận việc. 100% chi phí được ghi nhận, trừ quỹ cuốn chiếu và cập nhật giá vốn tự động ngay trong **Zalo quen thuộc**!

---

## 1. Tóm Tắt 30 Giây: Quỹ Hoạt Động Của Quán Hoạt Động Thế Nào?

Quán vận hành theo **Cơ Chế Cuốn Chiếu 10 Triệu** (`10M VND Revolving Float`):
1. **Quỹ 3M Cá Nhân (Liên 3M, Hạ 3M, Tín 3M):** Quán cấp sẵn 3.000.000 ₫ trong tài khoản mỗi người. Mua đồ trên 100.000 ₫ (rượu, siro, ly, sửa chữa, trái cây sỉ...) thì dùng quỹ này chuyển khoản, rồi nhắn Zalo 1 câu hoặc gửi ảnh hóa đơn để bot ghi sổ.
2. **Két Quán 1M (Tiền mặt tại quầy bar):** Dành cho chi lặt vặt dưới 100.000 ₫ (mua đá, chanh sả lẻ, tip ship...). Lấy tiền mặt xài, **tuyệt đối không cần giữ hoá đơn**. Cuối tháng đếm tiền còn lại nạp bù 1 lần.
3. **Khi Quỹ 3M còn dưới 1.000.000 ₫:** Sau mỗi lần bạn ghi chi phí, bot sẽ tự động báo số dư còn lại. Khi quỹ xuống dưới 1M, bot sẽ nhắc quán chuyển khoản nạp bù về lại đúng 3M!

---

## 2. Quy Trình 2 Bước Cực Kỳ An Toàn (Xem Trước → Bấm OK)

Mỗi lần chi tiền, bạn chỉ mất đúng **5 giây trên Zalo** qua 2 bước:

1. **Bước 1 (Gửi thông tin):**
   - **Cách 1 (Gửi ảnh):** Chụp và gửi ảnh hóa đơn giấy siêu thị, phiếu thu viết tay, hoặc ảnh chụp màn hình đơn hàng Shopee/Lazada.
   - **Cách 2 (Nhắn chữ):** Nhắn 1 câu tự nhiên (1 món hoặc nhiều món gộp).
2. **Bước 2 (Xác nhận & Kiểm tra):** Bot gửi lại Thẻ Xem Trước (tên món, số lượng, số tiền, nguồn chi).
   - Nếu đúng: Nhắn **`OK`** (hoặc `lưu`, `chuẩn rồi`) → Bot lưu vào sổ Google Sheet và báo số dư quỹ 3M còn lại.
   - Nếu sai hoặc đổi ý: Nhắn **`Hủy`** (hoặc `thôi`, `thôi dẹp`) → Bot xóa bản nháp ngay lập tức, không làm rác sổ sách!

> ⏱️ **Thời hạn xác nhận:** Bản xem trước chờ bạn trong **10 phút**. Nếu bận không nhắn gì, bot tự động hủy bản nháp sau 10 phút để tránh lưu nhầm.

---

## 3. Cách Sử Dụng Tiện Nhất: Nhắn 1-1 Với Bot & Tự Động Báo Vào Group

Bạn có thể tương tác với bot ở 2 nơi:
- **Khuyến nghị tốt nhất (Chat riêng 1-1 với @Bot impurrfect):**
  - Mở chat riêng 1-1 với Bot, quăng ảnh hóa đơn hoặc gõ text chi tiêu vào. **Không cần tag `@Bot` phiền phức**.
  - Xem thẻ xem trước và nhắn `OK` ngay trong chat 1-1.
  - **Tự động minh bạch tài chính:** Ngay khi bạn bấm `OK`, bot sẽ **tự động bắn một thông báo tóm tắt vào Group Co-founders** (kèm danh sách món, tổng tiền, người chi và số dư quỹ còn lại). Cả nhóm đều nắm rõ mà không bị rác group bởi các tin nhắn nháp!
- **Trong Nhóm Zalo Co-founders:** Nếu nhắn trong nhóm, bạn cần gắn thẻ `@Bot impurrfect` ở đầu câu.

---

## 4. Chụp Ảnh Hóa Đơn & Đánh Dấu Món Của Quán (Frictionless OCR)

Khi đi siêu thị (MM Mega Market, WinMart, An Nam) hoặc mua hàng online:
1. **Hóa đơn toàn đồ của quán:** Chụp ảnh rõ nét và gửi thẳng vào chat 1-1 cho bot. Bot tự bóc tách từng món, tự cộng tổng tiền.
2. **Hóa đơn TRỘN đồ của quán và đồ cá nhân riêng:**
   - Dùng bút (khuyến nghị bút màu cam hoặc bút dạ quang) **khoanh một ô tròn hoặc gạch nhẹ ở đầu dòng** các món mua cho quán (ở mép lề trái trước tên món, không gạch đè lên chữ).
   - Bot sẽ tự động **chỉ lấy các món có đánh dấu**, và tự loại bỏ các món cá nhân không khoanh ra khỏi hóa đơn!
3. **Ảnh hóa đơn được nén & lưu tự động:**
   - Bot tự nén giảm dung lượng ảnh đến ~91% và upload lưu trữ vĩnh viễn vào Google Drive của quán (`Hóa Đơn Chi Phí / YYYY-MM`).
   - Đường link xem lại ảnh gốc được gắn sẵn trên thẻ xác nhận và lưu vào cột ghi chú của sổ quỹ.

---

## 5. Nhắn Tin Văn Bản Nhiều Món Cùng Lúc

Bạn không cần gửi từng tin lẻ tẻ cho mỗi món nữa. Bot hỗ trợ ghi nhiều món trong 1 tin nhắn duy nhất:

### Cách 1: Xuống dòng từng món
```text
đá me ngọt 1 hũ 75k
thảm quầy bar 1 cái 35k
bắp hạt 1kg 60k
```

### Cách 2: Viết liền một hàng bằng dấu phẩy hoặc từ nối ("với", "và", "thêm")
```text
mua 2 khay gà 70k với 1 túi khoai 73k thêm chai nước rửa chén 25k
```

Bot sẽ tự động phân rã thành từng dòng độc lập:
- Nhận diện đúng danh mục chi phí (thảm/nước rửa chén tự vào `Vận hành`, gà/khoai tự vào `NVL - khác`).
- Đối soát giá vốn NVL tự động cho từng món độc lập trên Watchdog.

---

## 6. Mẹo Chỉnh Sửa Nhanh 1-Chạm Trên Thẻ Xem Trước

Khi nhận được Thẻ Xem Trước, nếu bot đọc lố món hoặc bạn muốn chỉnh sửa nhanh:

| Nhu cầu chỉnh sửa | Cú pháp nhắn Zalo | Ví dụ thực tế |
|---|---|---|
| **Bỏ một món bị khoanh nhầm** | `bỏ <số dòng>` | `bỏ 2` *(bỏ món [2], tự trừ tiền và cập nhật thẻ)* |
| **Đổi tổng tiền thực trả** | `thực trả <số tiền>` | `thực trả 150k` *(hoặc: `thực trả của quán 150k`)* |
| **Sửa nhanh số tiền 1 món** | `sửa <số dòng> <số tiền>` | `sửa 4 90k` *(món [4] đổi thành tiền thành 90k)* |
| **Sửa chi tiết món** | `sửa <số dòng>: <tên>, <sl>, <thành tiền>` | `sửa 3: chanh dây, 3kg, 95k` |
| **Sửa theo đơn giá** | `sửa <số dòng>: <tên>, <sl>, <đơn giá/đvt>` | `sửa 3: dưa hấu, 2kg, 20k/kg` *(tự nhân 2 x 20k = 40k)* |

---

## 7. Các Quy Tắc Tính Tiền Thông Minh Của Bot

1. **Quy tắc Tổng Tiền (Mặc định):**
   - Khi nhắn: `"mua 2 khay gà giá 50k"` hoặc `"chợ 2kg chanh 70k"`, bot hiểu số tiền đó là **TỔNG TIỀN CẢ ĐỢT MUA** (tức 50k cho 2 khay gà, 70k cho 2kg chanh).
   - Bot **CHỈ nhân** khi bạn gõ rõ chữ đơn giá: `"mỗi"`, `"từng"`, `"50k/khay"`, `"50k 1 khay"`, `"30k/kg"`.  
     *(Ví dụ: "mua 2 khay gà mỗi khay 50k" → Bot sẽ tính 2 x 50k = 100.000 ₫)*.
2. **Cách viết tắt số tiền:**
   - Bot hiểu linh hoạt: `70k` = 70.000 ₫, `1tr2` hoặc `1.2tr` = 1.200.000 ₫, `80 nghìn` = 80.000 ₫, `5,5k` = 5.500 ₫.
3. **Quy tắc tiền thuế VAT trên hóa đơn:**
   - Trên hóa đơn siêu thị (MM Mega Market, WinMart...), giá từng món in trên bill **đã bao gồm thuế VAT**. Phép tính thuế ở cuối bill chỉ là bóc tách kế toán. Bot cộng tiền các món đã gồm đủ thuế, không tính trùng thuế.

---

## 8. Hủy Khoản Chi Đã Ghi Sổ (Hoàn Tiền Vào Quỹ)

Nếu đã lỡ bấm `OK` và lưu vào sổ nhưng phát hiện sai sót cần xóa:

### Trường hợp A: Hủy một khoản chi đơn lẻ
- Nhìn mã giao dịch trong tin nhắn của bot (VD: `EXP-202612-004`).
- Nhắn vào Zalo: **`xóa EXP-202612-004`** *(hoặc: `hủy EXP-202612-004`)*.
- Bot xóa dòng trong Google Sheet và hoàn tiền lại vào Quỹ 3M của bạn.

### Trường hợp B: Hủy cả một hóa đơn nhiều món cùng lúc
- Nhìn mã nhóm trong tin nhắn của bot (VD: `RCP-20261204-014`).
- Nhắn vào Zalo: **`hủy hóa đơn RCP-20261204-014`**.
- Bot sẽ hỏi xác nhận 2 bước an toàn (báo rõ số dòng và tổng tiền sẽ xóa). Nhắn **`OK`** là toàn bộ các dòng của hóa đơn đó được xóa sạch khỏi sổ quỹ.

---

## 9. Bảng Tóm Tắt Lệnh Nhanh

| Hành động | Cú pháp nhắn Zalo |
|---|---|
| **Gửi hóa đơn ảnh** | Gửi thẳng ảnh chụp bill vào chat 1-1 với @Bot impurrfect |
| **Ghi chi tiêu văn bản** | Nhắn `[tên món] [số lượng] [số tiền]` (1 món hoặc nhiều món xuống dòng) |
| **Xác nhận lưu sổ** | Nhắn **`OK`** (hoặc `lưu`, `chuẩn rồi`, `xác nhận`) |
| **Hủy bản nháp đang chờ** | Nhắn **`Hủy`** (hoặc `thôi`, `thôi dẹp`, `bỏ qua`) |
| **Bỏ 1 món khoanh nhầm** | Nhắn **`bỏ <số dòng>`** (VD: `bỏ 2`) |
| **Sửa tổng tiền thực trả** | Nhắn **`thực trả <số tiền>`** (VD: `thực trả 150k`) |
| **Sửa nhanh tiền 1 món** | Nhắn **`sửa <số dòng> <số tiền>`** (VD: `sửa 4 90k`) |
| **Sửa chi tiết 1 món** | Nhắn **`sửa <số dòng>: <tên>, <sl>, <tiền>`** (VD: `sửa 3: chanh, 2kg, 40k`) |
| **Xóa 1 khoản chi đã lưu** | Nhắn **`xóa EXP-YYYYMM-NNN`** (hoặc `hủy EXP-YYYYMM-NNN`) |
| **Hủy cả hóa đơn đã lưu** | Nhắn **`hủy hóa đơn RCP-YYYYMMDD-NNN`** |
| **Hỏi công thức cocktail** | `công thức Whiskey Sour` (hoặc `cách pha negroni`) |
