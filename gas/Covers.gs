/**
 * ไฟล์: gas/Covers.gs
 * ผู้รับผิดชอบหลัก: วิทย์ · ใบงาน W2 · สัปดาห์ 5 (ทำคู่กับออนิวที่ย่อรูปใน js/cover.js)
 *
 * รูปปกเก็บใน Google Drive โฟลเดอร์ COVER_FOLDER_ID (แท็บ Settings) · Sheet เก็บแค่ cover_file_id
 */

function uploadCover(session, data) {
  // TODO(wit): { book_id, base64, mime_type } → { cover_file_id } (prompt W2)
  //   1. mime_type ต้องเป็น image/jpeg หรือ image/png · ขนาดหลังถอดรหัสไม่เกิน 1 MB
  //   2. Utilities.newBlob(Utilities.base64Decode(base64), mime_type, book_id + '.jpg')
  //   3. DriveApp.getFolderById(getSetting('COVER_FOLDER_ID')).createFile(blob)
  //   4. setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW)
  //   5. ย้ายรูปเก่าไปถังขยะ (setTrashed(true)) · updateById Books · logAudit
  return notImplemented_('uploadCover', 'วิทย์');
}
