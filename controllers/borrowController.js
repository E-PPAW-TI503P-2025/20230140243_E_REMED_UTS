const { Book, BorrowLog } = require('../models');

// POST /api/borrow - Meminjam buku dengan geolocation (User only)
const borrowBook = async (req, res) => {
    try {
        const { bookId, latitude, longitude } = req.body;
        const userId = req.userId; // Dari middleware userIdCheck

        // Validasi input
        if (!bookId) {
            return res.status(400).json({
                success: false,
                message: 'bookId harus disertakan'
            });
        }

        if (latitude === undefined || longitude === undefined) {
            return res.status(400).json({
                success: false,
                message: 'latitude dan longitude harus disertakan'
            });
        }

        // Cek apakah buku ada
        const book = await Book.findByPk(bookId);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Buku tidak ditemukan'
            });
        }

        // Cek stok buku
        if (book.stock <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Stok buku habis, tidak bisa dipinjam'
            });
        }

        // Kurangi stok buku
        await book.update({
            stock: book.stock - 1
        });

        // Catat transaksi peminjaman beserta lokasinya
        const borrowLog = await BorrowLog.create({
            userId,
            bookId,
            latitude,
            longitude,
            borrowDate: new Date()
        });

        res.status(201).json({
            success: true,
            message: 'Buku berhasil dipinjam',
            data: {
                borrowLog,
                remainingStock: book.stock
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error meminjam buku',
            error: error.message
        });
    }
};

module.exports = {
    borrowBook
};
