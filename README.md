# Library System - Dokumentasi Aplikasi

Sistem manajemen perpustakaan modern dengan fitur geolocation tracking untuk peminjaman buku. Aplikasi ini dibangun menggunakan Node.js, Express, MySQL, dan frontend vanilla JavaScript dengan desain warm color palette.

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Antarmuka Pengguna](#antarmuka-pengguna)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)

## Fitur Utama

- Manajemen buku lengkap (CRUD operations)
- Role-based access control (Admin & User)
- Geolocation tracking saat peminjaman buku
- Search dan filter buku
- Responsive design dengan warm color palette
- RESTful API dengan validasi input

## Teknologi yang Digunakan

### Backend
- Node.js v22.20.0
- Express.js
- Sequelize ORM
- MySQL Database (Port 3308)
- dotenv untuk environment configuration

### Frontend
- HTML5, CSS3, JavaScript (Vanilla)
- Geolocation API
- Fetch API untuk komunikasi dengan backend

## Instalasi

1. Clone repository:
```bash
git clone <repository-url>
cd REMED_UCP1
```

2. Install dependencies:
```bash
npm install
```

3. Buat database MySQL:
```sql
CREATE DATABASE library_db;
```

4. Buat file `.env` di root folder:
```env
DB_HOST=localhost
DB_PORT=3308
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=library_db
PORT=3000
```

## Konfigurasi

Aplikasi menggunakan environment variables yang didefinisikan di file `.env`:

| Variable | Deskripsi | Default |
|----------|-----------|---------|
| DB_HOST | Host MySQL | localhost |
| DB_PORT | Port MySQL | 3308 |
| DB_USER | Username database | root |
| DB_PASSWORD | Password database | - |
| DB_NAME | Nama database | library_db |
| PORT | Port server | 3000 |

## Menjalankan Aplikasi

Jalankan server dengan perintah:
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

Database akan otomatis tersinkronisasi dan tabel akan dibuat jika belum ada.

## Antarmuka Pengguna

### 1. Admin Dashboard

Admin dashboard menyediakan antarmuka untuk mengelola koleksi buku perpustakaan.

![Admin Dashboard](screenshots/admin_dashboard.png)

**Fitur Admin Dashboard:**
- Tabel daftar buku dengan informasi lengkap (ID, Judul, Penulis, Stok, Status)
- Search bar untuk mencari buku berdasarkan judul atau penulis
- Tombol "Tambah Buku" untuk menambah buku baru
- Badge status untuk setiap buku:
  - **Tersedia** (hijau): Stok > 5
  - **Terbatas** (kuning): Stok 1-5
  - **Habis** (merah): Stok = 0
- Aksi untuk setiap buku: Edit dan Hapus

### 2. Tambah Buku Baru

Modal form untuk menambahkan buku baru ke dalam sistem.

![Tambah Buku](screenshots/admin_add_book.png)

**Form Tambah Buku:**
- **Judul Buku**: Input text untuk judul buku (required)
- **Penulis**: Input text untuk nama penulis (required)
- **Stok**: Input number untuk jumlah stok buku (default: 0)
- Validasi input untuk memastikan data tidak kosong
- Tombol "Simpan" untuk menyimpan data
- Tombol "Batal" untuk menutup modal

### 3. Edit Buku

Modal form untuk mengubah informasi buku yang sudah ada.

![Edit Buku](screenshots/admin_edit_book.png)

**Form Edit Buku:**
- Form terisi otomatis dengan data buku yang dipilih
- Dapat mengubah judul, penulis, dan stok
- Tombol "Update" untuk menyimpan perubahan
- Tombol "Batal" untuk membatalkan perubahan

### 4. User Portal

Halaman untuk user melihat dan meminjam buku.

![User Portal](screenshots/user_portal.png)

**Fitur User Portal:**
- Grid layout untuk menampilkan buku dalam bentuk card
- Setiap card menampilkan:
  - Icon buku
  - Judul buku
  - Nama penulis
  - Status ketersediaan (badge hijau "Tersedia")
  - Informasi stok
  - Tombol "Pinjam" untuk meminjam buku
- Input User ID di header untuk identifikasi peminjam
- Search bar untuk mencari buku
- Tombol "Beranda" untuk kembali ke halaman utama

### 5. Pinjam Buku dengan Geolocation

Modal konfirmasi peminjaman buku dengan tracking lokasi.

![Pinjam Buku](screenshots/user_borrow_book.png)

**Proses Peminjaman:**
- Menampilkan informasi buku yang akan dipinjam
- **Informasi Lokasi**: Sistem otomatis mendeteksi lokasi user menggunakan Geolocation API
- Menampilkan koordinat latitude dan longitude
- User harus mengizinkan akses lokasi di browser
- Tombol "Pinjam Sekarang" untuk konfirmasi peminjaman
- Tombol "Batal" untuk membatalkan

**Catatan Geolocation:**
- Browser akan meminta izin akses lokasi
- Lokasi diperlukan untuk tracking peminjaman
- Jika lokasi ditolak, peminjaman tidak dapat dilakukan

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Books Endpoints

**1. Get All Books**
```http
GET /api/books
```
Response:
```json
{
  "success": true,
  "message": "Daftar buku berhasil diambil",
  "data": [...]
}
```

**2. Get Book by ID**
```http
GET /api/books/:id
```

**3. Create Book (Admin Only)**
```http
POST /api/books
Headers: x-user-role: admin
Body: {
  "title": "Judul Buku",
  "author": "Nama Penulis",
  "stock": 10
}
```

**4. Update Book (Admin Only)**
```http
PUT /api/books/:id
Headers: x-user-role: admin
Body: {
  "title": "Judul Updated",
  "author": "Penulis Updated",
  "stock": 15
}
```

**5. Delete Book (Admin Only)**
```http
DELETE /api/books/:id
Headers: x-user-role: admin
```

### Borrow Endpoint

**Borrow Book (User Only)**
```http
POST /api/borrow
Headers: 
  x-user-role: user
  x-user-id: 1
Body: {
  "bookId": 1,
  "latitude": -7.123456,
  "longitude": 110.123456
}
```

## Database Schema

### Tabel Books

| Kolom | Tipe | Keterangan |
|-------|------|------------|
| id | INTEGER | Primary Key, Auto Increment |
| title | STRING(255) | Judul buku, NOT NULL |
| author | STRING(255) | Nama penulis, NOT NULL |
| stock | INTEGER | Jumlah stok, DEFAULT 0 |
| createdAt | DATETIME | Waktu dibuat |
| updatedAt | DATETIME | Waktu diupdate |

### Tabel BorrowLogs

| Kolom | Tipe | Keterangan |
|-------|------|------------|
| id | INTEGER | Primary Key, Auto Increment |
| userId | INTEGER | ID user yang meminjam, NOT NULL |
| bookId | INTEGER | Foreign Key ke books.id |
| latitude | DECIMAL(10,8) | Koordinat latitude, NOT NULL |
| longitude | DECIMAL(11,8) | Koordinat longitude, NOT NULL |
| borrowDate | DATETIME | Waktu peminjaman, DEFAULT NOW() |
| createdAt | DATETIME | Waktu dibuat |
| updatedAt | DATETIME | Waktu diupdate |

### Relasi
- Satu buku dapat memiliki banyak borrow logs (One-to-Many)
- BorrowLog memiliki foreign key `bookId` yang merujuk ke `books.id`

## Struktur Project

```
REMED_UCP1/
├── config/
│   └── database.js
├── controllers/
│   ├── bookController.js
│   └── borrowController.js
├── middleware/
│   ├── roleCheck.js
│   └── userIdCheck.js
├── models/
│   ├── Book.js
│   ├── BorrowLog.js
│   └── index.js
├── routes/
│   ├── bookRoutes.js
│   └── borrowRoutes.js
├── public/
│   ├── index.html
│   ├── admin.html
│   ├── user.html
│   ├── styles.css
│   ├── api.js
│   ├── admin.js
│   └── user.js
├── screenshots/
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md
```

## Testing dengan Postman

Aplikasi ini menyediakan Postman collection (`Library_System.postman_collection.json`) untuk memudahkan testing API endpoints.

### Import Collection

1. Buka Postman
2. Klik tombol "Import"
3. Pilih file `Library_System.postman_collection.json`
4. Collection akan muncul di sidebar

### Contoh Testing API

#### 1. Borrow Book - Error (Buku Tidak Ditemukan)

![Postman Borrow Error](screenshots/postman_borrow_error.png)

**Request:**
- Method: `POST`
- URL: `http://localhost:3000/api/borrow`
- Headers:
  - `x-user-role: user`
  - `x-user-id: 1`
- Body: Data buku yang tidak ada

**Response:**
- Status: `404 Not Found`
- Message: "Buku tidak ditemukan"

#### 2. Create Book - Error (Validasi)

![Postman Create Error](screenshots/postman_create_error.png)

**Request:**
- Method: `POST`
- URL: `http://localhost:3000/api/books`
- Headers: Tidak ada `x-user-role: admin`
- Body: Data buku kosong

**Response:**
- Status: `400 Bad Request`
- Message: "Title tidak boleh kosong"

**Catatan:** Endpoint ini memerlukan header `x-user-role: admin` untuk akses.

#### 3. Create Book - Success

![Postman Create Success](screenshots/postman_create_success.png)

**Request:**
- Method: `POST`
- URL: `http://localhost:3000/api/books`
- Headers: `x-user-role: admin`
- Body:
```json
{
  "title": "Belajar Node.js",
  "author": "John Doe",
  "stock": 10
}
```

**Response:**
- Status: `201 Created`
- Message: "Buku berhasil ditambahkan"
- Data: Object buku yang baru dibuat dengan ID, timestamps, dll

#### 4. Update Book - Success

![Postman Update Success](screenshots/postman_update_success.png)

**Request:**
- Method: `PUT`
- URL: `http://localhost:3000/api/books/1`
- Headers: `x-user-role: admin`
- Body:
```json
{
  "title": "Belajar Node.js (Updated)",
  "author": "John Doe",
  "stock": 15
}
```

**Response:**
- Status: `200 OK`
- Message: "Buku berhasil diupdate"
- Data: Object buku yang sudah diupdate

#### 5. Delete Book - Success

![Postman Delete Success](screenshots/postman_delete_success.png)

**Request:**
- Method: `DELETE`
- URL: `http://localhost:3000/api/books/1`
- Headers: `x-user-role: admin`

**Response:**
- Status: `200 OK`
- Message: "Buku berhasil dihapus"

### Catatan Testing

**Headers yang Diperlukan:**
- Admin endpoints: `x-user-role: admin`
- User endpoints: `x-user-role: user` dan `x-user-id: <number>`

**Status Codes:**
- `200 OK`: Request berhasil
- `201 Created`: Resource berhasil dibuat
- `400 Bad Request`: Validasi error atau data tidak valid
- `403 Forbidden`: Tidak memiliki akses (role salah)
- `404 Not Found`: Resource tidak ditemukan
- `500 Internal Server Error`: Error di server

## Struktur Project

- Aplikasi menggunakan role-based access melalui header `x-user-role`
- Geolocation tracking menggunakan browser Geolocation API
- Validasi input dilakukan di backend untuk keamanan
- CORS enabled untuk development
- Database auto-sync saat aplikasi dijalankan

## License

Project ini dibuat untuk keperluan pembelajaran mata kuliah Pemrograman Aplikasi Web (PAW).
