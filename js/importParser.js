/**
 * ไฟล์: js/importParser.js
 * ผู้รับผิดชอบหลัก: ลี · ใบงาน L4 · สัปดาห์ 4
 * ใช้โดย: js/import.js (ใบตอง) · ไม่มีโค้ดหน้าจอในไฟล์นี้
 *
 * parseStudentFile(arrayBuffer) → { rows, problems, summary }
 *   rows     = [{ student_code, prefix, first_name_th, ... }]  เฉพาะแถวที่ผ่าน
 *   problems = [{ row, student_code, reason, level: 'error' | 'warning' }]
 *   summary  = { total, valid, errors, warnings }
 *
 * กติกา: ใช้ไฟล์จากระบบทะเบียนตามที่ export มา ห้ามให้ผู้ใช้แก้ไฟล์ก่อน
 *        จับคู่คอลัมน์ด้วย "ชื่อหัวคอลัมน์" ไม่ใช่ลำดับ · ห้าม console.log ข้อมูลนักเรียน
 * สถานะ: ครูวางขั้นอ่านไฟล์และหาตำแหน่งคอลัมน์ไว้แล้ว ส่วนที่ยังต้องทำมีป้าย TODO(lee)
 */

const IMPORT_MAP = [
  { header: 'รหัสประจำตัว',  field: 'student_code',   occurrence: 1, required: true,  type: 'code' },
  { header: 'คำนำหน้าชื่อ',   field: 'prefix',         occurrence: 1, required: false, type: 'text' },
  { header: 'ชื่อ (ไทย)',     field: 'first_name_th',  occurrence: 1, required: true,  type: 'text' },
  { header: 'นามสกุล (ไทย)',  field: 'last_name_th',   occurrence: 1, required: true,  type: 'text' },
  { header: 'ชื่อเล่น',       field: 'nickname',       occurrence: 1, required: false, type: 'text' },
  { header: 'เพศ',           field: 'gender',         occurrence: 1, required: false, type: 'text' },
  { header: 'ระดับชั้น',      field: 'level',          occurrence: 1, required: false, type: 'text' },
  { header: 'กลุ่มเรียน',     field: 'class_group',    occurrence: 1, required: false, type: 'text' },  // TODO(lee): ตรวจกับไฟล์จริงแล้วเลือก 1 หรือ 2
  { header: 'ประเภทวิชา',    field: 'field_type',     occurrence: 1, required: false, type: 'text' },
  { header: 'สาขาวิชา',      field: 'major',          occurrence: 1, required: false, type: 'text' },  // TODO(lee): ตรวจกับไฟล์จริงแล้วเลือก 1 หรือ 2
  { header: 'สาขางาน',       field: 'program',        occurrence: 1, required: false, type: 'text' },  // TODO(lee): ตรวจกับไฟล์จริงแล้วเลือก 1 หรือ 2
  { header: 'สถานะนักเรียน',  field: 'student_status', occurrence: 1, required: true,  type: 'text' },
  { header: 'ปีที่เข้าเรียน',   field: 'entry_year',     occurrence: 1, required: false, type: 'year' },
  { header: 'โทรศัพท์',      field: 'phone',          occurrence: 1, required: false, type: 'code' },
  { header: 'อีเมล์',         field: 'email',          occurrence: 1, required: false, type: 'email' }
];

function parseStudentFile(arrayBuffer) {
  // 1) อ่านไฟล์เป็นตาราง (array ของแถว) ทุกค่าเป็นข้อความ เพื่อให้รหัสที่ขึ้นต้นด้วย 0 ไม่หาย
  const wb = XLSX.read(arrayBuffer, { type: 'array' });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const table = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
  const header = (table[0] || []).map(h => String(h).trim());
  const problems = [];

  // 2) หาตำแหน่งคอลัมน์จากชื่อหัวคอลัมน์ (คอลัมน์ชื่อซ้ำ: ตัวที่ 1 = indexOf, ตัวที่ 2 = lastIndexOf)
  const cols = {};
  IMPORT_MAP.forEach(m => {
    const idx = m.occurrence === 2 ? header.lastIndexOf(m.header) : header.indexOf(m.header);
    if (idx < 0 && m.required) problems.push({ row: 1, student_code: '', reason: 'ไม่พบคอลัมน์ "' + m.header + '"', level: 'error' });
    cols[m.field] = idx;
  });
  if (problems.length) return { rows: [], problems, summary: { total: 0, valid: 0, errors: problems.length, warnings: 0 } };

  // 3) แปลงแต่ละแถว
  const rows = [];
  let total = 0;
  for (let i = 1; i < table.length; i++) {
    const r = table[i];
    if (r.every(v => String(v).trim() === '')) continue;     // ข้ามแถวว่าง
    total++;
    const o = {};
    IMPORT_MAP.forEach(m => { o[m.field] = cols[m.field] >= 0 ? String(r[cols[m.field]] ?? '').trim() : ''; });

    // TODO(lee): ตรวจแต่ละแถวแล้วใส่ problems ตามนี้ (prompt L4)
    //   - error: ไม่มีรหัสประจำตัว / รหัสซ้ำกับแถวก่อนหน้าในไฟล์ / ไม่มีชื่อหรือนามสกุล
    //   - warning: อีเมลผิดรูปแบบ / คอลัมน์ชื่อซ้ำทั้ง 2 ตัวมีค่าไม่ตรงกัน
    //   - แปลงชนิด: year = ปี 4 หลัก · ช่องว่างซ้อนในชื่อให้เหลือช่องเดียว
    //   แถวที่มี error ห้ามใส่ใน rows
    rows.push(o);
  }
  return {
    rows, problems,
    summary: { total, valid: rows.length, errors: problems.filter(p => p.level === 'error').length, warnings: problems.filter(p => p.level === 'warning').length }
  };
}
