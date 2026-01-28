const express = require('express');
const router = express.Router();
const { borrowBook } = require('../controllers/borrowController');
const checkRole = require('../middleware/roleCheck');
const checkUserId = require('../middleware/userIdCheck');

// User only route - Harus ada header x-user-role: user dan x-user-id: [id]
router.post('/borrow', checkRole('user'), checkUserId, borrowBook);

module.exports = router;
