/**
 * ไฟล์: js/mock.js
 * ส่วนกลาง · ทุกคนเพิ่ม/ปรับส่วนของ action ตัวเองได้ (ดูชื่อเจ้าของในแต่ละ action)
 *
 * หลังบ้านจำลอง: ทำงานในเบราว์เซอร์ ใช้ข้อมูลปลอมเท่านั้น
 * ใช้เมื่อ CONFIG.USE_MOCK = true เพื่อให้พัฒนาหน้าเว็บได้ก่อนที่ Apps Script จะเสร็จ
 * คำตอบของแต่ละ action ต้องมีรูปแบบตรงกับ docs/api.md ทุกตัวอักษร
 * ฝั่ง GAS ใช้ไฟล์นี้เป็น "ตัวอย่างคำตอบที่ถูกต้อง" ได้
 *
 * บัญชีทดสอบ (เฉพาะโหมดจำลอง): test_admin / test_lib / test_student · รหัสผ่าน test1234
 * ข้อมูลจำลองเก็บใน sessionStorage ปิดแท็บแล้วจะเริ่มใหม่ · ล้างเองได้ด้วย resetMock() ใน Console
 */

const MOCK_ROLES = {
  ping: null, login: null, logout: null,
  me: 'ALL', changePassword: 'ALL',
  listCategories: 'ALL', searchBooks: 'ALL', getBook: 'ALL',
  saveBook: 'STAFF', deactivateBook: 'STAFF', uploadCover: 'STAFF',
  findMember: 'STAFF', borrow: 'STAFF', returnBook: 'STAFF', payFine: 'STAFF', listLoans: 'STAFF',
  myLoans: ['student'],
  getDashboard: 'STAFF',
  importStudents: ['admin'], resetPassword: 'STAFF', getSettings: ['admin'], saveSettings: ['admin']
};

function mockSeed() {
  const today = mockToday();
  return {
    settings: { LOAN_DAYS: '7', MAX_BOOKS: '3', FINE_PER_DAY: '5', FINE_MAX: '0', ALLOWED_STATUS: 'กำลังศึกษา' },
    users: [
      { user_id: 'U-000001', username: 'test_admin', role: 'admin', ref_code: '', display_name: 'ผู้ดูแลทดสอบ', must_change_password: false, is_active: true },
      { user_id: 'U-000002', username: 'test_lib', role: 'librarian', ref_code: '', display_name: 'บรรณารักษ์ทดสอบ', must_change_password: false, is_active: true },
      { user_id: 'U-000003', username: 'test_student', role: 'student', ref_code: '0000000001', display_name: 'นายทดสอบ ระบบดี', must_change_password: false, is_active: true },
      { user_id: 'U-000004', username: '0000000002', role: 'student', ref_code: '0000000002', display_name: 'นางสาวสมมติ ใจงาม', must_change_password: true, is_active: true },
      { user_id: 'U-000005', username: '0000000003', role: 'student', ref_code: '0000000003', display_name: 'นายพ้นสภาพ ตัวอย่าง', must_change_password: false, is_active: false }
    ],
    students: [
      { student_code: '0000000001', prefix: 'นาย', first_name_th: 'ทดสอบ', last_name_th: 'ระบบดี', level: 'ปวช.2', class_group: 'ชท.2/1', major: 'เทคโนโลยีสารสนเทศ', student_status: 'กำลังศึกษา' },
      { student_code: '0000000002', prefix: 'นางสาว', first_name_th: 'สมมติ', last_name_th: 'ใจงาม', level: 'ปวช.1', class_group: 'ชบ.1/2', major: 'การบัญชี', student_status: 'กำลังศึกษา' },
      { student_code: '0000000003', prefix: 'นาย', first_name_th: 'พ้นสภาพ', last_name_th: 'ตัวอย่าง', level: 'ปวช.3', class_group: 'ชย.3/1', major: 'ช่างยนต์', student_status: 'พ้นสภาพ' }
    ],
    categories: [
      { category_id: 'CAT-01', name_th: 'คอมพิวเตอร์และเทคโนโลยี', sort_order: 1 },
      { category_id: 'CAT-02', name_th: 'ช่างอุตสาหกรรม', sort_order: 2 },
      { category_id: 'CAT-03', name_th: 'บริหารธุรกิจและบัญชี', sort_order: 3 },
      { category_id: 'CAT-04', name_th: 'ภาษาและการสื่อสาร', sort_order: 4 },
      { category_id: 'CAT-05', name_th: 'ทั่วไป', sort_order: 5 }
    ],
    books: [
      ['คอมพิวเตอร์เบื้องต้น (หนังสือจำลอง)', 'ผู้แต่งสมมติ ก', 'CAT-01', 'QA76 ก11', 3, 2],
      ['การเขียนโปรแกรม JavaScript (หนังสือจำลอง)', 'ผู้แต่งสมมติ ข', 'CAT-01', 'QA76.73 ข12', 2, 2],
      ['ฐานข้อมูลสำหรับงานอาชีพ (หนังสือจำลอง)', 'ผู้แต่งสมมติ ค', 'CAT-01', 'QA76.9 ค13', 1, 0],
      ['งานเครื่องยนต์เล็ก (หนังสือจำลอง)', 'ผู้แต่งสมมติ ง', 'CAT-02', 'TJ ง14', 2, 2],
      ['เขียนแบบเทคนิคเบื้องต้น (หนังสือจำลอง)', 'ผู้แต่งสมมติ จ', 'CAT-02', 'T353 จ15', 4, 4],
      ['การบัญชีเบื้องต้น (หนังสือจำลอง)', 'ผู้แต่งสมมติ ฉ', 'CAT-03', 'HF5635 ฉ16', 3, 3],
      ['การตลาดออนไลน์ (หนังสือจำลอง)', 'ผู้แต่งสมมติ ช', 'CAT-03', 'HF5415 ช17', 1, 1],
      ['ภาษาอังกฤษเพื่อการสื่อสาร (หนังสือจำลอง)', 'ผู้แต่งสมมติ ซ', 'CAT-04', 'PE1128 ซ18', 5, 5],
      ['ภาษาไทยเพื่ออาชีพ (หนังสือจำลอง)', 'ผู้แต่งสมมติ ฌ', 'CAT-04', 'PL4170 ฌ19', 2, 2],
      ['คู่มือใช้ห้องสมุด (หนังสือจำลอง)', 'ห้องสมุดวิทยาลัย', 'CAT-05', 'Z665 ญ20', 1, 1]
    ].map((b, i) => ({
      book_id: 'BK-' + String(i + 1).padStart(6, '0'), isbn: '', title: b[0], author: b[1], publisher: 'สำนักพิมพ์สมมติ',
      pub_year: 2023, category_id: b[2], call_number: b[3], shelf: 'ชั้น ' + (i % 4 + 1),
      total_copies: b[4], available_copies: b[5], cover_file_id: '', is_active: true
    })),
    transactions: [
      { transaction_id: 'TX-' + today.replace(/-/g, '') + '-0001', user_id: 'U-000003', book_id: 'BK-000001', borrow_date: mockAddDays(today, -10), due_date: mockAddDays(today, -3), return_date: '', status: 'Overdue', fine_amount: 0, fine_paid: false },
      { transaction_id: 'TX-' + today.replace(/-/g, '') + '-0002', user_id: 'U-000003', book_id: 'BK-000003', borrow_date: mockAddDays(today, -2), due_date: mockAddDays(today, 5), return_date: '', status: 'Borrowed', fine_amount: 0, fine_paid: false },
      { transaction_id: 'TX-' + today.replace(/-/g, '') + '-0003', user_id: 'U-000003', book_id: 'BK-000008', borrow_date: mockAddDays(today, -30), due_date: mockAddDays(today, -23), return_date: mockAddDays(today, -24), status: 'Returned', fine_amount: 0, fine_paid: false }
    ],
    seq: 3
  };
}

function mockToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date());
}
function mockAddDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
function mockDaysBetween(a, b) {
  const t = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((t(b) - t(a)) / 864e5);
}

let MOCK_DB = null;
function mockLoad() {
  if (MOCK_DB) return MOCK_DB;
  try { MOCK_DB = JSON.parse(sessionStorage.getItem('lib_mockdb') || 'null'); } catch (e) { MOCK_DB = null; }
  if (!MOCK_DB) MOCK_DB = mockSeed();
  return MOCK_DB;
}
function mockSave() { try { sessionStorage.setItem('lib_mockdb', JSON.stringify(MOCK_DB)); } catch (e) { /* ignore */ } }
function resetMock() { MOCK_DB = mockSeed(); mockSave(); return 'ล้างข้อมูลจำลองแล้ว'; }

function mockFail(code, message) { const e = new Error(message); e.code = code; throw e; }
function mockPublicUser(u) {
  return { user_id: u.user_id, username: u.username, role: u.role, display_name: u.display_name, must_change_password: u.must_change_password };
}
function mockLoan(db, t) {
  const book = db.books.find(b => b.book_id === t.book_id) || {};
  const user = db.users.find(u => u.user_id === t.user_id) || {};
  const st = db.students.find(s => s.student_code === user.ref_code) || {};
  const today = mockToday();
  const open = t.status !== 'Returned';
  const late = open ? Math.max(0, mockDaysBetween(t.due_date, today)) : Math.max(0, mockDaysBetween(t.due_date, t.return_date));
  return {
    transaction_id: t.transaction_id, book_id: t.book_id, title: book.title || '', student_code: user.ref_code || '',
    display_name: user.display_name || '', class_group: st.class_group || '', borrow_date: t.borrow_date, due_date: t.due_date,
    return_date: t.return_date, status: t.status, days_left: open ? Math.max(0, mockDaysBetween(today, t.due_date)) : 0,
    late_days: late, fine_amount: open ? late * Number(db.settings.FINE_PER_DAY) : t.fine_amount, fine_paid: t.fine_paid
  };
}
function mockBook(db, b) {
  const cat = db.categories.find(c => c.category_id === b.category_id);
  return Object.assign({}, b, { category_name: cat ? cat.name_th : '' });
}

// ---------- action จำลอง (ชื่อในวงเล็บ = เจ้าของ action ฝั่ง GAS) ----------
const MOCK = {
  ping: () => ({ server_time: new Date().toISOString(), mode: 'mock' }),

  // ไอซ์
  login: (d, me, db) => {
    const u = db.users.find(x => x.username === String(d.username || '').trim());
    if (!u || d.password !== 'test1234') mockFail('E_LOGIN_FAILED', 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    if (!u.is_active) mockFail('E_INACTIVE', 'บัญชีนี้ถูกปิดการใช้งาน');
    return Object.assign({ token: 'mock-' + u.user_id }, mockPublicUser(u));
  },
  logout: () => ({}),
  me: (d, me) => mockPublicUser(me),
  changePassword: (d, me) => {
    if (d.old_password !== 'test1234') mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: รหัสผ่านเดิม');
    if (String(d.new_password || '').length < 8) mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: รหัสผ่านใหม่ต้องยาวอย่างน้อย 8 ตัวอักษร');
    me.must_change_password = false;
    return {};
  },
  resetPassword: (d, me, db) => {
    const u = db.users.find(x => x.username === d.username);
    if (!u) mockFail('E_NOT_FOUND', 'ไม่พบข้อมูล: ชื่อผู้ใช้');
    u.must_change_password = true;
    return { temp_password: 'test1234' };
  },
  getSettings: (d, me, db) => Object.assign({}, db.settings),
  saveSettings: (d, me, db) => { ['LOAN_DAYS', 'MAX_BOOKS', 'FINE_PER_DAY', 'FINE_MAX', 'ALLOWED_STATUS'].forEach(k => { if (d[k] !== undefined) db.settings[k] = String(d[k]); }); return Object.assign({}, db.settings); },

  // ลี
  listCategories: (d, me, db) => db.categories.slice().sort((a, b) => a.sort_order - b.sort_order).map(c => ({ category_id: c.category_id, name_th: c.name_th })),
  searchBooks: (d, me, db) => {
    const q = String(d.q || '').trim().toLowerCase();
    const size = Number(d.page_size) || 12, page = Math.max(1, Number(d.page) || 1);
    const all = db.books.filter(b => b.is_active && (!d.category_id || b.category_id === d.category_id) &&
      (!q || [b.title, b.author, b.isbn].some(v => String(v).toLowerCase().includes(q))))
      .sort((a, b) => a.title.localeCompare(b.title, 'th'));
    return { items: all.slice((page - 1) * size, page * size).map(b => mockBook(db, b)), total: all.length, page };
  },
  getBook: (d, me, db) => {
    const b = db.books.find(x => x.book_id === d.book_id);
    if (!b) mockFail('E_NOT_FOUND', 'ไม่พบข้อมูล: หนังสือ');
    return mockBook(db, b);
  },
  saveBook: (d, me, db) => {
    if (!String(d.title || '').trim()) mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: ชื่อเรื่อง');
    const total = Number(d.total_copies);
    if (!Number.isInteger(total) || total < 1) mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: จำนวนเล่ม');
    let b = d.book_id ? db.books.find(x => x.book_id === d.book_id) : null;
    if (d.book_id && !b) mockFail('E_NOT_FOUND', 'ไม่พบข้อมูล: หนังสือ');
    if (!b) {
      b = { book_id: 'BK-' + String(db.books.length + 1).padStart(6, '0'), cover_file_id: '', is_active: true, available_copies: total, total_copies: total };
      db.books.push(b);
    } else {
      const avail = b.available_copies + (total - b.total_copies);
      if (avail < 0) mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: จำนวนเล่มน้อยกว่าที่ถูกยืมอยู่');
      b.available_copies = avail; b.total_copies = total;
    }
    ['isbn', 'title', 'author', 'publisher', 'pub_year', 'category_id', 'call_number', 'shelf'].forEach(k => { if (d[k] !== undefined) b[k] = d[k]; });
    return { book_id: b.book_id };
  },
  deactivateBook: (d, me, db) => { const b = db.books.find(x => x.book_id === d.book_id); if (!b) mockFail('E_NOT_FOUND', 'ไม่พบข้อมูล: หนังสือ'); b.is_active = false; return {}; },

  // วิทย์
  uploadCover: (d, me, db) => {
    const b = db.books.find(x => x.book_id === d.book_id);
    if (!b) mockFail('E_NOT_FOUND', 'ไม่พบข้อมูล: หนังสือ');
    if (!/^image\/(jpeg|png)$/.test(d.mime_type || '')) mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: รองรับเฉพาะไฟล์ JPG หรือ PNG');
    b.cover_file_id = '';   // โหมดจำลองไม่มี Drive จึงไม่เก็บรูป
    return { cover_file_id: '' };
  },
  payFine: (d, me, db) => {
    const t = db.transactions.find(x => x.transaction_id === d.transaction_id);
    if (!t || t.status !== 'Returned' || !(t.fine_amount > 0)) mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: รายการนี้ไม่มีค่าปรับค้าง');
    t.fine_paid = true; return {};
  },
  getDashboard: (d, me, db) => {
    const today = mockToday();
    const daily = [];
    for (let i = 29; i >= 0; i--) { const day = mockAddDays(today, -i); daily.push({ date: day, count: db.transactions.filter(t => t.borrow_date === day).length }); }
    const byClass = {}, byBook = {};
    db.transactions.forEach(t => {
      const l = mockLoan(db, t);
      if (l.class_group) byClass[l.class_group] = (byClass[l.class_group] || 0) + 1;
      byBook[t.book_id] = (byBook[t.book_id] || 0) + 1;
    });
    const active = db.books.filter(b => b.is_active);
    return {
      summary: {
        titles: active.length, copies: active.reduce((s, b) => s + b.total_copies, 0),
        on_loan: db.transactions.filter(t => t.status !== 'Returned').length,
        overdue: db.transactions.filter(t => t.status !== 'Returned' && t.due_date < today).length,
        members: db.users.filter(u => u.role === 'student' && u.is_active).length
      },
      daily,
      by_class: Object.entries(byClass).map(([class_group, count]) => ({ class_group, count })).sort((a, b) => b.count - a.count),
      top_books: Object.entries(byBook).map(([book_id, count]) => ({ book_id, title: (db.books.find(b => b.book_id === book_id) || {}).title || '', count })).sort((a, b) => b.count - a.count).slice(0, 5)
    };
  },

  // เต
  findMember: (d, me, db) => {
    const code = String(d.student_code || '').trim();
    const u = db.users.find(x => x.role === 'student' && x.ref_code === code);
    if (!u) mockFail('E_NOT_FOUND', 'ไม่พบข้อมูล: รหัสนักเรียน ' + code);
    const st = db.students.find(s => s.student_code === code) || {};
    const loans = db.transactions.filter(t => t.user_id === u.user_id && t.status !== 'Returned').map(t => mockLoan(db, t));
    const max = Number(db.settings.MAX_BOOKS);
    const overdue = loans.filter(l => l.late_days > 0).length;
    const allowed = db.settings.ALLOWED_STATUS.split(',').map(s => s.trim());
    let reason = '';
    if (!u.is_active) reason = 'บัญชีนี้ถูกปิดการใช้งาน';
    else if (!allowed.includes(st.student_status)) reason = 'สถานะนักเรียนไม่สามารถยืมได้';
    else if (overdue) reason = 'มีหนังสือเกินกำหนดค้างอยู่';
    else if (loans.length >= max) reason = 'ยืมครบจำนวนสูงสุดแล้ว';
    return {
      user_id: u.user_id, student_code: code, display_name: u.display_name, class_group: st.class_group || '', level: st.level || '',
      can_borrow: !reason, reason, borrowed_count: loans.length, max_books: max, overdue_count: overdue, loans
    };
  },
  borrow: (d, me, db) => {
    const m = MOCK.findMember({ student_code: d.student_code }, me, db);
    if (!m.can_borrow) mockFail(m.reason.includes('เกินกำหนด') ? 'E_HAS_OVERDUE' : m.reason.includes('ครบ') ? 'E_BORROW_LIMIT' : 'E_STATUS', m.reason);
    const ids = Array.isArray(d.book_ids) ? d.book_ids : [];
    if (!ids.length) mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: ยังไม่ได้เลือกหนังสือ');
    if (m.borrowed_count + ids.length > m.max_books) mockFail('E_BORROW_LIMIT', 'ยืมครบจำนวนสูงสุดแล้ว');
    const books = ids.map(id => {
      const b = db.books.find(x => x.book_id === id && x.is_active);
      if (!b) mockFail('E_NOT_FOUND', 'ไม่พบข้อมูล: หนังสือ ' + id);
      if (b.available_copies <= 0) mockFail('E_NO_COPY', 'หนังสือเล่มนี้ไม่มีเล่มว่าง: ' + b.title);
      return b;
    });
    const today = mockToday(), due = mockAddDays(today, Number(db.settings.LOAN_DAYS));
    const loans = books.map(b => {
      db.seq++;
      const t = { transaction_id: 'TX-' + today.replace(/-/g, '') + '-' + String(db.seq).padStart(4, '0'), user_id: m.user_id, book_id: b.book_id, borrow_date: today, due_date: due, return_date: '', status: 'Borrowed', fine_amount: 0, fine_paid: false };
      db.transactions.push(t); b.available_copies--;
      return { transaction_id: t.transaction_id, book_id: b.book_id, title: b.title, due_date: due };
    });
    return { loans };
  },
  returnBook: (d, me, db) => {
    const t = db.transactions.find(x => x.transaction_id === d.transaction_id);
    if (!t) mockFail('E_NOT_FOUND', 'ไม่พบข้อมูล: รายการยืม');
    if (t.status === 'Returned') mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: รายการนี้คืนแล้ว');
    const today = mockToday();
    const late = Math.max(0, mockDaysBetween(t.due_date, today));
    t.return_date = today; t.status = 'Returned'; t.fine_amount = late * Number(db.settings.FINE_PER_DAY);
    const b = db.books.find(x => x.book_id === t.book_id); if (b) b.available_copies++;
    return { late_days: late, fine_amount: t.fine_amount };
  },
  listLoans: (d, me, db) => {
    const size = Number(d.page_size) || 20, page = Math.max(1, Number(d.page) || 1);
    const all = db.transactions.map(t => mockLoan(db, t))
      .filter(l => (!d.status || l.status === d.status) && (!d.class_group || l.class_group === d.class_group))
      .sort((a, b) => (a.borrow_date < b.borrow_date ? 1 : -1));
    return { items: all.slice((page - 1) * size, page * size), total: all.length, page };
  },
  myLoans: (d, me, db) => {
    const mine = db.transactions.filter(t => t.user_id === me.user_id).map(t => mockLoan(db, t));
    return { current: mine.filter(l => l.status !== 'Returned'), history: mine.filter(l => l.status === 'Returned').reverse() };
  },

  // ลี + ไอซ์
  importStudents: (d, me, db) => {
    const rows = Array.isArray(d.rows) ? d.rows : [];
    let added = 0, updated = 0;
    const newUsers = [];
    rows.forEach(r => {
      const i = db.students.findIndex(s => s.student_code === r.student_code);
      if (i >= 0) { db.students[i] = Object.assign(db.students[i], r); updated++; } else { db.students.push(r); added++; }
      if (!db.users.some(u => u.ref_code === r.student_code) && db.settings.ALLOWED_STATUS.split(',').map(s => s.trim()).includes(r.student_status)) {
        const u = { user_id: 'U-' + String(db.users.length + 1).padStart(6, '0'), username: r.student_code, role: 'student', ref_code: r.student_code, display_name: `${r.prefix || ''}${r.first_name_th} ${r.last_name_th}`, must_change_password: true, is_active: true };
        db.users.push(u);
        newUsers.push({ student_code: r.student_code, display_name: u.display_name, class_group: r.class_group || '', temp_password: 'test1234' });
      }
    });
    return { added, updated, skipped: 0, new_users: newUsers };
  }
};

function mockCall(action, data, token) {
  const db = mockLoad();
  try {
    if (!Object.prototype.hasOwnProperty.call(MOCK_ROLES, action)) mockFail('E_VALIDATION', 'ข้อมูลไม่ถูกต้อง: ไม่รู้จัก action ' + action);
    const need = MOCK_ROLES[action];
    let me = null;
    if (need) {
      if (!token) mockFail('E_NO_TOKEN', 'กรุณาเข้าสู่ระบบ');
      me = db.users.find(u => 'mock-' + u.user_id === token);
      if (!me || !me.is_active) mockFail('E_SESSION_EXPIRED', 'หมดเวลาการใช้งาน กรุณาเข้าสู่ระบบใหม่');
      const roles = need === 'ALL' ? ['student', 'librarian', 'admin'] : need === 'STAFF' ? ['librarian', 'admin'] : need;
      if (!roles.includes(me.role)) mockFail('E_FORBIDDEN', 'คุณไม่มีสิทธิ์ใช้งานส่วนนี้');
    }
    const out = MOCK[action](data || {}, me, db);
    mockSave();
    return { ok: true, data: JSON.parse(JSON.stringify(out)) };
  } catch (e) {
    return { ok: false, code: e.code || 'E_SERVER', error: e.code ? e.message : 'เกิดข้อผิดพลาดในระบบ กรุณาแจ้งผู้ดูแล' };
  }
}
