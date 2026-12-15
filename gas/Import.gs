/**
 * ไฟล์: gas/Import.gs
 * ผู้รับผิดชอบหลัก: ลี · ใบงาน L5 · สัปดาห์ 4 (ใช้ createStudentUser ของไอซ์)
 *
 * importStudents: หน้าเว็บอ่านไฟล์ Excel เองแล้วส่งมาเฉพาะ 15 ฟิลด์ ครั้งละไม่เกิน 200 แถว
 *   คำขอ: { batch_id, file_name, rows: [student], is_last }
 *   คำตอบ: { added, updated, skipped, new_users: [{ student_code, display_name, class_group, temp_password }] }
 */

function importStudents(session, data) {
  // TODO(lee): ตามใบงาน L5
  //   1. อ่าน Students ครั้งเดียว ทำ map ตาม student_code
  //   2. มีอยู่แล้ว = อัปเดต (นับ updated) · ไม่มี = เพิ่ม (นับ added) · ใส่ import_batch_id, imported_at
  //   3. ทุกแถวเรียก createStudentUser(student) ของไอซ์ เก็บผลที่ created = true ลง new_users
  //   4. เขียนลง Sheet ทีละหลายแถว (writeRows) ไม่ใช่ทีละแถว
  //   5. ถ้า is_last ให้เขียน ImportLog 1 แถว (เก็บยอดรวมระหว่างรอบใน CacheService ตาม batch_id)
  //   ห้าม Logger.log ข้อมูลนักเรียน
  return notImplemented_('importStudents', 'ลี');
}
