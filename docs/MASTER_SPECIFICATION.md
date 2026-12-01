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
