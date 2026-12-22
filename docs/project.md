# บริหารโครงการ

ผู้รับผิดชอบหลัก: แชม · ใบงาน C1–C4

## ลิงก์ของทีม

| รายการ | ลิงก์ |
| --- | --- |
| เว็บของทีม (GitHub Pages) | https://somchaimontha.github.io/library.69/login.html |
| บอร์ดงาน (GitHub Projects) | |
| ความคืบหน้าจาก TODO | `status.html` บนเว็บของทีม |

## ทีม (11 คน · 12 ป้าย)

เฟิร์สรับป้าย `first` + `kwan` · ป้าย `te` = ปอ · ป้าย `cham` = แซม · ป้ายอื่น 1 คนต่อ 1 ป้าย
หน้านำเข้าและตั้งค่า (`import.html` `settings.html`) ย้ายจากออนิวไปให้ใบตอง เพื่อให้งานไม่กองที่คนเดียว

## แผน 8 สัปดาห์

เลขสัปดาห์ตรงกับที่เขียนไว้ที่หัวไฟล์แต่ละไฟล์ ใช้ทำ label `week-1` … `week-8` ให้ Issue บนบอร์ด

| สัปดาห์ | เป้าหมายของทีม | งานหลัก (ป้าย) | เสร็จเมื่อ |
| --- | --- | --- | --- |
| 1 | ทุกคนส่งงานผ่าน GitHub ได้ | ทุกคน: ติดตั้งตาม [student-setup.md](student-setup.md) · รับคำเชิญ · PR แรก = สร้าง `docs/learning-log/<ป้าย>.md` · ger: CODEOWNERS + กติกา branch main · cham: บอร์ด + Issue จาก TODO · first: เริ่ม `rules.md` | ทุกคนมี PR ที่ merge แล้ว 1 อัน · ruleset เปิดใช้ |
| 2 | หลังบ้าน DEV พร้อม | ครู + ger: Apps Script ชุด DEV ใส่ `API_URL.DEV` · first: `rules.md` `data-dictionary.md` · baitong: `style.css` `styleguide.html` · nana: เริ่ม `api.md` | `status.html` ส่วนหลังบ้านแสดงทุก action |
| 3 | ล็อกอินจริง | ice: `Auth.gs` (ถึงสัปดาห์ 5) · pai: `login.html` `login.js` · kwan: เขียน test case ของล็อกอิน | ล็อกอินบน DEV ด้วยบัญชีใน Sheet ได้ |
| 4 | นำเข้านักเรียน | lee: `importParser.js` `Import.gs` · baitong: `import.html` `import.js` · ice: สร้างบัญชีจากการนำเข้า | นำเข้าไฟล์ `_FAKE.xlsx` ได้ครบ และพิมพ์สลิปได้ |
| 5 | คลังหนังสือ | lee: `Books.gs` · onew: `index.html` `books.html` `search.js` `books.js` `cover.js` · wit: `Covers.gs` เริ่ม `Fines.gs` · ice: `AUTH_STUB = FALSE` · cham: **ทบทวนความเสี่ยงกลางทาง** | ค้นหา เพิ่ม แก้หนังสือ และอัปโหลดปกบน DEV ได้ |
| 6 | ยืม-คืน | te: `Loans.gs` (ถึงสัปดาห์ 7) · pai: `counter.html` `counter.js` · first: ตรวจว่าตรงกับ `rules.md` | ยืมและคืนที่เคาน์เตอร์ได้ |
| 7 | ค่าปรับ Dashboard ตั้งค่า | wit: `Fines.gs` `Dashboard.gs` · baitong: `dashboard.html` `dashboard.js` `settings.html` `settings.js` · pai: `my-loans.html` · kwan: **ทดสอบทั้งระบบตาม `test-cases.md`** · nana: `manual.md` | ทุก test case ผ่าน หรือมี Issue `bug` ติดไว้ |
| 8 | ขึ้นระบบจริง | ทุกคน: แก้บั๊กจากสัปดาห์ 7 · ครู + ger: ชุด PROD (ข้อ G ใน [teacher-setup.md](teacher-setup.md)) · cham: **ทบทวนความเสี่ยงก่อนขึ้นจริง** · ทุกคน: นำเสนอ | `status.html` ไม่เหลือ TODO · เว็บใช้ PROD |

**กติกาเมื่องานช้า**
- งานใครยังไม่เสร็จเมื่อสิ้นสัปดาห์ ให้แจ้งใน stand-up และติดป้าย `help wanted` ที่ Issue
- คนที่งานของสัปดาห์นั้นเสร็จแล้ว หยิบ `help wanted` ไปช่วยตามข้อ 3 ใน [CONTRIBUTING.md](../CONTRIBUTING.md)
- ห้ามเลื่อนงานสัปดาห์ 6–7 ไปทำในสัปดาห์ 8 สัปดาห์สุดท้ายมีไว้แก้บั๊กและขึ้นระบบจริงเท่านั้น

## บันทึก stand-up

| วันที่ | ใครติดอะไร | ใครช่วย | ตัดสินใจอะไร |
| --- | --- | --- | --- |
| | | | |

<!-- TODO(cham): สร้างบอร์ด GitHub Projects และแตก Issue จาก TODO ทุกรายการใน status.html (prompt C1) -->
<!-- TODO(cham): ทบทวนความเสี่ยงสัปดาห์ที่ 5 และ 8 (prompt C3) -->
