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
