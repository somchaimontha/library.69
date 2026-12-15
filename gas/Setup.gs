/**
 * ไฟล์: gas/Setup.gs
 * ส่วนกลาง · ผู้ดูแล: ครู, ลี (เพิ่มคอลัมน์ได้เมื่อเปิด Issue ป้าย contract และแก้ docs/data-dictionary.md ด้วย)
 *
 * เรียกใช้ setupSheets() จากหน้า Apps Script ครั้งแรก (และรันซ้ำได้ ข้อมูลเดิมไม่หาย)
 * ถ้าสคริปต์นี้ไม่ได้สร้างจากเมนูของ Google Sheet ระบบจะสร้าง Sheet ใหม่ให้และจำ ID ไว้
 */

const SCHEMA = {
  Settings:     ['key', 'value', 'note'],
  Students:     ['student_code', 'prefix', 'first_name_th', 'last_name_th', 'nickname', 'gender', 'level', 'class_group',
                 'field_type', 'major', 'program', 'student_status', 'entry_year', 'phone', 'email', 'import_batch_id', 'imported_at'],
  Users:        ['user_id', 'username', 'role', 'ref_code', 'display_name', 'password_hash', 'salt', 'must_change_password',
                 'is_active', 'created_at', 'last_login'],
  Categories:   ['category_id', 'name_th', 'sort_order'],
  Books:        ['book_id', 'isbn', 'title', 'author', 'publisher', 'pub_year', 'category_id', 'call_number', 'shelf',
                 'total_copies', 'available_copies', 'cover_file_id', 'is_active', 'created_at', 'updated_at'],
  Transactions: ['transaction_id', 'user_id', 'book_id', 'borrow_date', 'due_date', 'return_date', 'status',
                 'fine_amount', 'fine_paid', 'handled_by'],
  ImportLog:    ['batch_id', 'imported_at', 'by_user', 'file_name', 'rows_total', 'rows_added', 'rows_updated', 'rows_skipped', 'note'],
  AuditLog:     ['ts', 'user_id', 'action', 'target', 'detail']
};

const DEFAULT_SETTINGS = [
  ['LOAN_DAYS', '7', 'จำนวนวันยืม'],
  ['MAX_BOOKS', '3', 'ยืมได้สูงสุดต่อคน'],
  ['FINE_PER_DAY', '5', 'ค่าปรับต่อวัน (บาท)'],
  ['FINE_MAX', '0', 'ค่าปรับสูงสุดต่อเล่ม 0 = ไม่จำกัด'],
  ['ALLOWED_STATUS', 'กำลังศึกษา', 'สถานะนักเรียนที่ยืมได้ คั่นด้วย ,'],
  ['SKIP_WEEKEND', 'TRUE', 'เลื่อนวันครบกำหนดที่ตรงเสาร์-อาทิตย์'],
  ['HOLIDAYS', '', 'วันหยุด yyyy-MM-dd คั่นด้วย ,'],
  ['TERM_START', '', 'วันเปิดภาคเรียน yyyy-MM-dd'],
  ['COVER_FOLDER_ID', '', 'ID โฟลเดอร์รูปปกใน Google Drive']
];

function setupSheets() {
  let ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  if (!ss && props.getProperty('SPREADSHEET_ID')) ss = SpreadsheetApp.openById(props.getProperty('SPREADSHEET_ID'));
  if (!ss) {
    ss = SpreadsheetApp.create('library-DEV (ฐานข้อมูลระบบห้องสมุด)');
    props.setProperty('SPREADSHEET_ID', ss.getId());
    Logger.log('สร้าง Google Sheet ใหม่: ' + ss.getUrl());
  }
  Object.keys(SCHEMA).forEach(name => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, SCHEMA[name].length).setValues([SCHEMA[name]]).setFontWeight('bold');
      sh.setFrozenRows(1);
      Logger.log('สร้างแท็บ ' + name);
    } else {
      // เพิ่มคอลัมน์ใหม่ต่อท้ายถ้า SCHEMA มีแต่ Sheet ยังไม่มี (ไม่ลบหรือย้ายของเดิม)
      const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
      SCHEMA[name].filter(c => head.indexOf(c) < 0).forEach(c => {
        sh.getRange(1, sh.getLastColumn() + 1).setValue(c).setFontWeight('bold');
        Logger.log('เพิ่มคอลัมน์ ' + c + ' ในแท็บ ' + name);
      });
    }
  });
  DEFAULT_SETTINGS.forEach(([k, v, note]) => {
    if (!findOne('Settings', 'key', k)) appendObject('Settings', { key: k, value: v, note: note });
  });
  if (props.getProperty('AUTH_STUB') === null) props.setProperty('AUTH_STUB', 'TRUE');
  Logger.log('ติดตั้งเสร็จ · ล็อกอินชั่วคราว (จนกว่าไอซ์จะทำ Auth.gs เสร็จ): test_admin / test_lib / test_student รหัส test1234');
}

/** ใส่ข้อมูลตัวอย่างลง Sheet DEV (ข้อมูลปลอมเท่านั้น) */
function seedDemoData() {
  if (getRows('Categories').length === 0) {
    ['คอมพิวเตอร์และเทคโนโลยี', 'ช่างอุตสาหกรรม', 'บริหารธุรกิจและบัญชี', 'ภาษาและการสื่อสาร', 'ทั่วไป']
      .forEach((n, i) => appendObject('Categories', { category_id: nextId('CAT'), name_th: n, sort_order: i + 1 }));
  }
  if (getRows('Books').length === 0) {
    const now = new Date().toISOString();
    appendObject('Books', {
      book_id: nextId('BK'), isbn: '', title: 'คอมพิวเตอร์เบื้องต้น (หนังสือจำลอง)', author: 'ผู้แต่งสมมติ', publisher: 'สำนักพิมพ์สมมติ',
      pub_year: 2023, category_id: 'CAT-01', call_number: 'QA76 ก11', shelf: 'ชั้น 1', total_copies: 3, available_copies: 3,
      cover_file_id: '', is_active: true, created_at: now, updated_at: now
    });
    // TODO(lee): เพิ่มหนังสือจำลองให้ครบ 20 เล่ม กระจายทุกหมวดหมู่ (ดูตัวอย่างใน js/mock.js)
  }
  Logger.log('ใส่ข้อมูลตัวอย่างแล้ว');
}
