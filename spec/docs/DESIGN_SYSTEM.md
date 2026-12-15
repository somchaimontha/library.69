# Design System
Modern Academic / Glassmorphism แบบพอดี. Dark: #0B1224, primary #2563EB, accent #8B5CF6, teal #14B8A6, light #F8FAFC. Noto Sans Thai/Prompt + Inter. สีสถานะต้องมีข้อความ/icon ประกอบ.

Student: mobile-first, bottom navigation (home/search/loans/card/account), search hero, active loan countdown, notifications, book cards. Admin: sidebar, dashboard KPI, filters, paginated table, scan-first circulation, upload policy editor, progress/error details. Kiosk: ปุ่มเข้า/ออกใหญ่, feedback สั้น, ไม่เปิดเผยชื่อเต็มบนจอสาธารณะ.

Animations: hover lift 2–4px, transition 150–250ms, glow เฉพาะ primary action, skeleton loading, success toast; รองรับ prefers-reduced-motion. ไม่ใช้ภาพเคลื่อนไหวบังงานสำคัญ. เป้าหมาย WCAG 2.2 AA: contrast, keyboard, visible focus, labels, screen reader status, responsive. ทุกหน้ามี loading/empty/error/denied states. ไม่ใช้สีอย่างเดียวบอกสถานะ.

ห้ามสร้าง UI ที่อ้างว่า upload/ยืมสำเร็จก่อน server ยืนยัน. ใช้ mock API ระหว่างพัฒนา. ต้นแบบ HTML ใน examples เป็น reference เท่านั้น.
