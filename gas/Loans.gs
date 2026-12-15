/**
 * ไฟล์: gas/Loans.gs
 * ผู้รับผิดชอบหลัก: เต · ใบงาน T3, T4 · สัปดาห์ 6–7 (กติกาจาก docs/rules.md ของเฟิร์ส)
 *
 * action ที่มี write: true ใน Code.gs ถือ LockService ให้แล้ว จึงไม่ต้องล็อกซ้ำในไฟล์นี้
 * ใช้ calcDueDate() และ calcFine() จาก Fines.gs ของวิทย์
 * รูปร่างของ loan ดู docs/api.md · ตัวอย่างคำตอบที่ถูกต้องดู js/mock.js
 */

function findMember(session, data) {
  // TODO(te): { student_code } → { user_id, student_code, display_name, class_group, level,
  //            can_borrow, reason, borrowed_count, max_books, overdue_count, loans }
  //   ยืมไม่ได้ให้ตอบ can_borrow: false พร้อม reason ภาษาไทย (ไม่ต้อง throw) เพื่อให้หน้าเคาน์เตอร์แสดงได้
  return notImplemented_('findMember', 'เต');
}

function borrow(session, data) {
  // TODO(te): { student_code, book_ids } → { loans: [{ transaction_id, book_id, title, due_date }] }
  //   ตรวจกติกาตามลำดับใน docs/rules.md ทุกเล่มก่อน ถ้าเล่มใดไม่ผ่านต้องไม่บันทึกเล่มไหนเลย
  //   อ่าน Books และ Transactions ครั้งเดียว · nextId('TX') · available_copies - 1 · logAudit
  return notImplemented_('borrow', 'เต');
}

function returnBook(session, data) {
  // TODO(te): { transaction_id } → { late_days, fine_amount }
  //   ต้องเป็น Borrowed หรือ Overdue · return_date = todayBkk() · calcFine(due_date, return_date)
  //   status = Returned · available_copies + 1 · logAudit
  return notImplemented_('returnBook', 'เต');
}

function listLoans(session, data) {
  // TODO(te): { status, class_group, page, page_size } → { items: [loan], total, page } ใหม่สุดก่อน
  return notImplemented_('listLoans', 'เต');
}

function myLoans(session) {
  // TODO(te): เฉพาะรายการของ session.user_id เท่านั้น → { current: [loan], history: [loan] }
  return notImplemented_('myLoans', 'เต');
}
