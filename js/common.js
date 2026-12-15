/**
 * ไฟล์: js/common.js
 * ส่วนกลาง · ผู้ดูแล: ครู, ปาย (เพิ่มฟังก์ชันใหม่ได้ แต่ห้ามเปลี่ยนชื่อหรือพารามิเตอร์ของฟังก์ชันเดิม)
 *
 * ฟังก์ชันที่ทุกหน้าใช้ร่วมกัน:
 *   requireLogin(roles)   ถ้ายังไม่ล็อกอินหรือ role ไม่ตรง จะพาไปหน้า login แล้วคืน null
 *   toast(message, type)  แจ้งเตือนมุมจอ type = success | error | info
 *   thaiDate(iso)         '2026-11-17' → '17 พ.ย. 2569'
 *   escapeHtml(text)      ใช้ทุกครั้งก่อนนำข้อความจาก API ไปใส่ใน innerHTML
 *   coverUrl(fileId)      ลิงก์รูปปกจาก Google Drive หรือรูปแทนเมื่อไม่มีรูป
 *   renderNav(active)     วาดเมนูด้านบนตาม role ลงใน <nav id="nav">
 *   setBusy(button, busy, text)  ปิดปุ่มระหว่างรอ API
 */

const ROLE_LABEL = { admin: 'ผู้ดูแลระบบ', librarian: 'บรรณารักษ์', student: 'นักเรียน' };

const NAV_ITEMS = [
  { href: 'index.html', label: 'ค้นหาหนังสือ', roles: ['student', 'librarian', 'admin'] },
  { href: 'my-loans.html', label: 'รายการยืมของฉัน', roles: ['student'] },
  { href: 'books.html', label: 'จัดการหนังสือ', roles: ['librarian', 'admin'] },
  { href: 'counter.html', label: 'ยืม-คืน', roles: ['librarian', 'admin'] },
  { href: 'dashboard.html', label: 'Dashboard', roles: ['librarian', 'admin'] },
  { href: 'import.html', label: 'นำเข้าข้อมูล', roles: ['admin'] },
  { href: 'settings.html', label: 'ตั้งค่า', roles: ['admin'] }
];

function requireLogin(roles) {
  const user = getUser();
  if (!user || !getToken()) {
    location.href = 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search);
    return null;
  }
  if (roles && !roles.includes(user.role)) {
    location.href = user.role === 'student' ? 'my-loans.html' : 'index.html';
    return null;
  }
  return user;
}

function toast(message, type = 'info') {
  let box = document.getElementById('toast-box');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toast-box';
    box.className = 'toast-box';
    box.setAttribute('role', 'status');
    document.body.appendChild(box);
  }
  const t = document.createElement('div');
  t.className = 'toast toast-' + type;
  t.textContent = message;
  box.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}

function thaiDate(iso) {
  if (!iso) return '';
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return '';
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  return `${Number(m[3])} ${months.at(Number(m[2]) - 1)} ${Number(m[1]) + 543}`;
}

function escapeHtml(text) {
  return String(text ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function coverUrl(fileId) {
  return fileId ? 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(fileId) + '&sz=w400' : 'img/no-cover.svg';
}

function setBusy(button, busy, text) {
  if (!button) return;
  if (busy) { button.dataset.label = button.textContent; button.textContent = text || 'กำลังทำงาน…'; button.disabled = true; }
  else { button.textContent = button.dataset.label || button.textContent; button.disabled = false; }
}

function renderNav(active) {
  const nav = document.getElementById('nav');
  const user = getUser();
  if (!nav || !user) return;
  const links = NAV_ITEMS.filter(i => i.roles.includes(user.role))
    .map(i => `<a class="nav-link${i.href === active ? ' active' : ''}" href="${i.href}">${escapeHtml(i.label)}</a>`).join('');
  nav.innerHTML = `
    <div class="nav-inner">
      <a class="nav-brand" href="index.html">${escapeHtml(CONFIG.APP_NAME)}</a>
      <div class="nav-links">${links}</div>
      <div class="nav-user">
        ${CONFIG.USE_MOCK ? '<span class="badge badge-warn" title="ข้อมูลทั้งหมดเป็นข้อมูลจำลอง">โหมดจำลอง</span>' : ''}
        <span>${escapeHtml(user.display_name)} · ${escapeHtml(ROLE_LABEL[user.role] || user.role)}</span>
        <button type="button" class="btn btn-sm btn-secondary" id="nav-logout">ออกจากระบบ</button>
      </div>
    </div>`;
  document.getElementById('nav-logout').addEventListener('click', async () => {
    try { await api('logout'); } catch (e) { /* ออกจากระบบต่อแม้เรียก API ไม่สำเร็จ */ }
    clearSession();
    location.href = 'login.html';
  });
}
