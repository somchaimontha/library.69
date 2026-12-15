/**
 * ไฟล์: js/my-loans.js
 * ผู้รับผิดชอบหลัก: ปาย · ใบงาน A4 · สัปดาห์ 7
 * API ที่ใช้: myLoans (เต)
 *
 * สถานะ: แสดงรายการแบบพื้นฐานได้แล้ว ส่วนที่ยังต้องทำมีป้าย TODO(pai)
 */

const user = requireLogin(['student']);

async function load() {
  try {
    const r = await api('myLoans');
    // TODO(pai): เปลี่ยนเป็นการ์ดที่มีรูปปก (coverUrl) และแสดงค่าปรับประมาณการเมื่อเกินกำหนด
    document.getElementById('current').innerHTML = r.current.map(l => `
      <div class="card">
        <div class="book-title">${escapeHtml(l.title)}</div>
        <div class="book-meta">กำหนดคืน ${thaiDate(l.due_date)}</div>
        <span class="badge ${l.late_days > 0 ? 'badge-late' : 'badge-ok'}">
          ${l.late_days > 0 ? `เกินกำหนด ${l.late_days} วัน · ค่าปรับประมาณ ${l.fine_amount} บาท` : `เหลือ ${l.days_left} วัน`}
        </span>
      </div>`).join('') || '<p class="empty-state">ยังไม่มีหนังสือที่ยืมอยู่</p>';
    document.getElementById('history').innerHTML = r.history.map(l => `
      <tr><td>${escapeHtml(l.title)}</td><td>${thaiDate(l.borrow_date)}</td><td>${thaiDate(l.return_date)}</td>
      <td>${l.fine_amount ? l.fine_amount + ' บาท' : '-'}</td></tr>`).join('')
      || '<tr><td colspan="4" class="empty-state">ยังไม่มีประวัติการยืม</td></tr>';
  } catch (e) { toast(e.message, 'error'); }
}

if (user) {
  renderNav('my-loans.html');
  load();
}
