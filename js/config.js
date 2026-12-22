/**
 * ไฟล์: js/config.js
 * ส่วนกลาง · ผู้ดูแล: ครู, เกอร์ (แก้ได้เมื่อเปิด Issue ป้าย contract แล้ว)
 *
 * ตั้งค่าการเชื่อมต่อของทั้งระบบ
 * ห้ามใส่รหัสผ่าน token หรือคีย์ลับในไฟล์นี้ เพราะทุกคนอ่านได้บน GitHub Pages
 */
const CONFIG = {
  ENV: 'DEV',                 // DEV = ใช้ Sheet ข้อมูลจำลอง · PROD = ข้อมูลจริง (เปลี่ยนในสัปดาห์ที่ 8)
  USE_MOCK: true,             // true = ใช้ข้อมูลจำลอง · เปิดใช้ DEV ทีละหน้าด้วย ?mock=0 จนกว่า action ส่วนใหญ่จะเสร็จ
  API_URL: {
    DEV: 'https://script.google.com/macros/s/AKfycbyf09mqyLyAWH6wRKug3BOZtgKCdQb7ITyTnLdOv0slQwBJHB7JTZz7fKna-Q2gd5-_wg/exec',   // Web App ชุด DEV
    PROD: ''
  },
  COLLEGE_NAME: 'วิทยาลัยการอาชีพแม่สะเรียง',
  APP_NAME: 'ระบบห้องสมุด'
};

// ทดลองสลับโหมดได้โดยไม่ต้องแก้ไฟล์: เติม ?mock=1 หรือ ?mock=0 ท้าย URL
(function () {
  try {
    const m = new URLSearchParams(location.search).get('mock');
    if (m === '1') sessionStorage.setItem('lib_mock', '1');
    if (m === '0') sessionStorage.setItem('lib_mock', '0');
    const saved = sessionStorage.getItem('lib_mock');
    if (saved === '1') CONFIG.USE_MOCK = true;
    if (saved === '0') CONFIG.USE_MOCK = false;
  } catch (e) { /* ignore */ }
  if (!CONFIG.API_URL[CONFIG.ENV]) CONFIG.USE_MOCK = true;   // ยังไม่มี URL = ใช้ข้อมูลจำลองเสมอ
})();
