# API Contract v0.1
Transport: google.script.run ผ่าน public gateway ที่ allowlist action. ทุก request ตรวจ identity/role/ownership, validate input; ส่งเฉพาะฟิลด์จำเป็น. เวลาเป็น ISO string (ไม่ส่ง Date object). ไม่ส่ง stack trace หรือ secrets.

```json
{"success":true,"code":"OK","message":"สำเร็จ","data":{},"meta":{"requestId":"uuid","durationMs":120,"cached":false}}
```
Error codes: AUTH_REQUIRED, FORBIDDEN, VALIDATION_ERROR, NOT_FOUND, CONFLICT, POLICY_DENIED, FILE_TOO_LARGE, QUOTA_EXCEEDED, BUSY, INTERNAL_ERROR. BUSY อาจ retry ด้วย backoff; mutation retry ต้องใช้ requestId เดิม.

| Action | Input | Output | Role / priority |
|---|---|---|---|
| getBootstrap | {} | identity, capabilities, minimal config | authenticated P0 |
| getMyLoans | {} | active loans, dueAt, serverNow | self P1 |
| getAccountStatus | {} | account/borrow status | self P0 |
| searchBooks | query, filters, page, pageSize | items, pagination | catalog P1 |
| getBookDetail | bibId | bibliography, availability | catalog P3 |
| checkoutBook | memberId, barcode, requestId | loanId, dueAt | staff P0 |
| returnBook | barcode, requestId | loanId, returnedAt | staff P0 |
| renewLoan | loanId, requestId | dueAt | self/staff P1 |
| reserveBook | bibId, requestId | reservationId, status | self P1 |
| recordVisit | memberToken, direction, requestId | visitId, status | authorized kiosk P0 |
| getUnreadNotifications | page | items, unreadCount | self P1 |
| getDashboardSummary | dateRange | aggregated metrics | staff/executive P2 |
| getLoanHistory | page, pageSize | items, pagination | self/authorized staff P3 |
| createImportJob | type, validatedRowsRef, requestId | jobId | importer P3 |
| getJobStatus | jobId | state, processed, errors | owner/admin P3 |
| uploadFile | metadata + supported upload transport | fileId | authorized P3 |
| getFileMetadata | fileId | allowed metadata | authorized P3 |
| updateFilePolicy | policy, requestId | version | admin P3 |
| generateReportJob | filters, requestId | jobId | reporting P3 |

processImportBatch_, backup_, reconcileTransactions_ เป็น private worker ไม่เปิด browser call. Upload transport ต้องทดสอบจริงก่อน freeze API; form/blob สำหรับไฟล์เล็ก, resumable สำหรับไฟล์ใหญ่เมื่อออกแบบสิทธิ์เรียบร้อย. Mutation ไม่เชื่อ actor/role ที่ client ส่งมา.
