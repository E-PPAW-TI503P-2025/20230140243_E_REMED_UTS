const { Book } = require('../models');

// GET /api/books - Melihat semua buku (Public)
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.findAll({
            order: [['id', 'ASC']]
        });

        res.json({
            success: true,
            data: books
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error mengambil data buku',
            error: error.message
        });
    }
};

// GET /api/books/:id - Detail buku (Public)
const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Buku tidak ditemukan'
            });
        }

        res.json({
            success: true,
            data: book
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error mengambil detail buku',
            error: error.message
        });
    }
};

// POST /api/books - Tambah buku baru (Admin only)
const createBook = async (req, res) => {
    try {
        const { title, author, stock } = req.body;

        // Validasi input
        if (!title || title.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Title tidak boleh kosong'
            });
        }

        if (!author || author.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Author tidak boleh kosong'
            });
        }

        const book = await Book.create({
            title,
            author,
            stock: stock || 0
        });

        res.status(201).json({
            success: true,
            message: 'Buku berhasil ditambahkan',
            data: book
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error menambahkan buku',
            error: error.message
        });
    }
};

// PUT /api/books/:id - Update buku (Admin only)
const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, stock } = req.body;

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Buku tidak ditemukan'
            });
        }

        // Validasi input
        if (title !== undefined && title.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Title tidak boleh kosong'
            });
        }

        if (author !== undefined && author.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Author tidak boleh kosong'
            });
        }

        await book.update({
            title: title || book.title,
            author: author || book.author,
            stock: stock !== undefined ? stock : book.stock
        });

        res.json({
            success: true,
            message: 'Buku berhasil diupdate',
            data: book
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error mengupdate buku',
            error: error.message
        });
    }
};

// DELETE /api/books/:id - Hapus buku (Admin only)
const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Buku tidak ditemukan'
            });
        }

        await book.destroy();

        res.json({
            success: true,
            message: 'Buku berhasil dihapus'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error menghapus buku',
            error: error.message
        });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};
