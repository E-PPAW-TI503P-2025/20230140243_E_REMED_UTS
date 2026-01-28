require('dotenv').config();
const { Sequelize } = require('sequelize');

// Konfigurasi koneksi database MySQL dari .env
const sequelize = new Sequelize(
    process.env.DB_NAME || 'library_db',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        logging: false,
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

// Test koneksi database
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('✓ Database connection established successfully.');
        console.log(`  Database: ${process.env.DB_NAME}`);
        console.log(`  Host: ${process.env.DB_HOST}:${process.env.DB_PORT}`);
        console.log(`  User: ${process.env.DB_USER}`);
    } catch (error) {
        console.error('✗ Unable to connect to the database:');
        console.error('Error details:', error.message);
        console.error('\nPlease check your .env file:');
        console.error(`  DB_HOST=${process.env.DB_HOST}`);
        console.error(`  DB_PORT=${process.env.DB_PORT}`);
        console.error(`  DB_NAME=${process.env.DB_NAME}`);
        console.error(`  DB_USER=${process.env.DB_USER}`);
        console.error(`  DB_PASSWORD=${process.env.DB_PASSWORD ? '***' : '(empty)'}`);
    }
};

module.exports = { sequelize, testConnection };
