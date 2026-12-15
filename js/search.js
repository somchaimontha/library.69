/**
 * ไฟล์: js/search.js
 * ผู้รับผิดชอบหลัก: ออนิว · ใบงาน O1 · สัปดาห์ 5
 * API ที่ใช้: listCategories, searchBooks (เจ้าของฝั่ง GAS: ลี)
 *
 * สถานะ: ค้นหาและแสดงการ์ดแบบพื้นฐานได้แล้ว ส่วนที่ยังต้องทำมีป้าย TODO(onew)
 */

const user = requireLogin(['student', 'librarian', 'admin']);
const PAGE_SIZE = 12;
let currentPage = 1;

async function loadCategories() {
  try {
    const cats = await api('listCategories');
    const sel = document.getElementById('category');
    cats.forEach(c => {
      const o = document.createElement('option');
      o.value = c.category_id;
      o.textContent = c.name_th;
      sel.appendChild(o);
    });
  } catch (e) { toast(e.message, 'error'); }
}

async function search(page = 1) {
  const q = document.getElementById('q').value.trim();
  const category_id = document.getElementById('category').value;
  // TODO(onew): แสดง skeleton ระหว่างรอ (class .skeleton)
  try {
    const r = await api('searchBooks', { q, category_id, page, page_size: PAGE_SIZE });
    currentPage = r.page;
    renderResults(r.items);
    renderPager(r.total);
    document.getElementById('result-count').textContent = `พบ ${r.total} รายการ`;
    // TODO(onew): เก็บ q, category, page ไว้ใน URL (?q=&cat=&page=) เพื่อให้กดย้อนกลับได้
  } catch (e) { toast(e.message, 'error'); }
}

function renderResults(items) {
  const box = document.getElementById('results');
  if (!items.length) { box.innerHTML = '<p class="empty-state">ไม่พบหนังสือที่ค้นหา</p>'; return; }
  box.innerHTML = items.map(b => `
    <article class="book-card">
      <img class="book-cover" src="${coverUrl(b.cover_file_id)}" alt="" loading="lazy" onerror="this.src='img/no-cover.svg'">
      <div class="book-title">${escapeHtml(b.title)}</div>
      <div class="book-meta">${escapeHtml(b.author)} · ${escapeHtml(b.call_number)}</div>
      <div class="book-meta">
        <span class="badge ${b.available_copies > 0 ? 'badge-ok' : 'badge-late'}">ว่าง ${b.available_copies} / ${b.total_copies} เล่ม</span>
      </div>
    </article>`).join('');
}

function renderPager(total) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // TODO(onew): ปุ่ม ก่อนหน้า / หน้า X / Y / ถัดไป ที่กดได้จริง (เรียก search(หน้าใหม่))
  document.getElementById('pager').textContent = pages > 1 ? `หน้า ${currentPage} / ${pages}` : '';
}

document.getElementById('search-form').addEventListener('submit', (e) => { e.preventDefault(); search(1); });
// TODO(onew): ค้นหาอัตโนมัติเมื่อพิมพ์ (debounce 300 ms) และเมื่อเปลี่ยนหมวดหมู่

if (user) {
  renderNav('index.html');
  loadCategories();
  search(1);
}
