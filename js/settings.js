/**
 * ไฟล์: js/settings.js
 * ผู้รับผิดชอบหลัก: ใบตอง · ใบงาน O4 · สัปดาห์ 7
 * API ที่ใช้: getSettings, saveSettings, resetPassword (ไอซ์)
 *
 * สถานะ: โหลดและบันทึกค่าได้แล้ว ส่วนที่ยังต้องทำมีป้าย TODO(baitong)
 */

const user = requireLogin(['admin']);
const KEYS = ['LOAN_DAYS', 'MAX_BOOKS', 'FINE_PER_DAY', 'ALLOWED_STATUS'];

async function load() {
  try {
    const s = await api('getSettings');
    KEYS.forEach(k => { document.getElementById(k).value = s[k] ?? ''; });
  } catch (e) { toast(e.message, 'error'); }
}

document.getElementById('settings-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {};
  KEYS.forEach(k => { data[k] = document.getElementById(k).value.trim(); });
  // TODO(baitong): ตรวจว่า LOAN_DAYS, MAX_BOOKS เป็นจำนวนเต็ม >= 1 และ FINE_PER_DAY >= 0 ก่อนส่ง
  const btn = document.getElementById('save-btn');
  setBusy(btn, true, 'กำลังบันทึก…');
  try { await api('saveSettings', data); toast('บันทึกการตั้งค่าแล้ว', 'success'); }
  catch (err) { toast(err.message, 'error'); }
  finally { setBusy(btn, false); }
});

document.getElementById('reset-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('reset-username').value.trim();
  if (!username) return;
  try {
    const r = await api('resetPassword', { username });
    // TODO(baitong): แสดงรหัสชั่วคราวในกล่องเด่นพร้อมปุ่มคัดลอก และบอกว่าแสดงครั้งเดียว
    document.getElementById('reset-result').textContent = 'รหัสผ่านชั่วคราว: ' + r.temp_password;
  } catch (err) { toast(err.message, 'error'); }
});

if (user) {
  renderNav('settings.html');
  load();
}
