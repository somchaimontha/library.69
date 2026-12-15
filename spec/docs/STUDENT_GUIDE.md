# คู่มือเริ่มต้นสำหรับนักเรียน: พัฒนาร่วมกันผ่าน GitHub + VS Code
สำหรับสมาชิกทีม MSC Smart Library ทุกคน — ทำตามทีละขั้น ถ้าติดตรงไหนดูหัวข้อ "ปัญหาที่พบบ่อย" ท้ายคู่มือ หรือถามเกอร์ (GitHub Master)

```
GitHub (library.69)                       คอมของเรา (VS Code)
Issue [FS-02] ค้นหาหนังสือ  ──เลือกงาน──▶  สร้าง branch จาก develop
                                          เขียนโค้ด/เอกสาร + ทดสอบ
Pull Request เข้า develop   ◀──ส่งงาน──    Commit + Push
เพื่อนรีวิว → merge → CI ตรวจอัตโนมัติ
```

- Repository: https://github.com/somchaimontha/library.69
- หน้าต้นแบบ: https://somchaimontha.github.io/library.69/
- กติกาทีม: [CONTRIBUTING](../CONTRIBUTING.md) · งานของแต่ละคน: [WORK_BREAKDOWN](WORK_BREAKDOWN.md)

---

## ส่วน A — ทำครั้งแรกครั้งเดียว

### A1. ติดตั้งโปรแกรม
| โปรแกรม | ดาวน์โหลด | หมายเหตุ |
|---|---|---|
| VS Code | https://code.visualstudio.com | ติ๊ก "Add to PATH" ตอนติดตั้ง |
| Git for Windows | https://git-scm.com/download/win | กด Next ตามค่าเริ่มต้นได้ |
| Node.js (LTS, เวอร์ชัน 20 ขึ้นไป) | https://nodejs.org | ใช้รันสคริปต์ตรวจไฟล์ |

ติดตั้งครบแล้ว **ปิดและเปิด VS Code ใหม่** จากนั้นเปิด Terminal ใน VS Code (`` Ctrl+` ``) แล้วพิมพ์ตรวจ:
```
git --version
node --version
```
ต้องขึ้นเลขเวอร์ชันทั้งสองบรรทัด (node ต้องเป็น v20 ขึ้นไป)

### A2. บัญชี GitHub
1. สมัครที่ https://github.com (ใช้ชื่อบัญชีที่สุภาพ เพราะเพื่อนและครูจะเห็น) แล้ว**แจ้งชื่อบัญชีให้ครู/เกอร์**
2. เปิด **Two-factor authentication** ที่ Settings → Password and authentication (แนะนำ)
3. ตั้งอีเมลไม่ให้เปิดเผย: Settings → Emails → ติ๊ก **Keep my email addresses private** แล้วจดอีเมลรูปแบบ `ตัวเลข+ชื่อ@users.noreply.github.com` ไว้ใช้ข้อ A3
4. รอคำเชิญ แล้วกด **Accept invitation** ทางอีเมล หรือที่ https://github.com/somchaimontha/library.69/invitations

### A3. บอก Git ว่าเราเป็นใคร
ใน Terminal ของ VS Code (ใส่ข้อมูลของตัวเอง):
```
git config --global user.name "ชื่อบัญชี GitHub ของเรา"
git config --global user.email "อีเมล noreply จากข้อ A2"
```

### A4. ดึงโปรเจกต์ลงเครื่อง (Clone)
1. VS Code → `Ctrl+Shift+P` → พิมพ์ **Git: Clone** → Enter
2. วาง `https://github.com/somchaimontha/library.69` → Enter
3. เลือกโฟลเดอร์เก็บงาน (เช่น `D:\Projects`) → กด **Open** เมื่อถาม
4. ถ้าขึ้นหน้าให้ล็อกอิน GitHub ให้ล็อกอินผ่าน browser แล้วกด **Authorize**

### A5. ติดตั้ง Extension
แถบ Extensions (`Ctrl+Shift+X`) ค้นหาและติดตั้ง:
- **GitHub Pull Requests** (ผู้พัฒนา: GitHub) — ดู Issue/สร้าง PR ใน VS Code
- (แนะนำ) **Thai Language Pack** ถ้าอยากได้เมนูภาษาไทย

หลังติดตั้งจะมีไอคอน GitHub ทางซ้าย → กด **Sign in** ถ้ายังไม่ได้ล็อกอิน

### A6. ทดสอบว่าพร้อม
Terminal ใน VS Code (อยู่ในโฟลเดอร์โปรเจกต์):
```
node scripts/validate.mjs
```
ขึ้น `Validated 87 tasks ...` = พร้อมทำงาน 🎉

---

## ส่วน B — ทุกครั้งที่ทำงาน

### B1. เลือกงาน (Issue)
1. ไอคอน GitHub ทางซ้าย → หัวข้อ **Issues**
2. หางานของเราจากรหัสงาน เช่น `[FS-02]` หรือหัวข้อ **My Issues** (งานที่ assign ให้เรา)
3. ยังไม่มีใครรับ? คลิกขวา → **Assign to me** (หรือในเว็บ GitHub กด Assignees → เลือกตัวเอง)
4. เปิดอ่าน **acceptance criteria** และ **dependencies** ก่อน — ถ้างานที่ต้องรอยังไม่เสร็จ ให้คุยกับเจ้าของงานนั้นหรือ PM

### B2. สร้าง branch จาก develop (สำคัญ: ห้ามทำงานบน main)
1. กดชื่อ branch **มุมซ้ายล่าง** ของ VS Code
2. เลือก `develop` ก่อน แล้วกด **Sync** (ไอคอนลูกศรวน) เพื่อดึงงานล่าสุด
3. กดมุมซ้ายล่างอีกครั้ง → **Create new branch...** → ตั้งชื่อตามรูปแบบ:
   - งานใหม่: `feature/<เลข issue>-<คำอังกฤษสั้นๆ>` เช่น `feature/12-book-search`
   - แก้บั๊ก: `fix/<เลข issue>-<คำ>` · เอกสาร: `docs/<เลข issue>-<คำ>`

> ทางลัด: ในแถบ Issues คลิกขวา → **Start Working on Issue** ก็ได้ แต่ต้องอยู่บน `develop` ก่อน และตรวจชื่อ branch ให้ตรงรูปแบบข้างบน

### B3. ทำงานและทดสอบ
- ใช้**ข้อมูลสมมติเท่านั้น** ห้ามใช้รายชื่อ/รหัส/เบอร์โทรนักเรียนจริง
- ถ้าแก้ไฟล์ใน `docs/` ต้องรัน `node scripts/build-master.mjs` ก่อน commit
- ก่อน commit ทุกครั้งรัน `node scripts/validate.mjs` ให้ผ่าน

### B4. Commit (บันทึกงาน)
1. `Ctrl+Shift+G` (Source Control) → ดูไฟล์ที่เปลี่ยน กดชื่อไฟล์เพื่อดูว่าแก้อะไร
2. ตรวจว่า**ไม่มีรหัสผ่าน token หรือข้อมูลจริง**
3. กด `+` ข้างไฟล์ที่จะบันทึก → พิมพ์ข้อความ → **Commit**
4. รูปแบบข้อความ: `ประเภท(โมดูล): สิ่งที่ทำ` เช่น
   - `feat(catalog): add search pagination`
   - `fix(loan): prevent duplicate checkout`
   - `docs(api): describe renewLoan errors`

commit บ่อยๆ ทีละเรื่องเล็กๆ ดีกว่า commit เดียวก้อนใหญ่

### B5. Push และเปิด Pull Request
1. กด **Sync Changes** / **Publish Branch** ในหน้า Source Control
2. ไอคอน GitHub → **Create Pull Request** (หรือกดปุ่มที่เด้งขึ้นมา)
3. ตรวจให้ **base = `develop`** และ compare = branch ของเรา
4. ใส่หัวข้อ และในรายละเอียดเขียน `Closes #12` (เลข Issue) แล้วกรอกตามแบบฟอร์ม PR
5. เลือก Reviewer อย่างน้อย 1 คน (งานฐานข้อมูล/ความปลอดภัยต้องให้เจ้าของโมดูลหรือครู/PM)
6. รอ CI ✓ เขียว และรอรีวิว

### B6. แก้ตามรีวิว
แก้ใน branch เดิม → commit → Sync อีกครั้ง; PR จะอัปเดตเอง ไม่ต้องเปิดใหม่. เมื่อได้รับอนุมัติ ผู้มีสิทธิ์ merge จะ merge เข้า `develop`

### B7. อัปเดตงานล่าสุดจากเพื่อน
ทำงานหลายวัน ให้ดึง develop มารวมใน branch เราเป็นระยะ:
`Ctrl+Shift+P` → **Git: Merge Branch...** → เลือก `origin/develop` (กด Sync/Fetch ก่อน). ถ้ามี conflict ดูข้อ C3

---

## ส่วน C — ปัญหาที่พบบ่อย
| อาการ | สาเหตุ / วิธีแก้ |
|---|---|
| Clone/push ขึ้น `Repository not found` หรือ `403` | ยังไม่ได้กด Accept invitation หรือล็อกอินบัญชีผิด → ข้อ A2 ข้อ 4 |
| `Please tell me who you are` ตอน commit | ยังไม่ได้ทำข้อ A3 |
| push ขึ้น `rejected ... fetch first` | มีคนส่งงานเข้า branch เดียวกัน → กด **Sync** (pull) ก่อนแล้วค่อย push |
| C3: มีไฟล์ขึ้น **Merge Conflict** | เปิดไฟล์ เลือก Accept Current / Incoming / Both ทีละจุด ถ้าไม่แน่ใจ**ถามเจ้าของไฟล์ก่อน** ห้ามลบงานเพื่อน → commit |
| `warning: LF will be replaced by CRLF` | เป็นคำเตือนปกติบน Windows ไม่ใช่ error |
| CI ขึ้น ❌ ใน PR | กดดูรายละเอียด แก้ตามข้อความ แล้วรัน `node scripts/validate.mjs` ในเครื่องจนผ่าน |
| ทำงานบน `main` ไปแล้ว | **อย่า push** → สร้าง branch ใหม่จากตรงนั้น (Create new branch) แล้ว push branch ใหม่แทน; ถามเกอร์ถ้าไม่แน่ใจ |
| commit ไฟล์ที่มีข้อมูลจริง/รหัสผ่านไปแล้ว | **หยุดและแจ้งครู/เกอร์ทันที** อย่าพยายามลบเองด้วย force push |

---

## ส่วน D — ลาหรือรับช่วงงานเพื่อน
- **ก่อนลา**: push งานที่ค้าง (commit ขึ้นต้น `wip:` ได้) และเขียนใน Issue ว่าทำถึงไหน เหลืออะไร ติดอะไร
- **รับช่วงงาน**: แจ้ง PM และเจ้าของงานใน Issue → กดมุมซ้ายล่าง เลือก branch ของเพื่อน (`origin/feature/...`) → ทำต่อโดยเพิ่ม commit ต่อท้าย ไม่เขียนทับประวัติ
- รายละเอียดเต็มใน [CONTRIBUTING](../CONTRIBUTING.md) หัวข้อ "ช่วงเปิดสิทธิ์ทุก branch"

## ส่วน E — ข้อห้าม
- ❌ push ตรงเข้า `main` · ❌ `git push --force` บน branch ของคนอื่น
- ❌ ข้อมูลจริงของนักเรียน รหัสผ่าน token ไฟล์ `.clasp.json` ใน repository
- ❌ แชร์บัญชี GitHub หรือ token ให้เพื่อน

## ส่วน F — ตั้งแต่ Sprint 2 (เขียนโค้ด Apps Script)
จะเพิ่มขั้นตอนติดตั้ง `clasp` เพื่อส่งโค้ดจาก VS Code ไปทดสอบบน Google Apps Script DEV ของตัวเอง ดู [DEPLOYMENT](DEPLOYMENT.md) และรอเกอร์ประกาศขั้นตอนของทีม — ห้ามใช้ Sheets/Drive ของ Production ในการทดลอง
