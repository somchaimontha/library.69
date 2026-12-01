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
