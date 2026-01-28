const { sequelize } = require('../config/database');
const Book = require('./Book');
const BorrowLog = require('./BorrowLog');

// Definisi relasi antar model
// Satu buku bisa dipinjam berkali-kali (one-to-many)
Book.hasMany(BorrowLog, {
    foreignKey: 'bookId',
    as: 'borrowLogs'
});

BorrowLog.belongsTo(Book, {
    foreignKey: 'bookId',
    as: 'book'
});

// Sync semua model ke database
const syncDatabase = async () => {
    try {
        await sequelize.sync({ alter: true });
        console.log('✓ All models synchronized successfully.');
    } catch (error) {
        console.error('✗ Error synchronizing models:', error);
    }
};

module.exports = {
    sequelize,
    Book,
    BorrowLog,
    syncDatabase
};
