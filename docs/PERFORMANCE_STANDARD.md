# Performance Standard
เป้าหมายเบื้องต้น ไม่ใช่ผลวัดจริง: shell <=1s, P0/P1 <=3s, search <=2s, cached navigation <=0.5s, initial API <=100 KiB, thumbnail <=100 KiB, page 24, concurrent client requests 3, debounce 350ms. วัด p50/p95, cold/warm, error rate และระบุเครื่อง/เครือข่าย/จำนวนข้อมูล; เกณฑ์รับรองสุดท้ายใช้ผล UAT.

- P0 auth/transactions; P1 active loans/current view; P2 summaries/covers; P3 details/history; P4 jobs. UI ไม่ block เพื่อรอ P2–P4.
- Batch getValues/setValues หรือ Sheets API; pagination ฝั่ง server; อย่าสแกนทุก workbook ต่อคำขอ. หลีกเลี่ยง N+1.
- Cache public config 6h, categories/departments 30m, announcements 5m, recommendations 10m, search 1–3m, summary 1–5m; invalidate เมื่อเขียน. Cache อาจถูก evict ก่อน TTL; fallback storage. แยก key ตาม env/visibility/user; ไม่ cache การตัดสินสิทธิ์จริง.
- ดัชนีเป็น mapping ที่ rebuild ได้; validate row pointer กับ ID; rebuild หลัง sort/migration; fallback เมื่อ stale. หลีกเลี่ยง manual edit production.
- Hot: active loans/current members; Warm: ประวัติปีปัจจุบัน/summary; Cold: archive ปิดแล้ว. เก็บตาม retention ที่อนุมัติ.
- งาน import/report/backup ทำ batch เริ่ม 200 rows; checkpoint + lease + retry จำกัดจำนวน + dead letter; หยุดก่อน execution limit; trigger worker ตัวเดียวต่อ env. ไม่ล็อกระบบระหว่างส่งเมล/อัปโหลด.
- Quota ตรวจจากบัญชีจริงและเอกสาร Google ก่อน deploy; ลด polling; countdown คำนวณ client จาก serverNow/dueAt.

อ้างอิงสำหรับทีม: https://developers.google.com/apps-script/guides/support/best-practices และ https://developers.google.com/apps-script/guides/services/quotas (ตรวจเวอร์ชันปัจจุบันก่อนใช้)
