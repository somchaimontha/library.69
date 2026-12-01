# Admin Security: การจัดการสิทธิ์และการปรับค่าผ่าน Browser
Version 0.1 — Draft for review (เจ้าของ: ไอซ์ SEC-02/SEC-03; ผู้ตรวจ: เฟิร์ส, ครู)

เอกสารนี้ขยาย [SECURITY_POLICY](SECURITY_POLICY.md) สำหรับเมนูหลังบ้าน **Permissions** และ **Settings** (รวม File Policy, Loan Policy, Kiosk) ที่ผู้ดูแลแก้ไขผ่านหน้าเว็บ. หลักการ: browser เป็นเพียงหน้าจอกรอกคำขอ — **ทุกการตัดสินสิทธิ์ การตรวจค่า และการบันทึก ทำที่ server เท่านั้น**.

## 1. หลักการพื้นฐาน
1. **Server เป็นผู้ตัดสิน**: ซ่อนปุ่ม/เมนูใน UI เป็นเพียงความสะดวก ไม่ใช่การป้องกัน. ทุก action ตรวจ identity → role → permission → ownership/scope ใหม่ทุกครั้ง.
2. **Default deny**: action หรือ setting key ที่ไม่อยู่ใน allowlist ถูกปฏิเสธ (`FORBIDDEN` / `VALIDATION_ERROR`).
3. **ไม่เชื่อข้อมูลจาก client**: actor, role, เวลา, ค่าเดิม (before) และสิทธิ์ ต้องอ่านจาก server เสมอ. client ส่งเฉพาะ `key`, `newValue`, `expectedVersion`, `reason`, `requestId`.
4. **Least privilege**: ให้สิทธิ์เท่าที่จำเป็นต่องาน; สิทธิ์สูงมีจำนวนผู้ถือน้อยที่สุด.
5. **ทุกการเปลี่ยนแปลงตรวจสอบย้อนหลังได้**: audit ทุกครั้ง ทั้งสำเร็จและถูกปฏิเสธ.
6. **ไม่ cache การตัดสินสิทธิ์**: cache ได้เฉพาะ role/permission map พร้อม invalidate ทันทีเมื่อมีการแก้ และยังตรวจสถานะบัญชีจากแหล่งจริงสำหรับ action ระดับ High/Critical.

## 2. โมเดลสิทธิ์ (RBAC)
- สิทธิ์ผูกกับ **action** (เช่น `settings.update.loanPolicy`, `role.assign`) ในตาราง PERMISSIONS; role เป็นกลุ่มของ permission. โค้ดตรวจ permission ไม่ตรวจชื่อ role ตรง ๆ.
- ผู้ใช้หนึ่งคนมี role เดียวต่อ environment (ลดความสับสน); บัญชีที่ `status` ไม่ใช่ ACTIVE ถูกปฏิเสธทุก action.

| Role | Permissions | Settings | หมายเหตุ |
|---|---|---|---|
| Super Admin | มอบ/ถอน role ทุกระดับ | ทุก key ที่แก้ผ่าน browser ได้ | จำนวน 2–3 คน; บัญชี MFA บังคับ |
| Librarian | มอบ/ถอน Staff เท่านั้น | Loan policy (ต้องอนุมัติ), ปฏิทินวันหยุด, ข่าว/แบนเนอร์ | ไม่แก้ File/Storage policy |
| Staff | — | — | ใช้งานตามงานที่ได้รับมอบหมาย |
| Executive | ดูรายชื่อผู้ถือสิทธิ์ (read-only) | ดูค่า (read-only) | ไม่เห็นข้อมูลรายบุคคลเกินจำเป็น |
| Teacher/Student/Guest/Kiosk | — | — | ไม่มีเมนูนี้ |

### กฎป้องกันการยกระดับสิทธิ์
- **ห้ามแก้สิทธิ์ตัวเอง** (ทั้งเพิ่มและลด) — ต้องให้ผู้ดูแลอีกคนทำ.
- **ห้ามมอบ role ที่สูงกว่าหรือเท่ากับของตนเอง** ยกเว้น Super Admin มอบ Super Admin ได้โดยต้องผ่าน **two-person rule** (Super Admin อีกคนอนุมัติภายใน 24 ชม. มิฉะนั้นคำขอหมดอายุ).
- **ห้ามถอน Super Admin คนสุดท้าย** และห้ามปิดบัญชีที่ทำให้ไม่มี Super Admin ที่ ACTIVE เหลือ.
- การเปลี่ยน role มีผลกับคำขอถัดไปทันที (invalidate cache); ไม่มี session token ค้างที่ใช้สิทธิ์เดิมได้.
- มอบสิทธิ์ได้เฉพาะบัญชีโดเมนสถานศึกษาที่มีอยู่ใน USERS; ไม่สร้างผู้ใช้ใหม่จากช่อง email อิสระ.
- เปลี่ยน role จะแจ้งเตือน (อีเมล/แจ้งเตือนในระบบ) ไปยังเจ้าของบัญชีและ Super Admin ทุกคน.

## 3. การจัดระดับ Settings
Server มี **settings registry** (ในโค้ด ไม่ใช่ในชีต) กำหนดต่อ key: ชนิดข้อมูล, ช่วงค่า, hard cap, ระดับความเสี่ยง, permission ที่ต้องใช้. key ที่ไม่อยู่ใน registry แก้ไม่ได้แม้มีแถวใน SETTINGS.

| ระดับ | ตัวอย่าง key | เงื่อนไขเพิ่มเติม |
|---|---|---|
| Low | ข้อความหน้าแรก, ข่าว, ลำดับหนังสือแนะนำ | audit |
| Medium | วันหยุด, ระยะเวลาแจ้งเตือนก่อนครบกำหนด, pageSize (≤ maxPageSize) | audit + reason |
| High | Loan policy, File/Storage policy, quota, kiosk allowed actions, cache TTL | reason + ยืนยันซ้ำในหน้าจอ + แจ้ง Super Admin; loan policy ต้อง `approved` จากครู/บรรณารักษ์ก่อนมีผล |
| Critical | role/permission mapping, การเปิด fines, การเปิด Guest catalog | two-person rule + แจ้งครู |
| **ห้ามแก้ผ่าน browser** | ENV, *_DB_ID, ROOT_FOLDER_ID, SCHEMA_VERSION, deployment/execute-as, trigger, hard cap ของ upload, secrets | แก้ผ่าน Script Properties / โค้ด + PR + ครูอนุมัติเท่านั้น และไม่ส่งค่าเหล่านี้ไป client |

ค่าตัวเลขต้องอยู่ภายใน hard cap ที่กำหนดในโค้ด (เช่น `cover.maxBytes` ≤ hard cap ใน [FILE_STORAGE_POLICY](FILE_STORAGE_POLICY.md)); admin ตั้งเกินไม่ได้แม้มีสิทธิ์.

## 4. ขั้นตอนการปรับค่าที่ server (ทุก key)
1. ตรวจ identity (`Session.getActiveUser()` ว่าง → `AUTH_REQUIRED`) และสถานะบัญชี.
2. ตรวจ permission ของ key ใน registry → ไม่ผ่าน `FORBIDDEN` + audit denied.
3. ตรวจ `requestId` ใน TX_JOURNAL → ซ้ำ ให้คืนผลเดิม (idempotent).
4. Validate `newValue` ตามชนิด/ช่วง/hard cap/enum; ข้อความ trim, จำกัดความยาว, ปฏิเสธค่าขึ้นต้น `= + - @` สำหรับค่าที่จะเขียนลงชีต (formula injection) หรือเขียนแบบ RAW.
5. `LockService` → อ่านค่าปัจจุบัน → เทียบ `expectedVersion` (optimistic concurrency); ไม่ตรง → `CONFLICT` ให้ผู้ใช้โหลดค่าใหม่ ไม่เขียนทับงานคนอื่น.
6. เขียนค่าใหม่ + `version + 1` + `updated_by` + `updated_at`; ระดับ Critical บันทึกเป็น **pending** จนกว่าผู้อนุมัติคนที่สองยืนยัน.
7. เขียน AUDIT_LOGS: actor, key, before/after (ตัดหรือ mask ค่าที่อ่อนไหว), reason, requestId, result.
8. Invalidate cache ที่เกี่ยวข้อง แล้วคืน `{version, effectiveAt}`. UI แสดงสำเร็จหลัง server ยืนยันเท่านั้น.

**Rollback**: หน้าประวัติแสดงค่าเก่าจาก audit; "ย้อนกลับ" คือการ update ครั้งใหม่ที่ผ่านขั้นตอนเดียวกันทั้งหมด (ไม่ใช่ลบประวัติ).

## 5. ความปลอดภัยฝั่ง Browser
- **XSS**: แสดงชื่อผู้ใช้/ค่า setting ด้วย `textContent` หรือ escape; ไม่ใช้ `innerHTML` กับข้อมูลที่มาจากผู้ใช้หรือชีต. ข้อความข่าว/แบนเนอร์ถ้าอนุญาต rich text ให้ใช้ allowlist tag จำกัดและ sanitize ฝั่ง server. HtmlService ใช้ `XFrameOptionsMode` ค่าเริ่มต้น (ไม่เปิด ALLOWALL) เว้นแต่มีเหตุผลและอนุมัติ.
- **ไม่เก็บสิ่งสำคัญใน browser**: ไม่เก็บ role/permission/ค่า config ใน localStorage เพื่อใช้ตัดสินสิทธิ์; ไม่ส่ง Drive ID ส่วนตัว, OAuth token หรือ Script Properties ไป client. `getBootstrap` ส่ง `capabilities` ไว้แสดง UI เท่านั้น.
- **การแก้ไขผ่าน DevTools ไม่ได้ผล**: ผู้ใช้ที่แก้ HTML/JS เพื่อเปิดปุ่มที่ซ่อน หรือเรียก `google.script.run` ตรง ต้องถูก server ปฏิเสธเหมือนกัน — ทดสอบกรณีนี้ทุก action (ดู T18).
- **Public functions จำกัด**: เปิดเฉพาะ gateway; ฟังก์ชันแก้สิทธิ์/ค่าเป็น action ใน allowlist; helper ลงท้าย `_` เรียกจาก browser ไม่ได้.
- **ยืนยันการกระทำเสี่ยง**: High/Critical แสดงค่าเดิม→ค่าใหม่ ผลกระทบ และให้พิมพ์ยืนยันหรือกดยืนยันครั้งที่สอง; ไม่ทำ auto-save สำหรับหน้า Permissions/Settings.
- **Rate limit**: จำกัดจำนวน mutation ต่อผู้ใช้ต่อนาที (เช่น 20) ด้วย CacheService; เกิน → `BUSY` + audit.
- **Kiosk**: เครื่อง kiosk ใช้บัญชี/role แยกที่ทำได้เฉพาะ `recordVisit`; ไม่มีเมนูหลังบ้าน แม้เปิด URL admin โดยตรง.
- ใช้บน browser/เครื่องที่วิทยาลัยดูแล; ผู้ดูแลออกจากระบบ Google เมื่อใช้เครื่องร่วม.

## 6. API ที่เสนอเพิ่ม (รอ SA-06 อนุมัติก่อน freeze)
| Action | Input | Output | Permission |
|---|---|---|---|
| getSettings | group | items (key, value, version, editable) — ไม่รวม key ต้องห้าม | settings.read |
| updateSetting | key, newValue, expectedVersion, reason, requestId | version, effectiveAt / pendingApprovalId | ตาม registry |
| approveChange | pendingApprovalId, decision, requestId | result | role.approve (คนละคนกับผู้ขอ) |
| listRoleAssignments | page, filters | items (ไม่รวมข้อมูลส่วนตัวเกินจำเป็น) | role.read |
| assignRole | userId, roleId, reason, requestId | result / pendingApprovalId | role.assign + กฎข้อ 2 |
| getChangeHistory | key or userId, page | audit items | audit.read |

`updateFilePolicy` ใน [API_CONTRACT](API_CONTRACT.md) ควรรวมเป็น `updateSetting` กลุ่ม file policy เพื่อใช้ขั้นตอนเดียวกัน.

## 7. ข้อเสนอเพิ่มฟิลด์ในฐานข้อมูล
- SETTINGS: เพิ่ม `updated_by`, `updated_at`, `approved_by`, `status` (ACTIVE/PENDING).
- เพิ่มตาราง `PENDING_APPROVALS`: approval_id, type, payload_hash, requested_by, requested_at, expires_at, approved_by, status.
- USERS: เพิ่ม `role_updated_at`, `role_updated_by`.
ทั้งหมดต้องผ่าน DE-01 และ migration ที่รันซ้ำได้.

## 8. การทดสอบ (เพิ่มต่อจาก TEST_PLAN)
| ID | Test | Expected |
|---|---|---|
| T18 | Staff/Student เรียก `updateSetting`/`assignRole` ผ่าน DevTools | FORBIDDEN; ค่าไม่เปลี่ยน; มี audit denied |
| T19 | ผู้ดูแลมอบสิทธิ์ให้ตัวเอง / มอบ role สูงกว่าตน | ปฏิเสธ |
| T20 | ถอน Super Admin คนสุดท้าย | ปฏิเสธ |
| T21 | สองคนแก้ key เดียวกันพร้อมกัน | คนหนึ่งได้ CONFLICT; ไม่มีการเขียนทับเงียบ |
| T22 | ค่าเกิน hard cap / ชนิดผิด / ขึ้นต้นด้วย `=` | VALIDATION_ERROR; ไม่มีสูตรในชีต |
| T23 | key ที่ไม่อยู่ใน registry หรือ key ต้องห้าม (เช่น MASTER_DB_ID) | ปฏิเสธ และไม่ถูกส่งออกใน getSettings |
| T24 | ถอน role แล้วผู้ใช้เดิมเรียก action ทันที | ปฏิเสธในคำขอถัดไป |
| T25 | ข้อความข่าวมี `<script>` / `onerror=` | แสดงเป็นข้อความ ไม่ทำงาน |
| T26 | Critical change ไม่มีผู้อนุมัติภายในเวลา / ผู้ขออนุมัติเอง | หมดอายุ / ปฏิเสธ |
| T27 | retry `updateSetting` ด้วย requestId เดิม | version เพิ่มครั้งเดียว |

## 9. การทบทวนสิทธิ์เป็นระยะ
ทุกภาคเรียน (หรือเมื่อมีการเปลี่ยนบุคลากร) Super Admin ส่งออกรายชื่อผู้ถือสิทธิ์ให้ครูตรวจ; ถอนสิทธิ์ผู้ที่พ้นหน้าที่ภายใน 1 วันทำการ; ตรวจ audit ของ High/Critical changes. ผลการทบทวนบันทึกไว้โดยไม่เผยแพร่ข้อมูลส่วนบุคคล.
