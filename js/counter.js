/**
 * ไฟล์: js/counter.js
 * ผู้รับผิดชอบหลัก: ปาย · ใบงาน A3 · สัปดาห์ 6
 * API ที่ใช้: findMember, borrow, returnBook (เต) · getBook (ลี) · payFine (วิทย์)
 *
 * สถานะ: ค้นหาสมาชิกและยืมหนังสือแบบพื้นฐานได้แล้ว
 *        แท็บคืนหนังสือยังเป็นโครง ส่วนที่ต้องทำมีป้าย TODO(pai)
 */

const user = requireLogin(['librarian', 'admin']);
let mode = 'borrow';      // borrow | return
let member = null;        // ผลจาก findMember
let cart = [];            // [{book_id, title}]

function showTab(next) {
  mode = next;
  document.getElementById('tab-borrow').classList.toggle('active', mode === 'borrow');
  document.getElementById('tab-return').classList.toggle('active', mode === 'return');
  document.getElementById('tab-borrow').setAttribute('aria-selected', String(mode === 'borrow'));
  document.getElementById('tab-return').setAttribute('aria-selected', String(mode === 'return'));
  render();
}

async function findMember(e) {
  e.preventDefault();
  const code = document.getElementById('student_code').value.trim();
  if (!code) return;
  try {
    member = await api('findMember', { student_code: code });
    cart = [];
    render();
    document.getElementById(mode === 'borrow' ? 'book_code' : 'student_code').focus();
  } catch (err) {
    member = null; render();
    toast(err.message, 'error');
  }
}

function render() {
  const card = document.getElementById('member-card');
  card.hidden = !member;
  if (member) {
    card.innerHTML = `
      <div class="card-title">${escapeHtml(member.display_name)} · ${escapeHtml(member.class_group)}</div>
      <div class="row">
        <span class="badge ${member.can_borrow ? 'badge-ok' : 'badge-late'}">${member.can_borrow ? 'ยืมได้' : escapeHtml(member.reason)}</span>
        <span>ยืมอยู่ ${member.borrowed_count} / ${member.max_books} เล่ม</span>
        <span>เกินกำหนด ${member.overdue_count} เล่ม</span>
      </div>`;
  }
  document.getElementById('panel-borrow').hidden = !(member && mode === 'borrow');
  document.getElementById('panel-return').hidden = !(member && mode === 'return');

  document.getElementById('cart').innerHTML = cart.map((b, i) => `
    <tr><td>${escapeHtml(b.book_id)}</td><td>${escapeHtml(b.title)}</td>
    <td><button class="btn btn-sm btn-secondary" type="button" data-remove="${i}">ลบ</button></td></tr>`).join('')
    || '<tr><td colspan="3" class="empty-state">ยังไม่มีหนังสือในรายการ</td></tr>';
  document.getElementById('borrow-btn').disabled = !(member && member.can_borrow && cart.length);
  document.getElementById('book_code').disabled = !(member && member.can_borrow);

  // TODO(pai): แท็บคืน: เพิ่มปุ่ม "คืน" ทุกแถว → ยืนยันในหน้า → api('returnBook', { transaction_id })
  //            แสดงค่าปรับที่ได้ ถ้า fine_amount > 0 ให้มีปุ่ม "รับชำระค่าปรับ" → api('payFine', { transaction_id })
  document.getElementById('loan-rows').innerHTML = member ? (member.loans.map(l => `
    <tr><td>${escapeHtml(l.title)}</td><td>${thaiDate(l.borrow_date)}</td><td>${thaiDate(l.due_date)}</td>
    <td><span class="badge ${l.late_days > 0 ? 'badge-late' : 'badge-ok'}">${l.late_days > 0 ? 'เกิน ' + l.late_days + ' วัน' : 'ปกติ'}</span></td>
    <td><button class="btn btn-sm" type="button" disabled title="ยังไม่ได้พัฒนา">คืน</button></td></tr>`).join('')
    || '<tr><td colspan="5" class="empty-state">ไม่มีหนังสือที่ยืมอยู่</td></tr>') : '';
}

async function addBook(e) {
  e.preventDefault();
  const input = document.getElementById('book_code');
  const id = input.value.trim().toUpperCase();
  input.value = '';
  if (!id || !member) return;
  if (cart.some(b => b.book_id === id)) { toast('เพิ่มเล่มนี้แล้ว', 'info'); return; }
  if (member.borrowed_count + cart.length >= member.max_books) { toast('ยืมครบจำนวนสูงสุดแล้ว', 'error'); return; }
  try {
    const b = await api('getBook', { book_id: id });
    if (b.available_copies <= 0) { toast('หนังสือเล่มนี้ไม่มีเล่มว่าง', 'error'); return; }
    cart.push({ book_id: b.book_id, title: b.title });
    render();
  } catch (err) { toast(err.message, 'error'); }
  input.focus();
}

async function confirmBorrow() {
  const btn = document.getElementById('borrow-btn');
  setBusy(btn, true, 'กำลังบันทึก…');
  try {
    const r = await api('borrow', { student_code: member.student_code, book_ids: cart.map(b => b.book_id) });
    toast(`ยืมสำเร็จ ${r.loans.length} เล่ม กำหนดคืน ${thaiDate(r.loans[0].due_date)}`, 'success');
    // TODO(pai): แสดงรายการที่ยืมพร้อมวันกำหนดคืน และปุ่มพิมพ์ใบยืม
    member = await api('findMember', { student_code: member.student_code });
    cart = [];
    render();
  } catch (err) { toast(err.message, 'error'); }
  finally { setBusy(btn, false); render(); }
}

document.getElementById('tab-borrow').addEventListener('click', () => showTab('borrow'));
document.getElementById('tab-return').addEventListener('click', () => showTab('return'));
document.getElementById('member-form').addEventListener('submit', findMember);
document.getElementById('book-form').addEventListener('submit', addBook);
document.getElementById('borrow-btn').addEventListener('click', confirmBorrow);
document.getElementById('cart').addEventListener('click', (e) => {
  if (e.target.dataset.remove !== undefined) { cart.splice(Number(e.target.dataset.remove), 1); render(); }
});

if (user) {
  renderNav('counter.html');
  render();
  document.getElementById('student_code').focus();
}
