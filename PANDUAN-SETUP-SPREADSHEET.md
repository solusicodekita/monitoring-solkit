# 📋 Panduan Setup Template Google Sheets

## Cara Import Template ke Spreadsheet Anda

### Metode 1: Manual Copy-Paste (Paling Mudah)

1. **Buka Google Sheets Anda** (yang sudah Anda buat: "monitoring solkit")

2. **Klik pada Sheet pertama** (atau buat sheet baru dengan nama proyek, misalnya "Proyek A")

3. **Copy header berikut** dan paste di baris pertama (A1):

```
Task	Deskripsi	Status	Fee yang Diajukan	Fee yang Ditawarkan	Fee Kesepakatan	Tanggal	Deadline	Assignee
```

4. **Format header** (opsional tapi disarankan):
   - Select baris pertama (klik nomor 1 di kiri)
   - Klik **Bold** (Ctrl+B) untuk membuat header tebal
   - Klik **Fill color** dan pilih warna abu-abu terang untuk background

5. **Copy contoh data** (opsional, untuk testing):

```
Setup Database	Setup database untuk aplikasi	On Progress	5000000	4500000	4500000	2024-01-15	2024-01-30	Budi
Design UI/UX	Membuat design interface	Selesai	8000000	7500000	7500000	2024-01-10	2024-01-25	Siti
Development API	Membuat REST API	Pending	10000000	9000000		2024-02-01	2024-02-28	Ahmad
```

6. **Paste di baris 2** (di bawah header)

### Metode 2: Import dari CSV (Lebih Cepat untuk Banyak Data)

1. **Buat file CSV** dengan format berikut:

```csv
Task,Deskripsi,Status,Fee yang Diajukan,Fee yang Ditawarkan,Fee Kesepakatan,Tanggal,Deadline,Assignee
Setup Database,Setup database untuk aplikasi,On Progress,5000000,4500000,4500000,2024-01-15,2024-01-30,Budi
Design UI/UX,Membuat design interface,Selesai,8000000,7500000,7500000,2024-01-10,2024-01-25,Siti
Development API,Membuat REST API,Pending,10000000,9000000,,2024-02-01,2024-02-28,Ahmad
```

2. **Di Google Sheets**, klik **File → Import**
3. **Upload** file CSV Anda
4. Pilih **Replace spreadsheet** atau **Insert new sheet(s)**
5. Klik **Import data**

### Metode 3: Setup Dropdown untuk Status (Disarankan)

Untuk memudahkan input status, buat dropdown:

1. **Select kolom Status** (kolom C)
2. Klik **Data → Data validation**
3. Pilih **Criteria: List of items**
4. Masukkan status: `Pending,On Progress,Selesai,Batal`
5. Klik **Save**

Sekarang setiap cell di kolom Status akan memiliki dropdown dengan pilihan status.

## 📝 Struktur Sheet yang Disarankan

### Sheet 1: Template (Opsional - akan diabaikan oleh aplikasi)
- Berisi format template untuk referensi

### Sheet 2: Proyek A (Contoh)
- Header di baris 1
- Data mulai dari baris 2

### Sheet 3: Proyek B (Contoh)
- Header di baris 1
- Data mulai dari baris 2

### Dan seterusnya...

## ✅ Checklist Setup

- [ ] Header sudah diisi di baris pertama
- [ ] Kolom sesuai urutan: Task, Deskripsi, Status, Fee yang Diajukan, Fee yang Ditawarkan, Fee Kesepakatan, Tanggal, Deadline, Assignee
- [ ] Nama sheet adalah nama proyek (bukan "Template" atau "Metadata")
- [ ] Format fee menggunakan angka tanpa titik/koma (contoh: 5000000)
- [ ] Spreadsheet sudah di-share dengan akses "Anyone with the link can view" (untuk API access)

## 🔗 Link Template Siap Pakai

Anda bisa copy-paste langsung format berikut ke Google Sheets:

**Header (Baris 1):**
```
Task	Deskripsi	Status	Fee yang Diajukan	Fee yang Ditawarkan	Fee Kesepakatan	Tanggal	Deadline	Assignee
```

**Contoh Data (Baris 2-4):**
```
Setup Database	Setup database untuk aplikasi	On Progress	5000000	4500000	4500000	2024-01-15	2024-01-30	Budi
Design UI/UX	Membuat design interface	Selesai	8000000	7500000	7500000	2024-01-10	2024-01-25	Siti
Development API	Membuat REST API	Pending	10000000	9000000		2024-02-01	2024-02-28	Ahmad
```

## 💡 Tips

1. **Freeze baris pertama**: View → Freeze → 1 row (agar header selalu terlihat saat scroll)
2. **Format kolom Fee**: Select kolom Fee, Format → Number → Number (tanpa desimal)
3. **Format kolom Tanggal**: Select kolom Tanggal, Format → Number → Date
4. **Warna status**: Gunakan Conditional Formatting untuk memberi warna otomatis berdasarkan status

## 🎨 Conditional Formatting untuk Status (Opsional)

1. Select kolom Status (kolom C)
2. Format → Conditional formatting
3. Tambahkan rules:
   - **Selesai/Done/Complete** → Background hijau
   - **On Progress/Progress** → Background kuning
   - **Pending** → Background merah
   - **Batal/Cancel** → Background abu-abu

---

**Catatan**: Setelah setup, pastikan Spreadsheet ID sudah dikonfigurasi di aplikasi (file `.env` atau environment variables di Vercel).

