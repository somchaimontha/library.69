/**
 * ไฟล์: js/dashboard.js
 * ผู้รับผิดชอบหลัก: ใบตอง · ใบงาน B3 · สัปดาห์ 7
 * API ที่ใช้: getDashboard (วิทย์)
 *
 * สถานะ: แสดงตัวเลขสรุปได้แล้ว กราฟยังเป็นข้อความ ส่วนที่ต้องทำมีป้าย TODO(baitong)
 */

const user = requireLogin(['librarian', 'admin']);

async function load() {
  try {
    const d = await api('getDashboard');
    const s = d.summary;
    document.getElementById('stats').innerHTML = [
      ['หนังสือ', `${s.titles} เรื่อง / ${s.copies} เล่ม`],
      ['ถูกยืมอยู่', s.on_loan],
      ['เกินกำหนด', s.overdue],
      ['สมาชิก', s.members]
    ].map(([label, value]) => `<div class="stat-card"><div class="stat-value">${escapeHtml(value)}</div><div class="stat-label">${label}</div></div>`).join('');

    // TODO(baitong): เปลี่ยนเป็นกราฟเส้นด้วย Chart.js (โหลดจาก cdnjs) แกน x ใช้ thaiDate
    const sum = d.daily.reduce((a, x) => a + x.count, 0);
    document.getElementById('daily').textContent = `รวม ${sum} ครั้งใน 30 วัน`;
    // TODO(baitong): เปลี่ยนเป็นกราฟแท่งแนวนอน
    document.getElementById('by-class').innerHTML = d.by_class.map(c => `<div>${escapeHtml(c.class_group)}: ${c.count}</div>`).join('') || '<p class="help">ยังไม่มีข้อมูล</p>';
    document.getElementById('top-books').innerHTML = d.top_books.map(b => `<li>${escapeHtml(b.title)} (${b.count} ครั้ง)</li>`).join('');
    document.getElementById('updated').textContent = 'อัปเดตล่าสุด ' + new Date().toLocaleTimeString('th-TH', { timeZone: 'Asia/Bangkok' });
  } catch (e) { toast(e.message, 'error'); }
}

if (user) {
  renderNav('dashboard.html');
  load();
}
