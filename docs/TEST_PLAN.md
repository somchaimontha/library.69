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
