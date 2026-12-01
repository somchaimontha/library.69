# Import templates
CSV เป็นตัวอย่างข้อมูลสมมติ UTF-8 หัวคอลัมน์ตรงกับ [DATABASE_SCHEMA](../docs/DATABASE_SCHEMA.md) (ชื่อและลำดับเดียวกัน). เมื่อนำเข้า Excel ให้กำหนดรหัสและ barcode เป็น Text เพื่อรักษาศูนย์นำหน้า. ไม่เก็บไฟล์จริงใน repository.

## CSV ↔ schema
| ไฟล์ | ตาราง | คอลัมน์ที่ไม่อยู่ในไฟล์ (ระบบเป็นผู้กำหนด) |
|---|---|---|
| `bibliography.csv` | BIBLIOGRAPHY | `cover_file_id` (ได้จากการอัปโหลดภาพปก) |
| `book_copies.csv` | BOOK_COPIES | — |
| `students.csv` | STUDENTS | `member_id` (ระบบสร้าง; upsert ด้วย `student_code`) |

- `classroom_id` / `department_id` ต้องอ้างแถวที่มีอยู่ใน CLASSROOMS / DEPARTMENTS. หากทีมต้องการให้เจ้าหน้าที่กรอกเป็น "รหัส" (`code`) แทน ID ภายใน ตัวนำเข้าต้องแปลง code → id ฝั่ง server และรายงานแถวที่หาไม่พบ (ตัดสินใจใน DE-07/SA-06).
- `status` ใช้ค่า AVAILABLE, ON_LOAN, RESERVED, REPAIR, LOST, WITHDRAWN; `condition` เช่น GOOD; วันที่รูปแบบ YYYY-MM-DD.

## XLSX (`MSC_Library_Import_Template.xlsx`)
ไฟล์จากต้นแบบก่อนหน้า หัวคอลัมน์เป็นภาษาไทยสำหรับเจ้าหน้าที่ ไม่ตรงกับ schema โดยตรง ตัวนำเข้าต้องใช้ mapping ด้านล่าง (ให้ลีตรวจและยืนยันก่อนใช้). คอลัมน์ "ไม่นำเข้า" ต้องถูกตัดทิ้งฝั่ง client ตามหลัก whitelist.

**ชีต Books → BIBLIOGRAPHY**
| หัวคอลัมน์ | ฟิลด์ |
|---|---|
| รหัสระเบียน | bib_id |
| ISBN | isbn |
| ชื่อเรื่อง / ชื่อเรื่องรอง | title / subtitle |
| ผู้แต่ง | author |
| ครั้งที่พิมพ์ | edition |
| สถานที่พิมพ์ / สำนักพิมพ์ / ปีพิมพ์ (ค.ศ.) | publication_place / publisher / publication_year |
| จำนวนหน้า | pages |
| ภาษา | language |
| เลขหมู่ DDC | ddc |
| หัวเรื่อง | subjects |
| หมายเหตุ | summary (ทบทวน: อาจไม่ใช่เนื้อหาเดียวกัน) |
| ผู้แต่งเพิ่มเติม, ขนาด (ซม.), เลขผู้แต่ง, ประเภททรัพยากร | ไม่นำเข้า (ยังไม่มีใน schema) |
| — | issn ไม่มีในชีต |

**ชีต Copies → BOOK_COPIES**
| หัวคอลัมน์ | ฟิลด์ |
|---|---|
| รหัสระเบียน | bib_id |
| เลขทะเบียน | accession_no |
| บาร์โค้ด | barcode |
| เลขเรียกหนังสือ | call_number |
| วันที่รับเข้า (YYYY-MM-DD) | acquired_at |
| วิธีได้มา | source |
| ราคา (บาท) | price |
| ตำแหน่งชั้น | shelf_id (แปลง code → id) |
| สถานะ | status (แปลง "พร้อมให้ยืม" → AVAILABLE ฯลฯ) |
| ฉบับที่, หมายเหตุ | ไม่นำเข้า |
| — | copy_id ระบบสร้าง; condition ไม่มีในชีต (ค่าเริ่มต้นต้องกำหนด) |

**ชีต Students → STUDENTS**
| หัวคอลัมน์ | ฟิลด์ |
|---|---|
| รหัสประจำตัว | student_code |
| คำนำหน้าชื่อ / ชื่อ (ไทย) / นามสกุล (ไทย) | prefix / first_name / last_name |
| กลุ่มเรียน | classroom_id (แปลง code → id) |
| ระดับชั้น | level |
| สาขาวิชา | department_id (แปลง code → id) |
| ปีที่เข้าเรียน | entry_year |
| สถานะนักเรียน | education_status |
| ชื่อ/นามสกุล (อังกฤษ), ประเภทวิชา, กลุ่มอาชีพ, สาขางาน | ไม่นำเข้า |
| — | email ไม่มีในชีต (ต้องเพิ่มคอลัมน์ "อีเมลสถานศึกษา" ตาม Excel mapping ใน schema) |
