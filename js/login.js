/**
 * ไฟล์: js/login.js
 * ผู้รับผิดชอบหลัก: ปาย · ใบงาน A2 · สัปดาห์ 3
 * API ที่ใช้: login, changePassword (เจ้าของฝั่ง GAS: ไอซ์)
 *
 * สถานะ: ครูวางโครงให้ ล็อกอินได้แล้ว ส่วนที่ยังต้องทำมีป้าย TODO(pai)
 */

const form = document.getElementById('login-form');
const errorBox = document.getElementById('login-error');
const loginBtn = document.getElementById('login-btn');
document.getElementById('mock-hint').hidden = !CONFIG.USE_MOCK;

function nextPage(role) {
  const next = new URLSearchParams(location.search).get('next');
  if (next && /^[a-z0-9-]+\.html(\?.*)?$/.test(next)) return next;   // ป้องกันการพาไปเว็บอื่น
  return role === 'student' ? 'my-loans.html' : 'counter.html';
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorBox.textContent = '';
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  if (!username || !password) { errorBox.textContent = 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน'; return; }

  setBusy(loginBtn, true, 'กำลังเข้าสู่ระบบ…');
  try {
    const r = await api('login', { username, password });
    saveSession(r.token, { user_id: r.user_id, username: r.username, role: r.role, display_name: r.display_name, must_change_password: r.must_change_password });
    if (r.must_change_password) {
      // TODO(pai): แสดง modal ที่ปิดไม่ได้ มี 3 ช่อง: รหัสผ่านเดิม / รหัสผ่านใหม่ / ยืนยันรหัสผ่านใหม่
      //            ตรวจความยาว >= 8 และสองช่องตรงกัน แล้วเรียก api('changePassword', { old_password, new_password })
      //            เมื่อสำเร็จจึงไปหน้าถัดไป · ตอนนี้แค่เตือนแล้วไปต่อ
      toast('บัญชีนี้ต้องเปลี่ยนรหัสผ่าน (ยังไม่ได้ทำหน้าจอเปลี่ยนรหัส)', 'info');
    }
    location.href = nextPage(r.role);
  } catch (err) {
    errorBox.textContent = err.message;
    document.getElementById('password').value = '';
    document.getElementById('password').focus();
  } finally {
    setBusy(loginBtn, false);
  }
});

// ถ้าล็อกอินค้างอยู่แล้ว ไปหน้าถัดไปเลย
if (getUser() && getToken()) location.href = nextPage(getUser().role);
