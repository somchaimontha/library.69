/**
 * ไฟล์: gas/Books.gs
 * ผู้รับผิดชอบหลัก: ลี · ใบงาน L6 · สัปดาห์ 5 (ทำคู่กับออนิวที่ทำหน้าค้นหาและฟอร์มหนังสือ)
 *
 * รูปแบบคำขอ/คำตอบ: docs/api.md · ตัวอย่างคำตอบที่ถูกต้อง: js/mock.js
 * listCategories เขียนไว้ให้เป็นตัวอย่างวิธีใช้ Db.gs แล้ว
 */

function listCategories(session) {
  return getRows('Categories')
    .sort((a, b) => Number(a.sort_order) - Number(b.sort_order))
    .map(c => ({ category_id: String(c.category_id), name_th: String(c.name_th) }));
}

function searchBooks(session, data) {
  // TODO(lee): { q, category_id, page, page_size } → { items: [book], total, page }
  //   ค้น q ใน title, author, isbn แบบไม่สนตัวพิมพ์ · เฉพาะ is_active · เรียงตามชื่อ (localeCompare 'th')
  //   page_size ค่าเริ่มต้น 12 · ใส่ category_name ให้ทุกเล่ม
  return notImplemented_('searchBooks', 'ลี');
}

function getBook(session, data) {
  // TODO(lee): { book_id } → book · ไม่พบ → appError('E_NOT_FOUND', 'หนังสือ ' + book_id)
  return notImplemented_('getBook', 'ลี');
}

function saveBook(session, data) {
  // TODO(lee): book_id ว่าง = เพิ่มใหม่ (nextId('BK'), available_copies = total_copies)
  //   แก้ไข = ปรับ available_copies ตามส่วนต่างของ total_copies · ถ้าติดลบ → E_VALIDATION
  //   ตรวจ title ต้องมี · total_copies จำนวนเต็ม >= 1 · isbn 10 หรือ 13 หลักหรือว่าง · logAudit
  //   คืน { book_id }
  return notImplemented_('saveBook', 'ลี');
}

function deactivateBook(session, data) {
  // TODO(lee): ตั้ง is_active = FALSE (ไม่ลบแถวจริง) · logAudit · คืน {}
  return notImplemented_('deactivateBook', 'ลี');
}
