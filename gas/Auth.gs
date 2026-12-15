/**
 * ไฟล์: gas/Auth.gs
 * ผู้รับผิดชอบหลัก: ไอซ์ · ใบงาน I1, I2 · สัปดาห์ 3–5 (ทำคู่กับปายที่ทำหน้า Login)
 *
 * ตอนนี้ใช้ "ล็อกอินชั่วคราว" (AUTH_STUB) เพื่อให้ทุกคนทดสอบ API ได้ก่อน:
 *   test_admin / test_lib / test_student · รหัสผ่าน test1234
 * ล็อกอินชั่วคราวปิดอัตโนมัติเมื่อ Script Property ENV = PROD หรือ AUTH_STUB = FALSE
 * เมื่อไอซ์ทำส่วนจริงเสร็จ ให้ตั้ง AUTH_STUB = FALSE แล้วลบส่วน stub ออก
 *
 * กติกา (จากแผนข้อ 6.1 และแท็บข้อตกลงกลาง):
 *   - รหัสผ่านเก็บเป็น SHA-256(salt + password) แบบ hex · salt สุ่มต่อคน · ห้ามเก็บรหัสจริง
 *   - token = Utilities.getUuid() เก็บใน CacheService คีย์ sess_<token> อายุ 21600 วินาที
 *   - ผิด 5 ครั้งล็อก 15 นาที (นับใน CacheService) · ข้อความล็อกอินผิดต้องเหมือนกันทุกกรณี
 *   - ห้ามมี password_hash หรือ salt ใน response ใดเลย
 */

const STUB_USERS = {
  test_admin:   { user_id: 'U-STUB01', role: 'admin',     display_name: 'ผู้ดูแลทดสอบ',    ref_code: '' },
  test_lib:     { user_id: 'U-STUB02', role: 'librarian', display_name: 'บรรณารักษ์ทดสอบ', ref_code: '' },
  test_student: { user_id: 'U-STUB03', role: 'student',   display_name: 'นักเรียนทดสอบ',   ref_code: '0000000001' }
};

function authStubOn_() {
  const p = PropertiesService.getScriptProperties();
  return p.getProperty('AUTH_STUB') !== 'FALSE' && p.getProperty('ENV') !== 'PROD';
}

function stubUserByToken_(token) {
  const name = Object.keys(STUB_USERS).find(k => token === 'stub-' + k);
  return name ? Object.assign({ username: name }, STUB_USERS[name]) : null;
}

/** ตรวจ token และสิทธิ์ · Code.gs เรียกก่อนทุก action ที่ต้องล็อกอิน · คืน { user_id, username, role } */
function requireRole(token, roles) {
  if (authStubOn_()) {
    const u = stubUserByToken_(token);
    if (!u) throw appError(token ? 'E_SESSION_EXPIRED' : 'E_NO_TOKEN');
    if (roles.indexOf(u.role) < 0) throw appError('E_FORBIDDEN');
    return { user_id: u.user_id, username: u.username, role: u.role };
  }
  // TODO(ice): ส่วนจริง (prompt I1)
  //   1. token ว่าง → E_NO_TOKEN
  //   2. อ่าน CacheService.getScriptCache().get('sess_' + token) ไม่พบ → E_SESSION_EXPIRED
  //   3. หา user จากแท็บ Users ตรวจ is_active · role ไม่อยู่ใน roles → E_FORBIDDEN
  //   4. คืน { user_id, username, role }
  return notImplemented_('requireRole', 'ไอซ์');
}

function login(session, data) {
  if (authStubOn_()) {
    const name = String(data.username || '').trim();
    if (!STUB_USERS[name] || data.password !== 'test1234') throw appError('E_LOGIN_FAILED');
    const u = STUB_USERS[name];
    return { token: 'stub-' + name, user_id: u.user_id, username: name, role: u.role, display_name: u.display_name, must_change_password: false };
  }
  // TODO(ice): ส่วนจริง (prompt I1) คืน { token, user_id, username, role, display_name, must_change_password }
  return notImplemented_('login', 'ไอซ์');
}

function logout(session, data, token) {
  if (authStubOn_()) return {};
  // TODO(ice): ลบ sess_<token> ออกจาก CacheService
  return notImplemented_('logout', 'ไอซ์');
}

function me(session) {
  if (authStubOn_()) {
    const u = STUB_USERS[session.username];
    return { user_id: u.user_id, username: session.username, role: u.role, display_name: u.display_name, must_change_password: false };
  }
  // TODO(ice): คืนข้อมูลผู้ใช้จากแท็บ Users โดยไม่มี password_hash และ salt
  return notImplemented_('me', 'ไอซ์');
}

function changePassword(session, data) {
  // TODO(ice): { old_password, new_password } ตรวจรหัสเดิม · ใหม่ยาว >= 8 และไม่ซ้ำเดิม · salt ใหม่ · must_change_password = FALSE
  return notImplemented_('changePassword', 'ไอซ์');
}

function resetPassword(session, data) {
  // TODO(ice): { username } สร้างรหัสชั่วคราว 6 หลัก เก็บเฉพาะ hash · must_change_password = TRUE · logAudit · คืน { temp_password }
  return notImplemented_('resetPassword', 'ไอซ์');
}

function getSettings(session) {
  // TODO(ice): คืน object ของทุก key ในแท็บ Settings เช่น { LOAN_DAYS: '7', MAX_BOOKS: '3', ... } (ใช้ getRows('Settings'))
  return notImplemented_('getSettings', 'ไอซ์');
}

function saveSettings(session, data) {
  // TODO(ice): รับเฉพาะ LOAN_DAYS, MAX_BOOKS, FINE_PER_DAY, FINE_MAX, ALLOWED_STATUS · ตรวจเป็นตัวเลขบวก · setSetting() · logAudit
  return notImplemented_('saveSettings', 'ไอซ์');
}

/** เรียกจาก importStudents (ลี) ทีละคน · คืน { created: true, temp_password } หรือ { created: false } */
function createStudentUser(student) {
  // TODO(ice): ตามใบงาน I2 · ห้ามเปลี่ยนรหัสผ่านของบัญชีที่มีอยู่แล้ว
  return notImplemented_('createStudentUser', 'ไอซ์');
}

function hashPassword(password, salt) {
  // TODO(ice): Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + password, Utilities.Charset.UTF_8) แล้วแปลงเป็น hex
  return notImplemented_('hashPassword', 'ไอซ์');
}
