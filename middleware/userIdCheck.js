// Middleware untuk mengecek dan mengekstrak user ID dari header x-user-id
const checkUserId = (req, res, next) => {
    const userId = req.headers['x-user-id'];

    if (!userId) {
        return res.status(400).json({
            success: false,
            message: 'Header x-user-id tidak ditemukan'
        });
    }

    // Validasi userId adalah angka
    const userIdNum = parseInt(userId);
    if (isNaN(userIdNum)) {
        return res.status(400).json({
            success: false,
            message: 'x-user-id harus berupa angka'
        });
    }

    // Simpan userId ke request untuk digunakan di controller
    req.userId = userIdNum;
    next();
};

module.exports = checkUserId;
