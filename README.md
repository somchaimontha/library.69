# MSC Smart Library — ชุดส่งมอบการพัฒนา
วิทยาลัยการอาชีพแม่สะเรียง จังหวัดแม่ฮ่องสอน

สถานะ: เอกสารข้อกำหนดและ starter kit สำหรับทีม 13 คน ไม่ใช่ระบบพร้อมใช้งานจริง

## เริ่มต้น
0. นักเรียนเริ่มที่ [คู่มือเริ่มต้นสำหรับนักเรียน](docs/STUDENT_GUIDE.md)
1. อ่าน [ข้อกำหนดหลัก](docs/MASTER_SPECIFICATION.md) และ [แผนงานรายบุคคล](docs/WORK_BREAKDOWN.md)
2. เกอร์สร้าง Private Repository และนำชุดนี้เข้า GitHub โดยตรวจสอบไฟล์ก่อน commit
3. เฟิร์สและลีตกลง [ฐานข้อมูล](docs/DATABASE_SCHEMA.md) และ [API](docs/API_CONTRACT.md) ก่อนเริ่มเขียนระบบ
4. ทุกคนอ่าน [CONTRIBUTING](CONTRIBUTING.md) และสร้าง Issue ตามรหัสงาน
5. ใช้ข้อมูลสมมติใน DEV/UAT เท่านั้น; ครูอนุมัติก่อน Production

## เอกสาร
| ไฟล์ | เนื้อหา |
|---|---|
| [MASTER_SPECIFICATION](docs/MASTER_SPECIFICATION.md) | ขอบเขต เมนู กฎธุรกิจ เกณฑ์ตรวจรับ |
| [SYSTEM_ARCHITECTURE](docs/SYSTEM_ARCHITECTURE.md) | สถาปัตยกรรมและลำดับโหลด |
| [DATABASE_SCHEMA](docs/DATABASE_SCHEMA.md) | ตาราง คีย์ ความสัมพันธ์ |
| [API_CONTRACT](docs/API_CONTRACT.md) | สัญญาระหว่าง frontend/backend |
| [PERFORMANCE_STANDARD](docs/PERFORMANCE_STANDARD.md) | Cache, index, queue, SLO |
| [FILE_STORAGE_POLICY](docs/FILE_STORAGE_POLICY.md) | ไฟล์แนบและโควตา |
| [SECURITY_POLICY](docs/SECURITY_POLICY.md) | สิทธิ์และข้อมูลส่วนบุคคล |
| [ADMIN_SECURITY](docs/ADMIN_SECURITY.md) | การจัดการสิทธิ์และปรับค่าผ่าน browser |
| [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md) | UI/UX และ accessibility |
| [DEPLOYMENT](docs/DEPLOYMENT.md) | clasp, DEV/UAT/PROD |
| [TEST_PLAN](docs/TEST_PLAN.md) | เกณฑ์ทดสอบ |
| [PROJECT_ROADMAP](docs/PROJECT_ROADMAP.md) | แผน 8 Sprint |
| [WORK_BREAKDOWN](docs/WORK_BREAKDOWN.md) | งานรายบุคคล 87 งาน |
| [STUDENT_GUIDE](docs/STUDENT_GUIDE.md) | คู่มือเริ่มต้นนักเรียน: GitHub + VS Code |
| [USER_MANUAL](docs/USER_MANUAL.md) | ร่างคู่มือผู้ใช้ |

## ไฟล์ประกอบ
- `config/defaults.json`: ค่าตั้งต้นที่เสนอ ไม่ใช่ระเบียบวิทยาลัย
- `templates/`: แม่แบบ CSV และ Excel ที่จัดทำก่อนหน้านี้ (ให้ลีตรวจหัวคอลัมน์ก่อนนำเข้า)
- `examples/`: ต้นแบบ HTML จากการออกแบบก่อนหน้า ใช้ข้อมูลสมมติเท่านั้น ไม่ใช่แอปที่เชื่อมฐานข้อมูล
- `issues.json`: backlog สำหรับสร้าง Issues โดยไม่ต้องกรอกใหม่
- `.github/`: แบบฟอร์ม Issue/PR และ CI ตรวจโครงสร้างเอกสาร/JSON

**แก้เอกสารที่ `docs/` เท่านั้น** แล้วรัน `node scripts/build-master.mjs` เพื่อสร้าง `MSC_Master_Development_Specification.md` ใหม่ (ห้ามแก้ไฟล์รวมด้วยมือ; CI จะ fail ถ้าไม่ตรงกัน). เอกสารใหม่ใน `docs/` ต้องเพิ่มชื่อใน `SECTIONS` ของสคริปต์ด้วย

ตรวจชุดไฟล์ด้วย `node scripts/validate.mjs` (Node.js 20+). ไม่มี credentials หรือฐานข้อมูลจริงในชุดนี้
