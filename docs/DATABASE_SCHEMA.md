# Database Schema & Data Dictionary
Google Sheets เป็น storage ไม่ใช่ relational database จริง; ตรวจ PK/FK และ unique ใน service. ทุกตารางมี created_at, updated_at ตามความเหมาะสม; PK เป็น UUID/string; ห้ามใช้เลขแถวเป็น ID. ใช้ schema_version และ migration ที่รันซ้ำได้. แยกไฟล์ตาม env.

| Workbook | Sheet | คอลัมน์หลัก (PK ตัวแรก) |
|---|---|---|
| MASTER | USERS | user_id, email, member_id, role_id, status |
| MASTER | ROLES | role_id, name |
| MASTER | PERMISSIONS | permission_id, role_id, action |
| MASTER | STUDENTS | member_id, student_code, prefix, first_name, last_name, classroom_id, department_id, level, entry_year, education_status, email |
| MASTER | STAFF | member_id, staff_code, name, email, status |
| MASTER | BIBLIOGRAPHY | bib_id, isbn, issn, title, subtitle, author, edition, publisher, publication_place, publication_year, pages, language, ddc, subjects, summary, cover_file_id |
| MASTER | BOOK_COPIES | copy_id, bib_id, accession_no, barcode, call_number, shelf_id, acquired_at, price, source, condition, status |
| MASTER | CATEGORIES | category_id, code, name |
| MASTER | SHELVES | shelf_id, code, location |
| MASTER | DEPARTMENTS | department_id, code, name |
| MASTER | CLASSROOMS | classroom_id, code, department_id, level |
| MASTER | SETTINGS | key, value, version |
| MASTER | LOAN_POLICIES | policy_id, member_type, max_loans, loan_days, renewal_limit |
| MASTER | HOLIDAYS | holiday_id, date, name |
| TRANSACTION | LOANS | loan_id, member_id, copy_id, borrowed_at, due_at, returned_at, renewal_count, status, issued_by, received_by, policy_snapshot, request_id |
| TRANSACTION | RENEWALS | renewal_id, loan_id, previous_due_at, new_due_at |
| TRANSACTION | RESERVATIONS | reservation_id, member_id, bib_id, copy_id, queued_at, expires_at, status |
| TRANSACTION | VISITS | visit_id, member_id, check_in, check_out, service_type, status |
| TRANSACTION | NOTIFICATIONS | notification_id, member_id, loan_id, type, read_at, dedup_key, status |
| TRANSACTION | FINES | fine_id, loan_id, amount, status |
| TRANSACTION | PAYMENTS | payment_id, fine_id, amount, status |
| TRANSACTION | INVENTORY | inventory_id, copy_id, counted_at, condition, status |
| TRANSACTION | FAVORITES | favorite_id, member_id, bib_id |
| TRANSACTION | BOOK_REQUESTS | request_id, member_id, title, status |
| TRANSACTION | ANNOUNCEMENTS | announcement_id, title, body, publish_at, status |
| AUDIT | AUDIT_LOGS | event_id, actor_id, action, target_id, result, request_id |
| AUDIT | IMPORT_LOGS | job_id, actor_id, counts, status |
| AUDIT | IMPORT_ERRORS | error_id, job_id, row_no, field, error_code |
| AUDIT | ERROR_LOGS | error_id, request_id, code, safe_message |
| AUDIT | BACKUP_LOGS | backup_id, manifest_id, status |
| AUDIT | EMAIL_LOGS | email_event_id, notification_id, status |
| SYSTEM | FILES | file_id, drive_file_id, original_name, stored_name, mime_type, original_size_bytes, stored_size_bytes, width, height, checksum, thumbnail_id, module, reference_id, visibility, uploaded_by, status, deleted_at |
| SYSTEM | FILE_POLICIES | policy_id, module, mime_allowlist, max_bytes, max_width, quality, max_count, quota_bytes |
| SYSTEM | JOB_QUEUE | job_id, type, priority, cursor, attempts, next_run_at, lease_until, status |
| SYSTEM | TX_JOURNAL | request_id, actor_id, action, target_id, payload_hash, state, result_ref |
| SYSTEM | SUMMARY_DAILY | summary_id, date, metric, dimension, count |
| SYSTEM | INDEX_REGISTRY | index_id, version, status, rebuilt_at |

31 ตารางเดิม + 6 ตารางระบบที่เสนอ. IDX_BOOK_BARCODE, IDX_BOOK_ISBN, IDX_STUDENT_CODE, IDX_MEMBER_EMAIL, IDX_ACTIVE_LOANS, IDX_BOOK_SEARCH, IDX_FILE_REFERENCE, IDX_RESERVATIONS เป็นดัชนีอนุพันธ์ เพิ่มตามผลทดสอบ.

## Constraints
- unique: USERS.email (normalized), STUDENTS.student_code, STAFF.staff_code, BOOK_COPIES.barcode/accession_no, TX_JOURNAL.request_id (scope actor/action), NOTIFICATIONS.dedup_key.
- ISBN ไม่ใช่คีย์ฉบับและอาจซ้ำ/ว่าง; validate checksum ถ้ามี. Barcode/รหัสนักเรียนเป็น string รักษาศูนย์นำหน้า.
- BIBLIOGRAPHY 1:N BOOK_COPIES; BOOK_COPIES 1:N LOANS แต่ active ได้ครั้งเดียว; member_id ต้องอ้างสมาชิกที่มีจริง (รหัสทั่วระบบไม่ซ้ำ).
- MARC mapping: 020 ISBN, 022 ISSN, 082 DDC, 100 author, 245 title, 250 edition, 264 publication, 300 physical, 520 summary, 650 subject. เป็น subset ไม่ใช่ MARC เต็มรูปแบบ.
- ห้ามลบฉบับ/สมาชิกที่มีธุรกรรมค้าง; archive ธุรกรรมปิดแล้วตาม retention; ห้ามลบหลักฐานโดยไม่อนุมัติ.

## Excel mapping
อนุญาต รหัสประจำตัว, คำนำหน้าชื่อ, ชื่อ (ไทย), นามสกุล (ไทย), กลุ่มเรียน, ระดับชั้น, สาขาวิชา, ปีที่เข้าเรียน, สถานะนักเรียน, อีเมลสถานศึกษา. คอลัมน์ซ้ำต้องให้เจ้าหน้าที่ยืนยัน mapping. ไม่ส่งเลขประชาชน สุขภาพ ศาสนา เชื้อชาติ ที่อยู่ รายได้ครอบครัว ผลการเรียน. กรองก่อนส่ง server; server whitelist ซ้ำ. ไม่บันทึกค่าดิบใน error log. ป้องกัน spreadsheet formula injection ด้วยการเขียนค่าแบบ RAW หรือ escape ข้อความอย่างเหมาะสม.
