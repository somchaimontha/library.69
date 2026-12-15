# MSC Smart Library — Master Handoff
<!-- ไฟล์นี้สร้างอัตโนมัติจาก docs/ ด้วย `node scripts/build-master.mjs` — แก้ที่ docs/ แทน -->

# Master Development Specification (SRS)
Version 0.1 — Draft for review

## เป้าหมาย
ระบบห้องสมุดอาชีวศึกษาแบบบูรณาการ ใช้ Apps Script Web App + Sheets + Drive + GitHub; ภาษาไทยเป็นหลัก รองรับมือถือและคอมพิวเตอร์

## บทบาท
Super Admin: การตั้งค่า/สิทธิ์/ระบบ; Librarian: ทรัพยากรและธุรกรรม; Staff: บริการที่ได้รับมอบหมาย; Executive: สถิติรวม; Teacher/Student: ข้อมูลของตนและแคตตาล็อก; Guest: เฉพาะแคตตาล็อกสาธารณะที่อนุมัติ. ทุก API ตรวจสิทธิ์ฝั่ง server และ ownership.

## Functional requirements
| ID | โมดูล | ข้อกำหนดและเกณฑ์ตรวจรับ |
|---|---|---|
| FR01 | Authentication | Google Workspace identity; ไม่ทราบตัวตนให้ปฏิเสธ; ทดสอบข้ามบัญชี |
| FR02 | Catalog | บรรณานุกรมแยกฉบับ; ISBN/DDC/Call number/Barcode; ค้นหาแบบแบ่งหน้า |
| FR03 | Members | นำเข้า Excel โดย whitelist; รหัสผู้เรียนเป็นข้อความ; upsert ไม่ซ้ำ |
| FR04 | Circulation | ยืม คืน ต่ออายุ จอง; ตรวจสิทธิ์และสถานะล่าสุด; ไม่เกิด active loan ซ้ำ |
| FR05 | Student portal | หนังสือของฉัน นับถอยหลัง สถานะบัญชี รายการโปรด ประวัติ บัตรสมาชิก |
| FR06 | Kiosk | เข้า/ออก สแกนซ้ำไม่เพิ่มรายการ; รองรับลืมสแกนออก |
| FR07 | Notifications | แจ้งเมื่อยืม ก่อนคืน 3/1 วัน วันครบกำหนด เกินกำหนด จองพร้อมรับ; dedup |
| FR08 | Files | จำกัดชนิด/ขนาด บีบอัดภาพ thumbnail โควตา สิทธิ์ดาวน์โหลด |
| FR09 | Import | preview, mapping, validate, batch, resume, errors, cancel |
| FR10 | Reports | สถิติรายวัน/เดือน/ปี กรองสาขา/ระดับ; export ตามสิทธิ์ |
| FR11 | Inventory | รับเข้า ตรวจนับ ชำรุด สูญหาย จำหน่ายออก; audit |
| FR12 | Content | ข่าว แบนเนอร์ หนังสือแนะนำ เผยแพร่ตามสิทธิ์ |
| FR13 | System | Cache/index health, job queue, backup/restore, storage, version |
| FR14 | Fines | ค่าปรับ/ชดใช้/ยกเว้นตามระเบียบที่อนุมัติ; ไม่เปิดใช้โดยปริยาย |

## เมนูหน้าบ้าน
หน้าหลัก, OPAC, รายละเอียดหนังสือ, หนังสือของฉัน, จอง, ประวัติ, รายการโปรด, QR สมาชิก, แจ้งเตือน, บัญชี, เสนอหนังสือ, สื่อดิจิทัลที่ได้รับอนุญาต, ข่าว, คู่มือ.

## เมนูหลังบ้าน
Dashboard, บรรณานุกรม, ทะเบียนฉบับ, หมวดหมู่/ชั้น, สมาชิก, ยืมคืน/ต่ออายุ/จอง, Kiosk, ตรวจนับ/จัดหา, Import/Export, แจ้งเตือน, ค่าปรับ (ถ้าอนุมัติ), รายงาน, CMS, File Manager, Storage, Performance, Job Queue, Audit, Backup, Permissions, Settings.

## กฎธุรกิจ
- ค่าเสนอ: นักเรียน 3 เล่ม/7 วัน/ต่ออายุ 1 ครั้ง; ครู 10 เล่ม/30 วัน/ต่ออายุ 2 ครั้ง; รับจองภายใน 2 วัน. ครูและบรรณารักษ์ต้องอนุมัติก่อนใช้จริง.
- สถานะบัญชี แยกจากสถานะการศึกษาและสิทธิ์ยืม; ห้ามใช้เลขบัตรประชาชนเป็นรหัสผ่าน.
- สถานะฉบับ AVAILABLE, ON_LOAN, RESERVED, REPAIR, LOST, WITHDRAWN; เกินกำหนดคำนวณจาก due_at และ returned_at.
- เมื่อยืม/คืน ใช้ lock + request ID + journal และ reconciliation; Sheets ไม่มี transaction ข้ามไฟล์.
- เก็บเวลามาตรฐาน ISO 8601 UTC; แสดง Asia/Bangkok; กำหนดวันครบคืนและวันหยุดตามระเบียบ.
- QR สมาชิกเป็น opaque ID ไม่บรรจุข้อมูลส่วนตัว ไม่ใช้ QR เป็นหลักฐานยืนยันตัวตนเพียงอย่างเดียว.

## ไม่อยู่ใน MVP
ระบบชำระเงินออนไลน์, AI recommendation ขั้นสูง, native app, MARC 21 full import/export (ต้องเพิ่ม indicators/subfields), การเผยแพร่เอกสารไม่มีสิทธิ์.

## Definition of Done
Issue มี acceptance criteria; PR ผ่าน CI และ review; QA ทดสอบทั้งปกติ/ผิดพลาด/สิทธิ์; เอกสารและ migration อัปเดต; ไม่มีข้อมูลจริงหรือ secrets; ครูอนุมัติ release.

---

# System Architecture
```mermaid
flowchart TD
 U[Student / Admin / Kiosk] --> C[Client request manager]
 C --> A[Apps Script gateway + authorization]
 A --> S[Domain services]
 S --> D[Data access / cache / index]
 D --> M[Google Sheets]
 S --> F[Google Drive file service]
 S --> Q[Job queue / triggers]
 Q --> M
 Q --> N[MailApp]
 G[GitHub + CI + clasp] --> A
```
GitHub จัดเก็บโค้ดเท่านั้น ไม่เป็นฐานข้อมูลหรือ runtime. Apps Script HTML Service เป็นเว็บหลัก เรียก server ผ่าน google.script.run. ใช้ชื่อฟังก์ชัน public จำกัด; helper ลงท้าย `_`. ทุกโมดูลใช้ DataAccess และ Auth กลาง. แยก DEV/UAT/PROD ทั้ง Script, Sheets, Drive, triggers. DEV ของแต่ละคนควรแยกจากกัน.

## โครงสร้างเป้าหมาย (ยังไม่ได้ implement)
`src/core`, `src/data`, `src/security`, `src/library`, `src/operations`, `src/frontend/{student,admin,kiosk,shared}`. build/จัดเตรียมไฟล์เข้า `dist/` ก่อน clasp push; ห้ามรวม tests/docs/ข้อมูลจริงในการ deploy. ต้องตรวจชื่อไฟล์ HTML ที่ build แล้วไม่ชนกัน.

## การอ่านข้อมูล
P0 identity/role/config, P1 ข้อมูลหน้าปัจจุบัน/active loans, P2 สรุปและภาพปก, P3 ประวัติ/รายละเอียดเมื่อเปิด, P4 background jobs. Shell แสดงก่อน, protected UI รอ auth. ไม่ส่งข้อมูลทั้งหมดมา browser. จำกัด concurrency เริ่ม 3 และให้ธุรกรรมสำคัญแทรกคิวได้. ยกเลิกผลค้นหาเก่าด้วย sequence ID (ไม่อ้างว่ายกเลิก server execution ได้).

## Source of truth
LOANS เป็นข้อมูลหลักของการยืม; BOOK_COPIES.status เป็น projection ที่ต้องตรวจสอบกับ active loans. Journal บันทึก intent/result; หากเขียนข้ามตารางไม่ครบให้ reconcile ก่อนอนุญาตธุรกรรมใหม่ที่เกี่ยวข้อง. Cache/index ไม่ใช่ source of truth.

---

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

---

# API Contract v0.1
Transport: google.script.run ผ่าน public gateway ที่ allowlist action. ทุก request ตรวจ identity/role/ownership, validate input; ส่งเฉพาะฟิลด์จำเป็น. เวลาเป็น ISO string (ไม่ส่ง Date object). ไม่ส่ง stack trace หรือ secrets.

```json
{"success":true,"code":"OK","message":"สำเร็จ","data":{},"meta":{"requestId":"uuid","durationMs":120,"cached":false}}
```
Error codes: AUTH_REQUIRED, FORBIDDEN, VALIDATION_ERROR, NOT_FOUND, CONFLICT, POLICY_DENIED, FILE_TOO_LARGE, QUOTA_EXCEEDED, BUSY, INTERNAL_ERROR. BUSY อาจ retry ด้วย backoff; mutation retry ต้องใช้ requestId เดิม.

| Action | Input | Output | Role / priority |
|---|---|---|---|
| getBootstrap | {} | identity, capabilities, minimal config | authenticated P0 |
| getMyLoans | {} | active loans, dueAt, serverNow | self P1 |
| getAccountStatus | {} | account/borrow status | self P0 |
| searchBooks | query, filters, page, pageSize | items, pagination | catalog P1 |
| getBookDetail | bibId | bibliography, availability | catalog P3 |
| checkoutBook | memberId, barcode, requestId | loanId, dueAt | staff P0 |
| returnBook | barcode, requestId | loanId, returnedAt | staff P0 |
| renewLoan | loanId, requestId | dueAt | self/staff P1 |
| reserveBook | bibId, requestId | reservationId, status | self P1 |
| recordVisit | memberToken, direction, requestId | visitId, status | authorized kiosk P0 |
| getUnreadNotifications | page | items, unreadCount | self P1 |
| getDashboardSummary | dateRange | aggregated metrics | staff/executive P2 |
| getLoanHistory | page, pageSize | items, pagination | self/authorized staff P3 |
| createImportJob | type, validatedRowsRef, requestId | jobId | importer P3 |
| getJobStatus | jobId | state, processed, errors | owner/admin P3 |
| uploadFile | metadata + supported upload transport | fileId | authorized P3 |
| getFileMetadata | fileId | allowed metadata | authorized P3 |
| updateFilePolicy | policy, requestId | version | admin P3 |
| generateReportJob | filters, requestId | jobId | reporting P3 |

processImportBatch_, backup_, reconcileTransactions_ เป็น private worker ไม่เปิด browser call. Upload transport ต้องทดสอบจริงก่อน freeze API; form/blob สำหรับไฟล์เล็ก, resumable สำหรับไฟล์ใหญ่เมื่อออกแบบสิทธิ์เรียบร้อย. Mutation ไม่เชื่อ actor/role ที่ client ส่งมา.

---

# Performance Standard
เป้าหมายเบื้องต้น ไม่ใช่ผลวัดจริง: shell <=1s, P0/P1 <=3s, search <=2s, cached navigation <=0.5s, initial API <=100 KiB, thumbnail <=100 KiB, page 24, concurrent client requests 3, debounce 350ms. วัด p50/p95, cold/warm, error rate และระบุเครื่อง/เครือข่าย/จำนวนข้อมูล; เกณฑ์รับรองสุดท้ายใช้ผล UAT.

- P0 auth/transactions; P1 active loans/current view; P2 summaries/covers; P3 details/history; P4 jobs. UI ไม่ block เพื่อรอ P2–P4.
- Batch getValues/setValues หรือ Sheets API; pagination ฝั่ง server; อย่าสแกนทุก workbook ต่อคำขอ. หลีกเลี่ยง N+1.
- Cache public config 6h, categories/departments 30m, announcements 5m, recommendations 10m, search 1–3m, summary 1–5m; invalidate เมื่อเขียน. Cache อาจถูก evict ก่อน TTL; fallback storage. แยก key ตาม env/visibility/user; ไม่ cache การตัดสินสิทธิ์จริง.
- ดัชนีเป็น mapping ที่ rebuild ได้; validate row pointer กับ ID; rebuild หลัง sort/migration; fallback เมื่อ stale. หลีกเลี่ยง manual edit production.
- Hot: active loans/current members; Warm: ประวัติปีปัจจุบัน/summary; Cold: archive ปิดแล้ว. เก็บตาม retention ที่อนุมัติ.
- งาน import/report/backup ทำ batch เริ่ม 200 rows; checkpoint + lease + retry จำกัดจำนวน + dead letter; หยุดก่อน execution limit; trigger worker ตัวเดียวต่อ env. ไม่ล็อกระบบระหว่างส่งเมล/อัปโหลด.
- Quota ตรวจจากบัญชีจริงและเอกสาร Google ก่อน deploy; ลด polling; countdown คำนวณ client จาก serverNow/dueAt.

อ้างอิงสำหรับทีม: https://developers.google.com/apps-script/guides/support/best-practices และ https://developers.google.com/apps-script/guides/services/quotas (ตรวจเวอร์ชันปัจจุบันก่อนใช้)

---

# File Storage Policy
Drive เก็บ binary; Sheets เก็บ FILES metadata และ references เท่านั้น. ไม่เก็บ Base64 ในเซลล์. แยก Drive ตาม env และ visibility. ไฟล์สาธารณะมีเฉพาะภาพปก/ข่าวที่อนุมัติ; เอกสารผู้เรียน private.

| Type | Max MiB | Max width | Quality |
|---|---:|---:|---:|
| cover JPG/PNG/WebP | 2 | 800 | 80% |
| avatar JPG/PNG/WebP | 1 | 400 | 80% |
| banner JPG/PNG/WebP | 5 | 1920 | 85% |
| PDF | 10 | — | — |
| XLSX/CSV | 10 | — | — |
| ebook PDF | 20 | — | — |

ค่าเสนอ; จำกัดจำนวนไฟล์ต่อ record และ quota ต่อโมดูลด้วย config; server hard cap ต้องกำหนดหลังทดสอบ upload จริง. MiB = 1,048,576 bytes. ห้าม admin ตั้งเกิน hard cap. ไฟล์ใหญ่กว่า 5 MiB พิจารณา resumable upload โดยตรวจสิทธิ์และทดสอบก่อนเปิดใช้.

## Pipeline
ตรวจชนิด/ขนาด/จำนวน/สิทธิ์ก่อน upload; บีบอัดภาพฝั่ง client และตรวจผล server; ตรวจ MIME/extension/signature, จำกัด image dimensions และ XLSX expanded size/rows; reject executable/HTML/SVG ที่ไม่จำเป็น; quarantine เมื่อจำเป็น (ไม่มีการรับประกัน malware scanning ใน starter kit). ใช้ UUID filename; checksum dedup เฉพาะขอบเขตสิทธิ์เดียวกัน; บันทึก metadata หลังสำเร็จ; cleanup orphan เมื่อผิดพลาด. ห้ามแชร์ anyone-with-link สำหรับข้อมูล private. ดาวน์โหลดผ่าน access check และกลไกที่ทดสอบแล้ว; ไม่เปิด OAuth token ให้ browser.

## Storage Center
เสนอ budget 10 GiB (ปรับได้ภายใต้ quota จริง), แจ้งเตือน 75%, 90%, 100%; reserve capacity ภายใต้ lock เพื่อกัน upload พร้อมกันเกิน quota. แสดง used/reserved/free ตาม module; ตรวจขนาดจาก Drive metadata เป็นระยะ. ตรวจ orphan/duplicate, soft delete และ purge หลังระยะที่วิทยาลัยกำหนดและอนุมัติ. ไม่เก็บไฟล์ทะเบียนดิบใน Drive หากกรองที่เครื่องได้.

Drive tree: 01_DATABASE, 02_BOOK_ASSETS, 03_IMPORT_TEMPLATES, 04_IMPORT_PROCESSING, 05_REPORTS, 06_BACKUPS, 07_PUBLIC_CONTENT, 08_DOCUMENTATION. จำกัดสิทธิ์รายโฟลเดอร์.

---

# Security & Privacy Policy
- ใช้บัญชีสถานศึกษาและให้ครู/ผู้ดูแลอนุมัติ deployment identity. ทดสอบ Session.getActiveUser().getEmail() ใน configuration จริง; ถ้าว่างให้ deny. ห้ามใช้ effective user แทนผู้ใช้จริง. หาก domain ไม่มี identity ที่เหมาะสม ต้องออกแบบ auth ทางเลือกก่อนเปิดระบบ.
- RBAC + ownership check ทุก API; default deny; kiosk จำกัด action; ผู้บริหารเห็นข้อมูลรวม; staff เห็นเฉพาะงานจำเป็น.
- ไม่เก็บเลขบัตรประชาชน ข้อมูลสุขภาพ ศาสนา ครอบครัว หรือผลการเรียนในระบบห้องสมุด. ใช้ข้อมูลสมมติใน GitHub/DEV/UAT. ครูตรวจ privacy notice, lawful basis, retention และผู้รับผิดชอบก่อน production.
- ไม่ส่ง OAuth tokens/credentials/Drive private IDs ที่ไม่จำเป็นไป client; ไม่ commit secrets. Script Properties ใช้เฉพาะ config ที่เหมาะสมและจำกัด project editors. เปิด MFA สำหรับบัญชีผู้ดูแล.
- Validate input, escape output, หลีกเลี่ยง innerHTML กับข้อมูลผู้ใช้, ป้องกัน formula injection, rate limit, ตรวจ upload; audit mutation/export/permission changes โดยไม่บันทึกข้อมูลละเอียดเกินจำเป็น.
- Backup จำกัดสิทธิ์, ตรวจ manifest, restore ใน UAT, retention ตามนโยบาย. หากพบข้อมูลรั่วไหลให้หยุดการเข้าถึงที่มีปัญหา แจ้งครู/ผู้รับผิดชอบข้อมูล เก็บหลักฐานโดยไม่เผยแพร่ และประเมินการแจ้งเหตุภายใต้กฎหมาย.
- PR ความปลอดภัยและฐานข้อมูลต้องมี reviewer เจ้าของโมดูล; ห้ามแชร์บัญชี deploy. Production access เฉพาะผู้ได้รับอนุญาต.
- การจัดการสิทธิ์และการปรับค่าผ่านหน้าเว็บ (Permissions/Settings) ดูรายละเอียดใน [ADMIN_SECURITY](ADMIN_SECURITY.md).

---

# Admin Security: การจัดการสิทธิ์และการปรับค่าผ่าน Browser
Version 0.1 — Draft for review (เจ้าของ: ไอซ์ SEC-02/SEC-03; ผู้ตรวจ: เฟิร์ส, ครู)

เอกสารนี้ขยาย [SECURITY_POLICY](SECURITY_POLICY.md) สำหรับเมนูหลังบ้าน **Permissions** และ **Settings** (รวม File Policy, Loan Policy, Kiosk) ที่ผู้ดูแลแก้ไขผ่านหน้าเว็บ. หลักการ: browser เป็นเพียงหน้าจอกรอกคำขอ — **ทุกการตัดสินสิทธิ์ การตรวจค่า และการบันทึก ทำที่ server เท่านั้น**.

## 1. หลักการพื้นฐาน
1. **Server เป็นผู้ตัดสิน**: ซ่อนปุ่ม/เมนูใน UI เป็นเพียงความสะดวก ไม่ใช่การป้องกัน. ทุก action ตรวจ identity → role → permission → ownership/scope ใหม่ทุกครั้ง.
2. **Default deny**: action หรือ setting key ที่ไม่อยู่ใน allowlist ถูกปฏิเสธ (`FORBIDDEN` / `VALIDATION_ERROR`).
3. **ไม่เชื่อข้อมูลจาก client**: actor, role, เวลา, ค่าเดิม (before) และสิทธิ์ ต้องอ่านจาก server เสมอ. client ส่งเฉพาะ `key`, `newValue`, `expectedVersion`, `reason`, `requestId`.
4. **Least privilege**: ให้สิทธิ์เท่าที่จำเป็นต่องาน; สิทธิ์สูงมีจำนวนผู้ถือน้อยที่สุด.
5. **ทุกการเปลี่ยนแปลงตรวจสอบย้อนหลังได้**: audit ทุกครั้ง ทั้งสำเร็จและถูกปฏิเสธ.
6. **ไม่ cache การตัดสินสิทธิ์**: cache ได้เฉพาะ role/permission map พร้อม invalidate ทันทีเมื่อมีการแก้ และยังตรวจสถานะบัญชีจากแหล่งจริงสำหรับ action ระดับ High/Critical.

## 2. โมเดลสิทธิ์ (RBAC)
- สิทธิ์ผูกกับ **action** (เช่น `settings.update.loanPolicy`, `role.assign`) ในตาราง PERMISSIONS; role เป็นกลุ่มของ permission. โค้ดตรวจ permission ไม่ตรวจชื่อ role ตรง ๆ.
- ผู้ใช้หนึ่งคนมี role เดียวต่อ environment (ลดความสับสน); บัญชีที่ `status` ไม่ใช่ ACTIVE ถูกปฏิเสธทุก action.

| Role | Permissions | Settings | หมายเหตุ |
|---|---|---|---|
| Super Admin | มอบ/ถอน role ทุกระดับ | ทุก key ที่แก้ผ่าน browser ได้ | จำนวน 2–3 คน; บัญชี MFA บังคับ |
| Librarian | มอบ/ถอน Staff เท่านั้น | Loan policy (ต้องอนุมัติ), ปฏิทินวันหยุด, ข่าว/แบนเนอร์ | ไม่แก้ File/Storage policy |
| Staff | — | — | ใช้งานตามงานที่ได้รับมอบหมาย |
| Executive | ดูรายชื่อผู้ถือสิทธิ์ (read-only) | ดูค่า (read-only) | ไม่เห็นข้อมูลรายบุคคลเกินจำเป็น |
| Teacher/Student/Guest/Kiosk | — | — | ไม่มีเมนูนี้ |

### กฎป้องกันการยกระดับสิทธิ์
- **ห้ามแก้สิทธิ์ตัวเอง** (ทั้งเพิ่มและลด) — ต้องให้ผู้ดูแลอีกคนทำ.
- **ห้ามมอบ role ที่สูงกว่าหรือเท่ากับของตนเอง** ยกเว้น Super Admin มอบ Super Admin ได้โดยต้องผ่าน **two-person rule** (Super Admin อีกคนอนุมัติภายใน 24 ชม. มิฉะนั้นคำขอหมดอายุ).
- **ห้ามถอน Super Admin คนสุดท้าย** และห้ามปิดบัญชีที่ทำให้ไม่มี Super Admin ที่ ACTIVE เหลือ.
- การเปลี่ยน role มีผลกับคำขอถัดไปทันที (invalidate cache); ไม่มี session token ค้างที่ใช้สิทธิ์เดิมได้.
- มอบสิทธิ์ได้เฉพาะบัญชีโดเมนสถานศึกษาที่มีอยู่ใน USERS; ไม่สร้างผู้ใช้ใหม่จากช่อง email อิสระ.
- เปลี่ยน role จะแจ้งเตือน (อีเมล/แจ้งเตือนในระบบ) ไปยังเจ้าของบัญชีและ Super Admin ทุกคน.

## 3. การจัดระดับ Settings
Server มี **settings registry** (ในโค้ด ไม่ใช่ในชีต) กำหนดต่อ key: ชนิดข้อมูล, ช่วงค่า, hard cap, ระดับความเสี่ยง, permission ที่ต้องใช้. key ที่ไม่อยู่ใน registry แก้ไม่ได้แม้มีแถวใน SETTINGS.

| ระดับ | ตัวอย่าง key | เงื่อนไขเพิ่มเติม |
|---|---|---|
| Low | ข้อความหน้าแรก, ข่าว, ลำดับหนังสือแนะนำ | audit |
| Medium | วันหยุด, ระยะเวลาแจ้งเตือนก่อนครบกำหนด, pageSize (≤ maxPageSize) | audit + reason |
| High | Loan policy, File/Storage policy, quota, kiosk allowed actions, cache TTL | reason + ยืนยันซ้ำในหน้าจอ + แจ้ง Super Admin; loan policy ต้อง `approved` จากครู/บรรณารักษ์ก่อนมีผล |
| Critical | role/permission mapping, การเปิด fines, การเปิด Guest catalog | two-person rule + แจ้งครู |
| **ห้ามแก้ผ่าน browser** | ENV, *_DB_ID, ROOT_FOLDER_ID, SCHEMA_VERSION, deployment/execute-as, trigger, hard cap ของ upload, secrets | แก้ผ่าน Script Properties / โค้ด + PR + ครูอนุมัติเท่านั้น และไม่ส่งค่าเหล่านี้ไป client |

ค่าตัวเลขต้องอยู่ภายใน hard cap ที่กำหนดในโค้ด (เช่น `cover.maxBytes` ≤ hard cap ใน [FILE_STORAGE_POLICY](FILE_STORAGE_POLICY.md)); admin ตั้งเกินไม่ได้แม้มีสิทธิ์.

## 4. ขั้นตอนการปรับค่าที่ server (ทุก key)
1. ตรวจ identity (`Session.getActiveUser()` ว่าง → `AUTH_REQUIRED`) และสถานะบัญชี.
2. ตรวจ permission ของ key ใน registry → ไม่ผ่าน `FORBIDDEN` + audit denied.
3. ตรวจ `requestId` ใน TX_JOURNAL → ซ้ำ ให้คืนผลเดิม (idempotent).
4. Validate `newValue` ตามชนิด/ช่วง/hard cap/enum; ข้อความ trim, จำกัดความยาว, ปฏิเสธค่าขึ้นต้น `= + - @` สำหรับค่าที่จะเขียนลงชีต (formula injection) หรือเขียนแบบ RAW.
5. `LockService` → อ่านค่าปัจจุบัน → เทียบ `expectedVersion` (optimistic concurrency); ไม่ตรง → `CONFLICT` ให้ผู้ใช้โหลดค่าใหม่ ไม่เขียนทับงานคนอื่น.
6. เขียนค่าใหม่ + `version + 1` + `updated_by` + `updated_at`; ระดับ Critical บันทึกเป็น **pending** จนกว่าผู้อนุมัติคนที่สองยืนยัน.
7. เขียน AUDIT_LOGS: actor, key, before/after (ตัดหรือ mask ค่าที่อ่อนไหว), reason, requestId, result.
8. Invalidate cache ที่เกี่ยวข้อง แล้วคืน `{version, effectiveAt}`. UI แสดงสำเร็จหลัง server ยืนยันเท่านั้น.

**Rollback**: หน้าประวัติแสดงค่าเก่าจาก audit; "ย้อนกลับ" คือการ update ครั้งใหม่ที่ผ่านขั้นตอนเดียวกันทั้งหมด (ไม่ใช่ลบประวัติ).

## 5. ความปลอดภัยฝั่ง Browser
- **XSS**: แสดงชื่อผู้ใช้/ค่า setting ด้วย `textContent` หรือ escape; ไม่ใช้ `innerHTML` กับข้อมูลที่มาจากผู้ใช้หรือชีต. ข้อความข่าว/แบนเนอร์ถ้าอนุญาต rich text ให้ใช้ allowlist tag จำกัดและ sanitize ฝั่ง server. HtmlService ใช้ `XFrameOptionsMode` ค่าเริ่มต้น (ไม่เปิด ALLOWALL) เว้นแต่มีเหตุผลและอนุมัติ.
- **ไม่เก็บสิ่งสำคัญใน browser**: ไม่เก็บ role/permission/ค่า config ใน localStorage เพื่อใช้ตัดสินสิทธิ์; ไม่ส่ง Drive ID ส่วนตัว, OAuth token หรือ Script Properties ไป client. `getBootstrap` ส่ง `capabilities` ไว้แสดง UI เท่านั้น.
- **การแก้ไขผ่าน DevTools ไม่ได้ผล**: ผู้ใช้ที่แก้ HTML/JS เพื่อเปิดปุ่มที่ซ่อน หรือเรียก `google.script.run` ตรง ต้องถูก server ปฏิเสธเหมือนกัน — ทดสอบกรณีนี้ทุก action (ดู T18).
- **Public functions จำกัด**: เปิดเฉพาะ gateway; ฟังก์ชันแก้สิทธิ์/ค่าเป็น action ใน allowlist; helper ลงท้าย `_` เรียกจาก browser ไม่ได้.
- **ยืนยันการกระทำเสี่ยง**: High/Critical แสดงค่าเดิม→ค่าใหม่ ผลกระทบ และให้พิมพ์ยืนยันหรือกดยืนยันครั้งที่สอง; ไม่ทำ auto-save สำหรับหน้า Permissions/Settings.
- **Rate limit**: จำกัดจำนวน mutation ต่อผู้ใช้ต่อนาที (เช่น 20) ด้วย CacheService; เกิน → `BUSY` + audit.
- **Kiosk**: เครื่อง kiosk ใช้บัญชี/role แยกที่ทำได้เฉพาะ `recordVisit`; ไม่มีเมนูหลังบ้าน แม้เปิด URL admin โดยตรง.
- ใช้บน browser/เครื่องที่วิทยาลัยดูแล; ผู้ดูแลออกจากระบบ Google เมื่อใช้เครื่องร่วม.

## 6. API ที่เสนอเพิ่ม (รอ SA-06 อนุมัติก่อน freeze)
| Action | Input | Output | Permission |
|---|---|---|---|
| getSettings | group | items (key, value, version, editable) — ไม่รวม key ต้องห้าม | settings.read |
| updateSetting | key, newValue, expectedVersion, reason, requestId | version, effectiveAt / pendingApprovalId | ตาม registry |
| approveChange | pendingApprovalId, decision, requestId | result | role.approve (คนละคนกับผู้ขอ) |
| listRoleAssignments | page, filters | items (ไม่รวมข้อมูลส่วนตัวเกินจำเป็น) | role.read |
| assignRole | userId, roleId, reason, requestId | result / pendingApprovalId | role.assign + กฎข้อ 2 |
| getChangeHistory | key or userId, page | audit items | audit.read |

`updateFilePolicy` ใน [API_CONTRACT](API_CONTRACT.md) ควรรวมเป็น `updateSetting` กลุ่ม file policy เพื่อใช้ขั้นตอนเดียวกัน.

## 7. ข้อเสนอเพิ่มฟิลด์ในฐานข้อมูล
- SETTINGS: เพิ่ม `updated_by`, `updated_at`, `approved_by`, `status` (ACTIVE/PENDING).
- เพิ่มตาราง `PENDING_APPROVALS`: approval_id, type, payload_hash, requested_by, requested_at, expires_at, approved_by, status.
- USERS: เพิ่ม `role_updated_at`, `role_updated_by`.
ทั้งหมดต้องผ่าน DE-01 และ migration ที่รันซ้ำได้.

## 8. การทดสอบ (เพิ่มต่อจาก TEST_PLAN)
| ID | Test | Expected |
|---|---|---|
| T18 | Staff/Student เรียก `updateSetting`/`assignRole` ผ่าน DevTools | FORBIDDEN; ค่าไม่เปลี่ยน; มี audit denied |
| T19 | ผู้ดูแลมอบสิทธิ์ให้ตัวเอง / มอบ role สูงกว่าตน | ปฏิเสธ |
| T20 | ถอน Super Admin คนสุดท้าย | ปฏิเสธ |
| T21 | สองคนแก้ key เดียวกันพร้อมกัน | คนหนึ่งได้ CONFLICT; ไม่มีการเขียนทับเงียบ |
| T22 | ค่าเกิน hard cap / ชนิดผิด / ขึ้นต้นด้วย `=` | VALIDATION_ERROR; ไม่มีสูตรในชีต |
| T23 | key ที่ไม่อยู่ใน registry หรือ key ต้องห้าม (เช่น MASTER_DB_ID) | ปฏิเสธ และไม่ถูกส่งออกใน getSettings |
| T24 | ถอน role แล้วผู้ใช้เดิมเรียก action ทันที | ปฏิเสธในคำขอถัดไป |
| T25 | ข้อความข่าวมี `<script>` / `onerror=` | แสดงเป็นข้อความ ไม่ทำงาน |
| T26 | Critical change ไม่มีผู้อนุมัติภายในเวลา / ผู้ขออนุมัติเอง | หมดอายุ / ปฏิเสธ |
| T27 | retry `updateSetting` ด้วย requestId เดิม | version เพิ่มครั้งเดียว |

## 9. การทบทวนสิทธิ์เป็นระยะ
ทุกภาคเรียน (หรือเมื่อมีการเปลี่ยนบุคลากร) Super Admin ส่งออกรายชื่อผู้ถือสิทธิ์ให้ครูตรวจ; ถอนสิทธิ์ผู้ที่พ้นหน้าที่ภายใน 1 วันทำการ; ตรวจ audit ของ High/Critical changes. ผลการทบทวนบันทึกไว้โดยไม่เผยแพร่ข้อมูลส่วนบุคคล.

---

# Design System
Modern Academic / Glassmorphism แบบพอดี. Dark: #0B1224, primary #2563EB, accent #8B5CF6, teal #14B8A6, light #F8FAFC. Noto Sans Thai/Prompt + Inter. สีสถานะต้องมีข้อความ/icon ประกอบ.

Student: mobile-first, bottom navigation (home/search/loans/card/account), search hero, active loan countdown, notifications, book cards. Admin: sidebar, dashboard KPI, filters, paginated table, scan-first circulation, upload policy editor, progress/error details. Kiosk: ปุ่มเข้า/ออกใหญ่, feedback สั้น, ไม่เปิดเผยชื่อเต็มบนจอสาธารณะ.

Animations: hover lift 2–4px, transition 150–250ms, glow เฉพาะ primary action, skeleton loading, success toast; รองรับ prefers-reduced-motion. ไม่ใช้ภาพเคลื่อนไหวบังงานสำคัญ. เป้าหมาย WCAG 2.2 AA: contrast, keyboard, visible focus, labels, screen reader status, responsive. ทุกหน้ามี loading/empty/error/denied states. ไม่ใช้สีอย่างเดียวบอกสถานะ.

ห้ามสร้าง UI ที่อ้างว่า upload/ยืมสำเร็จก่อน server ยืนยัน. ใช้ mock API ระหว่างพัฒนา. ต้นแบบ HTML ใน examples เป็น reference เท่านั้น.

---

# Project Roadmap
8 Sprint (ระยะเวลาต่อ Sprint ให้ทีมตกลง)
| Sprint | Deliverable | Gate |
|---|---|---|
| 1 | GitHub, SRS, schema, wireframe | approve scope/contracts |
| 2 | Auth, data engine, design system | cross-user deny; data access works |
| 3 | Catalog, members, file service | CRUD/import prototype |
| 4 | Circulation, reservation, student portal | concurrency and policy tests |
| 5 | Admin, Kiosk, notifications | integration demo |
| 6 | Excel jobs, storage, reports | resume/quota/export tests |
| 7 | Integration, security, performance | QA gate |
| 8 | UAT, documentation, release | teacher approval |

GitHub Projects statuses: Backlog, Ready, In Progress, Review, Testing, Done. P0 critical, P1 high, P2 normal, P3 on-demand, P4 background (runtime priority แยกจาก task urgency). ทุก Issue มี owner, dependency, acceptance criteria. ประชุมสั้นเป็นรอบ; PM ติดตาม blockers ไม่ใช้จำนวน commits เป็นคะแนน.

---

# Work Breakdown Structure
เจ้าของงานตามบทบาทจากภาพ; ชื่อ GitHub account ยังไม่ทราบ จึงต้อง map ก่อน assign. จำนวนงานไม่ใช่คะแนนหรือความซับซ้อน.
รวม 87 งาน

## แชม — PM (7 งาน)

- [ ] **PM-01** — กำหนดขอบเขต
- [ ] **PM-02** — Product Backlog
- [ ] **PM-03** — Sprint และ Milestone
- [ ] **PM-04** — จัดสรรงาน
- [ ] **PM-05** — ติดตามความเสี่ยง
- [ ] **PM-06** — ตรวจรับโมดูล
- [ ] **PM-07** — สรุปโครงการ

## เกอร์ — GitHub Master (10 งาน)

- [ ] **GH-01** — สร้าง Private Repository
- [ ] **GH-02** — โครงสร้าง Repository
- [ ] **GH-03** — Branch Strategy
- [ ] **GH-04** — Issue/PR Templates
- [ ] **GH-05** — CODEOWNERS
- [ ] **GH-06** — Branch Protection
- [ ] **GH-07** — Projects/Labels
- [ ] **GH-08** — CI Workflow
- [ ] **GH-09** — clasp/Staging
- [ ] **GH-10** — Release/Rollback

## เฟิร์ส — System Analyst (8 งาน)

- [ ] **SA-01** — รวบรวม requirements
- [ ] **SA-02** — SRS
- [ ] **SA-03** — Use Case
- [ ] **SA-04** — DFD
- [ ] **SA-05** — Business Rules
- [ ] **SA-06** — API Contract
- [ ] **SA-07** — Data Loading Priority
- [ ] **SA-08** — ตรวจความสอดคล้องโมดูล

## ลี — Data Engineer (10 งาน)

- [ ] **DE-01** — Sheets Schema
- [ ] **DE-02** — Database Initialization
- [ ] **DE-03** — Data Dictionary
- [ ] **DE-04** — Data Access Layer
- [ ] **DE-05** — Index Management
- [ ] **DE-06** — Cache Manager
- [ ] **DE-07** — Excel Import
- [ ] **DE-08** — Job Queue/Batch
- [ ] **DE-09** — Archive/Retention
- [ ] **DE-10** — Database Performance

## ไอซ์ — Auth & Security (6 งาน)

- [ ] **SEC-01** — Google Authentication
- [ ] **SEC-02** — RBAC
- [ ] **SEC-03** — API Authorization
- [ ] **SEC-04** — File Security
- [ ] **SEC-05** — Audit Log
- [ ] **SEC-06** — Security Testing

## ปาย — Frontend Student (6 งาน)

- [ ] **FS-01** — หน้าหลัก
- [ ] **FS-02** — ค้นหาหนังสือ
- [ ] **FS-03** — รายละเอียด/จอง
- [ ] **FS-04** — หนังสือของฉัน/Countdown
- [ ] **FS-05** — บัตรสมาชิก/บัญชี
- [ ] **FS-06** — แจ้งเตือน/Responsive

## ออนิว — Frontend Admin (6 งาน)

- [ ] **FA-01** — Dashboard
- [ ] **FA-02** — จัดการหนังสือ
- [ ] **FA-03** — สมาชิก/Import
- [ ] **FA-04** — ยืมคืน/Kiosk
- [ ] **FA-05** — File Manager/Storage
- [ ] **FA-06** — รายงาน/Settings

## เต — Backend Library (5 งาน)

- [ ] **BL-01** — Bibliography Service
- [ ] **BL-02** — Book Copy/Barcode
- [ ] **BL-03** — Circulation
- [ ] **BL-04** — Reservation/Renewal
- [ ] **BL-05** — Member/Account Status

## วิทย์ — Backend Operations (6 งาน)

- [ ] **BO-01** — Attendance
- [ ] **BO-02** — Notifications
- [ ] **BO-03** — File Management
- [ ] **BO-04** — Storage Policy
- [ ] **BO-05** — Reports
- [ ] **BO-06** — Scheduler/Backup/Health

## ใบตอง — UX/UI (5 งาน)

- [ ] **UX-01** — User Journey
- [ ] **UX-02** — Wireframe
- [ ] **UX-03** — Design System
- [ ] **UX-04** — Prototype
- [ ] **UX-05** — Accessibility

## นาน่า — Technical Writer (6 งาน)

- [ ] **DOC-01** — README
- [ ] **DOC-02** — API Documentation
- [ ] **DOC-03** — Database Manual
- [ ] **DOC-04** — Deployment Manual
- [ ] **DOC-05** — User Manual
- [ ] **DOC-06** — Report/Release Notes

## ขวัญ — QA Tester (8 งาน)

- [ ] **QA-01** — Test Plan
- [ ] **QA-02** — Auth/Permissions
- [ ] **QA-03** — Catalog/Import
- [ ] **QA-04** — Circulation/Concurrency
- [ ] **QA-05** — Notifications/Attendance
- [ ] **QA-06** — Upload/Quota
- [ ] **QA-07** — Performance/Responsive
- [ ] **QA-08** — Regression/UAT

## ครู — Supervisor (4 งาน)

- [ ] **SUP-01** — อนุมัติขอบเขต
- [ ] **SUP-02** — ตรวจมาตรฐาน
- [ ] **SUP-03** — กำกับข้อมูลและความปลอดภัย
- [ ] **SUP-04** — อนุมัติ Production

---

# คู่มือเริ่มต้นสำหรับนักเรียน: พัฒนาร่วมกันผ่าน GitHub + VS Code
สำหรับสมาชิกทีม MSC Smart Library ทุกคน — ทำตามทีละขั้น ถ้าติดตรงไหนดูหัวข้อ "ปัญหาที่พบบ่อย" ท้ายคู่มือ หรือถามเกอร์ (GitHub Master)

```
GitHub (library.69)                       คอมของเรา (VS Code)
Issue [FS-02] ค้นหาหนังสือ  ──เลือกงาน──▶  สร้าง branch จาก develop
                                          เขียนโค้ด/เอกสาร + ทดสอบ
Pull Request เข้า develop   ◀──ส่งงาน──    Commit + Push
เพื่อนรีวิว → merge → CI ตรวจอัตโนมัติ
```

- Repository: https://github.com/somchaimontha/library.69
- หน้าต้นแบบ: https://somchaimontha.github.io/library.69/
- กติกาทีม: [CONTRIBUTING](../CONTRIBUTING.md) · งานของแต่ละคน: [WORK_BREAKDOWN](WORK_BREAKDOWN.md)

---

## ส่วน A — ทำครั้งแรกครั้งเดียว

### A1. ติดตั้งโปรแกรม
| โปรแกรม | ดาวน์โหลด | หมายเหตุ |
|---|---|---|
| VS Code | https://code.visualstudio.com | ติ๊ก "Add to PATH" ตอนติดตั้ง |
| Git for Windows | https://git-scm.com/download/win | กด Next ตามค่าเริ่มต้นได้ |
| Node.js (LTS, เวอร์ชัน 20 ขึ้นไป) | https://nodejs.org | ใช้รันสคริปต์ตรวจไฟล์ |

ติดตั้งครบแล้ว **ปิดและเปิด VS Code ใหม่** จากนั้นเปิด Terminal ใน VS Code (`` Ctrl+` ``) แล้วพิมพ์ตรวจ:
```
git --version
node --version
```
ต้องขึ้นเลขเวอร์ชันทั้งสองบรรทัด (node ต้องเป็น v20 ขึ้นไป)

### A2. บัญชี GitHub
1. สมัครที่ https://github.com (ใช้ชื่อบัญชีที่สุภาพ เพราะเพื่อนและครูจะเห็น) แล้ว**แจ้งชื่อบัญชีให้ครู/เกอร์**
2. เปิด **Two-factor authentication** ที่ Settings → Password and authentication (แนะนำ)
3. ตั้งอีเมลไม่ให้เปิดเผย: Settings → Emails → ติ๊ก **Keep my email addresses private** แล้วจดอีเมลรูปแบบ `ตัวเลข+ชื่อ@users.noreply.github.com` ไว้ใช้ข้อ A3
4. รอคำเชิญ แล้วกด **Accept invitation** ทางอีเมล หรือที่ https://github.com/somchaimontha/library.69/invitations

### A3. บอก Git ว่าเราเป็นใคร
ใน Terminal ของ VS Code (ใส่ข้อมูลของตัวเอง):
```
git config --global user.name "ชื่อบัญชี GitHub ของเรา"
git config --global user.email "อีเมล noreply จากข้อ A2"
```

### A4. ดึงโปรเจกต์ลงเครื่อง (Clone)
1. VS Code → `Ctrl+Shift+P` → พิมพ์ **Git: Clone** → Enter
2. วาง `https://github.com/somchaimontha/library.69` → Enter
3. เลือกโฟลเดอร์เก็บงาน (เช่น `D:\Projects`) → กด **Open** เมื่อถาม
4. ถ้าขึ้นหน้าให้ล็อกอิน GitHub ให้ล็อกอินผ่าน browser แล้วกด **Authorize**

### A5. ติดตั้ง Extension
แถบ Extensions (`Ctrl+Shift+X`) ค้นหาและติดตั้ง:
- **GitHub Pull Requests** (ผู้พัฒนา: GitHub) — ดู Issue/สร้าง PR ใน VS Code
- (แนะนำ) **Thai Language Pack** ถ้าอยากได้เมนูภาษาไทย

หลังติดตั้งจะมีไอคอน GitHub ทางซ้าย → กด **Sign in** ถ้ายังไม่ได้ล็อกอิน

### A6. ทดสอบว่าพร้อม
Terminal ใน VS Code (อยู่ในโฟลเดอร์โปรเจกต์):
```
node scripts/validate.mjs
```
ขึ้น `Validated 87 tasks ...` = พร้อมทำงาน 🎉

---

## ส่วน B — ทุกครั้งที่ทำงาน

### B1. เลือกงาน (Issue)
1. ไอคอน GitHub ทางซ้าย → หัวข้อ **Issues**
2. หางานของเราจากรหัสงาน เช่น `[FS-02]` หรือหัวข้อ **My Issues** (งานที่ assign ให้เรา)
3. ยังไม่มีใครรับ? คลิกขวา → **Assign to me** (หรือในเว็บ GitHub กด Assignees → เลือกตัวเอง)
4. เปิดอ่าน **acceptance criteria** และ **dependencies** ก่อน — ถ้างานที่ต้องรอยังไม่เสร็จ ให้คุยกับเจ้าของงานนั้นหรือ PM

### B2. สร้าง branch จาก develop (สำคัญ: ห้ามทำงานบน main)
1. กดชื่อ branch **มุมซ้ายล่าง** ของ VS Code
2. เลือก `develop` ก่อน แล้วกด **Sync** (ไอคอนลูกศรวน) เพื่อดึงงานล่าสุด
3. กดมุมซ้ายล่างอีกครั้ง → **Create new branch...** → ตั้งชื่อตามรูปแบบ:
   - งานใหม่: `feature/<เลข issue>-<คำอังกฤษสั้นๆ>` เช่น `feature/12-book-search`
   - แก้บั๊ก: `fix/<เลข issue>-<คำ>` · เอกสาร: `docs/<เลข issue>-<คำ>`

> ทางลัด: ในแถบ Issues คลิกขวา → **Start Working on Issue** ก็ได้ แต่ต้องอยู่บน `develop` ก่อน และตรวจชื่อ branch ให้ตรงรูปแบบข้างบน

### B3. ทำงานและทดสอบ
- ใช้**ข้อมูลสมมติเท่านั้น** ห้ามใช้รายชื่อ/รหัส/เบอร์โทรนักเรียนจริง
- ถ้าแก้ไฟล์ใน `docs/` ต้องรัน `node scripts/build-master.mjs` ก่อน commit
- ก่อน commit ทุกครั้งรัน `node scripts/validate.mjs` ให้ผ่าน

### B4. Commit (บันทึกงาน)
1. `Ctrl+Shift+G` (Source Control) → ดูไฟล์ที่เปลี่ยน กดชื่อไฟล์เพื่อดูว่าแก้อะไร
2. ตรวจว่า**ไม่มีรหัสผ่าน token หรือข้อมูลจริง**
3. กด `+` ข้างไฟล์ที่จะบันทึก → พิมพ์ข้อความ → **Commit**
4. รูปแบบข้อความ: `ประเภท(โมดูล): สิ่งที่ทำ` เช่น
   - `feat(catalog): add search pagination`
   - `fix(loan): prevent duplicate checkout`
   - `docs(api): describe renewLoan errors`

commit บ่อยๆ ทีละเรื่องเล็กๆ ดีกว่า commit เดียวก้อนใหญ่

### B5. Push และเปิด Pull Request
1. กด **Sync Changes** / **Publish Branch** ในหน้า Source Control
2. ไอคอน GitHub → **Create Pull Request** (หรือกดปุ่มที่เด้งขึ้นมา)
3. ตรวจให้ **base = `develop`** และ compare = branch ของเรา
4. ใส่หัวข้อ และในรายละเอียดเขียน `Closes #12` (เลข Issue) แล้วกรอกตามแบบฟอร์ม PR
5. เลือก Reviewer อย่างน้อย 1 คน (งานฐานข้อมูล/ความปลอดภัยต้องให้เจ้าของโมดูลหรือครู/PM)
6. รอ CI ✓ เขียว และรอรีวิว

### B6. แก้ตามรีวิว
แก้ใน branch เดิม → commit → Sync อีกครั้ง; PR จะอัปเดตเอง ไม่ต้องเปิดใหม่. เมื่อได้รับอนุมัติ ผู้มีสิทธิ์ merge จะ merge เข้า `develop`

### B7. อัปเดตงานล่าสุดจากเพื่อน
ทำงานหลายวัน ให้ดึง develop มารวมใน branch เราเป็นระยะ:
`Ctrl+Shift+P` → **Git: Merge Branch...** → เลือก `origin/develop` (กด Sync/Fetch ก่อน). ถ้ามี conflict ดูข้อ C3

---

## ส่วน C — ปัญหาที่พบบ่อย
| อาการ | สาเหตุ / วิธีแก้ |
|---|---|
| Clone/push ขึ้น `Repository not found` หรือ `403` | ยังไม่ได้กด Accept invitation หรือล็อกอินบัญชีผิด → ข้อ A2 ข้อ 4 |
| `Please tell me who you are` ตอน commit | ยังไม่ได้ทำข้อ A3 |
| push ขึ้น `rejected ... fetch first` | มีคนส่งงานเข้า branch เดียวกัน → กด **Sync** (pull) ก่อนแล้วค่อย push |
| C3: มีไฟล์ขึ้น **Merge Conflict** | เปิดไฟล์ เลือก Accept Current / Incoming / Both ทีละจุด ถ้าไม่แน่ใจ**ถามเจ้าของไฟล์ก่อน** ห้ามลบงานเพื่อน → commit |
| `warning: LF will be replaced by CRLF` | เป็นคำเตือนปกติบน Windows ไม่ใช่ error |
| CI ขึ้น ❌ ใน PR | กดดูรายละเอียด แก้ตามข้อความ แล้วรัน `node scripts/validate.mjs` ในเครื่องจนผ่าน |
| ทำงานบน `main` ไปแล้ว | **อย่า push** → สร้าง branch ใหม่จากตรงนั้น (Create new branch) แล้ว push branch ใหม่แทน; ถามเกอร์ถ้าไม่แน่ใจ |
| commit ไฟล์ที่มีข้อมูลจริง/รหัสผ่านไปแล้ว | **หยุดและแจ้งครู/เกอร์ทันที** อย่าพยายามลบเองด้วย force push |

---

## ส่วน D — ลาหรือรับช่วงงานเพื่อน
- **ก่อนลา**: push งานที่ค้าง (commit ขึ้นต้น `wip:` ได้) และเขียนใน Issue ว่าทำถึงไหน เหลืออะไร ติดอะไร
- **รับช่วงงาน**: แจ้ง PM และเจ้าของงานใน Issue → กดมุมซ้ายล่าง เลือก branch ของเพื่อน (`origin/feature/...`) → ทำต่อโดยเพิ่ม commit ต่อท้าย ไม่เขียนทับประวัติ
- รายละเอียดเต็มใน [CONTRIBUTING](../CONTRIBUTING.md) หัวข้อ "ช่วงเปิดสิทธิ์ทุก branch"

## ส่วน E — ข้อห้าม
- ❌ push ตรงเข้า `main` · ❌ `git push --force` บน branch ของคนอื่น
- ❌ ข้อมูลจริงของนักเรียน รหัสผ่าน token ไฟล์ `.clasp.json` ใน repository
- ❌ แชร์บัญชี GitHub หรือ token ให้เพื่อน

## ส่วน F — ตั้งแต่ Sprint 2 (เขียนโค้ด Apps Script)
จะเพิ่มขั้นตอนติดตั้ง `clasp` เพื่อส่งโค้ดจาก VS Code ไปทดสอบบน Google Apps Script DEV ของตัวเอง ดู [DEPLOYMENT](DEPLOYMENT.md) และรอเกอร์ประกาศขั้นตอนของทีม — ห้ามใช้ Sheets/Drive ของ Production ในการทดลอง

---

# Deployment Runbook
ผู้รับผิดชอบ: เกอร์ + ครู. Starter kit นี้ไม่มี source app ที่พร้อม deploy; ห้าม push โฟลเดอร์ทั้งชุดเข้า Apps Script.

## Setup
1. สร้าง standalone Apps Script project และ Drive/Sheets แยก DEV/UAT/PROD ภายใต้บัญชีที่วิทยาลัยอนุมัติ.
2. ติดตั้ง Node.js และ clasp ตามเอกสารเวอร์ชันที่ทีมเลือก; เปิด Apps Script API ในบัญชีที่ได้รับอนุญาต.
3. `npm install -g @google/clasp` แล้ว `clasp login` บนเครื่องผู้รับผิดชอบ (ไม่แชร์ token).
4. เมื่อมี source ที่ build แล้ว ให้ตั้ง local `.clasp.json` ชี้ scriptId ของ DEV และ rootDir เป็น dist; ไม่ commit ไฟล์นี้. ตรวจ environment ก่อน `clasp push`.
5. ทดสอบ web app deployment บน UAT; ตรวจ execute-as, domain access, identity และ permissions ด้วยบัญชีหลายบทบาท; ห้ามเปิด public anonymous สำหรับข้อมูลนักเรียน.
6. ตั้ง Script Properties ผ่านบัญชีผู้ดูแล: ENV, MASTER_DB_ID, TRANSACTION_DB_ID, AUDIT_DB_ID, SYSTEM_DB_ID, ROOT_FOLDER_ID, SCHEMA_VERSION. ไม่ใช้ ID production ใน DEV.
7. ติดตั้ง triggers แบบ idempotent; ทดสอบ quota/backup/restore; บันทึก deployment ID/version/tag.
8. Release production เฉพาะหลัง QA + ครูอนุมัติ; ใช้ versioned deployment ไม่ใช่ head สำหรับผู้ใช้จริง.

## Rollback
หยุด worker ที่เกี่ยวข้อง, เปลี่ยน deployment กลับ version ก่อนหน้า, ตรวจ compatibility ของ schema. การย้อนโค้ดไม่ย้อนข้อมูล; กู้ข้อมูลผ่านแผน migration/backup ที่อนุมัติและตรวจ reconciliation. ห้ามทับ production โดยไม่ตรวจข้อมูลที่เกิดหลัง backup.

CI ที่แนบตรวจเอกสารและ JSON เท่านั้น ไม่ deploy จริง. เพิ่ม lint/unit/integration เมื่อมี source; deploy automation ภายหลังเมื่อจัดการ credentials และ approval ได้ปลอดภัย.

Reference: https://github.com/google/clasp และ https://developers.google.com/apps-script/guides/web

---

# QA Test Plan
ขวัญเป็นเจ้าของแผน; ใช้ synthetic fixtures. เก็บผล expected/actual/evidence/build/env โดยไม่แนบข้อมูลจริง.

| ID | Test | Expected |
|---|---|---|
| T01 | ไม่มี identity / role ผิด / อ่าน loan คนอื่น | denied ไม่มีข้อมูลหลุด |
| T02 | ISBN เดียวหลายฉบับ / barcode ซ้ำ | แยกฉบับ; reject barcode ซ้ำ |
| T03 | Excel รหัส 00123, หัวซ้ำ, ช่องว่าง, สูตร | รักษารหัส; mapping/validation; ไม่มีสูตรทำงาน |
| T04 | Excel มีเลขบัตร/สุขภาพ | ไม่ส่งหรือเก็บฟิลด์ต้องห้าม |
| T05 | ยืมฉบับเดียวกันพร้อมกันสองคำขอ | active loan เดียว |
| T06 | retry requestId เดิม / เขียนข้ามตารางล้มเหลว | ไม่ซ้ำ; reconcile ถูกต้อง |
| T07 | คืน/ต่ออายุ/จอง/วันหยุด/เกินกำหนด | ตาม policy ที่อนุมัติ |
| T08 | Kiosk scan ซ้ำ/ลืมออก | ไม่เพิ่ม visit ซ้ำ; แก้ไขตามสิทธิ์ |
| T09 | Trigger retry/โควตาเมลหมด | dedup และคิวไม่สูญหาย; ไม่รับประกัน exactly-once mail |
| T10 | ไฟล์เกินขนาด/ชนิดปลอม/สิทธิ์ผิด | reject ก่อนเผยแพร่ |
| T11 | upload พร้อมกันจน quota เต็ม | ไม่เกิน budget; cleanup orphan |
| T12 | import หยุดกลาง batch แล้ว resume | ไม่เพิ่มซ้ำ; มีผลสรุป |
| T13 | cache stale / index stale / archive | source of truth ถูกต้อง; รายการค้างไม่หาย |
| T14 | backup/restore ใน UAT | manifest และข้อมูลตรงกัน |
| T15 | cold/warm load; 1k/5k/20k synthetic records | วัด p50/p95 ตาม performance budget |
| T16 | mobile/keyboard/reduced motion/contrast | งานหลักใช้งานได้ |
| T17 | deployment rollback | version กลับได้และ schema compatible |

Release gate: ไม่มี critical/high security/data integrity defect ค้าง; functional tests ผ่าน; performance deviations ได้รับอนุมัติพร้อมแผนแก้; ครูและบรรณารักษ์ลงนาม UAT. Starter kit ยังไม่มีผลทดสอบระบบจริง.

---

# คู่มือผู้ใช้ (ร่างก่อนพัฒนา)
นักเรียน: เข้าระบบด้วยบัญชีสถานศึกษา > ค้นหาหนังสือ > ดูตำแหน่งและสถานะ > ยืมที่จุดบริการ > ตรวจวันคืนในหนังสือของฉัน > ขอจอง/ต่ออายุตามสิทธิ์ > คืนที่ห้องสมุด. หากบัญชีผิดปกติให้ติดต่อเจ้าหน้าที่.

เจ้าหน้าที่: ตรวจ identity > สแกนสมาชิกและ barcode > ตรวจผล server > ยืนยันยืม/คืน > ตรวจคิวแจ้งเตือน. Import: ดาวน์โหลดแม่แบบ > เลือกไฟล์ > mapping > preview > validate > ยืนยัน > ตรวจผลและแก้แถวผิดพลาด. ห้ามอัปโหลดทะเบียนดิบที่มีข้อมูลเกินจำเป็น.

ผู้ดูแล: ตรวจ health, queue, quota, audit, backup, policy และสิทธิ์. ไม่เปลี่ยน production โดยพลการ. คู่มือนี้ต้องปรับตามหน้าจอจริงหลัง UAT; ยังไม่มี URL ใช้งานจริง.

---

# คู่มือพัฒนาร่วมกัน
GitHub private repository เป็น source of truth. main = production; develop = integration; feature/<issue>-<slug>; fix/<issue>-<slug>; docs/<issue>-<slug>. ไม่สร้าง branch รายคนค้างตลอดโครงการ.

1. รับ Issue และตรวจ dependencies; sync develop
2. `git switch develop` / `git pull --ff-only` / `git switch -c feature/42-book-search`
3. พัฒนาใน DEV ของตนด้วยข้อมูลสมมติ; commit ขนาดเล็ก เช่น `feat(catalog): add pagination`
4. ถ้าแก้ `docs/` ให้รัน `node scripts/build-master.mjs` แล้ว commit ไฟล์รวมด้วย; ตรวจ `node scripts/validate.mjs` และ tests ของโมดูล; ตรวจ diff ว่าไม่มี secrets/data
5. Push branch แล้วเปิด PR เข้า develop อ้าง Issue; reviewer อย่างน้อย 1 คน (DB/security ต้องเจ้าของโมดูล)
6. QA ตรวจ UAT; merge main ผ่าน release PR หลังครูอนุมัติ; tag vX.Y.Z

เกอร์กำหนด branch rules, required CI, review และ CODEOWNERS หลังทราบ GitHub usernames จริง. ถ้าแผน GitHub ไม่รองรับ rules ให้ใช้ manual approval และจำกัดผู้ merge. ห้าม push/deploy production โดยตรง. แก้ conflict โดยประสานเจ้าของไฟล์ ไม่ overwrite งานเพื่อน. ไม่ใช้ไฟล์ Excel ข้อมูลจริงเป็น fixture. Definition of Done อยู่ใน SRS.

## ช่วงเปิดสิทธิ์ทุก branch (ชั่วคราว)
ตอนนี้ยังไม่ตั้ง branch protection: ทุกคนที่มีสิทธิ์ Write push/แก้ได้ทุก branch เพื่อให้รับช่วงงานแทนกันได้เมื่อมีคนลา. กติกาที่ใช้แทน:
- **ยังคงทำงานผ่าน branch + PR** เข้า develop; ไม่ push ตรงเข้า main และไม่ใช้ `git push --force` บน branch ของผู้อื่น.
- **รับช่วงงาน**: แจ้ง PM (แชม) และเจ้าของงานใน Issue ก่อน; assign ตัวเองเพิ่มใน Issue; ทำต่อบน branch เดิมของเพื่อน (`git fetch` แล้ว `git switch <branch>`) โดยเพิ่ม commit ต่อท้าย ไม่เขียนทับประวัติ.
- **ฝากงานก่อนลา**: push งานที่ค้างขึ้น branch (ใส่ `wip:` ในข้อความ commit ได้) และเขียนใน Issue ว่าทำถึงไหน เหลืออะไร ติดอะไร.
- **Review แทนเจ้าของโมดูล**: ถ้าเจ้าของลา ให้สมาชิกอีกคนรีวิวแทน; งานฐานข้อมูล/ความปลอดภัยต้องให้ครูหรือ PM รีวิวร่วม.
- เมื่อทีมพร้อม เกอร์ตั้ง branch protection สำหรับ main (ต้องผ่าน PR + CI) โดยยังเปิด develop/feature ให้ทุกคน และกำหนดผู้สำรองของแต่ละโมดูลใน CODEOWNERS.
