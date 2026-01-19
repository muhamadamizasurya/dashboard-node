# 📊 Dashboard Pendidikan Berbasis Web

## 👤 Identitas Mahasiswa

* **Nama**: Amiza Surya
* **Program Studi**: Informatika
* **Semester**: 5

Identitas mahasiswa juga dicantumkan pada file **`package.json`** sesuai dengan ketentuan soal UAS.

---

## 🎯 Deskripsi Proyek

Aplikasi **Dashboard Pendidikan** adalah aplikasi web berbasis **Node.js** yang menampilkan visualisasi data pendidikan dalam bentuk dashboard dinamis. Data diambil langsung dari **database MySQL** melalui **REST API**, kemudian divisualisasikan menggunakan **D3.js** pada halaman **EJS**.

Bidang yang dipilih pada studi kasus ini adalah **Pendidikan**, dengan fokus pada data jumlah mahasiswa aktif dan lulusan per program studi dalam beberapa tahun.

---

## 🧱 Teknologi yang Digunakan

* **Node.js**
* **Express.js**
* **MySQL**
* **EJS (Embedded JavaScript Template)**
* **D3.js**

---

## 🗂️ Struktur Project

```
dashboard-pendidikan/
│
├── config/
│   ├── db.js
│   └── text-db.js
│
├── routes/
│   └── api.js
│
├── views/
│   └── index.ejs
│
├── public/
│   └── js/
│       └── chart.js
│
├── server.js
├── package.json
└── README.md
```

---

## 🗄️ Database

* Menggunakan **MySQL**
* Minimal **2 tabel saling berelasi**
* Data **tidak hardcode** (diambil melalui REST API)

File database disertakan dalam bentuk:

```
database_pendidikan.sql
```

---

## 📈 Tampilan Dashboard

Dashboard menampilkan **6 grafik** dan **1 tabel data**, yaitu:

1. **Bar Chart** – Jumlah Mahasiswa Aktif per Program Studi
2. **Line Chart** – Tren Mahasiswa Aktif per Tahun
3. **Pie Chart** – Distribusi Mahasiswa Aktif per Program Studi
4. **Bar Chart** – Jumlah Lulusan per Program Studi
5. **Area Chart** – Tren Mahasiswa Aktif (Area)
6. **Scatter Chart** – Hubungan Tahun dengan Jumlah Lulusan

Selain grafik, ditampilkan juga **tabel data mahasiswa** yang diambil langsung dari database MySQL.

---

## ▶️ Cara Menjalankan Aplikasi

### 1️⃣ Clone / Salin Project

Pastikan Node.js dan MySQL sudah terinstal.

### 2️⃣ Import Database

* Buka MySQL
* Import file `database_pendidikan.sql`

### 3️⃣ Konfigurasi Database

Atur koneksi database pada file:

```
config/db.js
```

### 4️⃣ Install Dependency

```bash
npm install
```

### 5️⃣ Jalankan Server

```bash
npm start
```

### 6️⃣ Akses Aplikasi

Buka browser dan akses:

```
http://localhost:3000
```

---

## 🌐 REST API

Aplikasi menggunakan REST API untuk mengambil data dari database.

Contoh endpoint:

```
GET /api/data
```

Data dikembalikan dalam format **JSON** dan diolah menggunakan **D3.js**.

---

## ✅ Kesimpulan

Aplikasi dashboard ini berhasil memenuhi seluruh ketentuan UAS, yaitu:

* Menggunakan Node.js, Express.js, dan MySQL
* Data diambil melalui REST API
* Menampilkan minimal 6 grafik menggunakan D3.js
* Menampilkan tabel database
* Identitas mahasiswa tercantum di package.json

---

📌 **Proyek ini dibuat untuk memenuhi tugas UAS Dashboard Dinamis.**
# dashboard-node
