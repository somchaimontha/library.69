# เริ่มต้นสำหรับนักเรียน: เว็บ GitHub → VS Code + Git

ทำตามทีละขั้น ติดตรงไหนดู **ส่วน D ปัญหาที่พบบ่อย** หรือถามเกอร์ (GitHub Master)

```text
GitHub (library.69)                       คอมของเรา (VS Code)
Issue / TODO(ป้ายของเรา)  ──เลือกงาน──▶  สร้าง branch จาก main
                                          แก้โค้ด + ดูผลในเบราว์เซอร์ (โหมดจำลอง)
Pull Request เข้า main    ◀──ส่งงาน──    Commit + Push
CI "ตรวจโค้ด" ✓ → เจ้าของไฟล์ approve → merge → เว็บของทีมอัปเดตเอง
```

- Repository: https://github.com/somchaimontha/library.69
- เว็บของทีม: https://somchaimontha.github.io/library.69/login.html (ล็อกอินจำลอง `test_admin` · `test_lib` · `test_student` รหัส `test1234`)
- งานที่เหลือของทุกคน: https://somchaimontha.github.io/library.69/status.html
- กติกาทีม: [CONTRIBUTING.md](../CONTRIBUTING.md) · ใครทำอะไร: [README.md](../README.md)

---

## เริ่มต้นแบบไม่ต้องติดตั้ง (ผ่านเว็บ GitHub) ← มือใหม่เริ่มตรงนี้

สัปดาห์ 1–2 ใช้แค่เบราว์เซอร์ก็พอ GitHub สร้าง branch และ Pull Request ให้เอง ไม่ต้องพิมพ์คำสั่ง git

| ระดับ | ใช้อะไร | เมื่อไร |
| --- | --- | --- |
| 1 | เว็บ GitHub (กด ✏️ แก้ในเบราว์เซอร์) | สัปดาห์ 1–2 · งานเอกสาร · แก้ไฟล์เดียว |
| 2 | GitHub Desktop + VS Code | สัปดาห์ 3 ขึ้นไป · แก้หลายไฟล์ · อยากดูผลในเครื่อง |
| 3 | VS Code + คำสั่ง git (ส่วน A–B ด้านล่าง) | คนที่คล่องแล้ว |

### ขั้นตอนแก้ไฟล์ผ่านเว็บ

1. ล็อกอิน GitHub แล้ว **รับคำเชิญ** ที่ https://github.com/somchaimontha/library.69/invitations
2. เปิด repo → คลิกไฟล์ที่จะแก้ → กด **✏️ (Edit this file)** มุมขวาบน
3. แก้ไขเนื้อหา → กดปุ่มเขียว **Commit changes...**
4. ในกล่องที่เด้งขึ้น
   - Commit message: `ประเภท(ขอบเขต): สิ่งที่ทำ` เช่น `docs(log): เพิ่มบันทึกสัปดาห์ที่ 1`
   - เลือก **Create a new branch for this commit and start a pull request**
   - ตั้งชื่อ branch: `feature/<ป้าย>-<เรื่อง>` เช่น `docs/onew-learning-log`
   - กด **Propose changes**
5. หน้า Open a pull request → ใส่รายละเอียด → กด **Create pull request**
6. รอ CI **ตรวจโค้ด** ✓ และรอเจ้าของไฟล์ approve → กด **Merge pull request**
7. รอ 1–2 นาที แล้วดูผลบนเว็บของทีม

**สร้างไฟล์ใหม่:** เข้าโฟลเดอร์ที่ต้องการ → **Add file → Create new file** → ตั้งชื่อ → ทำต่อจากข้อ 3

**แก้ตามรีวิว:** เปิด PR ของเรา → แท็บ **Files changed** → ⋯ ของไฟล์ → **Edit file** → Commit ลง branch เดิม (ไม่ต้องสร้าง PR ใหม่)

> ⚠️ ถ้าหน้า Commit ไม่มีตัวเลือก "Create a new branch" แปลว่ายังไม่ได้รับคำเชิญ หรือกำลังจะ commit เข้า main ตรงๆ ให้หยุดแล้วถามเกอร์

### ใบงานสัปดาห์ที่ 1: PR แรกของฉัน

เป้าหมาย: ทุกคนมี PR ที่ merge แล้ว 1 อัน โดยไม่ชนกับเพื่อน

1. เข้าโฟลเดอร์ `docs/learning-log/` → **Add file → Create new file**
2. ชื่อไฟล์ `<ป้ายของเรา>.md` เช่น `onew.md` (ป้ายดูในตาราง "ใครทำอะไร" ใน README)
3. วางเนื้อหานี้แล้วเติมให้ครบ

   ```markdown
   # บันทึกการเรียนรู้ของ <ชื่อเล่น>

   ## สัปดาห์ที่ 1

   **ทำอะไร:** รับคำเชิญ และเปิด PR แรกผ่านเว็บ GitHub
   **งานที่ฉันรับผิดชอบ:** <ชื่อโมดูลจาก README>
   **TODO ของฉันมีกี่ข้อ:** <ดูจาก status.html>
   **สิ่งที่ได้เรียนรู้:** ...
   ```

4. Commit แบบ **Create a new branch** ชื่อ `docs/<ป้าย>-learning-log` → สร้าง PR
5. ขอให้เพื่อน 1 คนรีวิว → merge
6. เปิด `status.html` บนเว็บของทีม กดชื่อตัวเอง ดูงานที่จะทำในสัปดาห์ต่อไป

**ตรวจผ่านเมื่อ:** PR merge แล้ว · ไฟล์อยู่ใน `docs/learning-log/` · ชื่อ branch และ commit ตรงรูปแบบ

---

## ส่วน A: ทำครั้งแรกครั้งเดียว (ระดับ 3: VS Code + git)

### A1. ติดตั้งโปรแกรม

| โปรแกรม | ดาวน์โหลด | หมายเหตุ |
| --- | --- | --- |
| VS Code | https://code.visualstudio.com | ติ๊ก "Add to PATH" ตอนติดตั้ง |
| Git for Windows | https://git-scm.com/download/win | กด Next ตามค่าเริ่มต้นได้ |
| Node.js LTS (ไม่บังคับ) | https://nodejs.org | ใช้ตรวจ syntax เองก่อนส่ง (ข้อ C3) |

ติดตั้งเสร็จ **ปิดแล้วเปิด VS Code ใหม่** เปิด Terminal (`` Ctrl+` ``) แล้วพิมพ์

```bash
git --version
```

ต้องขึ้นเลขเวอร์ชัน

### A2. บัญชี GitHub

1. สมัครที่ https://github.com (ตั้งชื่อบัญชีสุภาพ เพื่อนและครูจะเห็น) แล้ว **แจ้งชื่อบัญชีให้ครู**
2. ตั้งอีเมลไม่ให้เปิดเผย: **Settings → Emails** → ติ๊ก **Keep my email addresses private** แล้วจดอีเมลแบบ `ตัวเลข+ชื่อ@users.noreply.github.com` ไว้ใช้ข้อ A3
3. แนะนำให้เปิด **Two-factor authentication** ที่ Settings → Password and authentication
4. **รับคำเชิญภายใน 7 วัน** (เลยแล้วหมดอายุ ต้องให้ครูเชิญใหม่) ที่อีเมล หรือเปิด
   https://github.com/somchaimontha/library.69/invitations → **Accept invitation**

### A3. บอก Git ว่าเราเป็นใคร

ใน Terminal ของ VS Code ใส่ข้อมูลของตัวเอง

```bash
git config --global user.name "ชื่อบัญชี GitHub ของเรา"
git config --global user.email "อีเมล noreply จากข้อ A2"
```

### A4. ดึงโปรเจกต์ลงเครื่อง (Clone)

1. VS Code → `Ctrl+Shift+P` → พิมพ์ **Git: Clone** → Enter
2. วาง `https://github.com/somchaimontha/library.69` → Enter
3. เลือกโฟลเดอร์เก็บงาน เช่น `D:\Projects` → กด **Open** เมื่อถาม
4. ถ้าขึ้นหน้าให้ล็อกอิน GitHub ให้ล็อกอินผ่านเบราว์เซอร์แล้วกด **Authorize**

### A5. ติดตั้ง Extension

แถบ Extensions (`Ctrl+Shift+X`) ค้นหาและติดตั้ง

- **Live Server** (ผู้พัฒนา: Ritwick Dey) ใช้เปิดหน้าเว็บในเครื่อง **ต้องมี** (ข้อ A6)
- **GitHub Pull Requests** (ผู้พัฒนา: GitHub) ดู Issue และสร้าง PR ใน VS Code
- (ไม่บังคับ) **Thai Language Pack** ถ้าอยากได้เมนูภาษาไทย

### A6. ทดสอบว่าพร้อม

1. ในแถบไฟล์ คลิกขวา `login.html` → **Open with Live Server**
2. เบราว์เซอร์เปิด `http://127.0.0.1:5500/login.html` → ล็อกอิน `test_admin` / `test1234`
3. เปิด `http://127.0.0.1:5500/status.html` กดชื่อตัวเอง ต้องเห็นรายการ TODO ของเรา

ได้ครบ = พร้อมทำงาน

> อย่าดับเบิลคลิกไฟล์ `.html` เปิดตรงๆ (ที่อยู่ขึ้นต้น `file://`) บางหน้าเช่น `status.html` จะทำงานไม่ได้

---

## ส่วน B: ทุกครั้งที่ทำงาน

### B1. หางานของตัวเอง

- `status.html` → กดชื่อตัวเอง เห็นทุก `TODO(ป้าย)` พร้อมลิงก์ไปบรรทัดในไฟล์
- หรือใน VS Code กด `Ctrl+Shift+F` ค้น `TODO(ป้ายของเรา)` เช่น `TODO(onew)`
- ถ้างานนั้นมี Issue ให้กด **Assign yourself** ก่อนเริ่ม · ป้ายของแต่ละคนดูในตาราง "ใครทำอะไร" ใน README

### B2. สร้าง branch จาก main (ห้ามแก้บน main ตรงๆ)

1. กดชื่อ branch **มุมซ้ายล่าง** ของ VS Code → เลือก `main`
2. กด **Sync** (ลูกศรวน) เพื่อดึงงานล่าสุดของเพื่อน
3. กดมุมซ้ายล่างอีกครั้ง → **Create new branch...** → ตั้งชื่อตามรูปแบบ

| งาน | รูปแบบ | ตัวอย่าง |
| --- | --- | --- |
| งานใหม่ | `feature/<ป้าย>-<เรื่อง>` | `feature/onew-search-debounce` |
| แก้บั๊ก | `fix/<ป้าย>-<เรื่อง>` | `fix/pai-login-error` |
| เอกสาร | `docs/<ป้าย>-<เรื่อง>` | `docs/nana-manual-loans` |
| ช่วยงานเพื่อน | `help/<ป้ายเจ้าของ>-<เรื่อง>` | `help/onew-pagination` |

ใช้ภาษาอังกฤษตัวเล็ก คั่นด้วย `-`

### B3. แก้โค้ดและทดสอบ

- เปิดหน้าที่แก้ด้วย **Live Server** บันทึกไฟล์ (`Ctrl+S`) แล้วหน้าเว็บจะรีเฟรชเอง
- ตอนนี้ระบบอยู่ใน **โหมดจำลอง** ข้อมูลมาจาก `js/mock.js` ปิดแท็บแล้วข้อมูลเริ่มใหม่
- กด `F12` → แท็บ **Console** ดู error สีแดง ต้องไม่มีก่อนส่งงาน
- ใช้ **ข้อมูลสมมติเท่านั้น** ห้ามใช้ชื่อ รหัส เบอร์โทรนักเรียนจริง
- ชื่อ action ฟิลด์ และรหัส error ต้องตรงกับ [docs/api.md](api.md) ทุกตัวอักษร
- ทำเสร็จข้อไหน **ลบบรรทัด `TODO(ป้าย)` นั้นออก** ใน commit เดียวกัน

**ฝั่งหลังบ้าน** (ลี ไอซ์ เต วิทย์ · ตั้งแต่สัปดาห์ที่ 2): เขียนโค้ดในไฟล์ `gas/` ใน VS Code แล้วคัดลอกไปวางในโปรเจกต์ Apps Script **ชุด DEV** ที่ครูแชร์ให้เพื่อทดลอง ห้ามใช้ Sheet หรือ Drive ชุด PROD

### B4. Commit (บันทึกงาน)

1. `Ctrl+Shift+G` (Source Control) → กดชื่อไฟล์เพื่อดูว่าแก้อะไรไป
2. ตรวจว่า **ไม่มีรหัสผ่าน token ข้อมูลจริง หรือไฟล์ Excel**
3. กด `+` ข้างไฟล์ที่จะบันทึก → พิมพ์ข้อความ → **Commit**
4. รูปแบบ: `ประเภท(ขอบเขต): สิ่งที่ทำเป็นภาษาไทย`
   - `feat(search): ค้นหาอัตโนมัติเมื่อพิมพ์ หน่วง 300 ms`
   - `fix(counter): กันยืมเล่มเดิมซ้ำ`
   - `docs(api): อธิบาย error ของ renewLoan`
   - ประเภท: `feat` `fix` `docs` `style` `refactor` `test` `chore`

commit บ่อยๆ ทีละเรื่องเล็กดีกว่าก้อนเดียวใหญ่

### B5. Push และเปิด Pull Request

1. กด **Publish Branch** / **Sync Changes** ในหน้า Source Control
2. ไอคอน GitHub ทางซ้าย → **Create Pull Request** (หรือบนเว็บ GitHub กดปุ่ม **Compare & pull request** ที่เด้งขึ้นมา)
3. ตรวจว่า **base = `main`** และ compare = branch ของเรา
4. ในรายละเอียดเขียน `Closes #เลข Issue` และติ๊กรายการตรวจในแบบฟอร์ม PR
5. GitHub จะขอให้ **เจ้าของไฟล์** รีวิวให้อัตโนมัติ (จาก `.github/CODEOWNERS`)
6. รอ CI **ตรวจโค้ด** ✓ เขียว และรอเจ้าของไฟล์ approve → merge

### B6. แก้ตามรีวิว

แก้ใน branch เดิม → commit → Sync อีกครั้ง PR จะอัปเดตเอง ไม่ต้องเปิดใหม่

### B7. ดึงงานล่าสุดของเพื่อนมารวม

ทำงานหลายวัน ให้รวม `main` เข้า branch เราเป็นระยะ
`Ctrl+Shift+P` → **Git: Merge Branch...** → เลือก `origin/main` (กด Sync หรือ Fetch ก่อน) · มี conflict ดูข้อ D

### B8. บันทึกการเรียนรู้

ทุกสัปดาห์เพิ่มบันทึกใน `docs/learning-log/<ป้าย>.md` รูปแบบดู [learning-log/README.md](learning-log/README.md)

---

## ส่วน C: ก่อนขอรีวิว

1. ทดสอบในโหมดจำลองแล้ว และ Console ไม่มี error สีแดง
2. ข้อความบนหน้าจอเป็นภาษาไทยทั้งหมด และใช้ `escapeHtml()` ก่อนใส่ข้อความจาก API ลง `innerHTML`
3. (ถ้ามี Node.js) ตรวจ syntax ไฟล์ที่แก้ เช่น `node --check js/search.js` ต้องไม่ขึ้นอะไร
   ไฟล์ `.gs` ตรวจด้วยการบันทึกในโปรเจกต์ Apps Script DEV ถ้าผิดจะขึ้นแถบสีแดง
4. ลบ `TODO(ป้าย)` ที่ทำเสร็จแล้ว และเขียนบันทึกการเรียนรู้แล้ว

---

## ส่วน D: ปัญหาที่พบบ่อย

| อาการ | สาเหตุ / วิธีแก้ |
| --- | --- |
| Clone หรือ push ขึ้น `Repository not found` หรือ `403` | ยังไม่ได้ Accept invitation (หรือคำเชิญหมดอายุ) หรือล็อกอินบัญชีผิด → ข้อ A2 |
| `Please tell me who you are` ตอน commit | ยังไม่ได้ทำข้อ A3 |
| push ขึ้น `rejected ... fetch first` | มีคนส่งงานเข้า branch เดียวกันก่อน → กด **Sync** แล้ว push ใหม่ |
| ไฟล์ขึ้น **Merge Conflict** | เปิดไฟล์ เลือก Accept Current / Incoming / Both ทีละจุด ไม่แน่ใจให้ **ถามเจ้าของไฟล์ก่อน** ห้ามลบงานเพื่อน → commit |
| `status.html` ว่าง หรือขึ้น error | เปิดแบบ `file://` อยู่ → เปิดด้วย Live Server (ข้อ A6) |
| ล็อกอินไม่ได้ในเครื่อง | ใช้บัญชี `test_` รหัส `test1234` · ดู Console (`F12`) ว่ามี error ไหม |
| `warning: LF will be replaced by CRLF` | คำเตือนปกติบน Windows ไม่ใช่ error |
| CI ขึ้น ❌ ใน PR | กด **Details** อ่านข้อความ แก้ใน branch เดิมแล้ว push ใหม่ |
| PR merge ไม่ได้ ขึ้น review required | รอเจ้าของไฟล์ approve หรือทักเขาใน PR |
| เผลอแก้บน `main` แล้ว | **อย่า push** → Create new branch จากตรงนั้น แล้ว push branch ใหม่แทน · ถามเกอร์ถ้าไม่แน่ใจ |
| commit ข้อมูลจริงหรือรหัสผ่านไปแล้ว | **หยุดและแจ้งครูหรือเกอร์ทันที** อย่าลบเองด้วย force push |

---

## ส่วน E: ลาหรือรับช่วงงานเพื่อน

- **ก่อนลา**: push งานที่ค้างไว้ (commit ขึ้นต้น `wip:` ได้) และเขียนใน Issue ว่าทำถึงไหน เหลืออะไร ติดอะไร
- **รับช่วงงาน**: คอมเมนต์ใน Issue บอกเจ้าของงานและแชม → มุมซ้ายล่างเลือก branch ของเพื่อน (`origin/feature/...`) → ทำต่อโดยเพิ่ม commit ต่อท้าย ห้ามเขียนทับประวัติ
- นั่งทำด้วยกัน ใส่ `Co-authored-by:` ท้าย commit ตาม [CONTRIBUTING.md](../CONTRIBUTING.md) ข้อ 3

## ส่วน F: ข้อห้าม

- ห้าม push ตรงเข้า `main` · ห้าม `git push --force`
- ห้ามมีข้อมูลจริงของนักเรียน รหัสผ่าน token หรือไฟล์ Excel (ยกเว้นชื่อมี `_FAKE`) ใน repo เพราะ repo เป็น public
- ห้ามแชร์บัญชี GitHub หรือ token ให้เพื่อน
- ไฟล์ส่วนกลาง (`js/config.js` `js/api.js` `js/common.js` `js/mock.js` `gas/Code.gs` `gas/Db.gs` `gas/Setup.gs` `docs/api.md`) แก้ได้เมื่อเปิด Issue ป้าย `contract` และครูหรือเฟิร์สเห็นด้วยแล้ว
