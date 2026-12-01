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
