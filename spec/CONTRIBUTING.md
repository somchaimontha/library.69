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
