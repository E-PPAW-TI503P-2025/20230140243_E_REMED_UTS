// Admin Dashboard JavaScript
let allBooks = [];
let currentDeleteId = null;

// Load books on page load
document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
});

// Load all books
async function loadBooks() {
    try {
        const response = await bookAPI.getAll();
        allBooks = response.data || [];
        displayBooks(allBooks);
    } catch (error) {
        console.error('Error loading books:', error);
        document.getElementById('booksTableBody').innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-muted);">
                    ❌ Gagal memuat data buku. ${error.message}
                </td>
            </tr>
        `;
    }
}

// Display books in table
function displayBooks(books) {
    const tbody = document.getElementById('booksTableBody');

    if (books.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-muted);">
                    📚 Belum ada buku. Tambahkan buku pertama Anda!
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = books.map(book => `
        <tr>
            <td><strong>#${book.id}</strong></td>
            <td><strong>${escapeHtml(book.title)}</strong></td>
            <td>${escapeHtml(book.author)}</td>
            <td><strong>${book.stock}</strong></td>
            <td>
                <span class="badge ${utils.getStockBadgeClass(book.stock)}">
                    ${utils.getStockText(book.stock)}
                </span>
            </td>
            <td>
                <div class="flex gap-1">
                    <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;" onclick="openEditModal(${book.id})">
                        ✏️ Edit
                    </button>
                    <button class="btn btn-danger" style="padding: 0.5rem 1rem; font-size: 0.875rem;" onclick="openDeleteModal(${book.id})">
                        🗑️ Hapus
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Filter books based on search
function filterBooks() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    const filtered = allBooks.filter(book =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );

    displayBooks(filtered);
}

// Open Add Modal
function openAddModal() {
    document.getElementById('addModal').classList.add('active');
    document.getElementById('addBookForm').reset();
}

// Close Add Modal
function closeAddModal() {
    document.getElementById('addModal').classList.remove('active');
}

// Handle Add Book
async function handleAddBook(event) {
    event.preventDefault();

    const title = document.getElementById('addTitle').value.trim();
    const author = document.getElementById('addAuthor').value.trim();
    const stock = parseInt(document.getElementById('addStock').value) || 0;

    if (!title || !author) {
        utils.showNotification('Judul dan penulis harus diisi!', 'error');
        return;
    }

    try {
        utils.showLoading();

        await bookAPI.create({
            title,
            author,
            stock
        });

        utils.hideLoading();
        utils.showNotification('✅ Buku berhasil ditambahkan!', 'success');
        closeAddModal();
        loadBooks();
    } catch (error) {
        utils.hideLoading();
        utils.showNotification(`❌ Gagal menambahkan buku: ${error.message}`, 'error');
    }
}

// Open Edit Modal
function openEditModal(id) {
    const book = allBooks.find(b => b.id === id);

    if (!book) {
        utils.showNotification('Buku tidak ditemukan!', 'error');
        return;
    }

    document.getElementById('editId').value = book.id;
    document.getElementById('editTitle').value = book.title;
    document.getElementById('editAuthor').value = book.author;
    document.getElementById('editStock').value = book.stock;

    document.getElementById('editModal').classList.add('active');
}

// Close Edit Modal
function closeEditModal() {
    document.getElementById('editModal').classList.remove('active');
}

// Handle Edit Book
async function handleEditBook(event) {
    event.preventDefault();

    const id = document.getElementById('editId').value;
    const title = document.getElementById('editTitle').value.trim();
    const author = document.getElementById('editAuthor').value.trim();
    const stock = parseInt(document.getElementById('editStock').value);

    if (!title || !author) {
        utils.showNotification('Judul dan penulis harus diisi!', 'error');
        return;
    }

    try {
        utils.showLoading();

        await bookAPI.update(id, {
            title,
            author,
            stock
        });

        utils.hideLoading();
        utils.showNotification('✅ Buku berhasil diupdate!', 'success');
        closeEditModal();
        loadBooks();
    } catch (error) {
        utils.hideLoading();
        utils.showNotification(`❌ Gagal mengupdate buku: ${error.message}`, 'error');
    }
}

// Open Delete Modal
function openDeleteModal(id) {
    const book = allBooks.find(b => b.id === id);

    if (!book) {
        utils.showNotification('Buku tidak ditemukan!', 'error');
        return;
    }

    currentDeleteId = id;

    document.getElementById('deleteBookInfo').innerHTML = `
        <p style="margin: 0; color: var(--text-primary);"><strong>Judul:</strong> ${escapeHtml(book.title)}</p>
        <p style="margin: 0.5rem 0 0; color: var(--text-primary);"><strong>Penulis:</strong> ${escapeHtml(book.author)}</p>
    `;

    document.getElementById('deleteModal').classList.add('active');
}

// Close Delete Modal
function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
    currentDeleteId = null;
}

// Confirm Delete
async function confirmDelete() {
    if (!currentDeleteId) return;

    try {
        utils.showLoading();

        await bookAPI.delete(currentDeleteId);

        utils.hideLoading();
        utils.showNotification('✅ Buku berhasil dihapus!', 'success');
        closeDeleteModal();
        loadBooks();
    } catch (error) {
        utils.hideLoading();
        utils.showNotification(`❌ Gagal menghapus buku: ${error.message}`, 'error');
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
});
