/**
 * ไฟล์: gas/Fines.gs
 * ผู้รับผิดชอบหลัก: วิทย์ · ใบงาน W1, W3 · สัปดาห์ 5–7
 *
 * calcDueDate และ calcFine ถูกใช้โดย Loans.gs ของเต จึงต้องเสร็จก่อนสัปดาห์ที่ 6
 * วันที่ทุกตัวเป็นข้อความ 'yyyy-MM-dd' เวลาไทย · คำนวณด้วย Date.UTC เพื่อไม่ให้วันเลื่อนเพราะเขตเวลา
 */

function parseDate_(iso) {
  const p = String(iso).split('-').map(Number);
  return Date.UTC(p[0], p[1] - 1, p[2]);
}
function formatDate_(ms) {
  return new Date(ms).toISOString().slice(0, 10);
}

/** วันกำหนดคืน · ตอนนี้ = วันยืม + LOAN_DAYS (ยังไม่ข้ามวันหยุด) */
function calcDueDate(borrowDate) {
  const days = Number(getSetting('LOAN_DAYS')) || 7;
  let due = parseDate_(borrowDate) + days * 864e5;
  // TODO(wit): ถ้าวันครบกำหนดตรงวันหยุด (SKIP_WEEKEND = TRUE และเป็นเสาร์-อาทิตย์ หรืออยู่ใน HOLIDAYS) ให้เลื่อนเป็นวันถัดไป
  return formatDate_(due);
}

/** { late_days, fine_amount } · คืนตรงวันครบกำหนดต้องได้ 0 */
function calcFine(dueDate, returnDate) {
  // TODO(wit): late_days = จำนวนวันหลัง dueDate จนถึง returnDate (ไม่ติดลบ) · fine = late_days × FINE_PER_DAY
  //            ไม่เกิน FINE_MAX (0 = ไม่จำกัด) · เขียน testFines() ทดสอบอย่างน้อย 5 กรณี
  return notImplemented_('calcFine', 'วิทย์');
}

function payFine(session, data) {
  // TODO(wit): { transaction_id } ต้องเป็น Returned, fine_amount > 0, fine_paid = FALSE → fine_paid = TRUE · logAudit · คืน {}
  return notImplemented_('payFine', 'วิทย์');
}

/** ตั้งให้ทำงานทุกคืนด้วย installTrigger() */
function markOverdue() {
  // TODO(wit): เปลี่ยน Borrowed ที่ due_date < todayBkk() เป็น Overdue (เขียนทีละหลายแถวด้วย writeRows)
  return notImplemented_('markOverdue', 'วิทย์');
}

function installTrigger() {
  // TODO(wit): ถ้ายังไม่มี trigger ของ markOverdue ให้สร้าง ทุกวัน 00:30 เวลาไทย (ไม่สร้างซ้ำ)
  return notImplemented_('installTrigger', 'วิทย์');
}
