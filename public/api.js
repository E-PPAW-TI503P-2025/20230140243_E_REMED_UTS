// API Service Layer for Library System
const API_BASE_URL = 'http://localhost:3000/api';

// API Helper Functions
const api = {
    // GET request
    async get(endpoint) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API GET Error:', error);
            throw error;
        }
    },

    // POST request
    async post(endpoint, body, headers = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...headers
                },
                body: JSON.stringify(body)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API POST Error:', error);
            throw error;
        }
    },

    // PUT request
    async put(endpoint, body, headers = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    ...headers
                },
                body: JSON.stringify(body)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API PUT Error:', error);
            throw error;
        }
    },

    // DELETE request
    async delete(endpoint, headers = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    ...headers
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API DELETE Error:', error);
            throw error;
        }
    }
};

// Book API Functions
const bookAPI = {
    // Get all books
    async getAll() {
        return await api.get('/books');
    },

    // Get book by ID
    async getById(id) {
        return await api.get(`/books/${id}`);
    },

    // Create new book (Admin only)
    async create(bookData) {
        return await api.post('/books', bookData, {
            'x-user-role': 'admin'
        });
    },

    // Update book (Admin only)
    async update(id, bookData) {
        return await api.put(`/books/${id}`, bookData, {
            'x-user-role': 'admin'
        });
    },

    // Delete book (Admin only)
    async delete(id) {
        return await api.delete(`/books/${id}`, {
            'x-user-role': 'admin'
        });
    }
};

// Borrow API Functions
const borrowAPI = {
    // Borrow a book (User only)
    async borrowBook(userId, bookId, latitude, longitude) {
        return await api.post('/borrow', {
            bookId,
            latitude,
            longitude
        }, {
            'x-user-role': 'user',
            'x-user-id': userId.toString()
        });
    }
};

// Utility Functions
const utils = {
    // Show notification
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },

    // Show loading overlay
    showLoading() {
        const overlay = document.createElement('div');
        overlay.className = 'loading-overlay';
        overlay.id = 'loading-overlay';
        overlay.innerHTML = '<div class="loading"></div>';
        document.body.appendChild(overlay);
    },

    // Hide loading overlay
    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.remove();
        }
    },

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    // Get stock badge class
    getStockBadgeClass(stock) {
        if (stock > 5) return 'badge-success';
        if (stock > 0) return 'badge-warning';
        return 'badge-danger';
    },

    // Get stock text
    getStockText(stock) {
        if (stock > 5) return 'Tersedia';
        if (stock > 0) return 'Terbatas';
        return 'Habis';
    }
};
