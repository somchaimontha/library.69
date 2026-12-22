/**
 * ไฟล์: js/team.js
 * ส่วนกลาง · ผู้ดูแล: ครู, แชม
 *
 * รายชื่อทีมและโมดูลที่แต่ละคนรับผิดชอบ ใช้ในหน้า status.html
 * ครูกรอกชื่อผู้ใช้ GitHub ในช่อง github (ต้องตรงกับไฟล์ .github/CODEOWNERS)
 * ถ้านักเรียนน้อยกว่า 12 คน ให้คนหนึ่งรับหลาย key ได้ โดยใส่ชื่อเดียวกันซ้ำ
 *
 * ทีมปีนี้ 11 คน: เฟิร์ส+ขวัญ เป็นคนเดียวกัน · ป้าย te ชื่อเล่น ปอ · ป้าย cham ชื่อเล่น แซม
 * (key และป้าย TODO ยังเป็นชื่อเดิม · first กับ kwan ใส่ github ชื่อเดียวกัน)
 */
const TEAM = [
  { key: 'cham',    name: 'แซม',   role: 'Project Manager', github: 'chinonangsawhinm-cmd' },
  { key: 'ger',     name: 'เกอร์',  role: 'GitHub Master', github: 'Tigercub12' },
  { key: 'first',   name: 'เฟิร์ส', role: 'System Analyst (คนเดียวกับขวัญ)', github: 'wrwathnkxt-creator' },
  { key: 'lee',     name: 'ลี',    role: 'Data Engineer',     github: 'leenannapatj05-lgtm' },
  { key: 'ice',     name: 'ไอซ์',   role: 'Auth & Security',   github: 'lce15250919-create' },
  { key: 'pai',     name: 'ปาย',   role: 'Frontend',          github: 'pairatchanee28-cyber' },
  { key: 'onew',    name: 'ออนิว', role: 'Frontend',          github: 'newr2839-cmd' },
  { key: 'te',      name: 'ปอ',    role: 'Backend (ป้าย te)',           github: 'pallruos-code' },
  { key: 'wit',     name: 'วิทย์',  role: 'Backend',           github: 'daychi2000-del' },
  { key: 'baitong', name: 'ใบตอง', role: 'UX/UI + หน้านำเข้าและตั้งค่า', github: 'tpakdeesai-hash' },
  { key: 'nana',    name: 'นาน่า', role: 'Technical Writer',  github: 'kartthidawachrkulchr-hue' },
  { key: 'kwan',    name: 'ขวัญ',  role: 'QA Tester (คนเดียวกับเฟิร์ส)', github: 'wrwathnkxt-creator' }
];

// โมดูล = กลุ่มไฟล์ที่มีเจ้าของหลัก 1 คน · helpers = คนที่ทำงานคู่กัน
const MODULES = [
  { name: 'ส่วนกลางหน้าเว็บ',        owner: 'teacher', helpers: ['pai', 'te'],     files: ['js/config.js', 'js/api.js', 'js/mock.js', 'js/common.js', 'js/team.js'] },
  { name: 'ส่วนกลางหลังบ้าน',        owner: 'teacher', helpers: ['te', 'lee'],     files: ['gas/Code.gs', 'gas/Db.gs', 'gas/Setup.gs'] },
  { name: 'ล็อกอินและสิทธิ์ (GAS)',    owner: 'ice',     helpers: ['pai'],           files: ['gas/Auth.gs'] },
  { name: 'หน้าเข้าสู่ระบบ',          owner: 'pai',     helpers: ['ice'],           files: ['login.html', 'js/login.js'] },
  { name: 'คลังหนังสือ (GAS)',        owner: 'lee',     helpers: ['onew'],          files: ['gas/Books.gs'] },
  { name: 'ค้นหาและจัดการหนังสือ',    owner: 'onew',    helpers: ['lee', 'wit'],    files: ['index.html', 'js/search.js', 'books.html', 'js/books.js', 'js/cover.js'] },
  { name: 'นำเข้าข้อมูลนักเรียน',      owner: 'lee',     helpers: ['ice', 'baitong'], files: ['js/importParser.js', 'gas/Import.gs'] },
  { name: 'หน้านำเข้าและตั้งค่า',      owner: 'baitong', helpers: ['lee', 'ice'],    files: ['import.html', 'js/import.js', 'settings.html', 'js/settings.js'] },
  { name: 'ยืม-คืน (GAS)',            owner: 'te',      helpers: ['first', 'wit'],  files: ['gas/Loans.gs'] },
  { name: 'เคาน์เตอร์และรายการของฉัน', owner: 'pai',     helpers: ['te'],            files: ['counter.html', 'js/counter.js', 'my-loans.html', 'js/my-loans.js'] },
  { name: 'ค่าปรับ รูปปก Dashboard (GAS)', owner: 'wit', helpers: ['te', 'baitong'], files: ['gas/Fines.gs', 'gas/Covers.gs', 'gas/Dashboard.gs'] },
  { name: 'หน้าตาและ Dashboard',      owner: 'baitong', helpers: ['wit'],           files: ['css/style.css', 'styleguide.html', 'dashboard.html', 'js/dashboard.js'] },
  { name: 'วิเคราะห์ระบบและกติกา',     owner: 'first',   helpers: ['te'],            files: ['docs/rules.md', 'docs/data-dictionary.md'] },
  { name: 'เอกสาร',                  owner: 'nana',    helpers: [],                files: ['docs/api.md', 'docs/manual.md'] },
  { name: 'การทดสอบ',               owner: 'kwan',    helpers: ['nana'],          files: ['docs/test-cases.md'] },
  { name: 'บริหารโครงการ',           owner: 'cham',    helpers: [],                files: ['docs/project.md'] },
  { name: 'GitHub และการ deploy',    owner: 'ger',     helpers: [],                files: ['README.md', 'CONTRIBUTING.md', '.github/CODEOWNERS'] }
];
