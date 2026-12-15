/**
 * ไฟล์: gas/Db.gs
 * ส่วนกลาง · ผู้ดูแล: ครู, ลี (เพิ่มฟังก์ชันได้ ห้ามเปลี่ยนชื่อหรือพารามิเตอร์ของฟังก์ชันเดิม)
 *
 * ตัวช่วยอ่าน/เขียน Google Sheets ทุกคนเรียกใช้ ห้ามเขียนโค้ดอ่าน Sheet เองซ้ำ
 *   getRows(sheet)                         อ่านทั้งแท็บเป็น array ของ object (มี _row = เลขแถวใน Sheet)
 *   findOne(sheet, field, value)           หาแถวแรกที่ตรง คืน object หรือ null
 *   appendObject(sheet, obj)               เพิ่มแถวใหม่ตามลำดับหัวคอลัมน์
 *   updateById(sheet, idField, id, changes) แก้เฉพาะฟิลด์ที่ส่งมา
 *   writeRows(sheet, rows)                 เขียนหลายแถวที่ได้จาก getRows กลับในครั้งเดียว (เร็วกว่าทีละแถว)
 *   nextId(prefix)                         รหัสถัดไป: BK-000001, U-000001, CAT-01, TX-20261103-0001, IMP-20261103-01
 *   getSetting(key)                        อ่านค่าจากแท็บ Settings
 *   safeCell(value)                        แปลงค่าให้ Sheets เก็บเป็นข้อความเสมอ (กันสูตรอันตราย และเลข 0 นำหน้าหาย)
 *   logAudit(userId, action, target, detail)
 *   todayBkk()                             วันนี้แบบ yyyy-MM-dd เวลาไทย
 *   isTrue(value)                          TRUE / true / "TRUE" → true
 */

function getSpreadsheet_() {
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw appError('E_SERVER', 'ยังไม่ได้ติดตั้งฐานข้อมูล ให้เรียกใช้ฟังก์ชัน setupSheets ก่อน');
  return SpreadsheetApp.openById(id);
}

function sheet_(name) {
  const sh = getSpreadsheet_().getSheetByName(name);
  if (!sh) throw appError('E_SERVER', 'ไม่พบแท็บ ' + name + ' ให้เรียกใช้ setupSheets');
  return sh;
}

function headers_(sh) {
  return sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
}

function getRows(sheetName) {
  const sh = sheet_(sheetName);
  const values = sh.getDataRange().getValues();
  const head = (values[0] || []).map(h => String(h).trim());
  const out = [];
  for (let i = 1; i < values.length; i++) {
    if (values[i].every(v => v === '' || v === null)) continue;
    const o = { _row: i + 1 };
    head.forEach((h, j) => { if (h) o[h] = values[i][j] instanceof Date ? Utilities.formatDate(values[i][j], 'Asia/Bangkok', 'yyyy-MM-dd') : values[i][j]; });
    out.push(o);
  }
  return out;
}

function findOne(sheetName, field, value) {
  return getRows(sheetName).find(r => String(r[field]) === String(value)) || null;
}

function safeCell(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'number' || typeof v === 'boolean' || v instanceof Date) return v;
  const s = String(v);
  return s === '' ? '' : "'" + s;          // ' นำหน้า = เก็บเป็นข้อความ ไม่กลายเป็นสูตร/ตัวเลข/วันที่
}

function appendObject(sheetName, obj) {
  const sh = sheet_(sheetName);
  const head = headers_(sh);
  const row = sh.getLastRow() + 1;
  sh.getRange(row, 1, 1, head.length).setValues([head.map(h => safeCell(obj[h]))]);
  return Object.assign({ _row: row }, obj);
}

function updateById(sheetName, idField, id, changes) {
  const row = findOne(sheetName, idField, id);
  if (!row) throw appError('E_NOT_FOUND', sheetName + ' ' + id);
  const sh = sheet_(sheetName);
  const head = headers_(sh);
  const merged = Object.assign({}, row, changes);
  sh.getRange(row._row, 1, 1, head.length).setValues([head.map(h => safeCell(merged[h]))]);
  return merged;
}

function writeRows(sheetName, rows) {
  if (!rows.length) return;
  const sh = sheet_(sheetName);
  const head = headers_(sh);
  rows.forEach(r => sh.getRange(r._row, 1, 1, head.length).setValues([head.map(h => safeCell(r[h]))]));
}

function nextId(prefix) {
  const today = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyyMMdd');
  const spec = {
    BK:  { sheet: 'Books',        field: 'book_id',        make: n => 'BK-' + pad_(n, 6) },
    U:   { sheet: 'Users',        field: 'user_id',        make: n => 'U-' + pad_(n, 6) },
    CAT: { sheet: 'Categories',   field: 'category_id',    make: n => 'CAT-' + pad_(n, 2) },
    TX:  { sheet: 'Transactions', field: 'transaction_id', make: n => 'TX-' + today + '-' + pad_(n, 4), daily: true },
    IMP: { sheet: 'ImportLog',    field: 'batch_id',       make: n => 'IMP-' + today + '-' + pad_(n, 2), daily: true }
  }[prefix];
  if (!spec) throw appError('E_SERVER', 'ไม่รู้จัก prefix ' + prefix);
  const head = spec.daily ? spec.make(0).slice(0, -spec.make(0).split('-').pop().length) : null;
  let max = 0;
  getRows(spec.sheet).forEach(r => {
    const id = String(r[spec.field] || '');
    if (spec.daily && id.indexOf(head) !== 0) return;
    const n = Number(id.split('-').pop());
    if (n > max) max = n;
  });
  return spec.make(max + 1);    // ผู้เรียกต้องถือ LockService อยู่ (action ที่มี write: true ถือให้อัตโนมัติ)
}

function pad_(n, len) { return String(n).padStart(len, '0'); }

function getSetting(key) {
  const row = findOne('Settings', 'key', key);
  return row ? String(row.value) : '';
}

function setSetting(key, value) {
  if (findOne('Settings', 'key', key)) updateById('Settings', 'key', key, { value: String(value) });
  else appendObject('Settings', { key: key, value: String(value), note: '' });
}

function logAudit(userId, action, target, detail) {
  appendObject('AuditLog', { ts: new Date().toISOString(), user_id: userId || '', action: action, target: target || '', detail: detail || '' });
}

function todayBkk() {
  return Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd');
}

function isTrue(v) {
  return v === true || String(v).toUpperCase() === 'TRUE';
}
