// สร้าง MSC_Master_Development_Specification.md จากเอกสารใน docs/ (docs/ เป็นต้นฉบับ ห้ามแก้ไฟล์รวมด้วยมือ)
// ใช้: node scripts/build-master.mjs          → เขียนไฟล์รวมใหม่
//      node scripts/build-master.mjs --check  → ตรวจว่าไฟล์รวมตรงกับ docs/ (ใช้ใน CI)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);
const OUTPUT = 'MSC_Master_Development_Specification.md';
const TITLE = '# MSC Smart Library — Master Handoff';
const BANNER = '<!-- ไฟล์นี้สร้างอัตโนมัติจาก docs/ ด้วย `node scripts/build-master.mjs` — แก้ที่ docs/ แทน -->';

// ลำดับบทในไฟล์รวม; เอกสารใหม่ต้องเพิ่มที่นี่
export const SECTIONS = [
  'docs/MASTER_SPECIFICATION.md',
  'docs/SYSTEM_ARCHITECTURE.md',
  'docs/DATABASE_SCHEMA.md',
  'docs/API_CONTRACT.md',
  'docs/PERFORMANCE_STANDARD.md',
  'docs/FILE_STORAGE_POLICY.md',
  'docs/SECURITY_POLICY.md',
  'docs/ADMIN_SECURITY.md',
  'docs/DESIGN_SYSTEM.md',
  'docs/PROJECT_ROADMAP.md',
  'docs/WORK_BREAKDOWN.md',
  'docs/STUDENT_GUIDE.md',
  'docs/DEPLOYMENT.md',
  'docs/TEST_PLAN.md',
  'docs/USER_MANUAL.md',
  'CONTRIBUTING.md',
];

const read = path => fs.readFileSync(new URL(path, root), 'utf8').replace(/\r\n/g, '\n').trim();

export function buildMaster() {
  const body = SECTIONS.map(read).join('\n\n---\n\n');
  return `${TITLE}\n${BANNER}\n\n${body}\n`;
}

// ทำงานเฉพาะเมื่อรันไฟล์นี้โดยตรง (ไม่ใช่ตอน import จาก validate.mjs)
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const expected = buildMaster();
  const outUrl = new URL(OUTPUT, root);
  if (process.argv.includes('--check')) {
    const actual = fs.existsSync(outUrl) ? fs.readFileSync(outUrl, 'utf8').replace(/\r\n/g, '\n') : '';
    if (actual !== expected) {
      console.error(`${OUTPUT} ไม่ตรงกับ docs/ — รัน: node scripts/build-master.mjs`);
      process.exit(1);
    }
    console.log(`${OUTPUT} ตรงกับ docs/ (${SECTIONS.length} บท)`);
  } else {
    fs.writeFileSync(outUrl, expected);
    console.log(`เขียน ${OUTPUT} จาก ${SECTIONS.length} บท`);
  }
}
