// Middleware untuk mengecek role dari header x-user-role
const checkRole = (requiredRole) => {
    return (req, res, next) => {
        const userRole = req.headers['x-user-role'];

        if (!userRole) {
            return res.status(403).json({
                success: false,
                message: 'Header x-user-role tidak ditemukan'
            });
        }

        if (userRole !== requiredRole) {
            return res.status(403).json({
                success: false,
                message: `Akses ditolak. Hanya role '${requiredRole}' yang diizinkan`
            });
        }

        // Simpan role ke request untuk digunakan di controller
        req.userRole = userRole;
        next();
    };
};

module.exports = checkRole;
