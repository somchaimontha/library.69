# ระบบห้องสมุด วิทยาลัยการอาชีพแม่สะเรียง

โปรเจกต์ของรายวิชา **การพัฒนาระบบร่วมกันด้วยแพลตฟอร์ม** · ทั้งทีมพัฒนาระบบเดียวกันใน repo นี้
ครูวางโครงไว้ให้แล้ว ระบบเปิดดูได้ทันทีด้วยข้อมูลจำลอง แต่ละคนเติมส่วนที่รับผิดชอบ และช่วยส่วนของเพื่อนได้

```text
 เบราว์เซอร์ (GitHub Pages)                 Google Apps Script                Google Sheets / Drive
+---------------------------+  POST JSON  +-------------------------+     +----------------------+
| *.html + js/*.js          | ----------> | gas/Code.gs  (router)   | --> | Users  Students      |
| js/api.js ── ถ้ายังไม่มี   |             |  ├ Auth.gs    ไอซ์       |     | Books  Categories    |
|   API_URL ใช้ js/mock.js  | <---------- |  ├ Books.gs   ลี         |     | Transactions         |
|   (ข้อมูลจำลองในเครื่อง)   |  {ok,data}  |  ├ Loans.gs   เต         |     | Settings  AuditLog   |
+---------------------------+             |  ├ Fines/Covers/Dashboard |     | ImportLog            |
                                          |  │            วิทย์       |     | (Drive: รูปปก)        |
                                          |  └ Db.gs / Setup.gs ส่วนกลาง|   +----------------------+
                                          +-------------------------+
```

## เริ่มใช้ใน 1 นาที

1. เปิดเว็บของทีม: `https://<ชื่อบัญชี>.github.io/<ชื่อ repo>/login.html`
2. ล็อกอินด้วยบัญชีจำลอง `test_admin` · `test_lib` · `test_student` รหัสผ่าน `test1234`
3. ทุกหน้ามีกล่องเส้นประสีส้ม **TODO** บอกว่ายังเหลืองานอะไร และเป็นของใคร
4. ดูงานที่เหลือของทุกคนที่ `status.html`

## ใครทำอะไร

ชื่อในวงเล็บคือ "ชื่อป้าย" ที่ใช้ใน `TODO(ชื่อป้าย)` และในชื่อ branch

| โมดูล | ไฟล์ | เจ้าของหลัก | ทำคู่กับ |
| --- | --- | --- | --- |
| ส่วนกลางหน้าเว็บ | `js/config.js` `js/api.js` `js/mock.js` `js/common.js` | ครู | ปาย, เต |
| ส่วนกลางหลังบ้าน | `gas/Code.gs` `gas/Db.gs` `gas/Setup.gs` | ครู | เต, ลี |
| ล็อกอินและสิทธิ์ | `gas/Auth.gs` | ไอซ์ (ice) | ปาย |
| หน้าเข้าสู่ระบบ | `login.html` `js/login.js` | ปาย (pai) | ไอซ์ |
| คลังหนังสือ (GAS) | `gas/Books.gs` | ลี (lee) | ออนิว |
| ค้นหาและจัดการหนังสือ | `index.html` `books.html` `js/search.js` `js/books.js` `js/cover.js` | ออนิว (onew) | ลี, วิทย์ |
| นำเข้าข้อมูลนักเรียน | `js/importParser.js` `gas/Import.gs` | ลี (lee) | ไอซ์, ใบตอง |
| หน้านำเข้าและตั้งค่า | `import.html` `settings.html` `js/import.js` `js/settings.js` | ใบตอง (baitong) | ลี, ไอซ์ |
| ยืม-คืน (GAS) | `gas/Loans.gs` | เต (te) | เฟิร์ส, วิทย์ |
| เคาน์เตอร์และรายการของฉัน | `counter.html` `my-loans.html` `js/counter.js` `js/my-loans.js` | ปาย (pai) | เต |
| ค่าปรับ รูปปก Dashboard (GAS) | `gas/Fines.gs` `gas/Covers.gs` `gas/Dashboard.gs` | วิทย์ (wit) | เต, ใบตอง |
| หน้าตาและ Dashboard | `css/style.css` `styleguide.html` `dashboard.html` `js/dashboard.js` | ใบตอง (baitong) | วิทย์ |
| วิเคราะห์ระบบและกติกา | `docs/rules.md` `docs/data-dictionary.md` | เฟิร์ส (first) | เต |
| เอกสาร | `docs/api.md` `docs/manual.md` | นาน่า (nana) | ทุกคน |
| การทดสอบ | `docs/test-cases.md` | ขวัญ (kwan) | นาน่า |
| บริหารโครงการ | `docs/project.md` บอร์ด Issue | แชม (cham) | – |
| GitHub และการ deploy | `README.md` `CONTRIBUTING.md` `.github/` | เกอร์ (ger) | – |

ทีมมีคนน้อยกว่านี้ได้ ให้คนหนึ่งรับหลายป้าย แล้วแก้ `js/team.js` และ `.github/CODEOWNERS` ให้ตรง

**ทีมปีนี้ 11 คน:** เฟิร์สรับทั้งป้าย `first` และ `kwan` (วิเคราะห์ระบบ + ทดสอบ) · ป้าย `te` (เต) คือ **ปอ** · ป้าย `cham` (แชม) คือ **แซม** · ชื่อ GitHub ของทุกคนอยู่ใน `js/team.js` · แผนรายสัปดาห์อยู่ใน [docs/project.md](docs/project.md)

## กติกาสั้นๆ

- **ทำส่วนของตัวเองให้เสร็จก่อน แล้วช่วยส่วนอื่นได้** ทุกไฟล์แก้ได้ทุกคนผ่าน Pull Request · GitHub จะขอให้เจ้าของไฟล์รีวิวอัตโนมัติ
- ห้าม push เข้า `main` ตรง · 1 Issue = 1 branch = 1 Pull Request
- ไฟล์ **ส่วนกลาง** แก้ได้เมื่อเปิด Issue ป้าย `contract` และครูหรือเฟิร์สเห็นด้วยแล้ว
- รูปแบบ API ทุกตัวอยู่ใน `docs/api.md` ฝั่งหน้าเว็บและฝั่ง GAS ต้องตรงกันทุกตัวอักษร
- **ห้ามมีข้อมูลนักเรียนจริง รหัสผ่าน หรือ token ใน repo นี้** (repo เป็น public และเว็บเปิดให้ทุกคนอ่านไฟล์ได้)

นักเรียนเริ่มที่ [docs/student-setup.md](docs/student-setup.md) (ติดตั้ง VS Code, Git, clone) · ขั้นตอนละเอียดอยู่ใน [CONTRIBUTING.md](CONTRIBUTING.md) · ครูตั้งค่าครั้งแรกตาม [docs/teacher-setup.md](docs/teacher-setup.md)

เอกสารข้อกำหนดชุดเดิม (MSC Smart Library: สเปก ฐานข้อมูล แผนงาน) ย้ายไปไว้ที่ [spec/](spec/README.md) ใช้อ้างอิงได้ แต่โค้ดและกติกาที่ใช้จริงคือไฟล์ที่รากของ repo นี้

## โหมดการทำงาน

| โหมด | เมื่อไร | ข้อมูลอยู่ที่ |
| --- | --- | --- |
| จำลอง | `API_URL` ใน `js/config.js` ยังว่าง หรือเติม `?mock=1` ท้าย URL | `js/mock.js` ในเบราว์เซอร์ (ปิดแท็บแล้วเริ่มใหม่) |
| DEV | ใส่ URL ของ Apps Script ชุด DEV แล้ว | Google Sheet `library-DEV` ข้อมูลปลอม |
| PROD | สัปดาห์ที่ 8 เปลี่ยน `ENV` เป็น `PROD` | Google Sheet ข้อมูลจริง (ครูเป็นผู้ดูแล) |

ระหว่างที่ `Auth.gs` ยังไม่เสร็จ หลังบ้านใช้ "ล็อกอินชั่วคราว" ด้วยบัญชี test_ ชุดเดียวกัน และปิดเองอัตโนมัติในชุด PROD
