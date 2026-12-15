# ตั้งค่าครั้งแรก (สำหรับครู)

ทำตามลำดับ ใช้เวลาประมาณ 40 นาที ส่วน A–E ทำบน GitHub ส่วน F ทำบน Google Apps Script

## A. อัปโหลดโปรเจกต์ขึ้น repo

1. แตกไฟล์ zip ในเครื่อง จะได้โฟลเดอร์ `library-starter`
2. เปิด repo บน GitHub → **Add file → Upload files** → ลาก **ของทั้งหมดที่อยู่ข้างใน** `library-starter` (ไม่ใช่ตัวโฟลเดอร์) ลงไป → Commit
3. ตรวจว่ามีโฟลเดอร์ `.github` และไฟล์ `.gitignore` ขึ้นไปด้วย
   - ถ้าไม่เห็น: ใน Windows Explorer เปิด **มุมมอง → แสดง → รายการที่ซ่อนไว้** แล้วอัปโหลดสองรายการนี้ซ้ำ

## B. เชิญนักเรียนเข้า repo

คำเชิญของ GitHub **หมดอายุใน 7 วัน** ถ้าขึ้น *Invite expired* ต้องเชิญใหม่

1. **Settings → Collaborators** → กดถังขยะที่คำเชิญที่หมดอายุ
2. **Add people** → พิมพ์ชื่อผู้ใช้ GitHub ของนักเรียน → สิทธิ์ **Write**
3. ให้นักเรียนกดรับคำเชิญในอีเมล หรือเปิด `https://github.com/<ชื่อบัญชีครู>/<ชื่อ repo>/invitations` **ในคาบเดียวกัน**

นักเรียนต้องรับคำเชิญก่อน จึงจะ push branch และเป็นเจ้าของไฟล์ใน CODEOWNERS ได้

## C. ระบุเจ้าของไฟล์

1. เปิด `.github/CODEOWNERS` → ✏️ แก้ไข → ใส่ชื่อผู้ใช้ GitHub แทน `@ใส่ชื่อ-...` ทุกบรรทัด → ลบ `#` หน้าบรรทัด → Commit
2. เปิด `js/team.js` → ใส่ชื่อผู้ใช้ GitHub ในช่อง `github` ให้ตรงกัน
3. เปิด **Settings → Code → `.github/CODEOWNERS`** (หรือเปิดไฟล์นั้น) ถ้ามีชื่อผิด GitHub จะขึ้นข้อความเตือนสีเหลืองบอกบรรทัดที่ผิด

## D. กติกา branch main

**Settings → Rules → Rulesets → New ruleset → New branch ruleset**

| ช่อง | ค่า |
| --- | --- |
| Ruleset name | `protect-main` |
| Enforcement status | Active |
| Bypass list | Add bypass → Repository admin (ครู) |
| Target branches | Add target → Include default branch |
| Restrict deletions | ✓ |
| Require a pull request before merging | ✓ · Required approvals = 1 · ✓ Require review from Code Owners |
| Require status checks to pass | ✓ (ไม่บังคับ) → Add checks → `ตรวจโค้ด` (ต้องมี PR อย่างน้อย 1 ครั้งก่อน จึงจะค้นเจอ) |
| Block force pushes | ✓ |

กด **Create** · ผลที่ได้: แก้ไฟล์ของใครก็ได้ แต่ต้องผ่าน PR และเจ้าของไฟล์ต้อง approve

**Issues → Labels** สร้างป้ายเพิ่ม: `contract` · `frontend` · `backend` · `docs` · `test` (ป้าย `bug` และ `help wanted` มีอยู่แล้ว)

## E. เปิดเว็บ

**Settings → Pages → Branch: `main` · `/ (root)` → Save** → รอ 1–2 นาที แล้วเปิด
`https://<ชื่อบัญชี>.github.io/<ชื่อ repo>/login.html` · ล็อกอิน `test_admin` / `test1234`

ตอนนี้ทุกคนเห็นทั้งระบบในโหมดจำลองแล้ว ส่วน F ทำในสัปดาห์ที่ 2 ได้

## F. หลังบ้านชุด DEV (Apps Script + Google Sheets)

1. Google Drive ด้วย **บัญชีของวิทยาลัย** → สร้าง Google Sheet ชื่อ `library-DEV` → **ส่วนขยาย → Apps Script**
2. ตั้งชื่อโปรเจกต์ `library-api-DEV`
3. สร้างไฟล์ให้ตรงกับโฟลเดอร์ `gas/` ใน repo: กด **+ → สคริปต์** ตั้งชื่อ `Db`, `Setup`, `Auth`, `Books`, `Import`, `Loans`, `Fines`, `Covers`, `Dashboard` (ไฟล์ `Code.gs` มีอยู่แล้ว)
4. คัดลอกเนื้อหาจากแต่ละไฟล์ใน repo ไปวางให้ตรงชื่อ → บันทึก
5. เลือกฟังก์ชัน `setupSheets` → **เรียกใช้** → อนุญาตสิทธิ์ (ถ้าขึ้น "Google hasn't verified this app" กด ขั้นสูง → ไปที่… → อนุญาต)
6. เลือก `seedDemoData` → เรียกใช้ (ใส่หมวดหมู่และหนังสือตัวอย่าง)
7. **การทำให้ใช้งานได้ → การทำให้ใช้งานได้รายการใหม่ → ⚙ เว็บแอป** · ดำเนินการในฐานะ: **ฉัน** · ผู้มีสิทธิ์เข้าถึง: **ทุกคน** → คัดลอก URL `/exec`
8. ให้เกอร์เปิด PR แก้ `js/config.js` ใส่ URL ใน `API_URL.DEV` → merge
9. เปิด `status.html` ส่วน "หลังบ้าน" จะแสดงทุก action ว่า "มีโค้ดแล้ว" หรือ "ยังไม่ได้พัฒนา"

ระหว่างพัฒนา หลังบ้านใช้ล็อกอินชั่วคราว `test_admin` / `test_lib` / `test_student` รหัส `test1234`
เมื่อไอซ์ทำ `Auth.gs` เสร็จ: ⚙ **การตั้งค่าโปรเจกต์ (Project Settings) → คุณสมบัติของสคริปต์ (Script Properties)** → แก้ `AUTH_STUB` เป็น `FALSE`

**แชร์ Sheet และโปรเจกต์ DEV ให้นักเรียนฝั่งหลังบ้าน** (ลี ไอซ์ เต วิทย์) เป็นผู้แก้ไข เพื่อให้ทดลองโค้ดของตัวเองได้
ทุกครั้งที่ merge ไฟล์ใน `gas/` เกอร์คัดลอกโค้ดเข้าโปรเจกต์แล้ว **จัดการการทำให้ใช้งานได้ (Manage deployments) → ✏️ → เวอร์ชันใหม่ (New version) → ทำให้ใช้งานได้** (URL เดิมใช้ต่อได้)

## G. ชุด PROD (สัปดาห์ที่ 8)

ทำซ้ำส่วน F ใน Sheet ใหม่ชื่อ `library-PROD` แต่
- ไม่รัน `seedDemoData` และ **ไม่แชร์ให้นักเรียน**
- คุณสมบัติของสคริปต์ (Script Properties): เพิ่ม `ENV` = `PROD` (ล็อกอินชั่วคราวจะปิดทันที)
- ใส่ URL ใน `API_URL.PROD` แล้วเปลี่ยน `ENV: 'PROD'` ใน `js/config.js`
