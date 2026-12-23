-- ============================================================================
-- SKEMA DATABASE TIDB CLOUD (MySQL) - APLIKASI HSE SAFETY PRO
-- Jalankan seluruh skrip ini di SQL Editor TiDB Cloud
-- ============================================================================

CREATE DATABASE IF NOT EXISTS hse_safety_db
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE hse_safety_db;

-- ----------------------------------------------------------------------------
-- 1. TABEL USERS (Autentikasi Login & Role)
-- Password default admin: admin123 (SHA-256 hex)
-- Password default staff: staff123 (SHA-256 hex)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(120) DEFAULT NULL,
  role ENUM('admin', 'staff') NOT NULL DEFAULT 'staff',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO users (username, password_hash, full_name, email, role) VALUES
('admin', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'Administrator HSE', 'hse.admin@perusahaan.com', 'admin'),
('officer', '10176e7b7b24d317acfcf8d2064cfd2f24e154f7b5a96603077d5ef813d6a6b6', 'Safety Officer', 'officer@perusahaan.com', 'staff');

-- ----------------------------------------------------------------------------
-- 2. TABEL UI ASSETS (Referensi Google Drive Root 1: ROOT_ASSETS_FOLDER_ID)
-- Menyimpan link Logo, Icon Menu, & Background Halaman
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ui_assets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_key VARCHAR(80) NOT NULL UNIQUE,
  asset_group ENUM('logo', 'icon', 'background') NOT NULL,
  label VARCHAR(120) NOT NULL,
  file_name VARCHAR(255) DEFAULT NULL,
  file_id VARCHAR(255) DEFAULT NULL,
  view_url TEXT DEFAULT NULL,
  direct_url TEXT DEFAULT NULL,
  updated_by VARCHAR(50) DEFAULT 'admin',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 3. MODUL APD (Alat Pelindung Diri)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS master_apd_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_barang VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO master_apd_items (nama_barang) VALUES
('Helm Safety Kuning'), ('Helm Safety Putih'), ('Sepatu Safety Steel Toe'),
('Sarung Tangan Kulit'), ('Rompi Reflektif Hijau'), ('Kacamata Safety Bening'), ('Body Harness Full');

CREATE TABLE IF NOT EXISTS apd_stock (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  nama_barang VARCHAR(120) NOT NULL,
  jumlah INT NOT NULL DEFAULT 0,
  kondisi ENUM('Baik', 'Rusak') NOT NULL DEFAULT 'Baik',
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS apd_request (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  nama_peminjam VARCHAR(120) NOT NULL,
  nama_barang VARCHAR(120) NOT NULL,
  jumlah INT NOT NULL DEFAULT 1,
  aksi ENUM('Peminjaman', 'Pengembalian') NOT NULL,
  kondisi ENUM('Baik', 'Rusak') NOT NULL DEFAULT 'Baik',
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 4. MODUL APAR (Alat Pemadam Api Ringan)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS master_lokasi_apar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode_lokasi VARCHAR(50) NOT NULL UNIQUE,
  lokasi VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO master_lokasi_apar (kode_lokasi, lokasi) VALUES
('LOK-GD1', 'Gudang Utama Pintu Timur'),
('LOK-PRD', 'Area Produksi Line A'),
('LOK-OFF', 'Kantor Utama Lantai 1'),
('LOK-GNS', 'Ruang Genset & Panel Listrik');

CREATE TABLE IF NOT EXISTS apar_stock (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode_apar VARCHAR(60) NOT NULL UNIQUE,
  jenis ENUM('Holder', 'Wheel') NOT NULL DEFAULT 'Holder',
  isi ENUM('Powder', 'Foam', 'CO2') NOT NULL DEFAULT 'Powder',
  berat VARCHAR(30) NOT NULL,
  kondisi ENUM('Baik', 'Perlu Isi Ulang', 'Rusak') NOT NULL DEFAULT 'Baik',
  keterangan ENUM('Stock', 'Terpasang', 'Terpakai', 'Digunakan') NOT NULL DEFAULT 'Stock',
  update_by VARCHAR(50) DEFAULT NULL,
  tanggal_update DATE DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS apar_installed (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  kode_lokasi VARCHAR(50) NOT NULL,
  kode_apar VARCHAR(60) NOT NULL,
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS apar_check (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal_cek DATE NOT NULL,
  kode_apar VARCHAR(60) NOT NULL,
  lokasi VARCHAR(150) DEFAULT NULL,
  kondisi ENUM('Baik', 'Perlu Isi Ulang', 'Rusak') NOT NULL,
  catatan TEXT DEFAULT NULL,
  checked_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS apar_use (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  kode_lokasi VARCHAR(50) NOT NULL,
  kode_apar VARCHAR(60) NOT NULL,
  penyebab ENUM('Kebakaran', 'Latihan', 'Lainnya') NOT NULL,
  keterangan TEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 5. MODUL P3K (Pertolongan Pertama Pada Kecelakaan)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS master_p3k_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_barang VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO master_p3k_items (nama_barang) VALUES
('Kasa Steril'), ('Plester Luka'), ('Betadine 30ml'), ('Perban Gulung 5cm'),
('Alkohol Swab'), ('Paracetamol Tablet'), ('Minyak Kayu Putih');

CREATE TABLE IF NOT EXISTS p3k_stock (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  nama_barang VARCHAR(120) NOT NULL,
  jumlah INT NOT NULL DEFAULT 0,
  expired DATE DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS p3k_box (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode_box VARCHAR(50) NOT NULL UNIQUE,
  lokasi VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS p3k_box_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  box_id INT NOT NULL,
  nama_barang VARCHAR(120) NOT NULL,
  jumlah INT NOT NULL DEFAULT 0,
  UNIQUE KEY uniq_box_item (box_id, nama_barang),
  FOREIGN KEY (box_id) REFERENCES p3k_box(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS p3k_use (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  box_id INT NOT NULL,
  nama_pengguna VARCHAR(120) NOT NULL,
  bagian VARCHAR(100) NOT NULL,
  nama_barang VARCHAR(120) NOT NULL,
  jumlah INT NOT NULL DEFAULT 1,
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 6. MODUL SAFETY PERMIT
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS safety_permit (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  nama_perusahaan VARCHAR(150) NOT NULL,
  jenis_pekerjaan VARCHAR(150) NOT NULL,
  jumlah_pekerja INT NOT NULL DEFAULT 1,
  waktu_masuk VARCHAR(20) NOT NULL,
  waktu_keluar VARCHAR(20) NOT NULL,
  dokumen_url TEXT DEFAULT NULL,
  dokumen_id VARCHAR(255) DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 7. MODUL ACCIDENT (Maks. 3 Foto ≤ 1MB di Google Drive Checklist/Accident/Images)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS accident (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  pekerjaan VARCHAR(150) NOT NULL,
  lokasi VARCHAR(150) NOT NULL,
  area VARCHAR(100) NOT NULL,
  kronologi TEXT NOT NULL,
  kerugian_asset VARCHAR(255) DEFAULT '-',
  kerugian_lingkungan VARCHAR(255) DEFAULT '-',
  nama VARCHAR(120) NOT NULL,
  status_orang ENUM('Pelaku', 'Korban') NOT NULL DEFAULT 'Korban',
  jenis_kelamin ENUM('Laki-laki', 'Perempuan') NOT NULL DEFAULT 'Laki-laki',
  usia INT DEFAULT 0,
  jabatan VARCHAR(100) DEFAULT '-',
  dokumentasi_json LONGTEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 8. MODUL TRAINING (Maks. 4 Foto ≤ 1MB di Google Drive Checklist/Training/Images)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS training (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  jam VARCHAR(20) NOT NULL,
  materi VARCHAR(200) NOT NULL,
  jumlah_peserta INT NOT NULL DEFAULT 0,
  nama_departemen VARCHAR(120) NOT NULL,
  dokumentasi_json LONGTEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 9. MODUL APLIKASI REMINDER
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS reminder_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_kategori VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO reminder_categories (nama_kategori) VALUES
('Proses Pergantian APAR'),
('Isi Ulang APAR'),
('Schedule Meeting'),
('Inspeksi APD'),
('Cek Expired P3K');

CREATE TABLE IF NOT EXISTS reminders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(200) NOT NULL,
  kategori VARCHAR(120) NOT NULL,
  tanggal_target DATE NOT NULL,
  berulang ENUM('Tidak', 'Bulanan', 'Tahunan') NOT NULL DEFAULT 'Tidak',
  h_30 TINYINT(1) NOT NULL DEFAULT 0,
  h_14 TINYINT(1) NOT NULL DEFAULT 0,
  h_7 TINYINT(1) NOT NULL DEFAULT 1,
  h_3 TINYINT(1) NOT NULL DEFAULT 1,
  h_1 TINYINT(1) NOT NULL DEFAULT 1,
  email_tujuan VARCHAR(255) DEFAULT NULL,
  catatan TEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);