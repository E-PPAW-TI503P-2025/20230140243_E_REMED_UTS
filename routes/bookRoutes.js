const express = require('express');
const router = express.Router();
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} = require('../controllers/bookController');
const checkRole = require('../middleware/roleCheck');

// Public routes - Siapa saja bisa akses
router.get('/books', getAllBooks);
router.get('/books/:id', getBookById);

// Admin only routes - Harus ada header x-user-role: admin
router.post('/books', checkRole('admin'), createBook);
router.put('/books/:id', checkRole('admin'), updateBook);
router.delete('/books/:id', checkRole('admin'), deleteBook);

module.exports = router;
