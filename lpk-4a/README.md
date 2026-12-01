# LKP 4A – RESTful API Sederhana dengan Express dengan CRUD in-memory

## 1. Deskripsi Project

Project ini merupakan tugas praktikum Pertemuan 6 pada mata kuliah Pemrograman Berbasis Platform (PBP). Project ini bertujuan untuk membuat RESTful API sederhana menggunakan Node.js dan Express.js.

API ini digunakan untuk mengelola data barang (items) dengan menerapkan operasi CRUD (Create, Read, Update, Delete). Data disimpan sementara menggunakan array di dalam program (in-memory).

## 2. Teknologi yang Digunakan

- Node.js
- Express.js
- Nodemon
- Postman

## 3. Instalasi dan Persiapan

Jalankan perintah berikut pada terminal:

npm init -y
npm install express
npm install --save-dev nodemon

## 4. Cara Menjalankan Project

Jalankan server menggunakan perintah:

npm run dev

Jika berhasil, server akan berjalan pada alamat:

`http://localhost:3000`

## 5. Daftar Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/items` | Menampilkan semua data barang |
| GET | `/api/items/:id` | Menampilkan barang berdasarkan ID |
| POST | `/api/items` | Menambahkan barang baru |
| PUT | `/api/items/:id` | Memperbarui data barang |
| DELETE | `/api/items/:id` | Menghapus barang berdasarkan ID |

## 6. Pengujian API

Pengujian dilakukan menggunakan aplikasi Postman dengan beberapa metode HTTP:

1. GET – Mengambil seluruh data barang.
2. GET by ID – Mengambil data barang berdasarkan ID.
3. POST – Menambahkan data barang baru.
4. PUT – Memperbarui data barang.
5. DELETE – Menghapus data barang.

Contoh data yang ditambahkan:

```json
{
  "nama": "Keyboard",
  "harga": 300000
}
```

## 7. Struktur Folder

```text
lpk-4a/
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 8. Kesimpulan

Melalui praktikum ini, berhasil dibuat RESTful API sederhana menggunakan Express.js dengan menerapkan operasi CRUD. Pengujian dilakukan menggunakan Postman untuk memastikan setiap endpoint dapat menjalankan fungsinya. Data pada project ini masih disimpan menggunakan array sehingga bersifat sementara dan akan kembali ke data awal ketika server dijalankan ulang.