/**
 * ไฟล์: js/books.js
 * ผู้รับผิดชอบหลัก: ออนิว · ใบงาน O2 · สัปดาห์ 5
 * API ที่ใช้: searchBooks, listCategories, saveBook, deactivateBook (ลี) · uploadCover (วิทย์)
 *
 * สถานะ: แสดงตาราง เพิ่ม และแก้ไขหนังสือแบบพื้นฐานได้แล้ว ส่วนที่ยังต้องทำมีป้าย TODO(onew)
 */

const user = requireLogin(['librarian', 'admin']);
let books = [];
let categories = [];

async function loadBooks() {
  try {
    const q = document.getElementById('q').value.trim();
    const r = await api('searchBooks', { q, page: 1, page_size: 100 });
    books = r.items;
    document.getElementById('book-rows').innerHTML = books.map(b => `
      <tr>
        <td>${escapeHtml(b.book_id)}</td>
        <td>${escapeHtml(b.title)}</td>
        <td>${escapeHtml(b.author)}</td>
        <td>${escapeHtml(b.category_name)}</td>
        <td>${escapeHtml(b.call_number)}</td>
        <td>${b.available_copies} / ${b.total_copies}</td>
        <td><button class="btn btn-sm btn-secondary" type="button" data-edit="${escapeHtml(b.book_id)}">แก้ไข</button></td>
      </tr>`).join('') || '<tr><td colspan="7" class="empty-state">ไม่พบหนังสือ</td></tr>';
  } catch (e) { toast(e.message, 'error'); }
}

function openForm(book) {
  document.getElementById('modal-title').textContent = book ? 'แก้ไขหนังสือ' : 'เพิ่มหนังสือ';
  const f = (id, v) => { document.getElementById(id).value = v ?? ''; };
  f('book_id', book && book.book_id);
  f('title', book && book.title);
  f('author', book && book.author);
  f('isbn', book && book.isbn);
  f('publisher', book && book.publisher);
  f('pub_year', book && book.pub_year ? Number(book.pub_year) + 543 : '');
  f('category_id', book ? book.category_id : (categories[0] || {}).category_id);
  f('call_number', book && book.call_number);
  f('shelf', book && book.shelf);
  f('total_copies', book ? book.total_copies : 1);
  document.getElementById('cover').value = '';
  document.getElementById('form-error').textContent = '';
  document.getElementById('book-modal').hidden = false;
  document.getElementById('title').focus();
}
function closeForm() { document.getElementById('book-modal').hidden = true; }

async function saveForm(e) {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const errBox = document.getElementById('form-error');
  // TODO(onew): ตรวจข้อมูลก่อนส่ง: ISBN 10 หรือ 13 หลัก · จำนวนเล่มเป็นจำนวนเต็ม >= 1 · ปีที่พิมพ์ 4 หลัก
  if (!v('title')) { errBox.textContent = 'กรุณาใส่ชื่อเรื่อง'; return; }
  const saveBtn = document.getElementById('save-btn');
  setBusy(saveBtn, true, 'กำลังบันทึก…');
  try {
    const r = await api('saveBook', {
      book_id: v('book_id'), title: v('title'), author: v('author'), isbn: v('isbn'), publisher: v('publisher'),
      pub_year: v('pub_year') ? Number(v('pub_year')) - 543 : '',      // ผู้ใช้กรอก พ.ศ. แต่เก็บ ค.ศ.
      category_id: v('category_id'), call_number: v('call_number'), shelf: v('shelf'),
      total_copies: Number(v('total_copies'))
    });
    const file = document.getElementById('cover').files[0];
    if (file) {
      // TODO(onew): เรียก resizeImage(file) จาก js/cover.js แล้ว api('uploadCover', { book_id: r.book_id, base64, mime_type: 'image/jpeg' })
      toast('ยังไม่ได้ทำการอัปโหลดรูปปก', 'info');
    }
    toast('บันทึกแล้ว', 'success');
    closeForm();
    loadBooks();
  } catch (err) {
    errBox.textContent = err.message;
  } finally {
    setBusy(saveBtn, false);
  }
}

// TODO(onew): ปุ่ม "ปิดใช้งาน" ในฟอร์มแก้ไข ยืนยันสองขั้นในหน้า แล้วเรียก api('deactivateBook', { book_id })

document.getElementById('add-btn').addEventListener('click', () => openForm(null));
document.getElementById('cancel-btn').addEventListener('click', closeForm);
document.getElementById('book-form').addEventListener('submit', saveForm);
document.getElementById('search-form').addEventListener('submit', (e) => { e.preventDefault(); loadBooks(); });
document.getElementById('book-rows').addEventListener('click', (e) => {
  const id = e.target.dataset.edit;
  if (id) openForm(books.find(b => b.book_id === id));
});

if (user) {
  renderNav('books.html');
  api('listCategories').then(cats => {
    categories = cats;
    document.getElementById('category_id').innerHTML = cats.map(c => `<option value="${escapeHtml(c.category_id)}">${escapeHtml(c.name_th)}</option>`).join('');
  }).catch(e => toast(e.message, 'error'));
  loadBooks();
}
