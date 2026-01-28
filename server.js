const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { testConnection } = require('./config/database');
const { syncDatabase } = require('./models');

// Import routes
const bookRoutes = require('./routes/bookRoutes');
const borrowRoutes = require('./routes/borrowRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static('public'));

// Routes
app.use('/api', bookRoutes);
app.use('/api', borrowRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Library System API with Geolocation',
        endpoints: {
            public: [
                'GET /api/books - Lihat semua buku',
                'GET /api/books/:id - Detail buku'
            ],
            admin: [
                'POST /api/books - Tambah buku (Header: x-user-role: admin)',
                'PUT /api/books/:id - Update buku (Header: x-user-role: admin)',
                'DELETE /api/books/:id - Hapus buku (Header: x-user-role: admin)'
            ],
            user: [
                'POST /api/borrow - Pinjam buku (Header: x-user-role: user, x-user-id: [id])'
            ]
        }
    });
});

// Initialize database dan start server
const startServer = async () => {
    try {
        // Test koneksi database
        await testConnection();

        // Sync models ke database
        await syncDatabase();

        // Start server
        app.listen(PORT, () => {
            console.log(`\n🚀 Server running on http://localhost:${PORT}`);
            console.log(`📚 Library System API is ready!\n`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app;
