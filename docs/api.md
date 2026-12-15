# ข้อตกลง API (contract)

ส่วนกลาง · แก้ได้เมื่อเปิด Issue ป้าย `contract` · หน้าเว็บ (`js/mock.js`) และ GAS (`gas/*.gs`) ต้องตรงกับไฟล์นี้ทุกตัวอักษร

## รูปแบบ

```text
คำขอ    POST API_URL    Content-Type: text/plain;charset=utf-8
        {"action": "borrow", "token": "...", "data": { ... }}

สำเร็จ   {"ok": true,  "data": { ... }}
ล้มเหลว  {"ok": false, "code": "E_BORROW_LIMIT", "error": "ยืมครบจำนวนสูงสุดแล้ว"}
```

- ชื่อฟิลด์ใช้ snake_case ตรงกับหัวคอลัมน์ใน Sheet
- วันที่เป็นข้อความ `yyyy-MM-dd` (ค.ศ.) เสมอ หน้าเว็บแปลงเป็น พ.ศ. ด้วย `thaiDate()` ตอนแสดงผลเท่านั้น
- สิทธิ์: `ALL` = student, librarian, admin · `STAFF` = librarian, admin

## action ทั้งหมด

| action | สิทธิ์ | ส่งไป `data` | ได้กลับ `data` | เจ้าของ (GAS) |
| --- | --- | --- | --- | --- |
| `ping` | ไม่ต้องล็อกอิน | `{}` | `{server_time, mode}` | ครู |
| `listActions` | ไม่ต้องล็อกอิน | `{}` | `[{action, owner, roles, implemented}]` | ครู |
| `login` | ไม่ต้องล็อกอิน | `{username, password}` | `{token, user_id, username, role, display_name, must_change_password}` | ไอซ์ |
| `logout` | ไม่ต้องล็อกอิน | `{}` | `{}` | ไอซ์ |
| `me` | ALL | `{}` | `{user_id, username, role, display_name, must_change_password}` | ไอซ์ |
| `changePassword` | ALL | `{old_password, new_password}` | `{}` | ไอซ์ |
| `resetPassword` | STAFF | `{username}` | `{temp_password}` | ไอซ์ |
| `getSettings` | admin | `{}` | `{LOAN_DAYS, MAX_BOOKS, FINE_PER_DAY, FINE_MAX, ALLOWED_STATUS, ...}` | ไอซ์ |
| `saveSettings` | admin | `{LOAN_DAYS, MAX_BOOKS, FINE_PER_DAY, FINE_MAX, ALLOWED_STATUS}` | settings | ไอซ์ |
| `listCategories` | ALL | `{}` | `[{category_id, name_th}]` | ลี |
| `searchBooks` | ALL | `{q, category_id, page, page_size}` | `{items: [book], total, page}` | ลี |
| `getBook` | ALL | `{book_id}` | `book` | ลี |
| `saveBook` | STAFF | `{book_id (ว่าง = เล่มใหม่), isbn, title, author, publisher, pub_year, category_id, call_number, shelf, total_copies}` | `{book_id}` | ลี |
| `deactivateBook` | STAFF | `{book_id}` | `{}` | ลี |
| `importStudents` | admin | `{batch_id, file_name, rows: [student], is_last}` | `{added, updated, skipped, new_users: [{student_code, display_name, class_group, temp_password}]}` | ลี + ไอซ์ |
| `findMember` | STAFF | `{student_code}` | `{user_id, student_code, display_name, class_group, level, can_borrow, reason, borrowed_count, max_books, overdue_count, loans: [loan]}` | เต |
| `borrow` | STAFF | `{student_code, book_ids: ["BK-000001"]}` | `{loans: [{transaction_id, book_id, title, due_date}]}` | เต |
| `returnBook` | STAFF | `{transaction_id}` | `{late_days, fine_amount}` | เต |
| `listLoans` | STAFF | `{status, class_group, page, page_size}` | `{items: [loan], total, page}` | เต |
| `myLoans` | student | `{}` | `{current: [loan], history: [loan]}` | เต |
| `payFine` | STAFF | `{transaction_id}` | `{}` | วิทย์ |
| `uploadCover` | STAFF | `{book_id, base64, mime_type}` | `{cover_file_id}` | วิทย์ |
| `getDashboard` | STAFF | `{}` | `{summary: {titles, copies, on_loan, overdue, members}, daily: [{date, count}], by_class: [{class_group, count}], top_books: [{book_id, title, count}]}` | วิทย์ |

`borrow` ทำแบบทั้งหมดหรือไม่ทำเลย ถ้าเล่มใดยืมไม่ได้ จะไม่บันทึกเล่มไหนเลย

## รูปร่างของ object ที่ใช้ซ้ำ

```text
book    = {book_id, isbn, title, author, publisher, pub_year, category_id, category_name,
           call_number, shelf, total_copies, available_copies, cover_file_id, is_active}
loan    = {transaction_id, book_id, title, student_code, display_name, class_group,
           borrow_date, due_date, return_date, status, days_left, late_days, fine_amount, fine_paid}
student = {student_code, prefix, first_name_th, last_name_th, nickname, gender, level, class_group,
           field_type, major, program, student_status, entry_year, phone, email}
```

`status` ของ loan = `Borrowed` · `Overdue` · `Returned`

## รหัส error

| code | ข้อความ |
| --- | --- |
| `E_NO_TOKEN` | กรุณาเข้าสู่ระบบ |
| `E_SESSION_EXPIRED` | หมดเวลาการใช้งาน กรุณาเข้าสู่ระบบใหม่ |
| `E_FORBIDDEN` | คุณไม่มีสิทธิ์ใช้งานส่วนนี้ |
| `E_LOGIN_FAILED` | ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง |
| `E_LOCKED` | บัญชีถูกล็อกชั่วคราว กรุณาลองใหม่ใน 15 นาที |
| `E_INACTIVE` | บัญชีนี้ถูกปิดการใช้งาน |
| `E_VALIDATION` | ข้อมูลไม่ถูกต้อง: (ระบุฟิลด์) |
| `E_NOT_FOUND` | ไม่พบข้อมูล: (ระบุสิ่งที่หา) |
| `E_BORROW_LIMIT` | ยืมครบจำนวนสูงสุดแล้ว |
| `E_HAS_OVERDUE` | มีหนังสือเกินกำหนดค้างอยู่ |
| `E_NO_COPY` | หนังสือเล่มนี้ไม่มีเล่มว่าง |
| `E_STATUS` | สถานะนักเรียนไม่สามารถยืมได้ |
| `E_BUSY` | ระบบกำลังทำรายการอื่น กรุณาลองใหม่อีกครั้ง |
| `E_NOT_IMPLEMENTED` | ส่วนนี้ยังไม่ได้พัฒนา: (action และผู้รับผิดชอบ) |
| `E_SERVER` | เกิดข้อผิดพลาดในระบบ กรุณาแจ้งผู้ดูแล |

ฝั่ง GAS สร้าง error ด้วย `throw appError('E_NOT_FOUND', 'หนังสือ BK-000001')` (อยู่ใน `gas/Code.gs`)

<!-- TODO(nana): เพิ่มตัวอย่างคำขอและคำตอบ JSON ของทุก action (ใช้ค่าจำลองจาก js/mock.js) ใบงาน N1 -->
