# Laporan Pengembangan Sistem Riwayat Perawatan Kendaraan Pribadi

## 1. Arsitektur Sistem
Sistem ini dibangun menggunakan arsitektur **Monolithic** dengan pemisahan jelas antara Frontend dan Backend (Client-Server Architecture).

### Stack Teknologi
- **Frontend**: Next.js (App Router) dengan TypeScript. Menggunakan Vanilla CSS untuk styling.
- **Backend**: Express.js (Node.js). Menggunakan arsitektur MVC (Model-View-Controller) layer Service pattern.
- **Database**: MySQL. Relational Database Management System.
- **Autentikasi**: JWT (JSON Web Token) dengan penyimpanan local storage di sisi client.

### Struktur Proyek
- **Backend**:
  - `config`: Konfigurasi database dan environment.
  - `controllers`: Menangani request HTTP dan response.
  - `services`: Berisi logika bisnis utama (CRUD).
  - `routes`: Definisi endpoint API.
  - `middleware`: Keamanan (JWT verification).
- **Frontend**:
  - `app`: Routing halaman berbasis App Router.
  - `components`: Komponen UI reusable (Navbar).
  - `lib`: Helper function untuk koneksi API.

## 2. Penjelasan Service (Backend)
Sistem backend terdiri dari tiga service utama yang bersifat modular:

### A. User Service
- **Fungsionalitas**: Menangani pendaftaran pengguna baru dan pencarian data pengguna.
- **Metode**: `createUser` (hashing password), `findUserByEmail` (validasi login).
- **Tabel Terkait**: `users`.

### B. Vehicle Service
- **Fungsionalitas**: Mengelola data kendaraan milik pengguna.
- **Metode**:
  - `createVehicle`: Menambah kendaraan baru.
  - `getVehiclesByUserId`: Mengambil daftar kendaraan milik user yang login.
  - `updateVehicle` & `deleteVehicle`: Mengubah dan menghapus data.
- **Validasi**: Memastikan user hanya bisa memanipulasi kendaraan miliknya sendiri.
- **Tabel Terkait**: `vehicles` (Foreign Key: `user_id`).

### C. Maintenance Service
- **Fungsionalitas**: Mencatat riwayat servis atau perawatan kendaraan.
- **Metode**:
  - `addMaintenance`: Mencatat servis baru.
  - `getMaintenanceByVehicleId`: Melihat histori per kendaraan.
- **Validasi**: Memastikan kendaraan yang diservis adalah milik user yang sah.
- **Tabel Terkait**: `maintenances` (Foreign Key: `vehicle_id`).

## 3. Alur Kerja Aplikasi (Flow)

### A. Registrasi & Login
1. User membuka halaman **Register**.
2. User mengisi Nama, Email, dan Password.
3. Klik tombol Register -> Akun tersimpan di database (password terenkripsi).
4. User diarahkan ke halaman **Login**.
5. User login dengan email & password.
6. Server memvalidasi kredensial dan mengirimkan **JWT Access Token**.
7. Frontend menyimpan token di Dashboard dan mengarahkan ke **Dashboard**.

### B. Manajemen Kendaraan (Menambah & Mengedit)
1. Di **Dashboard**, user melihat daftar kendaraan.
2. User klik **+ Add Vehicle**.
3. User mengisi form (Jenis, Brand, Model, Tahun, Plat Nomor).
4. Data dikirim ke API POST `/vehicles`.
5. Kendaraan muncul di Dashboard.
6. User dapat mengklik tombol **Edit** untuk mengubah data atau **Delete** untuk menghapus.

### C. Pencatatan & Melihat Histori Perawatan
1. Di kartu kendaraan pada Dashboard, user klik tombol **History**.
2. Halaman menampilkan daftar riwayat servis untuk kendaraan tersebut.
3. User klik **+ Add Record**.
4. User mengisi Tanggal, Deskripsi (misal: Ganti Oli), Biaya, dan Odometer.
5. Data dikirim ke API POST `/maintenance`.
6. Data tersimpan dan total biaya serta detail servis dapat dilihat kembali kapan saja.

## 4. Skema Database
- **users**: `id, name, email, password`
- **vehicles**: `id, user_id, type, brand, model, year, plate_number`
- **maintenances**: `id, vehicle_id, date, description, cost, odometer`

Relasi:
- One-to-Many: User -> Vehicles
- One-to-Many: Vehicle -> Maintenances
