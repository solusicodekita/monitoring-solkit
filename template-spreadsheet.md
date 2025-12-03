# Template Spreadsheet untuk Management Task Proyek

## Struktur Sheet

Setiap proyek harus memiliki sheet terpisah di Google Sheets. Nama sheet akan menjadi nama proyek yang ditampilkan di aplikasi.

## Format Header (Baris Pertama)

Baris pertama harus berisi header dengan kolom-kolom berikut:

| Task | Deskripsi | Status | Fee yang Diajukan | Fee yang Ditawarkan | Fee Kesepakatan | Tanggal | Deadline | Assignee |
|------|-----------|--------|-------------------|---------------------|-----------------|---------|----------|----------|

### Penjelasan Kolom:

1. **Task / Tugas** - Nama atau judul task
2. **Deskripsi** - Detail atau penjelasan task
3. **Status** - Status task (contoh: Pending, On Progress, Selesai, Batal)
4. **Fee yang Diajukan** - Fee yang diajukan untuk task tersebut (format: angka tanpa titik/koma)
5. **Fee yang Ditawarkan** - Fee yang ditawarkan ke klien (format: angka tanpa titik/koma)
6. **Fee Kesepakatan** - Fee yang sudah disepakati (format: angka tanpa titik/koma)
7. **Tanggal** - Tanggal mulai atau tanggal task
8. **Deadline** - Deadline task
9. **Assignee / Penanggung Jawab** - Nama orang yang bertanggung jawab

## Contoh Data

| Task | Deskripsi | Status | Fee yang Diajukan | Fee yang Ditawarkan | Fee Kesepakatan | Tanggal | Deadline | Assignee |
|------|-----------|--------|-------------------|---------------------|-----------------|---------|----------|----------|
| Setup Database | Setup database untuk aplikasi | On Progress | 5000000 | 4500000 | 4500000 | 2024-01-15 | 2024-01-30 | Budi |
| Design UI/UX | Membuat design interface | Selesai | 8000000 | 7500000 | 7500000 | 2024-01-10 | 2024-01-25 | Siti |
| Development API | Membuat REST API | Pending | 10000000 | 9000000 | - | 2024-02-01 | 2024-02-28 | Ahmad |

## Catatan Penting:

1. **Header fleksibel**: Aplikasi akan mencoba mengenali header dengan berbagai variasi nama:
   - Task / Tugas
   - Deskripsi
   - Status
   - Fee yang Diajukan / Fee Diajukan
   - Fee yang Ditawarkan / Fee Ditawarkan
   - Fee Kesepakatan / Fee
   - Tanggal / Deadline
   - Assignee / Penanggung Jawab

2. **Format Fee**: Gunakan angka tanpa format (contoh: 5000000 untuk 5 juta), aplikasi akan memformatnya otomatis

3. **Status**: Status akan otomatis diberi warna berdasarkan kata kunci:
   - Selesai/Done/Complete → Hijau
   - Progress/On Going/Sedang → Kuning
   - Pending/Menunggu/Waiting → Merah
   - Cancel/Batal → Abu-abu

4. **Sheet Naming**: 
   - Nama sheet akan menjadi nama proyek
   - Hindari nama yang mengandung kata "template" atau "metadata" (akan diabaikan)

## Template Google Sheets

Untuk memudahkan, Anda bisa membuat template dengan struktur berikut:

```
Sheet 1: "Template" (akan diabaikan oleh aplikasi)
Sheet 2: "Proyek A" (contoh proyek)
Sheet 3: "Proyek B" (contoh proyek)
... dan seterusnya
```

Setiap sheet proyek harus mengikuti format header di atas.

