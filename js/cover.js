/**
 * ไฟล์: js/cover.js
 * ผู้รับผิดชอบหลัก: ออนิว · ใบงาน O2 · สัปดาห์ 5 (ทำคู่กับวิทย์ที่เขียน uploadCover ฝั่ง GAS)
 *
 * resizeImage(file, maxWidth = 600, quality = 0.8) → Promise<string>
 *   คืนค่า base64 ของรูป JPEG ที่ย่อแล้ว โดยไม่มีส่วน "data:image/jpeg;base64,"
 */

async function resizeImage(file, maxWidth = 600, quality = 0.8) {
  // TODO(onew): ทำตามขั้นตอนนี้ (prompt O2)
  //   1. ถ้าไม่ใช่ image/jpeg หรือ image/png ให้ throw new Error('รองรับเฉพาะไฟล์ JPG หรือ PNG')
  //   2. ถ้าใหญ่กว่า 5 MB ให้ throw new Error('ไฟล์ใหญ่เกิน 5 MB')
  //   3. โหลดรูปด้วย createImageBitmap(file) หรือ new Image()
  //   4. วาดลง <canvas> โดยกว้างไม่เกิน maxWidth และคงสัดส่วนเดิม
  //   5. canvas.toDataURL('image/jpeg', quality) แล้วตัดส่วนหน้าเครื่องหมาย , ทิ้ง
  throw new Error('ยังไม่ได้พัฒนาการย่อรูป (ผู้รับผิดชอบ: ออนิว)');
}
