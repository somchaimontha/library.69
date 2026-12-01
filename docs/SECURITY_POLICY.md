# Security & Privacy Policy
- ใช้บัญชีสถานศึกษาและให้ครู/ผู้ดูแลอนุมัติ deployment identity. ทดสอบ Session.getActiveUser().getEmail() ใน configuration จริง; ถ้าว่างให้ deny. ห้ามใช้ effective user แทนผู้ใช้จริง. หาก domain ไม่มี identity ที่เหมาะสม ต้องออกแบบ auth ทางเลือกก่อนเปิดระบบ.
- RBAC + ownership check ทุก API; default deny; kiosk จำกัด action; ผู้บริหารเห็นข้อมูลรวม; staff เห็นเฉพาะงานจำเป็น.
- ไม่เก็บเลขบัตรประชาชน ข้อมูลสุขภาพ ศาสนา ครอบครัว หรือผลการเรียนในระบบห้องสมุด. ใช้ข้อมูลสมมติใน GitHub/DEV/UAT. ครูตรวจ privacy notice, lawful basis, retention และผู้รับผิดชอบก่อน production.
- ไม่ส่ง OAuth tokens/credentials/Drive private IDs ที่ไม่จำเป็นไป client; ไม่ commit secrets. Script Properties ใช้เฉพาะ config ที่เหมาะสมและจำกัด project editors. เปิด MFA สำหรับบัญชีผู้ดูแล.
- Validate input, escape output, หลีกเลี่ยง innerHTML กับข้อมูลผู้ใช้, ป้องกัน formula injection, rate limit, ตรวจ upload; audit mutation/export/permission changes โดยไม่บันทึกข้อมูลละเอียดเกินจำเป็น.
- Backup จำกัดสิทธิ์, ตรวจ manifest, restore ใน UAT, retention ตามนโยบาย. หากพบข้อมูลรั่วไหลให้หยุดการเข้าถึงที่มีปัญหา แจ้งครู/ผู้รับผิดชอบข้อมูล เก็บหลักฐานโดยไม่เผยแพร่ และประเมินการแจ้งเหตุภายใต้กฎหมาย.
- PR ความปลอดภัยและฐานข้อมูลต้องมี reviewer เจ้าของโมดูล; ห้ามแชร์บัญชี deploy. Production access เฉพาะผู้ได้รับอนุญาต.
- การจัดการสิทธิ์และการปรับค่าผ่านหน้าเว็บ (Permissions/Settings) ดูรายละเอียดใน [ADMIN_SECURITY](ADMIN_SECURITY.md).
