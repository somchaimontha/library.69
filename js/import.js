/**
 * ไฟล์: js/import.js
 * ผู้รับผิดชอบหลัก: ใบตอง · ใบงาน O3 · สัปดาห์ 4
 * ใช้ parseStudentFile() จาก js/importParser.js (ลี) · API: importStudents (ลี + ไอซ์)
 *
 * สถานะ: เลือกไฟล์ แสดงสรุป และนำเข้าทีละ 200 แถวได้แล้ว ส่วนที่ยังต้องทำมีป้าย TODO(baitong)
 * กติกา: ห้ามแสดงตารางรายชื่อนักเรียนทั้งหมด แสดงเฉพาะแถวที่มีปัญหา
 */

const user = requireLogin(['admin']);
const BATCH = 200;
let parsed = null;
let fileName = '';

document.getElementById('file').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  parsed = null;
  document.getElementById('result').hidden = true;
  if (!file) return render();
  fileName = file.name;
  try {
    parsed = parseStudentFile(await file.arrayBuffer());
  } catch (err) {
    toast('อ่านไฟล์ไม่ได้: ' + err.message, 'error');
  }
  render();
});

function render() {
  const s = parsed ? parsed.summary : null;
  document.getElementById('summary').hidden = !s;
  if (s) {
    document.getElementById('s-total').textContent = s.total;
    document.getElementById('s-valid').textContent = s.valid;
    document.getElementById('s-errors').textContent = s.errors;
    document.getElementById('s-warnings').textContent = s.warnings;
  }
  const probs = parsed ? parsed.problems : [];
  document.getElementById('problem-wrap').hidden = !probs.length;
  document.getElementById('problems').innerHTML = probs.map(p =>
    `<tr><td>${p.row}</td><td>${escapeHtml(p.student_code)}</td><td><span class="badge ${p.level === 'error' ? 'badge-late' : 'badge-warn'}">${escapeHtml(p.reason)}</span></td></tr>`).join('');
  const btn = document.getElementById('import-btn');
  btn.disabled = !(parsed && parsed.rows.length);
  btn.textContent = parsed && parsed.rows.length ? `ยืนยันนำเข้า ${parsed.rows.length} แถว` : 'ยืนยันนำเข้า';
}

document.getElementById('import-btn').addEventListener('click', async () => {
  const btn = document.getElementById('import-btn');
  const rows = parsed.rows;
  const stamp = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
    .format(new Date()).replace(/[^0-9]/g, '');
  const batch_id = 'IMP-' + stamp;
  const total = { added: 0, updated: 0, skipped: 0, new_users: [] };
  setBusy(btn, true, 'กำลังนำเข้า…');
  try {
    for (let i = 0; i < rows.length; i += BATCH) {
      // TODO(baitong): เปลี่ยนเป็นแถบความคืบหน้า (progress bar) แทนข้อความ
      document.getElementById('progress').textContent = `กำลังนำเข้า ${Math.min(i + BATCH, rows.length)} / ${rows.length}`;
      const r = await api('importStudents', { batch_id, file_name: fileName, rows: rows.slice(i, i + BATCH), is_last: i + BATCH >= rows.length });
      total.added += r.added; total.updated += r.updated; total.skipped += r.skipped;
      total.new_users = total.new_users.concat(r.new_users);
    }
    const res = document.getElementById('result');
    res.hidden = false;
    res.innerHTML = `<div class="card-title">นำเข้าเสร็จแล้ว</div>
      <p>เพิ่มใหม่ ${total.added} · อัปเดต ${total.updated} · ข้าม ${total.skipped} · สร้างบัญชีใหม่ ${total.new_users.length} บัญชี</p>`;
    // TODO(baitong): ถ้ามี new_users ให้มีปุ่ม "พิมพ์สลิปรหัสผ่าน" 8 ใบต่อหน้า A4 เรียงตามกลุ่มเรียน (class .slip ใน style.css)
    //             แล้วล้างข้อมูลรหัสผ่านออกจากหน่วยความจำเมื่อออกจากหน้า
    parsed = null;
    document.getElementById('file').value = '';
    toast('นำเข้าเรียบร้อย', 'success');
  } catch (err) {
    toast(err.message, 'error');
  } finally {
    setBusy(btn, false);
    document.getElementById('progress').textContent = '';
    render();
  }
});

if (user) {
  renderNav('import.html');
  render();
}
