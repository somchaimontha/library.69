/**
 * ไฟล์: js/api.js
 * ส่วนกลาง · ผู้ดูแล: ครู, เต (แก้ได้เมื่อเปิด Issue ป้าย contract แล้ว)
 *
 * ทุกหน้าเรียกหลังบ้านผ่านฟังก์ชัน api() ตัวเดียว
 *   const data = await api('searchBooks', { q: 'คอม', page: 1 });
 * สำเร็จ = ได้ data กลับมา · ไม่สำเร็จ = throw Error ที่มีข้อความภาษาไทย (e.message) และรหัส (e.code)
 * รูปแบบคำขอ/คำตอบของแต่ละ action ดูที่ docs/api.md
 */

const SESSION_TOKEN = 'lib_token';
const SESSION_USER = 'lib_user';

function getToken() {
  try { return sessionStorage.getItem(SESSION_TOKEN); } catch (e) { return null; }
}
function getUser() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_USER) || 'null'); } catch (e) { return null; }
}
function saveSession(token, user) {
  sessionStorage.setItem(SESSION_TOKEN, token);
  sessionStorage.setItem(SESSION_USER, JSON.stringify(user));
}
function clearSession() {
  sessionStorage.removeItem(SESSION_TOKEN);
  sessionStorage.removeItem(SESSION_USER);
}

function apiError(code, message) {
  const e = new Error(message);
  e.code = code;
  return e;
}

async function api(action, data = {}) {
  let json;
  if (CONFIG.USE_MOCK) {
    await new Promise(r => setTimeout(r, 200));          // จำลองความหน่วงของเครือข่าย
    json = mockCall(action, data, getToken());             // อยู่ใน js/mock.js
  } else {
    let res;
    try {
      res = await fetch(CONFIG.API_URL[CONFIG.ENV], {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },   // ใช้ text/plain เพื่อเลี่ยง CORS preflight ที่ GAS ไม่รองรับ
        body: JSON.stringify({ action, token: getToken(), data })
      });
    } catch (e) {
      throw apiError('E_NETWORK', 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่');
    }
    try { json = await res.json(); } catch (e) {
      throw apiError('E_SERVER', 'เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง ตรวจ API_URL ใน js/config.js');
    }
  }
  if (!json.ok) {
    if (json.code === 'E_SESSION_EXPIRED' || json.code === 'E_NO_TOKEN') {
      clearSession();
      if (!/login\.html$/.test(location.pathname)) {
        location.href = 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search);
      }
    }
    throw apiError(json.code || 'E_SERVER', json.error || 'เกิดข้อผิดพลาด');
  }
  return json.data;
}
