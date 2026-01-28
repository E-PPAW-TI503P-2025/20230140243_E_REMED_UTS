// User Portal JavaScript
let allBooks = [];
let currentBorrowBook = null;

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
        document.getElementById('booksGrid').innerHTML = `
            <div class="glass-card" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">❌</div>
                <p style="color: var(--text-muted);">Gagal memuat koleksi buku.</p>
                <p style="color: var(--text-muted); font-size: 0.875rem;">${error.message}</p>
            </div>
        `;
    }
}

// Display books in grid
function displayBooks(books) {
    const grid = document.getElementById('booksGrid');

    if (books.length === 0) {
        grid.innerHTML = `
            <div class="glass-card" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">📚</div>
                <p style="color: var(--text-muted);">Belum ada buku tersedia.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = books.map(book => {
        const isAvailable = book.stock > 0;
        const stockBadgeClass = utils.getStockBadgeClass(book.stock);
        const stockText = utils.getStockText(book.stock);

        return `
            <div class="card" style="animation: slideUp 0.6s ease;">
                <div style="margin-bottom: 1rem; padding: 1rem; background: var(--gradient-primary); border-radius: var(--radius-md); text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 0.5rem;">📖</div>
                    <span class="badge ${stockBadgeClass}">
                        ${stockText}
                    </span>
                </div>
                
                <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--text-primary); min-height: 3rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                    ${escapeHtml(book.title)}
                </h3>
                
                <p style="color: var(--text-secondary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.125rem;">✍️</span>
                    <span>${escapeHtml(book.author)}</span>
                </p>
                
                <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.1);">
                    <div>
                        <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.25rem;">Stok Tersedia</p>
                        <p style="font-size: 1.5rem; font-weight: 700; color: var(--primary-light);">${book.stock}</p>
                    </div>
                    <button 
                        class="btn ${isAvailable ? 'btn-success' : 'btn-outline'}" 
                        style="padding: 0.75rem 1.5rem;"
                        onclick="openBorrowModal(${book.id})"
                        ${!isAvailable ? 'disabled' : ''}
                    >
                        ${isAvailable ? '📖 Pinjam' : '❌ Habis'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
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

// Open Borrow Modal
function openBorrowModal(bookId) {
    const book = allBooks.find(b => b.id === bookId);

    if (!book) {
        utils.showNotification('Buku tidak ditemukan!', 'error');
        return;
    }

    if (book.stock <= 0) {
        utils.showNotification('Maaf, stok buku habis!', 'error');
        return;
    }

    currentBorrowBook = book;

    // Display book details
    document.getElementById('bookDetails').innerHTML = `
        <div style="background: var(--gradient-primary); padding: 1.5rem; border-radius: var(--radius-md); text-align: center; color: white;">
            <div style="font-size: 3rem; margin-bottom: 0.5rem;">📖</div>
            <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${escapeHtml(book.title)}</h3>
            <p style="opacity: 0.9; margin-bottom: 0.5rem;">oleh ${escapeHtml(book.author)}</p>
            <p style="font-size: 0.875rem; opacity: 0.8;">Stok tersedia: ${book.stock} buku</p>
        </div>
    `;

    // Reset location info
    document.getElementById('locationInfo').innerHTML = `
        <p style="margin-bottom: 0.5rem;">
            Untuk meminjam buku, kami memerlukan lokasi Anda saat ini.
        </p>
        <p style="font-size: 0.875rem; color: var(--text-muted);">
            Klik tombol di bawah untuk mendapatkan lokasi otomatis.
        </p>
    `;

    document.getElementById('borrowModal').classList.add('active');
}

// Close Borrow Modal
function closeBorrowModal() {
    document.getElementById('borrowModal').classList.remove('active');
    currentBorrowBook = null;
}

// Handle Borrow Book with Geolocation
async function handleBorrowBook() {
    if (!currentBorrowBook) {
        utils.showNotification('Tidak ada buku yang dipilih!', 'error');
        return;
    }

    const userId = parseInt(document.getElementById('userIdInput').value);

    if (!userId || userId < 1) {
        utils.showNotification('User ID tidak valid!', 'error');
        return;
    }

    // Check if geolocation is supported
    if (!navigator.geolocation) {
        utils.showNotification('Browser Anda tidak mendukung geolocation!', 'error');
        return;
    }

    // Show loading in location info
    document.getElementById('locationInfo').innerHTML = `
        <div style="text-align: center; padding: 1rem;">
            <div class="loading" style="margin: 0 auto;"></div>
            <p style="margin-top: 1rem; color: var(--text-secondary);">Mendapatkan lokasi Anda...</p>
        </div>
    `;

    // Get user's location
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            // Update location info
            document.getElementById('locationInfo').innerHTML = `
                <div style="background: rgba(67, 233, 123, 0.1); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid rgba(67, 233, 123, 0.3);">
                    <p style="color: var(--text-primary); margin-bottom: 0.5rem;">
                        ✅ Lokasi berhasil didapatkan!
                    </p>
                    <p style="font-size: 0.875rem; color: var(--text-secondary);">
                        📍 Lat: ${latitude.toFixed(6)}, Long: ${longitude.toFixed(6)}
                    </p>
                </div>
            `;

            // Proceed with borrowing
            try {
                utils.showLoading();

                await borrowAPI.borrowBook(userId, currentBorrowBook.id, latitude, longitude);

                utils.hideLoading();
                utils.showNotification('✅ Buku berhasil dipinjam!', 'success');
                closeBorrowModal();

                // Reload books to update stock
                loadBooks();
            } catch (error) {
                utils.hideLoading();
                utils.showNotification(`❌ Gagal meminjam buku: ${error.message}`, 'error');
            }
        },
        (error) => {
            let errorMessage = 'Gagal mendapatkan lokasi.';

            switch (error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'Anda menolak akses lokasi. Mohon izinkan akses lokasi untuk meminjam buku.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'Informasi lokasi tidak tersedia.';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'Waktu permintaan lokasi habis.';
                    break;
            }

            document.getElementById('locationInfo').innerHTML = `
                <div style="background: rgba(239, 68, 68, 0.1); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid rgba(239, 68, 68, 0.3);">
                    <p style="color: var(--text-primary); margin-bottom: 0.5rem;">
                        ❌ ${errorMessage}
                    </p>
                    <p style="font-size: 0.875rem; color: var(--text-muted);">
                        Silakan coba lagi atau periksa pengaturan browser Anda.
                    </p>
                </div>
            `;

            utils.showNotification(errorMessage, 'error');
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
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
