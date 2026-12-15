# กติกาการยืม-คืน

ผู้รับผิดชอบหลัก: เฟิร์ส · ใบงาน F3 · ใช้โดย: เต (`gas/Loans.gs`), วิทย์ (`gas/Fines.gs`), ขวัญ (test case)

## ค่าที่บรรณารักษ์กำหนด (แท็บ Settings)

| ค่า | ค่าเริ่มต้น | ยืนยันกับบรรณารักษ์แล้ว |
| --- | --- | --- |
| LOAN_DAYS | 7 วัน | ☐ |
| MAX_BOOKS | 3 เล่ม | ☐ |
| FINE_PER_DAY | 5 บาท | ☐ |
| FINE_MAX | 0 (ไม่จำกัด) | ☐ |
| ALLOWED_STATUS | กำลังศึกษา | ☐ |
| SKIP_WEEKEND | TRUE | ☐ |

## ยืมได้หรือไม่ (ตรวจจากบนลงล่าง เจอข้อแรกที่ไม่ผ่านให้หยุด)

| ลำดับ | เงื่อนไข | ไม่ผ่าน → code |
| --- | --- | --- |
| 1 | พบรหัสนักเรียนในแท็บ Users | `E_NOT_FOUND` |
| 2 | `is_active` = TRUE | `E_INACTIVE` |
| 3 | `student_status` อยู่ใน ALLOWED_STATUS | `E_STATUS` |
| 4 | ไม่มีรายการเกินกำหนดค้าง (ห้ามยืม / เตือนแต่ยืมได้: ____ ) | `E_HAS_OVERDUE` |
| 5 | เล่มที่ยืมอยู่ + เล่มที่จะยืม ≤ MAX_BOOKS | `E_BORROW_LIMIT` |
| 6 | ทุกเล่มพบใน Books และ `is_active` = TRUE | `E_NOT_FOUND` |
| 7 | ทุกเล่มมี `available_copies` > 0 | `E_NO_COPY` |
| 8 | ไม่ได้ยืมเล่มเดียวกันซ้ำอยู่แล้ว (อนุญาต / ไม่อนุญาต: ____ ) | `E_VALIDATION` |

## สถานะของรายการยืม

```text
 borrow ──▶ Borrowed ──returnBook──────────────────────▶ Returned (fine = 0)
               │
               └─ markOverdue ทุกคืน 00:30 ─▶ Overdue ──returnBook──▶ Returned (fine > 0)
                                                                     │
                                                payFine ──▶ fine_paid = TRUE
```

<!-- TODO(first): สัมภาษณ์บรรณารักษ์ 8 คำถาม (แผนการเรียนรู้ แท็บเฟิร์ส) แล้วกรอกช่อง ____ และติ๊ก ☐ -->
<!-- TODO(first): เขียนกรณีขอบอย่างน้อย 7 กรณี พร้อมสิ่งที่ระบบต้องทำ (prompt F3) -->
