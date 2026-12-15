/**
 * ไฟล์: gas/Dashboard.gs
 * ผู้รับผิดชอบหลัก: วิทย์ · ใบงาน W4 · สัปดาห์ 7 (ทำคู่กับใบตองที่ทำหน้า Dashboard)
 */

function getDashboard(session) {
  // TODO(wit): คืน { summary: { titles, copies, on_loan, overdue, members },
  //                  daily: [{ date, count }] 30 วันล่าสุด (รวมวันที่เป็น 0),
  //                  by_class: [{ class_group, count }], top_books: [{ book_id, title, count }] 5 อันดับ }
  //   อ่านแต่ละแท็บครั้งเดียว · เก็บผลใน CacheService 300 วินาที
  return notImplemented_('getDashboard', 'วิทย์');
}
