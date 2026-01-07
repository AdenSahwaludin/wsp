# Laporan Progres 1: Pengembangan Aplikasi Web Service
## Sistem Riwayat Perawatan Kendaraan Pribadi

**Nama Mahasiswa:** Aden Sahwaludin  
**Mata Kuliah:** Web Service Praktik  

---

## BAB 1: PENDAHULUAN

### 1.1 Latar Belakang & Ide Aplikasi
Perawatan kendaraan pribadi seringkali terabaikan atau tidak tercatat dengan baik. Pemilik kendaraan sering lupa kapan terakhir kali mengganti oli, servis rutin, atau mengganti suku cadang tertentu. Hal ini dapat menyebabkan penurunan performa kendaraan dan biaya perbaikan yang membengkak di kemudian hari.

Oleh karena itu, dikembangkanlah **"Sistem Riwayat Perawatan Kendaraan Pribadi (MyGarage)"**. Aplikasi ini bertujuan untuk membantu pemilik kendaraan mencatat dan memantau riwayat perawatan (servis) kendaraan mereka secara digital, menggantikan catatan manual atau ingatan semata.

### 1.2 Tujuan
1.  Menyediakan platform pencatatan riwayat servis kendaraan yang mudah diakses.
2.  Menerapkan teknologi Web Service (REST API) untuk memisahkan backend dan frontend.
3.  Mengimplementasikan autentikasi yang aman menggunakan JWT (JSON Web Token).

---

## BAB 2: ANALISIS DAN PERANCANGAN

### 2.1 Proses Bisnis
Secara umum, alur kerja sistem untuk pengguna adalah sebagai berikut:
1.  **Registrasi**: Pengguna baru mendaftarkan akun dengan nama, email, dan password.
2.  **Login**: Pengguna masuk ke sistem untuk mendapatkan akses (Token).
3.  **Manajemen Kendaraan**: Pengguna menambahkan data kendaraan yang dimilikinya (Motor/Mobil). *(Implementasi tahap lanjut)*
4.  **Pencatatan Servis**: Pengguna mencatat aktivitas perawatan untuk kendaraan tertentu (Tanggal, Jenis Servis, Biaya). *(Implementasi tahap lanjut)*
5.  **Monitoring**: Pengguna melihat riwayat servis sebelumnya. *(Implementasi tahap lanjut)*

**Fokus Progres 1:**
Pada tahap ini, fokus pengembangan adalah pada **Manajemen Pengguna (User Management)** yang mencakup proses Registrasi dan Login untuk mengamankan akses aplikasi.

### 2.2 Arsitektur Sistem
Sistem dibangun menggunakan arsitektur **Client-Server** dengan pola **RESTful API**.

*   **Frontend (Client)**: Dibangun menggunakan **Next.js** (App Router). Bertugas menampilkan antarmuka pengguna dan mengonsumsi API.
*   **Backend (Server)**: Dibangun menggunakan **Node.js** dan **Express.js**. Bertugas menyediakan endpoint API, logika bisnis, dan autentikasi.
*   **Database**: Menggunakan **MySQL** untuk menyimpan data pengguna dan kendaraan.

**Diagram Arsitektur Sederhana:**
```
[ Frontend (Next.js) ] <---> [ REST API (Express.js) ] <---> [ Database (MySQL) ]
       |                            |
    User Input                   JWT Auth &
                               Business Logic
```

---

## BAB 3: IMPLEMENTASI PROGRES 1

### 3.1 Deskripsi Progres
Pada tahap ini, fitur yang telah berhasil diimplementasikan adalah:
1.  **Setup Proyek**: Inisialisasi struktur folder untuk Backend (Express) dan Frontend (Next.js).
2.  **Koneksi Database**: Konfigurasi koneksi ke database MySQL.
3.  **Autentikasi Backend**:
    *   Endpoint Register (`POST /api/auth/register`) dengan *hashing password* (bcrypt).
    *   Endpoint Login (`POST /api/auth/login`) yang menghasilkan **JWT (JSON Web Token)**.
    *   Middleware Autentikasi untuk memproteksi endpoint di masa depan.
4.  **Halaman Frontend**:
    *   Halaman Login.
    *   Halaman Register.
    *   Integrasi Frontend ke API Backend.

### 3.2 Implementasi Kode (Snippet)

**A. Skema Database (Tabel Users)**
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**B. Backend - Auth Controller (Register)**
Logika untuk mendaftarkan user baru dan mengenkripsi password.
```javascript
const register = async (req, res) => {
    // ... validasi input
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = await userService.createUser(name, email, hashedPassword);
    res.status(201).json({ message: 'User registered successfully', userId });
};
```

**C. Backend - Auth Controller (Login)**
Logika verifikasi password dan pembuatan token JWT.
```javascript
const login = async (req, res) => {
    // ... cek user dan password
    const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );
    res.json({ message: 'Login successful', token });
};
```

**D. Frontend - Halaman Login**
Antarmuka sederhana untuk masuk ke aplikasi. Form mengirim data ke API backend.

---

## BAB 4: KESIMPULAN SEMENTARA

Progres 1 telah berhasil menyelesaikan fondasi utama aplikasi, yaitu **Autentikasi**. Sistem kini memiliki backend yang siap melayani request dan frontend yang dapat melakukan registrasi serta login user. Token JWT yang dihasilkan saat login akan digunakan untuk tahap selanjutnya, yaitu mengamankan fitur CRUD Kendaraan dan Riwayat Perawatan.
