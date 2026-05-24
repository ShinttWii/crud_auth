# CRUD Auth API

API sistem manajemen pengguna dengan fitur autentikasi berbasis JWT. Memungkinkan registrasi, login, dan operasi CRUD (Create, Read, Update, Delete) data pengguna dengan kontrol akses berbasis token.

## 📋 Daftar Isi

- [Fitur](#fitur)
- [Teknologi](#teknologi)
- [Struktur Proyek](#struktur-proyek)
- [Instalasi](#instalasi)
- [Konfigurasi Database](#konfigurasi-database)
- [Menjalankan Server](#menjalankan-server)
- [API Endpoints](#api-endpoints)
- [Cara Penggunaan di Postman](#cara-penggunaan-di-postman)

## ✨ Fitur

- **Registrasi Pengguna**: Daftar akun baru dengan nama, username, email, dan password
- **Login**: Autentikasi dengan username dan password untuk mendapatkan JWT token
- **Manajemen Profil**: 
  - Lihat semua pengguna (hanya untuk user terautentikasi)
  - Lihat detail pengguna berdasarkan ID
  - Update semua field pengguna sekaligus (PUT)
  - Update field individual (PATCH):
    - Ubah nama
    - Ubah username
    - Ubah email
    - Ubah password
  - Hapus pengguna
- **Keamanan**: 
  - Password di-hash menggunakan bcryptjs
  - Proteksi endpoint dengan JWT middleware
  - Token berlaku selama 1 hari

## 🛠️ Teknologi

- **Backend Framework**: Express.js (Node.js)
- **Database**: MySQL
- **Autentikasi**: JWT (JSON Web Token)
- **Password Hashing**: bcryptjs
- **Testing**: Postman
- **Development Tool**: Nodemon

## 📁 Struktur Proyek

```
crud-auth/
├── app.js                      # Entry point aplikasi
├── package.json                # Dependencies
├── postman_collection.json     # Collection Postman untuk testing
├── config/
│   └── db.js                   # Konfigurasi koneksi MySQL
├── controllers/
│   └── userController.js       # Logic registrasi, login, CRUD user
├── routes/
│   └── userRoutes.js           # Definisi endpoint API
├── models/
│   └── userModel.js            # Query database untuk user
└── middleware/
    └── authMiddleware.js       # JWT verification middleware
```

## 🚀 Instalasi

### 1. Clone Repository
```bash
git clone https://github.com/ShinttWii/crud_auth.git
cd crud-auth
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Buat Environment File
Buat file `.env` di root folder (opsional, sudah hardcoded di config):
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=crud_auth
```

## 🗄️ Konfigurasi Database

### 1. Buka MySQL
```bash
mysql -u root
```

### 2. Buat Database
```sql
CREATE DATABASE crud_auth;
USE crud_auth;
```

### 3. Buat Tabel Users
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🏃 Menjalankan Server

### Mode Development (dengan auto-reload)
```bash
npm run dev
```

### Mode Production
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📡 API Endpoints

### **Auth - Tanpa Authentication**

#### Register (POST)
```
POST /api/register
Content-Type: application/json

{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "message": "User registered"
}
```

#### Login (POST)
```
POST /api/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### **Users - Membutuhkan Authentication**

Semua endpoint di bawah memerlukan header:
```
Authorization: Bearer <token>
```

#### Get All Users (GET)
```
GET /api/users
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com"
  }
]
```

#### Get User by ID (GET)
```
GET /api/users/:id
```

#### Update All Fields (PUT)
```
PUT /api/users/:id
Content-Type: application/json

{
  "name": "John Updated",
  "username": "johnupdated",
  "email": "john.updated@example.com"
}
```

#### Update Name Only (PATCH)
```
PATCH /api/users/:id/name
Content-Type: application/json

{
  "name": "Nama Baru"
}
```

#### Update Username Only (PATCH)
```
PATCH /api/users/:id/username
Content-Type: application/json

{
  "username": "usernamebaru"
}
```

#### Update Email Only (PATCH)
```
PATCH /api/users/:id/email
Content-Type: application/json

{
  "email": "email.baru@example.com"
}
```

#### Update Password Only (PATCH)
```
PATCH /api/users/:id/password
Content-Type: application/json

{
  "password": "passwordbaru123"
}
```

#### Delete User (DELETE)
```
DELETE /api/users/:id
```

**Response (200 OK):**
```json
{
  "message": "User deleted"
}
```

## 📮 Cara Penggunaan di Postman

### 1. Import Collection
1. Buka Postman
2. Klik **Import** → **File**
3. Pilih `postman_collection.json`

### 2. Setup Environment
1. Buat environment baru: **Environments** → **Create**
2. Nama: `Local`
3. Tambah variable:
   - `base_url`: `http://localhost:3000/api`
   - `token`: (kosong, akan terisi otomatis setelah login)

### 3. Alur Testing

#### Step 1: Register
- Pilih request `Auth → Register`
- Edit body JSON sesuai keinginan
- Klik `Send`

#### Step 2: Login
- Pilih request `Auth → Login`
- Klik `Send`
- Token otomatis tersimpan di variable `{{token}}`

#### Step 3: Gunakan Request Users
- Semua request `Users` sudah termasuk header:
  ```
  Authorization: Bearer {{token}}
  ```
- Ubah `:id` sesuai ID user yang ingin diakses
- Contoh: `/users/1` untuk user dengan ID 1

### 4. Tips Penting
- ⚠️ Jangan lupa jalankan server terlebih dahulu (`npm run dev`)
- 🔐 Token berlaku 1 hari, setelah itu harus login lagi
- 📝 ID di URL harus sesuai dengan ID user di database
- ✅ Username dan email harus unik di database

## 🔐 Keamanan

- **Password Hashing**: Menggunakan bcryptjs dengan salt 10
- **JWT Secret**: `'rahasia'` (ganti dengan secret yang lebih kuat di production)
- **Token Expiry**: 1 hari (24 jam)
- **Middleware Protection**: Endpoint `/api/users/**` dilindungi JWT middleware

## 📝 File Utama

### `app.js` - Entry Point
```javascript
const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoutes');

app.use(express.json());
app.use('/api', userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### `userController.js` - Business Logic
Berisi fungsi:
- `register`: Registrasi pengguna baru
- `login`: Autentikasi dan generate token
- `getAll`: Ambil semua pengguna
- `getOne`: Ambil pengguna berdasarkan ID
- `update`: Update semua field
- `updateName/updateUsername/updateEmail/updatePassword`: Update field spesifik
- `remove`: Hapus pengguna

### `authMiddleware.js` - JWT Verification
Memverifikasi token JWT di setiap request yang membutuhkan autentikasi.

## 🐛 Troubleshooting

| Error | Penyebab | Solusi |
|-------|----------|--------|
| `Cannot find module 'express'` | Dependencies belum terinstall | Jalankan `npm install` |
| `Error: connect ECONNREFUSED` | MySQL tidak berjalan | Pastikan XAMPP/MySQL aktif |
| `Unauthorized` | Token tidak dikirim atau expired | Login ulang dan gunakan token baru |
| `User not found` | Username tidak terdaftar | Lakukan registrasi terlebih dahulu |
| `Duplicate entry for 'username'` | Username sudah terdaftar | Gunakan username yang berbeda |

## 📌 Catatan

- Database menggunakan callback-based query (bukan async/await)
- Untuk production, gunakan connection pooling dan prepared statements
- Ganti JWT secret dengan nilai yang lebih aman
- Implementasi rate limiting untuk mencegah brute force
- Tambahkan validation lebih ketat untuk input

## 👤 Author

Sistem CRUD Auth dengan JWT Authentication - 2026