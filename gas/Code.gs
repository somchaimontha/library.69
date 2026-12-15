/**
 * ไฟล์: gas/Code.gs
 * ส่วนกลาง · ผู้ดูแล: ครู, เต (เพิ่ม action ใหม่ได้ เปลี่ยนรูปแบบคำขอ/คำตอบต้องเปิด Issue ป้าย contract)
 *
 * ประตูทางเข้าของ API ทั้งหมด หน้าเว็บส่ง POST มาที่นี่ แล้วส่งต่อไปยังฟังก์ชันในไฟล์ของแต่ละคน
 *   คำขอ:    {"action": "searchBooks", "token": "...", "data": {...}}
 *   สำเร็จ:  {"ok": true, "data": ...}
 *   ล้มเหลว: {"ok": false, "code": "E_...", "error": "ข้อความภาษาไทย"}
 *
 * วิธีเพิ่ม action ใหม่: เพิ่ม 1 บรรทัดใน actions_() แล้วเขียนฟังก์ชันในไฟล์ของตัวเอง
 * ฟังก์ชันทุกตัวมีรูปแบบเดียวกัน: function ชื่อ(session, data, token) { return {...}; }
 *   session = { user_id, username, role } ของผู้ที่เรียก (null ถ้า action ไม่ต้องล็อกอิน)
 */

const ALL = ['student', 'librarian', 'admin'];
const STAFF = ['librarian', 'admin'];
const ADMIN = ['admin'];

// สร้างตารางในฟังก์ชัน (ไม่ใช่ตัวแปรระดับไฟล์) เพราะ Apps Script โหลดไฟล์ทีละไฟล์
// ถ้าอ้างฟังก์ชันจากไฟล์อื่นตั้งแต่ตอนโหลด อาจเจอ ReferenceError
function actions_() {
  return {
    //  action           สิทธิ์    ฟังก์ชัน          เจ้าของ   เขียนข้อมูล
    ping:            { roles: null,  fn: ping,           owner: 'teacher' },
    listActions:     { roles: null,  fn: listActions,    owner: 'teacher' },
    // Auth.gs (ไอซ์)
    login:           { roles: null,  fn: login,          owner: 'ice', write: true },
    logout:          { roles: null,  fn: logout,         owner: 'ice' },
    me:              { roles: ALL,   fn: me,             owner: 'ice' },
    changePassword:  { roles: ALL,   fn: changePassword, owner: 'ice', write: true },
    resetPassword:   { roles: STAFF, fn: resetPassword,  owner: 'ice', write: true },
    getSettings:     { roles: ADMIN, fn: getSettings,    owner: 'ice' },
    saveSettings:    { roles: ADMIN, fn: saveSettings,   owner: 'ice', write: true },
    // Books.gs (ลี)
    listCategories:  { roles: ALL,   fn: listCategories, owner: 'lee' },
    searchBooks:     { roles: ALL,   fn: searchBooks,    owner: 'lee' },
    getBook:         { roles: ALL,   fn: getBook,        owner: 'lee' },
    saveBook:        { roles: STAFF, fn: saveBook,       owner: 'lee', write: true },
    deactivateBook:  { roles: STAFF, fn: deactivateBook, owner: 'lee', write: true },
    // Import.gs (ลี + ไอซ์)
    importStudents:  { roles: ADMIN, fn: importStudents, owner: 'lee', write: true },
    // Loans.gs (เต)
    findMember:      { roles: STAFF, fn: findMember,     owner: 'te' },
    borrow:          { roles: STAFF, fn: borrow,         owner: 'te', write: true },
    returnBook:      { roles: STAFF, fn: returnBook,     owner: 'te', write: true },
    listLoans:       { roles: STAFF, fn: listLoans,      owner: 'te' },
    myLoans:         { roles: ['student'], fn: myLoans,  owner: 'te' },
    // Fines.gs, Covers.gs, Dashboard.gs (วิทย์)
    payFine:         { roles: STAFF, fn: payFine,        owner: 'wit', write: true },
    uploadCover:     { roles: STAFF, fn: uploadCover,    owner: 'wit', write: true },
    getDashboard:    { roles: STAFF, fn: getDashboard,   owner: 'wit' }
  };
}

const ERRORS = {
  E_NO_TOKEN: 'กรุณาเข้าสู่ระบบ',
  E_SESSION_EXPIRED: 'หมดเวลาการใช้งาน กรุณาเข้าสู่ระบบใหม่',
  E_FORBIDDEN: 'คุณไม่มีสิทธิ์ใช้งานส่วนนี้',
  E_LOGIN_FAILED: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',
  E_LOCKED: 'บัญชีถูกล็อกชั่วคราว กรุณาลองใหม่ใน 15 นาที',
  E_INACTIVE: 'บัญชีนี้ถูกปิดการใช้งาน',
  E_VALIDATION: 'ข้อมูลไม่ถูกต้อง',
  E_NOT_FOUND: 'ไม่พบข้อมูล',
  E_BORROW_LIMIT: 'ยืมครบจำนวนสูงสุดแล้ว',
  E_HAS_OVERDUE: 'มีหนังสือเกินกำหนดค้างอยู่',
  E_NO_COPY: 'หนังสือเล่มนี้ไม่มีเล่มว่าง',
  E_STATUS: 'สถานะนักเรียนไม่สามารถยืมได้',
  E_BUSY: 'ระบบกำลังทำรายการอื่น กรุณาลองใหม่อีกครั้ง',
  E_NOT_IMPLEMENTED: 'ส่วนนี้ยังไม่ได้พัฒนา',
  E_SERVER: 'เกิดข้อผิดพลาดในระบบ กรุณาแจ้งผู้ดูแล'
};

/** สร้าง error ตามตาราง ERRORS · appError('E_NOT_FOUND', 'หนังสือ BK-000001') → "ไม่พบข้อมูล: หนังสือ BK-000001" */
function appError(code, detail) {
  const e = new Error((ERRORS[code] || code) + (detail ? ': ' + detail : ''));
  e.appCode = ERRORS[code] ? code : 'E_SERVER';
  return e;
}

/** ใช้ในฟังก์ชันที่ยังไม่ได้เขียน · หน้า status.html จะแสดงว่า action นั้น "ยังไม่ได้พัฒนา" */
function notImplemented_(action, owner) {
  throw appError('E_NOT_IMPLEMENTED', action + ' (ผู้รับผิดชอบ: ' + owner + ')');
}

function doPost(e) {
  let out;
  let lock = null;
  try {
    let req;
    try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
    catch (x) { throw appError('E_VALIDATION', 'รูปแบบคำขอ'); }
    const table = actions_();
    const action = String(req.action || '');
    const route = Object.prototype.hasOwnProperty.call(table, action) ? table[action] : null;
    if (!route) throw appError('E_VALIDATION', 'ไม่รู้จัก action ' + action);
    if (route.write) {
      lock = LockService.getScriptLock();
      if (!lock.tryLock(10000)) { lock = null; throw appError('E_BUSY'); }
    }
    const token = String(req.token || '');
    const session = route.roles ? requireRole(token, route.roles) : null;   // requireRole อยู่ใน Auth.gs
    const data = req.data && typeof req.data === 'object' ? req.data : {};
    const result = route.fn(session, data, token);
    out = { ok: true, data: result === undefined ? null : result };
  } catch (err) {
    if (err && err.appCode) out = { ok: false, code: err.appCode, error: err.message };
    else {
      console.error(err && err.stack ? err.stack : String(err));          // ห้าม log ข้อมูลที่ส่งมา
      out = { ok: false, code: 'E_SERVER', error: ERRORS.E_SERVER };
    }
  } finally {
    if (lock) { try { lock.releaseLock(); } catch (x) { /* ignore */ } }
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, data: 'library api พร้อมใช้งาน' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function ping() {
  return { server_time: Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss'), mode: authStubOn_() ? 'stub-auth' : 'live' };
}

/** ใช้ในหน้า status.html: บอกว่า action ไหนมีโค้ดจริงแล้ว */
function listActions() {
  const table = actions_();
  return Object.keys(table).map(name => ({
    action: name,
    owner: table[name].owner,
    roles: table[name].roles,
    implemented: !/notImplemented_\(/.test(String(table[name].fn))
  }));
}
