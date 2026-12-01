# LAPORAN PEMROGRAMAN WEB - CLASS ACTIVITY 10

----
| Nama | NRP |
| ---------------------- | ---------- |
| Dea Chrisna Butarbutar | 5027241035 |
----

## SKENARIO DAN TAMPILAN

### 1. POST

Tampilan sebelum:

![alt text](/screenshots/1-web.png)
![alt text](/screenshots/1-neon-before.png)

POST film Interstellar:

![alt text](/screenshots/1-postman.png)

Tampilan sesudah:

![alt text](/screenshots/1-after.png)
![alt text](/screenshots/1-neon-after.png)

### 2. PUT

PUT film Interstellar untuk mengubah film menjadi series:
![alt text](/screenshots/2-postman.png)

Tampilan database sesudah:

![alt text](/screenshots/2-neon-after.png)

### 3. DELETE item id 4	item hilang dari list

DELETE fil Interstellar dengan id 1:

![alt text](/screenshots/3-postman.png)

Tampilan sesudah:
![alt text](/screenshots/3-neon-after.png)

### 4. POST dengan Kategori yang Tidak Tersedia

![alt text](/screenshots/4-postman.png)

Ketika merequest dengan kategori yang tidak tersedia, maka akan menampilkan response 404 dan tidak dapat menambahkan data baru.

![alt text](/screenshots/4-neon-after.png)

5. GET Id yang Tidak Ada

![alt text](/screenshots/5-postman.png)

Id yang tersisa tidak ada karena sebelumnya sudah dihapus, sehingga ketika melakukan PUT ataupun GET, hasilnya akan 404 not found.

# CLASS ACTIVITY 13 (LANJUTAN)

## Fitur

- CRUD item lewat API: GET, POST, PUT, DELETE
- Pencarian judul dan filter kategori (All, Film, Series, Books)
- Series dan Books punya progres, misalnya `2/8 episode` atau `120/300 halaman` (opsional)
- Wajib mengisi judul dan genre
- Terdapat mode terang dan gelap

## Teknologi

- Backend: Express 5, TypeScript, Prisma 7, PostgreSQL (Neon)
- Frontend: React, TypeScript, Vite, Tailwind CSS, React Router

## Cara Menjalankan

1. Pasang dependensi di root:

   ```bash
   npm install
   ```

2. Buat file `.env` di root:

   ```env
   DATABASE_URL="isi dengan connection string Neon (pooled)"
   DATABASE_URL_UNPOOLED="isi dengan connection string Neon (unpooled)"
   PORT=3000
   ```

3. Terapkan migrasi ke database dan buat Prisma Client:

   ```bash
   npx prisma migrate deploy --config prisma7.config.ts
   npx prisma generate --config prisma7.config.ts
   ```

   Jika migrasi gagal karena koneksi pooled, ganti sementara `DATABASE_URL` dengan `DATABASE_URL_UNPOOLED` di `prisma7.config.ts`.

4. Jalankan server:

   ```bash
   npm run dev
   ```

   Maka, API akan berjalan di `http://localhost:3000/api/items`.

## Cara Menjalankan Frontend

Buka terminal baru (dengan terminal backend sebelumnya tetap menyala):

```bash
cd mylist
npm install
npm run dev
```

Buka `http://localhost:5173`. 
Request dengan `/api` otomatis diteruskan ke backend di port 3000 lewat proxy Vite (`mylist/vite.config.ts`). 

## Endpoint API

| Method | Path             | Keterangan                                                     |
| ------ | ---------------- | -------------------------------------------------------------- |
| GET    | `/api/items`     | Ambil semua item. Filter opsional: `?title=...&category=Film`  |
| POST   | `/api/items`     | Tambah item                                                    |
| PUT    | `/api/items/:id` | Ubah item                                                      |
| DELETE | `/api/items/:id` | Hapus item                                                     |

Contoh body untuk POST dan PUT:

```json
{
  "title": "Firefly",
  "category": "Series",
  "genre": "Romance",
  "rating": "9",
  "progress": 2,
  "total": 8,
  "status": "in-progress"
}
```

- `category`: `Film`, `Series`, atau `Books`
- `status`: `not-started`, `in-progress`, atau `done`
- `genre` wajib diisi; `rating`, `progress`, dan `total` opsional
- `progress` dan `total` hanya dipakai untuk Series dan Books untuk monitoring proses tontonan series atau buku yang dibaca.

### Halaman utama

1. Halaman Utama

![halaman-utama](/screenshots/image.png)
![halaman-utama-gelap](/screenshots/image-1.png)

### Menambah Data

![tambah-data](/screenshots/image-2.png)

### Form ubah data

![ubah-data](/screenshots/image-3.png)

### Hasil setelah data diubah

![ubah-progress-laut-bercerita](/screenshots/image-4.png)

### Hapus Data

![hapus-data](/screenshots/image-7.png)

Setelah direfresh:

![refresh](/screenshots/image-6.png)